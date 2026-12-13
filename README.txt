CyberSafe AI 2.1 — Unified Scam Checker

WHAT CHANGED
- One checker replaces the duplicate separate AI section.
- Paste message / SMS / email text, enter a website URL, or upload a screenshot / QR image.
- One Analyze with CyberSafe AI button selects the correct analysis path.
- Screenshot OCR extracts visible text and analyzes it; QR images are decoded and checked.
- Results show score, risk level, reasons, recommendations and analysis method.
- The analyzed/extracted text is placed in the message field so the existing Smart Complaint Letter Generator can use it.
- Existing language selector, voice input, letter generator, emergency guidance, safety tips, dark/easy modes and contact tools are retained.

MAC SETUP
1. Install Python 3.11 or 3.12. From the backend folder run:
   python3 -m venv .venv
   source .venv/bin/activate
   python -m pip install --upgrade pip
   pip install -r requirements.txt
   python train_model.py
   python -m uvicorn app.main:app --reload --port 8000
2. For screenshot OCR on macOS, install the Tesseract engine once:
   brew install tesseract
3. Keep that backend terminal open. In a second terminal run:
   cd path/to/CyberSafe-AI-Upgrade/frontend
   python3 -m http.server 5500
4. Open http://127.0.0.1:5500/
5. Check backend at http://127.0.0.1:8000/health

WINDOWS SETUP
Backend terminal (Python 3.11/3.12):
   py -3.11 -m venv .venv
   .venv\Scripts\activate
   python -m pip install --upgrade pip
   pip install -r requirements.txt
   python train_model.py
   python -m uvicorn app.main:app --reload --port 8000
Install Tesseract OCR for Windows and ensure tesseract.exe is on PATH.
Frontend second terminal:
   cd path\to\CyberSafe-AI-Upgrade\frontend
   py -m http.server 5500
Open http://127.0.0.1:5500/

MODEL AND SAFETY LIMITATIONS
The bundled CSV is a small synthetic starter dataset. The TF-IDF + Logistic Regression model is a demonstration baseline, not production-ready and not proof of detection accuracy. The risk score combines a starter model and transparent heuristic rules; it is not a calibrated probability. URL analysis checks URL structure only and does not visit the destination or check live reputation. OCR quality depends on screenshot clarity and language. Never enter OTPs, PINs, passwords, CVVs or full account numbers.

Before public deployment: set CYBERSAFE_API_URL to the deployed HTTPS backend, restrict CORS to your exact Netlify domain, add rate limiting, monitoring and privacy controls, and test with a representative independently labeled dataset.
