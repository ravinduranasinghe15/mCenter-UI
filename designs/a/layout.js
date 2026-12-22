__mc.def('designs/a/layout.js', ["shared/store.js","shared/cart.js","designs/a/components.js"], async function (__import, __meta) { 'use strict';
// Design A page chrome: top bar, header, blue bar, footer, icon sprite,
// cart drawer and quick-view modal. Every page calls mountLayout() first.
const { loadStore, rs, discountPct, img, esc, inCategory, search } = __import('shared/store.js');
const { cart } = __import('shared/cart.js');
const { $, $$, icon, productUrl, shopUrl, badge, stock, stepper, canBuy, toast, compare, compareButton, COMPARE_MAX } = __import('designs/a/components.js');

const CAT_ICONS = {
  laptops: 'laptop', printers: 'printer', 'monitors-displays': 'monitor', 'computer-accessories': 'mouse',
  'toner-cartridges': 'toner', 'air-conditioners': 'ac', 'pos-products': 'pos', photocopiers: 'copier',
  'interactive-displays': 'board', televisions: 'tv', other: 'box',
};
const CAT_ORDER = ['laptops', 'printers', 'monitors-displays', 'computer-accessories', 'toner-cartridges', 'air-conditioners', 'pos-products', 'photocopiers', 'interactive-displays', 'televisions', 'other'];

const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs>
<g id="i-pin"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></g>
<g id="i-truck"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></g>
<g id="i-bag"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/></g>
<g id="i-chev"><path d="M6 9l6 6 6-6"/></g>
<g id="i-left"><path d="M15 6l-6 6 6 6"/></g>
<g id="i-right"><path d="M9 6l6 6-6 6"/></g>
<g id="i-bolt"><path d="M13 3L5 13h6l-1 8 8-10h-6z"/></g>
<g id="i-chat"><path d="M4 5h16v11H9l-5 4z"/></g>
<g id="i-heart"><path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.4-7 10-7 10z"/></g>
<g id="i-compare"><path d="M4 8h13l-3-3M20 16H7l3 3"/></g>
<g id="i-cart"><path d="M3 4h2.5l2.2 11h10.6L20 7H7"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></g>
<g id="i-menu"><path d="M4 7h16M4 12h16M4 17h16"/></g>
<g id="i-search"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></g>
<g id="i-eye"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></g>
<g id="i-plus"><path d="M12 5v14M5 12h14"/></g>
<g id="i-minus"><path d="M5 12h14"/></g>
<g id="i-close"><path d="M6 6l12 12M18 6L6 18"/></g>
<g id="i-trash"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></g>
<g id="i-grid"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></g>
<g id="i-list"><path d="M4 5h4v4H4zM4 15h4v4H4zM11 7h9M11 17h9"/></g>
<g id="i-filter"><path d="M4 5h16l-6 7v6l-4 2v-8z"/></g>
<g id="i-shield"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></g>
<g id="i-check"><path d="M5 12.5l4.5 4.5L19 7.5"/></g>
<g id="i-ext"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></g>
<g id="i-home"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></g>
<g id="i-laptop"><path d="M5 6h14v9H5zM2.5 18h19"/></g>
<g id="i-printer"><path d="M7 8V4h10v4M5 8h14v8h-2M7 16H5M7 13h10v7H7z"/></g>
<g id="i-monitor"><path d="M3 5h18v11H3zM9 20h6M12 16v4"/></g>
<g id="i-mouse"><rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v3"/></g>
<g id="i-toner"><path d="M6 9h12v11H6zM9 9V4h6v5M9 14h6"/></g>
<g id="i-ac"><path d="M3 6h18v7H3zM6 10h12M7 16v2M12 16v3M17 16v2"/></g>
<g id="i-pos"><path d="M5 4h14v9H5zM3 17h18v3H3zM8 13v4M16 13v4"/></g>
<g id="i-copier"><path d="M4 9h16v10H4zM7 9V5h10v4M8 14h8"/></g>
<g id="i-board"><path d="M3 4h18v12H3zM8 20l4-4 4 4"/></g>
<g id="i-tv"><path d="M3 6h18v11H3zM8 20h8"/></g>
<g id="i-box"><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/></g>
</defs></svg>`;

const deptItems = (cats) => cats.map(c => `<li class="${c.children.length ? 'has-sub' : ''}">
      <a href="${shopUrl({ cat: c.slug })}">${icon(CAT_ICONS[c.slug] || 'box')}${esc(c.name)}<small>${c.count}</small></a>
      ${c.children.length ? `<ul class="dept__sub"><li class="dept__subhead">${esc(c.name)}</li>${c.children.map(k => `<li><a href="${shopUrl({ cat: k.slug })}">${esc(k.name)}<small>${k.count}</small></a></li>`).join('')}</ul>` : ''}
    </li>`).join('');
const catOptions = (cats) => cats.map(c => `<option value="${c.slug}">${esc(c.name)}</option>`).join('');
const footerCats = (cats) => cats.slice(0, 5).map(c => `<li><a href="${shopUrl({ cat: c.slug })}">${esc(c.name)}</a></li>`).join('');

// `cats` is null on the first draw (catalogue still loading): the category menu, the search select
// and the footer's Shop list show placeholders, and mountLayout() fills them when the data is in.
function header(cats, active) {
  const nav = [['home', 'index.html', 'Home'], ['shop', 'shop.html', 'Shop'], ['best', shopUrl({ cat: 'best-seller' }), 'Best Sellers'], ['sale', shopUrl({ cat: 'black-friday-sale-2026' }), 'Black Friday'], ['contact', '#footer', 'Contact Us']];
  return `<a class="skip" href="#main">Skip to content</a>
<div class="topbar"><div class="wrap topbar__in">
  <div class="topbar__links">
    <a href="#footer">${icon('pin')}Find a Store</a><a href="#footer">${icon('truck')}Order Tracking</a><a href="shop.html">${icon('bag')}Shop</a>
  </div>
  <div class="topbar__links"><span class="topbar__note">Island-wide delivery across Sri Lanka</span>
    <a href="#">LKR ${icon('chev', 'i--xs')}</a><a href="#">English ${icon('chev', 'i--xs')}</a></div>
</div></div>
<header class="header"><div class="wrap header__in">
  <a class="logo" href="index.html" aria-label="mCentre home"><img src="../../shared/logo.png" alt="mCentre by Metropolitan" width="194" height="44"></a>
  <nav class="nav" aria-label="Main">${nav.map(([k, h, l]) => `<a href="${h}" class="${k === active ? 'is-active' : ''}" ${k === active ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
  <a class="hinfo" href="${shopUrl({ sale: 1, sort: 'discount' })}"><span class="hinfo__ico hinfo__ico--red">${icon('bolt')}</span><span><small>Today only</small><b>Amazing Deals</b></span></a>
  <a class="hinfo" href="#footer"><span class="hinfo__ico">${icon('chat')}</span><span><small>Need help?</small><b class="red">Chat on WhatsApp</b></span></a>
  <div class="hacts">
    <a href="#" aria-label="Wishlist">${icon('heart')}</a>
    <a href="compare.html" aria-label="Compare products" class="hide-sm ${active === 'compare' ? 'is-active' : ''}" ${active === 'compare' ? 'aria-current="page"' : ''}>${icon('compare')}<em data-compare-count>${compare.list().length}</em></a>
    <button type="button" class="hacts__cart" data-open-cart aria-label="Open cart">${icon('cart')}<em data-cart-count>${cart.count()}</em><b data-cart-total><i class="sk sk--inline" style="width:64px"></i></b></button>
  </div>
</div></header>
<div class="bluebar"><div class="wrap bluebar__in">
  <div class="dept" id="dept">
    <button class="dept__btn" type="button" aria-expanded="false" aria-controls="deptMenu">${icon('menu')}Browse Categories${icon('chev', 'i--xs')}</button>
    <ul class="dept__menu" id="deptMenu">${cats ? deptItems(cats) : CAT_ORDER.map(() => '<li class="dept__sk" aria-hidden="true"><i class="sk sk--dot"></i><i class="sk"></i></li>').join('')}</ul>
  </div>
  <form class="search" id="search" role="search" autocomplete="off" action="shop.html">
    <select name="cat" id="searchCat" aria-label="Category"><option value="">All Categories</option>${cats ? catOptions(cats) : ''}</select>
    <input name="q" id="searchQ" type="search" placeholder="Search for products..." aria-label="Search products">
    <button type="submit" aria-label="Search">${icon('search')}</button>
    <div class="search__drop" id="searchDrop" hidden></div>
  </form>
  <div class="bluebar__links"><a href="#" data-recent>Recently Viewed ${icon('chev', 'i--xs')}</a><a href="#footer">Order Status ${icon('chev', 'i--xs')}</a></div>
</div></div>`;
}

function footer(cats) {
  return `<footer class="footer" id="footer">
  <div class="wrap footer__in">
    <div><img src="../../shared/logo.png" alt="mCentre" width="150" height="34"><p>IT products, printers, displays and office equipment, delivered island-wide.</p></div>
    <div><h3>Shop</h3><ul id="ftrShop">${cats ? footerCats(cats) : [62, 48, 70, 80, 56].map(w => `<li><i class="sk" style="width:${w}%"></i></li>`).join('')}</ul></div>
    <div><h3>Customer Care</h3><ul><li><a href="#">Order Tracking</a></li><li><a href="#">Delivery Information</a></li><li><a href="#">Warranty &amp; Returns</a></li><li><a href="#">Contact Us</a></li></ul></div>
    <div><h3>Company</h3><ul><li><a href="#">About mCentre</a></li><li><a href="#">Find a Store</a></li><li><a href="#">Terms &amp; Conditions</a></li><li><a href="#">Privacy Policy</a></li></ul></div>
  </div>
  <div class="footer__bar"><div class="wrap">© 2026 mCentre by Metropolitan. Design concept A, prices from a catalogue snapshot.</div></div>
</footer>
<div class="scrim" id="scrim" hidden></div>
<aside class="drawer" id="cartDrawer" aria-label="Shopping cart" aria-hidden="true" tabindex="-1">
  <div class="drawer__head"><h2>Your Cart <span data-cart-count>${cart.count()}</span></h2><button type="button" class="iconbtn" data-close aria-label="Close cart">${icon('close')}</button></div>
  <div class="drawer__body" id="cartLines"></div>
  <div class="drawer__foot" id="cartFoot"></div>
</aside>
<section class="cmptray" id="cmpTray" aria-label="Compare products" aria-hidden="true">
  <div class="cmptray__head"><b>Compare products</b><small id="cmpHint"></small></div>
  <ul class="cmptray__slots" id="cmpSlots"></ul>
  <div class="cmptray__acts"><button type="button" class="cmptray__clear" data-compare-clear>Clear</button><a class="btn btn--blue" href="compare.html" id="cmpGo">Compare</a></div>
</section>
<div class="modal" id="qv" role="dialog" aria-modal="true" aria-label="Quick view" hidden>
  <div class="modal__box" tabindex="-1"><button type="button" class="iconbtn modal__close" data-close aria-label="Close">${icon('close')}</button><div id="qvBody"></div></div>
</div>`;
}

let store = null; // the catalogue, once snapshot.json is in

// ---------- overlays (drawer + modal share the scrim and Escape handling) ----------
let openEl = null, returnFocus = null;
function openOverlay(el) {
  closeOverlay();
  returnFocus = document.activeElement;
  openEl = el;
  el.hidden = false;
  $('#scrim').hidden = false;
  requestAnimationFrame(() => { el.classList.add('is-open'); $('#scrim').classList.add('is-on'); el.setAttribute('aria-hidden', 'false'); });
  document.documentElement.classList.add('no-scroll');
  setTimeout(() => (el.querySelector('[data-close]') || el).focus(), 50);
}
function closeOverlay() {
  if (!openEl) return;
  const el = openEl; openEl = null;
  el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true');
  $('#scrim').classList.remove('is-on');
  document.documentElement.classList.remove('no-scroll');
  setTimeout(() => { if (el !== openEl) { if (el.id === 'qv') el.hidden = true; if (!openEl) $('#scrim').hidden = true; } }, 250);
  returnFocus?.focus?.();
}

// ---------- cart drawer ----------
const emptyCart = () => `<div class="empty">${icon('cart')}<h3>Your cart is empty</h3><p>Browse the catalogue and add something you like.</p><a class="btn btn--blue" href="shop.html">Start shopping</a></div>`;
function renderCart() {
  if (!store) { // catalogue still on its way: the count is known from localStorage, the lines are not
    const n = Object.keys(cart.items()).length;
    $$('[data-cart-count]').forEach(e => (e.textContent = cart.count()));
    $('#cartLines').innerHTML = n ? Array.from({ length: Math.min(n, 4) }, () => `<div class="line line--sk" aria-hidden="true"><span class="line__img sk"></span>
      <div class="line__info"><i class="sk" style="width:92%"></i><i class="sk" style="width:56%"></i><i class="sk sk--qty"></i></div></div>`).join('') : emptyCart();
    $('#cartFoot').innerHTML = '';
    return;
  }
  const lines = cart.lines(store.byId);
  const t = cart.totals(store.byId);
  $$('[data-cart-count]').forEach(e => (e.textContent = t.count));
  $$('[data-cart-total]').forEach(e => (e.textContent = rs(t.subtotal)));
  $('#cartLines').innerHTML = lines.length ? lines.map(({ product: p, qty }) => `<div class="line" data-line="${p.id}">
      <a class="line__img" href="${productUrl(p)}"><img src="${img(p.image)}" alt=""></a>
      <div class="line__info"><a class="line__title" href="${productUrl(p)}">${esc(p.title)}</a>
        <div class="line__price"><b>${rs(p.price)}</b>${p.price_before ? `<s>${rs(p.price_before)}</s>` : ''}</div>
        <div class="line__row">${stepper(qty, p.id)}<button type="button" class="line__rm" data-remove="${p.id}" aria-label="Remove ${esc(p.title)}">${icon('trash')}</button></div>
      </div></div>`).join('')
    : emptyCart();
  $('#cartFoot').innerHTML = lines.length ? `
    <dl class="sum"><div><dt>Subtotal</dt><dd>${rs(t.subtotal)}</dd></div>
      ${t.savings ? `<div class="sum__save"><dt>You save</dt><dd>${rs(t.savings)}</dd></div>` : ''}
      <div class="sum__note"><dt>Delivery</dt><dd>Calculated at checkout</dd></div></dl>
    <a class="btn btn--blue btn--block" href="checkout.html">Checkout ${icon('right', 'i--xs')}</a>
    <button type="button" class="btn btn--line btn--block" data-close>Continue shopping</button>` : '';
}

// ---------- quick view ----------
function quickView(p) {
  const pct = discountPct(p);
  $('#qvBody').innerHTML = `<div class="qv">
    <div class="qv__gallery"><div class="qv__main">${badge(p)}<img id="qvImg" src="${img(p.images[0] || p.image)}" alt="${esc(p.title)}"></div>
      ${p.images.length > 1 ? `<div class="thumbs">${p.images.slice(0, 6).map((u, i) => `<button type="button" class="${i ? '' : 'is-on'}" data-src="${img(u)}" aria-label="Image ${i + 1}"><img src="${img(p.thumbnails[i] || u)}" alt=""></button>`).join('')}</div>` : ''}</div>
    <div class="qv__info">
      <p class="eyebrow">${esc(p.type)}</p>
      <h2>${esc(p.title)}</h2>
      ${p.long_title && p.long_title !== p.title ? `<p class="qv__sub">${esc(p.long_title)}</p>` : ''}
      <div class="pprice"><b>${rs(p.price)}</b>${p.price_before ? `<s>${rs(p.price_before)}</s><span class="pprice__save">Save ${pct}%</span>` : ''}</div>
      ${stock(p)}
      <div class="buy">${stepper(1)}<button type="button" class="btn btn--blue" data-add-qty="${p.id}" ${canBuy(p) ? '' : 'disabled'}>${icon('cart')}${canBuy(p) ? 'Add to cart' : 'Out of stock'}</button>${compareButton(p)}</div>
      <a class="textlink" href="${productUrl(p)}">View full details ${icon('right', 'i--xs')}</a>
    </div></div>`;
  openOverlay($('#qv'));
}

// ---------- compare: toggles, header count, bottom tray ----------
function renderCompare(showTray) {
  const ids = compare.list();
  const ps = ids.map(id => store.byId.get(id)).filter(Boolean);
  $$('[data-compare-count]').forEach(e => (e.textContent = ps.length));
  $$('[data-compare]').forEach(el => {
    const on = ids.includes(+el.dataset.compare);
    el.classList.toggle('is-on', on);
    el.setAttribute('aria-pressed', on);
    const label = el.querySelector('[data-compare-label]');
    if (label) label.textContent = on ? 'In compare' : 'Compare';
    if (el.classList.contains('cmpbtn')) el.querySelector('use')?.setAttribute('href', on ? '#i-check' : '#i-compare');
  });
  const tray = $('#cmpTray');
  const visible = showTray && ps.length > 0;
  tray.classList.toggle('is-on', visible);
  tray.setAttribute('aria-hidden', !visible);
  tray.inert = !visible;
  document.documentElement.classList.toggle('has-cmptray', visible);
  if (!visible) return;
  $('#cmpHint').textContent = ps.length < 2 ? 'Add at least one more product' : `${ps.length} of ${COMPARE_MAX} selected`;
  $('#cmpGo').textContent = `Compare (${ps.length})`;
  $('#cmpSlots').innerHTML = ps.map(p => `<li class="cmptray__item">
      <a href="${productUrl(p)}" title="${esc(p.title)}"><img src="${img(p.image)}" alt=""><span>${esc(p.title)}</span></a>
      <button type="button" data-compare-remove="${p.id}" aria-label="Remove ${esc(p.title)} from compare">${icon('close')}</button></li>`).join('')
    + Array.from({ length: COMPARE_MAX - ps.length }, () => '<li class="cmptray__empty" aria-hidden="true">Add a product</li>').join('');
}

// ---------- search suggestions ----------
function wireSearch() {
  const drop = $('#searchDrop'), q = $('#searchQ'), sel = $('#searchCat');
  const params = new URLSearchParams(location.search);
  if (location.pathname.endsWith('shop.html')) { q.value = params.get('q') || ''; sel.value = store.tree.some(c => c.slug === params.get('cat')) ? params.get('cat') : ''; }
  function suggest() {
    const term = q.value.trim();
    if (term.length < 2) return (drop.hidden = true);
    const hits = search(sel.value ? inCategory(store.products, sel.value) : store.products, term);
    drop.innerHTML = hits.length
      ? hits.slice(0, 6).map(p => `<a href="${productUrl(p)}"><img src="${img(p.image)}" alt=""><span>${esc(p.title)}</span><b>${rs(p.price)}</b></a>`).join('')
        + `<a class="search__all" href="${shopUrl({ q: term, cat: sel.value })}">See all ${hits.length} results ${icon('right', 'i--xs')}</a>`
      : `<p>No products match "${esc(term)}"</p>`;
    drop.hidden = false;
  }
  q.addEventListener('input', suggest);
  sel.addEventListener('change', suggest);
  q.addEventListener('keydown', e => { if (e.key === 'Escape') drop.hidden = true; });
  $('#search').addEventListener('submit', e => {
    e.preventDefault();
    location.href = shopUrl({ q: q.value.trim(), cat: sel.value });
  });
  document.addEventListener('click', e => { if (!$('#search').contains(e.target)) drop.hidden = true; });
}

// Progressive: everything that needs no catalogue (top bar, header, blue bar, footer, drawer, quick
// view, cart and compare counts from localStorage) is drawn at once; the category menu, search
// select, footer list, cart lines and compare tray fill in when snapshot.json arrives.
// Pages call `const ready = mountLayout(page)`, draw their skeletons, then `const store = await ready`.
async function mountLayout(active) {
  const storeP = loadStore();

  document.body.insertAdjacentHTML('afterbegin', SPRITE + header(null, active));
  $('main').insertAdjacentHTML('afterend', footer(null));
  document.body.classList.add('is-ready');
  watchImages();

  // department menu
  const dept = $('#dept'), deptBtn = $('.dept__btn');
  const setDept = (open) => { dept.classList.toggle('is-open', open); deptBtn.setAttribute('aria-expanded', open); };
  deptBtn.addEventListener('click', () => setDept(!dept.classList.contains('is-open')));
  deptBtn.setAttribute('aria-label', 'Browse categories');
  document.addEventListener('click', e => { if (!dept.contains(e.target)) setDept(false); });

  renderCart();
  cart.subscribe(renderCart);
  const showTray = active !== 'compare';
  compare.subscribe(() => { if (store) renderCompare(showTray); else $$('[data-compare-count]').forEach(e => (e.textContent = compare.list().length)); });

  // one delegated click handler for cards, drawer, modal
  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-open-cart]')) return openOverlay($('#cartDrawer'));
    if (t.closest('[data-close]') || t.id === 'scrim' || t.id === 'qv') return closeOverlay();
    const sc = t.closest('[data-scroll]');
    if (sc) { const row = $(sc.dataset.scroll); return row.scrollBy({ left: +sc.dataset.dir * row.clientWidth * 0.6, behavior: 'smooth' }); }
    if (!store) return; // everything below acts on products, which arrive with the catalogue
    const cmp = t.closest('[data-compare]');
    if (cmp) {
      const p = store.byId.get(+cmp.dataset.compare);
      if (!compare.toggle(p.id)) toast(`${icon('compare')}<span><b>Compare is full (max ${COMPARE_MAX})</b>Remove one to add ${esc(p.title)}</span><a href="compare.html">View compare</a>`);
      return;
    }
    const cmpRm = t.closest('[data-compare-remove]');
    if (cmpRm) return compare.remove(+cmpRm.dataset.compareRemove);
    if (t.closest('[data-compare-clear]')) return compare.clear();
    const qv = t.closest('[data-qv]');
    if (qv) return quickView(store.byId.get(+qv.dataset.qv));
    const add = t.closest('[data-add]');
    if (add && !add.disabled) {
      const p = store.byId.get(+add.dataset.add);
      cart.add(p.id);
      const label = add.querySelector('span');
      add.classList.add('is-done'); if (label) label.textContent = 'Added';
      setTimeout(() => { add.classList.remove('is-done'); if (label) label.textContent = 'Add to cart'; }, 1400);
      toast(`${icon('check')}<span><b>Added to cart</b>${esc(p.title)}</span><button type="button" data-open-cart>View cart</button>`);
      return;
    }
    const addQty = t.closest('[data-add-qty]');
    if (addQty && !addQty.disabled) {
      const n = +addQty.closest('.buy, .pbuy')?.querySelector('.qty input')?.value || 1;
      cart.add(+addQty.dataset.addQty, n);
      openOverlay($('#cartDrawer'));
      return;
    }
    const step = t.closest('[data-step]');
    if (step) {
      const box = step.closest('.qty'), input = box.querySelector('input');
      const v = Math.max(1, Math.min(99, (+input.value || 1) + +step.dataset.step));
      input.value = v;
      if (box.dataset.qty) cart.set(+box.dataset.qty, v);
      return;
    }
    const rm = t.closest('[data-remove]');
    if (rm) return cart.remove(+rm.dataset.remove);
    const thumb = t.closest('.thumbs button');
    if (thumb) {
      const main = thumb.closest('.qv__gallery, .gallery')?.querySelector('#qvImg, #mainImg');
      if (main) main.src = thumb.dataset.src;
      thumb.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('is-on', b === thumb));
      return;
    }
  });
  document.addEventListener('change', e => {
    const box = e.target.closest('.qty');
    if (!box) return;
    const v = Math.max(1, Math.min(99, Math.round(+e.target.value) || 1));
    e.target.value = v;
    if (box.dataset.qty) cart.set(+box.dataset.qty, v);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOverlay(); });

  // ---- catalogue in: fill the category-dependent parts of the shell ----
  store = await storeP;
  const cats = CAT_ORDER.map(s => store.tree.find(c => c.slug === s)).filter(Boolean);
  store.navCats = cats;
  $('#deptMenu').innerHTML = deptItems(cats);
  $('#searchCat').insertAdjacentHTML('beforeend', catOptions(cats));
  $('#ftrShop').innerHTML = footerCats(cats);
  wireSearch();
  renderCart();
  renderCompare(showTray);
  return store;
}

// Photos fade in as each one arrives (CSS keeps them transparent until `.is-ready`), so a slow
// network shows the wells first and fills them one by one instead of popping everything in at the end.
function watchImages() {
  const done = (i) => i.classList.add(i.naturalWidth ? 'is-ready' : 'is-broken');
  document.addEventListener('load', e => { if (e.target.tagName === 'IMG') done(e.target); }, true);
  document.addEventListener('error', e => { if (e.target.tagName === 'IMG') done(e.target); }, true);
  $$('img').forEach(i => { if (i.complete) done(i); });
}
return { CAT_ICONS, CAT_ORDER, mountLayout };
});
