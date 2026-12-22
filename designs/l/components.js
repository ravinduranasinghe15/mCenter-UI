__mc.def('designs/l/components.js', ["shared/store.js","designs/l/wishlist.js"], async function (__import, __meta) { 'use strict';
// Design L building blocks shared by every page.
const { rs, discountPct, img, esc } = __import('shared/store.js');
const { wish } = __import('designs/l/wishlist.js');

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
  return pct ? `<span class="tag">-${pct}%</span>` : !p.in_stock ? `<span class="tag tag--dark">Sold out</span>` : '';
}

function stepper(value = 1, id = '') {
  return `<div class="qty" data-qty="${id}">
    <button type="button" data-step="-1" aria-label="Decrease quantity">${icon('minus')}</button>
    <input type="number" min="1" max="99" value="${value}" aria-label="Quantity" inputmode="numeric">
    <button type="button" data-step="1" aria-label="Increase quantity">${icon('plus')}</button></div>`;
}

const priceHtml = (p) => `<div class="price"><b>${rs(p.price)}</b>${p.price_before ? `<s>${rs(p.price_before)}</s>` : ''}</div>`;

// Square heart toggle. layout.js keeps every [data-wish] button in sync on wish:change.
function heartBtn(p, cls = '') {
  const on = wish.has(p.id);
  return `<button type="button" class="heart ${cls} ${on ? 'is-on' : ''}" data-wish="${p.id}" aria-pressed="${on}" aria-label="Save to wish list: ${esc(p.title)}" title="${on ? 'Saved to wish list' : 'Save to wish list'}">${icon('heart')}</button>`;
}

// Bordered grid card: image with hover actions, centred title and price.
// layout 'list': image left, text and an always-visible add button right.
function card(p, { layout = 'grid' } = {}) {
  const href = productUrl(p);
  const list = layout === 'list';
  const add = `<button type="button" class="card__add" data-add="${p.id}" ${canBuy(p) ? '' : 'disabled'}>${icon('cart')}<span>${canBuy(p) ? 'Add to cart' : 'Out of stock'}</span></button>`;
  return `<article class="card ${list ? 'card--list' : ''}" data-id="${p.id}">
    <div class="card__media">${badge(p)}${list ? '' : heartBtn(p, 'card__heart')}
      <a href="${href}" tabindex="-1"><img loading="lazy" src="${img(p.image)}" alt="${esc(p.long_title || p.title)}"></a>
      ${list ? '' : `<div class="card__acts">${add}
        <button type="button" class="card__qv" data-qv="${p.id}" aria-label="Quick view: ${esc(p.title)}">${icon('eye')}</button></div>`}
    </div>
    <div class="card__body">
      <a class="card__title" href="${href}" title="${esc(p.title)}">${esc(p.title)}</a>
      ${list && p.long_title && p.long_title !== p.title ? `<p class="card__sub">${esc(p.long_title)}</p>` : ''}
      ${priceHtml(p)}
      ${list ? `<p class="stock ${p.in_stock ? '' : 'stock--out'}">${p.in_stock ? 'In stock' : esc(p.stock_label || 'Out of stock')}</p>
        <div class="card__row">${add}<button type="button" class="btn btn--line btn--sm" data-qv="${p.id}">Quick view</button>${heartBtn(p, 'heart--34')}</div>` : ''}
    </div></article>`;
}

// Horizontal scroller of cards with square arrows (related / recently viewed).
function rail(id, title, products) {
  if (!products.length) return '';
  return `<section class="block">
    <div class="block__head"><h2>${title}</h2>
      <div class="block__arrows">
        <button class="sq" type="button" data-scroll="#${id}" data-dir="-1" aria-label="Scroll left">${icon('left')}</button>
        <button class="sq" type="button" data-scroll="#${id}" data-dir="1" aria-label="Scroll right">${icon('right')}</button>
      </div></div>
    <div class="rail" id="${id}">${products.map(p => card(p)).join('')}</div>
  </section>`;
}

// Compact row: thumbnail, clamped title, price. Used in sidebar lists and 2-col lists.
function mini(p) {
  const pct = discountPct(p);
  return `<a class="mini" href="${productUrl(p)}">
    <span class="mini__img"><img loading="lazy" src="${img(p.image)}" alt=""></span>
    <span class="mini__txt"><span class="mini__title">${esc(p.title)}</span>
      <span class="price"><b>${rs(p.price)}</b>${pct ? `<em>-${pct}%</em>` : ''}</span></span></a>`;
}

function toast(html) {
  let el = $('#toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.innerHTML = html;
  el.classList.add('is-on');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('is-on'), 3200);
}
return { $, $$, icon, productUrl, shopUrl, canBuy, badge, stepper, priceHtml, heartBtn, card, rail, mini, toast };
});
