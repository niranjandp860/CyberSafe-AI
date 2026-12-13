import json
import io
import re
import sqlite3
import shutil
from pathlib import Path

try:
    import pytesseract  # type: ignore[import-not-found]
except ImportError:
    pytesseract = None

from PIL import Image, ImageOps  # type: ignore[import-not-found]
from fastapi import FastAPI, HTTPException, UploadFile, File  # type: ignore[import-not-found]
from fastapi.middleware.cors import CORSMiddleware  # type: ignore[import-not-found]
from pydantic import BaseModel, Field  # type: ignore[import-not-found]
from deep_translator import GoogleTranslator
from .engine import analyze_message, analyze_url


# --------------------------------------------------
# CONFIGURATION
# --------------------------------------------------

ROOT = Path(__file__).resolve().parents[1]
DB = ROOT / "data" / "scans.db"

# Find Tesseract automatically, including Homebrew on Apple Silicon.
TESSERACT_PATH = (
    shutil.which("tesseract")
    or "/opt/homebrew/bin/tesseract"
)

if Path(TESSERACT_PATH).exists():
    pytesseract.pytesseract.tesseract_cmd = TESSERACT_PATH


MAX_IMAGE_SIZE = 5 * 1024 * 1024
ALLOWED_IMAGE_TYPES = {
    "image/png",
    "image/jpeg",
    "image/webp",
}


# --------------------------------------------------
# FASTAPI APPLICATION
# --------------------------------------------------

app = FastAPI(
    title="CyberSafe AI API",
    version="2.1.0",
    description=(
        "Unified scam and phishing analysis API "
        "with QR detection and screenshot OCR."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# DATABASE
# --------------------------------------------------

def db():
    DB.parent.mkdir(parents=True, exist_ok=True)

    conn = sqlite3.connect(DB)

    # Allow accessing database columns by their names
    conn.row_factory = sqlite3.Row

    conn.execute("""
        CREATE TABLE IF NOT EXISTS scans (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            kind TEXT NOT NULL,
            risk_score INTEGER NOT NULL,
            label TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            original_input TEXT DEFAULT '',
            indicators TEXT DEFAULT '[]',
            recommendations TEXT DEFAULT '[]',
            analysis_method TEXT DEFAULT ''
        )
    """)

    # Upgrade existing databases without deleting old records
    columns = {
        row["name"]
        for row in conn.execute("PRAGMA table_info(scans)").fetchall()
    }

    new_columns = {
        "original_input": "TEXT DEFAULT ''",
        "indicators": "TEXT DEFAULT '[]'",
        "recommendations": "TEXT DEFAULT '[]'",
        "analysis_method": "TEXT DEFAULT ''"
    }

    for column, definition in new_columns.items():
        if column not in columns:
            conn.execute(
                f"ALTER TABLE scans ADD COLUMN {column} {definition}"
            )

    conn.commit()

    return conn

    # Add new columns to an existing database without deleting old records
    columns = {
        row[1] for row in conn.execute("PRAGMA table_info(scans)").fetchall()
    }

    new_columns = {
        "original_input": "TEXT DEFAULT ''",
        "indicators": "TEXT DEFAULT '[]'",
        "recommendations": "TEXT DEFAULT '[]'",
        "analysis_method": "TEXT DEFAULT ''"
    }

    for column, definition in new_columns.items():
        if column not in columns:
            conn.execute(
                f"ALTER TABLE scans ADD COLUMN {column} {definition}"
            )

    conn.commit()
    return conn


def save(kind, result, original_input=""):
    conn = db()

    conn.execute(
        """
        INSERT INTO scans (
            kind,
            risk_score,
            label,
            original_input,
            indicators,
            recommendations,
            analysis_method
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (
            kind,
            int(result.get("risk_score", 0)),
            str(result.get("label", "Unknown")),
            str(original_input),
            json.dumps(result.get("indicators", result.get("reasons", []))),
            json.dumps(result.get("recommendations", [])),
            str(result.get("analysis_method", result.get("method", ""))),
        ),
    )

    conn.commit()
    conn.close()


# --------------------------------------------------
# REQUEST MODELS
# --------------------------------------------------


class MessageRequest(BaseModel):
    text: str = Field(min_length=3, max_length=10000)
    language: str = Field(default="en", pattern="^(en|kn|hi)$")



class URLRequest(BaseModel):
    url: str = Field(min_length=4, max_length=2048)


# --------------------------------------------------
# HELPER FUNCTIONS
# --------------------------------------------------

def validate_url(value):
    value = value.strip()

    if not re.match(r"(?i)^https?://", value):
        raise ValueError("Only HTTP and HTTPS URLs are supported.")

    return value


def decode_qr(raw):
    """Try to decode a QR code from uploaded image bytes."""

    try:
        import cv2  # type: ignore[import-not-found]
        import numpy as np  # type: ignore[import-not-found]

        image = cv2.imdecode(
            np.frombuffer(raw, dtype=np.uint8),
            cv2.IMREAD_COLOR,
        )

        if image is None:
            raise ValueError("Invalid image.")

        detector = cv2.QRCodeDetector()
        decoded, points, _ = detector.detectAndDecode(image)

        return decoded.strip() if decoded else None

    except ImportError:
        raise HTTPException(
            status_code=503,
            detail="QR support is unavailable. Install opencv-python-headless.",
        )


def extract_screenshot_text(raw):
    """Extract readable text from an uploaded screenshot."""

    if not Path(TESSERACT_PATH).exists():
        raise HTTPException(
            status_code=503,
            detail="Tesseract OCR is not installed or its path is incorrect.",
        )

    try:
        with Image.open(io.BytesIO(raw)) as original:
            image = ImageOps.exif_transpose(original)
            image = image.convert("RGB")

            # Improve OCR readability.
            image = ImageOps.grayscale(image)
            image = ImageOps.autocontrast(image)

            extracted = pytesseract.image_to_string(
                image,
                config="--psm 6",
            )

        return extracted.strip()

    except HTTPException:
        raise

    except Exception as exc:
        raise HTTPException(
            status_code=422,
            detail="Could not extract text. Please upload a clearer screenshot.",
        ) from exc


async def read_image(file):
    """Validate uploaded image and return its bytes."""

    if file.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(
            status_code=415,
            detail="Upload a PNG, JPEG or WEBP image.",
        )

    raw = await file.read()

    if not raw:
        raise HTTPException(
            status_code=400,
            detail="The uploaded image is empty.",
        )

    if len(raw) > MAX_IMAGE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Image must be 5 MB or smaller.",
        )

    return raw


def analyze_decoded_content(decoded):
    """Analyze QR content using the existing unified engine."""

    decoded = decoded.strip()

    if re.match(r"(?i)^https?://", decoded):
        try:
            result = analyze_url(validate_url(decoded))
        except ValueError as exc:
            raise HTTPException(400, str(exc))

        result["input_type"] = "QR code URL"

    else:
        result = analyze_message(decoded[:10000])
        result["input_type"] = "QR code text"

    result["decoded_text"] = decoded[:1000]

    return result


# --------------------------------------------------
# HEALTH CHECK
# --------------------------------------------------

@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "CyberSafe AI API",
        "version": "2.1.0",
        "ocr_available": Path(TESSERACT_PATH).exists(),
        "ocr_engine": "Tesseract",
    }


# --------------------------------------------------
# MESSAGE ANALYSIS
# --------------------------------------------------

@app.post("/api/analyze/message")
def message(req: MessageRequest):

    result = analyze_message(req.text, language=req.language)

    result["input_type"] = "Text message"

    # Save the original analysis in English
    save("message", result, original_input=req.text)

    # Translate the analysis if Kannada or Hindi is selected
    if req.language in ["kn", "hi"]:

        translator = GoogleTranslator(
            source="auto",
            target=req.language
        )

        def translate(value):
            try:
                return translator.translate(str(value))
            except Exception:
                return value

        result["label"] = translate(result["label"])
        result["prediction"] = translate(result["prediction"])
        result["method"] = translate(result["method"])

        for indicator in result["indicators"]:
            indicator["name"] = translate(indicator["name"])
            indicator["description"] = translate(indicator["description"])

        result["recommendations"] = [
            translate(item) for item in result["recommendations"]
        ]

    return result


# --------------------------------------------------
# URL ANALYSIS
# --------------------------------------------------

@app.post("/api/analyze/url")
def url(req: URLRequest):

    try:
        safe_url = validate_url(req.url)
        result = analyze_url(safe_url)

    except ValueError as exc:
        raise HTTPException(400, str(exc))

    result["input_type"] = "URL"

    # Save URL scan with the original URL in Scan History
    save(
        "url",
        result,
        original_input=req.url
    )

    return result

# --------------------------------------------------
# QR ANALYSIS
# --------------------------------------------------

@app.post("/api/analyze/qr")
async def qr(file: UploadFile = File(...)):

    raw = await read_image(file)
    decoded = decode_qr(raw)

    if not decoded:
        raise HTTPException(
            status_code=422,
            detail="No readable QR code was found."
        )

    result = analyze_decoded_content(decoded)

    # Save original decoded QR content
    save(
        "qr",
        result,
        original_input=decoded
    )

    return result

# --------------------------------------------------
# IMAGE ANALYSIS — QR + SCREENSHOT OCR
# --------------------------------------------------

@app.post("/api/analyze/image")
async def analyze_image(file: UploadFile = File(...)):

    raw = await read_image(file)

    # First, check whether the image contains a QR code
    decoded = decode_qr(raw)

    if decoded:
        result = analyze_decoded_content(decoded)

        save(
            "qr",
            result,
            original_input=decoded
        )

        return result

    # If no QR code is found, extract screenshot text
    extracted = extract_screenshot_text(raw)

    if len(extracted) < 3:
        raise HTTPException(
            status_code=422,
            detail="No readable text or QR code found. Upload a clearer screenshot."
        )

    result = analyze_message(extracted[:10000])
    result["input_type"] = "Screenshot OCR"
    result["extracted_text"] = extracted[:5000]

    # Save extracted screenshot text
    save(
        "screenshot",
        result,
        original_input=extracted[:10000]
    )

    return result

# --------------------------------------------------
# SCAN STATISTICS
# --------------------------------------------------

@app.get("/api/stats")
def stats():
    conn = db()

    try:
        total = conn.execute("SELECT COUNT(*) FROM scans").fetchone()[0]
        by_kind = dict(conn.execute(
            "SELECT kind, COUNT(*) FROM scans GROUP BY kind"
        ).fetchall())
        high_risk = conn.execute(
            "SELECT COUNT(*) FROM scans WHERE risk_score >= 70"
        ).fetchone()[0]

        return {
            "total_scans": total,
            "by_kind": by_kind,
            "high_risk_scans": high_risk,
        }
    finally:
        conn.close()


@app.get("/api/history")
def scan_history(limit: int = 50):
    limit = max(1, min(limit, 200))
    conn = db()

    try:
        rows = conn.execute(
            """
            SELECT id, kind, risk_score, label, created_at,
                   original_input, indicators, recommendations,
                   analysis_method
            FROM scans
            ORDER BY id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()

        history = []
        for row in rows:
            history.append({
                "id": row[0],
                "kind": row[1],
                "risk_score": row[2],
                "label": row[3],
                "created_at": row[4],
                "original_input": row[5],
                "indicators": json.loads(row[6] or "[]"),
                "recommendations": json.loads(row[7] or "[]"),
                "analysis_method": row[8],
            })

        return history
    finally:
        conn.close()


# --------------------------------------------------
# OCR STATUS
# --------------------------------------------------

@app.get("/api/ocr/status")
def ocr_status():

    try:
        version = str(pytesseract.get_tesseract_version())

        return {
            "available": True,
            "engine": "Tesseract",
            "version": version,
            "path": TESSERACT_PATH,
        }

    except Exception:

        return {
            "available": False,
            "engine": "Tesseract",
            "message": "OCR engine is unavailable.",
        }
