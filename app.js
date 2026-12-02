const {useState,useRef,useEffect} = React;

const translations = {
  en: {
    navProducts:"Products", navWhy:"Why RJ", navRegister:"Farmer Registration", navContact:"Contact",
    top:"FARMERS CHOICE",
    eyebrow:"ROOTED IN TRUST. GROWING TOGETHER.",
    heroTitle:"A better start for <span>every harvest.</span>",
    heroText:"Explore RJ BIO SEEDS products, connect with our team and get the information you need before choosing your seeds.",
    explore:"Explore Products", register:"Register as a Farmer", soundOn:"Sound On",soundOff:"Sound Off",note1:"Product information",note2:"Farmer & dealer enquiries",note3:"Support in your language",
    strip1:"Farmer-focused information",strip2:"Product range",strip3:"Direct WhatsApp enquiry",strip4:"Multilingual assistance",
    productsK:"OUR PRODUCT RANGE",productsTitle:"Find the right product information.",productsText:"Browse our featured paddy seed range. Contact our team for availability, suitability and technical product details.",
    ask:"Ask about this product",whyK:"WHY CONNECT WITH RJ BIO SEEDS",whyTitle:"Clear information. Helpful conversations.",whyText:"Choosing seed is an important decision. We make it easier to ask questions, understand product information and connect with our team.",
    why1:"Product information in one place",why1p:"Explore product names and request details directly from our team.",
    why2:"Speak in the language you prefer",why2p:"Use English, Hindi or Marathi on this website.",
    why3:"Simple farmer registration",why3p:"Share your crop and enquiry details through a short form.",
    why4:"Direct WhatsApp connection",why4p:"Your registration opens WhatsApp with your enquiry prepared for sending.",
    regK:"LET'S CONNECT",regTitle:"Farmer & customer registration",regText:"Share a few details. Our team can follow up on your product enquiry and requirements.",
    name:"Full name",mobile:"Mobile / WhatsApp number",district:"District",village:"Village / City",language:"Preferred language",crop:"Crop / seed requirement",land:"Land size (optional)",message:"Your question or requirement",submit:"Continue on WhatsApp",choose:"Select",
    botK:"RJ SEED ASSISTANT",botTitle:"Questions about seeds? Start here.",botText:"Our website assistant can guide you through the product list, registration and contact options. Choose a language and ask a question.",
    botWelcome:"Namaste! I am the RJ BIO SEEDS website assistant. I can share the product names shown here and help you send an enquiry. How can I help?",
    placeholder:"Ask about products, registration...",send:"Send",
    ctaTitle:"Have a question about a product?",ctaText:"Send your requirement to the RJ BIO SEEDS team on WhatsApp.",ctaBtn:"Enquire on WhatsApp",
    footerAbout:"Seed information and farmer enquiries. Please contact the company team for verified product specifications, availability and dealer details.",
    quickProducts:"Products",quickRegister:"Farmer registration",quickContact:"Contact on WhatsApp",
    productNames:["AMRUTBHOG","AMRIT GOLD","CHETAK-115","RAJSHRI","RJ-33"],
    productDesc:"Paddy seed product • Ask our team for verified details",
    productTypeTitle:"Product type",productType:"Paddy seeds",
    productDetailsTitle:"Product information",productDetailsText:"Contact the RJ BIO SEEDS team for verified product specifications and guidance.",
    productAvailabilityTitle:"Availability & suitability",productAvailabilityText:"Availability and suitability can vary by location and season. Confirm with our team before choosing.",
    close:"Close",productEnquire:"Ask our team on WhatsApp",
    greeting:"Hello! I would like information about"
  },
  hi: {
    navProducts:"उत्पाद",navWhy:"RJ क्यों",navRegister:"किसान पंजीकरण",navContact:"संपर्क",
    top:"विश्वसनीय बीज जानकारी • किसान-केंद्रित सहायता • सीधे पूछताछ",
    eyebrow:"विश्वास की जड़ें। साथ मिलकर विकास।",
    heroTitle:"हर फसल की <span>बेहतर शुरुआत।</span>",
    heroText:"RJ BIO SEEDS के उत्पाद देखें, हमारी टीम से जुड़ें और बीज चुनने से पहले जरूरी जानकारी प्राप्त करें।",
    explore:"उत्पाद देखें",register:"किसान के रूप में पंजीकरण",soundOn:"आवाज़ चालू",soundOff:"आवाज़ बंद",note1:"उत्पाद जानकारी",note2:"किसान और डीलर पूछताछ",note3:"आपकी भाषा में सहायता",
    strip1:"किसानों के लिए जानकारी",strip2:"उत्पाद श्रृंखला",strip3:"सीधी WhatsApp पूछताछ",strip4:"बहुभाषी सहायता",
    productsK:"हमारे उत्पाद",productsTitle:"सही उत्पाद की जानकारी पाएं।",productsText:"हमारी प्रमुख धान बीज श्रृंखला देखें। उपलब्धता, उपयुक्तता और तकनीकी जानकारी के लिए हमारी टीम से संपर्क करें।",
    ask:"इस उत्पाद के बारे में पूछें",whyK:"RJ BIO SEEDS से क्यों जुड़ें",whyTitle:"स्पष्ट जानकारी। उपयोगी बातचीत।",whyText:"बीज चुनना एक महत्वपूर्ण निर्णय है। सवाल पूछना, उत्पाद की जानकारी समझना और हमारी टीम से जुड़ना आसान बनाएं।",
    why1:"उत्पाद की जानकारी एक जगह",why1p:"उत्पादों के नाम देखें और सीधे टीम से जानकारी मांगें।",why2:"अपनी पसंद की भाषा में बात करें",why2p:"इस वेबसाइट पर हिंदी, मराठी या अंग्रेजी चुनें।",
    why3:"आसान किसान पंजीकरण",why3p:"छोटे फॉर्म में फसल और पूछताछ की जानकारी दें।",why4:"सीधा WhatsApp संपर्क",why4p:"आपकी जानकारी WhatsApp संदेश में तैयार होकर खुलेगी।",
    regK:"हमसे जुड़ें",regTitle:"किसान और ग्राहक पंजीकरण",regText:"कुछ जानकारी साझा करें। हमारी टीम आपके उत्पाद संबंधी सवाल और जरूरत पर संपर्क कर सकती है।",
    name:"पूरा नाम",mobile:"मोबाइल / WhatsApp नंबर",district:"जिला",village:"गांव / शहर",language:"पसंदीदा भाषा",crop:"फसल / बीज की जरूरत",land:"जमीन का आकार (वैकल्पिक)",message:"आपका सवाल या जरूरत",submit:"WhatsApp पर आगे बढ़ें",choose:"चुनें",
    botK:"RJ बीज सहायक",botTitle:"बीजों के बारे में सवाल? यहां पूछें।",botText:"वेबसाइट सहायक उत्पाद सूची, पंजीकरण और संपर्क विकल्पों में मदद कर सकता है। भाषा चुनकर सवाल पूछें।",
    botWelcome:"नमस्ते! मैं RJ BIO SEEDS वेबसाइट सहायक हूं। यहां दिख रहे उत्पादों के नाम बता सकता हूं और पूछताछ भेजने में मदद कर सकता हूं। बताइए, कैसे मदद करूं?",
    placeholder:"उत्पाद या पंजीकरण के बारे में पूछें...",send:"भेजें",
    ctaTitle:"किसी उत्पाद के बारे में सवाल है?",ctaText:"अपनी जरूरत RJ BIO SEEDS टीम को WhatsApp पर भेजें।",ctaBtn:"WhatsApp पर पूछें",
    footerAbout:"बीज संबंधी जानकारी और किसानों की पूछताछ। प्रमाणित उत्पाद विवरण, उपलब्धता और डीलर जानकारी के लिए कंपनी टीम से संपर्क करें।",
    quickProducts:"उत्पाद",quickRegister:"किसान पंजीकरण",quickContact:"WhatsApp पर संपर्क",
    productNames:["अमृतभोग","अमृत गोल्ड","चेतक-115","राजश्री","RJ-33"],productDesc:"धान बीज उत्पाद • प्रमाणित जानकारी के लिए टीम से पूछें",
    productTypeTitle:"उत्पाद का प्रकार",productType:"धान के बीज",
    productDetailsTitle:"उत्पाद की जानकारी",productDetailsText:"प्रमाणित उत्पाद विवरण और मार्गदर्शन के लिए RJ BIO SEEDS टीम से संपर्क करें।",
    productAvailabilityTitle:"उपलब्धता और उपयुक्तता",productAvailabilityText:"उपलब्धता और उपयुक्तता स्थान और मौसम के अनुसार बदल सकती है। चुनने से पहले हमारी टीम से पुष्टि करें।",
    close:"बंद करें",productEnquire:"WhatsApp पर टीम से पूछें",
    greeting:"नमस्ते! मुझे इस उत्पाद के बारे में जानकारी चाहिए:"
  },
  mr: {
    navProducts:"उत्पादने",navWhy:"RJ का",navRegister:"शेतकरी नोंदणी",navContact:"संपर्क",
    top:"विश्वासार्ह बियाणे माहिती • शेतकरी-केंद्रित मदत • थेट चौकशी",
    eyebrow:"विश्वासाची मुळे. एकत्रित प्रगती.",
    heroTitle:"प्रत्येक पिकाची <span>चांगली सुरुवात.</span>",
    heroText:"RJ BIO SEEDS ची उत्पादने पाहा, आमच्या टीमशी संपर्क साधा आणि बियाणे निवडण्यापूर्वी आवश्यक माहिती मिळवा.",
    explore:"उत्पादने पाहा",register:"शेतकरी म्हणून नोंदणी",soundOn:"आवाज सुरू",soundOff:"आवाज बंद",note1:"उत्पादन माहिती",note2:"शेतकरी आणि डीलर चौकशी",note3:"तुमच्या भाषेत मदत",
    strip1:"शेतकऱ्यांसाठी माहिती",strip2:"उत्पादन श्रेणी",strip3:"थेट WhatsApp चौकशी",strip4:"बहुभाषिक मदत",
    productsK:"आमची उत्पादने",productsTitle:"योग्य उत्पादनाची माहिती मिळवा.",productsText:"आमची निवडक भात बियाणे उत्पादने पाहा. उपलब्धता, उपयुक्तता आणि तांत्रिक माहितीसाठी आमच्या टीमशी संपर्क साधा.",
    ask:"या उत्पादनाबद्दल विचारा",whyK:"RJ BIO SEEDS शी का जोडावे",whyTitle:"स्पष्ट माहिती. उपयुक्त संवाद.",whyText:"बियाण्यांची निवड हा महत्त्वाचा निर्णय आहे. प्रश्न विचारणे, उत्पादन समजून घेणे आणि आमच्या टीमशी जोडणे सोपे करा.",
    why1:"उत्पादनाची माहिती एकाच ठिकाणी",why1p:"उत्पादनांची नावे पाहा आणि थेट टीमकडून माहिती मागवा.",why2:"तुमच्या पसंतीच्या भाषेत संवाद",why2p:"या वेबसाइटवर मराठी, हिंदी किंवा इंग्रजी निवडा.",
    why3:"सोपी शेतकरी नोंदणी",why3p:"पीक आणि चौकशीची माहिती छोट्या फॉर्ममध्ये भरा.",why4:"थेट WhatsApp संपर्क",why4p:"तुमची नोंदणी WhatsApp संदेशासह उघडेल.",
    regK:"चला जोडले जाऊया",regTitle:"शेतकरी आणि ग्राहक नोंदणी",regText:"काही माहिती द्या. आमची टीम तुमच्या उत्पादनविषयक चौकशीसाठी संपर्क करू शकते.",
    name:"पूर्ण नाव",mobile:"मोबाईल / WhatsApp क्रमांक",district:"जिल्हा",village:"गाव / शहर",language:"पसंतीची भाषा",crop:"पीक / बियाण्याची गरज",land:"जमिनीचे क्षेत्र (ऐच्छिक)",message:"तुमचा प्रश्न किंवा गरज",submit:"WhatsApp वर पुढे जा",choose:"निवडा",
    botK:"RJ बियाणे सहाय्यक",botTitle:"बियाण्यांबद्दल प्रश्न? येथे विचारा.",botText:"वेबसाइट सहाय्यक उत्पादन यादी, नोंदणी आणि संपर्क पर्याय समजावू शकतो. भाषा निवडून प्रश्न विचारा.",
    botWelcome:"नमस्कार! मी RJ BIO SEEDS वेबसाइट सहाय्यक आहे. येथे दाखवलेली उत्पादनांची नावे सांगू शकतो आणि चौकशी पाठवण्यास मदत करू शकतो. मी कशी मदत करू?",
    placeholder:"उत्पादन किंवा नोंदणीबद्दल विचारा...",send:"पाठवा",
    ctaTitle:"उत्पादनाबद्दल काही प्रश्न आहेत?",ctaText:"तुमची गरज RJ BIO SEEDS टीमला WhatsApp वर पाठवा.",ctaBtn:"WhatsApp वर चौकशी",
    footerAbout:"बियाण्यांची माहिती आणि शेतकऱ्यांच्या चौकशी. प्रमाणित उत्पादन तपशील, उपलब्धता आणि डीलर माहितीसाठी कंपनी टीमशी संपर्क साधा.",
    quickProducts:"उत्पादने",quickRegister:"शेतकरी नोंदणी",quickContact:"WhatsApp वर संपर्क",
    productNames:["अमृतभोग","अमृत गोल्ड","चेतक-115","राजश्री","RJ-33"],productDesc:"भात बियाणे उत्पादन • खात्रीशीर माहितीसाठी टीमला विचारा",
    productTypeTitle:"उत्पादनाचा प्रकार",productType:"भात बियाणे",
    productDetailsTitle:"उत्पादनाची माहिती",productDetailsText:"प्रमाणित उत्पादन तपशील आणि मार्गदर्शनासाठी RJ BIO SEEDS टीमशी संपर्क साधा.",
    productAvailabilityTitle:"उपलब्धता आणि उपयुक्तता",productAvailabilityText:"उपलब्धता आणि उपयुक्तता ठिकाण व हंगामानुसार बदलू शकते. निवड करण्यापूर्वी आमच्या टीमकडून खात्री करा.",
    close:"बंद करा",productEnquire:"WhatsApp वर टीमला विचारा",
    greeting:"नमस्कार! मला या उत्पादनाबद्दल माहिती हवी आहे:"
  }
};

const productColors = ["red","green","blue","maroon","white"];
const productEnglish = ["AMRUTBHOG","AMRIT GOLD","CHETAK-115","RAJSHRI","RJ-33"];

function App(){
  const [lang,setLang]=useState("en");
  const [menu,setMenu]=useState(false);
  const [chatOpen,setChatOpen]=useState(false);
  const [messages,setMessages]=useState([]);
  const [chatInput,setChatInput]=useState("");
  const [toast,setToast]=useState("");
  const [selectedProduct,setSelectedProduct]=useState(null);
  const [videoMuted,setVideoMuted]=useState(true);
  const heroVideo=useRef(null);
  const productDialog=useRef(null);
  const t=translations[lang];
  const WA_NUMBER="917030898000";

  useEffect(()=>{
    const dialog=productDialog.current;
    if(!dialog)return;
    if(selectedProduct!==null&&!dialog.open)dialog.showModal();
    else if(selectedProduct===null&&dialog.open)dialog.close();
  },[selectedProduct]);

  function toggleHeroSound(){
    const video=heroVideo.current;
    if(!video)return;
    const muted=!video.muted;
    video.muted=muted;
    setVideoMuted(muted);
    if(muted)return;
    video.play().catch(error=>console.error("Unable to enable the hero video sound.",error));
  }
  function notify(msg){setToast(msg);setTimeout(()=>setToast(""),2800)}
  function waOpen(text){
    window.open("https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(text),"_blank","noopener,noreferrer");
  }
  function register(e){
    e.preventDefault();const d=new FormData(e.currentTarget);
    const msg=`RJ BIO SEEDS – Farmer / Customer Enquiry\nName: ${d.get("name")}\nMobile: ${d.get("mobile")}\nDistrict: ${d.get("district")}\nVillage/City: ${d.get("village")}\nPreferred language: ${d.get("language")}\nCrop/Seed requirement: ${d.get("crop")}\nLand size: ${d.get("land")||"Not provided"}\nMessage: ${d.get("message")||"Please contact me."}`;
    waOpen(msg);
  }
  function answerBot(q){
    const s=q.toLowerCase();
    let ans;
    const products=productEnglish.join(", ");
    if(/hello|hi|namaste|नमस्ते|नमस्कार|हॅलो|हाय/.test(s)) ans=t.botWelcome;
    else if(/product|seed|धान|बियाणे|बीज|उत्पादन|अमृत|राजश्री|chetak|rj-33|amrut/.test(s))
      ans= lang==="mr" ? `आमच्या वेबसाइटवर ही उत्पादने दाखवली आहेत: ${t.productNames.join(", ")}. प्रत्येक उत्पादनाची उपलब्धता, वैशिष्ट्ये आणि योग्यतेबद्दल खात्रीशीर माहितीसाठी कृपया टीमला WhatsApp वर विचारा.` :
          lang==="hi" ? `हमारी वेबसाइट पर ये उत्पाद दिखाए गए हैं: ${t.productNames.join(", ")}। उपलब्धता, विशेषताओं और उपयुक्तता की सही जानकारी के लिए कृपया टीम से WhatsApp पर पूछें।` :
          `Featured products on this website: ${products}. For verified specifications, availability and suitability, please ask our team on WhatsApp.`;
    else if(/register|registration|नोंदणी|पंजीकरण|फॉर्म|form/.test(s))
      ans=lang==="mr"?"शेतकरी नोंदणी फॉर्म भरा. सबमिट केल्यावर तुमचा तपशील WhatsApp संदेशात उघडेल. पाठवण्यापूर्वी संदेश तपासा.":lang==="hi"?"किसान पंजीकरण फॉर्म भरें। सबमिट करने पर आपकी जानकारी WhatsApp संदेश में खुलेगी। भेजने से पहले संदेश जांच लें।":"Please complete the Farmer Registration form. It prepares your details in WhatsApp; review and send the message.";
    else if(/dealer|डीलर|विक्रेता|distributor|वितरक/.test(s))
      ans=lang==="mr"?"डीलर किंवा वितरक चौकशीसाठी WhatsApp वर तुमचे शहर, जिल्हा आणि संपर्क तपशील पाठवा.":lang==="hi"?"डीलर या वितरक पूछताछ के लिए WhatsApp पर अपना शहर, जिला और संपर्क विवरण भेजें।":"For dealer or distributor enquiries, send your city, district and contact details to our team on WhatsApp.";
    else if(/price|rate|किंमत|भाव|दाम|कीमत/.test(s))
      ans=lang==="mr"?"किंमत ठिकाण, पॅक आकार आणि उपलब्धतेनुसार बदलू शकते. अचूक माहितीसाठी टीमशी संपर्क साधा.":lang==="hi"?"कीमत स्थान, पैक आकार और उपलब्धता के अनुसार बदल सकती है। सही जानकारी के लिए टीम से संपर्क करें।":"Pricing may vary by location, pack size and availability. Please contact our team for current details.";
    else if(/contact|whatsapp|संपर्क|फोन|मोबाइल/.test(s))
      ans=lang==="mr"?"या पेजवरील WhatsApp चौकशी बटण वापरा किंवा नोंदणी फॉर्म भरा.":lang==="hi"?"इस पेज पर WhatsApp पूछताछ बटन का उपयोग करें या पंजीकरण फॉर्म भरें।":"Use the WhatsApp enquiry button on this page or complete the registration form.";
    else ans=lang==="mr"?"मला तुमचा प्रश्न समजून घ्यायला आणखी माहिती हवी आहे. कृपया उत्पादनाचे नाव, जिल्हा आणि तुमची गरज सांगा किंवा टीमला WhatsApp करा.":lang==="hi"?"आपका सवाल बेहतर समझने के लिए कृपया उत्पाद का नाम, जिला और अपनी जरूरत बताएं या टीम को WhatsApp करें।":"I need a little more detail to guide you. Please share the product name, district and requirement, or contact our team on WhatsApp.";
    return ans;
  }
  function sendChat(text=chatInput){
    if(!text.trim())return;
    const reply=answerBot(text);
    setMessages(m=>[...m,{from:"user",text},{from:"bot",text:reply}]);setChatInput("");
  }
  const products = t.productNames;
  return <React.Fragment>
    <div className="topline"><div className="container"><strong>{t.top}</strong><a href={"https://wa.me/"+WA_NUMBER} target="_blank" rel="noopener noreferrer">ENQUIRIES: WHATSAPP 70308 98000</a></div></div>
    <header><div className="container nav">
      <a className="brand nav-brand" href="#home" aria-label="RJ BIO SEEDS home"><img className="brand-logo" src="assets/rj-bio-seeds-logo.png" alt="RJ BIO SEEDS"/></a>
      <nav className={"navlinks "+(menu?"show":"")}>
        <a href="#products" onClick={()=>setMenu(false)}>{t.navProducts}</a><a href="#why" onClick={()=>setMenu(false)}>{t.navWhy}</a><a href="#register" onClick={()=>setMenu(false)}>{t.navRegister}</a><a href="#contact" onClick={()=>setMenu(false)}>{t.navContact}</a>
      </nav>
      <div className="navright">
        <select className="lang" aria-label="Choose language" value={lang} onChange={e=>{setLang(e.target.value);setMessages([])}}><option value="en">EN</option><option value="hi">हिंदी</option><option value="mr">मराठी</option></select>
        <a className="btn small" href="#register">{t.register}</a><button className="menu" onClick={()=>setMenu(!menu)} aria-label="Open menu">☰</button>
      </div>
    </div></header>

    <main>
      <section className="hero" id="home">
        <video className="hero-video" ref={heroVideo} muted={videoMuted} autoPlay loop playsInline preload="metadata">
          <source src="vidio/BALAJI%20751%20changes%20115%20to%20120.mp4" type="video/mp4"/>
          Your browser does not support the video element.
        </video>
        <button className="video-toggle" type="button" onClick={toggleHeroSound} aria-label={videoMuted?t.soundOn:t.soundOff} title={videoMuted?t.soundOn:t.soundOff}>
          {videoMuted?"🔇":"🔊"}
        </button>
        <div className="hero-actions">
          <a className="btn small gold" href="#products">{t.explore} <span>↗</span></a>
          <a className="btn small register-3d" href="#register">{t.register} <span>↗</span></a>
        </div>
      </section>

      <div className="trust-strip"><div className="container trust-grid">
        {[t.strip1,t.strip2,t.strip3,t.strip4].map((x,i)=><div className="trust-item" key={i}><div className="trust-icon">{["🌾","🌱","💬","🌐"][i]}</div>{x}</div>)}
      </div></div>

      <section id="products"><div className="container">
        <div className="section-head"><div><div className="kicker">{t.productsK}</div><h2>{t.productsTitle}</h2><p>{t.productsText}</p></div><a className="btn light" href="#register">{t.register} ↗</a></div>
        <div className="products">{products.map((p,i)=><article className="product" key={i}>
          <div className="pack"><div className={"sack "+productColors[i]}><span className="logo">RJ</span><b>{p}</b><small>PADDY SEEDS</small><span className="rice">🌾</span></div></div>
          <div className="product-info"><h3>{p}</h3><p>{t.productDesc}</p><button className="text-link" type="button" aria-haspopup="dialog" onClick={()=>setSelectedProduct(i)}>{t.ask} ↗</button></div>
        </article>)}</div>
      </div></section>

      <dialog className="product-dialog" ref={productDialog} aria-labelledby="product-dialog-title" onCancel={()=>setSelectedProduct(null)} onClose={()=>setSelectedProduct(null)} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
        {selectedProduct!==null&&<div className="product-detail-layout">
          <button className="product-dialog-close" type="button" aria-label={t.close} onClick={()=>productDialog.current.close()}>×</button>
          <div className="product-detail-pack" aria-hidden="true">
            <div className={"sack "+productColors[selectedProduct]}><span className="logo">RJ</span><b>{products[selectedProduct]}</b><small>PADDY SEEDS</small><span className="rice">🌾</span></div>
          </div>
          <div className="product-detail-content">
            <div className="kicker">{t.productsK}</div>
            <h2 id="product-dialog-title">{products[selectedProduct]}</h2>
            <p className="product-detail-summary">{t.productDesc}</p>
            <div className="product-detail-item"><span>{t.productTypeTitle}</span><strong>{t.productType}</strong></div>
            <div className="product-detail-item"><span>{t.productDetailsTitle}</span><p>{t.productDetailsText}</p></div>
            <div className="product-detail-item"><span>{t.productAvailabilityTitle}</span><p>{t.productAvailabilityText}</p></div>
            <button className="btn product-detail-cta" type="button" onClick={()=>waOpen(`${t.greeting} ${products[selectedProduct]}.`)}>{t.productEnquire} ↗</button>
          </div>
        </div>}
      </dialog>

      <section className="why" id="why"><div className="container why-grid">
        <div className="why-visual"><div className="big-leaf">🌾</div></div>
        <div><div className="kicker">{t.whyK}</div><h2>{t.whyTitle}</h2><p className="intro">{t.whyText}</p>
          <div className="why-list">{[[t.why1,t.why1p],[t.why2,t.why2p],[t.why3,t.why3p],[t.why4,t.why4p]].map((x,i)=><div className="why-item" key={i}><div className="check">✓</div><div><b>{x[0]}</b><p>{x[1]}</p></div></div>)}</div>
        </div>
      </div></section>

      <section className="register" id="register"><div className="container form-layout">
        <div><div className="kicker" style={{color:"#d7e8ae"}}>{t.regK}</div><h2>{t.regTitle}</h2><p className="intro" style={{color:"#d4e1d4"}}>{t.regText}</p>
          <div className="why-list">{[t.why1,t.why2,t.why3].map((x,i)=><div className="why-item" key={i}><div className="check">✓</div><div><b style={{color:"#fff"}}>{x}</b></div></div>)}</div>
        </div>
        <form className="form-card" onSubmit={register}>
          <div className="form-grid">
            <div className="field"><label>{t.name} *</label><input name="name" required placeholder={t.name}/></div>
            <div className="field"><label>{t.mobile} *</label><input name="mobile" required inputMode="tel" pattern="[0-9+ -]{10,16}" placeholder="+91..."/></div>
            <div className="field"><label>{t.district} *</label><input name="district" required placeholder={t.district}/></div>
            <div className="field"><label>{t.village}</label><input name="village" placeholder={t.village}/></div>
            <div className="field"><label>{t.language}</label><select name="language" value={lang==="en"?"English":lang==="hi"?"Hindi":"Marathi"} readOnly><option>English</option><option>Hindi</option><option>Marathi</option></select></div>
            <div className="field"><label>{t.crop} *</label><input name="crop" required placeholder={t.crop}/></div>
            <div className="field"><label>{t.land}</label><input name="land" placeholder="e.g. 2 acres"/></div>
            <div className="field full"><label>{t.message}</label><textarea name="message" placeholder={t.message}></textarea></div>
          </div>
          <button className="btn" type="submit">{t.submit} <span>↗</span></button>
          <div className="form-foot">By continuing, you agree to share these details with RJ BIO SEEDS for responding to your enquiry. WhatsApp will open with a prepared message; you must press Send yourself.</div>
        </form>
      </div></section>

      <section className="roadmap" aria-label="RJ BIO SEEDS company roadmap">
        <img src="image/road%20map.png" alt="RJ BIO SEEDS company roadmap and milestones"/>
      </section>

      <section className="cta" id="contact"><div className="container"><div className="cta-card"><div><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p></div><button className="btn" onClick={()=>waOpen("Hello RJ BIO SEEDS, I would like product information and an enquiry follow-up.")}>{t.ctaBtn} ↗</button></div></div></section>
    </main>

    <footer><div className="container"><div className="footer-grid">
      <div><div className="brand footer-brand"><div className="brand-mark">RJ</div><div>RJ BIO SEEDS<small>GROWING TRUST</small></div></div><p>{t.footerAbout}</p></div>
      <div><h4>{t.quickProducts}</h4><div className="footer-links"><a href="#products">{t.productNames[0]}</a><a href="#products">{t.productNames[1]}</a><a href="#products">{t.productNames[2]}</a><a href="#products">{t.productNames[3]}</a></div></div>
      <div><h4>{t.navContact}</h4><div className="footer-links"><a href="#register">{t.quickRegister}</a><a href="#contact">{t.quickContact}</a><a href="#why">{t.navWhy}</a></div></div>
    </div><div className="copyright"><span>© {new Date().getFullYear()} RJ BIO SEEDS. All rights reserved.</span><span>Product details and availability should be confirmed with the company.</span></div></div></footer>

    <div className={"chat-panel "+(chatOpen?"open":"")}><div className="bot-head"><div className="bot-avatar">RJ</div><div style={{flex:1}}><b>RJ Seed Assistant</b><small>Website demo assistant</small></div><button onClick={()=>setChatOpen(false)} style={{background:"transparent",border:0,color:"#fff",fontSize:20,cursor:"pointer"}}>×</button></div>
      <div className="chatbody">
        {messages.length===0?<div className="bubble">{t.botWelcome}</div>:messages.map((m,i)=><div key={i} style={{display:"flex",justifyContent:m.from==="user"?"flex-end":"flex-start",marginBottom:10}}><div className="bubble" style={m.from==="user"?{background:"#e6f0dc",borderRadius:"15px 4px 15px 15px"}:{}}>{m.text}</div></div>)}
        <div className="quick"><span onClick={()=>sendChat("Show products")}>Products</span><span onClick={()=>sendChat("How to register?")}>Registration</span><span onClick={()=>sendChat("Dealer enquiry")}>Dealer enquiry</span></div>
      </div>
      <div className="bot-bottom"><input value={chatInput} onChange={e=>setChatInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendChat()} placeholder={t.placeholder}/><button onClick={()=>sendChat()}>{t.send}</button></div>
    </div>
    <button className={"chat-fab "+(chatOpen?"chat-fab-hidden":"")} type="button" onClick={()=>setChatOpen(!chatOpen)} aria-label={chatOpen?"Close chat":"Open chat"} title={chatOpen?"Close chat":"Chat with RJ Seed Assistant"}>
      <img src="image/Futuristic%20Robot%20Gardener%20with%20Seedling.png" alt=""/>
      <span className="chat-fab-label" aria-hidden="true">CLICK ME</span>
    </button>
    <div className={"toast "+(toast?"show":"")}>{toast}</div>
  </React.Fragment>
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
