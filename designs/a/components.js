__mc.def('designs/a/components.js', ["shared/store.js"], async function (__import, __meta) { 'use strict';
// Design A building blocks shared by every page.
const { rs, discountPct, saving, img, esc } = __import('shared/store.js');

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const icon = (id, cls = '') => `<svg viewBox="0 0 24 24" class="i ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

const productUrl = (p) => `product.html?id=${p.id}`;
const shopUrl = (params = {}) => {
  const u = new URLSearchParams(Object.entries(params).filter(([, v]) => v != null && v !== ''));
  return 'shop.html' + (u.toString() ? '?' + u : '');
};
const canBuy = (p) => p.in_stock && p.price != null;

function badge(p) {
  const pct = discountPct(p);
  return pct ? `<span class="badge">-${pct}%</span>` : p.tags.includes('NEW') ? `<span class="badge badge--new">New</span>` : '';
}

const stock = (p) => `<span class="stock ${p.in_stock ? '' : 'stock--out'}">${p.in_stock ? 'In stock' : esc(p.stock_label || 'Out of stock')}</span>`;

function addButton(p, cls = 'card__add') {
  return `<button class="${cls}" type="button" data-add="${p.id}" ${canBuy(p) ? '' : 'disabled'}>${icon('cart')}<span>${canBuy(p) ? 'Add to cart' : 'Out of stock'}</span></button>`;
}

function stepper(value = 1, id = '') {
  return `<div class="qty" data-qty="${id}">
    <button type="button" data-step="-1" aria-label="Decrease quantity">${icon('minus')}</button>
    <input type="number" min="1" max="99" value="${value}" aria-label="Quantity" inputmode="numeric">
    <button type="button" data-step="1" aria-label="Increase quantity">${icon('plus')}</button></div>`;
}

// Product card. layout: 'grid' (default) or 'list'. deal: adds savings bar.
function card(p, { deal = false, layout = 'grid' } = {}) {
  const pct = discountPct(p);
  const href = productUrl(p);
  const list = layout === 'list';
  return `<article class="card ${list ? 'card--list' : ''}" data-id="${p.id}">
    <a class="card__cat" href="${shopUrl({ q: p.type })}">${esc(p.type || 'mCentre')}</a>
    <a class="card__title" href="${href}" title="${esc(p.title)}">${esc(p.title)}</a>
    ${list && p.long_title && p.long_title !== p.title ? `<p class="card__sub">${esc(p.long_title)}</p>` : ''}
    <div class="card__media">${badge(p)}
      <a href="${href}" tabindex="-1"><img loading="lazy" src="${img(p.image)}" alt="${esc(p.long_title || p.title)}"></a>
      <button class="card__qv" type="button" data-qv="${p.id}" aria-label="Quick view: ${esc(p.title)}">${icon('eye')}</button>
      ${list ? '' : addButton(p)}
    </div>
    ${list ? '<div class="card__side">' : ''}
    <div class="card__foot">
      <div class="card__price">${p.price_before ? `<s>${rs(p.price_before)}</s>` : '<s>&nbsp;</s>'}<b>${rs(p.price)}</b></div>
      ${stock(p)}
    </div>
    ${list && pct ? `<p class="card__save">You save <b>${rs(saving(p))}</b></p>` : ''}
    ${compareCheck(p)}
    ${deal ? `<div class="card__bar"><i style="width:${Math.min(100, pct * 3)}%"></i></div><div class="card__save">You save: <b>${rs(saving(p))}</b></div>` : ''}
    ${list ? `<div class="card__actions">${addButton(p, 'btn btn--blue btn--sm')}<a class="btn btn--line btn--sm" href="${href}">View details</a></div></div>` : ''}
  </article>`;
}

// ---------- Loading placeholders (drawn before snapshot.json arrives) ----------
// Same boxes as the real pieces (card, promo tile), so nothing jumps when the data replaces them.
const sk = (w = '', cls = '') => `<i class="sk ${cls}"${w ? ` style="width:${w}"` : ''}></i>`;
function skCard({ deal = false, layout = 'grid' } = {}) {
  const list = layout === 'list';
  return `<article class="card card--sk ${list ? 'card--list' : ''}" aria-hidden="true">
    <span class="card__cat">${sk('46%')}</span>
    <span class="card__title">${sk('94%')}${sk('62%')}</span>
    ${list ? `<span class="card__sub">${sk('78%')}</span>` : ''}
    <div class="card__media">${sk('', 'sk--media')}${list ? '' : sk('', 'card__add sk--add')}</div>
    ${list ? '<div class="card__side">' : ''}
    <div class="card__foot"><span class="card__price">${sk('76px', 'sk--price')}</span>${list ? '' : sk('40px', 'sk--stock')}</div>
    ${list ? `<div class="card__actions">${sk('', 'sk--btn')}${sk('', 'sk--btn')}</div></div>` : `<span class="cmpcheck">${sk('70px')}</span>`}
    ${deal ? `<div class="card__bar"></div><div class="card__save">${sk('58%')}</div>` : ''}
  </article>`;
}
const skCards = (n, opts) => Array.from({ length: n }, () => skCard(opts)).join('');
// Promo tile placeholder; `cls` is promo--wide / promo--mini for the banner row.
const skPromo = (cls = '') => `<div class="promo promo--sk ${cls}" aria-hidden="true">
  <div>${sk('30%', 'sk--eyebrow')}${sk('76%', 'sk--h')}${sk('54%')}${sk('', 'sk--btn')}</div>
  <span class="promo__ph">${sk('', 'sk--fill')}</span></div>`;

// ---------- Product comparison (Design A signature feature) ----------
// Up to COMPARE_MAX product ids, kept in localStorage (memory fallback when
// storage is blocked). Every change fires `compare:change` on window, and
// layout.js re-syncs all [data-compare] toggles, the header count and the tray.
const COMPARE_MAX = 4;
const CMP_KEY = 'mcentre-a-compare';
let cmpMemory = [];
const cmpRead = () => {
  try { const v = JSON.parse(localStorage.getItem(CMP_KEY)); return Array.isArray(v) ? v.filter(Number.isInteger).slice(0, COMPARE_MAX) : []; }
  catch { return cmpMemory; }
};
const cmpWrite = (ids) => {
  cmpMemory = ids;
  try { localStorage.setItem(CMP_KEY, JSON.stringify(ids)); } catch { /* storage blocked: memory only */ }
  window.dispatchEvent(new CustomEvent('compare:change', { detail: ids }));
};
const compare = {
  list: cmpRead,
  has: (id) => cmpRead().includes(id),
  // Returns false when the list is full.
  add(id) { const ids = cmpRead(); if (ids.includes(id)) return true; if (ids.length >= COMPARE_MAX) return false; cmpWrite([...ids, id]); return true; },
  remove(id) { cmpWrite(cmpRead().filter(x => x !== id)); },
  toggle(id) { return this.has(id) ? (this.remove(id), true) : this.add(id); },
  clear() { cmpWrite([]); },
  subscribe(fn) {
    window.addEventListener('compare:change', fn);
    // other tabs / pages
    window.addEventListener('storage', e => { if (e.key === CMP_KEY) fn(); });
  },
};

// Boxy checkbox-style toggle on cards. layout.js keeps aria-pressed / label in sync.
function compareCheck(p) {
  const on = compare.has(p.id);
  return `<button type="button" class="cmpcheck ${on ? 'is-on' : ''}" data-compare="${p.id}" aria-pressed="${on}" aria-label="Compare ${esc(p.title)}">
    <i class="cmpcheck__box">${icon('check')}</i><span>Compare</span></button>`;
}
// Outlined toggle for the quick view and the product buy box.
function compareButton(p, cls = '') {
  const on = compare.has(p.id);
  return `<button type="button" class="btn btn--line cmpbtn ${cls} ${on ? 'is-on' : ''}" data-compare="${p.id}" aria-pressed="${on}">${icon(on ? 'check' : 'compare')}<span data-compare-label>${on ? 'In compare' : 'Compare'}</span></button>`;
}

// Horizontal scroll row with arrows, used for related / recently viewed.
function rail(id, title, products, opts = {}) {
  if (!products.length) return '';
  return `<section class="wrap block">
    <div class="block__head"><h2>${title}</h2>
      <div class="block__arrows">
        <button class="rbtn" type="button" data-scroll="#${id}" data-dir="-1" aria-label="Scroll left">${icon('left')}</button>
        <button class="rbtn" type="button" data-scroll="#${id}" data-dir="1" aria-label="Scroll right">${icon('right')}</button>
      </div></div>
    <div class="rail" id="${id}">${products.map(p => card(p, opts)).join('')}</div>
  </section>`;
}

function toast(html) {
  let el = $('#toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.innerHTML = html;
  el.classList.add('is-on');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('is-on'), 3200);
}
return { $, $$, icon, productUrl, shopUrl, canBuy, badge, stock, addButton, stepper, card, sk, skCard, skCards, skPromo, COMPARE_MAX, compare, compareCheck, compareButton, rail, toast };
});
