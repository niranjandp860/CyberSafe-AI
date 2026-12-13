// CyberSafe starter directory of official contacts.
// IMPORTANT: Check every entry on the organization's official website before you publish.
// Keep "checked" as null until you have verified it yourself, then set it to a date, e.g. "24 Oct 2026".
// If you already have your own contacts.js, keep yours and do not replace it with this one.

const FREE_EMAIL_DOMAINS = [
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.in", "yahoo.co.in", "outlook.com", "hotmail.com",
  "live.com", "rediffmail.com", "proton.me", "protonmail.com", "icloud.com", "aol.com", "mail.com", "zoho.com"
];

const CONTACT_DIRECTORY = [
  {
    id: "ncrp",
    name: "National Cyber Crime Reporting Portal",
    names: { kn: "ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಕ್ರೈಂ ವರದಿ ಪೋರ್ಟಲ್", hi: "राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल" },
    aliases: ["cybercrime", "cyber crime", "ncrp", "1930", "ಸೈಬರ್ ಕ್ರೈಂ", "साइबर क्राइम", "साइबर अपराध"],
    domains: ["cybercrime.gov.in"],
    brands: ["cybercrime"],
    checked: null,
    channels: [
      { type: "portal", purpose: "fraud", value: "https://cybercrime.gov.in", source: "https://cybercrime.gov.in" },
      { type: "helpline", purpose: "fraud", value: "1930", source: "https://cybercrime.gov.in" }
    ]
  },
  {
    id: "certin",
    name: "CERT-In (Indian Computer Emergency Response Team)",
    names: { kn: "CERT-In (ಭಾರತೀಯ ಕಂಪ್ಯೂಟರ್ ತುರ್ತು ಪ್ರತಿಕ್ರಿಯೆ ತಂಡ)", hi: "CERT-In (भारतीय कंप्यूटर आपातकालीन प्रतिक्रिया दल)" },
    aliases: ["cert-in", "certin", "cert in", "incident"],
    domains: ["cert-in.org.in"],
    brands: ["cert-in", "certin"],
    checked: null,
    channels: [
      { type: "email", purpose: "incident", value: "incident@cert-in.org.in", source: "https://www.cert-in.org.in" },
      { type: "website", purpose: "general", value: "https://www.cert-in.org.in", source: "https://www.cert-in.org.in" }
    ]
  },
  {
    id: "sbi",
    name: "State Bank of India (SBI)",
    names: { kn: "ಭಾರತೀಯ ಸ್ಟೇಟ್ ಬ್ಯಾಂಕ್ (SBI)", hi: "भारतीय स्टेट बैंक (SBI)" },
    aliases: ["sbi", "state bank", "state bank of india", "ಎಸ್‌ಬಿಐ", "ಎಸ್ ಬಿ ಐ", "s b i", "esbi", "sbi bank", "sci bank", "ski bank", "स्टेट बैंक", "एसबीआई"],
    domains: ["sbi.co.in", "onlinesbi.sbi", "bank.sbi"],
    brands: ["sbi"],
    checked: null,
    channels: [
      { type: "email", purpose: "phishing", value: "report.phishing@sbi.co.in", source: "https://bank.sbi" },
      { type: "website", purpose: "general", value: "https://bank.sbi", source: "https://bank.sbi" }
    ]
  }
];