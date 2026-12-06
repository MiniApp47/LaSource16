"use strict";
// Remplacer par l'URL HTTPS du VPS (sans / final). GitHub Pages = frontend uniquement.
const API_BASE = "https://lasource16.duckdns.org";

const appData =  /* CATALOG_START */  [ 


    {
    id: "hash",
    name: "Hash 🍫",
    type: "Hash",
    quality: "Hash 🍫",
    image: "CategHash.png",
    products: [
         {
         id: "120uPREMIUM",
         name: "120u PREMIUM 🔎",
         farm: "LaSource Selection 🧤",
         type: "hash",
         image: "Product12.png",
         video: "Video12.mp4",
         description: "",
         active: true,
         tarifs: [
           { weight: "5g", price: 40 },
           { weight: "10g", price: 70 },
           { weight: "15g", price: 100 },
           { weight: "20g", price: 130 },
           { weight: "25g", price: 150 },
           { weight: "30g", price: 180 },
           { weight: "50g", price: 250 },
           { weight: "100g", price: 450 },
         ],
       },
        {
         id: "MOUSSEUX",
         name: "MOUSSEUX 🧽",
         farm: "LaSource Selection 🧤",
         type: "hash",
         image: "ProductMO.png",
         video: "VideoMO.mp4",
         description: "",
         active: true,
         tarifs: [
           { weight: "10g", price: 50 },
           { weight: "20g", price: 90 },
           { weight: "30g", price: 180 },
           { weight: "50g", price: 200 },
           { weight: "100g", price: 350 },
         ],
       },

    ],
  },
  {
    id: "weed",
    name: "Weed 🎄",
    type: "Weed",
    quality: "Weed 🎄",
    image: "CategWeed.png",
    products: [ 
         {
         id: "CaliUS",
         name: "Cali US 🇺🇸", 
         farm: "LaSource Selection 🧤",
         type: "Weed",
         image: "ProductUS.jpg",
         video: "VideoUS.mp4",
         description: "",
         active: true,
         tarifs: [
           { weight: "5g", price: 70 },
           { weight: "10g", price: 130 },
           { weight: "20g", price: 240 },
         ],
       },
         {
         id: "Melon",
         name: "Melon 🍈",
         farm: "LaSource Selection 🧤",
         type: "Weed",
         image: "ProductWE.png",
         video: "VideoWE.mp4",
         description: "",
         active: false,
         outOfStock: true,
         tarifs: [
           { weight: "5g", price: 40 },
           { weight: "10g", price: 70 },
           { weight: "15g", price: 100 },
           { weight: "20g", price: 130 },
           { weight: "25g", price: 150 },
           { weight: "30g", price: 180 },
           { weight: "50g", price: 250 },
           { weight: "100g", price: 450 },
         ],
       },
        {
         id: "Lemon",
         name: "Lemon 🍋",
         farm: "LaSource Selection 🧤",
         type: "Weed",
         image: "ProductCR.png",
         video: "VideoCR.mp4",
         description: "",
         active: false,
         outOfStock: true,
         tarifs: [
           { weight: "5g", price: 40 },
           { weight: "10g", price: 70 },
           { weight: "15g", price: 100 },
           { weight: "20g", price: 130 },
           { weight: "25g", price: 150 },
           { weight: "30g", price: 180 },
           { weight: "50g", price: 250 },
           { weight: "100g", price: 450 },
         ],
       },
    ],
  },
   {
    id: "Extra",
    name: "Extra 🍯",
    type: "Extra",
    quality: "Extra 🍯",
    image: "CategZip.png",
    products: [
       {
         id: "Piatella",
         name: "Piatella 🍯",
         farm: "LaSource Selection 🧤",
         type: "Extra",
         image: "ProductPI.png",
         video: "VideoPI.mp4",
         description: "",
         active: true,
         tarifs: [
           { weight: "1g", price: 30 },
           { weight: "2g", price: 50 },
         ],
       },
    ],
  },
   {
    id: "ZIPETTE",
    name: "ZIPETTE ❄️",
    type: "ZIPETTE",
    quality: "ZIPETTE ❄️",
    image: "CategExtra.jpg",
    products: [
       {
         id: "Ecaille",
         name: "Écaille ❆",
         farm: "LaSource Selection 🧤",
         type: "Zip",
         image: "ProductEC.png",
         // images: ["Product02.jpg"],
         video: "VideoEC.mp4",
         description: "",
         active: true,
         tarifs: [
           { weight: "1g", price: 60 },
           { weight: "2g", price: 110 },
           { weight: "3g", price: 150 },
           { weight: "5g", price: 250 },
           { weight: "10g", price: 450 },
         ],
       },
    ],
  },




]/* CATALOG_END */;
// ============================================================
// FIN DU CATALOGUE — NE PAS MODIFIER LA LOGIQUE CI-DESSOUS
// ============================================================

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  try {
    tg.setHeaderColor("#070a10");
    tg.setBackgroundColor("#070a10");
  } catch {}
}
const $ = (id) => document.getElementById(id);
const euro = (cents) =>
  (Number(cents) / 100).toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
  });
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};
const state = {
  catalog: [],
  cart: new Map(),
  page: "home",
  busy: false,
  key: null,
  trackingVersion: 0,
  loyaltyVersion: 0,
  loyalty: null,
  currentCategory: null,
};
const labels = {
  pending: "En attente de validation",
  approved: "Dans la file d’attente",
  completed: "Terminée",
  rejected: "Refusée",
  cancelled: "Annulée",
};
function initLogo() {
  document.querySelectorAll(".logo img").forEach((img) => {
    const show = () => {
      img.hidden = false;
      img.previousElementSibling.hidden = true;
    };
    img.addEventListener("load", show);
    if (img.complete && img.naturalWidth) show();
  });
}
let toastTimer, toastHideTimer;
function showToast(content, kind = "info") {
  const node = $("toast");
  clearTimeout(toastTimer);
  clearTimeout(toastHideTimer);
  node.className = `toast toast-${kind}`;
  node.replaceChildren(content);
  node.hidden = false;
  void node.offsetWidth;
  node.classList.add("toast-in");
  toastTimer = setTimeout(() => {
    node.classList.remove("toast-in");
    node.classList.add("toast-out");
    toastHideTimer = setTimeout(() => { node.hidden = true; }, 250);
  }, 3000);
}
function toast(msg) {
  showToast(el("div", "toast-message", msg));
}
function cartToast(product, tariff, price) {
  const content = el("div", "cart-toast-content");
  const icon = el("div", "cart-toast-icon");
  icon.append(el("span", "cart-toast-symbol", "🛒"), el("span", "cart-toast-check", "✓"));
  icon.setAttribute("aria-hidden", "true");
  const copy = el("div", "cart-toast-copy");
  copy.append(el("div", "cart-toast-title", "Ajouté au panier !"),
    el("div", "cart-toast-name", product.name),
    el("div", "cart-toast-meta", `${tariff.weight} · ${euro(price)}`));
  const count = [...state.cart.values()].reduce((sum, item) => sum + item.qty, 0);
  const badge = el("div", "cart-toast-count", String(count));
  badge.setAttribute("aria-label", `${count} article(s) dans le panier`);
  content.append(icon, copy, badge, el("div", "cart-toast-progress"));
  showToast(content, "cart");
  const navCart = document.querySelector('.nav button[data-page="cart"]');
  for (const target of [$("header-cart"), navCart]) {
    if (!target) continue;
    target.classList.remove("cart-pop");
    void target.offsetWidth;
    target.classList.add("cart-pop");
  }
  try { tg?.HapticFeedback?.notificationOccurred("success"); } catch {}
}
async function api(path, body) {
  if (API_BASE.includes("example.com"))
    throw new Error("API non configurée. Renseignez API_BASE dans script.js.");
  const opts = { cache: "no-store" };
  if (body) {
    opts.method = "POST";
    opts.headers = { "Content-Type": "application/json" };
    opts.body = JSON.stringify({ ...body, initData: tg?.initData || "" });
  }
  const r = await fetch(API_BASE + path, opts);
  const data = await r.json();
  if (!r.ok || data.ok === false)
    throw new Error(data.message || "Service indisponible.");
  return data;
}
function media(path, cls) {
  if (typeof path !== "string" || !path.trim()) return null;
  let url;
  try {
    url = new URL(path, location.href);
    if (
      url.origin !== location.origin ||
      !url.pathname.startsWith(new URL(".", location.href).pathname)
    )
      return null;
  } catch {
    return null;
  }
  const isVideo = /\.(mp4|webm)$/i.test(url.pathname);
  if (!isVideo && !/\.(png|jpe?g|webp|gif)$/i.test(url.pathname)) return null;
  const n = el(isVideo ? "video" : "img", cls);
  n.src = url.href;
  if (isVideo) {
    n.controls = true;
    n.playsInline = true;
    n.preload = "metadata";
  } else {
    n.alt = "";
    n.loading = "lazy";
  }
  return n;
}
function navigate(page) {
  if (state.busy && page !== "cart") return;
  document.querySelectorAll("video").forEach((v) => v.pause());
  state.page = page;
  document.querySelectorAll(".page").forEach((s) => (s.hidden = s.id !== page));
  document
    .querySelectorAll(".nav button")
    .forEach((b) =>
      b.classList.toggle(
        "active",
        b.dataset.page === (["category", "product"].includes(page) ? "home" : page),
      ),
    );
  window.scrollTo(0, 0);
  if (page === "cart") { renderCart(); refreshLoyalty(); }
  if (page === "tracking") loadOrders();
}
function loadCatalog() {
  state.catalog = appData.map((c) => ({
    ...c,
    products: c.products.filter((p) => p.active !== false || p.outOfStock === true),
  }));
  $("catalog-message").textContent = "";
  renderCategories();
  return Promise.resolve();
}
function renderCategories() {
  const host = $("categories");
  host.replaceChildren();
  for (const c of state.catalog) {
    const b = el("button", "category"),
      cover = el("div", "cover");
    const img = media(c.image, "");
    if (img) {
      img.onerror = () => cover.replaceChildren(el("span", "", c.name));
      cover.append(img);
    } else cover.append(el("span", "", c.name));
    const detail = el("div", "category-caption");
    detail.append(el("span", "category-name", c.name), el("span", "category-chevron", "›"));
    b.append(cover, detail);
    b.onclick = () => openCategory(c);
    host.append(b);
  }
}
function openCategory(c) {
  state.currentCategory = c;
  $("category-title").textContent = c.name;
  const host = $("products");
  host.replaceChildren();
  if (!c.products.length)
    host.append(el("p", "muted empty-grid", "Aucun article disponible pour le moment."));
  for (const p of c.products) {
    const card = el("button", "product-summary product-item-card source-reveal");
    card.type = "button";
    card.style.setProperty("--card-delay", `${Math.min(host.children.length, 7) * 70}ms`);
    const cover = el("div", "product-cover product-media");
    const fallback = el("span", "cover-placeholder", "LA SOURCE");
    const paths = [p.image, ...(p.images || [])].filter(Boolean);
    function nextImage(index) {
      cover.replaceChildren(fallback);
      if (index >= paths.length) return;
      const img = media(paths[index], "summary-image");
      if (!img || img.tagName !== "IMG") return nextImage(index + 1);
      img.alt = p.name;
      img.addEventListener("error", () => nextImage(index + 1), {once: true});
      cover.replaceChildren(img);
    }
    nextImage(0);
    const info = el("div", "summary-info");
    const first = p.tarifs?.[0];
    const price = first && Math.round(first.price * 100);
    info.append(el("h3", "summary-name", p.name),
      el("span", "summary-price", Number.isSafeInteger(price) && price > 0 ? euro(price) : "Tarif indisponible"));
    if (p.outOfStock === true) {
      card.classList.add("product-out-of-stock");
      info.append(el("span", "stock-unavailable", "Rupture de stock"));
    }
    card.append(cover, info);
    card.onclick = () => openProduct(p);
    host.append(card);
  }
  navigate("category");
}
function openProduct(p) {
  $("product-title").textContent = p.name;
  const host = $("product-details");
  host.replaceChildren();
  const card = el("article", "product-detail product-details");
  const gallery = el("div", "product-gallery-wrapper");
  const paths = [...new Set([p.image, ...(p.images || []), p.video, ...(p.videos || [])].filter(Boolean))];
  const mediaBlock = el("div", "media-block");
  const controls = el("div", "gallery-controls");
  const prev = el("button", "gallery-arrow", "‹");
  const counter = el("span", "gallery-counter");
  const next = el("button", "gallery-arrow", "›");
  prev.type = next.type = "button";
  prev.setAttribute("aria-label", "Média précédent");
  next.setAttribute("aria-label", "Média suivant");
  function syncGallery() {
    const slides = [...gallery.children];
    const count = slides.length;
    const current = count ? slides.reduce((best, slide, i) => Math.abs(slide.offsetLeft - gallery.scrollLeft - slides[0].offsetLeft) < Math.abs(slides[best].offsetLeft - gallery.scrollLeft - slides[0].offsetLeft) ? i : best, 0) : 0;
    mediaBlock.hidden = count === 0;
    controls.hidden = count < 2;
    counter.textContent = `${current + 1} / ${count} · Photos & vidéos`;
    prev.disabled = current === 0;
    next.disabled = current >= count - 1;
  }
  for (const path of paths) {
    const m = media(path, "media");
    if (!m) continue;
    const slide = el("div", "gallery-item");
    if (m.tagName === "IMG") m.alt = p.name;
    m.addEventListener("error", () => { slide.remove(); syncGallery(); });
    slide.append(m); gallery.append(slide);
  }
  function moveGallery(delta) {
    const slides = [...gallery.children];
    if (!slides.length) return;
    const step = slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : gallery.clientWidth;
    gallery.scrollBy({left: delta * step, behavior: "smooth"});
  }
  prev.onclick = () => moveGallery(-1);
  next.onclick = () => moveGallery(1);
  gallery.addEventListener("scroll", syncGallery, {passive:true});
  controls.append(prev, counter, next);
  mediaBlock.append(gallery, controls);
  card.append(mediaBlock);
  card.append(el("h3", "detail-name name", p.name));
  if (p.outOfStock === true) {
    card.append(el("div", "stock-unavailable stock-detail", "Rupture de stock"));
  }
  if (p.farm) card.append(el("p", "detail-farm farm", p.farm));
  if (p.description) card.append(el("p", "product-description", p.description));
  const tariffs = el("div", "tarifs-grid-container");
  card.append(el("h4", "tarifs-title", p.outOfStock === true ? "Tarifs — indisponibles" : "Tarifs disponibles"));
  (p.tarifs || []).forEach((t, index) => {
    const price = Math.round(t.price * 100);
    if (!Number.isSafeInteger(price) || price < 1) return;
    const tile = el("div", "tarif-item");
    const tariffText = el("div", "box-tarif");
    tariffText.append(el("span", "tarif-weight", t.weight), el("span", "tarif-price", euro(price)));
    const b = el("button", "add-to-cart-btn", "🛒");
    b.type = "button";
    b.setAttribute("aria-label", `Ajouter ${p.name} – ${t.weight} au panier`);
    if (p.outOfStock === true || p.active === false) {
      b.disabled = true;
      b.textContent = "Indisponible";
      b.setAttribute("aria-label", `${p.name} — Rupture de stock`);
      b.title = "Rupture de stock";
    }
    b.onclick = () => {
      if (p.outOfStock === true || p.active === false) return;
      const id = p.id + ":" + index;
      const old = state.cart.get(id);
      if (old && old.qty >= 50) return toast("Quantité maximale atteinte.");
      state.cart.set(id, {
        id,
        productId: p.id,
        tariff: index,
        name: p.name,
        weight: t.weight,
        price,
        qty: (old?.qty || 0) + 1,
      });
      state.key = null;
      updateCount();
      cartToast(p, t, price);
    };
    tile.append(tariffText, b);
    tariffs.append(tile);
  });
  if (!tariffs.childNodes.length) tariffs.append(el("p", "muted", "Aucun tarif disponible."));
  card.append(tariffs);
  host.append(card);
  navigate("product");
  syncGallery();
}
function updateCount() {
  $("cart-count").textContent = [...state.cart.values()].reduce(
    (s, p) => s + p.qty,
    0,
  );
}
function loyaltyDiscount(total) {
  const reward = state.loyalty;
  return reward?.available && total >= reward.minimum ? reward.discount : 0;
}
function renderLoyalty(reward) {
  const card = $("loyalty-card"), stamps = $("loyalty-stamps");
  card.classList.toggle("reward-ready", Boolean(reward?.available));
  stamps.replaceChildren();
  for (let i = 1; i <= 10; i++) {
    const filled = i < 10 && Boolean(reward && i <= reward.stamps);
    const tile = el("div", `loyalty-stamp${filled ? " stamped" : ""}${i === 10 ? " gift-stamp" : ""}`, i === 10 ? "🎁" : filled ? "✓" : String(i));
    tile.setAttribute("aria-label", i === 10 ? "Dixième commande : récompense" : `Commande ${i}${filled ? " validée" : " à obtenir"}`);
    stamps.append(tile);
  }
  $("loyalty-count").textContent = reward ? `${reward.stamps} / 9` : "— / 9";
  $("loyalty-progress").style.width = `${reward ? Math.min(100, reward.stamps / 9 * 100) : 0}%`;
  $("loyalty-status").textContent = !reward ? "Connectez-vous depuis Telegram pour consulter votre carte." : reward.reserved ? "Votre remise est réservée sur une commande en cours." : reward.available ? "Récompense disponible ! 40 € déduits de votre prochaine commande de 40 € minimum." : `Encore ${9 - reward.stamps} commande(s) terminée(s) avant votre récompense.`;
  $("loyalty-redeemed").textContent = reward ? `${reward.redeemed} récompense(s) utilisée(s)` : "";
}
async function refreshLoyalty() {
  const version = ++state.loyaltyVersion;
  if (!tg?.initData) return;
  try {
    const result = await api("/api/orders/mine", {});
    if (version !== state.loyaltyVersion) return;
    state.loyalty = result.loyalty || null;
    renderLoyalty(state.loyalty);
  } catch {
    if (version !== state.loyaltyVersion) return;
    state.loyalty = null;
  }
  if (state.page === "cart" && !state.busy) renderCart();
}
function renderCart() {
  const host = $("cart-items");
  host.replaceChildren();
  if (!state.cart.size) host.append(el("p", "muted", "Votre panier est vide."));
  let total = 0;
  for (const p of state.cart.values()) {
    total += p.price * p.qty;
    const line = el("div", "cart-line"),
      info = el("div");
    info.append(
      el("strong", "", p.name),
      el("div", "muted", `${p.weight} · ${euro(p.price)}`),
    );
    const qty = el("div", "qty"),
      minus = el("button", "", "−"),
      plus = el("button", "", "+");
    minus.disabled = plus.disabled = state.busy;
    minus.onclick = () => changeQty(p.id, -1);
    plus.onclick = () => changeQty(p.id, 1);
    qty.append(minus, el("span", "", String(p.qty)), plus);
    line.append(info, qty);
    host.append(line);
  }
  const discount = loyaltyDiscount(total);
  $("cart-subtotal").textContent = euro(total);
  $("cart-discount").textContent = `−${euro(discount)}`;
  $("cart-discount-row").hidden = !discount;
  $("cart-subtotal-row").hidden = !discount;
  $("cart-loyalty-note").hidden = !state.loyalty?.available || Boolean(discount);
  $("cart-total").textContent = euro(total - discount);
  $("checkout").hidden = !state.cart.size;
  $("submit").disabled = state.busy;
  updateCount();
}
function changeQty(id, delta) {
  if (state.busy) return;
  const p = state.cart.get(id);
  if (!p) return;
  p.qty += delta;
  if (p.qty <= 0) state.cart.delete(id);
  else p.qty = Math.min(50, p.qty);
  state.key = null;
  renderCart();
}
function newKey() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}
async function submit() {
  if (state.busy || !state.cart.size) return;
  if (!tg?.initData) return toast("Ouvrez la Mini App depuis le bot Telegram.");
  const snap = $("snapchat").value.trim().replace(/^@/, "");
  if (!/^[A-Za-z][A-Za-z0-9._-]{1,13}[A-Za-z0-9]$/.test(snap)) {
    toast("Renseignez un identifiant Snapchat valide (3 à 15 caractères).");
    $("snapchat").focus();
    return;
  }
  if (!$("legal").checked)
    return toast("Confirmez les conditions avant de continuer.");
  const adresse = $("adresse").value.trim();

if (adresse.length < 5 || adresse.length > 200) {
    toast("Renseignez votre adresse de livraison.");
    $("adresse").focus();
    return;
}
  state.busy = true;
  state.key ||= newKey();
  renderCart();
  $("method").disabled = $("legal").disabled = $("snapchat").disabled = true;
  $("checkout-message").textContent = "Envoi…";
  try {
    const data = await api("/api/orders/register", {
      client_key: state.key,
      items: [...state.cart.values()].map(
        ({ productId, tariff, qty, price, weight }) => ({
          id: productId,
          tariff,
          qty,
          price,
          weight,
        }),
      ),
      method: $("method").value,
      snapchat: snap,
      adresse: adresse,
      legal_confirmed: true,
      expected_discount: loyaltyDiscount([...state.cart.values()].reduce((sum,p)=>sum+p.price*p.qty,0)),
    });
    state.cart.clear();
    state.key = null;
    // $("legal").checked = false;
    $("checkout-message").textContent = "";
    state.busy = false;
    updateCount();
    navigate("tracking");
    toast(`Commande #${data.id} reçue.${data.discount ? " Remise fidélité appliquée !" : ""}`);
  } catch (e) {
    $("checkout-message").textContent = e.message + " Réessayez si nécessaire.";
    await refreshLoyalty();
  } finally {
    state.busy = false;
    $("method").disabled = $("legal").disabled = $("snapchat").disabled = false;
    renderCart();
  }
}
async function loadOrders() {
  const v = ++state.trackingVersion;
  const lv = ++state.loyaltyVersion;
  const host = $("orders");
  if (!tg?.initData) {
    renderLoyalty(null);
    host.replaceChildren(
      el(
        "p",
        "notice",
        "Ouvrez cette page depuis le bot Telegram pour retrouver vos commandes.",
      ),
    );
    return;
  }
  try {
    const result = await api("/api/orders/mine", {});
    if (v !== state.trackingVersion) return;
    if (lv === state.loyaltyVersion) {
      state.loyalty = result.loyalty || null;
      renderLoyalty(state.loyalty);
      if (!result.loyalty) $("loyalty-status").textContent = "Carte indisponible : mise à jour du serveur requise.";
    }
    host.replaceChildren();
    if (!result.orders.length)
      host.append(el("p", "panel", "Aucune commande."));
    for (const o of result.orders) {
      const card = el("article", "order");
      card.append(
        el("span", "tag", labels[o.status] || o.status),
        el("h3", "", "Commande #" + o.id),
      );
      if (o.position) {
        card.append(
          el(
            "div",
            "position",
            o.position === 1 ? "Prochain !" : `#${o.position}`,
          ),
          el(
            "p",
            "muted",
            o.position === 1
              ? "Vous êtes premier dans la file."
              : `${o.position - 1} commande(s) avant la vôtre.`,
          ),
        );
      } else if (o.status === "pending") {
        card.append(
          el("p", "muted", "Votre place sera attribuée après validation."),
        );
      }
      card.append(
        el(
          "p",
          "muted",
          `${o.method} · ${euro(o.total)} · ${new Date(o.created * 1000).toLocaleDateString("fr-FR")}`,
        ),
      );
      if (o.discount > 0) card.append(el("p", "loyalty-order-reward", `🎁 Remise fidélité : −${euro(o.discount)}`));
      host.append(card);
    }
  } catch (e) {
    if (lv === state.loyaltyVersion) { state.loyalty = null; renderLoyalty(null); $("loyalty-status").textContent = "Carte temporairement indisponible. Actualisez pour réessayer."; }
    if (v === state.trackingVersion)
      host.replaceChildren(el("p", "notice", e.message));
  }
}
document
  .querySelectorAll("[data-page]")
  .forEach((b) => b.addEventListener("click", () => navigate(b.dataset.page)));
$("close-product").onclick = () => navigate("home");
$("back-to-category").onclick = () => {
  if (state.currentCategory) openCategory(state.currentCategory);
  else navigate("home");
};
$("header-cart").onclick = () => navigate("cart");
$("reload").onclick = loadCatalog;
$("submit").onclick = submit;
$("refresh-orders").onclick = loadOrders;
$("method").onchange = () => (state.key = null);
$("snapchat").oninput = () => (state.key = null);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && state.page === "tracking") loadOrders();
});
setInterval(() => {
  if (!document.hidden && state.page === "tracking") loadOrders();
}, 12000);

// Intro et défi d'observation : animation locale, sans contrôle d'accès.
const streetIcons = [
  { name: "ballons de basket", singular: "Ballon de basket", art: `<circle cx="24" cy="24" r="18" fill="#db853e" stroke="#ffe0a2" stroke-width="1.7"/><path d="M6 24h36M24 6v36M10 12Q30 24 10 36M38 12Q18 24 38 36" fill="none" stroke="#492719" stroke-width="2.1"/>` },
  { name: "cônes de circulation", singular: "Cône de circulation", art: `<rect x="5" y="36" width="38" height="7" rx="3" fill="#d2a96c"/><path d="M9 36 20 7Q24 3 28 7L39 36Z" fill="#ed813e" stroke="#ffe0a2" stroke-width="1.6"/><path d="M15 22h18l3 7H12Z" fill="#fff5df"/>` },
  { name: "bombes de peinture", singular: "Bombe de peinture", art: `<rect x="14" y="10" width="20" height="32" rx="5" fill="#397f9c" stroke="#bfe7ef" stroke-width="1.6"/><rect x="19" y="4" width="10" height="8" rx="2" fill="#dbe4e6"/><circle cx="24" cy="7" r="1.5" fill="#263643"/><path d="m18 28 12-10-4 9 4 2-12 8 4-8Z" fill="#eed080"/>` },
  { name: "skateboards", singular: "Skateboard", art: `<g transform="rotate(-28 24 24)"><rect x="15" y="2" width="18" height="44" rx="9" fill="#b9a15c" stroke="#f8dfa7" stroke-width="1.5"/><rect x="19" y="6" width="10" height="36" rx="5" fill="#354354"/><path d="m24 13-4 11h5l-2 11 6-14h-5Z" fill="#eac16e"/><g fill="#e5e9ec"><rect x="11" y="10" width="5" height="8" rx="2"/><rect x="32" y="10" width="5" height="8" rx="2"/><rect x="11" y="30" width="5" height="8" rx="2"/><rect x="32" y="30" width="5" height="8" rx="2"/></g></g>` }
];
function streetShuffle(items) {
  const arr = [...items];
  for (let i=arr.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
  return arr;
}
let streetRound=0;
let streetTimer;
function closeStreetGame() {
  clearTimeout(streetTimer);
  $("street-game").hidden=true;
  document.body.classList.remove("intro-open");
  $("header-cart").focus({preventScroll:true});
}
function renderStreetGame() {
  clearTimeout(streetTimer);
  const round=++streetRound;
  const target=Math.floor(Math.random()*streetIcons.length);
  const answer=2+Math.floor(Math.random()*5);
  const tokens=Array(answer).fill(target);
  const others=streetIcons.map((_,i)=>i).filter(i=>i!==target);
  while(tokens.length<12) tokens.push(others[Math.floor(Math.random()*others.length)]);
  const ordered=streetShuffle(tokens);
  $("street-prompt").textContent=`Combien y a-t-il de ${streetIcons[target].name} dans cette scène ?`;
  $("street-target-label").textContent=`Objet à compter : ${streetIcons[target].singular}`;
  $("street-target-icon").innerHTML=streetIcons[target].art;
  $("street-feedback").className="";
  $("street-feedback").textContent="Observe bien, puis choisis le bon nombre.";
  const scene=`<title id="street-scene-title">Scène urbaine : ${ordered.map(i=>streetIcons[i].singular).join(", ")}.</title>
  <defs><linearGradient id="street-wall" x2="0" y2="1"><stop stop-color="#293b50"/><stop offset="1" stop-color="#101b29"/></linearGradient><pattern id="street-bricks" width="72" height="32" patternUnits="userSpaceOnUse"><path d="M0 0H72M0 16H72M0 32H72M36 0v16M0 16v16M72 16v16" stroke="#8195a5" stroke-opacity=".15" fill="none"/></pattern></defs>
  <rect width="360" height="270" fill="#101722"/>
  <rect width="360" height="209" fill="url(#street-wall)"/><rect width="360" height="209" fill="url(#street-bricks)"/>
  <path d="M0 209H360V270H0Z" fill="#26303c"/><path d="M0 209H360M0 222H360" stroke="#d4ae69" stroke-opacity=".55" stroke-width="2"/>
  <path d="M30 270 95 222M122 270l30-48M240 270l-30-48M330 270l-65-48" stroke="#71808b" stroke-opacity=".25"/>
  <text x="180" y="40" text-anchor="middle" fill="#d4ae69" opacity=".27" font-family="system-ui,sans-serif" font-weight="900" font-size="35" letter-spacing="3">LA SOURCE</text>
  <path d="M9 48v146M351 48v146" stroke="#d4ae69" stroke-opacity=".28" stroke-width="3"/>
  ${ordered.map((id,i)=>{const x=17+(i%4)*87+Math.floor(Math.random()*11),y=53+Math.floor(i/4)*66+Math.floor(Math.random()*7);return `<g transform="translate(${x} ${y})"><ellipse cx="24" cy="47" rx="20" ry="3" fill="#000" opacity=".35"/>${streetIcons[id].art}</g>`}).join("")}`;
  $("street-art").innerHTML=scene;
  const candidates=[answer,...streetShuffle([1,2,3,4,5,6,7,8].filter(n=>n!==answer)).slice(0,3)].sort((a,b)=>a-b);
  const host=$("street-options");
  host.replaceChildren();
  candidates.forEach(n=>{
    const button=el("button","",String(n));
    button.type="button";
    button.onclick=()=>{
      if(round!==streetRound)return;
      if(n===answer){
        [...host.children].forEach(b=>b.disabled=true);
        button.classList.add("is-correct");
        $("street-feedback").className="ok";
        $("street-feedback").textContent="Bien joué ! Bienvenue chez La Source.";
        try{tg?.HapticFeedback?.notificationOccurred("success")}catch{}
        streetTimer=setTimeout(closeStreetGame,850);
      }else{
        button.classList.add("is-wrong");
        button.disabled=true;
        $("street-feedback").textContent="Pas tout à fait. Regarde encore une fois !";
        try{tg?.HapticFeedback?.notificationOccurred("error")}catch{}
      }
    };
    host.append(button);
  });
}
function launchIntro() {
  const reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const duration=reduce?650:2950;
  let catalogReady=false, finished=false;
  Promise.resolve().then(loadCatalog).catch(()=>{$("catalog-message").textContent="Catalogue indisponible."}).finally(()=>{catalogReady=true});
  const started=performance.now();
  function finish(){
    if(finished)return;
    finished=true;
    $("intro-fill").style.transform="scaleX(1)";
    $("intro-percent").textContent="100%";
    $("intro-status").textContent="Bienvenue.";
    $("loader").classList.add("intro-out");
    renderStreetGame();
    setTimeout(()=>{
      $("loader").hidden=true;
      $("street-game").hidden=false;
      $("street-refresh").focus({preventScroll:true});
    },reduce?0:380);
  }
  function frame(now){
    if(finished)return;
    const elapsed=now-started;
    const value=Math.min(catalogReady?100:96,Math.floor(elapsed/duration*100));
    $("intro-fill").style.transform=`scaleX(${value/100})`;
    $("intro-percent").textContent=`${value}%`;
    $("intro-status").textContent=value<35?"Initialisation…":value<72?"Chargement du catalogue…":"Bienvenue.";
    if((elapsed>=duration&&catalogReady)||elapsed>6500)finish();
    else requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  setTimeout(finish,6800);
}
$("street-refresh").onclick=renderStreetGame;
$("street-skip").onclick=closeStreetGame;
renderLoyalty(null);
initLogo();
launchIntro();
