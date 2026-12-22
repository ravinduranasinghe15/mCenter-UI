__mc.def('designs/l/components.js', ["shared/store.js","designs/l/features.js"], async function (__import, __meta) { 'use strict';
// Design L building blocks shared by every page: dense retail cards, square controls, blue and navy.
const { rs, discountPct, saving, img, esc } = __import('shared/store.js');
const { wish, compare, cardFacts } = __import('designs/l/features.js');

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Two icon sets share one `icon()`: the original A sprite (#i-*) and the stroke set the new pages use (#b-*).
const B_ICONS = new Set(['search', 'percent', 'basket', 'cart', 'eye', 'arrow', 'go', 'left', 'right', 'chev', 'close', 'plus', 'minus', 'trash', 'check', 'menu', 'filter', 'truck', 'shield', 'chat', 'pin', 'ext', 'compass', 'compare', 'user', 'phone', 'grid', 'list', 'star', 'share', 'heart']);
const A_ONLY = new Set(['bag', 'bolt', 'home', 'laptop', 'printer', 'monitor', 'mouse', 'toner', 'ac', 'pos', 'copier', 'board', 'tv', 'box']);
const icon = (id, cls = '') => A_ONLY.has(id) || !B_ICONS.has(id)
  ? `<svg viewBox="0 0 24 24" class="i ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`
  : `<svg viewBox="0 0 24 24" class="ic ${cls}" aria-hidden="true"><use href="#b-${id}"/></svg>`;

const productUrl = (p) => `product.html?id=${p.id}`;
const shopUrl = (params = {}) => {
  const u = new URLSearchParams(Object.entries(params).filter(([, v]) => v != null && v !== ''));
  return 'shop.html' + (u.toString() ? '?' + u : '');
};
const canBuy = (p) => p.in_stock && p.price != null;

// Kept so the pages share one API with the other designs; design L keeps its photo wells white.
const TINTS = ['mist'];

function badge(p, label) {
  const pct = discountPct(p);
  const text = label || (pct ? `-${pct}%` : p.tags.includes('NEW') ? 'New' : '');
  return text ? `<span class="badge ${!pct && !label ? 'badge--new' : ''}">${esc(text)}</span>` : '';
}
const tag = badge;

function price(p, cls = 'price') {
  return `<div class="${cls}"><b>${rs(p.price)}</b>${p.price_before ? `<s>${rs(p.price_before)}</s>` : ''}</div>`;
}

// "In stock", "Out of stock" or the site's own label ("To be arrived").
function stockLine(p) {
  const label = p.in_stock ? 'In stock' : /arriv/i.test(p.stock_label || '') ? 'To be arrived' : 'Out of stock';
  return `<span class="stock stock--sm ${p.in_stock ? '' : 'stock--out'}">${label}</span>`;
}
const stock = stockLine;

function addButton(p, cls = 'card__add') {
  return `<button class="${cls}" type="button" data-add="${p.id}" ${canBuy(p) ? '' : 'disabled'} aria-label="${canBuy(p) ? 'Add to cart' : 'Out of stock'}: ${esc(p.title)}">${icon('cart')}<span>${canBuy(p) ? 'Add to cart' : 'Out of stock'}</span></button>`;
}

function stepper(value = 1, id = '') {
  return `<div class="qty" data-qty="${id}">
    <button type="button" data-step="-1" aria-label="Decrease quantity">${icon('minus')}</button>
    <input type="number" min="1" max="99" value="${value}" aria-label="Quantity" inputmode="numeric">
    <button type="button" data-step="1" aria-label="Increase quantity">${icon('plus')}</button></div>`;
}

// Product card: category, title, photo with quick view and add to cart, key facts, price, stock, then
// the wish list and compare toggles. `deal` adds the savings bar (home deals row).
function card(p, { deal = false, label = '' } = {}) {
  const href = productUrl(p);
  const pct = discountPct(p);
  const w = wish.has(p.id), c = compare.has(p.id);
  const facts = cardFacts(p);
  return `<article class="card" data-id="${p.id}">
    <a class="card__cat" href="${shopUrl({ q: p.type })}">${esc(p.type || 'mCentre')}</a>
    <a class="card__title" href="${href}" title="${esc(p.title)}">${esc(p.title)}</a>
    <div class="card__media">${badge(p, label)}
      <a href="${href}" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""></a>
      ${addButton(p)}
      <div class="card__tools">
        <button type="button" class="ctool ${w ? 'is-on' : ''}" data-wish="${p.id}" aria-pressed="${w}" aria-label="${w ? 'Remove from wish list' : 'Add to wish list'}: ${esc(p.title)}">${icon('heart')}</button>
        <button type="button" class="ctool ${c ? 'is-on' : ''}" data-compare="${p.id}" aria-pressed="${c}" aria-label="${c ? 'Remove from compare' : 'Add to compare'}: ${esc(p.title)}">${icon('compare')}</button>
        <button class="card__qv" type="button" data-qv="${p.id}" aria-label="Quick view: ${esc(p.title)}">${icon('eye')}</button>
      </div>
    </div>
    ${facts.length ? `<ul class="card__facts" aria-label="Key facts">${facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
    <div class="card__foot">
      <div class="card__price">${p.price_before ? `<s>${rs(p.price_before)}</s>` : '<s>&nbsp;</s>'}<b>${rs(p.price)}</b></div>
      ${stockLine(p)}
    </div>
    ${deal && pct ? `<div class="card__bar"><i style="width:${Math.min(100, pct * 3)}%"></i></div><div class="card__save">You save: <b>${rs(saving(p))}</b></div>` : ''}
  </article>`;
}

// ---------- loading placeholders (drawn before snapshot.json arrives) ----------
const sk = (w = '', cls = '') => `<i class="sk ${cls}"${w ? ` style="width:${w}"` : ''}></i>`;
const skText = (w, cls = '', tag = 'span') => `<${tag} class="skt ${cls}" style="width:${w}" aria-hidden="true">&nbsp;</${tag}>`;
function skCard({ deal = false } = {}) {
  return `<article class="card card--sk" aria-hidden="true">
    <span class="card__cat">${sk('46%')}</span>
    <span class="card__title">${sk('94%')}${sk('62%')}</span>
    <div class="card__media">${sk('', 'sk--media')}</div>
    <div class="card__foot"><span class="card__price">${sk('76px', 'sk--price')}</span>${sk('40px', 'sk--stock')}</div>
    <div class="card__tools">${sk('70px')}${sk('70px')}</div>
    ${deal ? `<div class="card__bar"></div><div class="card__save">${sk('58%')}</div>` : ''}
  </article>`;
}
const skCards = (n, opts) => Array.from({ length: n }, () => skCard(typeof opts === 'object' ? opts : {})).join('');
const skPromo = (cls = '') => `<div class="promo promo--sk ${cls}" aria-hidden="true">
  <div>${sk('30%', 'sk--eyebrow')}${sk('76%', 'sk--h')}${sk('54%')}${sk('', 'sk--btn')}</div>
  <span class="promo__ph">${sk('', 'sk--fill')}</span></div>`;

function toast(html) {
  let el = $('#toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.innerHTML = html;
  el.classList.add('is-on');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('is-on'), 3200);
}
// Brand mark: the shop has no logo files, so each brand gets a lettered tile in a steady colour
// (same brand, same colour). Swap this one function for real <img> logos when mCentre supplies them.
const MARKS = ['#1d4ed8', '#0e7490', '#7c3aed', '#be123c', '#b45309', '#047857', '#4338ca', '#a21caf'];
const LOGOS = {"acer":"acer.png","dell":"dell.png","hp":"hp.png","asus":"asus.png","lenovo":"lenovo.png","msi":"msi.png","viewsonic":"viewsonic.png","canon":"canon.png","samsung":"samsung.png","bixolon":"bixolon.png","epson":"epson.png","synology":"synology.png","seagate":"seagate.jpg","adata":"adata.png","tech-pro":"tech-pro.png","havit":"havit.jpg","team":"team.png","colorsit":"colorsit.png","g-tab":"g-tab.jpg","logitech":"logitech.png","kingston":"kingston.jpg","lead-ups-systems":"lead-ups-systems.jpg","bange":"bange.jpg","prolink":"prolink.png","asustor":"asustor.png","alcatroz":"alcatroz.png","sonicgear":"sonicgear.png","armaggeddon":"armaggeddon.png","baseus":"baseus.png","simplist":"simplist.png","greentel":"greentel.png","quali-print":"quali-print.png","eiboard":"eiboard.png","metroeye":"metroeye.png","okpos":"okpos.png","brio":"brio.png","double-power-europe":"double-power-europe.png","nobly":"nobly.png","vmax":"vmax.png","xprinter":"xprinter.png","mext":"mext.jpg","voltas":"voltas.png","york":"york.jpg","westaire":"westaire.png","cipe":"cipe.png","sharp":"sharp.png","kaspersky":"kaspersky.png","pramac":"pramac.png","magicbit":"magicbit.jpg","czur":"czur.jpg","copilot":"copilot.jpg","orange":"orange.png","olympia":"olympia.png","harmoniq":"harmoniq.png"};
const brandMark = (name, slug) => {
  if (LOGOS[slug]) return `<span class="bmark bmark--logo" aria-hidden="true"><img loading="lazy" decoding="async" src="img/brands/${LOGOS[slug]}" alt=""></span>`;
  let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const letters = name.replace(/[^A-Za-z0-9 ]/g, '').split(/\s+/).filter(Boolean);
  const ini = (letters.length > 1 ? letters[0][0] + letters[1][0] : (letters[0] || '?').slice(0, 2)).toUpperCase();
  return `<span class="bmark" style="--bm:${MARKS[h % MARKS.length]}" aria-hidden="true">${esc(ini)}</span>`;
};

return { brandMark, $, $$, icon, productUrl, shopUrl, canBuy, TINTS, badge, tag, price, stock, stockLine, addButton, stepper, card, sk, skText, skCard, skCards, skPromo, toast };
});
