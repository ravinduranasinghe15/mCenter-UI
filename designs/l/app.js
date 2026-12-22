__mc.main('designs/l/app.js', ["shared/store.js","designs/l/layout.js","designs/l/components.js"], async function (__import, __meta) { 'use strict';
// Design L: home page.
const { rs, discountPct, img, esc, inCategory, buyable } = __import('shared/store.js');
const { mountLayout, catMenu, CAT_ICONS } = __import('designs/l/layout.js');
const { $, $$, icon, card, productUrl, shopUrl } = __import('designs/l/components.js');
const mini = (p) => { const pct = discountPct(p); return `<a class="mini" href="${productUrl(p)}">
    <span class="mini__img"><img loading="lazy" src="${img(p.image)}" alt=""></span>
    <span class="mini__txt"><span class="mini__title">${esc(p.title)}</span>
      <span class="price"><b>${rs(p.price)}</b>${pct ? `<em>-${pct}%</em>` : ''}</span></span></a>`; };

// ---- Curated content (product ids from data/snapshot.json; transparent PNGs only on tinted backgrounds) ----
const HERO = [
  { id: 844, eyebrow: 'Everyday HP laptops', title: 'Work Smarter', text: 'Light, fast and ready for the whole day.' },
  { id: 814, eyebrow: 'SonicGear StudioBeats', title: 'Bring The Party', text: 'Big sound for every room in the house.' },
  { id: 771, eyebrow: 'MSI PRO business monitors', title: 'See Every Detail', text: 'Full HD clarity for long working days.' },
];
const SIDE_BANNER = { id: 814, eyebrow: 'Wireless audio', title: 'SonicGear Speakers', q: 'SonicGear' };
const PROMOS = [
  { id: 858, title: 'New Laptop Collection', sub: 'Acer Aspire Go 14, Core Ultra 7', cta: 'Shop Now' },
  { id: 933, title: 'Touch POS Terminals', sub: 'Everything your counter needs', cta: 'Shop Now' },
];

const store = await mountLayout('home');
const { products, byId } = store;
const cats = store.navCats;
const pick = (id) => byId.get(id);

// ---- Category menu (sidebar, top of the band) ----
$('#sideMenu').innerHTML = catMenu(cats);

// ---- Hero slider ----
const slides = HERO.map(h => ({ ...h, p: pick(h.id) })).filter(h => h.p);
$('#heroSlides').innerHTML = slides.map((h, i) => `<div class="slide ${i ? '' : 'is-on'}" ${i ? 'aria-hidden="true"' : ''}>
  <div class="slide__text">
    <p class="eyebrow">${esc(h.eyebrow)}</p>
    <h1>${esc(h.title)}</h1>
    <p class="slide__desc">${esc(h.text)}</p>
    <p class="slide__price">From <b>${rs(h.p.price)}</b></p>
    <a class="btn" href="${productUrl(h.p)}">Shop Now</a>
  </div>
  <div class="slide__art"><span class="ring ring--1"></span><span class="ring ring--2"></span><span class="disc"></span>
    <img src="${img(h.p.image)}" alt="${esc(h.p.long_title || h.p.title)}"></div></div>`).join('');
$('#heroDots').innerHTML = slides.map((_, i) => `<button type="button" aria-label="Slide ${i + 1}" class="${i ? '' : 'is-on'}"></button>`).join('');
let cur = 0, timer;
function go(n) {
  cur = (n + slides.length) % slides.length;
  $$('.slide').forEach((s, i) => { s.classList.toggle('is-on', i === cur); s.toggleAttribute('aria-hidden', i !== cur); });
  $$('#heroDots button').forEach((d, i) => d.classList.toggle('is-on', i === cur));
  clearInterval(timer);
  timer = setInterval(() => go(cur + 1), 6000);
}
$('#heroDots').addEventListener('click', e => { const i = [...e.currentTarget.children].indexOf(e.target); if (i >= 0) go(i); });
go(0);

// ---- Left column widgets ----
const live = buyable(products);
const byDiscount = [...live].filter(p => discountPct(p) >= 5).sort((a, b) => discountPct(b) - discountPct(a));
const newest = [...live].sort((a, b) => b.id - a.id);
const bf = inCategory(products, 'black-friday-sale-2026');
const maxBf = Math.max(0, ...bf.map(discountPct));
const sb = pick(SIDE_BANNER.id);

const widget = (title, list, id) => `<section class="widget">
  <div class="widget__head"><h3>${title}</h3>
    <div class="block__arrows"><button class="sq sq--sm" type="button" data-w="${id}" data-dir="-1" aria-label="Previous">${icon('left')}</button><button class="sq sq--sm" type="button" data-w="${id}" data-dir="1" aria-label="Next">${icon('right')}</button></div></div>
  <div class="widget__list" id="${id}"></div></section>`;

$('#sideRest').innerHTML = `
  <a class="sidebanner" href="${shopUrl({ q: SIDE_BANNER.q })}">
    <img loading="lazy" src="${img(sb.image)}" alt="${esc(sb.title)}">
    <span class="sidebanner__txt"><small>${SIDE_BANNER.eyebrow}</small><b>${SIDE_BANNER.title}</b></span>
    <span class="btn btn--sm">Shop Now</span></a>
  ${widget('On Sale', byDiscount, 'wSale')}
  <a class="salebox" href="${shopUrl({ cat: 'black-friday-sale-2026' })}">
    <b class="salebox__big">SALE</b><span class="salebox__line">Save up to</span><b class="salebox__pct">${maxBf}% Off</b>
    <span class="salebox__line">On the Black Friday collection</span><span class="btn btn--white btn--sm">Shop Now</span></a>
  ${widget('Arrival', newest, 'wNew')}`;

// Each widget shows 5 rows and pages through its list with the arrows.
const widgets = { wSale: { list: byDiscount, at: 0 }, wNew: { list: newest, at: 0 } };
function drawWidget(id) {
  const w = widgets[id], n = w.list.length;
  $('#' + id).innerHTML = Array.from({ length: Math.min(5, n) }, (_, k) => mini(w.list[(w.at + k) % n])).join('');
}
Object.keys(widgets).forEach(drawWidget);
$('#sideRest').addEventListener('click', e => {
  const b = e.target.closest('[data-w]');
  if (!b) return;
  const w = widgets[b.dataset.w];
  w.at = (w.at + +b.dataset.dir * 5 + w.list.length) % w.list.length;
  drawWidget(b.dataset.w);
});

// ---- Catalogue facts strip (real counts, nothing invented) ----
const facts = [
  ['box', products.length, 'Products', 'In the catalogue'],
  ['check', live.length, 'In stock', 'Ready to order'],
  ['grid', store.brands.length, 'Brands', 'From HP to Havit'],
  ['percent', products.filter(p => p.price_before && p.price).length, 'On sale', 'With a lower price today'],
];
$('#strip').innerHTML = facts.map(([ic, n, t, s]) => `<div class="fact"><span class="fact__ico">${icon(ic)}</span><b>${n.toLocaleString('en-LK')} ${t}</b><small>${s}</small></div>`).join('');

// ---- Popular products: tabs + paging ----
const TABS = [
  { label: 'Featured', list: () => bf.filter(p => p.price != null), all: shopUrl({ cat: 'black-friday-sale-2026' }) },
  { label: 'Best Seller', list: () => inCategory(products, 'best-seller').filter(p => p.price != null), all: shopUrl({ cat: 'best-seller' }) },
  { label: 'Latest', list: () => newest, all: shopUrl({ sort: 'newest' }) },
];
let tab = 0, page = 0;
function drawPopular() {
  const list = TABS[tab].list(), per = 8;
  const pages = Math.max(1, Math.ceil(list.length / per));
  page = (page + pages) % pages;
  $('#popular').innerHTML = list.slice(page * per, page * per + per).map(p => card(p)).join('');
  $$('#tabs button').forEach((b, i) => { b.classList.toggle('is-on', i === tab); b.setAttribute('aria-selected', i === tab); });
  $('#popPrev').disabled = $('#popNext').disabled = pages < 2;
}
$('#tabs').innerHTML = TABS.map((t, i) => `<button type="button" role="tab">${t.label}</button>`).join('');
$('#tabs').addEventListener('click', e => { const i = $$('#tabs button').indexOf(e.target); if (i >= 0) { tab = i; page = 0; drawPopular(); } });
$('#popPrev').addEventListener('click', () => { page--; drawPopular(); });
$('#popNext').addEventListener('click', () => { page++; drawPopular(); });
drawPopular();

// ---- Promo banners ----
$('#banners').innerHTML = PROMOS.map((b, i) => { const p = pick(b.id); return p ? `<a class="promo ${i ? 'promo--alt' : ''}" href="${productUrl(p)}">
  <img loading="lazy" src="${img(p.image)}" alt="${esc(p.title)}">
  <div><h3>${b.title}</h3><p>${b.sub}</p><span class="btn btn--sm">${b.cta}</span></div></a>` : ''; }).join('');

// ---- Our Category: one product image per category ----
$('#catRow').innerHTML = cats.map(c => {
  const reps = inCategory(live, c.slug).sort((a, b) => b.images.length - a.images.length);
  const p = reps[0];
  return `<a class="catcard" href="${shopUrl({ cat: c.slug })}">
    <span class="catcard__img">${p ? `<img loading="lazy" src="${img(p.image)}" alt="">` : icon(CAT_ICONS[c.slug] || 'box')}</span>
    <span class="catcard__name">${esc(c.name)}</span><small>${c.count} products</small></a>`;
}).join('');

// ---- Best sellers (two-column list) ----
const best = inCategory(products, 'best-seller').filter(p => p.price != null).slice(0, 8);
$('#bestRow').innerHTML = best.map(mini).join('');
return {  };
});
