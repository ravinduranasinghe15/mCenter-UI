__mc.def('designs/l/layout.js', ["shared/store.js","shared/cart.js","designs/l/components.js","designs/l/wishlist.js"], async function (__import, __meta) { 'use strict';
// Design L page chrome: utility bar, header, black nav bar, footer, icon sprite,
// cart drawer, wish-list drawer and quick-view modal. Every page calls mountLayout() first.
const { loadStore, rs, discountPct, img, esc, inCategory, search } = __import('shared/store.js');
const { cart } = __import('shared/cart.js');
const { $, $$, icon, productUrl, shopUrl, badge, stepper, canBuy, toast, heartBtn } = __import('designs/l/components.js');
const { wish } = __import('designs/l/wishlist.js');

const CAT_ICONS = {
  laptops: 'laptop', printers: 'printer', 'monitors-displays': 'monitor', 'computer-accessories': 'mouse',
  'toner-cartridges': 'toner', 'air-conditioners': 'ac', 'pos-products': 'pos', photocopiers: 'copier',
  'interactive-displays': 'board', televisions: 'tv', other: 'box',
};
const CAT_ORDER = ['laptops', 'printers', 'monitors-displays', 'computer-accessories', 'toner-cartridges', 'air-conditioners', 'pos-products', 'photocopiers', 'interactive-displays', 'televisions', 'other'];

const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs>
<g id="i-search"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></g>
<g id="i-user"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/></g>
<g id="i-heart"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/></g>
<g id="i-cart"><path d="M3 4h2.6l2.2 11h10.6L20.5 7.5H6.6"/><circle cx="9.3" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></g>
<g id="i-compare"><path d="M4 8h13l-3-3M20 16H7l3 3"/></g>
<g id="i-phone"><path d="M5 4h4l1.5 4-2 1.3a10 10 0 0 0 5.2 5.2L15 12.5l4 1.5v4a2 2 0 0 1-2 2A13 13 0 0 1 3 6a2 2 0 0 1 2-2z"/></g>
<g id="i-menu"><path d="M4 7h16M4 12h16M4 17h16"/></g>
<g id="i-chev"><path d="M6 9l6 6 6-6"/></g>
<g id="i-left"><path d="M15 6l-6 6 6 6"/></g>
<g id="i-right"><path d="M9 6l6 6-6 6"/></g>
<g id="i-plus"><path d="M12 5v14M5 12h14"/></g>
<g id="i-minus"><path d="M5 12h14"/></g>
<g id="i-close"><path d="M6 6l12 12M18 6L6 18"/></g>
<g id="i-trash"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></g>
<g id="i-eye"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></g>
<g id="i-check"><path d="M5 12.5l4.5 4.5L19 7.5"/></g>
<g id="i-tag"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/></g>
<g id="i-store"><path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 2 3 2 4 0 1 2 3 2 4 0 1 2 3 2 4 0 1 2 4 2 4 0M10 20v-5h4v5"/></g>
<g id="i-filter"><path d="M4 5h16l-6 7v6l-4 2v-8z"/></g>
<g id="i-list"><path d="M4 5h4v4H4zM4 15h4v4H4zM11 7h9M11 17h9"/></g>
<g id="i-shield"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></g>
<g id="i-truck"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></g>
<g id="i-chat"><path d="M4 5h16v11H9l-5 4z"/></g>
<g id="i-ext"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></g>
<g id="i-pin"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></g>
<g id="i-bolt"><path d="M13 3L5 13h6l-1 8 8-10h-6z"/></g>
<g id="i-grid"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></g>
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

// Category list. Rendered as the home sidebar and, everywhere else, as the ALL CATEGORY dropdown.
function catMenu(cats, cls = '') {
  return `<ul class="catmenu ${cls}">${cats.map(c => `<li class="${c.children.length ? 'has-sub' : ''}">
    <a href="${shopUrl({ cat: c.slug })}">${icon(CAT_ICONS[c.slug] || 'box')}<span>${esc(c.name)}</span>${c.children.length ? icon('chev', 'i--xs') : `<small>${c.count}</small>`}</a>
    ${c.children.length ? `<ul class="catmenu__sub"><li class="catmenu__head"><a href="${shopUrl({ cat: c.slug })}">All ${esc(c.name)}</a></li>${c.children.map(k => `<li><a href="${shopUrl({ cat: k.slug })}">${esc(k.name)}<small>${k.count}</small></a></li>`).join('')}</ul>` : ''}
  </li>`).join('')}</ul>`;
}

function header(cats, active) {
  const nav = [['specials', shopUrl({ sale: 1, sort: 'discount' }), 'Specials'], ['best', shopUrl({ cat: 'best-seller' }), 'Best Sellers'], ['bf', shopUrl({ cat: 'black-friday-sale-2026' }), 'Black Friday'], ['shop', 'shop.html', 'All Products'], ['contact', '#footer', 'Contact']];
  return `<a class="skip" href="#main">Skip to content</a>
<div class="topbar"><div class="wrap topbar__in">
  <p>${icon('phone')}Island-wide delivery across Sri Lanka</p>
  <div class="topbar__links"><a href="#">LKR ${icon('chev', 'i--xs')}</a><a href="#">English ${icon('chev', 'i--xs')}</a><a href="#footer">Find a Store</a></div>
</div></div>
<header class="header"><div class="wrap header__in">
  <a class="logo" href="index.html" aria-label="mCentre home"><img src="../../shared/logo.png" alt="mCentre by Metropolitan" width="194" height="44"></a>
  <form class="search" id="search" role="search" autocomplete="off" action="shop.html">
    <select name="cat" id="searchCat" aria-label="Category"><option value="">All categories</option>${cats.map(c => `<option value="${c.slug}">${esc(c.name)}</option>`).join('')}</select>
    <input name="q" id="searchQ" type="search" placeholder="Search products" aria-label="Search products">
    <button type="submit" aria-label="Search">${icon('search')}</button>
    <div class="search__drop" id="searchDrop" hidden></div>
  </form>
  <div class="hacts">
    <a href="#" class="hact hide-sm">${icon('user')}<span>My Account</span></a>
    <button type="button" class="hact hact--wish" data-open-wish aria-label="Open wish list">${icon('heart')}<em data-wish-count>0</em><span>Wish List</span></button>
    <button type="button" class="hact hact--cart" data-open-cart aria-label="Open cart">${icon('cart')}<em data-cart-count>0</em><span>My Cart</span></button>
  </div>
</div></header>
<nav class="navbar" aria-label="Main"><div class="wrap navbar__in">
  <div class="catwrap" id="catwrap">
    <button class="catbtn" type="button" aria-expanded="false" aria-controls="catDrop">${icon('menu')}<span>All Category</span>${icon('chev', 'i--xs')}</button>
    <div class="catdrop" id="catDrop">${catMenu(cats)}</div>
  </div>
  <div class="navlinks">${nav.map(([k, h, l]) => `<a href="${h}" class="${k === active ? 'is-active' : ''}">${l}</a>`).join('')}</div>
  <a class="navoffer" href="${shopUrl({ sale: 1, sort: 'discount' })}">Biggest Discounts</a>
</div></nav>`;
}

function footer(cats) {
  return `<footer class="footer" id="footer">
  <div class="wrap footer__in">
    <div><img src="../../shared/logo.png" alt="mCentre" width="150" height="34"><p>IT products, printers, displays and office equipment, delivered island-wide.</p></div>
    <div><h3>Shop</h3><ul>${cats.slice(0, 5).map(c => `<li><a href="${shopUrl({ cat: c.slug })}">${esc(c.name)}</a></li>`).join('')}</ul></div>
    <div><h3>Customer Care</h3><ul><li><a href="#">Order Tracking</a></li><li><a href="#">Delivery Information</a></li><li><a href="#">Warranty &amp; Returns</a></li><li><a href="#">Contact Us</a></li></ul></div>
    <div><h3>Company</h3><ul><li><a href="#">About mCentre</a></li><li><a href="#">Find a Store</a></li><li><a href="#">Terms &amp; Conditions</a></li><li><a href="#">Privacy Policy</a></li></ul></div>
  </div>
  <div class="footer__bar"><div class="wrap">© 2026 mCentre by Metropolitan. Design concept L, prices from a catalogue snapshot.</div></div>
</footer>
<div class="scrim" id="scrim" hidden></div>
<aside class="drawer" id="cartDrawer" aria-label="Shopping cart" aria-hidden="true" tabindex="-1">
  <div class="drawer__head"><h2>Your Cart <span data-cart-count>0</span></h2><button type="button" class="iconbtn" data-close aria-label="Close cart">${icon('close')}</button></div>
  <div class="drawer__body" id="cartLines"></div>
  <div class="drawer__foot" id="cartFoot"></div>
</aside>
<aside class="drawer" id="wishDrawer" aria-label="Wish list" aria-hidden="true" tabindex="-1">
  <div class="drawer__head"><h2>Wish List <span data-wish-count>0</span></h2><button type="button" class="iconbtn" data-close aria-label="Close wish list">${icon('close')}</button></div>
  <div class="drawer__body" id="wishLines"></div>
  <div class="drawer__foot" id="wishFoot"></div>
</aside>
<div class="modal" id="qv" role="dialog" aria-modal="true" aria-label="Quick view" hidden>
  <div class="modal__box" tabindex="-1"><button type="button" class="iconbtn modal__close" data-close aria-label="Close">${icon('close')}</button><div id="qvBody"></div></div>
</div>`;
}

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

function renderCart(store) {
  const lines = cart.lines(store.byId);
  const t = cart.totals(store.byId);
  $$('[data-cart-count]').forEach(e => (e.textContent = t.count));
  $('#cartLines').innerHTML = lines.length ? lines.map(({ product: p, qty }) => `<div class="line" data-line="${p.id}">
      <a class="line__img" href="${productUrl(p)}"><img src="${img(p.image)}" alt=""></a>
      <div class="line__info"><a class="line__title" href="${productUrl(p)}">${esc(p.title)}</a>
        <div class="price"><b>${rs(p.price)}</b>${p.price_before ? `<s>${rs(p.price_before)}</s>` : ''}</div>
        <div class="line__row">${stepper(qty, p.id)}<button type="button" class="line__rm" data-remove="${p.id}" aria-label="Remove ${esc(p.title)}">${icon('trash')}</button></div>
        <button type="button" class="line__move" data-move-wish="${p.id}">${icon('heart')}Move to wish list</button>
      </div></div>`).join('')
    : `<div class="empty">${icon('cart')}<h3>Your cart is empty</h3><p>Browse the catalogue and add something you like.</p><a class="btn" href="shop.html">Start shopping</a></div>`;
  $('#cartFoot').innerHTML = lines.length ? `
    <dl class="sum"><div><dt>Subtotal</dt><dd>${rs(t.subtotal)}</dd></div>
      ${t.savings ? `<div class="sum__save"><dt>You save</dt><dd>${rs(t.savings)}</dd></div>` : ''}
      <div class="sum__note"><dt>Delivery</dt><dd>Calculated at checkout</dd></div></dl>
    <a class="btn btn--block" href="checkout.html">Checkout</a>
    <button type="button" class="btn btn--line btn--block" data-close>Continue shopping</button>` : '';
}

function renderWish(store) {
  const lines = wish.lines(store.byId);
  const live = lines.filter(l => canBuy(l.product));
  const total = live.reduce((a, l) => a + l.product.price, 0);
  const gone = lines.length - live.length;
  $$('[data-wish-count]').forEach(e => (e.textContent = lines.length));
  syncHearts();
  $('#wishLines').innerHTML = lines.length ? lines.map(({ product: p, saved }) => {
    const moved = saved.price != null && p.price != null && saved.price !== p.price;
    return `<div class="line" data-wline="${p.id}">
      <a class="line__img" href="${productUrl(p)}"><img src="${img(p.image)}" alt=""></a>
      <div class="line__info"><a class="line__title" href="${productUrl(p)}">${esc(p.title)}</a>
        <div class="price"><b>${rs(p.price)}</b>${p.price_before ? `<s>${rs(p.price_before)}</s>` : ''}</div>
        ${moved ? `<p class="line__was">Price when saved: ${rs(saved.price)}</p>` : ''}
        <p class="stock ${p.in_stock ? '' : 'stock--out'}">${p.in_stock ? 'In stock' : esc(p.stock_label || 'Out of stock')}</p>
        <div class="line__row"><button type="button" class="line__add" data-add="${p.id}" ${canBuy(p) ? '' : 'disabled'}>${icon('cart')}<span>${canBuy(p) ? 'Add to cart' : 'Out of stock'}</span></button>
          <button type="button" class="line__rm" data-wish-remove="${p.id}" aria-label="Remove ${esc(p.title)} from wish list">${icon('trash')}</button></div>
      </div></div>`;
  }).join('')
    : `<div class="empty">${icon('heart')}<h3>Your wish list is empty</h3><p>Use the heart on any product to save it here for later.</p><a class="btn" href="shop.html">Browse products</a></div>`;
  $('#wishFoot').innerHTML = lines.length ? `
    <dl class="sum"><div><dt>${lines.length} saved ${lines.length === 1 ? 'item' : 'items'}</dt><dd>${rs(total)}</dd></div>
      <div class="sum__note"><dt>Total of ${live.length} in stock${gone ? `, ${gone} unavailable` : ''}</dt><dd></dd></div></dl>
    <button type="button" class="btn btn--block" data-wish-addall ${live.length ? '' : 'disabled'}>Add all in-stock to cart</button>
    <button type="button" class="btn btn--line btn--block" data-wish-clear>Clear list</button>` : '';
}

// Every heart on the page (cards, quick view, product page) follows the stored list.
function syncHearts() {
  $$('[data-wish]').forEach(b => {
    const on = wish.has(b.dataset.wish);
    b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on);
    b.title = on ? 'Saved to wish list' : 'Save to wish list';
  });
}

function wishToast(p, on, title) {
  toast(`${icon(on ? 'heart' : 'close', on ? 'i--wish' : 'i--muted')}<span><b>${title || (on ? 'Saved to wish list' : 'Removed from wish list')}</b>${esc(p.title)}</span><button type="button" data-open-wish>View wish list</button>`);
}

function quickView(p) {
  const pct = discountPct(p);
  $('#qvBody').innerHTML = `<div class="qv">
    <div class="qv__gallery"><div class="qv__main">${badge(p)}<img id="qvImg" src="${img(p.images[0] || p.image)}" alt="${esc(p.title)}"></div>
      ${p.images.length > 1 ? `<div class="thumbs">${p.images.slice(0, 6).map((u, i) => `<button type="button" class="${i ? '' : 'is-on'}" data-src="${img(u)}" aria-label="Image ${i + 1}"><img src="${img(p.thumbnails[i] || u)}" alt=""></button>`).join('')}</div>` : ''}</div>
    <div class="qv__info">
      <p class="eyebrow">${esc(p.type)}</p>
      <h2>${esc(p.title)}</h2>
      ${p.long_title && p.long_title !== p.title ? `<p class="qv__sub">${esc(p.long_title)}</p>` : ''}
      <div class="price price--lg"><b>${rs(p.price)}</b>${p.price_before ? `<s>${rs(p.price_before)}</s><span class="save">Save ${pct}%</span>` : ''}</div>
      <p class="stock ${p.in_stock ? '' : 'stock--out'}">${p.in_stock ? 'In stock' : esc(p.stock_label || 'Out of stock')}</p>
      <div class="buy">${stepper(1)}<button type="button" class="btn" data-add-qty="${p.id}" ${canBuy(p) ? '' : 'disabled'}>${canBuy(p) ? 'Add to cart' : 'Out of stock'}</button>${heartBtn(p, 'heart--44')}</div>
      <a class="textlink" href="${productUrl(p)}">View full details ${icon('right', 'i--xs')}</a>
    </div></div>`;
  openOverlay($('#qv'));
}

function wireSearch(store) {
  const drop = $('#searchDrop'), q = $('#searchQ'), sel = $('#searchCat');
  const params = new URLSearchParams(location.search);
  if (location.pathname.endsWith('shop.html')) { q.value = params.get('q') || ''; sel.value = store.tree.some(c => c.slug === params.get('cat')) ? params.get('cat') : ''; }
  function suggest() {
    const term = q.value.trim();
    if (term.length < 2) return (drop.hidden = true);
    const hits = search(sel.value ? inCategory(store.products, sel.value) : store.products, term);
    drop.innerHTML = hits.length
      ? hits.slice(0, 6).map(p => `<a href="${productUrl(p)}"><img src="${img(p.image)}" alt=""><span>${esc(p.title)}</span><b>${rs(p.price)}</b></a>`).join('')
        + `<a class="search__all" href="${shopUrl({ q: term, cat: sel.value })}">See all ${hits.length} results</a>`
      : `<p>No products match "${esc(term)}"</p>`;
    drop.hidden = false;
  }
  q.addEventListener('input', suggest);
  sel.addEventListener('change', suggest);
  q.addEventListener('keydown', e => { if (e.key === 'Escape') drop.hidden = true; });
  $('#search').addEventListener('submit', e => { e.preventDefault(); location.href = shopUrl({ q: q.value.trim(), cat: sel.value }); });
  document.addEventListener('click', e => { if (!$('#search').contains(e.target)) drop.hidden = true; });
}

async function mountLayout(active) {
  const store = await loadStore();
  const cats = CAT_ORDER.map(s => store.tree.find(c => c.slug === s)).filter(Boolean);
  store.navCats = cats;

  document.body.classList.toggle('is-home', active === 'home');
  document.body.insertAdjacentHTML('afterbegin', SPRITE + header(cats, active));
  $('main').insertAdjacentHTML('afterend', footer(cats));

  const wrap = $('#catwrap'), btn = $('.catbtn');
  const setCat = (open) => { wrap.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', () => setCat(!wrap.classList.contains('is-open')));
  document.addEventListener('click', e => { if (!wrap.contains(e.target)) setCat(false); });

  wireSearch(store);
  renderCart(store);
  cart.subscribe(() => renderCart(store));
  renderWish(store);
  wish.subscribe(() => renderWish(store));
  // Cards rendered after mount (shop paging, home tabs, quick view) read wish.has() when built.

  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-open-cart]')) return openOverlay($('#cartDrawer'));
    if (t.closest('[data-open-wish]')) return openOverlay($('#wishDrawer'));
    const heart = t.closest('[data-wish]');
    if (heart) { const p = store.byId.get(+heart.dataset.wish); if (p) wishToast(p, wish.toggle(p)); return; }
    const wrm = t.closest('[data-wish-remove]');
    if (wrm) return wish.remove(+wrm.dataset.wishRemove);
    if (t.closest('[data-wish-clear]')) return wish.clear();
    const all = t.closest('[data-wish-addall]');
    if (all && !all.disabled) {
      const live = wish.lines(store.byId).filter(l => canBuy(l.product));
      live.forEach(l => cart.add(l.product.id));
      live.forEach(l => wish.remove(l.product.id));
      openOverlay($('#cartDrawer'));
      toast(`${icon('check')}<span><b>${live.length} ${live.length === 1 ? 'item' : 'items'} moved to cart</b>Unavailable items stay on your wish list</span><button type="button" data-open-cart>View cart</button>`);
      return;
    }
    const mv = t.closest('[data-move-wish]');
    if (mv) {
      const p = store.byId.get(+mv.dataset.moveWish);
      wish.add(p); cart.remove(p.id);
      return wishToast(p, true, 'Moved to wish list');
    }
    if (t.closest('[data-close]') || t.id === 'scrim' || t.id === 'qv') return closeOverlay();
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
      const n = +addQty.closest('.buy')?.querySelector('.qty input')?.value || 1;
      cart.add(+addQty.dataset.addQty, n);
      return openOverlay($('#cartDrawer'));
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
      const main = thumb.closest('.qv__gallery')?.querySelector('#qvImg');
      if (main) main.src = thumb.dataset.src;
      thumb.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('is-on', b === thumb));
      return;
    }
    const sc = t.closest('[data-scroll]');
    if (sc) { const row = $(sc.dataset.scroll); row.scrollBy({ left: +sc.dataset.dir * row.clientWidth * 0.7, behavior: 'smooth' }); }
  });
  document.addEventListener('change', e => {
    const box = e.target.closest('.qty');
    if (!box) return;
    const v = Math.max(1, Math.min(99, Math.round(+e.target.value) || 1));
    e.target.value = v;
    if (box.dataset.qty) cart.set(+box.dataset.qty, v);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOverlay(); });

  document.body.classList.add('is-ready');
  return store;
}
return { CAT_ICONS, CAT_ORDER, catMenu, mountLayout };
});
