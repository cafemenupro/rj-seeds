import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";

const translations = {
  en: {
    navProducts: "Products",
    navAllProducts: "All Products",
    navWhy: "Founder",
    navRegister: "Farmer Registration",
    navContact: "Contact",
    top: "FARMERS CHOICE",
    eyebrow: "ROOTED IN TRUST. GROWING TOGETHER.",
    heroTitle: "A better start for <span>every harvest.</span>",
    heroText:
      "Explore RJ BIO SEEDS products, connect with our team and get the information you need before choosing your seeds.",
    explore: "Explore Products",
    register: "Register as a Farmer",
    soundOn: "Sound On",
    soundOff: "Sound Off",
    soundError: "Could not start the video audio. Please try again.",
    note1: "Product information",
    note2: "Farmer & dealer enquiries",
    note3: "Support in your language",
    strip1: "Farmer-focused information",
    strip2: "Product range",
    strip3: "Direct WhatsApp enquiry",
    strip4: "Multilingual assistance",
    productsK: "OUR PRODUCT RANGE",
    productsTitle: "Find the right product information.",
    productsText:
      "Browse our featured paddy seed range. Contact our team for availability, suitability and technical product details.",
    launchK: "2027 UPGRADED COLLECTION • LAUNCHING SOON",
    launchTitle: "A new season of seeds is on the way.",
    launchText:
      "Explore archived product designs while we prepare the next RJ BIO SEEDS collection for 2027.",
    launchCta: "Explore the full seed catalogue",
    ask: "Ask about this product",
    whyK: "WHY CONNECT WITH RJ BIO SEEDS",
    whyTitle: "Clear information. Helpful conversations.",
    whyText:
      "Choosing seed is an important decision. We make it easier to ask questions, understand product information and connect with our team.",
    why1: "Product information in one place",
    why1p: "Explore product names and request details directly from our team.",
    why2: "Speak in the language you prefer",
    why2p: "Use English, Hindi or Marathi on this website.",
    why3: "Simple farmer registration",
    why3p: "Share your crop and enquiry details through a short form.",
    why4: "Direct WhatsApp connection",
    why4p:
      "Your registration opens WhatsApp with your enquiry prepared for sending.",
    regK: "LET'S CONNECT",
    regTitle: "Farmer & customer registration",
    regText:
      "Share a few details. Our team can follow up on your product enquiry and requirements.",
    name: "Full name",
    mobile: "Mobile / WhatsApp number",
    district: "District",
    village: "Village / City",
    language: "Preferred language",
    crop: "Crop / seed requirement",
    land: "Land size (optional)",
    message: "Your question or requirement",
    submit: "Continue on WhatsApp",
    choose: "Select",
    botK: "RJ SEED ASSISTANT",
    botTitle: "Questions about seeds? Start here.",
    botText:
      "Our website assistant can guide you through the product list, registration and contact options. Choose a language and ask a question.",
    botWelcome:
      "Namaste! I am the RJ BIO SEEDS assistant. Tell me what you are growing or ask about our products, and I will help with the information available.",
    placeholder: "Ask about products or farming...",
    send: "Send",
    botThinking: "Thinking...",
    botError:
      "I could not reach the AI assistant just now. Please try again or contact our team on WhatsApp.",
    ctaTitle: "Have a question about a product?",
    ctaText: "Send your requirement to the RJ BIO SEEDS team on WhatsApp.",
    ctaBtn: "Enquire on WhatsApp",
    footerAbout:
      "Seed information and farmer enquiries. Please contact the company team for verified product specifications, availability and dealer details.",
    quickProducts: "Products",
    quickRegister: "Farmer registration",
    quickContact: "Contact on WhatsApp",
    productDesc: "Paddy seed product • Ask our team for verified details",
    productPackSizeTitle: "Pack size",
    productTypeTitle: "Product type",
    productType: "Paddy seeds",
    productVarietyTitle: "Variety / seed company",
    productSegmentTitle: "Segment",
    productFeaturesTitle: "Features listed on the portfolio poster",
    productSourceNote:
      "Details transcribed from the supplied portfolio poster. Please confirm specifications with RJ BIO SEEDS before choosing.",
    founderK: "FOUNDER",
    founderRole: "Founder, RJ BIO SEEDS Pvt. Ltd.",
    close: "Close",
    productEnquire: "Ask our team on WhatsApp",
    greeting: "Hello! I would like information about",
  },
  hi: {
    navProducts: "उत्पाद",
    navAllProducts: "सभी उत्पाद",
    navWhy: "संस्थापक",
    navRegister: "किसान पंजीकरण",
    navContact: "संपर्क",
    top: "विश्वसनीय बीज जानकारी • किसान-केंद्रित सहायता • सीधे पूछताछ",
    eyebrow: "विश्वास की जड़ें। साथ मिलकर विकास।",
    heroTitle: "हर फसल की <span>बेहतर शुरुआत।</span>",
    heroText:
      "RJ BIO SEEDS के उत्पाद देखें, हमारी टीम से जुड़ें और बीज चुनने से पहले जरूरी जानकारी प्राप्त करें।",
    explore: "उत्पाद देखें",
    register: "किसान के रूप में पंजीकरण",
    soundOn: "आवाज़ चालू",
    soundOff: "आवाज़ बंद",
    soundError: "वीडियो की आवाज़ शुरू नहीं हो सकी। कृपया फिर कोशिश करें।",
    note1: "उत्पाद जानकारी",
    note2: "किसान और डीलर पूछताछ",
    note3: "आपकी भाषा में सहायता",
    strip1: "किसानों के लिए जानकारी",
    strip2: "उत्पाद श्रृंखला",
    strip3: "सीधी WhatsApp पूछताछ",
    strip4: "बहुभाषी सहायता",
    productsK: "हमारे उत्पाद",
    productsTitle: "सही उत्पाद की जानकारी पाएं।",
    productsText:
      "हमारी प्रमुख धान बीज श्रृंखला देखें। उपलब्धता, उपयुक्तता और तकनीकी जानकारी के लिए हमारी टीम से संपर्क करें।",
    launchK: "2027 की नई श्रृंखला • जल्द लॉन्च",
    launchTitle: "बीजों का नया सीज़न जल्द आ रहा है।",
    launchText:
      "2027 की नई RJ BIO SEEDS श्रृंखला की तैयारी के दौरान पुराने उत्पाद डिज़ाइन देखें।",
    launchCta: "पूरी बीज सूची देखें",
    ask: "इस उत्पाद के बारे में पूछें",
    whyK: "RJ BIO SEEDS से क्यों जुड़ें",
    whyTitle: "स्पष्ट जानकारी। उपयोगी बातचीत।",
    whyText:
      "बीज चुनना एक महत्वपूर्ण निर्णय है। सवाल पूछना, उत्पाद की जानकारी समझना और हमारी टीम से जुड़ना आसान बनाएं।",
    why1: "उत्पाद की जानकारी एक जगह",
    why1p: "उत्पादों के नाम देखें और सीधे टीम से जानकारी मांगें।",
    why2: "अपनी पसंद की भाषा में बात करें",
    why2p: "इस वेबसाइट पर हिंदी, मराठी या अंग्रेजी चुनें।",
    why3: "आसान किसान पंजीकरण",
    why3p: "छोटे फॉर्म में फसल और पूछताछ की जानकारी दें।",
    why4: "सीधा WhatsApp संपर्क",
    why4p: "आपकी जानकारी WhatsApp संदेश में तैयार होकर खुलेगी।",
    regK: "हमसे जुड़ें",
    regTitle: "किसान और ग्राहक पंजीकरण",
    regText:
      "कुछ जानकारी साझा करें। हमारी टीम आपके उत्पाद संबंधी सवाल और जरूरत पर संपर्क कर सकती है।",
    name: "पूरा नाम",
    mobile: "मोबाइल / WhatsApp नंबर",
    district: "जिला",
    village: "गांव / शहर",
    language: "पसंदीदा भाषा",
    crop: "फसल / बीज की जरूरत",
    land: "जमीन का आकार (वैकल्पिक)",
    message: "आपका सवाल या जरूरत",
    submit: "WhatsApp पर आगे बढ़ें",
    choose: "चुनें",
    botK: "RJ बीज सहायक",
    botTitle: "बीजों के बारे में सवाल? यहां पूछें।",
    botText:
      "वेबसाइट सहायक उत्पाद सूची, पंजीकरण और संपर्क विकल्पों में मदद कर सकता है। भाषा चुनकर सवाल पूछें।",
    botWelcome:
      "नमस्ते! मैं RJ BIO SEEDS का सहायक हूं। आप क्या उगा रहे हैं बताएं या हमारे उत्पादों के बारे में पूछें—उपलब्ध जानकारी के आधार पर मदद करूंगा।",
    placeholder: "उत्पाद या खेती के बारे में पूछें...",
    send: "भेजें",
    botThinking: "जवाब तैयार कर रहा हूं...",
    botError:
      "अभी AI सहायक से संपर्क नहीं हो पाया। कृपया फिर कोशिश करें या WhatsApp पर हमारी टीम से संपर्क करें।",
    ctaTitle: "किसी उत्पाद के बारे में सवाल है?",
    ctaText: "अपनी जरूरत RJ BIO SEEDS टीम को WhatsApp पर भेजें।",
    ctaBtn: "WhatsApp पर पूछें",
    footerAbout:
      "बीज संबंधी जानकारी और किसानों की पूछताछ। प्रमाणित उत्पाद विवरण, उपलब्धता और डीलर जानकारी के लिए कंपनी टीम से संपर्क करें।",
    quickProducts: "उत्पाद",
    quickRegister: "किसान पंजीकरण",
    quickContact: "WhatsApp पर संपर्क",
    productDesc: "धान बीज उत्पाद • प्रमाणित जानकारी के लिए टीम से पूछें",
    productPackSizeTitle: "पैक का वजन",
    productTypeTitle: "उत्पाद का प्रकार",
    productType: "धान के बीज",
    productVarietyTitle: "वैरायटी / बीज कंपनी",
    productSegmentTitle: "सेगमेंट",
    productFeaturesTitle: "पोर्टफोलियो पोस्टर में दी गई विशेषताएं",
    productSourceNote:
      "यह जानकारी दिए गए पोर्टफोलियो पोस्टर से ली गई है। बीज चुनने से पहले RJ BIO SEEDS से इसकी पुष्टि करें।",
    founderK: "संस्थापक",
    founderRole: "RJ BIO SEEDS प्रा. लि. के संस्थापक",
    close: "बंद करें",
    productEnquire: "WhatsApp पर टीम से पूछें",
    greeting: "नमस्ते! मुझे इस उत्पाद के बारे में जानकारी चाहिए:",
  },
  mr: {
    navProducts: "उत्पादने",
    navAllProducts: "सर्व उत्पादने",
    navWhy: "संस्थापक",
    navRegister: "शेतकरी नोंदणी",
    navContact: "संपर्क",
    top: "विश्वासार्ह बियाणे माहिती • शेतकरी-केंद्रित मदत • थेट चौकशी",
    eyebrow: "विश्वासाची मुळे. एकत्रित प्रगती.",
    heroTitle: "प्रत्येक पिकाची <span>चांगली सुरुवात.</span>",
    heroText:
      "RJ BIO SEEDS ची उत्पादने पाहा, आमच्या टीमशी संपर्क साधा आणि बियाणे निवडण्यापूर्वी आवश्यक माहिती मिळवा.",
    explore: "उत्पादने पाहा",
    register: "शेतकरी म्हणून नोंदणी",
    soundOn: "आवाज सुरू",
    soundOff: "आवाज बंद",
    soundError: "व्हिडिओचा आवाज सुरू झाला नाही. कृपया पुन्हा प्रयत्न करा.",
    note1: "उत्पादन माहिती",
    note2: "शेतकरी आणि डीलर चौकशी",
    note3: "तुमच्या भाषेत मदत",
    strip1: "शेतकऱ्यांसाठी माहिती",
    strip2: "उत्पादन श्रेणी",
    strip3: "थेट WhatsApp चौकशी",
    strip4: "बहुभाषिक मदत",
    productsK: "आमची उत्पादने",
    productsTitle: "योग्य उत्पादनाची माहिती मिळवा.",
    productsText:
      "आमची निवडक भात बियाणे उत्पादने पाहा. उपलब्धता, उपयुक्तता आणि तांत्रिक माहितीसाठी आमच्या टीमशी संपर्क साधा.",
    launchK: "2027 ची नवीन श्रेणी • लवकरच लॉन्च",
    launchTitle: "बियाण्यांचा नवा हंगाम लवकरच येत आहे.",
    launchText:
      "2027 च्या RJ BIO SEEDS नवीन श्रेणीची तयारी सुरू असताना जुने उत्पादन डिझाइन पाहा.",
    launchCta: "संपूर्ण बियाणे कॅटलॉग पाहा",
    ask: "या उत्पादनाबद्दल विचारा",
    whyK: "RJ BIO SEEDS शी का जोडावे",
    whyTitle: "स्पष्ट माहिती. उपयुक्त संवाद.",
    whyText:
      "बियाण्यांची निवड हा महत्त्वाचा निर्णय आहे. प्रश्न विचारणे, उत्पादन समजून घेणे आणि आमच्या टीमशी जोडणे सोपे करा.",
    why1: "उत्पादनाची माहिती एकाच ठिकाणी",
    why1p: "उत्पादनांची नावे पाहा आणि थेट टीमकडून माहिती मागवा.",
    why2: "तुमच्या पसंतीच्या भाषेत संवाद",
    why2p: "या वेबसाइटवर मराठी, हिंदी किंवा इंग्रजी निवडा.",
    why3: "सोपी शेतकरी नोंदणी",
    why3p: "पीक आणि चौकशीची माहिती छोट्या फॉर्ममध्ये भरा.",
    why4: "थेट WhatsApp संपर्क",
    why4p: "तुमची नोंदणी WhatsApp संदेशासह उघडेल.",
    regK: "चला जोडले जाऊया",
    regTitle: "शेतकरी आणि ग्राहक नोंदणी",
    regText:
      "काही माहिती द्या. आमची टीम तुमच्या उत्पादनविषयक चौकशीसाठी संपर्क करू शकते.",
    name: "पूर्ण नाव",
    mobile: "मोबाईल / WhatsApp क्रमांक",
    district: "जिल्हा",
    village: "गाव / शहर",
    language: "पसंतीची भाषा",
    crop: "पीक / बियाण्याची गरज",
    land: "जमिनीचे क्षेत्र (ऐच्छिक)",
    message: "तुमचा प्रश्न किंवा गरज",
    submit: "WhatsApp वर पुढे जा",
    choose: "निवडा",
    botK: "RJ बियाणे सहाय्यक",
    botTitle: "बियाण्यांबद्दल प्रश्न? येथे विचारा.",
    botText:
      "वेबसाइट सहाय्यक उत्पादन यादी, नोंदणी आणि संपर्क पर्याय समजावू शकतो. भाषा निवडून प्रश्न विचारा.",
    botWelcome:
      "नमस्कार! मी RJ BIO SEEDS चा सहाय्यक आहे. तुम्ही काय पिकवत आहात ते सांगा किंवा आमच्या उत्पादनांबद्दल विचारा—उपलब्ध माहितीनुसार मदत करेन.",
    placeholder: "उत्पादन किंवा शेतीबद्दल विचारा...",
    send: "पाठवा",
    botThinking: "उत्तर तयार करत आहे...",
    botError:
      "आत्ता AI सहाय्यकाशी संपर्क होऊ शकला नाही. कृपया पुन्हा प्रयत्न करा किंवा WhatsApp वर आमच्या टीमशी संपर्क साधा.",
    ctaTitle: "उत्पादनाबद्दल काही प्रश्न आहेत?",
    ctaText: "तुमची गरज RJ BIO SEEDS टीमला WhatsApp वर पाठवा.",
    ctaBtn: "WhatsApp वर चौकशी",
    footerAbout:
      "बियाण्यांची माहिती आणि शेतकऱ्यांच्या चौकशी. प्रमाणित उत्पादन तपशील, उपलब्धता आणि डीलर माहितीसाठी कंपनी टीमशी संपर्क साधा.",
    quickProducts: "उत्पादने",
    quickRegister: "शेतकरी नोंदणी",
    quickContact: "WhatsApp वर संपर्क",
    productDesc: "भात बियाणे उत्पादन • खात्रीशीर माहितीसाठी टीमला विचारा",
    productPackSizeTitle: "पॅकचे वजन",
    productTypeTitle: "उत्पादनाचा प्रकार",
    productType: "भात बियाणे",
    productVarietyTitle: "वाण / बियाणे कंपनी",
    productSegmentTitle: "सेगमेंट",
    productFeaturesTitle: "पोर्टफोलिओ पोस्टरवरील वैशिष्ट्ये",
    productSourceNote:
      "ही माहिती दिलेल्या पोर्टफोलिओ पोस्टरवरून घेतली आहे. बियाणे निवडण्यापूर्वी RJ BIO SEEDS कडून तपशीलांची खात्री करा.",
    founderK: "संस्थापक",
    founderRole: "RJ BIO SEEDS प्रा. लि. चे संस्थापक",
    close: "बंद करा",
    productEnquire: "WhatsApp वर टीमला विचारा",
    greeting: "नमस्कार! मला या उत्पादनाबद्दल माहिती हवी आहे:",
  },
};

const products = [
  {
    name: "Vaidehi",
    packSize: "3 kg",
    image: "Vaidehi - Pouch Design - 3 kg.webp",
    variety: "MRP 5477 (Mahyco Seeds)",
    segment: "Fine Segment",
    features: [
      "Long panicle, more grains per panicle",
      "Very good crop appeal",
      "Fine grain – better market price",
      "Grain type: medium slender",
      "Duration: 135 days",
      "Tolerant to Blast, BLB & BPH",
      "Tolerant to lodging, High HNR",
    ],
  },
  {
    name: "RJ Aman Gold",
    packSize: "3 kg",
    image: "RJ Aman Gold - Pouch Design - 3 kg.webp",
    variety: "Aman (Super Seeds)",
    segment: "Fine Segment",
    features: [
      "Crop duration: 130–135 days",
      "Grain type: short fine, medium slender",
      "Plant height: around 100–120 cm",
    ],
  },
  {
    name: "RJ Aman Gold",
    packSize: "6 kg",
    image: "RJ Aman Gold - Pouch Design - 6 kg.webp",
    variety: "Aman (Super Seeds)",
    segment: "Fine Segment",
    features: [
      "Crop duration: 130–135 days",
      "Grain type: short fine, medium slender",
      "Plant height: around 100–120 cm",
    ],
  },
  {
    name: "Raghav",
    packSize: "3 kg",
    image: "Raghav - Pouch Design - 3 kg.webp",
    variety: "Surya-27 (Nath Seeds)",
    segment: "Fine Segment",
    features: [
      "Full maturity: 135–140 days",
      "More productive tillers",
      "Long-cluster panicle",
      "Medium grain, short-fine, high cooking quality grain",
      "Very high yielding capacity",
    ],
  },
  {
    name: "Mithila",
    packSize: "3 kg",
    image: "Mithila- Pouch Design - 3 kg.webp",
    variety: "Khushi 27 (Nath Seeds)",
    segment: "Fine Segment",
    features: [
      "Medium maturity: 120–125 days",
      "High cooking-quality rice",
      "Top yielder in segment",
      "Consistent yield and excellent cooking performance",
    ],
  },
  {
    name: "Kasturi",
    packSize: "3 kg",
    image: "Kasturi- Pouch Design - 3 kg.webp",
    variety: "Dilkhush (Shakti Seeds)",
    segment: "Fine Scented Segment",
    features: [
      "Duration: 120–125 days",
      "Plant height: roughly 100–110 cm",
      "Grain type: fine, slender grains with aroma",
      "Moderate-to-high yield potential",
    ],
  },
  {
    name: "Kanchan",
    packSize: "3 kg",
    image: "Kanchan - Pouch Design - 3 kg.webp",
    variety: "Sunder (Mahindra Seeds)",
    segment: "Super Fine Segment",
    features: [
      "Short duration: 105–110 days",
      "Medium slender, fine grain type",
      "High yield potential in segment",
      "Excellent cooking quality",
    ],
  },
  {
    name: "Dhanraaj",
    packSize: "3 kg",
    image: "Dhanraaj - Pouch Design - 3 kg.webp",
    variety: "GK-Kuber (Savannah)",
    segment: "Fine Segment",
    features: [
      "Duration: 130–135 days",
      "Grain type: medium slender",
      "High yield potential",
      "High tillering and lodging tolerance",
      "Disease tolerance",
      "Compact and non-chaffy panicle",
    ],
  },
  {
    name: "Balwan",
    packSize: "3 kg",
    image: "Balwan- Pouch Design - 3 kg.webp",
    variety: "Leader (Haral Seeds)",
    segment: "Bold Segment",
    features: [
      "Short duration: 115–120 days",
      "11–13 productive tillers",
      "Plant height: 90–100 cm, non-lodging",
      "Grains per panicle: 240–280",
      "Suitable for all paddy-growing areas",
    ],
  },
  {
    name: "Arjun",
    packSize: "3 kg",
    image: "Arjun - Pouch Design - 3 kg.webp",
    variety: "Gaurav (Mahindra Seeds)",
    segment: "Fine Segment",
    features: [
      "Long duration: 130–135 days",
      "Long, compact panicle with a high number of fine grains",
      "High yield",
      "Fine grain with excellent cooking quality",
    ],
  },
  {
    name: "Amrut Gold",
    packSize: "3 kg",
    image: "Amrut Gold - Pouch Design - 3 kg.webp",
    variety: "NR 57 (Nimal Seeds)",
    segment: "Long Bold Indrayani Segment",
    features: [
      "Duration: 125 days",
      "Long, bold grains and lodging resistance",
      "15–17 productive tillers per plant",
      "Panicle length: 26–28 cm",
      "Scented Indrayani segment",
    ],
  },
];

function App() {
  const [lang, setLang] = useState("en");
  const [menu, setMenu] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatMode, setChatMode] = useState("assistant");
  const [toast, setToast] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [soundOn, setSoundOn] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [mobileVideo, setMobileVideo] = useState(
    () => window.matchMedia("(max-width: 950px)").matches,
  );
  const heroVideo = useRef(null);
  const productDialog = useRef(null);
  const t = translations[lang];
  const WA_NUMBER = "917030898000";

  useEffect(() => {
    const dialog = productDialog.current;
    if (!dialog) return;
    if (selectedProduct !== null && !dialog.open) dialog.showModal();
    else if (selectedProduct === null && dialog.open) dialog.close();
  }, [selectedProduct]);

  useEffect(() => {
    const updateHeader = () => {
      const hero = document.querySelector(".hero");
      const heroHeight = hero ? hero.offsetHeight : window.innerHeight;
      setHeaderScrolled(window.scrollY > Math.max(48, heroHeight - 80));
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
  }, []);

  useEffect(() => {
    const updateVideoSource = () =>
      setMobileVideo(window.matchMedia("(max-width: 950px)").matches);
    window.addEventListener("resize", updateVideoSource);
    return () => window.removeEventListener("resize", updateVideoSource);
  }, []);

  function toggleHeroSound() {
    const video = heroVideo.current;
    if (!video) return;
    video.muted = soundOn;
    setSoundOn(!soundOn);
  }
  function notify(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  }
  function waOpen(text) {
    window.open(
      "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text),
      "_blank",
      "noopener,noreferrer",
    );
  }
  function register(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = `RJ BIO SEEDS – Farmer / Customer Enquiry\nName: ${d.get("name")}\nMobile: ${d.get("mobile")}\nDistrict: ${d.get("district")}\nVillage/City: ${d.get("village")}\nPreferred language: ${d.get("language")}\nCrop/Seed requirement: ${d.get("crop")}\nLand size: ${d.get("land") || "Not provided"}\nMessage: ${d.get("message") || "Please contact me."}`;
    waOpen(msg);
  }
  async function sendChat(text = chatInput) {
    const question = text.trim();
    if (!question || chatLoading) return;
    const history = messages.slice(-8).map((message) => ({
      role: message.from === "bot" ? "assistant" : "user",
      text: message.text,
    }));
    setMessages((current) => [...current, { from: "user", text: question }]);
    setChatInput("");
    setChatLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, history, language: lang }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || t.botError);
      if (typeof result.reply !== "string" || !result.reply.trim())
        throw new Error(t.botError);
      setChatMode(result.mode === "local" ? "local" : "ai");
      setMessages((current) => [
        ...current,
        { from: "bot", text: result.reply },
      ]);
    } catch (error) {
      console.error("Unable to get an AI assistant reply.", error);
      setMessages((current) => [
        ...current,
        { from: "bot", text: error.message || t.botError },
      ]);
    } finally {
      setChatLoading(false);
    }
  }
  return (
    <React.Fragment>
      <div className="topline">
        <div className="container">
          <strong>{t.top}</strong>
          <a
            href={"https://wa.me/" + WA_NUMBER}
            target="_blank"
            rel="noopener noreferrer"
          >
            ENQUIRIES: WHATSAPP 70308 98000
          </a>
        </div>
      </div>
      <header className={headerScrolled ? "is-scrolled" : ""}>
        <div className="container nav">
          <a
            className="brand nav-brand"
            href="#home"
            aria-label="RJ BIO SEEDS home"
          >
            <img
              className="brand-logo"
              src="assets/rj-bio-seeds-logo.webp"
              alt="RJ BIO SEEDS"
            />
          </a>
          <nav className={"navlinks " + (menu ? "show" : "")}>
            <a href="#products" onClick={() => setMenu(false)}>
              {t.navProducts}
            </a>
            <a href="products.html" onClick={() => setMenu(false)}>
              {t.navAllProducts}
            </a>
            <a href="#why" onClick={() => setMenu(false)}>
              {t.navWhy}
            </a>
            <a href="#register" onClick={() => setMenu(false)}>
              {t.navRegister}
            </a>
            <a href="#contact" onClick={() => setMenu(false)}>
              {t.navContact}
            </a>
          </nav>
          <div className="navright">
            <select
              className="lang"
              aria-label="Choose language"
              value={lang}
              onChange={(e) => {
                setLang(e.target.value);
                setMessages([]);
              }}
            >
              <option value="en">EN</option>
              <option value="hi">हिंदी</option>
              <option value="mr">मराठी</option>
            </select>
            <a className="btn small" href="#register">
              {t.register}
            </a>
            <button
              className="menu"
              onClick={() => setMenu(!menu)}
              aria-label="Open menu"
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <video
            className="hero-video"
            poster="vidio/BALAJI-751-poster.webp"
            key={mobileVideo ? "mobile" : "desktop"}
            ref={heroVideo}
            src={
              mobileVideo
                ? "vidio/BALAJI-751-mobile.mp4"
                : "vidio/BALAJI-751-desktop.mp4"
            }
            muted={!soundOn}
            autoPlay
            loop
            playsInline
            preload="metadata"
          >
            Your browser does not support the video element.
          </video>
          <button
            className="video-toggle"
            type="button"
            onClick={toggleHeroSound}
            aria-label={soundOn ? t.soundOff : t.soundOn}
            title={soundOn ? t.soundOff : t.soundOn}
          >
            {soundOn ? "🔊" : "🔇"}
          </button>
          <div className="hero-actions">
            <a className="btn small gold" href="#products">
              {t.explore} <span>↗</span>
            </a>
            <a className="btn small register-3d" href="#register">
              {t.register} <span>↗</span>
            </a>
          </div>
        </section>

        <div className="trust-strip">
          <div className="container trust-grid">
            {[t.strip1, t.strip2, t.strip3, t.strip4].map((x, i) => (
              <div className="trust-item" key={i}>
                <div className="trust-icon">{["🌾", "🌱", "💬", "🌐"][i]}</div>
                {x}
              </div>
            ))}
          </div>
        </div>

        <section id="products">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="kicker">{t.productsK}</div>
                <h2>{t.productsTitle}</h2>
                <p>{t.productsText}</p>
              </div>
              <a className="btn light" href="#register">
                {t.register} ↗
              </a>
            </div>
            <div className="products">
              {products.map((p, i) => (
                <article className="product" key={`${p.name}-${p.packSize}`}>
                  <div className="pack">
                    <img
                      src={
                        "Mokups/" +
                        encodeURIComponent(p.image.replace(".webp", "-480.webp"))
                      }
                      srcSet={`Mokups/${encodeURIComponent(
                        p.image.replace(".webp", "-480.webp"),
                      )} 480w, Mokups/${encodeURIComponent(p.image)} 840w`}
                      sizes="(max-width: 720px) 40vw, 260px"
                      alt={`${p.name} ${p.packSize} seed pouch`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="product-info">
                    <h3>{p.name}</h3>
                    <p>{t.productDesc}</p>
                    <span className="product-size">
                      {t.productPackSizeTitle}: <strong>{p.packSize}</strong>
                    </span>
                    <button
                      className="text-link"
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => setSelectedProduct(i)}
                    >
                      {t.ask} ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <section className="launch-banner" aria-labelledby="launch-title">
              <div>
                <span className="launch-kicker">{t.launchK}</span>
                <h3 id="launch-title">{t.launchTitle}</h3>
                <p>{t.launchText}</p>
              </div>
              <a className="btn launch-button" href="products.html">
                {t.launchCta} ↗
              </a>
            </section>
          </div>
        </section>

        <dialog
          className="product-dialog"
          ref={productDialog}
          aria-labelledby="product-dialog-title"
          onCancel={() => setSelectedProduct(null)}
          onClose={() => setSelectedProduct(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
        >
          {selectedProduct !== null && (
            <div className="product-detail-layout">
              <button
                className="product-dialog-close"
                type="button"
                aria-label={t.close}
                onClick={() => productDialog.current.close()}
              >
                ×
              </button>
              <div className="product-detail-pack">
                <img
                  src={
                    "Mokups/" +
                    encodeURIComponent(products[selectedProduct].image)
                  }
                  alt={`${products[selectedProduct].name} ${products[selectedProduct].packSize} seed pouch`}
                />
              </div>
              <div className="product-detail-content">
                <div className="kicker">{t.productsK}</div>
                <h2 id="product-dialog-title">
                  {products[selectedProduct].name}
                </h2>
                <p className="product-detail-summary">{t.productDesc}</p>
                <div className="product-detail-item">
                  <span>{t.productPackSizeTitle}</span>
                  <strong>{products[selectedProduct].packSize}</strong>
                </div>
                <div className="product-detail-item">
                  <span>{t.productTypeTitle}</span>
                  <strong>{t.productType}</strong>
                </div>
                <div className="product-detail-item">
                  <span>{t.productVarietyTitle}</span>
                  <strong>{products[selectedProduct].variety}</strong>
                </div>
                <div className="product-detail-item">
                  <span>{t.productSegmentTitle}</span>
                  <strong>{products[selectedProduct].segment}</strong>
                </div>
                <div className="product-detail-item">
                  <span>{t.productFeaturesTitle}</span>
                  <ul className="product-detail-features">
                    {products[selectedProduct].features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <p className="product-detail-source-note">
                  {t.productSourceNote}
                </p>
                <button
                  className="btn product-detail-cta"
                  type="button"
                  onClick={() =>
                    waOpen(
                      `${t.greeting} ${products[selectedProduct].name} (${products[selectedProduct].packSize}).`,
                    )
                  }
                >
                  {t.productEnquire} ↗
                </button>
              </div>
            </div>
          )}
        </dialog>

        <section className="founder" id="why">
          <div className="container founder-grid">
            <div className="founder-portrait">
              <img
                src="assets/founder-raghavendra-joshi.webp"
                alt="Raghavendra Joshi, founder of RJ BIO SEEDS Pvt. Ltd."
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="founder-profile">
              <div className="founder-brand">
                <img
                  className="founder-logo"
                  src="assets/rj-bio-seeds-logo.webp"
                  alt="RJ BIO SEEDS original logo"
                />
                <h2 className="founder-company-name">RJ BIO SEEDS</h2>
              </div>
              <div className="kicker">{t.founderK}</div>
              <h3 className="founder-name">Raghavendra Joshi</h3>
              <p className="founder-role">{t.founderRole}</p>
            </div>
          </div>
        </section>

        <section className="register" id="register">
          <div className="container form-layout">
            <div>
              <div className="kicker" style={{ color: "#d7e8ae" }}>
                {t.regK}
              </div>
              <h2>{t.regTitle}</h2>
              <p className="intro" style={{ color: "#d4e1d4" }}>
                {t.regText}
              </p>
              <div className="why-list">
                {[t.why1, t.why2, t.why3].map((x, i) => (
                  <div className="why-item" key={i}>
                    <div className="check">✓</div>
                    <div>
                      <b style={{ color: "#fff" }}>{x}</b>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <form className="form-card" onSubmit={register}>
              <div className="form-grid">
                <div className="field">
                  <label>{t.name} *</label>
                  <input name="name" required placeholder={t.name} />
                </div>
                <div className="field">
                  <label>{t.mobile} *</label>
                  <input
                    name="mobile"
                    required
                    inputMode="tel"
                    pattern="[0-9+ -]{10,16}"
                    placeholder="+91..."
                  />
                </div>
                <div className="field">
                  <label>{t.district} *</label>
                  <input name="district" required placeholder={t.district} />
                </div>
                <div className="field">
                  <label>{t.village}</label>
                  <input name="village" placeholder={t.village} />
                </div>
                <div className="field">
                  <label>{t.language}</label>
                  <select
                    name="language"
                    value={
                      lang === "en"
                        ? "English"
                        : lang === "hi"
                          ? "Hindi"
                          : "Marathi"
                    }
                    readOnly
                  >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Marathi</option>
                  </select>
                </div>
                <div className="field">
                  <label>{t.crop} *</label>
                  <input name="crop" required placeholder={t.crop} />
                </div>
                <div className="field">
                  <label>{t.land}</label>
                  <input name="land" placeholder="e.g. 2 acres" />
                </div>
                <div className="field full">
                  <label>{t.message}</label>
                  <textarea name="message" placeholder={t.message}></textarea>
                </div>
              </div>
              <button className="btn" type="submit">
                {t.submit} <span>↗</span>
              </button>
              <div className="form-foot">
                By continuing, you agree to share these details with RJ BIO
                SEEDS for responding to your enquiry. WhatsApp will open with a
                prepared message; you must press Send yourself.
              </div>
            </form>
          </div>
        </section>

        <section className="roadmap" aria-label="RJ BIO SEEDS company roadmap">
          <img
            src="image/road%20map.webp"
            alt="RJ BIO SEEDS company roadmap and milestones"
            loading="lazy"
            decoding="async"
          />
        </section>

        <section className="cta" id="contact">
          <div className="container">
            <div className="cta-card">
              <div>
                <h2>{t.ctaTitle}</h2>
                <p>{t.ctaText}</p>
              </div>
              <button
                className="btn"
                onClick={() =>
                  waOpen(
                    "Hello RJ BIO SEEDS, I would like product information and an enquiry follow-up.",
                  )
                }
              >
                {t.ctaBtn} ↗
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand footer-brand">
                <div className="brand-mark">RJ</div>
                <div>
                  RJ BIO SEEDS<small>GROWING TRUST</small>
                </div>
              </div>
              <p>{t.footerAbout}</p>
            </div>
            <div>
              <h4>{t.quickProducts}</h4>
              <div className="footer-links">
                {products.slice(0, 4).map((product, i) => (
                  <a
                    href="#products"
                    key={`${product.name}-${product.packSize}`}
                  >
                    {product.name}
                    {i === 1 ? ` (${product.packSize})` : ""}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4>{t.navContact}</h4>
              <div className="footer-links">
                <a href="#register">{t.quickRegister}</a>
                <a href="#contact">{t.quickContact}</a>
                <a href="#why">{t.navWhy}</a>
              </div>
            </div>
          </div>
          <div className="copyright">
            <span>
              © {new Date().getFullYear()} RJ BIO SEEDS. All rights reserved.
            </span>
            <span>
              Product details and availability should be confirmed with the
              company.
            </span>
          </div>
        </div>
      </footer>

      <div className={"chat-panel " + (chatOpen ? "open" : "")}>
        <div className="bot-head">
          <div className="bot-avatar">RJ</div>
          <div style={{ flex: 1 }}>
            <b>RJ Seed Assistant</b>
            <small>
              {chatMode === "local"
                ? "Local assistant"
                : chatMode === "ai"
                  ? "AI support"
                  : "English, हिन्दी, मराठी"}{" "}
              · English, हिन्दी, मराठी
            </small>
          </div>
          <button
            onClick={() => setChatOpen(false)}
            style={{
              background: "transparent",
              border: 0,
              color: "#fff",
              fontSize: 20,
              cursor: "pointer",
            }}
          >
            ×
          </button>
        </div>
        <div className="chatbody">
          {messages.length === 0 ? (
            <div className="bubble">{t.botWelcome}</div>
          ) : (
            messages.map((m, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: m.from === "user" ? "flex-end" : "flex-start",
                  marginBottom: 10,
                }}
              >
                <div
                  className="bubble"
                  style={
                    m.from === "user"
                      ? {
                          background: "#e6f0dc",
                          borderRadius: "15px 4px 15px 15px",
                        }
                      : {}
                  }
                >
                  {m.text}
                </div>
              </div>
            ))
          )}
          {chatLoading && (
            <div className="bubble" role="status">
              {t.botThinking}
            </div>
          )}
          <div className="quick">
            <span onClick={() => sendChat("Show products")}>Products</span>
            <span onClick={() => sendChat("How to register?")}>
              Registration
            </span>
            <span onClick={() => sendChat("Dealer enquiry")}>
              Dealer enquiry
            </span>
          </div>
        </div>
        <div className="bot-bottom">
          <input
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendChat()}
            placeholder={t.placeholder}
            disabled={chatLoading}
          />
          <button
            onClick={() => sendChat()}
            disabled={chatLoading || !chatInput.trim()}
          >
            {t.send}
          </button>
        </div>
      </div>
      <button
        className={"chat-fab " + (chatOpen ? "chat-fab-hidden" : "")}
        type="button"
        onClick={() => setChatOpen(!chatOpen)}
        aria-label={chatOpen ? "Close chat" : "Open chat"}
        title={chatOpen ? "Close chat" : "Chat with RJ Seed Assistant"}
      >
        <img
          src="image/Futuristic%20Robot%20Gardener%20with%20Seedling.webp"
          alt=""
        />
        <span className="chat-fab-label" aria-hidden="true">
          CLICK ME
        </span>
      </button>
      <div className={"toast " + (toast ? "show" : "")}>{toast}</div>
    </React.Fragment>
  );
}

createRoot(document.getElementById("root")).render(<App />);
