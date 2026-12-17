/* ============================================================
   إعدادات سريعة — عدّل هذي القيم فقط
   ============================================================ */
const CONFIG = {
  // رقم واتساب بصيغة دولية بدون + وبدون مسافات
  whatsapp: "96650394875",
  // اسم النشاط كما يظهر في رسالة الطلب
  business: "قطع غيار سيارات",
  // عملة العرض
  currency: "ر.س"
};

/* ============================================================
   بيانات العيّنة — استبدلها بكتالوجك الحقيقي
   الحقول: name, brand, cat, sku, price (أو null إذا "حسب الطلب"), fit
   ============================================================ */
const PARTS = [
  { name: "طقم فرامل أمامي",       brand: "تويوتا",  cat: "فرامل",  sku: "04465-02220", price: 320, fit: "كورولا 2014-2019" },
  { name: "فلتر زيت",              brand: "تويوتا",  cat: "فلاتر",  sku: "90915-YZZE1", price: 35,  fit: "معظم الموديلات" },
  { name: "فلتر هواء",             brand: "هيونداي", cat: "فلاتر",  sku: "28113-2H000", price: 65,  fit: "إلنترا 2011-2015" },
  { name: "بوجيهات (طقم 4)",       brand: "هيونداي", cat: "كهرباء", sku: "18849-10060", price: 140, fit: "إلنترا / أكسنت" },
  { name: "طرمبة ماء",             brand: "نيسان",   cat: "تبريد",  sku: "21010-4M500", price: null, fit: "صني 2012-2019" },
  { name: "مساعدين خلفي (طقم)",    brand: "نيسان",   cat: "تعليق",  sku: "56210-4Z000", price: 480, fit: "صني / سنترا" },
  { name: "كمبروسر مكيف",          brand: "فورد",    cat: "تكييف",  sku: "9L3Z-19703-A", price: null, fit: "F-150 2009-2014" },
  { name: "رديتر",                 brand: "شيفروليه", cat: "تبريد", sku: "23434308",    price: 690, fit: "ماليبو 2016+" },
  { name: "حساس أكسجين",           brand: "فورد",    cat: "كهرباء", sku: "BL3Z-9F472-B", price: 250, fit: "F-150 / إكسبدشن" },
  { name: "طقم كلتش",              brand: "كيا",     cat: "نقل حركة", sku: "41100-2A100", price: null, fit: "سيراتو 2014-2018" },
  { name: "فلتر مكيف",             brand: "كيا",     cat: "فلاتر",  sku: "97133-1E000", price: 55,  fit: "سيراتو / ريو" },
  { name: "شمعة إشعال (بوجيه)",    brand: "هوندا",   cat: "كهرباء", sku: "12290-R1A-H01", price: 95, fit: "أكورد 2013-2017" },
  { name: "طقم فرامل خلفي",        brand: "هوندا",   cat: "فرامل",  sku: "43022-T2A-A00", price: 380, fit: "أكورد / CR-V" },
  { name: "دينمو (مولد كهرباء)",   brand: "هيونداي", cat: "كهرباء", sku: "37300-2B100", price: null, fit: "إلنترا 2011-2015" },
  { name: "مقصات أمامية",          brand: "تويوتا",  cat: "تعليق",  sku: "48068-06130", price: 560, fit: "كامري 2012-2017" },
  { name: "فلتر بنزين",            brand: "نيسان",   cat: "فلاتر",  sku: "16400-9HC0A", price: 175, fit: "التيما / سنترا" },
  { name: "مروحة تبريد",           brand: "شيفروليه", cat: "تبريد", sku: "22879410",   price: 420, fit: "كروز 2011-2016" },
  { name: "كشاف أمامي (يمين)",     brand: "كيا",     cat: "هيكل",   sku: "92102-1M240", price: null, fit: "سيراتو 2010-2013" },
  { name: "مرايا جانبية",          brand: "فورد",    cat: "هيكل",   sku: "BB5Z-17682-A", price: 640, fit: "إكسبلورر 2011-2015" },
  { name: "سير مكينة",             brand: "هوندا",   cat: "محرك",   sku: "31110-R1A-A01", price: 190, fit: "سيفيك 2012-2015" },
  { name: "جنوط 17 إنش (طقم)",     brand: "نيسان",   cat: "إطارات وجنوط", sku: "40300-3TA0A", price: null, fit: "التيما / ألتيما" },
  { name: "بطارية 70 أمبير",       brand: "عام",     cat: "كهرباء", sku: "BAT-70A",     price: 310, fit: "معظم السيارات" },
  { name: "زيت مكينة 5W-30 (4 لتر)", brand: "عام",   cat: "زيوت وسوائل", sku: "OIL-5W30-4L", price: 130, fit: "معظم السيارات" },
  { name: "سائل تبريد (جالون)",    brand: "عام",     cat: "زيوت وسوائل", sku: "COOL-GAL",   price: 70,  fit: "معظم السيارات" }
];

/* ============================================================
   الأدوات المساعدة
   ============================================================ */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const money = n => n == null ? "حسب الطلب" : `${n.toLocaleString("ar-EG")} ${CONFIG.currency}`;
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
));
const waLink = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

/* ============================================================
   السلة — محفوظة في المتصفح
   ============================================================ */
const CART_KEY = "parts_cart_v1";
let cart = [];

function loadCart() {
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { cart = []; }
  if (!Array.isArray(cart)) cart = [];
  cart = cart.filter(i => i && typeof i.sku === "string" && i.qty > 0);
}
function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
}
function addToCart(sku) {
  const found = cart.find(i => i.sku === sku);
  if (found) found.qty += 1;
  else cart.push({ sku, qty: 1 });
  saveCart(); renderCart(); flash(sku);
}
function setQty(sku, qty) {
  const i = cart.find(x => x.sku === sku);
  if (!i) return;
  i.qty = qty;
  if (i.qty <= 0) cart = cart.filter(x => x.sku !== sku);
  saveCart(); renderCart();
}
function partBySku(sku) { return PARTS.find(p => p.sku === sku); }

function flash(sku) {
  const card = document.querySelector(`[data-card="${CSS.escape(sku)}"]`);
  if (!card) return;
  card.classList.add("added");
  setTimeout(() => card.classList.remove("added"), 700);
}

/* ============================================================
   الفلاتر والكتالوج
   ============================================================ */
const state = { q: "", brand: "", cat: "", vin: "" };

function fillFilters() {
  const brands = [...new Set(PARTS.map(p => p.brand))].sort((a, b) => a.localeCompare(b, "ar"));
  const cats   = [...new Set(PARTS.map(p => p.cat))].sort((a, b) => a.localeCompare(b, "ar"));
  $("#fBrand").append(...brands.map(b => new Option(b, b)));
  $("#fCat").append(...cats.map(c => new Option(c, c)));

  const marks = ["تويوتا","لكزس","نيسان","هوندا","مازدا","ميتسوبيشي","سوبارو","سوزوكي",
                 "هيونداي","كيا","جينيسيس","شفروليه","جي إم سي","فورد","جيب","دودج","تسلا",
                 "بي إم دبليو","مرسيدس","أودي","فولكس واجن","بورش","فولفو","لاند روفر","رينو",
                 "بيجو","ستروين","فيات","أوبل","شانجان","جيلي","شيري","إم جي","هافال"];
  $("#brandsList").innerHTML = marks.map(m => `<span class="chip">${esc(m)}</span>`).join("");
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  return PARTS.filter(p => {
    if (state.brand && p.brand !== state.brand) return false;
    if (state.cat && p.cat !== state.cat) return false;
    if (!q) return true;
    return (p.name + " " + p.brand + " " + p.cat + " " + p.sku + " " + p.fit)
      .toLowerCase().includes(q);
  });
}

function renderGrid() {
  const items = filtered();
  const grid = $("#grid");
  grid.innerHTML = items.map(p => `
    <article class="card" data-card="${esc(p.sku)}">
      <div class="card-top">
        <span class="tag">${esc(p.cat)}</span>
        <span class="brand-txt">${esc(p.brand)}</span>
      </div>
      <h3 class="card-title">${esc(p.name)}</h3>
      <p class="card-fit">${esc(p.fit)}</p>
      <p class="card-sku">رقم القطعة: <code>${esc(p.sku)}</code></p>
      <div class="card-foot">
        <span class="price ${p.price == null ? "price-ask" : ""}">${money(p.price)}</span>
        <button class="btn btn-wa btn-sm js-add" data-sku="${esc(p.sku)}" type="button">أضف للسلة</button>
      </div>
    </article>`).join("");

  $("#count").textContent = items.length
    ? `عدد النتائج: ${items.length.toLocaleString("ar-EG")}`
    : "";
  $("#empty").hidden = items.length > 0;
}

/* ============================================================
   عرض السلة
   ============================================================ */
function renderCart() {
  const list = $("#cartList");
  const empty = $("#cartEmpty");
  const form = $("#orderForm");
  const bar = $("#cartBar");

  const rows = cart.map(i => ({ part: partBySku(i.sku), qty: i.qty })).filter(r => r.part);
  const totalQty = rows.reduce((s, r) => s + r.qty, 0);

  if (!rows.length) {
    list.innerHTML = ""; list.hidden = true;
    empty.hidden = false; form.hidden = true; bar.hidden = true;
    return;
  }

  list.hidden = false; empty.hidden = true; form.hidden = false;
  bar.hidden = false;
  $("#barCount").textContent = totalQty.toLocaleString("ar-EG");

  list.innerHTML = rows.map(({ part, qty }) => `
    <div class="cart-row">
      <div class="cart-info">
        <strong>${esc(part.name)}</strong>
        <span class="muted">${esc(part.brand)} · ${esc(part.fit)} · <code>${esc(part.sku)}</code></span>
        <span class="muted">${money(part.price)}</span>
      </div>
      <div class="qty">
        <button type="button" class="qbtn js-dec" data-sku="${esc(part.sku)}" aria-label="تقليل">−</button>
        <input class="qinput js-qty" data-sku="${esc(part.sku)}" type="number" min="1" max="99" value="${qty}" aria-label="الكمية">
        <button type="button" class="qbtn js-inc" data-sku="${esc(part.sku)}" aria-label="زيادة">+</button>
      </div>
      <button type="button" class="rm js-rm" data-sku="${esc(part.sku)}">حذف</button>
    </div>`).join("");

  const known = rows.filter(r => r.part.price != null);
  const sum = known.reduce((s, r) => s + r.part.price * r.qty, 0);
  const unknown = rows.length - known.length;
  const totalEl = $("#cartTotal");
  if (totalEl) {
    totalEl.innerHTML = `الإجمالي التقديري: <b>${money(sum)}</b>` +
      (unknown ? ` <span class="muted">+ ${unknown} قطعة بسعر حسب الطلب</span>` : "");
  }
}

/* ============================================================
   بناء رسالة واتساب
   ============================================================ */
function buildMessage() {
  const rows = cart.map(i => ({ part: partBySku(i.sku), qty: i.qty })).filter(r => r.part);
  const name = $("#cName").value.trim();
  const phone = $("#cPhone").value.trim();
  const car = $("#cCar").value.trim();
  const vin = $("#cVin").value.trim() || state.vin.trim();
  const note = $("#cNote").value.trim();

  const known = rows.filter(r => r.part.price != null);
  const sum = known.reduce((s, r) => s + r.part.price * r.qty, 0);
  const unknown = rows.length - known.length;

  const lines = [];
  lines.push(`*طلب قطع غيار — ${CONFIG.business}*`);
  lines.push("");
  lines.push("*القطع المطلوبة:*");
  rows.forEach((r, n) => {
    lines.push(`${n + 1}) ${r.part.name} — ${r.part.brand}`);
    lines.push(`   رقم القطعة: ${r.part.sku} | الكمية: ${r.qty} | السعر: ${money(r.part.price)}`);
    lines.push(`   التوافق: ${r.part.fit}`);
  });
  lines.push("");
  lines.push(`*الإجمالي التقديري:* ${money(sum)}${unknown ? ` (+ ${unknown} قطعة بسعر حسب الطلب)` : ""}`);
  lines.push("");
  lines.push("*بيانات العميل:*");
  lines.push(`الاسم: ${name}`);
  lines.push(`الجوال: ${phone}`);
  if (car) lines.push(`السيارة: ${car}`);
  if (vin) lines.push(`رقم الهيكل VIN: ${vin}`);
  if (note) lines.push(`ملاحظات: ${note}`);
  lines.push("");
  lines.push("أرجو تأكيد السعر والتوفر. الدفع بعد التأكيد.");
  return lines.join("\n");
}

function sendOrder(e) {
  e.preventDefault();
  if (!cart.length) return;
  const form = $("#orderForm");
  if (!form.reportValidity()) return;
  window.open(waLink(buildMessage()), "_blank", "noopener");
}

/* ============================================================
   الربط والتهيئة
   ============================================================ */
function bind() {
  $("#q").addEventListener("input", e => { state.q = e.target.value; renderGrid(); });
  $("#fBrand").addEventListener("change", e => { state.brand = e.target.value; renderGrid(); });
  $("#fCat").addEventListener("change", e => { state.cat = e.target.value; renderGrid(); });
  $("#fVin").addEventListener("input", e => {
    state.vin = e.target.value.replace(/\s/g, "").toUpperCase();
    e.target.value = state.vin;
  });

  document.addEventListener("click", e => {
    const add = e.target.closest(".js-add");
    if (add) { addToCart(add.dataset.sku); return; }

    const inc = e.target.closest(".js-inc");
    if (inc) { const i = cart.find(x => x.sku === inc.dataset.sku); setQty(inc.dataset.sku, (i ? i.qty : 0) + 1); return; }

    const dec = e.target.closest(".js-dec");
    if (dec) { const i = cart.find(x => x.sku === dec.dataset.sku); setQty(dec.dataset.sku, (i ? i.qty : 1) - 1); return; }

    const rm = e.target.closest(".js-rm");
    if (rm) { setQty(rm.dataset.sku, 0); return; }
  });

  document.addEventListener("change", e => {
    const qty = e.target.closest(".js-qty");
    if (qty) {
      let v = parseInt(qty.value, 10);
      if (!Number.isFinite(v) || v < 1) v = 1;
      if (v > 99) v = 99;
      setQty(qty.dataset.sku, v);
    }
  });

  $("#clearCart").addEventListener("click", () => {
    if (!cart.length || confirm("تفريغ السلة؟")) { cart = []; saveCart(); renderCart(); }
  });

  $("#orderForm").addEventListener("submit", sendOrder);

  const general = waLink(`مرحبًا، أبغى أستفسر عن قطعة غيار سيارتي.`);
  ["waHeader", "waHero", "waContact", "waSide"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = general;
  });
  $("#waText").textContent = `‎+${CONFIG.whatsapp}`;
  $("#year").textContent = new Date().getFullYear();
}

loadCart();
fillFilters();
renderGrid();
renderCart();
bind();
