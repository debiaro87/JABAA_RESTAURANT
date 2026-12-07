const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const languageButtons = document.querySelectorAll(".language-btn");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const translations = {
  en: {
    topbar: "Fresh food • Warm hospitality • Happy moments", whatsappTop: "WhatsApp Us", whatsapp: "WhatsApp", orderWhatsapp: "Ask About Menu on WhatsApp", locationEyebrow: "FIND JABAA", locationTitle: "Easy to find. Easy to enjoy.", locationText: "Visit us at Fincha Awash Building, 2nd Floor.", mapTitle: "Fincha Awash Building", mapSubtitle: "2nd Floor", locationLabel2: "Address", phoneLabel2: "Phone", openMap: "Open in Google Maps", navHome: "Home",
    navMenu: "Menu",
    navAbout: "About",
    navGallery: "Gallery",
    navContact: "Contact",
    callUs: "Call Us",
    welcome: "WELCOME TO JABAA RESTAURANT",
    heroTitle1: "Good Food.",
    heroTitle2: "Happy Moments.",
    heroText: "Enjoy delicious food, warm hospitality, and memorable moments at JABAA Restaurant.",
    explore: "Explore Our Menu",
    findUs: "Find Us",
    location: "📍 Fincha Awash Building, 2nd Floor",
    hours: "🕐 6:00 AM – 12:00 PM",
    menuEyebrow: "OUR MENU",
    menuTitle: "Made to satisfy.",
    menuIntro: "Sample menu for the first website prototype. Actual dishes and prices will be confirmed with JABAA Restaurant.",
    breakfast: "Breakfast",
    mainDishes: "Main Dishes",
    drinks: "Drinks",
    chechebsa: "Chechebsa",
    firfir: "Firfir",
    eggBread: "Egg & Bread Special",
    specialBreakfast: "JABAA Special Breakfast",
    doro: "Doro Wot",
    tibs: "Tibs",
    kitfo: "Kitfo",
    specialTibs: "Special JABAA Tibs",
    coffee: "Ethiopian Coffee",
    macchiato: "Macchiato",
    tea: "Tea",
    juice: "Fresh Juice",
    aboutEyebrow: "ABOUT JABAA",
    aboutTitle: "A place for good food and happy moments.",
    aboutText: "JABAA Restaurant brings together great food and a welcoming atmosphere. Whether you're starting your day with breakfast or meeting friends for a meal, our goal is to make every visit memorable.",
    locationLabel: "Location",
    phoneLabel: "Phone",
    experienceEyebrow: "JABAA EXPERIENCE",
    galleryTitle: "Good food deserves a beautiful setting.",
    galleryText: "Restaurant photos will be added here after the client provides approved images.",
    foodPhoto: "Food Photography",
    interior: "Restaurant Interior",
    coffeeDrinks: "Coffee & Drinks",
    happyMoments: "Happy Moments",
    visitEyebrow: "VISIT JABAA",
    contactTitle: "Come hungry.<br>Leave happy.",
    contactText: "We'd love to welcome you.",
    addressLabel: "📍 Address",
    phoneContact: "📞 Phone",
    hoursLabel: "🕐 Opening Hours",
    callJabaa: "Call JABAA",
    footerText: "JABAA Restaurant — Good Food • Happy Moments",
    footerNote: "Prototype website • Menu and business details to be confirmed with the client"
  },
  om: {
    topbar: "Nyaata haaraa • Simannaa gaarii • Yeroo gammachuu", whatsappTop: "WhatsApp Nu Qunnami", whatsapp: "WhatsApp", orderWhatsapp: "Waa'ee Tarree Nyaataa WhatsApp irratti gaafadhu", locationEyebrow: "JABAA ARGADHU", locationTitle: "Argachuun salphaa, gammachuunis salphaa.", locationText: "Gamoo Fincha Awash, Daba 2ffaa keessatti nu daawwadhaa.", mapTitle: "Gamoo Fincha Awash", mapSubtitle: "Daba 2ffaa", locationLabel2: "Teessoo", phoneLabel2: "Bilbila", openMap: "Google Maps irratti bani", navHome: "Mana",
    navMenu: "Tarree Nyaataa",
    navAbout: "Waa'ee Keenya",
    navGallery: "Suuraa",
    navContact: "Nu Qunnami",
    callUs: "Nuuf Bilbili",
    welcome: "BAGA GARA RESTAURANT JABAA DHUFTAN",
    heroTitle1: "Nyaata Gaarii.",
    heroTitle2: "Yeroo Gammachuu.",
    heroText: "Restaurant JABAA keessatti nyaata mi'aawaa, simannaa gaarii fi yeroo yaadatamu argadhaa.",
    explore: "Tarree Nyaataa Ilaali",
    findUs: "Bakka Keenya Argadhu",
    location: "📍 Gamoo Fincha Awash, Daba 2ffaa",
    hours: "🕐 6:00 WD – 12:00 WD",
    menuEyebrow: "TARREE NYAATAA KEENYA",
    menuTitle: "Kan isin quubsuuf qophaa'e.",
    menuIntro: "Kun tarree nyaataa fakkeenyaa kan marsariitii jalqabaa ti. Nyaataa fi gatiin dhugaan Restaurant JABAA waliin ni mirkanaa'a.",
    breakfast: "Ciree",
    mainDishes: "Nyaata Ijoo",
    drinks: "Dhugaatii",
    chechebsa: "Cacceebsa",
    firfir: "Firfir",
    eggBread: "Muuzii fi Daabboo",
    specialBreakfast: "Ciree Addaa JABAA",
    doro: "Doro Wot",
    tibs: "Tibsii",
    kitfo: "Qitfoo",
    specialTibs: "Tibsii Addaa JABAA",
    coffee: "Buna Itoophiyaa",
    macchiato: "Maakiyatoo",
    tea: "Shaayii",
    juice: "Juusii Haaraa",
    aboutEyebrow: "WAA'EE JABAA",
    aboutTitle: "Bakka nyaata gaarii fi yeroo gammachuu.",
    aboutText: "Restaurant JABAA nyaata mi'aawaa fi haala simannaa qabu walitti fida. Ciree ganamaa irraa kaasee hanga hiriyoota keessan waliin nyaata nyaattaniitti, daawwannaan keessan akka yaadatamu gochuun kaayyoo keenya.",
    locationLabel: "Bakka",
    phoneLabel: "Bilbila",
    experienceEyebrow: "MUUXANNOO JABAA",
    galleryTitle: "Nyaata gaariin bakka bareedaa barbaada.",
    galleryText: "Suuraaleen restaurantii erga abbaa qabeenyaa irraa argamanii booda asitti dabalamu.",
    foodPhoto: "Suuraa Nyaataa",
    interior: "Keessa Restaurantii",
    coffeeDrinks: "Bunaa fi Dhugaatii",
    happyMoments: "Yeroo Gammachuu",
    visitEyebrow: "JABAA DAW'ADHU",
    contactTitle: "Beela'anii kottaa.<br>Gammachuun demaa.",
    contactText: "Simannaa keessan gochuuf gammachuu qabna.",
    addressLabel: "📍 Teessoo",
    phoneContact: "📞 Bilbila",
    hoursLabel: "🕐 Sa'aatii Hojii",
    callJabaa: "JABAATTI BILBILI",
    footerText: "Restaurant JABAA — Nyaata Gaarii • Yeroo Gammachuu",
    footerNote: "Marsariitii fakkeenyaa • Tarreen nyaataa fi odeeffannoon daldalaa abbaa qabeenyaa waliin ni mirkanaa'a"
  },
  am: {
    topbar: "ትኩስ ምግብ • ሞቅ ያለ አቀባበል • ደስተኛ ጊዜ", whatsappTop: "በWhatsApp ያግኙን", whatsapp: "WhatsApp", orderWhatsapp: "ስለ ምናሌ በWhatsApp ይጠይቁ", locationEyebrow: "ጃባን ያግኙ", locationTitle: "ለማግኘት ቀላል፣ ለመደሰት ቀላል።", locationText: "ፊንጫ አዋሽ ህንፃ፣ 2ኛ ፎቅ ይጎብኙን።", mapTitle: "ፊንጫ አዋሽ ህንፃ", mapSubtitle: "2ኛ ፎቅ", locationLabel2: "አድራሻ", phoneLabel2: "ስልክ", openMap: "በGoogle Maps ይክፈቱ", navHome: "መነሻ",
    navMenu: "ምናሌ",
    navAbout: "ስለ እኛ",
    navGallery: "ፎቶዎች",
    navContact: "ያግኙን",
    callUs: "ይደውሉ",
    welcome: "እንኳን ወደ ጃባ ሬስቶራንት በደህና መጡ",
    heroTitle1: "ጣፋጭ ምግብ።",
    heroTitle2: "ደስተኛ ጊዜ።",
    heroText: "በጃባ ሬስቶራንት ጣፋጭ ምግብ፣ ሞቅ ያለ አቀባበል እና የማይረሱ ጊዜያትን ያግኙ።",
    explore: "ምናሌያችንን ይመልከቱ",
    findUs: "ቦታችንን ያግኙ",
    location: "📍 ፊንጫ አዋሽ ህንፃ፣ 2ኛ ፎቅ",
    hours: "🕐 6:00 ጠዋት – 12:00 ቀን",
    menuEyebrow: "ምናሌያችን",
    menuTitle: "እርካታ የሚሰጥ ምግብ።",
    menuIntro: "ይህ ለመጀመሪያው የድረ-ገጽ ናሙና ምናሌ ነው። ትክክለኛው ምግብና ዋጋ ከጃባ ሬስቶራንት ጋር ይረጋገጣል።",
    breakfast: "ቁርስ",
    mainDishes: "ዋና ምግቦች",
    drinks: "መጠጦች",
    chechebsa: "ጨጨብሳ",
    firfir: "ፍርፍር",
    eggBread: "እንቁላል እና ዳቦ",
    specialBreakfast: "የጃባ ልዩ ቁርስ",
    doro: "ዶሮ ወጥ",
    tibs: "ጥብስ",
    kitfo: "ክትፎ",
    specialTibs: "የጃባ ልዩ ጥብስ",
    coffee: "የኢትዮጵያ ቡና",
    macchiato: "ማኪያቶ",
    tea: "ሻይ",
    juice: "ትኩስ ጭማቂ",
    aboutEyebrow: "ስለ ጃባ",
    aboutTitle: "ለጣፋጭ ምግብና ለደስታ ጊዜ የተመቸ ቦታ።",
    aboutText: "ጃባ ሬስቶራንት ጣፋጭ ምግብን ከሞቅ ያለ አቀባበል ጋር ያጣምራል። ቀንዎን በቁርስ ቢጀምሩም ሆነ ከጓደኞችዎ ጋር ለምግብ ቢመጡም፣ ጉብኝትዎን የማይረሳ ማድረግ ግባችን ነው።",
    locationLabel: "አድራሻ",
    phoneLabel: "ስልክ",
    experienceEyebrow: "የጃባ ተሞክሮ",
    galleryTitle: "ጥሩ ምግብ ውብ አካባቢን ይፈልጋል።",
    galleryText: "የሬስቶራንቱ ፎቶዎች ከደንበኛው ከተረጋገጡ በኋላ እዚህ ይጨመራሉ።",
    foodPhoto: "የምግብ ፎቶ",
    interior: "የሬስቶራንት ውስጥ",
    coffeeDrinks: "ቡና እና መጠጦች",
    happyMoments: "ደስተኛ ጊዜያት",
    visitEyebrow: "ጃባን ይጎብኙ",
    contactTitle: "በረሃብ ይምጡ።<br>በደስታ ይሂዱ።",
    contactText: "ልንቀበልዎት ደስ ይለናል።",
    addressLabel: "📍 አድራሻ",
    phoneContact: "📞 ስልክ",
    hoursLabel: "🕐 የስራ ሰዓት",
    callJabaa: "ለጃባ ይደውሉ",
    footerText: "ጃባ ሬስቶራንት — ጥሩ ምግብ • ደስተኛ ጊዜ",
    footerNote: "የድረ-ገጽ ናሙና • ምናሌ እና የንግድ መረጃ ከደንበኛው ጋር ይረጋገጣል"
  }
};

const textMap = {
  "topbar": "topbar", "whatsapp-top": "whatsappTop", "whatsapp": "whatsapp",
  "order-whatsapp": "orderWhatsapp", "location-eyebrow": "locationEyebrow",
  "location-title": "locationTitle", "location-text": "locationText",
  "map-title": "mapTitle", "map-subtitle": "mapSubtitle",
  "location-label-2": "locationLabel2", "phone-label-2": "phoneLabel2",
  "open-map": "openMap",
  "nav-home": "navHome", "nav-menu": "navMenu", "nav-about": "navAbout",
  "nav-gallery": "navGallery", "nav-contact": "navContact", "call-us": "callUs",
  "welcome": "welcome", "hero-title-1": "heroTitle1", "hero-title-2": "heroTitle2",
  "hero-text": "heroText", "explore": "explore", "find-us": "findUs",
  "location-meta": "location", "hours-meta": "hours", "menu-eyebrow": "menuEyebrow",
  "menu-title": "menuTitle", "menu-intro": "menuIntro", "breakfast": "breakfast",
  "main-dishes": "mainDishes", "drinks": "drinks", "chechebsa": "chechebsa",
  "firfir": "firfir", "egg-bread": "eggBread", "special-breakfast": "specialBreakfast",
  "doro": "doro", "tibs": "tibs", "kitfo": "kitfo", "special-tibs": "specialTibs",
  "coffee": "coffee", "macchiato": "macchiato", "tea": "tea", "juice": "juice",
  "about-eyebrow": "aboutEyebrow", "about-title": "aboutTitle", "about-text": "aboutText",
  "location-label": "locationLabel", "phone-label": "phoneLabel",
  "experience-eyebrow": "experienceEyebrow", "gallery-title": "galleryTitle",
  "gallery-text": "galleryText", "food-photo": "foodPhoto", "interior": "interior",
  "coffee-drinks": "coffeeDrinks", "happy-moments": "happyMoments",
  "visit-eyebrow": "visitEyebrow", "contact-title": "contactTitle",
  "contact-text": "contactText", "address-label": "addressLabel",
  "phone-contact": "phoneContact", "hours-label": "hoursLabel",
  "call-jabaa": "callJabaa", "footer-text": "footerText", "footer-note": "footerNote"
};

function applyLanguage(lang) {
  const t = translations[lang] || translations.en;
  document.documentElement.lang = lang === "om" ? "om" : lang;
  Object.entries(textMap).forEach(([id, key]) => {
    const el = document.querySelector(`[data-i18n="${id}"]`);
    if (el) el.innerHTML = t[key];
  });
  languageButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
    btn.setAttribute("aria-pressed", btn.dataset.lang === lang);
  });
  localStorage.setItem("jabaaLanguage", lang);
}

languageButtons.forEach(button => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

applyLanguage(localStorage.getItem("jabaaLanguage") || "en");

const animatedElements = document.querySelectorAll(".menu-card, .about-image, .about-content, .gallery-placeholder, .contact-card, .location-card");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("reveal-visible");
  });
}, { threshold: 0.12 });
animatedElements.forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});
