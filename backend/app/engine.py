
from pathlib import Path
from urllib.parse import urlparse
import ipaddress, re, math, joblib

ROOT=Path(__file__).resolve().parents[1]
MODEL_PATH=ROOT/"models"/"message_model.joblib"

URGENCY=["urgent","immediately","now","today","within 24 hours","final warning","act fast","तुरंत","ತಕ್ಷಣ"]
THREATS=["blocked","suspended","terminated","legal action","arrest","account will close","ಬ್ಲಾಕ್","बंद"]
SENSITIVE=["otp","password","pin","cvv","card number","bank details","upi pin","verification code"]
PAYMENT=["pay now","send money","transfer","processing fee","claim fee","refund fee","collect request"]
IMPERSONATION=["sbi","rbi","income tax","aadhaar","pan card","courier","police","customs"]
SHORTENERS={"bit.ly","tinyurl.com","t.co","is.gd","cutt.ly","rb.gy","shorturl.at"}
SUSPICIOUS_TLDS={".zip",".mov",".click",".top",".xyz",".work",".support"}

def _model():
    try:
        if MODEL_PATH.exists(): return joblib.load(MODEL_PATH)
    except Exception: pass
    return None

def _label(score):
    return "High risk" if score>=70 else "Medium risk" if score>=40 else "Lower risk"

def analyze_message(text, language="en"):
    lower=text.lower()
    indicators=[]; rule_score=0
    groups=[("Urgency",URGENCY,12),("Threatening language",THREATS,18),("Sensitive information request",SENSITIVE,25),("Payment request",PAYMENT,18),("Possible brand or authority impersonation",IMPERSONATION,8)]
    for name,terms,weight in groups:
        found=[term for term in terms if term in lower]
        if found:
            rule_score+=weight
            indicators.append({"name":name,"description":f"{name} indicator detected: {', '.join(found[:3])}"})
    urls=re.findall(r'https?://[^\s<>()]+|www\.[^\s<>()]+',text,flags=re.I)
    if urls:
        indicators.append({"name":"URL present","description":"Message contains a link. Its destination should be checked separately."})
        rule_score+=8
    model=_model()
    probability=None
    if model:
        try: probability=float(model.predict_proba([text])[0][1])
        except Exception: probability=None
    if probability is not None:
        # Blend learned probability with transparent rule score; probability is not a guarantee.
        score=round(0.65*probability*100+0.35*min(rule_score,100))
        confidence=max(probability,1-probability)
        prediction="Scam-like language" if probability>=0.5 else "Likely legitimate language"
        method="TF-IDF + Logistic Regression blended with explainable rules"
    else:
        score=min(rule_score,100); confidence=None
        prediction="Rule-based warning assessment"
        method="Explainable rules (ML model not trained yet)"
    if not indicators: indicators=[{"name":"No common indicators","description":"No configured warning patterns matched. This does not prove the message is safe."}]
    recommendations=["Do not share OTPs, passwords, PINs or CVV numbers.","Verify requests using the organization's official app or website, not the contact details in the message."]
    if score>=70: recommendations.insert(0,"Do not click links or make payments until independently verified.")
    elif score>=40: recommendations.insert(0,"Pause and verify the sender through a trusted channel.")
    else: recommendations.insert(0,"No strong warning pattern was detected; remain cautious.")
    return {"label":_label(score),"prediction":prediction,"risk_score":score,"confidence":round(confidence,3) if confidence is not None else None,
            "method":method,"indicators":indicators,"recommendations":recommendations,"urls_found":urls[:5]}

def analyze_url(value):
    raw=value.strip()
    if not re.match(r"(?i)^https?://",raw): raw="https://"+raw
    try: parsed=urlparse(raw); host=(parsed.hostname or "").lower().rstrip(".")
    except Exception: raise ValueError("Invalid URL")
    if not host or "." not in host: raise ValueError("Enter a valid website domain.")
    indicators=[]; score=0
    if parsed.scheme!="https":
        score+=15; indicators.append({"name":"No HTTPS","description":"The URL does not use HTTPS encryption."})
    try:
        ipaddress.ip_address(host)
        score+=25; indicators.append({"name":"IP address host","description":"The link uses a raw IP address instead of a conventional domain."})
    except ValueError: pass
    if host in SHORTENERS:
        score+=20; indicators.append({"name":"URL shortener","description":"The destination is hidden behind a URL-shortening service."})
    if any(host.endswith(tld) for tld in SUSPICIOUS_TLDS):
        score+=15; indicators.append({"name":"Unusual top-level domain","description":"The domain uses a TLD that deserves additional scrutiny."})
    if "xn--" in host:
        score+=20; indicators.append({"name":"Punycode domain","description":"The domain contains encoded international characters; check for lookalike characters."})
    if len(host)>45:
        score+=10; indicators.append({"name":"Long hostname","description":"The hostname is unusually long."})
    if host.count("-")>=3:
        score+=10; indicators.append({"name":"Many hyphens","description":"The hostname contains several hyphens."})
    if "@" in parsed.netloc:
        score+=25; indicators.append({"name":"At-sign in authority","description":"An @ symbol can make the visible URL misleading."})
    if not indicators: indicators.append({"name":"No configured URL warning patterns","description":"No simple structural warning matched. This does not establish that the site is safe."})
    score=min(score,100)
    return {"label":_label(score),"prediction":"URL structure warning assessment","risk_score":score,"confidence":None,
            "method":"Explainable URL heuristics; destination was not visited",
            "indicators":indicators,
            "recommendations":["Do not enter credentials or payment information unless you independently trust the domain.","Check the spelling of the domain and confirm it through the organization's official website.","This scanner does not verify live reputation, redirects or website content."]}
