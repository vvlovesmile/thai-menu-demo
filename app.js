const dishes = [
  {
    key: "khao-soi",
    img: "https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?q=80&w=1200&auto=format&fit=crop",
    price: "89 THB",
    spice: 2,
    tags: { zh: ["含麸质", "含椰奶"], en: ["Gluten", "Coconut"], th: ["มีกลูเตน", "มีกะทิ"] },
    name: { zh: "清迈咖喱鸡蛋面", en: "Khao Soi Gai", th: "ข้าวซอยไก่" },
    desc: {
      zh: "泰北咖喱汤底，搭配鸡肉和酥脆面条。",
      en: "Northern Thai curry noodle soup with chicken and crispy noodles.",
      th: "บะหมี่แกงกะทิแบบภาคเหนือ เสิร์ฟพร้อมไก่และเส้นกรอบ"
    }
  },
  {
    key: "pad-thai",
    img: "https://images.unsplash.com/photo-1637806930600-37fa8892069d?q=80&w=1200&auto=format&fit=crop",
    price: "85 THB",
    spice: 1,
    tags: { zh: ["含虾", "含蛋"], en: ["Shrimp", "Egg"], th: ["มีกุ้ง", "มีไข่"] },
    name: { zh: "泰式炒河粉", en: "Pad Thai", th: "ผัดไทย" },
    desc: {
      zh: "经典泰式炒河粉，搭配鲜虾、豆芽、鸡蛋和豆干。",
      en: "Stir-fried rice noodles with shrimp, tofu, egg and bean sprouts.",
      th: "ก๋วยเตี๋ยวผัดรสกลมกล่อม ใส่กุ้ง เต้าหู้ ไข่ และถั่วงอก"
    }
  },
  {
    key: "green-curry",
    img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=1200&auto=format&fit=crop",
    price: "85 THB",
    spice: 2,
    tags: { zh: ["含椰奶"], en: ["Coconut"], th: ["มีกะทิ"] },
    name: { zh: "绿咖喱鸡", en: "Green Curry Chicken", th: "แกงเขียวหวานไก่" },
    desc: {
      zh: "椰奶香浓的绿咖喱，搭配鸡肉和新鲜蔬菜。",
      en: "Green curry with chicken and fresh vegetables in coconut milk.",
      th: "แกงเขียวหวานกะทิหอมมัน ใส่ไก่และผักสด"
    }
  },
  {
    key: "som-tam",
    img: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?q=80&w=1200&auto=format&fit=crop",
    price: "60 THB",
    spice: 3,
    tags: { zh: ["花生", "可做素食"], en: ["Peanut", "Veg option"], th: ["มีถั่ว", "ทำมังสวิรัติได้"] },
    name: { zh: "泰式青木瓜沙拉", en: "Som Tam Thai", th: "ส้มตำไทย" },
    desc: {
      zh: "酸辣清爽的青木瓜沙拉，适合开胃。",
      en: "Spicy and refreshing green papaya salad.",
      th: "ส้มตำรสจัดจ้าน เปรี้ยว หวาน เผ็ด สดชื่น"
    }
  },
  {
    key: "mango-sticky-rice",
    img: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=1200&auto=format&fit=crop",
    price: "89 THB",
    spice: 0,
    tags: { zh: ["甜品", "含椰奶"], en: ["Dessert", "Coconut"], th: ["ของหวาน", "มีกะทิ"] },
    name: { zh: "芒果糯米饭", en: "Mango Sticky Rice", th: "ข้าวเหนียวมะม่วง" },
    desc: {
      zh: "香甜芒果搭配椰香糯米饭。",
      en: "Sweet mango served with coconut sticky rice.",
      th: "มะม่วงหวานเสิร์ฟพร้อมข้าวเหนียวมูนหอมกะทิ"
    }
  },
  {
    key: "thai-tea",
    img: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?q=80&w=1200&auto=format&fit=crop",
    price: "45 THB",
    spice: 0,
    tags: { zh: ["含奶"], en: ["Dairy"], th: ["มีนม"] },
    name: { zh: "泰式奶茶", en: "Thai Milk Tea", th: "ชาไทย" },
    desc: {
      zh: "经典泰式奶茶，香浓顺滑。",
      en: "Classic Thai milk tea, rich and creamy.",
      th: "ชาไทยรสเข้มข้น หอมมัน"
    }
  }
];

const copy = {
  th: {
    htmlLang: "th",
    title: "Lanna Kitchen | เมนูอาหาร",
    restaurant: "Lanna Kitchen",
    subtitle: "Digital Menu · Chiang Mai",
    slogan: "รสชาติแห่งล้านนา",
    pathNote: "เปิดจาก QR: ภาษาไทยเป็นค่าเริ่มต้น",
    info: ["เปิดบริการทุกวัน", "เวลา 10:00 - 21:30", "ที่อยู่: นิมมาน ซอย 7 เชียงใหม่", "ฟรี Wi-Fi: LannaKitchen / รหัส: lanna123"],
    maps: "เปิด Google Maps",
    browse: "เลือกหมวดหมู่",
    categories: ["เมนูแนะนำ", "ข้าวและเส้น", "ซุป", "ของทานเล่น", "เครื่องดื่ม", "ของหวาน"],
    featured: "เมนูแนะนำ",
    notice: "หากมีอาการแพ้อาหารหรือข้อจำกัดด้านอาหาร กรุณาแจ้งพนักงาน"
  },
  zh: {
    htmlLang: "zh-CN",
    title: "Lanna Kitchen | 中文菜单",
    restaurant: "Lanna Kitchen",
    subtitle: "电子菜单 · 清迈",
    slogan: "兰纳风味，清迈味道",
    pathNote: "从顶部切换到中文菜单",
    info: ["每日营业", "营业时间：10:00 - 21:30", "地址：清迈 Nimman Soi 7", "免费 Wi-Fi：LannaKitchen / 密码：lanna123"],
    maps: "打开 Google Maps",
    browse: "选择分类",
    categories: ["推荐菜", "主食", "汤类", "小吃", "饮品", "甜品"],
    featured: "推荐菜",
    notice: "如有食物过敏或饮食限制，请提前告知店员。"
  },
  en: {
    htmlLang: "en",
    title: "Lanna Kitchen | English Menu",
    restaurant: "Lanna Kitchen",
    subtitle: "Digital Menu · Chiang Mai",
    slogan: "A Taste of Northern Thailand",
    pathNote: "Switch from the top language buttons",
    info: ["Open Daily", "10:00 - 21:30", "Location: Nimman Soi 7, Chiang Mai", "Free Wi-Fi: LannaKitchen / Password: lanna123"],
    maps: "Open Google Maps",
    browse: "Browse Categories",
    categories: ["Recommended", "Rice & Noodles", "Soups", "Snacks", "Drinks", "Desserts"],
    featured: "Recommended",
    notice: "Please inform our staff if you have any food allergies or dietary restrictions."
  }
};

const routes = {
  "/": "th",
  "/index.html": "th",
  "/th.html": "th",
  "/zh.html": "zh",
  "/en.html": "en"
};

function getLang() {
  const file = window.location.pathname.split('/').pop();
  if (file === "zh.html") return "zh";
  if (file === "en.html") return "en";
  return "th";
}

function langUrl(lang) {
  if (lang === "th") return "./index.html";
  return `./${lang}.html`;
}

function logo() {
  return `<div class="logo" aria-label="Lanna Kitchen Logo">LK</div>`;
}

function langSwitch(active) {
  const items = [
    { k: "th", label: "ไทย" },
    { k: "en", label: "English" },
    { k: "zh", label: "中文" }
  ];
  return `<nav class="lang-switch" aria-label="Language switcher">
    ${items.map(item => `<a class="lang-btn ${active === item.k ? "active" : ""}" href="${langUrl(item.k)}">${item.label}</a>`).join("")}
  </nav>`;
}

function spice(level) {
  return `<div class="spice" aria-label="Spice level ${level}">${[1,2,3].map(i => `<span class="flame ${i <= level ? "on" : ""}">●</span>`).join("")}</div>`;
}

function tags(items) {
  return `<div class="tags">${items.map(t => `<span class="tag">${t}</span>`).join("")}</div>`;
}

function dishCard(dish, lang) {
  return `<article class="dish-card">
    <img class="dish-image" src="${dish.img}" alt="${dish.name[lang]}" loading="lazy" />
    <div class="dish-body">
      <div class="dish-top">
        <div>
          <h3 class="dish-name">${dish.name[lang]}</h3>
          <p class="dish-desc">${dish.desc[lang]}</p>
        </div>
        <div class="price">${dish.price}</div>
      </div>
      <div class="dish-meta">
        ${spice(dish.spice)}
        ${tags(dish.tags[lang])}
      </div>
    </div>
  </article>`;
}

function renderMenu(lang) {
  const t = copy[lang];
  document.documentElement.lang = t.htmlLang;
  document.title = t.title;
  document.getElementById("app").innerHTML = `<div class="app-shell">
    <header class="site-header">
      <a class="brand" href="./index.html" aria-label="Back to Thai default menu">
        ${logo()}
        <div class="brand-text">
          <div class="brand-name">${t.restaurant}</div>
          <div class="brand-subtitle">${t.subtitle}</div>
        </div>
      </a>
      ${langSwitch(lang)}
    </header>

    <section class="hero">
      <div class="hero-inner">
        <div class="path-pill">🌐 ${t.pathNote}</div>
        <h1>${t.slogan}</h1>
        <p>Lanna Kitchen · Nimman Soi 7</p>
      </div>
    </section>

    <section class="content">
      <div class="info-card card">
        <div class="info-list">
          <div class="info-row"><span class="info-icon">⏰</span><span>${t.info[0]}</span></div>
          <div class="info-row"><span class="info-icon">🕙</span><span>${t.info[1]}</span></div>
          <div class="info-row"><span class="info-icon">📍</span><span>${t.info[2]}</span></div>
          <div class="info-row"><span class="info-icon">📶</span><span>${t.info[3]}</span></div>
        </div>
        <a class="primary-btn" href="https://maps.google.com/?q=Nimman+Soi+7+Chiang+Mai" target="_blank" rel="noreferrer">${t.maps} →</a>
      </div>

      <div>
        <div class="section-label">${t.browse}</div>
        <div class="category-tabs">
          ${t.categories.map((c, index) => `<button class="category-tab ${index === 0 ? "active" : ""}" type="button">${c}</button>`).join("")}
        </div>
      </div>

      <div>
        <h2 class="section-title">${t.featured}</h2>
        <div class="dish-list">
          ${dishes.map(d => dishCard(d, lang)).join("")}
        </div>
      </div>

      <footer class="notice"><span>⚠</span><span>${t.notice}</span></footer>
    </section>
  </div>`;
}

function renderPoster() {
  document.documentElement.lang = "en";
  document.title = "Lanna Kitchen | QR Poster";
  document.getElementById("app").innerHTML = `<main class="poster-page">
    <section class="poster-card">
      <div class="poster-logo logo">LK</div>
      <h1 class="poster-title">Lanna Kitchen</h1>
      <p class="poster-subtitle">Chiang Mai · Nimman Soi 7</p>
      <div class="scan-block">
        <strong>Scan Menu</strong>
        <div>สแกนเพื่อดูเมนู</div>
        <div>扫码查看菜单</div>
      </div>
      <a class="qr-box" href="./index.html" aria-label="Open Thai default menu">
        <div>
          <div class="qr-inner">▦</div>
          <div class="qr-placeholder">QR Code Placeholder</div>
        </div>
      </a>
      <div class="poster-note">
        <p>默认进入泰语菜单，可切换 English / 中文</p>
        <p>Opens in Thai by default. Switch to English or Chinese.</p>
        <p>เปิดเมนูภาษาไทยอัตโนมัติ และสามารถเปลี่ยนเป็น English หรือ 中文 ได้</p>
      </div>
    </section>
  </main>`;
}

function renderHome() {
  document.getElementById("app").innerHTML = `<main class="demo-home">
    <section class="demo-home-card">
      ${logo()}
      <h1>Thai Restaurant Digital Menu Demo</h1>
      <p>For ground sales presentation. The default menu opens in Thai, with top language switch buttons for English and Chinese.</p>
      <div class="demo-actions">
        <a class="demo-link primary" href="./index.html">Open Thai Default Menu <span>→</span></a>
        <a class="demo-link" href="./en.html">English Menu <span>→</span></a>
        <a class="demo-link" href="./zh.html">中文菜单 <span>→</span></a>
        <a class="demo-link" href="./poster.html">QR Poster <span>→</span></a>
      </div>
    </section>
  </main>`;
}

const file = window.location.pathname.split('/').pop();
if (file === "poster.html") {
  renderPoster();
} else {
  renderMenu(getLang());
}
