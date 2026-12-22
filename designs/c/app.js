__mc.main('designs/c/app.js', ["shared/store.js","designs/c/layout.js","shared/autoplay.js","designs/c/components.js"], async function (__import, __meta) { 'use strict';
// Design C: home page.
const { rs, discountPct, img, esc, inCategory, buyable, SORTS } = __import('shared/store.js');
const { mountLayout, CAT_ORDER } = __import('designs/c/layout.js');
const { autoplay } = __import('shared/autoplay.js');
const { $, $$, icon, card, productUrl, shopUrl, TINTS, skText, skCards } = __import('designs/c/components.js');

// ---- Curated content (product ids from data/snapshot.json) ----
// Products shown on a dark or blue background must be transparent PNGs; on
// light and yellow backgrounds any photo works because it is multiplied on.
// side: ARMAGGEDDON Cosmic III Lite, a wireless headset on a true cut-out PNG. Its USB
// dongle (top-left of the photo) is clipped off in CSS (.hero__side img). 593's PNG has a
// white box baked in; the other cut-out headsets show cables.
// The main product rotates (2026-12-02): HP 15 laptop, Acer Aspire Go 14 laptop, MSI PRO
// MP253 monitor. All three are true cut-outs, since in dark mode they stand on graphite.
// zoom: the Acer photo is square with wide margins, so it is scaled up to match the HP's size.
const HERO = { ids: [844, 858, 771], zoom: { 858: 1.25 }, side: 823 };
const HERO_SALE = { id: 814, category: 'black-friday-sale-2026' };
const HERO_OFFER = { category: 'printers', title: 'On Printers' };
const BENTO = [
  { tall: 'dark', cat: 'computer-accessories', id: 880, tags: [['Headsets', 'computer-accessories/headsets'], ['Keyboards', 'computer-accessories/keyboard'], ['Mouse', 'computer-accessories/mouse']] },
  { stack: [{ cat: 'laptops', title: 'Laptops and Notebooks', id: 858 }, { cat: 'monitors-displays', title: 'Monitors and Displays', id: 771 }] },
  { tall: 'yellow', cat: 'printers', id: 33, tags: [['Ink Tank', 'printers/ink-tank-printer'], ['Laser', 'printers/laser-printers']] },
  { stack: [{ cat: 'air-conditioners', title: 'Air Conditioners', id: 898 }, { cat: 'pos-products', title: 'POS and Billing', id: 933 }] },
  { tall: 'grey', cat: 'toner-cartridges', id: 841, tags: [['Toners', 'toner-cartridges/toners'], ['Ink Bottles', 'toner-cartridges/ink-bottles']] },
];
const BAND = { category: 'black-friday-sale-2026', ids: [814, 844] };

// ---- Frame first ----
// Everything on this page that needs no catalogue is drawn now: the hero copy and promo cards, the
// bento tiles (labels and links come from BENTO), the sale band, and placeholder cards and brand
// pills. Photos, prices and percentages fill the same elements when snapshot.json arrives, so
// nothing is replayed or moves.
const ready = mountLayout('home');
const explore = (href, label = 'Explore products') => `<a class="btn btn--blue" href="${href}">${label} ${icon('arrow')}</a>`;
const pctSk = (slug) => `<span class="skt" data-pct="${slug}" aria-hidden="true">00</span>`;
const finderTile = (count) => `<div class="bcard bcard--tall bcard--finder">
    <span class="tag tag--lg">Not sure?</span>
    <h3>Find the right product in three questions</h3>
    <ol class="bcard__q"><li><span>1</span>What it is for</li><li><span>2</span>Your budget</li><li><span>3</span>Preferred brand</li></ol>
    <p>Every answer shows how many of our ${count} products still match.</p>
    <button type="button" class="btn btn--white" data-finder>Help me choose ${icon('arrow')}</button>
  </div>`;

$('#hero').innerHTML = `
  <div class="hero__text">
    <h1>Your <em>One-Stop Shop</em> for Everything Tech</h1>
    <p class="hero__lead">Laptops, printers, displays and office equipment, delivered island-wide across Sri Lanka.</p>
    <div class="hero__cards">
      <a class="hcard hcard--sale" href="${shopUrl({ cat: HERO_SALE.category })}">
        <div><h2>Black Friday</h2><p>Up to ${pctSk(HERO_SALE.category)}% off while stock lasts.</p><span class="btn btn--blue btn--sm">Shop the sale</span></div>
      </a>
      <a class="hcard hcard--offer" href="${shopUrl({ cat: HERO_OFFER.category, sale: 1, sort: 'discount' })}">
        <span class="tag tag--lg">Up to ${pctSk(HERO_OFFER.category)}% off</span>
        <h2>${HERO_OFFER.title}</h2>
        <span class="btn btn--blue btn--sm">See the deals</span>
      </a>
    </div>
  </div>
  <div class="hero__art">
    <i class="hero__disc"></i>
    <a class="hero__main" href="${productUrl({ id: HERO.ids[0] })}" tabindex="-1" aria-hidden="true"></a>
    <a class="hero__side" href="${productUrl({ id: HERO.side })}" tabindex="-1" aria-hidden="true"></a>
    <a class="hero__chip" href="${productUrl({ id: HERO.ids[0] })}" tabindex="-1" aria-hidden="true"><small>${skText('7.5em')}</small><b>${skText('5em')}</b></a>
  </div>`;

$('#bento').innerHTML = finderTile(`<span class="skt" aria-hidden="true">000</span>`).replace('data-finder', 'data-finder aria-disabled="true"') + BENTO.map(b => {
  if (b.stack) return `<div class="bento__stack">${b.stack.map((s, i) => `<div class="bcard bcard--wide ${i % 2 ? 'bcard--flip' : ''}">
      <span class="bcard__ph"></span>
      <div><h3>${s.title}</h3>${explore(shopUrl({ cat: s.cat }))}</div></div>`).join('')}</div>`;
  return `<div class="bcard bcard--tall bcard--${b.tall}">
    <div class="bcard__tags">${b.tags.map(([l, slug]) => `<a href="${shopUrl({ cat: slug })}">${l}</a>`).join('')}</div>
    <span class="bcard__ph"></span>
    <span class="btn sk bcard__sk" aria-hidden="true"></span>
  </div>`;
}).join('');

$('#svc').innerHTML = [['pin', 'Track your order', 'Order number and email', 'account.html#track'], ['pin', 'Find a branch', 'Addresses, hours and phone', 'branches.html'], ['chat', 'Request a quote', 'For business and bulk orders', 'help.html#quote'], ['shield', 'Warranty and returns', 'How cover works', 'help.html#warranty']]
  .map(([i, t, s, href]) => `<a class="svc__c" href="${href}"><span>${icon(i)}</span><b>${t}</b><small>${s}</small>${icon('arrow')}</a>`).join('');
$('#duo').innerHTML = `<div class="duo__b duo__b--dark"><span class="tag tag--lg">For business</span><h2>POS, photocopiers and displays for your office or shop</h2>
    <p>Get a quote for billing systems, kiosks, photocopiers and interactive displays.</p>
    <div class="duo__l"><a class="btn btn--blue" href="help.html#quote">Request a quote ${icon('arrow')}</a><a class="btn btn--white" href="shop.html?cat=pos-products">See POS products</a></div></div>
  <div class="duo__b duo__b--yellow"><span class="tag tag--lg">Pay later</span><h2>Installments and card offers</h2>
    <p>Spread the cost of bigger purchases. Plans and partner banks will be announced here.</p>
    <div class="duo__l"><a class="btn btn--blue" href="offers.html">See offers ${icon('arrow')}</a><a class="btn btn--white" href="toner.html">Find ink or toner</a></div></div>`;
$('#best').innerHTML = skCards(6, 0);
$('#deals').innerHTML = skCards(6, 3);

$('#band').innerHTML = `
  <div class="band__text"><span class="tag tag--lg">Up to ${pctSk(BAND.category)}% off</span>
    <h2>Black Friday Sale</h2><p>Printers, projectors, laptops and audio at sale prices, while stock lasts.</p>
    <a class="btn btn--white" href="${shopUrl({ cat: BAND.category })}">Shop the sale ${icon('arrow')}</a></div>
  <div class="band__art"><i></i></div>`;

$('#brands').innerHTML = [118, 96, 132, 104, 88, 140, 110, 92, 124, 100, 116, 84].map(w => `<span class="sk brands__sk" style="width:${w}px" aria-hidden="true"></span>`).join('');

// ---- Data in ----
const store = await ready;
const { products, byId, catBySlug } = store;
const maxPct = (slug) => Math.max(0, ...buyable(inCategory(products, slug)).map(discountPct));
$$('[data-pct]').forEach(el => el.replaceWith(String(maxPct(el.dataset.pct))));

// ---- Hero (filled in place) ----
{
  const slides = HERO.ids.map(id => byId.get(id)).filter(Boolean);
  const p = slides[0], side = byId.get(HERO.side), sale = byId.get(HERO_SALE.id);
  const chip = (x) => `<small>${esc(x.type)} from</small><b>${rs(x.price)}</b>`;
  const art = $('.hero__art'), main = $('.hero__main'), chipEl = $('.hero__chip'), sideEl = $('.hero__side');
  [main, sideEl, chipEl].forEach(a => { a.removeAttribute('tabindex'); a.removeAttribute('aria-hidden'); });
  $('.hcard--sale').insertAdjacentHTML('beforeend', `<img src="${img(sale.image)}" alt="${esc(sale.title)}">`);
  main.href = productUrl(p);
  main.innerHTML = slides.map((x, i) => {
    const z = HERO.zoom[x.id] ? ` style="--zoom:${HERO.zoom[x.id]}"` : '';
    return i ? `<img data-src="${img(x.image)}" alt="${esc(x.long_title || x.title)}" aria-hidden="true" decoding="async"${z}>`
      : `<img class="is-on" src="${img(x.image)}" alt="${esc(x.long_title || x.title)}" fetchpriority="high"${z}>`; }).join('');
  sideEl.href = productUrl(side);
  sideEl.innerHTML = `<img src="${img(side.image)}" alt="${esc(side.title)}">`;
  chipEl.href = productUrl(p);
  chipEl.innerHTML = chip(p);
  if (slides.length > 1) art.insertAdjacentHTML('beforeend', `<div class="hero__ctrl">
      <div class="hero__dots" role="group" aria-label="Featured product">${slides.map((x, i) => `<button type="button" data-slide="${i}" aria-pressed="${!i}" aria-label="${esc(x.title)}"></button>`).join('')}</div>
      <button type="button" class="hero__play" data-autoplay-toggle aria-pressed="false" aria-label="Pause slideshow"><i aria-hidden="true"></i></button>
    </div>`);

  // Slideshow: the products crossfade in one fixed 4:3 box (no layout shift); the price chip
  // follows. shared/autoplay.js decides when (6s; never under reduced motion; paused on hover,
  // focus, hidden tab, off-screen, or by the pause button).
  if (slides.length > 1) {
    const imgs = [...main.querySelectorAll('img')], dots = [...art.querySelectorAll('[data-slide]')];
    let cur = 0;
    const show = (i) => {
      if (i === cur) return; cur = i;
      const x = slides[i];
      imgs.forEach((im, k) => { if (k === i && im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } im.classList.toggle('is-on', k === i); im.toggleAttribute('aria-hidden', k !== i); });
      dots.forEach((d, k) => d.setAttribute('aria-pressed', k === i));
      main.href = chipEl.href = productUrl(x);
      chipEl.classList.add('is-out');
      setTimeout(() => { chipEl.innerHTML = chip(x); chipEl.classList.remove('is-out'); }, 200);
    };
    const ap = autoplay(art, () => show((cur + 1) % slides.length), { interval: 6000 });
    art.addEventListener('click', e => { const d = e.target.closest('[data-slide]'); if (d) { show(+d.dataset.slide); ap.reset(); } });
    // Later slides load at low priority once the page has loaded, so a change never shows an empty box.
    const warm = () => imgs.forEach(im => { if (im.dataset.src) { im.fetchPriority = 'low'; im.src = im.dataset.src; delete im.dataset.src; } });
    const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(warm, { timeout: 3000 }) : setTimeout(warm, 1500));
    document.readyState === 'complete' ? idle() : addEventListener('load', idle, { once: true });
  }
}

// ---- Category bento (horizontal scroller) ----
// The finder tile leads the bento: the category step of "Help me choose" in miniature.
$('#bento').innerHTML = finderTile(products.length) + BENTO.map(b => {
  if (b.stack) return `<div class="bento__stack">${b.stack.map((s, i) => { const p = byId.get(s.id); return `<div class="bcard bcard--wide ${i % 2 ? 'bcard--flip' : ''}">
      <img loading="lazy" src="${img(p.image)}" alt="">
      <div><h3>${s.title}</h3>${explore(shopUrl({ cat: s.cat }))}</div></div>`; }).join('')}</div>`;
  const p = byId.get(b.id), c = catBySlug.get(b.cat);
  return `<div class="bcard bcard--tall bcard--${b.tall}">
    <div class="bcard__tags">${b.tags.map(([l, slug]) => `<a href="${shopUrl({ cat: slug })}">${l}</a>`).join('')}</div>
    <img loading="lazy" src="${img(p.image)}" alt="">
    <h3 class="sr">${esc(c.name)}</h3>
    ${explore(shopUrl({ cat: b.cat }), `Explore ${esc(c.name.toLowerCase())}`)}
  </div>`;
}).join('');

// ---- Popular right now: best sellers / new arrivals / on sale ----
const best = inCategory(products, 'best-seller').filter(p => p.price != null);
// Lead with variety: one product per type first.
const varied = (list) => { const seen = new Set(); return [...list.filter(p => !seen.has(p.type) && seen.add(p.type)), ...list].filter((p, i, a) => a.indexOf(p) === i); };
const TABS = {
  best: { list: varied(best), more: shopUrl({ cat: 'best-seller' }), label: 'Best seller' },
  new: { list: [...buyable(products)].sort(SORTS.newest.fn), more: shopUrl({ sort: 'newest' }) },
  sale: { list: buyable(products).filter(p => discountPct(p) >= 5).sort(SORTS.discount.fn), more: shopUrl({ sale: 1, sort: 'discount' }) },
};
function showTab(k) {
  const t = TABS[k];
  $('#best').setAttribute('aria-labelledby', 'ht-' + k);
  $$('.htabs [role=tab]').forEach(b => { const on = b.dataset.t === k; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
  $('#tabMore').href = t.more;
  $('#best').innerHTML = t.list.slice(0, 6).map((p, i) => card(p, { tint: TINTS[i % TINTS.length], label: t.label })).join('');
}
$('.htabs').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) showTab(b.dataset.t); });
$('.htabs').addEventListener('keydown', e => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const tabs = $$('.htabs [role=tab]'), i = tabs.indexOf(document.activeElement); if (i < 0) return;
  const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; n.focus(); showTab(n.dataset.t);
});
showTab('best');

// ---- All categories (every top-level category, with counts) ----
$('#allcats').innerHTML = CAT_ORDER.map(s => store.catBySlug.get(s)).filter(Boolean)
  .map(c => `<a href="${shopUrl({ cat: c.slug })}">${esc(c.name)}<small>${c.count}</small></a>`).join('');

// ---- Sale band (photos added in place) ----
{
  const [a, b] = BAND.ids.map(id => byId.get(id));
  $('.band__art').insertAdjacentHTML('beforeend', `<img loading="lazy" src="${img(b.image)}" alt="${esc(b.title)}"><img loading="lazy" src="${img(a.image)}" alt="${esc(a.title)}">`);
}

// ---- Biggest real discounts ----
const discounted = buyable(products).filter(p => discountPct(p) >= 5 && !best.includes(p)).sort((x, y) => discountPct(y) - discountPct(x));
$('#deals').innerHTML = varied(discounted).slice(0, 6).map((p, i) => card(p, { tint: TINTS[(i + 3) % TINTS.length] })).join('');

// ---- Brands ----
$('#brands').innerHTML = [...store.brands].sort((x, y) => y.count - x.count).slice(0, 12)
  .map(b => `<a href="${shopUrl({ brand: b.slug })}">${esc(b.name)}<small>${b.count}</small></a>`).join('');
return {  };
});
