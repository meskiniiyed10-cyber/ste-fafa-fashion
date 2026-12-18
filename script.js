/* ===== الإعدادات: عدّلي هذه القيم فقط ===== */
const CONFIG = {
  whatsapp: "21698229021",          // رقم واتساب بالصيغة الدولية بدون + أو أصفار
  phone: "+21698229021",
  currency: { ar: "د.ت", fr: "TND", en: "TND" },
  salon: { ar: "سنتر زهرة هاجر كوافورا", fr: "Centre Zohra Hajer", en: "Zohra Hajer Beauty Center" },
  dataFile: "products.json"
};

const T = {
  ar: { dir: "rtl", all: "الكل", products: "المنتجات", hair: "خدمات الشعر", nails: "خدمات الأظافر", offers: "العروض",
    navAbout: "عن السنتر", navCatalog: "المتجر والخدمات", navContact: "تواصلي معنا",
    heroT: "الجمال. الثقة. أنتِ.", heroS: "عناية بالبشرة والشعر والأظافر ومنتجات تجميل مختارة، في مكان واحد يليق بكِ.",
    book: "احجزي الآن", seeOffers: "شاهدي العروض", tag: "الجمال. الثقة. أنتِ.",
    aboutT: "سنتر زهرة هاجر كوافورا", aboutP: "مركز تجميل متكامل نهتم فيه بكل تفصيل، من قصّة الشعر إلى لمسة الأظافر الأخيرة، لتخرجي بإطلالة تشبهكِ وتمنحكِ الثقة.",
    qT: "جودة", qP: "منتجات وخامات مختارة بعناية لنتيجة تدوم.", hT: "نظافة", hP: "أدوات معقّمة ومكان مرتّب لراحتكِ وطمأنينتكِ.", xT: "خبرة", xP: "فريق متمرّس في الشعر والأظافر والعناية بالبشرة.",
    shopT: "المتجر والخدمات", order: "اطلبي", reserve: "احجزي", orderNow: "اطلبي عبر واتساب", reserveNow: "احجزي عبر واتساب", call: "اتصال هاتفي",
    soldout: "نفد", unavail: "غير متاح حالياً", inStock: "متوفر", until: "ينتهي في", empty: "لا توجد عناصر في هذا القسم.",
    loadErr: "تعذّر تحميل البيانات.", h: "س", min: "د", off: "خصم", close: "إغلاق",
    type: { product: "منتج", service: "خدمة", offer: "عرض" },
    lbl: { price: "السعر", dur: "المدة", st: "الحالة", until: "صالح حتى" },
    msg: { product: "مرحباً، أريد طلب المنتج: ", service: "مرحباً، أريد حجز الخدمة: ", offer: "مرحباً، أريد حجز العرض: ", price: "السعر", dur: "المدة", hello: "مرحباً، أريد الاستفسار عن خدماتكم." } },
  fr: { dir: "ltr", all: "Tout", products: "Produits", hair: "Cheveux", nails: "Ongles", offers: "Offres",
    navAbout: "À propos", navCatalog: "Boutique & services", navContact: "Contact",
    heroT: "Beauté. Confiance. Vous.", heroS: "Soins, coiffure, ongles et produits de beauté choisis, dans un lieu à votre image.",
    book: "Réserver", seeOffers: "Voir les offres", tag: "Beauté. Confiance. Vous.",
    aboutT: "Centre Zohra Hajer", aboutP: "Un centre de beauté complet où chaque détail compte, de la coupe au dernier geste sur vos ongles, pour une allure qui vous ressemble.",
    qT: "Qualité", qP: "Produits et matériaux choisis avec soin pour un résultat qui dure.", hT: "Propreté", hP: "Outils stérilisés et espace soigné pour votre confort.", xT: "Expérience", xP: "Une équipe aguerrie en coiffure, ongles et soins du visage.",
    shopT: "Boutique & services", order: "Commander", reserve: "Réserver", orderNow: "Commander sur WhatsApp", reserveNow: "Réserver sur WhatsApp", call: "Appeler",
    soldout: "Épuisé", unavail: "Indisponible", inStock: "En stock", until: "Jusqu’au", empty: "Aucun élément dans cette section.",
    loadErr: "Impossible de charger les données.", h: "h", min: "min", off: "remise", close: "Fermer",
    type: { product: "Produit", service: "Service", offer: "Offre" },
    lbl: { price: "Prix", dur: "Durée", st: "Statut", until: "Valable jusqu’au" },
    msg: { product: "Bonjour, je souhaite commander : ", service: "Bonjour, je souhaite réserver : ", offer: "Bonjour, je souhaite réserver l’offre : ", price: "Prix", dur: "Durée", hello: "Bonjour, je souhaite des renseignements." } },
  en: { dir: "ltr", all: "All", products: "Products", hair: "Hair", nails: "Nails", offers: "Offers",
    navAbout: "About", navCatalog: "Shop & services", navContact: "Contact",
    heroT: "Beauty. Confidence. You.", heroS: "Skin, hair and nail care with a curated beauty shop, all in one place made for you.",
    book: "Book now", seeOffers: "See offers", tag: "Beauty. Confidence. You.",
    aboutT: "Zohra Hajer Beauty Center", aboutP: "A full beauty centre where every detail counts, from the cut to the final touch on your nails, for a look that feels like you.",
    qT: "Quality", qP: "Products and materials chosen with care for results that last.", hT: "Cleanliness", hP: "Sterilised tools and a tidy space for your comfort.", xT: "Experience", xP "A seasoned team in hair, nails and skincare.",
    shopT: "Shop & services", order: "Order", reserve: "Book", orderNow: "Order on WhatsApp", reserveNow: "Book on WhatsApp", call: "Call us",
    soldout: "Sold out", unavail: "Unavailable", inStock: "In stock", until: "Until", empty: "Nothing in this section yet.",
    loadErr: "Could not load the data.", h: "h", min: "min", off: "off", close: "Close",
    type: { product: "Product", service: "Service", offer: "Offer" },
    lbl: { price: "Price", dur: "Duration", st: "Status", until: "Valid until" },
    msg: { product: "Hello, I’d like to order: ", service: "Hello, I’d like to book: ", offer: "Hello, I’d like to book the offer: ", price: "Price", dur: "Duration", hello: "Hello, I’d like some information." } }
};

let DATA = [], lang = "ar", tab = "all", chip = "*", lastFocus = null;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = o => (o && (o[lang] || o.fr || o.en || o.ar)) || "";
const money = n => `${Number(n).toLocaleString(lang === "ar" ? "ar-TN-u-nu-latn" : lang)} ${CONFIG.currency[lang]}`;
const section = i => i.section || (i.type === "product" ? "products" : "hair");
const dur = m => { const t = T[lang]; return m >= 60 ? `${Math.floor(m / 60)}${t.h}${m % 60 ? String(m % 60).padStart(2, "0") : ""}` : `${m} ${t.min}`; };
const wa = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const orderText = i => { const m = T[lang].msg; return `${m[i.type] || m.product}${L(i.name)}\n${m.price}: ${money(i.price)}${i.duration ? `\n${m.dur}: ${dur(i.duration)}` : ""}`; };

/* ---- الظهور التدريجي ---- */
const io = "IntersectionObserver" in window
  ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 })
  : null;
function reveal() { document.querySelectorAll(".rv:not(.in)").forEach(e => io ? io.observe(e) : e.classList.add("in")); }

/* ---- اللغة ---- */
function setLang(l) {
  lang = l;
  try { localStorage.setItem("lang", l); } catch (e) {}
  const t = T[l];
  document.documentElement.lang = l;
  document.documentElement.dir = t.dir;
  document.title = CONFIG.salon[l];
  document.querySelectorAll("img.logo,.logo-fb").forEach(i => i.tagName === "IMG" ? i.alt = CONFIG.salon[l] : i.setAttribute("aria-label", CONFIG.salon[l]));
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t[e.dataset.t]);
  document.querySelectorAll(".langs button").forEach(b => b.classList.toggle("on", b.dataset.l === l));
  $("#salonName").textContent = $("#footName").textContent = CONFIG.salon[l];
  $("#heroBook").href = $("#fab").href = $("#footWa").href = wa(t.msg.hello);
  $("#footPhone").textContent = CONFIG.phone;
  $("#footPhone").href = "tel:" + CONFIG.phone;
  $("#drX").setAttribute("aria-label", t.close);
  closeDr();
  render();
}

/* ---- العرض ---- */
function render() {
  const t = T[lang], today = new Date().toISOString().slice(0, 10);
  const live = DATA.filter(i => !(i.validUntil && i.validUntil < today));

  $("#tabs").innerHTML = ["all", "products", "hair", "nails"].map(k =>
    `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? "on" : ""}" data-tab="${k}">${t[k]}</button>`).join("");

  let list = live.filter(i => tab === "all" || section(i) === tab);
  const key = i => i.category && (i.category.fr || i.category.en || i.category.ar);
  const cats = [...new Map(list.filter(key).map(i => [key(i), L(i.category)]))];
  const hasOffer = list.some(i => i.type === "offer");
  if (chip !== "*" && chip !== "@offer" && !cats.some(c => c[0] === chip)) chip = "*";
  if (chip === "@offer" && !hasOffer) chip = "*";
  $("#chips").innerHTML = [["*", t.all], ...(hasOffer ? [["@offer", t.offers]] : []), ...cats]
    .map(([k, v]) => `<button class="${chip === k ? "on" : ""}" data-chip="${esc(k)}">${esc(v)}</button>`).join("");

  if (chip === "@offer") list = list.filter(i => i.type === "offer");
  else if (chip !== "*") list = list.filter(i => key(i) === chip);
  list.sort((a, b) => (b.type === "offer") - (a.type === "offer"));

  $("#grid").innerHTML = list.length ? list.map(card).join("") : `<p class="empty">${t.empty}</p>`;
  reveal();
}

function pieces(i) {
  const t = T[lang], name = L(i.name), ok = i.available !== false;
  const img = i.images && i.images[0] ? `<img src="${esc(i.images[0])}" alt="${esc(name)}" loading="lazy">` : esc(name.charAt(0));
  const pct = i.oldPrice && i.oldPrice > i.price ? Math.round((1 - i.price / i.oldPrice) * 100) : 0;
  const badge = i.type === "offer" ? `<span class="bd">${pct ? `-${pct}% ${t.off}` : t.type.offer}</span>` : "";
  const status = i.type === "product"
    ? (ok ? `<span class="ok">${t.inStock}</span>` : `<span class="no">${t.soldout}</span>`)
    : (ok ? "" : `<span class="no">${t.unavail}</span>`);
  return { t, name, ok, pic: `<div class="pic">${img}${badge}<span class="tp">${t.type[i.type] || ""}</span></div>`, status };
}

function card(i, k) {
  const { t, name, ok, pic, status } = pieces(i);
  const meta = [i.duration ? `<span>⏱ ${dur(i.duration)}</span>` : "", i.validUntil ? `<span>${t.until} ${esc(i.validUntil)}</span>` : "", status].join("");
  return `<article class="card rv ${i.type}" style="--d:${(k % 4) * 70}ms" data-id="${esc(i.id)}" tabindex="0" aria-label="${esc(name)}">
    ${pic}
    <div class="body">
      <span class="cat">${esc(L(i.category))}</span>
      <h3>${esc(name)}</h3>
      <p class="desc">${esc(L(i.description))}</p>
      <div class="meta">${meta}</div>
      <div class="row">
        <span class="price">${money(i.price)}${i.oldPrice ? `<s>${money(i.oldPrice)}</s>` : ""}</span>
        <a class="btn" target="_blank" rel="noopener" ${ok ? `href="${wa(orderText(i))}"` : 'aria-disabled="true"'}>${i.type === "product" ? t.order : t.reserve}</a>
      </div>
    </div>
  </article>`;
}

/* ---- نافذة المعاينة والحجز ---- */
function openDr(id) {
  const i = DATA.find(x => x.id === id); if (!i) return;
  const { t, name, ok, pic, status } = pieces(i);
  const rows = [
    `<dt>${t.lbl.price}</dt><dd class="price">${money(i.price)}${i.oldPrice ? `<s>${money(i.oldPrice)}</s>` : ""}</dd>`,
    i.duration ? `<dt>${t.lbl.dur}</dt><dd>${dur(i.duration)}</dd>` : "",
    status ? `<dt>${t.lbl.st}</dt><dd>${status}</dd>` : "",
    i.validUntil ? `<dt>${t.lbl.until}</dt><dd>${esc(i.validUntil)}</dd>` : ""
  ].join("");
  $("#drB").innerHTML = `${pic}<div class="dd">
    <span class="cat">${esc(L(i.category))}</span>
    <h2 id="drT">${esc(name)}</h2>
    <p>${esc(L(i.description))}</p>
    <dl class="dl">${rows}</dl>
    <div class="dbtn">
      <a class="btn" target="_blank" rel="noopener" ${ok ? `href="${wa(orderText(i))}"` : 'aria-disabled="true"'}>${i.type === "product" ? t.orderNow : t.reserveNow}</a>
      <a class="btn ghost" style="color:var(--gold);border-color:var(--gold)" href="tel:${CONFIG.phone}">${t.call}</a>
    </div></div>`;
  lastFocus = document.activeElement;
  $("#ov").classList.add("open"); $("#dr").classList.add("open");
  document.body.style.overflow = "hidden";
  $("#drX").focus();
}
function closeDr() {
  if (!$("#dr").classList.contains("open")) return;
  $("#ov").classList.remove("open"); $("#dr").classList.remove("open");
  document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

/* ---- الأحداث ---- */
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b) {
    if (b.dataset.l) return setLang(b.dataset.l);
    if (b.dataset.tab) { tab = b.dataset.tab; chip = "*"; return render(); }
    if (b.dataset.chip) { chip = b.dataset.chip; return render(); }
    if (b.id === "seeOffers") { tab = "all"; chip = "@offer"; render(); return $("#catalog").scrollIntoView(); }
    if (b.id === "drX") return closeDr();
  }
  if (e.target.id === "ov") return closeDr();
  const c = e.target.closest(".card");
  if (c && !e.target.closest("a")) openDr(c.dataset.id);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeDr();
  else if (e.key === "Enter" && e.target.classList && e.target.classList.contains("card")) openDr(e.target.dataset.id);
});
addEventListener("scroll", () => $("#top").classList.toggle("sc", scrollY > 40), { passive: true });

(async function init() {
  let l = "ar";
  try { l = localStorage.getItem("lang") || ""; } catch (e) {}
  if (!T[l]) l = (navigator.language || "ar").slice(0, 2);
  if (!T[l]) l = "ar";
  setLang(l);
  reveal();
  try {
    const r = await fetch(CONFIG.dataFile + "?v=" + Date.now());
    if (!r.ok) throw 0;
    DATA = await r.json();
    render();
  } catch (e) {
    $("#grid").innerHTML = `<p class="empty">${T[lang].loadErr}</p>`;
  }
})();
