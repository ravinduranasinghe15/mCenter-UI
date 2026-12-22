__mc.main('designs/a/app.js', ["shared/store.js","shared/autoplay.js","designs/a/layout.js","designs/a/components.js"], async function (__import, __meta) { 'use strict';
// Design A: home page.
const { rs, discountPct, img, esc, inCategory, buyable } = __import('shared/store.js');
const { autoplay } = __import('shared/autoplay.js');
const { mountLayout, CAT_ICONS } = __import('designs/a/layout.js');
const { brandMark, $, $$, icon, card, productUrl, shopUrl, stock, sk, skCards, skPromo } = __import('designs/a/components.js');

// ---- Curated content for this landing page (product ids from data/snapshot.json) ----
const HERO = [
  { id: 844, eyebrow: 'Everyday HP laptops', bold: 'Work Smarter', light: 'Wherever You Are' },
  { id: 814, eyebrow: 'SonicGear StudioBeats', bold: 'Bring The Party', light: 'To Every Room' },
  { id: 771, eyebrow: 'MSI PRO business monitors', bold: 'See Every Detail', light: 'In Full HD' },
];
const PROMOS = [
  { id: 858, eyebrow: 'Get rewarded', title: 'Save Up <em>{pct}% Off</em>', sub: 'Acer Aspire Go 14, Core Ultra 7' },
  { id: 593, eyebrow: 'New arrivals', title: 'Havit Gaming Headset', sub: 'Island-wide delivery on every order' },
  { id: 933, eyebrow: 'Top seller', title: 'Touch POS Terminals', sub: 'Everything your counter needs' },
];
const BANNERS = [
  { id: 594, wide: true, eyebrow: 'Game on', title: 'Super Cheap Price', sub: 'Havit gaming audio from {price}' },
  { id: 875, title: 'Alcatroz Airmouse L6 Silent', label: 'Starting at', value: '{price}' },
  { id: 880, title: 'Keyboard &amp; Mouse Combo', label: 'Discount', value: '{pct}% Off', red: true },
];
const CTA = { ids: [771, 844], eyebrow: 'Black Friday sale', category: 'black-friday-sale-2026' };

// ---- First paint, before the catalogue: the shell (layout.js), the hero with its curated copy,
// and placeholders sized like the real rows. Each part is filled or replaced once the data is in.
const ready = mountLayout('home');

// Hero: slides are drawn now with their headline; price, link and photo fill the same elements
// later, so the slide's entrance is not replayed.
$('#heroSlides').innerHTML = HERO.map((h, i) => `<div class="slide ${i ? '' : 'is-on'}" ${i ? 'aria-hidden="true"' : ''} data-slide="${h.id}">
  <div class="wrap slide__in">
    <div class="slide__text">
      <p class="eyebrow">${esc(h.eyebrow)}</p>
      <${i ? 'h2 class="slide__h"' : 'h1'}><b>${esc(h.bold)}</b>${esc(h.light)}</${i ? 'h2' : 'h1'}>
      <p class="slide__from">Starting at</p>
      <p class="slide__price">${sk('', 'sk--price')}</p>
      <a class="btn btn--white" href="shop.html">Shop Now ${icon('right', 'i--xs')}</a>
    </div>
    <div class="slide__art">${sk('', 'slide__ph')}</div>
  </div></div>`).join('');
$('#heroDots').innerHTML = HERO.map((_, i) => `<button type="button" aria-label="Slide ${i + 1}" class="${i ? '' : 'is-on'}"></button>`).join('');
$('#catRow').innerHTML = Array.from({ length: 8 }, () => `<span class="cat cat--sk" aria-hidden="true"><span>${sk('', 'sk--fill')}</span>${sk('64%')}</span>`).join('');
$('#promos').innerHTML = PROMOS.map(() => skPromo()).join('');
$('#dealRow').innerHTML = skCards(6, { deal: true });
$('#banners').innerHTML = BANNERS.map(b => skPromo(b.wide ? 'promo--wide' : 'promo--mini')).join('');
$('#tabs').innerHTML = ['Best Seller', 'Sales', 'Featured', 'New Products'].map((l, i) => `<button type="button" role="tab" aria-selected="${!i}" class="${i ? '' : 'is-on'}">${l}</button>`).join('') + `<a href="${shopUrl({ cat: 'best-seller' })}" id="viewAll">View All</a>`;
$('#trend').innerHTML = `<div class="feat feat--sk" aria-hidden="true"><div class="gallery"><span class="feat__img">${sk('', 'sk--fill')}</span>
  <div class="thumbs">${sk('', 'sk--thumb').repeat(4)}</div></div>${sk('30%')}${sk('88%', 'sk--h')}${sk('60%', 'sk--h')}${sk('34%', 'sk--price')}</div>` + skCards(8);
$('#cta').innerHTML = `<div class="wrap cta__in">
  <div><p class="eyebrow">${CTA.eyebrow}</p><h2><b>Up to <em id="ctaPct">${sk('', 'sk--inline sk--pct')}</em></b>Instant Discount</h2><p>Limited stock on printers, projectors and audio. While the sale lasts.</p>
    <a class="btn btn--blue" href="${shopUrl({ cat: CTA.category })}">Shop the sale ${icon('right', 'i--xs')}</a></div>
  <div class="cta__art" id="ctaArt"></div></div>`;

// Countdown to local midnight (needs no data)
const pad = n => String(n).padStart(2, '0');
function tick() {
  const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0);
  const s = Math.max(0, Math.floor((end - now) / 1000));
  $('#tH').textContent = pad(Math.floor(s / 3600)); $('#tM').textContent = pad(Math.floor(s / 60) % 60); $('#tS').textContent = pad(s % 60);
}
tick(); setInterval(tick, 1000);

const store = await ready;
const { products, byId } = store;
const cats = store.navCats;
const fill = (t, p) => t.replace('{pct}', discountPct(p)).replace('{price}', rs(p.price));

// ---- Hero slider: fill the slides drawn above ----
HERO.forEach((h, i) => {
  const s = $(`[data-slide="${h.id}"]`), p = byId.get(h.id);
  if (!p) { s.remove(); $$('#heroDots button')[i]?.remove(); return; } // never drop to zero: the ids are curated
  $('.slide__price', s).textContent = rs(p.price);
  $('.btn', s).href = productUrl(p);
  $('.slide__art', s).insertAdjacentHTML('afterbegin', `<img src="${img(p.image)}" alt="${esc(p.long_title || p.title)}">`); // the placeholder stays until the photo is in
});
if (!$('.slide.is-on')) $('.slide')?.classList.add('is-on');
const slides = $$('.slide');
let cur = 0;
function go(n) {
  cur = (n + slides.length) % slides.length;
  $$('.slide').forEach((s, i) => { s.classList.toggle('is-on', i === cur); s.toggleAttribute('aria-hidden', i !== cur); });
  $$('#heroDots button').forEach((d, i) => { d.classList.toggle('is-on', i === cur); d.setAttribute('aria-current', String(i === cur)); });
}
// Shared autoplay: 6s, never under reduced motion, pauses on hover / focus / hidden tab / off-screen, plus the pause button.
const heroPlay = autoplay($('#hero'), () => go(cur + 1), { interval: 6000 });
const pick = n => { go(n); heroPlay.reset(); };
$('.hero__arrow--prev').addEventListener('click', () => pick(cur - 1));
$('.hero__arrow--next').addEventListener('click', () => pick(cur + 1));
$('#heroDots').addEventListener('click', e => { const i = [...e.currentTarget.children].indexOf(e.target.closest('button')); if (i >= 0) pick(i); });
go(0);

// ---- Category strip ----
$('#catRow').innerHTML = cats.map((c, i) => `<a class="cat ${i === 1 ? 'is-hot' : ''}" href="${shopUrl({ cat: c.slug })}"><span>${icon(CAT_ICONS[c.slug] || 'box')}</span>${esc(c.name)}</a>`).join('');

// ---- Help tiles, brands, business and installment panels (no catalogue data needed beyond brands) ----
$('#svc').innerHTML = [['pin', 'Track your order', 'Order number and email', 'account.html#track'], ['pin', 'Find a branch', 'Addresses, hours and phone', 'branches.html'], ['chat', 'Request a quote', 'For business and bulk orders', 'help.html#quote'], ['shield', 'Warranty and returns', 'How cover works', 'help.html#warranty']]
  .map(([i, t, s, href]) => `<a class="svc__c" href="${href}"><span>${icon(i)}</span><b>${t}</b><small>${s}</small>${icon('arrow')}</a>`).join('');
$('#brandRow').innerHTML = [...store.brands].sort((a, b) => b.count - a.count).slice(0, 12).map(b => `<a href="${shopUrl({ brand: b.slug })}">${brandMark(b.name, b.slug)}<b>${esc(b.name)}</b><small>${b.count} products</small></a>`).join('');
$('#duo').innerHTML = `<div class="duo__b duo__b--dark"><span class="badge badge--lg">For business</span><h2>POS, photocopiers and displays for your office or shop</h2>
    <p>Get a quote for billing systems, kiosks, photocopiers and interactive displays.</p>
    <div class="duo__l"><a class="btn btn--blue" href="help.html#quote">Request a quote ${icon('arrow')}</a><a class="btn btn--white" href="shop.html?cat=pos-products">See POS products</a></div></div>
  <div class="duo__b duo__b--yellow"><span class="badge badge--lg">Pay later</span><h2>Installments and card offers</h2>
    <p>Spread the cost of bigger purchases. Plans and partner banks will be announced here.</p>
    <div class="duo__l"><a class="btn btn--blue" href="offers.html">See offers ${icon('arrow')}</a><a class="btn btn--white" href="toner.html">Find ink or toner</a></div></div>`;

// ---- Promo tiles and banners ----
$('#promos').innerHTML = PROMOS.map(b => { const p = byId.get(b.id); return p ? `<a class="promo" href="${productUrl(p)}">
  <div><p class="eyebrow">${b.eyebrow}</p><h3>${fill(b.title, p)}</h3><p class="promo__sub">${fill(b.sub, p)}</p><span class="btn btn--blue btn--sm">Shop Now ${icon('right', 'i--xs')}</span></div>
  <img loading="lazy" src="${img(p.image)}" alt="${esc(p.title)}"></a>` : ''; }).join('');

$('#banners').innerHTML = BANNERS.map(b => { const p = byId.get(b.id); return p ? `<a class="promo ${b.wide ? 'promo--wide' : 'promo--mini'}" href="${productUrl(p)}">
  <div>${b.eyebrow ? `<p class="eyebrow">${b.eyebrow}</p>` : ''}<h3>${b.title}</h3>
    ${b.sub ? `<p class="promo__big">${fill(b.sub, p)}</p><span class="btn btn--blue btn--sm">Shop Now ${icon('right', 'i--xs')}</span>` : ''}
    ${b.label ? `<p class="promo__label">${b.label}</p><p class="promo__value ${b.red ? 'red' : ''}">${fill(b.value, p)}</p>` : ''}</div>
  <img loading="lazy" src="${img(p.image)}" alt="${esc(p.title)}"></a>` : ''; }).join('');

const ctaMax = Math.max(...inCategory(products, CTA.category).map(discountPct));
$('#ctaPct').textContent = `${ctaMax}% Off`;
$('#ctaArt').innerHTML = CTA.ids.map(id => byId.get(id)).filter(Boolean).map(p => `<img loading="lazy" src="${img(p.image)}" alt="${esc(p.title)}">`).join('');

// ---- Featured deals: biggest real discounts, one per product type first for variety ----
const discounted = buyable(products).filter(p => discountPct(p) >= 5).sort((a, b) => discountPct(b) - discountPct(a));
const seenType = new Set();
const deals = [...discounted.filter(p => !seenType.has(p.type) && seenType.add(p.type)), ...discounted].filter((p, i, a) => a.indexOf(p) === i).slice(0, 12);
$('#dealRow').innerHTML = deals.map(p => card(p, { deal: true })).join('');

// ---- Trending tabs ----
const TABS = [
  { label: 'Best Seller', list: () => inCategory(products, 'best-seller'), all: shopUrl({ cat: 'best-seller' }) },
  { label: 'Sales', list: () => discounted, all: shopUrl({ sale: 1, sort: 'discount' }) },
  { label: 'Featured', list: () => inCategory(products, 'black-friday-sale-2026'), all: shopUrl({ cat: 'black-friday-sale-2026' }) },
  { label: 'New Products', list: () => products.filter(p => p.tags.includes('NEW')).reverse(), all: shopUrl({ sort: 'newest' }) },
];
$('#tabs').innerHTML = TABS.map((t, i) => `<button type="button" role="tab" aria-selected="${!i}" class="${i ? '' : 'is-on'}">${t.label}</button>`).join('') + `<a href="${TABS[0].all}" id="viewAll">View All</a>`;
function showTab(i) {
  const list = TABS[i].list().filter(p => p.price != null);
  // Feature the product with the richest gallery
  const feat = [...list].sort((a, b) => b.images.length - a.images.length)[0];
  const rest = list.filter(p => p !== feat).slice(0, 8);
  $('#trend').innerHTML = `<article class="feat" data-id="${feat.id}">
      <div class="gallery"><a class="feat__img" href="${productUrl(feat)}"><img id="mainImg" src="${img(feat.images[0])}" alt="${esc(feat.title)}"></a>
      <div class="thumbs">${feat.images.slice(0, 4).map((u, k) => `<button type="button" class="${k ? '' : 'is-on'}" data-src="${img(u)}" aria-label="Image ${k + 1}"><img src="${img(feat.thumbnails[k] || u)}" alt=""></button>`).join('')}</div></div>
      <a class="card__cat" href="${shopUrl({ q: feat.type })}">${esc(feat.type)}</a>
      <a class="feat__title" href="${productUrl(feat)}">${esc(feat.title)}</a>
      <div class="feat__price"><b>${rs(feat.price)}</b>${feat.price_before ? `<s>${rs(feat.price_before)}</s>` : ''}</div>
      ${stock(feat)}
    </article>` + rest.map(p => card(p)).join('');
  $$('#tabs button').forEach((b, k) => { b.classList.toggle('is-on', k === i); b.setAttribute('aria-selected', k === i); });
  $('#viewAll').href = TABS[i].all;
}
$('#tabs').addEventListener('click', e => { const i = $$('#tabs button').indexOf(e.target); if (i >= 0) showTab(i); });
showTab(0);
return {  };
});
