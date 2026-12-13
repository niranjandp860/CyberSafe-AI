// =====================================================
// CyberSafe Official Contact Finder
// Works with contacts.js (directory) and config.js (settings).
// Nothing here invents, translates or alters a contact detail.
// =====================================================

const FINDER_TEXT = {
  en: {
    title: "Find Official Contact",
    intro: "Search for the official reporting contact of a bank or organization. Never use contact details that were given in the suspicious message itself.",
    lang: "Search language",
    placeholder: "e.g. I need the official email address to report a cyber fraud to SBI",
    search: "Search",
    examples: "Try: SBI phishing email · cybercrime portal · Airtel fraud report",
    interpreted: "Searching for: ",
    emptyQuery: "Please type what you are looking for.",
    resultsTitle: "Contacts from CyberSafe's list",
    none: "No matching organization was found in CyberSafe's list. Try the Google results below, and prefer websites ending in .gov.in or the organization's own website. Do not guess an email address.",
    also: "Also relevant",
    email: "Email", portal: "Reporting portal", helpline: "Helpline", website: "Official website",
    phishing: "Report phishing / fraud", fraud: "Report cyber fraud", incident: "Report cyber security incidents",
    complaint: "File a complaint", callsms: "Report suspected fraud calls / messages", general: "General contact",
    copy: "Copy", copied: "Copied", useInLetter: "Use in letter",
    source: "Source", openSource: "Open source page",
    statusUnchecked: "Listed from the organization's official site. Not yet re-checked by the CyberSafe team. Open the source page and confirm before use.",
    statusChecked: "Confirmed by the CyberSafe team on ",
    googleTitle: "Google search results",
    googleNote: "These results come from Google and are NOT verified by CyberSafe. Prefer the organization's own website or .gov.in sites.",
    googleNoSetup: "Embedded Google results are not set up yet. You can open the same search in a new tab; CyberSafe stays open here. These results are NOT verified by CyberSafe.",
    openGoogle: "Open this search on Google (new tab)",
    googleFail: "Google search could not be loaded. Use the button below to open it in a new tab.",
    foundTitle: "Found an email address in the results?",
    foundPlaceholder: "Paste the email address here",
    foundBtn: "Check and use in letter",
    inserted: "Email placed in the letter form. Please check the recipient before sending.",
    voiceBtn: "Speak", voiceListening: "Listening... please speak now.",
    voiceUnsupported: "Voice typing is not supported in this browser. Use the microphone key on your phone keyboard instead.",
    voicePermission: "Microphone permission was blocked. Please allow the microphone for this website.",
    voiceNoSpeech: "No speech was heard. Please try again.",
    emailsTitle: "Email addresses found in the search results",
    emailsNone: "No email address appears in the result text. Open a result page to find it, then paste it in the box below.",
    foundIn: "Found in: ",
    srcKnown: "official domain in CyberSafe's list", srcGov: "government domain",
    srcLook: "look-alike domain: be careful", srcOther: "unverified source",
    m_known: "The domain matches a known official domain in CyberSafe's list. This does not prove the address is genuine; confirm it on the official page.",
    m_gov: "This is a government domain (.gov.in / .nic.in). Confirm it on the official portal.",
    m_free: "This is a free email service. Organizations rarely use free email for official reporting.",
    m_look: "This domain contains the name of an organization but is NOT one of its known official domains. It may be fake.",
    m_unknown: "This domain is not in CyberSafe's list, so it is unverified. Confirm it on the organization's official website.",
    m_invalid: "This is not a valid email address."
  },
  kn: {
    title: "ಅಧಿಕೃತ ಸಂಪರ್ಕ ಹುಡುಕಿ",
    intro: "ಬ್ಯಾಂಕ್ ಅಥವಾ ಸಂಸ್ಥೆಯ ಅಧಿಕೃತ ದೂರು ಸಂಪರ್ಕವನ್ನು ಹುಡುಕಿ. ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶದಲ್ಲೇ ನೀಡಿರುವ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಎಂದಿಗೂ ಬಳಸಬೇಡಿ.",
    lang: "ಹುಡುಕಾಟದ ಭಾಷೆ",
    placeholder: "ಉದಾ: ನನಗೆ SBI ಬ್ಯಾಂಕಿನ ಸೈಬರ್ ವಂಚನೆ ವರದಿ ಮಾಡುವ ಅಧಿಕೃತ ಇಮೇಲ್ ವಿಳಾಸ ಬೇಕು",
    search: "ಹುಡುಕಿ",
    examples: "ಪ್ರಯತ್ನಿಸಿ: SBI ಫಿಶಿಂಗ್ ಇಮೇಲ್ · ಸೈಬರ್ ಕ್ರೈಂ ಪೋರ್ಟಲ್ · Airtel ವಂಚನೆ ವರದಿ",
    interpreted: "ಹುಡುಕುತ್ತಿರುವುದು: ",
    emptyQuery: "ನೀವು ಹುಡುಕುತ್ತಿರುವುದನ್ನು ಟೈಪ್ ಮಾಡಿ.",
    resultsTitle: "CyberSafe ಪಟ್ಟಿಯಲ್ಲಿರುವ ಸಂಪರ್ಕಗಳು",
    none: "CyberSafe ಪಟ್ಟಿಯಲ್ಲಿ ಹೊಂದುವ ಸಂಸ್ಥೆ ಸಿಗಲಿಲ್ಲ. ಕೆಳಗಿನ Google ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಿ; .gov.in ಅಥವಾ ಸಂಸ್ಥೆಯ ಸ್ವಂತ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಆದ್ಯತೆ ನೀಡಿ. ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ಊಹಿಸಬೇಡಿ.",
    also: "ಇದೂ ಸಂಬಂಧಿತ",
    email: "ಇಮೇಲ್", portal: "ದೂರು ಪೋರ್ಟಲ್", helpline: "ಸಹಾಯವಾಣಿ", website: "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್",
    phishing: "ಫಿಶಿಂಗ್ / ವಂಚನೆ ವರದಿ", fraud: "ಸೈಬರ್ ವಂಚನೆ ವರದಿ", incident: "ಸೈಬರ್ ಭದ್ರತಾ ಘಟನೆ ವರದಿ",
    complaint: "ದೂರು ಸಲ್ಲಿಕೆ", callsms: "ಅನುಮಾನಾಸ್ಪದ ಕರೆ / ಸಂದೇಶ ವರದಿ", general: "ಸಾಮಾನ್ಯ ಸಂಪರ್ಕ",
    copy: "ನಕಲಿಸಿ", copied: "ನಕಲಿಸಲಾಗಿದೆ", useInLetter: "ಪತ್ರದಲ್ಲಿ ಬಳಸಿ",
    source: "ಮೂಲ", openSource: "ಮೂಲ ಪುಟ ತೆರೆಯಿರಿ",
    statusUnchecked: "ಸಂಸ್ಥೆಯ ಅಧಿಕೃತ ತಾಣದಿಂದ ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ. CyberSafe ತಂಡ ಇನ್ನೂ ಮರುಪರಿಶೀಲಿಸಿಲ್ಲ. ಬಳಸುವ ಮೊದಲು ಮೂಲ ಪುಟ ತೆರೆದು ಖಚಿತಪಡಿಸಿ.",
    statusChecked: "CyberSafe ತಂಡ ದೃಢೀಕರಿಸಿದ ದಿನಾಂಕ: ",
    googleTitle: "Google ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳು",
    googleNote: "ಈ ಫಲಿತಾಂಶಗಳು Google ನಿಂದ ಬಂದಿವೆ ಮತ್ತು CyberSafe ಇವನ್ನು ಪರಿಶೀಲಿಸಿಲ್ಲ. ಸಂಸ್ಥೆಯ ಸ್ವಂತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ .gov.in ತಾಣಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡಿ.",
    googleNoSetup: "ಎಂಬೆಡ್ ಮಾಡಿದ Google ಫಲಿತಾಂಶಗಳನ್ನು ಇನ್ನೂ ಸಿದ್ಧಪಡಿಸಿಲ್ಲ. ಇದೇ ಹುಡುಕಾಟವನ್ನು ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯಬಹುದು; CyberSafe ಇಲ್ಲೇ ತೆರೆದಿರುತ್ತದೆ. ಈ ಫಲಿತಾಂಶಗಳನ್ನು CyberSafe ಪರಿಶೀಲಿಸಿಲ್ಲ.",
    openGoogle: "ಈ ಹುಡುಕಾಟವನ್ನು Google ನಲ್ಲಿ ತೆರೆಯಿರಿ (ಹೊಸ ಟ್ಯಾಬ್)",
    googleFail: "Google ಹುಡುಕಾಟ ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಕೆಳಗಿನ ಬಟನ್ ಬಳಸಿ ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ.",
    foundTitle: "ಫಲಿತಾಂಶಗಳಲ್ಲಿ ಇಮೇಲ್ ವಿಳಾಸ ಸಿಕ್ಕಿತೇ?",
    foundPlaceholder: "ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ",
    foundBtn: "ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಪತ್ರದಲ್ಲಿ ಬಳಸಿ",
    inserted: "ಇಮೇಲ್ ಅನ್ನು ಪತ್ರದ ಫಾರ್ಮ್‌ಗೆ ಸೇರಿಸಲಾಗಿದೆ. ಕಳುಹಿಸುವ ಮೊದಲು ಸ್ವೀಕರಿಸುವವರನ್ನು ಪರಿಶೀಲಿಸಿ.",
    voiceBtn: "ಮಾತನಾಡಿ", voiceListening: "ಆಲಿಸುತ್ತಿದೆ... ಈಗ ಮಾತನಾಡಿ.",
    voiceUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಟೈಪಿಂಗ್ ಬೆಂಬಲಿತವಲ್ಲ. ಬದಲಿಗೆ ನಿಮ್ಮ ಫೋನ್ ಕೀಬೋರ್ಡ್‌ನ ಮೈಕ್ರೊಫೋನ್ ಕೀ ಬಳಸಿ.",
    voicePermission: "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ. ಈ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿಸಿ.",
    voiceNoSpeech: "ಯಾವುದೇ ಮಾತು ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    emailsTitle: "ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳಲ್ಲಿ ಸಿಕ್ಕಿದ ಇಮೇಲ್ ವಿಳಾಸಗಳು",
    emailsNone: "ಫಲಿತಾಂಶದ ಪಠ್ಯದಲ್ಲಿ ಯಾವುದೇ ಇಮೇಲ್ ವಿಳಾಸ ಕಾಣಿಸುತ್ತಿಲ್ಲ. ಫಲಿತಾಂಶ ಪುಟ ತೆರೆದು ಹುಡುಕಿ, ನಂತರ ಕೆಳಗಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಅಂಟಿಸಿ.",
    foundIn: "ಸಿಕ್ಕ ಸ್ಥಳ: ",
    srcKnown: "CyberSafe ಪಟ್ಟಿಯಲ್ಲಿರುವ ಅಧಿಕೃತ ಡೊಮೇನ್", srcGov: "ಸರ್ಕಾರಿ ಡೊಮೇನ್",
    srcLook: "ಹೋಲುವ ಡೊಮೇನ್: ಎಚ್ಚರಿಕೆ", srcOther: "ಪರಿಶೀಲಿಸದ ಮೂಲ",
    m_known: "ಈ ಡೊಮೇನ್ CyberSafe ಪಟ್ಟಿಯಲ್ಲಿರುವ ತಿಳಿದ ಅಧಿಕೃತ ಡೊಮೇನ್‌ಗೆ ಹೊಂದುತ್ತದೆ. ಇದು ವಿಳಾಸ ನಿಜವೆಂದು ಸಾಬೀತುಪಡಿಸುವುದಿಲ್ಲ; ಅಧಿಕೃತ ಪುಟದಲ್ಲಿ ಖಚಿತಪಡಿಸಿ.",
    m_gov: "ಇದು ಸರ್ಕಾರಿ ಡೊಮೇನ್ (.gov.in / .nic.in). ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸಿ.",
    m_free: "ಇದು ಉಚಿತ ಇಮೇಲ್ ಸೇವೆ. ಸಂಸ್ಥೆಗಳು ಅಧಿಕೃತ ವರದಿಗೆ ಅಪರೂಪವಾಗಿ ಉಚಿತ ಇಮೇಲ್ ಬಳಸುತ್ತವೆ.",
    m_look: "ಈ ಡೊಮೇನ್‌ನಲ್ಲಿ ಸಂಸ್ಥೆಯ ಹೆಸರಿದೆ, ಆದರೆ ಇದು ಅದರ ತಿಳಿದ ಅಧಿಕೃತ ಡೊಮೇನ್ ಅಲ್ಲ. ಇದು ನಕಲಿ ಆಗಿರಬಹುದು.",
    m_unknown: "ಈ ಡೊಮೇನ್ CyberSafe ಪಟ್ಟಿಯಲ್ಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದು ಪರಿಶೀಲಿಸದ್ದು. ಸಂಸ್ಥೆಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸಿ.",
    m_invalid: "ಇದು ಮಾನ್ಯ ಇಮೇಲ್ ವಿಳಾಸವಲ್ಲ."
  },
  hi: {
    title: "आधिकारिक संपर्क खोजें",
    intro: "किसी बैंक या संस्था का आधिकारिक शिकायत संपर्क खोजें। संदिग्ध संदेश में दिए गए संपर्क विवरण का कभी उपयोग न करें।",
    lang: "खोज की भाषा",
    placeholder: "जैसे: मुझे SBI बैंक में साइबर धोखाधड़ी की शिकायत करने के लिए आधिकारिक ईमेल पता चाहिए",
    search: "खोजें",
    examples: "आज़माएँ: SBI फ़िशिंग ईमेल · साइबर क्राइम पोर्टल · Airtel धोखाधड़ी रिपोर्ट",
    interpreted: "खोज रहे हैं: ",
    emptyQuery: "कृपया लिखें कि आप क्या खोज रहे हैं।",
    resultsTitle: "CyberSafe की सूची के संपर्क",
    none: "CyberSafe की सूची में कोई मिलती-जुलती संस्था नहीं मिली। नीचे Google परिणाम देखें; .gov.in या संस्था की अपनी वेबसाइट को प्राथमिकता दें। ईमेल पते का अनुमान न लगाएँ।",
    also: "यह भी प्रासंगिक",
    email: "ईमेल", portal: "शिकायत पोर्टल", helpline: "हेल्पलाइन", website: "आधिकारिक वेबसाइट",
    phishing: "फ़िशिंग / धोखाधड़ी की रिपोर्ट", fraud: "साइबर धोखाधड़ी की रिपोर्ट", incident: "साइबर सुरक्षा घटना की रिपोर्ट",
    complaint: "शिकायत दर्ज करें", callsms: "संदिग्ध कॉल / संदेश की रिपोर्ट", general: "सामान्य संपर्क",
    copy: "कॉपी करें", copied: "कॉपी हो गया", useInLetter: "पत्र में उपयोग करें",
    source: "स्रोत", openSource: "स्रोत पृष्ठ खोलें",
    statusUnchecked: "संस्था की आधिकारिक साइट से सूचीबद्ध। CyberSafe टीम ने अभी दोबारा जाँच नहीं की है। उपयोग से पहले स्रोत पृष्ठ खोलकर पुष्टि करें।",
    statusChecked: "CyberSafe टीम द्वारा पुष्टि की तारीख: ",
    googleTitle: "Google खोज परिणाम",
    googleNote: "ये परिणाम Google से हैं और CyberSafe ने इनकी जाँच नहीं की है। संस्था की अपनी वेबसाइट या .gov.in साइटों को प्राथमिकता दें।",
    googleNoSetup: "एम्बेडेड Google परिणाम अभी सेट नहीं हैं। यही खोज नए टैब में खोली जा सकती है; CyberSafe यहीं खुला रहेगा। इन परिणामों की CyberSafe ने जाँच नहीं की है।",
    openGoogle: "यह खोज Google पर खोलें (नया टैब)",
    googleFail: "Google खोज लोड नहीं हो सकी। नीचे दिए बटन से इसे नए टैब में खोलें।",
    foundTitle: "परिणामों में ईमेल पता मिला?",
    foundPlaceholder: "ईमेल पता यहाँ चिपकाएँ",
    foundBtn: "जाँचें और पत्र में उपयोग करें",
    inserted: "ईमेल पत्र के फ़ॉर्म में डाल दिया गया है। भेजने से पहले प्राप्तकर्ता जाँच लें।",
    voiceBtn: "बोलें", voiceListening: "सुन रहे हैं... अब बोलें।",
    voiceUnsupported: "इस ब्राउज़र में वॉइस टाइपिंग समर्थित नहीं है। इसके बजाय अपने फ़ोन कीबोर्ड की माइक्रोफ़ोन कुंजी उपयोग करें।",
    voicePermission: "माइक्रोफ़ोन की अनुमति रोकी गई है। कृपया इस वेबसाइट के लिए माइक्रोफ़ोन की अनुमति दें।",
    voiceNoSpeech: "कोई आवाज़ नहीं सुनाई दी। कृपया फिर कोशिश करें।",
    emailsTitle: "खोज परिणामों में मिले ईमेल पते",
    emailsNone: "परिणाम के पाठ में कोई ईमेल पता नहीं दिख रहा। किसी परिणाम का पृष्ठ खोलकर ढूँढें, फिर नीचे के बॉक्स में चिपकाएँ।",
    foundIn: "मिला: ",
    srcKnown: "CyberSafe की सूची का आधिकारिक डोमेन", srcGov: "सरकारी डोमेन",
    srcLook: "मिलता-जुलता डोमेन: सावधान रहें", srcOther: "अपुष्ट स्रोत",
    m_known: "यह डोमेन CyberSafe की सूची के ज्ञात आधिकारिक डोमेन से मेल खाता है। इससे पता असली साबित नहीं होता; आधिकारिक पृष्ठ पर पुष्टि करें।",
    m_gov: "यह सरकारी डोमेन (.gov.in / .nic.in) है। आधिकारिक पोर्टल पर पुष्टि करें।",
    m_free: "यह मुफ़्त ईमेल सेवा है। संस्थाएँ आधिकारिक रिपोर्टिंग के लिए शायद ही मुफ़्त ईमेल उपयोग करती हैं।",
    m_look: "इस डोमेन में किसी संस्था का नाम है, लेकिन यह उसका ज्ञात आधिकारिक डोमेन नहीं है। यह नकली हो सकता है।",
    m_unknown: "यह डोमेन CyberSafe की सूची में नहीं है, इसलिए अपुष्ट है। संस्था की आधिकारिक वेबसाइट पर पुष्टि करें।",
    m_invalid: "यह मान्य ईमेल पता नहीं है।"
  }
};

let finderLang = "en";
let lastSearch = null;

function T(key) {
  const set = FINDER_TEXT[finderLang] || FINDER_TEXT.en;
  return (set[key] !== undefined) ? set[key] : FINDER_TEXT.en[key];
}

function byId(id) { return document.getElementById(id); }

// ---------- query interpretation (rule-based, not a translation service) ----------

function normText(s) {
  return String(s || "").normalize("NFC").replace(/[\u200c\u200d]/g, "").toLowerCase().trim();
}

function hasAlias(query, alias) {
  const a = normText(alias);
  if (!a) { return false; }
  if (/^[a-z0-9 .\-]+$/.test(a)) {
    const esc = a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("(^|[^a-z0-9])" + esc + "([^a-z0-9]|$)").test(query);
  }
  return query.includes(a);
}

const INTENT_WORDS = {
  email: ["email", "e-mail", "mail", "ಇಮೇಲ್", "ಈಮೇಲ್", "ईमेल"],
  fraud: ["fraud", "scam", "phishing", "cyber", "fake", "ವಂಚನೆ", "ಸೈಬರ್", "ಫಿಶಿಂಗ್", "ಮೋಸ", "धोखाधड़ी", "धोखा", "साइबर", "फिशिंग", "फ़िशिंग"],
  report: ["report", "complaint", "complain", "ವರದಿ", "ದೂರು", "शिकायत", "रिपोर्ट"]
};

function interpretQuery(raw) {
  const q = normText(raw);
  const DIR = (typeof CONTACT_DIRECTORY !== "undefined") ? CONTACT_DIRECTORY : [];
  const orgs = DIR.filter(function(e) {
    return e.aliases.some(function(a) { return hasAlias(q, a); });
  });

  const intents = {};
  Object.keys(INTENT_WORDS).forEach(function(k) {
    intents[k] = INTENT_WORDS[k].some(function(w) { return hasAlias(q, w); });
  });

  const extra = [];
  if (intents.fraud && !orgs.some(function(o) { return o.id === "ncrp"; })) {
    const ncrp = DIR.find(function(e) { return e.id === "ncrp"; });
    if (ncrp) { extra.push(ncrp); }
  }

  let english;
  const typed = String(raw).trim();
  if (orgs.length) {
    english = orgs.map(function(o) { return o.name.replace(/\s*\(.*?\)\s*/g, " ").trim(); }).join(" ") +
              " report phishing fraud official " + (intents.email ? "email address" : "contact");
  } else if (/^[\x00-\x7f]+$/.test(typed)) {
    english = typed + " official report fraud contact";
  } else {
    english = typed + " official";
  }
  return { orgs: orgs, extra: extra, intents: intents, englishQuery: english.replace(/\s+/g, " ").trim() };
}

// ---------- email safety check ----------

function classifyEmail(email) {
  const e = String(email || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
    return { level: "invalid", message: T("m_invalid") };
  }
  const domain = e.split("@")[1];
  const under = function(d, base) { return d === base || d.endsWith("." + base); };

  const known = CONTACT_DIRECTORY.find(function(o) {
    return o.domains.some(function(b) { return under(domain, b); });
  });
  if (known) { return { level: "known", org: known, message: T("m_known") }; }

  if (/(^|\.)(gov|nic)\.in$/.test(domain)) { return { level: "government", message: T("m_gov") }; }

  if (FREE_EMAIL_DOMAINS.some(function(b) { return under(domain, b); })) {
    return { level: "freemail", message: T("m_free") };
  }

  const lookalike = CONTACT_DIRECTORY.some(function(o) {
    return o.brands.some(function(b) { return domain.includes(b); });
  });
  if (lookalike) { return { level: "lookalike", message: T("m_look") }; }

  return { level: "unknown", message: T("m_unknown") };
}

function updateEmailCheck() {
  const box = byId("emailCheck");
  const input = byId("toEmail");
  if (!box || !input) { return; }

  const value = input.value.trim();
  if (value === "") { box.className = "email-check hidden"; box.textContent = ""; return; }

  const c = classifyEmail(value);
  const icons = { known: "✅", government: "ℹ️", freemail: "⚠️", lookalike: "⛔", unknown: "⚠️", invalid: "⚠️" };
  box.className = "email-check check-" + c.level;
  box.textContent = (icons[c.level] || "") + " " + c.message;
}

// ---------- rendering ----------

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) { n.className = cls; }
  if (text !== undefined) { n.textContent = text; }
  return n;
}

function copyText(value, button) {
  const done = function() {
    const old = button.textContent;
    button.textContent = T("copied");
    setTimeout(function() { button.textContent = T("copy"); }, 1500);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(value).then(done).catch(function() { fallbackCopy(value); done(); });
  } else {
    fallbackCopy(value); done();
  }
}

function fallbackCopy(value) {
  const t = document.createElement("textarea");
  t.value = value; document.body.appendChild(t); t.select();
  try { document.execCommand("copy"); } catch (e) { /* ignored */ }
  document.body.removeChild(t);
}

function useInLetter(entry, email) {
  byId("toEmail").value = email;
  if (entry && entry.name && byId("toName").value.trim() === "") { byId("toName").value = entry.name; }
  updateEmailCheck();
  byId("cfStatus").textContent = T("inserted");
  byId("toEmail").scrollIntoView({ behavior: "smooth", block: "center" });
}

function renderCard(entry, isExtra) {
  const card = el("div", "cf-card");
  const head = el("div", "cf-card-head");
  head.appendChild(el("strong", "", (entry.names && entry.names[finderLang]) || entry.name));
  if (isExtra) { head.appendChild(el("span", "cf-tag", T("also"))); }
  card.appendChild(head);

  card.appendChild(el("p", "cf-status-line " + (entry.checked ? "cf-confirmed" : "cf-unchecked"),
    entry.checked ? (T("statusChecked") + entry.checked) : T("statusUnchecked")));

  entry.channels.forEach(function(ch) {
    const row = el("div", "cf-row");
    row.appendChild(el("span", "cf-type", T(ch.type) + " · " + T(ch.purpose)));

    if (ch.type === "portal" || ch.type === "website") {
      const a = el("a", "cf-value", ch.value);
      a.href = ch.value; a.target = "_blank"; a.rel = "noopener noreferrer";
      row.appendChild(a);
    } else {
      row.appendChild(el("span", "cf-value", ch.value));   // email / helpline, shown exactly as stored
    }

    const actions = el("div", "cf-actions");
    if (ch.type === "email" || ch.type === "helpline") {
      const copy = el("button", "cf-btn", T("copy")); copy.type = "button";
      copy.onclick = function() { copyText(ch.value, copy); };
      actions.appendChild(copy);
    }
    if (ch.type === "email") {
      const use = el("button", "cf-btn cf-btn-primary", T("useInLetter")); use.type = "button";
      use.onclick = function() { useInLetter(entry, ch.value); };
      actions.appendChild(use);
    }
    row.appendChild(actions);

    const src = el("div", "cf-source");
    src.appendChild(document.createTextNode(T("source") + ": "));
    const sa = el("a", "", T("openSource")); sa.href = ch.source; sa.target = "_blank"; sa.rel = "noopener noreferrer";
    src.appendChild(sa);
    row.appendChild(src);
    card.appendChild(row);
  });
  return card;
}

function renderResults(info) {
  const box = byId("cfResults");
  box.innerHTML = "";
  if (!info) { return; }

  if (info.orgs.length === 0) {
    box.appendChild(el("p", "cf-none", T("none")));
  }
  if (info.orgs.length > 0 || info.extra.length > 0) {
    box.appendChild(el("h4", "", T("resultsTitle")));
  }
  info.orgs.forEach(function(e) { box.appendChild(renderCard(e, false)); });
  info.extra.forEach(function(e) { box.appendChild(renderCard(e, true)); });
}

// ---------- Google search ----------

let cseState = "idle";   // idle | loading | ready | failed

function loadCse(cx, whenReady) {
  if (cseState === "ready") { whenReady(); return; }
  window.__cseQueue = whenReady;
  if (cseState === "loading") { return; }
  cseState = "loading";

  window.__gcse = {
    parsetags: "explicit",
    searchCallbacks: { web: { rendered: function() { setTimeout(scanResultsForEmails, 300); } } },
    callback: function() {
      google.search.cse.element.render({ div: "cseResults", tag: "searchresults-only", gname: "cybersafe", linkTarget: "_blank" });
      cseState = "ready";
      if (window.__cseQueue) { window.__cseQueue(); }
    }
  };
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://cse.google.com/cse.js?cx=" + encodeURIComponent(cx);
  s.onerror = function() {
    cseState = "failed";
    byId("cfGoogleNote").textContent = T("googleFail");
  };
  document.head.appendChild(s);
}

function runGoogle(query) {
  const link = byId("cfGoogleLink");
  link.href = "https://www.google.com/search?q=" + encodeURIComponent(query);
  link.textContent = T("openGoogle");

  const cx = (typeof CYBERSAFE_CONFIG !== "undefined") ? CYBERSAFE_CONFIG.googleCseId : "";
  if (!cx) {
    byId("cfGoogleNote").textContent = T("googleNoSetup");
    return;
  }
  byId("cfGoogleNote").textContent = T("googleNote");
  loadCse(cx, function() {
    google.search.cse.element.getElement("cybersafe").execute(query);
  });
}


// ---------- emails found inside the embedded Google results ----------

const IGNORED_EMAIL_ENDINGS = ["png", "jpg", "jpeg", "gif", "svg", "webp", "css", "js", "ico"];

function extractEmails(text) {
  const found = String(text || "").match(/[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(?:\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}/g) || [];
  const seen = {};
  const list = [];
  found.forEach(function(e) {
    const key = e.toLowerCase();
    const end = key.split(".").pop();
    if (seen[key] || IGNORED_EMAIL_ENDINGS.indexOf(end) !== -1) { return; }
    seen[key] = true;
    list.push(e);
  });
  return list;
}

function sourceTag(href) {
  let host = "";
  try { host = new URL(href).hostname.toLowerCase(); } catch (e) { return { host: "", text: T("srcOther"), level: "unknown" }; }
  const level = classifyEmail("x@" + host).level;
  const key = level === "known" ? "srcKnown" : level === "government" ? "srcGov" : level === "lookalike" ? "srcLook" : "srcOther";
  return { host: host, text: T(key), level: level };
}

function renderFoundEmails(list) {
  const box = byId("cfEmails");
  box.innerHTML = "";
  box.appendChild(el("h4", "", T("emailsTitle")));
  if (list.length === 0) { box.appendChild(el("p", "cf-none", T("emailsNone"))); return; }

  list.forEach(function(item) {
    const row = el("div", "cf-card");
    row.appendChild(el("span", "cf-value", item.email));

    const c = classifyEmail(item.email);
    row.appendChild(el("div", "email-check check-" + c.level, c.message));

    if (item.href) {
      const t = sourceTag(item.href);
      const src = el("div", "cf-source");
      src.appendChild(document.createTextNode(T("foundIn") + t.host + " (" + t.text + ") "));
      const a = el("a", "", T("openSource")); a.href = item.href; a.target = "_blank"; a.rel = "noopener noreferrer";
      src.appendChild(a);
      row.appendChild(src);
    }

    const actions = el("div", "cf-actions");
    const copy = el("button", "cf-btn", T("copy")); copy.type = "button";
    copy.onclick = function() { copyText(item.email, copy); };
    const use = el("button", "cf-btn cf-btn-primary", T("useInLetter")); use.type = "button";
    use.onclick = function() { useInLetter(null, item.email); };
    actions.appendChild(copy); actions.appendChild(use);
    row.appendChild(actions);
    box.appendChild(row);
  });
}

function scanResultsForEmails() {
  const holder = byId("cseResults");
  const list = [];
  const seen = {};
  const add = function(email, href) {
    const k = email.toLowerCase();
    if (!seen[k]) { seen[k] = true; list.push({ email: email, href: href }); }
  };

  const items = holder.querySelectorAll ? holder.querySelectorAll(".gsc-webResult.gsc-result") : [];
  if (items.length) {
    items.forEach(function(item) {
      const a = item.querySelector("a.gs-title");
      const href = a ? a.href : "";
      extractEmails(item.textContent).forEach(function(e) { add(e, href); });
    });
  } else {
    extractEmails(holder.textContent).forEach(function(e) { add(e, ""); });
  }
  renderFoundEmails(list);
}

// ---------- voice typing (browser speech recognition) ----------

function startVoiceSearch() {
  const status = byId("cfStatus");
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { status.textContent = T("voiceUnsupported"); return; }

  const langs = { kn: "kn-IN", en: "en-IN", hi: "hi-IN" };
  const rec = new SR();
  rec.lang = langs[finderLang] || "en-IN";
  rec.interimResults = false;
  rec.maxAlternatives = 1;

  const mic = byId("cfMicBtn");
  rec.onstart = function() { mic.classList.add("listening"); status.textContent = T("voiceListening"); };
  rec.onresult = function(e) {
    byId("cfQuery").value = e.results[0][0].transcript;
    status.textContent = "";
    runContactSearch();
  };
  rec.onerror = function(e) {
    status.textContent = (e.error === "not-allowed" || e.error === "service-not-allowed") ? T("voicePermission")
                       : (e.error === "no-speech") ? T("voiceNoSpeech") : T("voiceUnsupported");
  };
  rec.onend = function() { mic.classList.remove("listening"); };
  try { rec.start(); } catch (err) { status.textContent = T("voiceUnsupported"); }
}

// ---------- panel actions ----------

function applyFinderText() {
  byId("cfTitle").textContent = T("title");
  byId("cfIntro").textContent = T("intro");
  byId("cfLangLabel").textContent = T("lang");
  byId("cfQuery").placeholder = T("placeholder");
  byId("cfSearchBtn").textContent = T("search");
  byId("cfExamples").textContent = T("examples");
  byId("cfGoogleTitle").textContent = T("googleTitle");
  byId("cfFoundTitle").textContent = T("foundTitle");
  byId("cfFoundEmail").placeholder = T("foundPlaceholder");
  byId("cfFoundBtn").textContent = T("foundBtn");
  byId("cfGoogleLink").textContent = T("openGoogle");
  byId("cfMicBtn").title = T("voiceBtn");
  byId("cfMicBtn").setAttribute("aria-label", T("voiceBtn"));
  if (!lastSearch) { byId("cfGoogleNote").textContent = T("googleNote"); }
  updateEmailCheck();
}

function toggleContactFinder() {
  const panel = byId("contactFinder");
  panel.classList.toggle("hidden");
  if (!panel.classList.contains("hidden")) {
    applyFinderText();
    const q = byId("cfQuery");
    if (q.value.trim() === "" && byId("toName").value.trim() !== "") {
      q.value = byId("toName").value.trim();
    }
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
    q.focus();
  }
}

function runContactSearch() {
  const raw = byId("cfQuery").value.trim();
  byId("cfStatus").textContent = "";
  if (raw === "") { byId("cfStatus").textContent = T("emptyQuery"); return; }

  // Never let a problem in the list stop the Google search from working
  let info;
  try {
    info = interpretQuery(raw);
  } catch (err) {
    info = { orgs: [], extra: [], intents: {}, englishQuery: raw + " official email address" };
  }
  lastSearch = info;
  byId("cfEmails").innerHTML = "";
  byId("cfInterpreted").textContent = T("interpreted") + info.englishQuery;
  try { renderResults(info); } catch (err) { /* list not available */ }
  runGoogle(info.englishQuery);
}

function useFoundEmail() {
  const value = byId("cfFoundEmail").value.trim();
  const c = classifyEmail(value);
  if (c.level === "invalid") { byId("cfStatus").textContent = c.message; return; }

  byId("toEmail").value = value;
  updateEmailCheck();
  byId("cfStatus").textContent = T("inserted") + " " + c.message;
  byId("toEmail").scrollIntoView({ behavior: "smooth", block: "center" });
}

document.addEventListener("DOMContentLoaded", function() {
  byId("cfLanguage").addEventListener("change", function() {
    finderLang = this.value;
    applyFinderText();
    renderResults(lastSearch);
  });
  byId("cfQuery").addEventListener("keydown", function(e) {
    if (e.key === "Enter") { e.preventDefault(); runContactSearch(); }
  });
  byId("toEmail").addEventListener("input", updateEmailCheck);
  applyFinderText();
});