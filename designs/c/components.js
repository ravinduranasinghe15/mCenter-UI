__mc.def('designs/c/components.js', ["shared/store.js","designs/c/features.js"], async function (__import, __meta) { 'use strict';
// Design C building blocks shared by every page.
const { rs, discountPct, img, esc } = __import('shared/store.js');
const { wish, compare, cardFacts } = __import('designs/c/features.js');

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const icon = (id, cls = '') => `<svg viewBox="0 0 24 24" class="ic ${cls}" aria-hidden="true"><use href="#b-${id}"/></svg>`;

const productUrl = (p) => `product.html?id=${p.id}`;
const shopUrl = (params = {}) => {
  const u = new URLSearchParams(Object.entries(params).filter(([, v]) => v != null && v !== ''));
  return 'shop.html' + (u.toString() ? '?' + u : '');
};
const canBuy = (p) => p.in_stock && p.price != null;

// Media tints behind product photos. White-background JPGs are multiplied onto
// them, so the photo's white becomes the tint (see DESIGN-SYSTEM.md).
const TINTS = ['sky', 'sun', 'mist', 'peach', 'mint', 'lilac'];

// Solid yellow tag. `label` overrides the default (discount, then "New").
function tag(p, label) {
  const pct = discountPct(p);
  const text = label || (pct ? `-${pct}%` : p.tags.includes('NEW') ? 'New' : '');
  return text ? `<span class="tag">${esc(text)}</span>` : '';
}

function price(p, cls = 'price') {
  return `<div class="${cls}"><b>${rs(p.price)}</b>${p.price_before ? `<s>${rs(p.price_before)}</s>` : ''}</div>`;
}

function stepper(value = 1, id = '') {
  return `<div class="qty" data-qty="${id}">
    <button type="button" data-step="-1" aria-label="Decrease quantity">${icon('minus')}</button>
    <input type="number" min="1" max="99" value="${value}" aria-label="Quantity" inputmode="numeric">
    <button type="button" data-step="1" aria-label="Increase quantity">${icon('plus')}</button></div>`;
}

// Stock line shown on every card: "In stock", "Out of stock" or the site's own label ("To be arrived").
function stockLine(p) {
  const label = p.in_stock ? 'In stock' : /arriv/i.test(p.stock_label || '') ? 'To be arrived' : 'Out of stock';
  return `<span class="stock stock--sm ${p.in_stock ? '' : 'stock--out'}">${label}</span>`;
}

// Product card: tinted photo, yellow tag, round actions (cart, quick view, wishlist, compare), brand and
// key facts, price, title, stock, Buy now.
function card(p, { tint = 'mist', label = '' } = {}) {
  const href = productUrl(p);
  const ok = canBuy(p);
  const w = wish.has(p.id), c = compare.has(p.id);
  const facts = cardFacts(p);
  return `<article class="pc" data-id="${p.id}">
    <div class="pc__media t-${tint}">
      ${tag(p, label)}
      <div class="pc__acts">
        <button type="button" data-add="${p.id}" ${ok ? '' : 'disabled'} aria-label="Add to cart: ${esc(p.title)}">${icon('cart')}</button>
        <button type="button" data-qv="${p.id}" aria-label="Quick view: ${esc(p.title)}">${icon('eye')}</button>
        <button type="button" data-wish="${p.id}" class="${w ? 'is-on' : ''}" aria-pressed="${w}" aria-label="${w ? 'Remove from wish list' : 'Add to wish list'}: ${esc(p.title)}">${icon('heart')}</button>
        <button type="button" data-compare="${p.id}" class="${c ? 'is-on' : ''}" aria-pressed="${c}" aria-label="${c ? 'Remove from compare' : 'Add to compare'}: ${esc(p.title)}">${icon('compare')}</button>
      </div>
      <a href="${href}" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""></a>
    </div>
    <div class="pc__body">
      <div class="pc__meta">${stockLine(p)}</div>
      ${price(p)}
      <a class="pc__title" href="${href}" title="${esc(p.title)}">${esc(p.title)}</a>
      ${facts.length ? `<ul class="pc__facts" aria-label="Key facts">${facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : '<ul class="pc__facts" aria-hidden="true"></ul>'}
      <button class="btn btn--blue btn--block" type="button" data-buy="${p.id}" ${ok ? '' : 'disabled'}>${ok ? 'Buy now' : 'Out of stock'}</button>
    </div>
  </article>`;
}

// ---------- loading placeholders (drawn before snapshot.json arrives) ----------
// `.skt` is a text line: it keeps the real element's font and line height (so the box is the same
// size) and draws a pill bar in place of the words. `.sk` is a solid block (buttons, chips).
const skText = (w, cls = '', tag = 'span') => `<${tag} class="skt ${cls}" style="width:${w}" aria-hidden="true">&nbsp;</${tag}>`;

// Product card placeholder: the same pastel well (same tint as the card that will replace it), the
// two dark round buttons as faint discs, then price, title and the Buy now pill.
const skCard = (tint = 'mist') => `<article class="pc pc--sk" aria-hidden="true">
    <div class="pc__media t-${tint}"><div class="pc__acts"><i></i><i></i></div></div>
    <div class="pc__body"><div class="price">${skText('38%', '', 'b')}</div>${skText('82%', 'pc__title')}<span class="btn btn--block sk"></span></div>
  </article>`;
const skCards = (n, offset = 0) => Array.from({ length: n }, (_, i) => skCard(TINTS[(i + offset) % TINTS.length])).join('');

function toast(html) {
  let el = $('#toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.innerHTML = html;
  el.classList.add('is-on');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('is-on'), 3200);
}
return { $, $$, icon, productUrl, shopUrl, canBuy, TINTS, tag, price, stepper, card, stockLine, skText, skCard, skCards, toast };
});
