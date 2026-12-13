// =====================================================
// CyberSafe main script
// Risk analysis, letter generator, translate, email, voice typing, toggles, share.
// The Official Contact Finder lives in finder.js.
// Everything is wrapped so it cannot clash with finder.js names.
// =====================================================
(function () {
  "use strict";

  function $(id) { return document.getElementById(id); }
  function pageLang() { var s = $("languageSelect"); return s ? s.value : "en"; }
  function pick(obj, lang) { return obj[lang] || obj.en; }

  // ---------------------------------------------------
  // Text shown to the user
  // ---------------------------------------------------
  var UI = {
    en: {
      empty: "Please paste a message or link first, then press Analyze Risk.",
      levels: ["Low Risk", "Medium Risk", "High Risk", "Very High Risk"],
      icons: ["✅", "⚠️", "🚨", "⛔"],
      none: "No common warning signs were found. This does not prove the message is safe. Verify through official sources.",
      advice: [
        "This looks low risk, but always verify through the official website or app before you act.",
        "Some warning signs were found. Do not click links or share any details. Check through the official website or app.",
        "Several strong warning signs were found. Do not click, reply, or share OTP/PIN. Contact the organization using details from its official website.",
        "This is very likely a scam. Do not click, reply, pay, or share anything. Report it on cybercrime.gov.in or call 1930."
      ],
      voiceListening: "Listening... please speak now.",
      voiceUnsupported: "Voice typing is not supported in this browser. Use the microphone key on your phone keyboard instead.",
      voicePermission: "Microphone permission was blocked. Please allow the microphone for this website.",
      voiceNoSpeech: "No speech was heard. Please try again.",
      voiceDone: "Done. Check the text, then press Analyze Risk.",
      letterDone: "Letter generated. Please review it before sending.",
      letterNeedMsg: "Please paste the suspicious message above first.",
      translated: "Letter translated. The quoted message and warning signs stay in their original wording. Please review before sending.",
      copied: "Letter copied.",
      copyFail: "Could not copy. Please select the letter and copy it manually.",
      needEmail: "Please enter a valid TO email address first. Use \"Search with Google\" below to find it.",
      emailOpened: "Your email app should open with the letter ready. Nothing is sent until you press Send there.",
      emailLong: "The letter is long, so it was copied. Paste it into the email body (press Ctrl+V or long-press and Paste).",
      linkCopied: "Link copied. You can paste it anywhere to share.",
      shared: "Thank you for sharing!",
      shareText: "Check suspicious messages before you click. Free tool by CyberSafe:",
      hintOrg: "Use \"Search with Google\" below to find the official email address. Do not use details from the suspicious message."
    },
    kn: {
      empty: "ಮೊದಲು ಸಂದೇಶ ಅಥವಾ ಲಿಂಕ್ ಅಂಟಿಸಿ, ನಂತರ \"Analyze Risk\" ಒತ್ತಿ.",
      levels: ["ಕಡಿಮೆ ಅಪಾಯ", "ಮಧ್ಯಮ ಅಪಾಯ", "ಹೆಚ್ಚಿನ ಅಪಾಯ", "ಅತಿ ಹೆಚ್ಚಿನ ಅಪಾಯ"],
      icons: ["✅", "⚠️", "🚨", "⛔"],
      none: "ಸಾಮಾನ್ಯ ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಇದು ಸಂದೇಶ ಸುರಕ್ಷಿತ ಎಂದು ಸಾಬೀತುಪಡಿಸುವುದಿಲ್ಲ. ಅಧಿಕೃತ ಮೂಲಗಳಲ್ಲಿ ಖಚಿತಪಡಿಸಿ.",
      advice: [
        "ಇದು ಕಡಿಮೆ ಅಪಾಯದಂತೆ ಕಾಣುತ್ತದೆ, ಆದರೆ ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಮೊದಲು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಆ್ಯಪ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸಿ.",
        "ಕೆಲವು ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು ಕಂಡಿವೆ. ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ, ಯಾವುದೇ ವಿವರ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಆ್ಯಪ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.",
        "ಹಲವು ಬಲವಾದ ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು ಕಂಡಿವೆ. ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ, ಉತ್ತರಿಸಬೇಡಿ, OTP/PIN ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಸಂಸ್ಥೆಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿರುವ ವಿವರಗಳಿಂದ ಸಂಪರ್ಕಿಸಿ.",
        "ಇದು ವಂಚನೆಯಾಗಿರುವ ಸಾಧ್ಯತೆ ತುಂಬಾ ಹೆಚ್ಚು. ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ, ಉತ್ತರಿಸಬೇಡಿ, ಹಣ ಪಾವತಿಸಬೇಡಿ, ಏನನ್ನೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ ಅಥವಾ 1930 ಗೆ ಕರೆ ಮಾಡಿ."
      ],
      voiceListening: "ಆಲಿಸುತ್ತಿದೆ... ಈಗ ಮಾತನಾಡಿ.",
      voiceUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಟೈಪಿಂಗ್ ಬೆಂಬಲಿತವಲ್ಲ. ಬದಲಿಗೆ ನಿಮ್ಮ ಫೋನ್ ಕೀಬೋರ್ಡ್‌ನ ಮೈಕ್ರೊಫೋನ್ ಕೀ ಬಳಸಿ.",
      voicePermission: "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ. ಈ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿಸಿ.",
      voiceNoSpeech: "ಯಾವುದೇ ಮಾತು ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      voiceDone: "ಆಯಿತು. ಪಠ್ಯ ಪರಿಶೀಲಿಸಿ, ನಂತರ \"Analyze Risk\" ಒತ್ತಿ.",
      letterDone: "ಪತ್ರ ಸಿದ್ಧವಾಗಿದೆ. ಕಳುಹಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ.",
      letterNeedMsg: "ಮೊದಲು ಮೇಲೆ ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ.",
      translated: "ಪತ್ರವನ್ನು ಭಾಷಾಂತರಿಸಲಾಗಿದೆ. ಉಲ್ಲೇಖಿತ ಸಂದೇಶ ಮತ್ತು ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು ಮೂಲ ಪದಗಳಲ್ಲೇ ಇರುತ್ತವೆ. ಕಳುಹಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ.",
      copied: "ಪತ್ರ ನಕಲಿಸಲಾಗಿದೆ.",
      copyFail: "ನಕಲಿಸಲಾಗಲಿಲ್ಲ. ಪತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಕೈಯಾರೆ ನಕಲಿಸಿ.",
      needEmail: "ಮೊದಲು ಮಾನ್ಯ TO ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ. ಇಲ್ಲದಿದ್ದರೆ ಕೆಳಗಿನ \"Search with Google\" ಬಳಸಿ.",
      emailOpened: "ಪತ್ರದೊಂದಿಗೆ ನಿಮ್ಮ ಇಮೇಲ್ ಆ್ಯಪ್ ತೆರೆಯಬೇಕು. ಅಲ್ಲಿ Send ಒತ್ತುವವರೆಗೆ ಏನೂ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.",
      emailLong: "ಪತ್ರ ಉದ್ದವಾಗಿದೆ, ಆದ್ದರಿಂದ ನಕಲಿಸಲಾಗಿದೆ. ಇಮೇಲ್ ಒಳಗೆ ಅಂಟಿಸಿ (Ctrl+V ಅಥವಾ ಒತ್ತಿ ಹಿಡಿದು Paste).",
      linkCopied: "ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ. ಎಲ್ಲಿ ಬೇಕಾದರೂ ಅಂಟಿಸಿ ಹಂಚಿಕೊಳ್ಳಿ.",
      shared: "ಹಂಚಿಕೊಂಡಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು!",
      shareText: "ಕ್ಲಿಕ್ ಮಾಡುವ ಮೊದಲು ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. CyberSafe ಉಚಿತ ಸಾಧನ:",
      hintOrg: "ಅಧಿಕೃತ ಇಮೇಲ್ ವಿಳಾಸಕ್ಕಾಗಿ ಕೆಳಗಿನ \"Search with Google\" ಬಳಸಿ. ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶದಲ್ಲಿರುವ ವಿವರಗಳನ್ನು ಬಳಸಬೇಡಿ."
    },
    hi: {
      empty: "पहले कोई संदेश या लिंक चिपकाएँ, फिर \"Analyze Risk\" दबाएँ।",
      levels: ["कम जोखिम", "मध्यम जोखिम", "ज़्यादा जोखिम", "बहुत ज़्यादा जोखिम"],
      icons: ["✅", "⚠️", "🚨", "⛔"],
      none: "कोई आम चेतावनी संकेत नहीं मिला। इससे यह साबित नहीं होता कि संदेश सुरक्षित है। आधिकारिक स्रोतों से पुष्टि करें।",
      advice: [
        "यह कम जोखिम वाला लगता है, फिर भी कोई कदम उठाने से पहले आधिकारिक वेबसाइट या ऐप से पुष्टि करें।",
        "कुछ चेतावनी संकेत मिले हैं। लिंक पर क्लिक न करें और कोई जानकारी साझा न करें। आधिकारिक वेबसाइट या ऐप से जाँचें।",
        "कई मज़बूत चेतावनी संकेत मिले हैं। क्लिक न करें, जवाब न दें, OTP/PIN साझा न करें। संस्था की आधिकारिक वेबसाइट के विवरण से संपर्क करें।",
        "यह बहुत संभव है कि यह ठगी है। क्लिक न करें, जवाब न दें, पैसे न भेजें, कुछ भी साझा न करें। cybercrime.gov.in पर रिपोर्ट करें या 1930 पर कॉल करें।"
      ],
      voiceListening: "सुन रहे हैं... अब बोलें।",
      voiceUnsupported: "इस ब्राउज़र में वॉइस टाइपिंग समर्थित नहीं है। इसके बजाय अपने फ़ोन कीबोर्ड की माइक्रोफ़ोन कुंजी उपयोग करें।",
      voicePermission: "माइक्रोफ़ोन की अनुमति रोकी गई है। कृपया इस वेबसाइट के लिए माइक्रोफ़ोन की अनुमति दें।",
      voiceNoSpeech: "कोई आवाज़ नहीं सुनाई दी। कृपया फिर कोशिश करें।",
      voiceDone: "हो गया। टेक्स्ट जाँचें, फिर \"Analyze Risk\" दबाएँ।",
      letterDone: "पत्र तैयार है। भेजने से पहले उसे जाँच लें।",
      letterNeedMsg: "पहले ऊपर संदिग्ध संदेश चिपकाएँ।",
      translated: "पत्र का अनुवाद हो गया। उद्धृत संदेश और चेतावनी संकेत अपने मूल शब्दों में ही रहते हैं। भेजने से पहले जाँच लें।",
      copied: "पत्र कॉपी हो गया।",
      copyFail: "कॉपी नहीं हो सका। कृपया पत्र चुनकर हाथ से कॉपी करें।",
      needEmail: "पहले सही TO ईमेल पता भरें। न हो तो नीचे \"Search with Google\" उपयोग करें।",
      emailOpened: "पत्र के साथ आपका ईमेल ऐप खुलना चाहिए। वहाँ Send दबाने तक कुछ नहीं भेजा जाता।",
      emailLong: "पत्र लंबा है, इसलिए कॉपी कर दिया गया है। इसे ईमेल में चिपकाएँ (Ctrl+V या देर तक दबाकर Paste)।",
      linkCopied: "लिंक कॉपी हो गया। कहीं भी चिपकाकर साझा करें।",
      shared: "साझा करने के लिए धन्यवाद!",
      shareText: "क्लिक करने से पहले संदिग्ध संदेश जाँचें। CyberSafe का मुफ़्त टूल:",
      hintOrg: "आधिकारिक ईमेल पते के लिए नीचे \"Search with Google\" उपयोग करें। संदिग्ध संदेश में दिए विवरण का उपयोग न करें।"
    }
  };
  function U(key) { var set = UI[pageLang()] || UI.en; return set[key] !== undefined ? set[key] : UI.en[key]; }

  // ---------------------------------------------------
  // Warning-sign rules (English, Kannada, Hindi)
  // latin = matched as whole-word starts, indic = matched anywhere
  // ---------------------------------------------------
  var RULES = [
    { id: "urgency", w: 15,
      latin: ["immediate\\w*", "urgent\\w*", "today", "within \\d+ ?(?:hours|hrs|mins|minutes)", "expire\\w*", "last chance", "final (?:warning|notice)", "act now", "right now", "asap"],
      indic: ["ತಕ್ಷಣ", "ತುರ್ತು", "ಇಂದೇ", "ಕೊನೆಯ ಎಚ್ಚರಿಕೆ", "ಕೊನೆಯ ಅವಕಾಶ", "तुरंत", "फौरन", "आज ही", "अंतिम चेतावनी", "अंतिम अवसर", "घंटे के अंदर", "घंटों में"],
      t: { en: "Creates urgency or pressure to act quickly.",
           kn: "ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳುವಂತೆ ಒತ್ತಡ ಹಾಕುತ್ತದೆ.",
           hi: "जल्दबाज़ी में कदम उठाने का दबाव बनाया गया है।" } },
    { id: "threat", w: 20,
      latin: ["block\\w*", "suspend\\w*", "deactivat\\w*", "clos(?:ed|ure)", "freez\\w*", "legal action", "penalty", "terminat\\w*", "disconnect\\w*"],
      indic: ["ಬ್ಲಾಕ್", "ನಿರ್ಬಂಧ", "ಸ್ಥಗಿತ", "ಮುಚ್ಚ", "ಕಾನೂನು ಕ್ರಮ", "ब्लॉक", "बंद", "निलंबित", "कानूनी कार्रवाई", "जुर्माना"],
      t: { en: "Threatens that your account, card or service will be blocked or closed.",
           kn: "ನಿಮ್ಮ ಖಾತೆ, ಕಾರ್ಡ್ ಅಥವಾ ಸೇವೆ ಬ್ಲಾಕ್ ಅಥವಾ ಸ್ಥಗಿತವಾಗುತ್ತದೆ ಎಂದು ಬೆದರಿಸುತ್ತದೆ.",
           hi: "आपका खाता, कार्ड या सेवा ब्लॉक/बंद होने की धमकी दी गई है।" } },
    { id: "sensitive", w: 25,
      latin: ["otp", "pin(?!\\w)", "password\\w*", "cvv", "card number", "aadhaar", "aadhar", "pan card", "account number", "upi pin", "net ?banking", "expiry date"],
      indic: ["ಒಟಿಪಿ", "ಪಿನ್", "ಪಾಸ್‌ವರ್ಡ್", "ಪಾಸ್ವರ್ಡ್", "ಆಧಾರ್", "ಕಾರ್ಡ್ ಸಂಖ್ಯೆ", "ओटीपी", "पिन", "पासवर्ड", "आधार", "सीवीवी", "कार्ड नंबर", "खाता संख्या"],
      t: { en: "Asks for or mentions OTP, PIN, password, card or Aadhaar details. Real banks never ask for these.",
           kn: "ಒಟಿಪಿ, ಪಿನ್, ಪಾಸ್‌ವರ್ಡ್, ಕಾರ್ಡ್ ಅಥವಾ ಆಧಾರ್ ವಿವರಗಳನ್ನು ಕೇಳಲಾಗಿದೆ. ನಿಜವಾದ ಬ್ಯಾಂಕ್‌ಗಳು ಇವನ್ನು ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ.",
           hi: "OTP, PIN, पासवर्ड, कार्ड या आधार की जानकारी माँगी गई है। असली बैंक कभी ये नहीं माँगते।" } },
    { id: "prize", w: 20,
      latin: ["lottery", "prize\\w*", "winner", "you(?:'ve| have)? won", "reward\\w*", "cashback", "refund\\w*", "gift\\w*", "free", "congratulations", "loan approved", "pre-?approved", "guaranteed", "double your", "high returns?", "easy money", "work from home"],
      indic: ["ಲಾಟರಿ", "ಬಹುಮಾನ", "ಗೆದ್ದಿದ್ದೀರಿ", "ಉಚಿತ", "ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್", "ರಿಫಂಡ್", "ಅಭಿನಂದನೆ", "लॉटरी", "इनाम", "जीत", "मुफ़्त", "मुफ्त", "कैशबैक", "रिफंड", "रिफ़ंड", "बधाई"],
      t: { en: "Promises a prize, refund, reward or easy money.",
           kn: "ಬಹುಮಾನ, ರಿಫಂಡ್ ಅಥವಾ ಸುಲಭ ಹಣದ ಆಮಿಷ ತೋರಿಸುತ್ತದೆ.",
           hi: "इनाम, रिफ़ंड या आसान कमाई का लालच दिया गया है।" } },
    { id: "kyc", w: 15,
      latin: ["kyc", "verify your", "re-?verify", "update your", "confirm your", "validate your"],
      indic: ["ಕೆವೈಸಿ", "ನವೀಕರಿಸಿ", "ಪರಿಶೀಲಿಸಿ", "केवाईसी", "अपडेट करें", "सत्यापित करें", "वेरिफाई"],
      t: { en: "Asks you to verify or update KYC or account details.",
           kn: "ಕೆವೈಸಿ ಅಥವಾ ಖಾತೆ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಅಥವಾ ನವೀಕರಿಸಲು ಕೇಳುತ್ತದೆ.",
           hi: "KYC या खाते की जानकारी सत्यापित/अपडेट करने को कहा गया है।" } },
    { id: "pay", w: 15,
      latin: ["pay\\w*", "send money", "transfer\\w*", "processing fee", "registration fee", "deposit\\w*", "customs fee", "advance"],
      indic: ["ಹಣ ಕಳುಹಿಸಿ", "ಪಾವತಿ", "ಶುಲ್ಕ", "ಜಮಾ ಮಾಡಿ", "भुगतान", "पैसे भेज", "ट्रांसफर", "शुल्क", "जमा करें"],
      t: { en: "Asks you to pay or transfer money or a fee.",
           kn: "ಹಣ ಅಥವಾ ಶುಲ್ಕ ಪಾವತಿಸಲು ಕೇಳುತ್ತದೆ.",
           hi: "पैसे या शुल्क भेजने को कहा गया है।" } },
    { id: "imperson", w: 20,
      latin: ["police", "customs", "cbi", "narcotics?", "courier", "digital arrest", "arrest\\w*", "video call", "court", "rbi officer", "trai"],
      indic: ["ಪೊಲೀಸ್", "ಕಸ್ಟಮ್ಸ್", "ಕೊರಿಯರ್", "ಅರೆಸ್ಟ್", "ಬಂಧನ", "ವಿಡಿಯೋ ಕರೆ", "पुलिस", "कस्टम", "कूरियर", "अरेस्ट", "गिरफ्तार", "सीबीआई", "वीडियो कॉल"],
      t: { en: "Mentions police, customs, courier or \"digital arrest\". These are common impersonation scams.",
           kn: "ಪೊಲೀಸ್, ಕಸ್ಟಮ್ಸ್, ಕೊರಿಯರ್ ಅಥವಾ \"ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್\" ಉಲ್ಲೇಖವಿದೆ. ಇವು ಸಾಮಾನ್ಯ ನಕಲಿ ಅಧಿಕಾರಿ ವಂಚನೆಗಳು.",
           hi: "पुलिस, कस्टम, कूरियर या \"डिजिटल अरेस्ट\" का ज़िक्र है। ये अधिकारी बनकर की जाने वाली आम ठगी हैं।" } },
    { id: "click", w: 10,
      latin: ["click\\w*", "tap here", "open the link", "download\\w*", "install\\w*", "apk"],
      indic: ["ಕ್ಲಿಕ್", "ಡೌನ್‌ಲೋಡ್", "ಇನ್‌ಸ್ಟಾಲ್", "क्लिक", "डाउनलोड", "इंस्टॉल"],
      t: { en: "Tells you to click a link, or download or install something.",
           kn: "ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಲು ಅಥವಾ ಏನನ್ನಾದರೂ ಡೌನ್‌ಲೋಡ್/ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಹೇಳುತ್ತದೆ.",
           hi: "लिंक पर क्लिक करने या कुछ डाउनलोड/इंस्टॉल करने को कहा गया है।" } }
  ];

  var LINK_TEXT = {
    link:      { en: "Contains a link. Do not open links from unknown senders.",
                 kn: "ಲಿಂಕ್ ಇದೆ. ಅಪರಿಚಿತರಿಂದ ಬಂದ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಬೇಡಿ.",
                 hi: "इसमें लिंक है। अनजान भेजने वालों के लिंक न खोलें।" },
    shortener: { en: "Uses a shortened link that hides the real website.",
                 kn: "ನಿಜವಾದ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಮರೆಮಾಚುವ ಚಿಕ್ಕ ಲಿಂಕ್ ಬಳಸಿದೆ.",
                 hi: "छोटा लिंक इस्तेमाल हुआ है जो असली वेबसाइट छिपाता है।" },
    ip:        { en: "The link uses a number address instead of a proper website name.",
                 kn: "ಲಿಂಕ್ ಸರಿಯಾದ ವೆಬ್‌ಸೈಟ್ ಹೆಸರಿನ ಬದಲು ಸಂಖ್ಯೆಯ ವಿಳಾಸ ಬಳಸಿದೆ.",
                 hi: "लिंक में वेबसाइट के नाम की जगह नंबर वाला पता है।" },
    tld:       { en: "The link ends with an unusual domain often used in scams.",
                 kn: "ಲಿಂಕ್ ವಂಚನೆಗಳಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ಬಳಸುವ ಅಸಾಮಾನ್ಯ ಡೊಮೇನ್‌ನಲ್ಲಿ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.",
                 hi: "लिंक ऐसे असामान्य डोमेन पर खत्म होता है जो ठगी में आम है।" },
    shout:     { en: "Uses excessive capital letters or exclamation marks.",
                 kn: "ಅತಿಯಾದ ದೊಡ್ಡ ಅಕ್ಷರಗಳು ಅಥವಾ ಆಶ್ಚರ್ಯಸೂಚಕ ಚಿಹ್ನೆಗಳನ್ನು ಬಳಸಿದೆ.",
                 hi: "बहुत ज़्यादा कैपिटल अक्षर या विस्मयादिबोधक चिह्न इस्तेमाल हुए हैं।" }
  };

  var SHORTENERS = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "cutt.ly", "rb.gy", "is.gd", "tiny.cc", "shorturl.at", "ow.ly", "buff.ly", "t.ly", "s.id", "rebrand.ly"];
  var BAD_TLDS = ["xyz", "top", "click", "icu", "live", "online", "site", "buzz", "vip", "cc", "link", "shop", "info", "work", "support", "club"];

  function ruleMatches(rule, text) {
    var re = new RegExp("(?:^|[^a-z0-9])(?:" + rule.latin.join("|") + ")", "i");
    if (re.test(text)) { return true; }
    for (var i = 0; i < rule.indic.length; i++) {
      if (text.indexOf(rule.indic[i]) !== -1) { return true; }
    }
    return false;
  }

  function findUrls(text) {
    var noEmails = text.replace(/\S+@\S+/g, " ");
    var re = /(?:https?:\/\/|www\.)[^\s]+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|net|org|in|co|xyz|top|click|icu|live|online|site|buzz|vip|cc|ly|gl|me|link|info|shop|at|id|is|gy)(?:\/[^\s]*)?/gi;
    return noEmails.match(re) || [];
  }

  function hostOf(url) {
    return url.replace(/^[a-z]+:\/\//i, "").split(/[\/?#:]/)[0].toLowerCase();
  }

  // ---------------------------------------------------
  // Risk analysis
  // ---------------------------------------------------
  var lastAnalysis = null;

  function analyze(raw) {
    var text = String(raw).normalize("NFC").toLowerCase();
    var lang = pageLang();
    var score = 0;
    var reasons = [];
    var hit = {};

    RULES.forEach(function (r) {
      if (ruleMatches(r, text)) { hit[r.id] = true; score += r.w; reasons.push(pick(r.t, lang)); }
    });

    var urls = findUrls(text);
    if (urls.length) {
      score += 10; reasons.push(pick(LINK_TEXT.link, lang));
      var short = false, ip = false, tld = false;
      urls.forEach(function (u) {
        var h = hostOf(u);
        if (SHORTENERS.indexOf(h) !== -1) { short = true; }
        if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h)) { ip = true; }
        if (BAD_TLDS.indexOf(h.split(".").pop()) !== -1) { tld = true; }
      });
      if (short) { score += 15; reasons.push(pick(LINK_TEXT.shortener, lang)); }
      if (ip)    { score += 15; reasons.push(pick(LINK_TEXT.ip, lang)); }
      if (tld)   { score += 10; reasons.push(pick(LINK_TEXT.tld, lang)); }
    }

    var letters = raw.replace(/[^A-Za-z]/g, "");
    var upper = raw.replace(/[^A-Z]/g, "");
    if ((raw.match(/!/g) || []).length >= 3 || (letters.length > 20 && upper.length / letters.length > 0.6)) {
      score += 5; reasons.push(pick(LINK_TEXT.shout, lang));
    }

    if (hit.sensitive && hit.urgency) { score += 10; }
    if (hit.threat && urls.length)    { score += 5; }

    score = Math.max(0, Math.min(100, score));
    var level = score < 20 ? 0 : score < 45 ? 1 : score < 70 ? 2 : 3;
    return { score: score, level: level, reasons: reasons, message: raw.trim(), lang: lang };
  }

  function analyzeMessage() {
    var raw = $("messageInput").value;
    var box = $("result");
    var list = $("reasons");
    var fill = $("scoreFill");
    list.innerHTML = "";

    if (raw.trim() === "") {
      lastAnalysis = null;
      $("riskLevel").textContent = "⚠️ " + U("empty");
      $("riskScore").textContent = "0";
      fill.style.width = "0%";
      fill.className = "score-fill";
      $("safetyAdvice").textContent = "";
      box.classList.remove("hidden");
      $("messageInput").focus();
      return;
    }

    var a = analyze(raw);
    lastAnalysis = a;
    var ui = UI[a.lang] || UI.en;

    $("riskLevel").textContent = ui.icons[a.level] + " " + ui.levels[a.level];
    $("riskScore").textContent = String(a.score);
    fill.className = "score-fill " + ["fill-green", "fill-yellow", "fill-orange", "fill-red"][a.level];
    fill.style.width = "0%";
    setTimeout(function () { fill.style.width = a.score + "%"; }, 30);

    var items = a.reasons.length ? a.reasons : [ui.none];
    items.forEach(function (t) { var li = document.createElement("li"); li.textContent = t; list.appendChild(li); });

    $("safetyAdvice").textContent = ui.advice[a.level];
    box.classList.remove("hidden");
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function clearAll() {
    $("messageInput").value = "";
    $("result").classList.add("hidden");
    $("reasons").innerHTML = "";
    $("scoreFill").style.width = "0%";
    $("generatedLetter").value = "";
    $("letterStatus").textContent = "";
    $("msgVoiceStatus").textContent = "";
    $("letterGenerator").classList.add("hidden");
    lastAnalysis = null;
    $("messageInput").focus();
  }

  function showLetterGenerator() {
    var g = $("letterGenerator");
    g.classList.remove("hidden");
    g.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------------------------------------------------
  // Letter generator (English, Kannada, Hindi)
  // ---------------------------------------------------
  var LETTER = {
    en: { locale: "en-IN", date: "Date", from: "From", to: "To", subject: "Subject",
          subjectLine: "Request to verify a suspicious message",
          dear: "Dear Sir/Madam,",
          intro: "I received the message quoted below. It looks suspicious and may be using the name of your organization.",
          msg: "Message received (original wording):",
          signs: "Warning signs noticed (risk score {s}/100, original wording):",
          details: "Additional details: ",
          ask: "Please confirm whether this message was sent by your organization, and advise me on what to do. I will not act on this message until you confirm.",
          thanks: "Thank you,", sign: "Yours faithfully,",
          name: "[Your name]", addr: "[Your address]", contact: "[Your phone / email]",
          toName: "[Officer / organization name]", toAddr: "[Organization address]" },
    kn: { locale: "kn-IN", date: "ದಿನಾಂಕ", from: "ಇಂದ", to: "ಇವರಿಗೆ", subject: "ವಿಷಯ",
          subjectLine: "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶವನ್ನು ಪರಿಶೀಲಿಸಲು ವಿನಂತಿ",
          dear: "ಮಾನ್ಯರೇ,",
          intro: "ನನಗೆ ಕೆಳಗೆ ಉಲ್ಲೇಖಿಸಿರುವ ಸಂದೇಶ ಬಂದಿದೆ. ಇದು ಅನುಮಾನಾಸ್ಪದವಾಗಿ ಕಾಣುತ್ತಿದೆ ಮತ್ತು ನಿಮ್ಮ ಸಂಸ್ಥೆಯ ಹೆಸರನ್ನು ಬಳಸಿರಬಹುದು.",
          msg: "ಬಂದ ಸಂದೇಶ (ಮೂಲ ಪದಗಳಲ್ಲಿ):",
          signs: "ಗಮನಿಸಿದ ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು (ಅಪಾಯ ಅಂಕ {s}/100, ಮೂಲ ಪದಗಳಲ್ಲಿ):",
          details: "ಹೆಚ್ಚುವರಿ ವಿವರಗಳು: ",
          ask: "ಈ ಸಂದೇಶವನ್ನು ನಿಮ್ಮ ಸಂಸ್ಥೆ ಕಳುಹಿಸಿದೆಯೇ ಎಂದು ದಯವಿಟ್ಟು ದೃಢೀಕರಿಸಿ ಮತ್ತು ನಾನು ಏನು ಮಾಡಬೇಕೆಂದು ತಿಳಿಸಿ. ನೀವು ದೃಢೀಕರಿಸುವವರೆಗೆ ಈ ಸಂದೇಶದ ಮೇಲೆ ನಾನು ಯಾವುದೇ ಕ್ರಮ ಕೈಗೊಳ್ಳುವುದಿಲ್ಲ.",
          thanks: "ಧನ್ಯವಾದಗಳು,", sign: "ತಮ್ಮ ವಿಶ್ವಾಸಿ,",
          name: "[ನಿಮ್ಮ ಹೆಸರು]", addr: "[ನಿಮ್ಮ ವಿಳಾಸ]", contact: "[ನಿಮ್ಮ ಫೋನ್ / ಇಮೇಲ್]",
          toName: "[ಅಧಿಕಾರಿ / ಸಂಸ್ಥೆಯ ಹೆಸರು]", toAddr: "[ಸಂಸ್ಥೆಯ ವಿಳಾಸ]" },
    hi: { locale: "hi-IN", date: "दिनांक", from: "प्रेषक", to: "प्रति", subject: "विषय",
          subjectLine: "संदिग्ध संदेश की पुष्टि के लिए अनुरोध",
          dear: "महोदय/महोदया,",
          intro: "मुझे नीचे उद्धृत संदेश मिला है। यह संदिग्ध लगता है और हो सकता है कि इसमें आपकी संस्था का नाम इस्तेमाल किया गया हो।",
          msg: "प्राप्त संदेश (मूल शब्दों में):",
          signs: "देखे गए चेतावनी संकेत (जोखिम अंक {s}/100, मूल शब्दों में):",
          details: "अतिरिक्त विवरण: ",
          ask: "कृपया पुष्टि करें कि यह संदेश आपकी संस्था ने भेजा है या नहीं, और मुझे बताएँ कि मुझे क्या करना चाहिए। आपकी पुष्टि तक मैं इस संदेश पर कोई कार्रवाई नहीं करूँगा/करूँगी।",
          thanks: "धन्यवाद,", sign: "भवदीय,",
          name: "[आपका नाम]", addr: "[आपका पता]", contact: "[आपका फ़ोन / ईमेल]",
          toName: "[अधिकारी / संस्था का नाम]", toAddr: "[संस्था का पता]" }
  };

  function val(id) { var e = $(id); return e ? e.value.trim() : ""; }

  function buildLetter(lang) {
    var L = LETTER[lang] || LETTER.en;
    var date = new Date().toLocaleDateString(L.locale, { day: "numeric", month: "long", year: "numeric" });
    var message = val("messageInput");
    if (message.length > 800) { message = message.slice(0, 800) + " ..."; }

    var out = [];
    out.push(L.date + ": " + date, "");
    out.push(L.from + ":");
    out.push(val("fromName") || L.name);
    out.push(val("fromAddress") || L.addr);
    out.push(val("fromContact") || L.contact, "");
    out.push(L.to + ":");
    out.push(val("toName") || L.toName);
    out.push(val("toAddress") || L.toAddr);
    if (val("toEmail")) { out.push(val("toEmail")); }
    out.push("");
    out.push(L.subject + ": " + L.subjectLine, "");
    out.push(L.dear, "");
    out.push(L.intro, "");
    out.push(L.msg);
    out.push("\"" + message + "\"", "");

    if (lastAnalysis && lastAnalysis.reasons.length) {
      out.push(L.signs.replace("{s}", String(lastAnalysis.score)));
      lastAnalysis.reasons.forEach(function (r) { out.push("- " + r); });
      out.push("");
    }
    if (val("referenceDetails")) { out.push(L.details + val("referenceDetails"), ""); }

    out.push(L.ask, "");
    out.push(L.thanks, "");
    out.push(L.sign);
    out.push(val("fromName") || L.name);
    out.push(val("fromContact") || L.contact);
    return out.join("\n");
  }

  function letterLang() { var s = $("translateLanguage"); return s ? s.value : "en"; }

  function say(id, text) { var e = $(id); if (e) { e.textContent = text; } }

  function generateLetter() {
    if (val("messageInput") === "") { say("letterStatus", U("letterNeedMsg")); $("messageInput").focus(); return; }
    $("generatedLetter").value = buildLetter(letterLang());
    say("letterStatus", U("letterDone"));
  }

  function translateLetter() {
    if (val("messageInput") === "") { say("letterStatus", U("letterNeedMsg")); return; }
    var lang = letterLang();
    $("generatedLetter").value = buildLetter(lang);
    say("letterStatus", (UI[lang] || UI.en).translated);
  }

  var ORGS = {
    sbi:       { name: "The Branch Manager, State Bank of India (SBI)" },
    otherBank: { name: "The Branch Manager, [Bank name]" },
    telecom:   { name: "The Nodal Officer, [Telecom provider name]" },
    cybercrime:{ name: "The Officer, National Cyber Crime Reporting Portal" }
  };

  function fillToAddress() {
    var key = $("organizationSelect").value;
    if (key === "custom" || !ORGS[key]) { return; }
    $("toName").value = ORGS[key].name;
    say("emailHint", U("hintOrg"));
  }

  function copyToClipboard(text) {
    return new Promise(function (resolve, reject) {
      function fallback() {
        var t = document.createElement("textarea");
        t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
        document.body.appendChild(t); t.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        document.body.removeChild(t);
        ok ? resolve() : reject();
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(resolve).catch(fallback);
      } else { fallback(); }
    });
  }

  function copyLetter() {
    var text = $("generatedLetter").value;
    if (!text.trim()) { generateLetter(); text = $("generatedLetter").value; }
    if (!text.trim()) { return; }
    copyToClipboard(text).then(function () { say("letterStatus", U("copied")); })
                         .catch(function () { say("letterStatus", U("copyFail")); });
  }

  function sendLetterByEmail() {
    var to = val("toEmail");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) { say("letterStatus", U("needEmail")); $("toEmail").focus(); return; }
    if (!$("generatedLetter").value.trim()) { generateLetter(); }
    var letter = $("generatedLetter").value;
    if (!letter.trim()) { return; }

    var L = LETTER[letterLang()] || LETTER.en;
    var subject = L.subjectLine;
    var crlf = function (s) { return s.replace(/\r?\n/g, "\r\n"); };
    var url = "mailto:" + encodeURIComponent(to) + "?subject=" + encodeURIComponent(subject) +
              "&body=" + encodeURIComponent(crlf(letter));

    if (url.length > 1800) {
      copyToClipboard(letter).catch(function () {});
      url = "mailto:" + encodeURIComponent(to) + "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(crlf(L.dear + "\n\n[Paste the letter here]"));
      say("letterStatus", U("emailLong"));
    } else {
      say("letterStatus", U("emailOpened"));
    }
    window.location.href = url;
  }

  // ---------------------------------------------------
  // Voice typing for the message box
  // ---------------------------------------------------
  function startMessageVoice() {
    var status = $("msgVoiceStatus");
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { status.textContent = U("voiceUnsupported"); return; }

    var codes = { en: "en-IN", kn: "kn-IN", hi: "hi-IN" };
    var rec = new SR();
    rec.lang = codes[pageLang()] || "en-IN";
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    var mic = $("msgMicBtn");
    rec.onstart = function () { mic.classList.add("listening"); status.textContent = U("voiceListening"); };
    rec.onresult = function (e) {
      var box = $("messageInput");
      var said = e.results[0][0].transcript;
      box.value = (box.value.trim() ? box.value.trim() + " " : "") + said;
      status.textContent = U("voiceDone");
    };
    rec.onerror = function (e) {
      status.textContent = (e.error === "not-allowed" || e.error === "service-not-allowed") ? U("voicePermission")
                         : (e.error === "no-speech") ? U("voiceNoSpeech") : U("voiceUnsupported");
    };
    rec.onend = function () { mic.classList.remove("listening"); };
    try { rec.start(); } catch (err) { status.textContent = U("voiceUnsupported"); }
  }


  // ---------------------------------------------------
  // Search with Google card (opens Google in a new tab)
  // ---------------------------------------------------
  function googleSearch(text) {
    var box = $("gsQuery");
    var q = (typeof text === "string" ? text : box.value).trim();
    if (q === "") { box.focus(); return; }
    var hl = { en: "en", kn: "kn", hi: "hi" }[pageLang()] || "en";
    var url = "https://www.google.com/search?q=" + encodeURIComponent(q) + "&hl=" + hl;
    var w = window.open(url, "_blank", "noopener");
    if (!w) { window.location.href = url; }
  }

  function googleChip(btn) {
    $("gsQuery").value = btn.textContent.trim();
    googleSearch();
  }

  function startGoogleVoice() {
    var status = $("gsVoiceStatus");
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { status.textContent = U("voiceUnsupported"); return; }
    var codes = { en: "en-IN", kn: "kn-IN", hi: "hi-IN" };
    var rec = new SR();
    rec.lang = codes[pageLang()] || "en-IN";
    rec.interimResults = false;
    var mic = $("gsMicBtn");
    rec.onstart = function () { mic.classList.add("listening"); status.textContent = U("voiceListening"); };
    rec.onresult = function (e) {
      $("gsQuery").value = e.results[0][0].transcript;
      status.textContent = "";
      googleSearch();
    };
    rec.onerror = function (e) {
      status.textContent = (e.error === "not-allowed" || e.error === "service-not-allowed") ? U("voicePermission")
                         : (e.error === "no-speech") ? U("voiceNoSpeech") : U("voiceUnsupported");
    };
    rec.onend = function () { mic.classList.remove("listening"); };
    try { rec.start(); } catch (err) { status.textContent = U("voiceUnsupported"); }
  }

  // ---------------------------------------------------
  // Easy mode, dark mode, sharing
  // ---------------------------------------------------
  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignored */ } }
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  function toggleEasyMode() {
    var on = document.body.classList.toggle("easy-mode");
    $("easyBtn").setAttribute("aria-pressed", String(on));
    store("cs_easy", on ? "1" : "0");
  }

  function toggleDarkMode() {
    var on = document.body.classList.toggle("dark");
    $("darkBtn").setAttribute("aria-pressed", String(on));
    store("cs_dark", on ? "1" : "0");
  }

  function shareWebsite() {
    var url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: "CyberSafe", text: U("shareText"), url: url })
        .then(function () { say("shareStatus", U("shared")); }).catch(function () { /* cancelled */ });
    } else {
      copyToClipboard(url).then(function () { say("shareStatus", U("linkCopied")); })
                          .catch(function () { say("shareStatus", url); });
    }
  }

  function shareOnWhatsApp() {
    var text = U("shareText") + " " + window.location.href;
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (load("cs_easy") === "1") { document.body.classList.add("easy-mode"); $("easyBtn").setAttribute("aria-pressed", "true"); }
    if (load("cs_dark") === "1") { document.body.classList.add("dark"); $("darkBtn").setAttribute("aria-pressed", "true"); }
    // Show the language chosen on the page also as the default for translating the letter
    var gq = $("gsQuery");
    if (gq) { gq.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); googleSearch(); } }); }
    var ls = $("languageSelect");
    if (ls) { ls.addEventListener("change", function () { if (lastAnalysis) { analyzeMessage(); } }); }
  });

  // Functions used by onclick="..." in index.html
  window.analyzeMessage = analyzeMessage;
  window.clearAll = clearAll;
  window.showLetterGenerator = showLetterGenerator;
  window.fillToAddress = fillToAddress;
  window.generateLetter = generateLetter;
  window.translateLetter = translateLetter;
  window.copyLetter = copyLetter;
  window.sendLetterByEmail = sendLetterByEmail;
  window.startMessageVoice = startMessageVoice;
  window.googleSearch = googleSearch;
  window.googleChip = googleChip;
  window.startGoogleVoice = startGoogleVoice;
  window.toggleEasyMode = toggleEasyMode;
  window.toggleDarkMode = toggleDarkMode;
  window.shareWebsite = shareWebsite;
  window.shareOnWhatsApp = shareOnWhatsApp;
})();