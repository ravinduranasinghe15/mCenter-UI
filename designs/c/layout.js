__mc.def('designs/c/layout.js', ["shared/store.js","shared/cart.js","designs/c/features.js","designs/c/components.js","designs/c/finder.js","designs/c/cartx.js"], async function (__import, __meta) { 'use strict';
// Design C page chrome: the white "sheet", two-row header, footer panel, icon
// sprite, cart drawer and quick-view modal. Every page calls mountLayout() first.
const { loadStore, rs, discountPct, img, esc, search } = __import('shared/store.js');
const { cart } = __import('shared/cart.js');
const { $, $$, icon, productUrl, shopUrl, tag, price, stepper, canBuy, toast } = __import('designs/c/components.js');
const { assist, wish, compare, branch, user, cookie, MAX_COMPARE } = __import('designs/c/features.js');
const { initFinder } = __import('designs/c/finder.js');
const { promo, later, dist, estimate, addOns, DISTRICTS } = __import('designs/c/cartx.js');

const CAT_ORDER = ['laptops', 'printers', 'monitors-displays', 'computer-accessories', 'toner-cartridges', 'air-conditioners', 'pos-products', 'photocopiers', 'interactive-displays', 'televisions', 'other'];
// Short labels for the header category row (full names are used everywhere else).
const NAV_LABELS = { laptops: 'Laptops', printers: 'Printers', 'monitors-displays': 'Monitors', 'computer-accessories': 'Accessories', 'toner-cartridges': 'Toner & Ink', 'air-conditioners': 'Air Conditioners', 'pos-products': 'POS' };

const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs>
<g id="b-search"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></g>
<g id="b-percent"><path d="M6 18L18 6"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></g>
<g id="b-basket"><path d="M3.5 9.5h17l-1.6 9a2 2 0 0 1-2 1.5H7.1a2 2 0 0 1-2-1.5zM8 9.5l3-5.5M16 9.5L13 4M9.5 13.5v3M14.5 13.5v3"/></g>
<g id="b-cart"><path d="M3 4.5h2.4l2.1 10.5h10.2l1.8-7.5H7"/><circle cx="9.2" cy="19" r="1.4"/><circle cx="16.8" cy="19" r="1.4"/></g>
<g id="b-eye"><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></g>
<g id="b-arrow"><path d="M5 12h14M13 6l6 6-6 6"/></g>
<g id="b-go"><circle cx="12" cy="12" r="9"/><path d="M10.5 8.5L14 12l-3.5 3.5"/></g>
<g id="b-left"><path d="M14.5 6l-6 6 6 6"/></g>
<g id="b-right"><path d="M9.5 6l6 6-6 6"/></g>
<g id="b-chev"><path d="M6 9.5l6 6 6-6"/></g>
<g id="b-close"><path d="M6 6l12 12M18 6L6 18"/></g>
<g id="b-plus"><path d="M12 5v14M5 12h14"/></g>
<g id="b-minus"><path d="M5 12h14"/></g>
<g id="b-trash"><path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l.9 12.5h9.2L17.5 7"/></g>
<g id="b-check"><path d="M5 12.5l4.5 4.5L19 7.5"/></g>
<g id="b-menu"><path d="M4 7h16M4 12h16M4 17h16"/></g>
<g id="b-filter"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></g>
<g id="b-truck"><path d="M3 6.5h11v10H3zM14 10h4l3 3v3.5h-7z"/><circle cx="7.5" cy="18" r="1.7"/><circle cx="17.5" cy="18" r="1.7"/></g>
<g id="b-shield"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></g>
<g id="b-chat"><path d="M4 5.5h16v11H9.5L5 20.5v-4H4z"/></g>
<g id="b-pin"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></g>
<g id="b-ext"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></g>
<g id="b-compass"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></g>
<g id="b-compare"><path d="M7 4v16M3.5 7.5L7 4l3.5 3.5M17 20V4M13.5 16.5L17 20l3.5-3.5"/></g>
<g id="b-user"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/></g>
<g id="b-phone"><path d="M5 4.5h3.6l1.6 4-2.1 1.4a11 11 0 0 0 5 5l1.4-2.1 4 1.6V18a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 3 6.7 2 2 0 0 1 5 4.5z"/></g>
<g id="b-grid"><path d="M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z"/></g>
<g id="b-list"><path d="M4 6.5h16M4 12h16M4 17.5h16"/></g>
<g id="b-star"><path d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/></g>
<g id="b-share"><circle cx="6" cy="12" r="2.5"/><circle cx="17.5" cy="6" r="2.5"/><circle cx="17.5" cy="18" r="2.5"/><path d="M8.2 10.8l7.1-3.6M8.2 13.2l7.1 3.6"/></g>
<g id="b-heart"><path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.4-7 10-7 10z"/></g>
</defs></svg>`;

// Category links: the short labels are known up front, so the row is drawn before the catalogue
// arrives (navRow) and redrawn from the real tree afterwards (that only drops a missing category).
const navRow = (slugs) => slugs.filter(s => NAV_LABELS[s]).map(s => `<a href="${shopUrl({ cat: s })}">${NAV_LABELS[s]}</a>`).join('');
const catMenuHtml = (cats) => cats.map(c => `<div>
      <a class="catmenu__top" href="${shopUrl({ cat: c.slug })}">${esc(c.name)}<small>${c.count}</small></a>
      ${c.children.slice(0, 6).map(k => `<a href="${shopUrl({ cat: k.slug })}">${esc(k.name)}</a>`).join('')}
    </div>`).join('');
const skMenu = () => [5, 4, 6, 3, 5, 4].map(n => `<div aria-hidden="true"><span class="skt catmenu__top" style="width:70%">&nbsp;</span>${'<span class="skt catmenu__sk">&nbsp;</span>'.repeat(n)}</div>`).join('');

function header(active) {
  const links = [['shop', 'shop.html', 'Shop'], ['offers', 'offers.html', 'Offers'], ['brands', 'brands.html', 'Brands'], ['branches', 'branches.html', 'Branches'], ['help', 'help.html', 'Help centre']];
  return `<a class="skip" href="#main">Skip to content</a>
<header class="hd">
  <div class="ubar" aria-label="Quick links">
    <div class="ubar__l">
      <a href="tel:0114700210">${icon('phone')}011 470 0210</a>
      <a href="https://wa.me/94762515921" target="_blank" rel="noopener">${icon('chat')}WhatsApp</a>
      <a href="account.html#track">Track order</a>
    </div>
    <div class="ubar__r">
      <button type="button" class="ubar__branch" data-open-branch aria-haspopup="dialog">${icon('pin')}<span id="branchLabel">Choose your branch</span>${icon('chev')}</button>
    </div>
  </div>
  <div class="hd__top">
    <a class="hd__logo" href="index.html" aria-label="mCentre home"><img src="../../shared/logo.png" alt="mCentre by Metropolitan" width="150" height="34"></a>
    <form class="search" id="search" role="search" autocomplete="off" action="shop.html">
      <input name="q" id="searchQ" type="search" placeholder="Search products in mCentre" aria-label="Search products">
      <button type="submit" aria-label="Search">${icon('search')}</button>
      <div class="search__drop" id="searchDrop" hidden></div>
    </form>
    <a class="hd__icon hd__deals" href="${shopUrl({ sale: 1, sort: 'discount' })}" aria-label="Deals">${icon('percent')}</a>
    <button type="button" class="hd__icon hd__finder" data-finder="${active === 'shop' ? 'shop' : ''}" aria-label="Help me choose">${icon('compass')}</button>
    <nav class="hd__links" aria-label="Main">${links.map(([k, h, l]) => `<a href="${h}" ${k === active ? 'aria-current="page"' : ''}>${l}</a>`).join('')}<button type="button" class="hd__help" data-finder="${active === 'shop' ? 'shop' : ''}">${icon('compass')}Help me choose</button></nav>
    <a class="hd__icon hd__cmp" href="compare.html" aria-label="Compare products">${icon('compare')}<em data-cmp-count class="is-empty">0</em></a>
    <button type="button" class="hd__icon hd__wish" data-open-wish aria-label="Open wish list">${icon('heart')}<em data-wish-count class="is-empty">0</em></button>
    <button type="button" class="hd__icon hd__cart" data-open-cart aria-label="Open cart">${icon('basket')}<em data-cart-count>0</em></button>
    <a class="btn btn--blue hd__login" id="hdAccount" href="account.html">Sign in</a>
    <a class="hd__icon hd__user" id="hdUser" href="account.html" aria-label="Account">${icon('user')}</a>
  </div>
  <div class="hd__row">
    <div class="hd__chips">
      <button type="button" class="chip" id="catBtn" aria-expanded="false" aria-controls="catMenu">All Categories</button>
      <a class="chip chip--on" href="${shopUrl({ sale: 1, sort: 'discount' })}">All Discounts</a>
    </div>
    <nav class="hd__cats" id="hdCats" aria-label="Categories">${navRow(CAT_ORDER)}</nav>
  </div>
  <ul class="promise" aria-label="Why shop with mCentre">
    <li>${icon('truck')}<span><b>Island-wide delivery</b>2 to 6 working days</span></li>
    <li>${icon('pin')}<span><b>Free branch pickup</b>10 branches, ready in 1 to 2 days</span></li>
    <li>${icon('shield')}<span><b>Genuine warranty</b>Manufacturer warranty on every product</span></li>
    <li>${icon('chat')}<span><b>Talk to a person</b>Call or WhatsApp our sales team</span></li>
  </ul>
  <div class="catmenu" id="catMenu" hidden>${skMenu()}</div>
</header>`;
}

function footer() {
  return `<footer class="ft" id="footer">
  <div class="ft__in">
    <div class="ft__brand"><span class="ft__logo"><img src="../../shared/logo.png" alt="mCentre by Metropolitan" width="150" height="34"></span>
      <p>IT products, printers, displays and office equipment, delivered island-wide.</p>
      <p class="ft__contact"><a href="tel:0114700210">011 470 0210</a> · <a href="tel:0114700200">011 470 0200</a><br><a href="mailto:websales1@metropolitan.lk">websales1@metropolitan.lk</a></p>
      <a class="btn btn--white btn--sm ft__wa" href="https://wa.me/94762515921" target="_blank" rel="noopener">${icon('chat')}WhatsApp us</a>
      <form class="ft__news" id="news" novalidate><label for="newsEmail">Offers by email</label>
        <div><input id="newsEmail" type="email" placeholder="Your email" autocomplete="email" aria-describedby="newsNote"><button type="submit" class="btn btn--blue btn--sm">Subscribe</button></div>
        <small id="newsNote">I can unsubscribe at any time. Demo only: nothing is sent.</small></form></div>
    <div><h3>Shop</h3><ul id="ftShop">${[62, 48, 80, 70, 56].map(w => `<li><span class="skt" style="width:${w}%">&nbsp;</span></li>`).join('')}</ul></div>
    <div><h3>Customer care</h3><ul><li><a href="account.html#track">Track your order</a></li><li><a href="branches.html">Find a branch</a></li><li><a href="toner.html">Find ink or toner</a></li><li><a href="compare.html">Compare products</a></li><li><a href="account.html">My account</a></li><li><a href="help.html#delivery">Delivery policy</a></li><li><a href="help.html#returns">Returns</a></li><li><a href="help.html#warranty">Warranty</a></li><li><a href="help.html#faq">FAQ</a></li></ul></div>
    <div><h3>Company</h3><ul><li><a href="brands.html">All brands</a></li><li><a href="offers.html">Offers</a></li><li><a href="help.html#contact">Contact us</a></li><li><a href="help.html#quote">Request a quote</a></li><li><a href="#">Terms and conditions</a></li><li><a href="#">Privacy policy</a></li><li><button type="button" class="ft__link" data-cookie-settings>Cookie settings</button></li></ul></div>
  </div>
  <p class="ft__bar">© 2026 mCentre by Metropolitan. Design concept C, prices from a catalogue snapshot.</p>
</footer>`;
}

const OVERLAYS = `<a class="wafab" href="https://wa.me/94762515921" target="_blank" rel="noopener" aria-label="Chat with mCentre on WhatsApp">${icon('chat')}</a>
<div class="ctray" id="ctray" hidden></div>
<div class="cookie" id="cookie" role="dialog" aria-label="Cookies" hidden></div>
<div class="scrim" id="scrim" hidden></div>
<aside class="drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-label="Shopping cart" aria-hidden="true" tabindex="-1" hidden>
  <div class="drawer__head"><h2>Your cart <span data-cart-count>0</span></h2><button type="button" class="rbtn" data-close aria-label="Close cart">${icon('close')}</button></div>
  <div class="drawer__body" id="cartLines"></div>
  <div class="drawer__foot" id="cartFoot"></div>
</aside>
<aside class="drawer" id="wishDrawer" role="dialog" aria-modal="true" aria-label="Wish list" aria-hidden="true" tabindex="-1" hidden>
  <div class="drawer__head"><h2>Wish list <span data-wish-count>0</span></h2><button type="button" class="rbtn" data-close aria-label="Close wish list">${icon('close')}</button></div>
  <div class="drawer__body" id="wishLines"></div>
  <div class="drawer__foot" id="wishFoot"></div>
</aside>
<aside class="drawer" id="branchDrawer" role="dialog" aria-modal="true" aria-label="Choose your branch" aria-hidden="true" tabindex="-1" hidden>
  <div class="drawer__head"><h2>Your branch</h2><button type="button" class="rbtn" data-close aria-label="Close branch list">${icon('close')}</button></div>
  <div class="drawer__body" id="branchLines"></div>
  <div class="drawer__foot"><p class="fnote">Pickup is free at every branch. Stock by branch is a placeholder in this prototype.</p></div>
</aside>
<div class="modal" id="qv" role="dialog" aria-modal="true" aria-label="Quick view" hidden>
  <div class="modal__box" tabindex="-1"><button type="button" class="rbtn modal__close" data-close aria-label="Close">${icon('close')}</button><div id="qvBody"></div></div>
</div>`;

// ---------- overlays (drawer and modal share the scrim and Escape) ----------
let openEl = null, returnFocus = null;
function openOverlay(el) {
  closeOverlay();
  returnFocus = document.activeElement;
  openEl = el;
  el.hidden = false;
  $('#scrim').hidden = false;
  requestAnimationFrame(() => { el.classList.add('is-open'); $('#scrim').classList.add('is-on'); el.setAttribute('aria-hidden', 'false'); });
  document.documentElement.classList.add('no-scroll');
  setTimeout(() => (el.querySelector('[data-close]') || el).focus(), 60);
}
function closeOverlay() {
  if (!openEl) return;
  const el = openEl; openEl = null;
  el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true');
  $('#scrim').classList.remove('is-on');
  document.documentElement.classList.remove('no-scroll');
  setTimeout(() => { if (el !== openEl) el.hidden = true; if (!openEl) $('#scrim').hidden = true; }, 260);
  returnFocus?.focus?.();
}

// ---------- cart drawer ----------
function renderCart() {
  if (!store) { // catalogue still on its way: the count is in localStorage, the lines are not
    const n = cart.count();
    $$('[data-cart-count]').forEach(e => { e.textContent = n; e.classList.toggle('is-empty', !n); });
    $('#cartLines').innerHTML = n ? `<div aria-hidden="true">${'<div class="line line--sk"><span class="line__img"></span><div class="line__info"><span class="skt line__title" style="width:92%">&nbsp;</span><span class="skt price" style="width:38%">&nbsp;</span><span class="sk line__sk"></span></div></div>'.repeat(Math.min(n, 3))}</div>` : '';
    $('#cartFoot').innerHTML = '';
    return;
  }
  const lines = cart.lines(store.byId);
  const t = cart.totals(store.byId);
  $$('[data-cart-count]').forEach(e => { e.textContent = t.count; e.classList.toggle('is-empty', !t.count); });
  $('#cartLines').innerHTML = lines.length ? lines.map(({ product: p, qty }) => `<div class="line">
      <a class="line__img" href="${productUrl(p)}" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""></a>
      <div class="line__info"><a class="line__title" href="${productUrl(p)}">${esc(p.title)}</a>
        ${price(p)}
        <div class="line__row">${stepper(qty, p.id)}<button type="button" class="line__rm" data-remove="${p.id}" aria-label="Remove ${esc(p.title)}">${icon('trash')}</button></div>
        <button type="button" class="line__later" data-later="${p.id}">Save for later</button>
      </div></div>`).join('') + addOnsBlock(lines) + cartTools(t) + laterBlock()
    : `<div class="empty"><span>${icon('basket')}</span><h3>Your cart is empty</h3><p>Browse the catalogue and add something you like.</p><a class="btn btn--blue" href="shop.html">Start shopping</a></div>`;
  $('#cartFoot').innerHTML = lines.length ? cartFoot(t) : '';
  if (!lines.length && later.ids().length) $('#cartLines').insertAdjacentHTML('beforeend', laterBlock());
}

const PICKUP_MIN = 0; // pickup is free at every branch
// The cart drawer keeps only totals and Checkout pinned at the bottom; the delivery estimate and promo
// box scroll with the items, so several items stay visible.
const cartFoot = (t) => { const f = cartFull(t); return f.slice(f.indexOf('<dl class="sum">')); };
const cartTools = (t) => { const f = cartFull(t); return `<div class="carttools">${f.slice(0, f.indexOf('<dl class="sum">'))}</div>`; };
function cartFull(t) {
  const d = dist.get(), est = estimate(d), off = promo.discount(t.subtotal), p = promo.get();
  const ship = est ? `from ${rs(est.from)}` : 'Choose a district';
  return `
    <details class="est" ${d ? 'open' : ''}><summary>${icon('truck')}Delivery or pickup estimate</summary>
      <div class="est__b"><label>District<select id="estDist" aria-label="District for delivery estimate"><option value="">Select a district</option>${DISTRICTS.map(x => `<option ${x === d ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
      <p class="est__r">${est ? `Delivery to ${esc(d)}: from <b>${rs(est.from)}</b> (first kg), then ${rs(est.extra)} per extra kg. Final charge at checkout.` : 'Pick your district to see the delivery charge.'}</p>
      <p class="est__r est__free">${icon('pin')}<span><b>Free pickup</b> at any of our 10 branches, usually ready in 1 to 2 working days.</span></p></div></details>
    <details class="est promoD" ${p ? 'open' : ''}><summary>${icon('percent')}${p ? `Promo ${esc(p)} applied` : 'Have a promo code?'}</summary>
      <form class="promo" id="promoForm" novalidate>${p ? `<p class="promo__on">${icon('check')}<span>${esc(promo.label())}</span><button type="button" data-promo-clear>Remove</button></p>`
      : `<div class="promo__row"><input id="promoIn" autocomplete="off" placeholder="Enter code" aria-label="Promo code" aria-describedby="promoMsg"><button class="btn btn--white btn--sm" type="submit">Apply</button></div><small id="promoMsg" class="err" role="alert"></small>`}</form></details>
    <dl class="sum"><div><dt>Subtotal</dt><dd>${rs(t.subtotal)}</dd></div>
      ${t.savings ? `<div><dt>You save</dt><dd class="sum__save">${rs(t.savings)}</dd></div>` : ''}
      ${off ? `<div><dt>Promo ${esc(p)}</dt><dd class="sum__save">&minus;${rs(off)}</dd></div>` : ''}
      <div><dt>Delivery</dt><dd>${ship}</dd></div>
      <div class="sum__total"><dt>Total</dt><dd>${rs(t.subtotal - off)}</dd></div></dl>
    <p class="fnote">VAT and the final delivery charge are shown at checkout.</p>
    <a class="btn btn--blue btn--block btn--lg" href="checkout.html">Checkout ${icon('arrow')}</a>
    <p class="guest">Have an account? <a href="account.html">Sign in</a> or continue as a guest at checkout.</p>
    <button type="button" class="btn btn--ghost btn--block" data-close>Continue shopping</button>`;
}

function addOnsBlock(lines) {
  const inCart = lines.map(l => l.product), ids = new Set(inCart.map(p => p.id));
  const list = addOns(inCart, store.products, ids);
  if (!list.length) return '';
  return `<section class="adds"><h3>You may also need</h3>${list.map(p => `<div class="add"><a class="line__img" href="${productUrl(p)}" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""></a>
    <div><a class="line__title" href="${productUrl(p)}">${esc(p.title)}</a><b>${rs(p.price)}</b></div><button type="button" class="btn btn--white btn--sm" data-add="${p.id}">Add</button></div>`).join('')}</section>`;
}

function laterBlock() {
  const ids = later.ids().map(id => store.byId.get(id)).filter(Boolean);
  if (!ids.length) return '';
  return `<section class="adds adds--later"><h3>Saved for later (${ids.length})</h3>${ids.map(p => `<div class="add"><a class="line__img" href="${productUrl(p)}" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""></a>
    <div><a class="line__title" href="${productUrl(p)}">${esc(p.title)}</a><b>${rs(p.price)}</b></div>
    <div class="add__b"><button type="button" class="btn btn--white btn--sm" data-later-back="${p.id}">Move to cart</button><button type="button" class="line__rm" data-later-rm="${p.id}" aria-label="Remove ${esc(p.title)} from saved items">${icon('trash')}</button></div></div>`).join('')}</section>`;
}

// ---------- wish list, compare tray, branch, account, cookies ----------
const countBadge = (sel, n) => $$(sel).forEach(e => { e.textContent = n; e.classList.toggle('is-empty', !n); });

function renderWish() {
  const ids = wish.ids();
  countBadge('[data-wish-count]', ids.length);
  if (!store) return;
  const ps = ids.map(id => store.byId.get(id)).filter(Boolean);
  $('#wishLines').innerHTML = ps.length ? ps.map(p => `<div class="line">
      <a class="line__img" href="${productUrl(p)}" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""></a>
      <div class="line__info"><a class="line__title" href="${productUrl(p)}">${esc(p.title)}</a>
        ${price(p)}
        <div class="line__row"><button type="button" class="btn btn--blue btn--sm" data-add="${p.id}" ${canBuy(p) ? '' : 'disabled'}>${canBuy(p) ? 'Add to cart' : 'Out of stock'}</button>
        <button type="button" class="line__rm" data-wish-remove="${p.id}" aria-label="Remove ${esc(p.title)} from wish list">${icon('trash')}</button></div>
      </div></div>`).join('')
    : `<div class="empty"><span>${icon('heart')}</span><h3>Your wish list is empty</h3><p>Tap the heart on a product to save it for later.</p><a class="btn btn--blue" href="shop.html">Browse products</a></div>`;
  $('#wishFoot').innerHTML = ps.length ? `<p class="fnote">Saved in this browser only (demo).</p>` : '';
}

function renderTray() {
  const ids = compare.ids();
  countBadge('[data-cmp-count]', ids.length);
  const tray = $('#ctray');
  if (!ids.length || !store || location.pathname.endsWith('compare.html')) { tray.hidden = true; return; }
  const ps = ids.map(id => store.byId.get(id)).filter(Boolean);
  tray.hidden = false;
  tray.innerHTML = `<div class="ctray__in"><b>Compare <span>${ps.length} of ${MAX_COMPARE}</span></b>
    <ul>${ps.map(p => `<li><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""><span>${esc(p.title)}</span><button type="button" data-compare="${p.id}" aria-label="Remove ${esc(p.title)} from compare">${icon('close')}</button></li>`).join('')}</ul>
    <button type="button" class="btn btn--ghost btn--sm" data-compare-clear>Clear</button>
    <a class="btn btn--blue btn--sm ${ps.length < 2 ? 'is-off' : ''}" href="compare.html" ${ps.length < 2 ? 'aria-disabled="true" title="Pick at least 2 products"' : ''}>Compare ${icon('arrow')}</a></div>`;
}

// Hearts and compare buttons on every card on the page follow the stored state.
function syncCards() {
  $$('[data-wish]').forEach(b => { const on = wish.has(+b.dataset.wish); b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
  $$('[data-compare]').forEach(b => { if (b.closest('.ctray')) return; const on = compare.has(+b.dataset.compare); b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
}

function renderBranch() {
  const cur = branch.current();
  $('#branchLabel').textContent = cur ? `Pickup: ${cur.name.replace(' (Head Office)', '')}` : 'Choose your branch';
  $('#branchLines').innerHTML = branch.list.map(b => `<div class="bcell ${cur?.id === b.id ? 'is-on' : ''}">
      <div><b>${esc(b.name)}</b><p>${esc(b.address)}</p><p class="bcell__h">${esc(b.hours)}</p>
        <p class="bcell__l"><a href="tel:${b.tel}">${esc(b.phone)}</a><a href="https://wa.me/${b.wa}" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('mCentre ' + b.address + ', Sri Lanka')}" target="_blank" rel="noopener">Directions</a></p></div>
      <button type="button" class="btn ${cur?.id === b.id ? 'btn--blue' : 'btn--line'} btn--sm" data-pick-branch="${b.id}">${cur?.id === b.id ? 'Selected' : 'Pick up here'}</button></div>`).join('');
}

function renderAccount() {
  const u = user.get();
  const a = $('#hdAccount'), i = $('#hdUser');
  if (!a) return;
  a.textContent = u ? `Hi, ${u.name.split(' ')[0]}` : 'Sign in';
  i.setAttribute('aria-label', u ? `Account: ${u.name}` : 'Account');
  i.classList.toggle('is-in', !!u);
}

function renderCookie(force) {
  const el = $('#cookie');
  if (cookie.get() && !force) { el.hidden = true; return; }
  el.hidden = false;
  el.innerHTML = `<h2>Cookies on mCentre</h2>
    <p>We use necessary cookies to run the store, such as your cart and sign-in. With your permission we would also use analytics and marketing cookies. Demo only: no cookies are set by this prototype.</p>
    <div class="cookie__acts"><button type="button" class="btn btn--blue btn--sm" data-cookie="all">Accept all</button><button type="button" class="btn btn--line btn--sm" data-cookie="necessary">Necessary only</button></div>`;
}

// ---------- quick view ----------
function quickView(p) {
  const pct = discountPct(p);
  $('#qvBody').innerHTML = `<div class="qv">
    <div class="qv__gallery"><div class="qv__main t-mist">${tag(p)}<img id="qvImg" src="${img(p.images[0] || p.image)}" alt="${esc(p.title)}"></div>
      ${p.images.length > 1 ? `<div class="thumbs">${p.images.slice(0, 5).map((u, i) => `<button type="button" class="${i ? '' : 'is-on'}" data-src="${img(u)}" aria-label="Image ${i + 1}"><img src="${img(p.thumbnails[i] || u)}" alt=""></button>`).join('')}</div>` : ''}</div>
    <div class="qv__info">
      <p class="kicker">${esc(p.type)}</p>
      <h2>${esc(p.title)}</h2>
      ${p.long_title && p.long_title !== p.title ? `<p class="qv__sub">${esc(p.long_title)}</p>` : ''}
      ${price(p, 'price price--lg')}
      <p class="stock ${p.in_stock ? '' : 'stock--out'}">${p.in_stock ? 'In stock' : 'Out of stock'}${pct ? ` · you save ${rs(p.price_before - p.price)}` : ''}</p>
      <div class="buy">${stepper(1)}<button type="button" class="btn btn--blue btn--lg" data-add-qty="${p.id}" ${canBuy(p) ? '' : 'disabled'}>${canBuy(p) ? 'Add to cart' : 'Out of stock'}</button></div>
      <a class="more" href="${productUrl(p)}">View full details ${icon('go')}</a>
    </div></div>`;
  openOverlay($('#qv'));
}

// ---------- search suggestions ----------
function wireSearch() {
  const drop = $('#searchDrop'), q = $('#searchQ');
  if (location.pathname.endsWith('shop.html')) q.value = new URLSearchParams(location.search).get('q') || '';
  q.addEventListener('input', () => {
    const term = q.value.trim();
    if (term.length < 2) return (drop.hidden = true);
    if (!store) { drop.innerHTML = '<p>Loading the catalogue; results appear in a moment.</p>'; drop.hidden = false; return; }
    const hits = search(store.products, term);
    drop.innerHTML = hits.length
      ? hits.slice(0, 5).map(p => `<a href="${productUrl(p)}"><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""><span>${esc(p.title)}</span><b>${rs(p.price)}</b></a>`).join('')
        + `<a class="search__all" href="${shopUrl({ q: term })}">See all ${hits.length} results ${icon('arrow')}</a>`
      : `<p>No products match "${esc(term)}"</p>`;
    drop.hidden = false;
  });
  q.addEventListener('keydown', e => { if (e.key === 'Escape') drop.hidden = true; });
  $('#search').addEventListener('submit', e => { e.preventDefault(); location.href = shopUrl({ q: q.value.trim() }); });
  document.addEventListener('click', e => { if (!$('#search').contains(e.target)) drop.hidden = true; });
}


// ---------- assistant panel ----------
function initAssistant(st) {
  const KEY = 'mcentre-c-asst';
  const S = __import('shared/store.js');
  const ctx = { products: st.products, navCats: st.navCats, brands: st.brands, S, branch };
  document.body.insertAdjacentHTML('beforeend', `<button type="button" class="asst__btn" id="asstBtn" aria-haspopup="dialog" aria-expanded="false" aria-controls="asst">${icon('chat')}<span>Ask us</span></button>
  <section class="asst" id="asst" role="dialog" aria-label="mCentre assistant" hidden>
    <header class="asst__head"><div><b>mCentre assistant</b><small>Automated helper, not a person. Answers come from our catalogue.</small></div>
      <button type="button" class="rbtn" id="asstX" aria-label="Close assistant">${icon('close')}</button></header>
    <div class="asst__log" id="asstLog" role="log" aria-live="polite" aria-label="Conversation"></div>
    <form class="asst__form" id="asstForm"><label class="sr" for="asstQ">Your question</label>
      <input id="asstQ" autocomplete="off" maxlength="200" placeholder="e.g. laptop under 150k"><button type="submit" class="btn btn--blue btn--sm">Send</button></form>
  </section>`);
  const btn = $('#asstBtn'), box = $('#asst'), log = $('#asstLog'), input = $('#asstQ');
  const CHIPS = ['Find a laptop', 'Printer under 50k', 'Toner for my printer', 'Track my order', 'Delivery time', 'Talk to a person'];
  const chips = () => `<div class="asst__chips">${CHIPS.map(c => `<button type="button" class="asst__chip" data-ask="${esc(c)}">${esc(c)}</button>`).join('')}</div>`;
  let msgs = [];
  try { msgs = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { msgs = []; }
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-30))); } catch { /* storage blocked */ } };
  const prod = (p) => `<a class="asst__p" href="${productUrl(p)}"><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""><span>${esc(p.title)}</span><b>${rs(p.price)}</b></a>`;
  const bot = (r) => `<p>${esc(r.text)}</p>${(r.products || []).map(prod).join('')}`
    + `<div class="asst__acts">${r.link ? `<a class="btn btn--line btn--sm" href="${r.link.href}" ${r.link.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${esc(r.link.label)}</a>` : ''}`
    + `${(r.links || []).map(l => `<a class="btn btn--line btn--sm" href="${l.href}">${esc(l.label)}</a>`).join('')}`
    + `${r.handoff && !(r.link && r.link.href.includes('wa.me')) ? '' : ''}</div>${r.chips ? chips() : ''}`;
  const draw = () => {
    log.innerHTML = (msgs.length ? '' : `<div class="asst__m asst__m--bot"><p>Hi! Ask me about a product, a budget, delivery, branches or warranty. I will show matching products, or pass you to our team.</p>${chips()}</div>`)
      + msgs.map(m => `<div class="asst__m asst__m--${m.from}">${m.from === 'me' ? `<p>${esc(m.html)}</p>` : m.html}</div>`).join('');
    log.scrollTop = log.scrollHeight;
  };
  const ask = (text) => {
    text = text.trim(); if (!text) return;
    msgs.push({ from: 'me', html: text });
    msgs.push({ from: 'bot', html: bot(assist(text, ctx)) });
    save(); draw();
  };
  const open = (on) => {
    box.hidden = !on; btn.setAttribute('aria-expanded', on); btn.hidden = on;
    if (on) { draw(); input.focus(); } else btn.focus();
  };
  btn.addEventListener('click', () => open(true));
  $('#asstX').addEventListener('click', () => open(false));
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); open(false); } });
  $('#asstForm').addEventListener('submit', e => { e.preventDefault(); ask(input.value); input.value = ''; input.focus(); });
  log.addEventListener('click', e => { const c = e.target.closest('[data-ask]'); if (c) { ask(c.dataset.ask); input.focus(); } });
  if (msgs.length && sessionStorage.getItem(KEY + '-open')) open(true);
  box.addEventListener('transitionend', () => {});
  window.addEventListener('pagehide', () => { try { sessionStorage.setItem(KEY + '-open', box.hidden ? '' : '1'); if (box.hidden) sessionStorage.removeItem(KEY + '-open'); } catch { /* ignore */ } });
}

// Progressive: everything that needs no catalogue (sheet, header, search, cart count, footer frame,
// drawer, quick view) is drawn at once; the category menu, footer list, cart lines and the finder
// fill in when snapshot.json arrives. Pages call `const ready = mountLayout(page)`, draw their
// skeletons, then `await ready`.
let store = null;
async function mountLayout(active) {
  const storeP = loadStore();

  // Everything lives in one rounded white sheet on the grey page.
  const main = $('main');
  const sheet = document.createElement('div');
  sheet.className = 'sheet';
  main.before(sheet);
  sheet.append(main);
  sheet.insertAdjacentHTML('afterbegin', header(active));
  sheet.insertAdjacentHTML('beforeend', footer());
  document.body.insertAdjacentHTML('afterbegin', SPRITE);
  document.body.insertAdjacentHTML('beforeend', OVERLAYS);
  // "Help me choose" counts the catalogue, so its buttons wait (aria-disabled, dimmed) until it is in.
  $$('[data-finder]').forEach(b => b.setAttribute('aria-disabled', 'true'));
  watchImages();

  const catBtn = $('#catBtn'), catMenu = $('#catMenu');
  const setCats = (open) => { catMenu.hidden = !open; catBtn.setAttribute('aria-expanded', open); };
  catBtn.addEventListener('click', () => setCats(catMenu.hidden));
  document.addEventListener('click', e => { if (!catMenu.contains(e.target) && e.target !== catBtn) setCats(false); });

  wireSearch();
  renderCart();
  cart.subscribe(() => renderCart());
  renderBranch(); renderAccount(); renderCookie(); renderWish(); renderTray();
  window.addEventListener('c:change', () => { renderCart(); renderWish(); renderTray(); syncCards(); renderBranch(); renderAccount(); });
  window.addEventListener('storage', () => { renderWish(); renderTray(); syncCards(); renderBranch(); renderAccount(); });
  $('#news').addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('#newsEmail'), ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value.trim());
    $('#newsNote').textContent = ok ? 'Thanks. Demo only: nothing was sent.' : 'Enter a valid email address.';
    inp.setAttribute('aria-invalid', !ok);
    if (ok) inp.value = '';
  });

  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-open-cart]')) return openOverlay($('#cartDrawer'));
    if (t.closest('[data-open-wish]')) { e.preventDefault(); return openOverlay($('#wishDrawer')); }
    if (t.closest('[data-open-branch]')) { e.preventDefault(); return openOverlay($('#branchDrawer')); }
    const pickB = t.closest('[data-pick-branch]');
    if (pickB) { branch.choose(pickB.dataset.pickBranch); const b = branch.current(); toast(`<span class="toast__ok">${icon('check')}</span><span><b>Pickup branch set</b>${esc(b.name)}</span>`); return closeOverlay(); }
    const ck = t.closest('[data-cookie]');
    if (ck) { cookie.set(ck.dataset.cookie); return renderCookie(); }
    if (t.closest('[data-cookie-settings]')) return renderCookie(true);
    if (t.closest('[data-close]') || t.id === 'scrim' || t.id === 'qv') return closeOverlay();
    const sc = t.closest('[data-scroll]');
    if (sc) { const row = $(sc.dataset.scroll); return row.scrollBy({ left: +sc.dataset.dir * row.clientWidth * 0.7, behavior: 'smooth' }); }
    if (!store) { // cards and buy buttons only exist once the catalogue is in; the finder waits for it
      if (t.closest('[data-finder]')) e.preventDefault();
      return;
    }
    const wt = t.closest('[data-wish]');
    if (wt) { const id = +wt.dataset.wish; const on = wish.toggle(id); const p = store.byId.get(id); toast(`<span class="toast__ok">${icon('heart')}</span><span><b>${on ? 'Saved to wish list' : 'Removed from wish list'}</b>${esc(p.title)}</span>${on ? '<button type="button" data-open-wish>View</button>' : ''}`); return; }
    const wr = t.closest('[data-wish-remove]');
    if (wr) return wish.remove(+wr.dataset.wishRemove);
    const ct = t.closest('[data-compare]');
    if (ct) {
      const id = +ct.dataset.compare, res = compare.toggle(id), p = store.byId.get(id);
      if (res === 'full') toast(`<span class="toast__ok">${icon('compare')}</span><span><b>Compare is full</b>You can compare up to ${MAX_COMPARE} products. Remove one first.</span>`);
      else if (res === 'added') toast(`<span class="toast__ok">${icon('compare')}</span><span><b>Added to compare</b>${esc(p.title)}</span><a class="toast__a" href="compare.html">Open</a>`);
      return;
    }
    if (t.closest('[data-compare-clear]')) return compare.clear();
    const qv = t.closest('[data-qv]');
    if (qv) return quickView(store.byId.get(+qv.dataset.qv));
    const add = t.closest('[data-add]');
    if (add && !add.disabled) {
      const p = store.byId.get(+add.dataset.add);
      cart.add(p.id);
      add.classList.add('is-done');
      setTimeout(() => add.classList.remove('is-done'), 1400);
      toast(`<span class="toast__ok">${icon('check')}</span><span><b>Added to cart</b>${esc(p.title)}</span><button type="button" data-open-cart>View cart</button>`);
      return;
    }
    const buy = t.closest('[data-buy]');
    if (buy && !buy.disabled) { cart.add(+buy.dataset.buy); return openOverlay($('#cartDrawer')); }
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
    const lt = t.closest('[data-later]');
    if (lt) { const id = +lt.dataset.later; later.add(id); return cart.remove(id); }
    const lb = t.closest('[data-later-back]');
    if (lb) { const id = +lb.dataset.laterBack; later.remove(id); return cart.add(id); }
    const lr = t.closest('[data-later-rm]');
    if (lr) return later.remove(+lr.dataset.laterRm);
    if (t.closest('[data-promo-clear]')) return promo.clear();
    const thumb = t.closest('.thumbs button');
    if (thumb) {
      const mainImg = thumb.closest('.qv__gallery, .gallery')?.querySelector('#qvImg, #mainImg');
      if (mainImg) mainImg.src = thumb.dataset.src;
      thumb.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('is-on', b === thumb));
      return;
    }
  });
  document.addEventListener('submit', e => {
    if (e.target.id !== 'promoForm') return;
    e.preventDefault();
    const r = promo.apply($('#promoIn').value);
    if (!r.ok) { $('#promoMsg').textContent = r.msg; $('#promoIn').setAttribute('aria-invalid', 'true'); }
  });
  document.addEventListener('change', e => { if (e.target.id === 'estDist') dist.set(e.target.value); });
  document.addEventListener('change', e => {
    const box = e.target.closest('.qty');
    if (!box) return;
    const v = Math.max(1, Math.min(99, Math.round(+e.target.value) || 1));
    e.target.value = v;
    if (box.dataset.qty) cart.set(+box.dataset.qty, v);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeOverlay(); setCats(false); } });
  // Keep Tab inside an open drawer or modal.
  document.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !openEl) return;
    const f = [...openEl.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])')].filter(x => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === openEl)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  document.body.classList.add('is-ready');

  store = await storeP;
  const cats = CAT_ORDER.map(s => store.tree.find(c => c.slug === s)).filter(Boolean);
  store.navCats = cats;
  $('#hdCats').innerHTML = navRow(cats.map(c => c.slug));
  $('#catMenu').innerHTML = catMenuHtml(cats);
  $('#ftShop').innerHTML = cats.slice(0, 5).map(c => `<li><a href="${shopUrl({ cat: c.slug })}">${esc(c.name)}</a></li>`).join('');
  initFinder(store);
  initAssistant(store);
  $$('[data-finder][aria-disabled]').forEach(b => b.removeAttribute('aria-disabled'));
  renderCart(); renderWish(); renderTray(); syncCards();
  const q = $('#searchQ'); // a search typed while the catalogue loaded: show its results now
  if (document.activeElement === q && q.value.trim().length > 1) q.dispatchEvent(new Event('input'));
  return store;
}

// Product photos fade in as each one arrives (CSS keeps them transparent until `.is-loaded`), so a
// slow network shows the pastel wells first and fills them one by one. Never filtered.
function watchImages() {
  const done = (i) => { if (i.naturalWidth) i.classList.add('is-loaded'); };
  document.addEventListener('load', e => { if (e.target.tagName === 'IMG') done(e.target); }, true);
  $$('img').forEach(i => { if (i.complete) done(i); });
}
return { CAT_ORDER, mountLayout, syncCards };
});
