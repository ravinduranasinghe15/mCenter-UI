__mc.def('designs/l/layout.js', ["shared/store.js","shared/cart.js","designs/l/features.js","designs/l/components.js","designs/l/finder.js","designs/l/cartx.js"], async function (__import, __meta) { 'use strict';
// Design L page chrome: the white "sheet", two-row header, footer panel, icon
// sprite, cart drawer and quick-view modal. Every page calls mountLayout() first.
const { loadStore, rs, discountPct, img, esc, search, inCategory, recent, buyable } = __import('shared/store.js');
const { cart } = __import('shared/cart.js');
const { $, $$, icon, productUrl, shopUrl, tag, price, stepper, canBuy, toast } = __import('designs/l/components.js');
const { assist, wish, compare, branch, user, cookie, correct, rank, searches, MAX_COMPARE } = __import('designs/l/features.js');
const { initFinder } = __import('designs/l/finder.js');
const { promo, later, dist, estimate, addOns, DISTRICTS } = __import('designs/l/cartx.js');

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

const A_SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs>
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
const CAT_ICONS = {
  laptops: 'laptop', printers: 'printer', 'monitors-displays': 'monitor', 'computer-accessories': 'mouse',
  'toner-cartridges': 'toner', 'air-conditioners': 'ac', 'pos-products': 'pos', photocopiers: 'copier',
  'interactive-displays': 'board', televisions: 'tv', other: 'box',
};
const deptItems = (cats) => cats.map(c => `<li class="${c.children.length ? 'has-sub' : ''}">
      <a href="${shopUrl({ cat: c.slug })}">${icon(CAT_ICONS[c.slug] || 'box')}${esc(c.name)}<small>${c.count}</small></a>
      ${c.children.length ? `<ul class="dept__sub"><li class="dept__subhead">${esc(c.name)}</li>${c.children.map(k => `<li><a href="${shopUrl({ cat: k.slug })}">${esc(k.name)}<small>${k.count}</small></a></li>`).join('')}</ul>` : ''}
    </li>`).join('');
const catOptions = (cats) => cats.map(c => `<option value="${c.slug}">${esc(c.name)}</option>`).join('');
const footerCats = (cats) => cats.slice(0, 5).map(c => `<li><a href="${shopUrl({ cat: c.slug })}">${esc(c.name)}</a></li>`).join('');


// Category links: the short labels are known up front, so the row is drawn before the catalogue
// arrives (navRow) and redrawn from the real tree afterwards (that only drops a missing category).
const navRow = (slugs) => slugs.filter(s => NAV_LABELS[s]).map(s => `<a href="${shopUrl({ cat: s })}">${NAV_LABELS[s]}</a>`).join('');
const catMenuHtml = (cats) => cats.map(c => `<div>
      <a class="catmenu__top" href="${shopUrl({ cat: c.slug })}">${esc(c.name)}<small>${c.count}</small></a>
      ${c.children.slice(0, 6).map(k => `<a href="${shopUrl({ cat: k.slug })}">${esc(k.name)}</a>`).join('')}
    </div>`).join('');
const skMenu = () => [5, 4, 6, 3, 5, 4].map(n => `<div aria-hidden="true"><span class="skt catmenu__top" style="width:70%">&nbsp;</span>${'<span class="skt catmenu__sk">&nbsp;</span>'.repeat(n)}</div>`).join('');


// Category list for the home sidebar (L keeps a permanent category column beside the hero).
function catMenu(cats) {
  return `<ul class="catmenu">${cats.map(c => `<li class="${c.children.length ? 'has-sub' : ''}">
    <a href="${shopUrl({ cat: c.slug })}">${icon(CAT_ICONS[c.slug] || 'box')}<span>${esc(c.name)}</span>${c.children.length ? icon('chev', 'i--xs') : `<small>${c.count}</small>`}</a>
    ${c.children.length ? `<ul class="catmenu__sub"><li class="catmenu__head"><a href="${shopUrl({ cat: c.slug })}">All ${esc(c.name)}</a></li>${c.children.map(k => `<li><a href="${shopUrl({ cat: k.slug })}">${esc(k.name)}<small>${k.count}</small></a></li>`).join('')}</ul>` : ''}
  </li>`).join('')}</ul>`;
}

function header(active) {
  const links = [['shop', 'shop.html', 'All Products'], ['specials', shopUrl({ sale: 1, sort: 'discount' }), 'Specials'], ['best', shopUrl({ cat: 'best-seller' }), 'Best Sellers'], ['bf', shopUrl({ cat: 'black-friday-sale-2026' }), 'Black Friday'], ['brands', 'brands.html', 'Brands'], ['branches', 'branches.html', 'Branches'], ['help', 'help.html', 'Help centre']];
  return `<a class="skip" href="#main">Skip to content</a>
<div class="topbar"><div class="wrap topbar__in" aria-label="Quick links">
  <div class="topbar__links">
    <span class="topbar__note">${icon('truck')}Island-wide delivery across Sri Lanka</span>
    <button type="button" class="topbar__branch" data-open-branch aria-haspopup="dialog">${icon('pin')}<span id="branchLabel">Choose your branch</span>${icon('chev', 'i--xs')}</button>
  </div>
  <div class="topbar__links">
    <a href="account.html#track">Track order</a>
    <a href="tel:0114700210">${icon('phone')}011 470 0210</a>
    <a class="hide-sm" href="https://wa.me/94762515921" target="_blank" rel="noopener">WhatsApp</a>
    <a href="help.html">Help centre</a><a id="hdAccount" href="account.html">Sign in</a></div>
</div></div>
<header class="header"><div class="wrap header__in">
  <a class="logo" href="index.html" aria-label="mCentre home"><img src="../../shared/logo.png" alt="mCentre by Metropolitan" width="194" height="44"></a>
  <form class="search" id="search" role="search" autocomplete="off" action="shop.html">
    <select name="cat" id="searchCat" aria-label="Category"><option value="">All categories</option></select>
    <input name="q" id="searchQ" type="search" placeholder="Search products" aria-label="Search products">
    <button type="submit" aria-label="Search">${icon('search')}</button>
    <div class="search__drop" id="searchDrop" hidden></div>
  </form>
  <div class="hacts">
    <a class="hact hide-sm" id="hdUser" href="account.html" aria-label="Account">${icon('user')}<span>My Account</span></a>
    <button type="button" class="hact hact--wish" data-open-wish aria-label="Open wish list">${icon('heart')}<em data-wish-count class="is-empty">0</em><span>Wish List</span></button>
    <a class="hact hact--cmp hide-sm" href="compare.html" aria-label="Compare products" ${active === 'compare' ? 'aria-current="page"' : ''}>${icon('compare')}<em data-cmp-count class="is-empty">0</em><span>Compare</span></a>
    <button type="button" class="hact hact--cart" data-open-cart aria-label="Open cart">${icon('cart')}<em data-cart-count>0</em><span>My Cart</span></button>
  </div>
</div></header>
<nav class="navbar" aria-label="Main"><div class="wrap navbar__in">
  <div class="catwrap dept" id="dept">
    <button class="catbtn dept__btn" id="catBtn" type="button" aria-expanded="false" aria-controls="deptMenu" aria-label="Browse categories">${icon('menu')}<span>All Category</span>${icon('chev', 'i--xs')}</button>
    <div class="dept__menu mega" id="deptMenu"><ul class="mega__cats">${CAT_ORDER.map(() => '<li class="dept__sk" aria-hidden="true"><i class="sk sk--dot"></i><i class="sk"></i></li>').join('')}</ul></div>
  </div>
  <div class="navlinks">${links.map(([k, h, l]) => `<a href="${h}" class="${k === active ? 'is-active' : ''}" ${k === active ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</div>
  <button type="button" class="navfind" data-finder="${active === 'shop' ? 'shop' : ''}">${icon('compass')}Help me choose</button>
  <a class="navoffer" href="${shopUrl({ sale: 1, sort: 'discount' })}">Biggest Discounts</a>
</div></nav>`;
}

function footer() {
  return `<footer class="footer" id="footer">
  <div class="wrap footer__in">
    <div class="footer__brand"><span class="footer__logo"><img src="../../shared/logo.png" alt="mCentre by Metropolitan" width="150" height="34"></span>
      <p>IT products, printers, displays and office equipment, delivered island-wide.</p>
      <p class="footer__contact"><a href="tel:0114700210">011 470 0210</a> · <a href="tel:0114700200">011 470 0200</a><br><a href="mailto:websales1@metropolitan.lk">websales1@metropolitan.lk</a></p>
      <a class="btn btn--white btn--sm footer__wa" href="https://wa.me/94762515921" target="_blank" rel="noopener">${icon('chat')}WhatsApp us</a>
      <form class="footer__news" id="news" novalidate><label for="newsEmail">Offers by email</label>
        <div><input id="newsEmail" type="email" placeholder="Your email" autocomplete="email" aria-describedby="newsNote"><button type="submit" class="btn btn--blue btn--sm">Subscribe</button></div>
        <small id="newsNote">I can unsubscribe at any time. Demo only: nothing is sent.</small></form></div>
    <div><h3>Shop</h3><ul id="ftShop">${[62, 48, 80, 70, 56].map(w => `<li><span class="skt" style="width:${w}%">&nbsp;</span></li>`).join('')}</ul></div>
    <div><h3>Customer care</h3><ul><li><a href="account.html#track">Track your order</a></li><li><a href="branches.html">Find a branch</a></li><li><a href="toner.html">Find ink or toner</a></li><li><a href="compare.html">Compare products</a></li><li><a href="account.html">My account</a></li><li><a href="help.html#delivery">Delivery policy</a></li><li><a href="help.html#returns">Returns</a></li><li><a href="help.html#warranty">Warranty</a></li><li><a href="help.html#faq">FAQ</a></li></ul></div>
    <div><h3>Company</h3><ul><li><a href="brands.html">All brands</a></li><li><a href="offers.html">Offers</a></li><li><a href="help.html#contact">Contact us</a></li><li><a href="help.html#quote">Request a quote</a></li><li><a href="legal.html#about">About mCentre</a></li><li><a href="legal.html#terms">Terms and conditions</a></li><li><a href="legal.html#privacy">Privacy policy</a></li><li><button type="button" class="ft__link" data-cookie-settings>Cookie settings</button></li></ul></div>
  </div>
  <div class="footer__extra"><div class="wrap footer__xin">
    <div class="footer__pay"><b>Ways to pay</b><ul aria-label="Payment methods"><li><img src="img/ui/icon-fp-visa.png" alt="Visa" height="22"></li><li><img src="img/ui/icon-fp-master.png" alt="Mastercard" height="22"></li><li><img src="img/ui/icon-fp-amex.png" alt="American Express" height="22"></li><li><img src="img/ui/icon-fp-bank.png" alt="Bank transfer" height="22"></li><li class="txt">Cash on delivery</li></ul><small>Methods and limits to be confirmed by mCentre.</small></div>
    <div class="footer__soc"><b>Follow us</b><ul aria-label="mCentre on social media"><li><a href="https://www.facebook.com/mcentre.lk/" target="_blank" rel="noopener"><img src="img/ui/icon-f-facebook.svg" alt="" width="24" height="24">Facebook<span class="sr"> (opens in a new tab)</span></a></li><li><a href="https://www.youtube.com/channel/UCSN7qmOsN7nhtH60C2FIBbg" target="_blank" rel="noopener"><img src="img/ui/icon-f-youtub.svg" alt="" width="24" height="24">YouTube<span class="sr"> (opens in a new tab)</span></a></li><li><a href="https://www.tiktok.com/@mcentrelk" target="_blank" rel="noopener"><img src="img/ui/icon-f-tiktok.svg" alt="" width="24" height="24">TikTok<span class="sr"> (opens in a new tab)</span></a></li><li><a href="https://twitter.com/Mcentreweb" target="_blank" rel="noopener"><img src="img/ui/icon-f-twitter.svg" alt="" width="24" height="24">X<span class="sr"> (opens in a new tab)</span></a></li></ul></div>
  </div></div>
  <div class="footer__bar"><div class="wrap"><span>© 2026 mCentre by Metropolitan. Design concept L, prices from a catalogue snapshot.</span></div></div>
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
<aside class="drawer drawer--left" id="menuDrawer" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true" tabindex="-1" hidden>
  <div class="drawer__head"><h2>Menu</h2><button type="button" class="rbtn" data-close aria-label="Close menu">${icon('close')}</button></div>
  <div class="drawer__body mnav" id="menuBody"></div>
</aside>
<aside class="drawer" id="recentDrawer" role="dialog" aria-modal="true" aria-label="Recently viewed" aria-hidden="true" tabindex="-1" hidden>
  <div class="drawer__head"><h2>Recently viewed</h2><button type="button" class="rbtn" data-close aria-label="Close recently viewed">${icon('close')}</button></div>
  <div class="drawer__body" id="recentLines"></div>
  <div class="drawer__foot"><p class="fnote">Kept in this browser only.</p></div>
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
      <form class="promobox" id="promoForm" novalidate>${p ? `<p class="promobox__on">${icon('check')}<span>${esc(promo.label())}</span><button type="button" data-promo-clear>Remove</button></p>`
      : `<div class="promobox__row"><input id="promoIn" autocomplete="off" placeholder="Enter code" aria-label="Promo code" aria-describedby="promoMsg"><button class="btn btn--white btn--sm" type="submit">Apply</button></div><small id="promoMsg" class="err" role="alert"></small>`}</form></details>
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

function renderRecent() {
  const el = $('#recentLines');
  if (!el) return;
  if (!store) { el.innerHTML = '<p class="fnote">Loading…</p>'; return; }
  const ps = recent.list().map(id => store.byId.get(id)).filter(Boolean);
  el.innerHTML = ps.length ? ps.map(p => `<div class="line">
      <a class="line__img" href="${productUrl(p)}" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""></a>
      <div class="line__info"><a class="line__title" href="${productUrl(p)}">${esc(p.title)}</a>
        ${price(p)}
        <div class="line__row"><button type="button" class="btn btn--blue btn--sm" data-add="${p.id}" ${canBuy(p) ? '' : 'disabled'}>${canBuy(p) ? 'Add to cart' : 'Out of stock'}</button></div>
      </div></div>`).join('')
    : `<div class="empty"><span>${icon('eye')}</span><h3>Nothing viewed yet</h3><p>Products you open will show up here.</p><a class="btn btn--blue" href="shop.html">Browse products</a></div>`;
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

// Mega-menu: categories on the left; the panel on the right shows that category's sub-types, its
// biggest brands and its best current deal. Built once the catalogue is in.
function megaHtml(cats) {
  const info = cats.map(c => {
    const ps = inCategory(store.products, c.slug);
    const counts = new Map();
    ps.forEach(p => p.brands.forEach(b => counts.set(b, (counts.get(b) || 0) + 1)));
    const brands = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([s, n]) => ({ slug: s, n, name: store.brandBySlug.get(s)?.name || s }));
    const deal = buyable(ps).filter(p => discountPct(p) >= 5).sort((a, b) => discountPct(b) - discountPct(a))[0] || buyable(ps)[0];
    return { c, brands, deal };
  });
  const list = `<ul class="mega__cats">${info.map(({ c }, i) => `<li><a href="${shopUrl({ cat: c.slug })}" data-mega="${i}" class="${i ? '' : 'is-on'}">${icon(CAT_ICONS[c.slug] || 'box')}<span>${esc(c.name)}</span><small>${c.count}</small></a></li>`).join('')}</ul>`;
  const panels = info.map(({ c, brands, deal }, i) => `<div class="mega__panel ${i ? '' : 'is-on'}" data-panel="${i}">
      <div class="mega__col"><h3>${esc(c.name)}</h3>
        ${c.children.length ? `<ul>${c.children.slice(0, 10).map(k => `<li><a href="${shopUrl({ cat: k.slug })}">${esc(k.name)}<small>${k.count}</small></a></li>`).join('')}</ul>` : '<p class="mega__none">No sub-categories. See every product in one list.</p>'}
        <a class="mega__all" href="${shopUrl({ cat: c.slug })}">View all ${c.count} ${esc(c.name)} ${icon('right', 'i--xs')}</a></div>
      <div class="mega__col"><h3>Top brands</h3>
        ${brands.length ? `<ul>${brands.map(b => `<li><a href="${shopUrl({ cat: c.slug, brand: b.slug })}">${esc(b.name)}<small>${b.n}</small></a></li>`).join('')}</ul>` : '<p class="mega__none">Brands vary by product.</p>'}
        <a class="mega__all" href="brands.html">All brands ${icon('right', 'i--xs')}</a></div>
      ${deal ? `<a class="mega__promo" href="${productUrl(deal)}"><span class="eyebrow">${discountPct(deal) ? `Best deal · -${discountPct(deal)}%` : 'Featured'}</span>
        <img loading="lazy" decoding="async" src="${img(deal.image)}" alt=""><b>${esc(deal.title)}</b><span class="mega__price">${rs(deal.price)}${deal.price_before ? `<s>${rs(deal.price_before)}</s>` : ''}</span></a>` : ''}
    </div>`).join('');
  return list + `<div class="mega__panels">${panels}</div>`;
}
function wireMega() {
  const root = $('#deptMenu');
  const show = (i) => {
    $$('[data-mega]', root).forEach(a => a.classList.toggle('is-on', a.dataset.mega === String(i)));
    $$('[data-panel]', root).forEach(d => d.classList.toggle('is-on', d.dataset.panel === String(i)));
  };
  root.addEventListener('mouseover', e => { const a = e.target.closest('[data-mega]'); if (a) show(a.dataset.mega); });
  root.addEventListener('focusin', e => { const a = e.target.closest('[data-mega]'); if (a) show(a.dataset.mega); });
  root.addEventListener('keydown', e => {
    const a = e.target.closest('[data-mega]');
    if (!a) return;
    const links = $$('[data-mega]', root), i = links.indexOf(a);
    if (e.key === 'ArrowDown') { e.preventDefault(); const n = links[(i + 1) % links.length]; show(n.dataset.mega); n.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); const n = links[(i - 1 + links.length) % links.length]; show(n.dataset.mega); n.focus(); }
    else if (e.key === 'ArrowRight') { show(a.dataset.mega); const first = $(`[data-panel="${a.dataset.mega}"] a`, root); if (first) { e.preventDefault(); first.focus(); } }
  });
}

function renderMenu(cats) {
  const el = $('#menuBody');
  if (!el) return;
  const cur = branch.current(), u = user.get();
  el.innerHTML = `
    <a class="mnav__acct" href="account.html">${icon('user')}<span data-account-text>${u ? `Hi, ${esc(u.name.split(' ')[0])}. My account` : 'Sign in or create an account'}</span>${icon('right')}</a>
    <button type="button" class="mnav__acct" data-open-branch aria-haspopup="dialog">${icon('pin')}<span data-branch-text>${cur ? `Pickup: ${esc(cur.name.replace(' (Head Office)', ''))}` : 'Choose your pickup branch'}</span>${icon('right')}</button>
    ${cats ? `<h3 class="mnav__h">Shop by category</h3>` + cats.map(c => c.children.length
      ? `<details class="mnav__cat"><summary>${icon(CAT_ICONS[c.slug] || 'box')}<span>${esc(c.name)}</span><small>${c.count}</small></summary>
          <ul><li><a href="${shopUrl({ cat: c.slug })}">All ${esc(c.name)}</a></li>${c.children.map(k => `<li><a href="${shopUrl({ cat: k.slug })}">${esc(k.name)}<small>${k.count}</small></a></li>`).join('')}</ul></details>`
      : `<a class="mnav__cat mnav__cat--link" href="${shopUrl({ cat: c.slug })}">${icon(CAT_ICONS[c.slug] || 'box')}<span>${esc(c.name)}</span><small>${c.count}</small></a>`).join('')
      : '<p class="fnote">Loading categories…</p>'}
    <h3 class="mnav__h">More</h3>
    <ul class="mnav__links">
      <li><a href="${shopUrl({ sale: 1, sort: 'discount' })}">All discounts</a></li><li><a href="offers.html">Offers</a></li><li><a href="brands.html">Brands</a></li>
      <li><a href="branches.html">Branches</a></li><li><a href="toner.html">Find ink or toner</a></li><li><a href="compare.html">Compare products</a></li>
      <li><a href="#" data-open-recent>Recently viewed</a></li><li><a href="account.html#track">Track your order</a></li><li><a href="help.html">Help centre</a></li><li><a href="legal.html#about">About mCentre</a></li>
    </ul>
    <p class="mnav__call"><a class="btn btn--blue btn--sm" href="tel:0114700210">${icon('phone')}011 470 0210</a><a class="btn btn--line btn--sm" href="https://wa.me/94762515921" target="_blank" rel="noopener">${icon('chat')}WhatsApp</a></p>`;
}

function renderBranch() {
  const cur = branch.current();
  $$('[data-branch-text]').forEach(e => { e.textContent = cur ? `Pickup: ${cur.name.replace(' (Head Office)', '')}` : 'Choose your pickup branch'; });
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
  $$('[data-account-text]').forEach(e => { e.textContent = u ? `Hi, ${u.name.split(' ')[0]}. My account` : 'Sign in or create an account'; });
  i.setAttribute('aria-label', u ? `Account: ${u.name}` : 'Account');
  i.classList.toggle('is-in', !!u);
}

const CK_PREFS = 'mcentre-l-cookieprefs';
const ckPrefs = () => { try { return JSON.parse(localStorage.getItem(CK_PREFS)) || { analytics: false, marketing: false }; } catch { return { analytics: false, marketing: false }; } };
function renderCookie(force, choose) {
  const el = $('#cookie');
  if (cookie.get() && !force) { el.hidden = true; return; }
  el.hidden = false;
  if (choose) {
    const p = cookie.get() === 'all' ? { analytics: true, marketing: true } : ckPrefs();
    el.innerHTML = `<h2>Choose your cookies</h2>
    <div class="ckrow"><label><input type="checkbox" checked disabled> <b>Necessary</b></label><small>Keeps your cart and sign-in working. Always on.</small></div>
    <div class="ckrow"><label><input type="checkbox" id="ckA" ${p.analytics ? 'checked' : ''}> <b>Analytics</b></label><small>Helps us see which pages are used so we can improve the store.</small></div>
    <div class="ckrow"><label><input type="checkbox" id="ckM" ${p.marketing ? 'checked' : ''}> <b>Marketing</b></label><small>Would let us show offers that match what you looked at.</small></div>
    <p class="ckdemo">Demo only: no cookies are set by this prototype.</p>
    <div class="cookie__acts"><button type="button" class="btn btn--blue btn--sm" data-cookie-save>Save choices</button><button type="button" class="btn btn--line btn--sm" data-cookie-back>Back</button></div>`;
    $('#ckA').focus();
    return;
  }
  el.innerHTML = `<h2>Cookies on mCentre</h2>
    <p>We use necessary cookies to run the store, such as your cart and sign-in. With your permission we would also use analytics and marketing cookies. Demo only: no cookies are set by this prototype.</p>
    <div class="cookie__acts"><button type="button" class="btn btn--blue btn--sm" data-cookie="all">Accept all</button><button type="button" class="btn btn--line btn--sm" data-cookie="necessary">Necessary only</button><button type="button" class="btn btn--line btn--sm" data-cookie-choose>Choose</button></div>`;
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
  const drop = $('#searchDrop'), q = $('#searchQ'), sel = $('#searchCat');
  if (location.pathname.endsWith('shop.html')) q.value = new URLSearchParams(location.search).get('q') || '';
  const wa = (term) => `https://wa.me/94762515921?text=${encodeURIComponent(`Hi mCentre, I could not find "${term}" on your website. Can you help?`)}`;
  const chips = (arr, cls = '') => arr.map(x => `<a class="schip ${cls}" href="${shopUrl({ q: x })}" data-recent="${esc(x)}">${esc(x)}</a>`).join('');
  const idle = () => {                     // nothing typed yet: your last searches plus popular departments
    const rec = searches.list();
    const pop = store ? store.navCats.slice(0, 5) : [];
    drop.innerHTML = (rec.length ? `<div class="sd__h"><span>Recent searches</span><button type="button" data-clear-searches>Clear</button></div><div class="sd__chips">${chips(rec)}</div>` : '')
      + (pop.length ? `<div class="sd__h"><span>Popular departments</span></div><div class="sd__chips">${pop.map(c => `<a class="schip" href="${shopUrl({ cat: c.slug })}">${esc(c.name)}</a>`).join('')}</div>` : '<p>Loading the catalogue…</p>');
    drop.hidden = false;
  };
  const run = () => {
    const raw = q.value.trim();
    if (raw.length < 2) return raw.length ? (drop.hidden = true) : idle();
    if (!store) { drop.innerHTML = '<p>Loading the catalogue; results appear in a moment.</p>'; drop.hidden = false; return; }
    const pool = sel.value ? inCategory(store.products, sel.value) : store.products;
    let term = raw, fixed = false, hits = search(pool, raw);
    if (!hits.length) { const c = correct(store.products, raw); if (c.changed) { term = c.q; fixed = true; hits = search(pool, term); } }
    hits = rank(hits, term);
    drop.innerHTML = (fixed ? `<p class="sd__fix">Showing results for <b>${esc(term)}</b> <span>(no match for "${esc(raw)}")</span></p>` : '')
      + (hits.length
        ? hits.slice(0, 5).map(p => `<a href="${productUrl(p)}" role="option"><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""><span>${esc(p.title)}</span><b>${rs(p.price)}</b></a>`).join('')
          + `<a class="search__all" href="${shopUrl({ q: term, cat: sel.value })}" data-recent="${esc(term)}">See all ${hits.length} results ${icon('arrow')}</a>`
        : `<div class="sd__none"><p>No products match "${esc(raw)}". Check the spelling, or try a brand or product type.</p>
            <div class="sd__chips">${store.navCats.slice(0, 4).map(c => `<a class="schip" href="${shopUrl({ cat: c.slug })}">${esc(c.name)}</a>`).join('')}</div>
            <a class="btn btn--line btn--sm" href="${wa(raw)}" target="_blank" rel="noopener">${icon('chat')}Ask us on WhatsApp</a></div>`);
    drop.hidden = false;
  };
  q.addEventListener('input', run);
  q.addEventListener('focus', () => { if (q.value.trim().length < 2) idle(); else run(); });
  sel.addEventListener('change', () => q.dispatchEvent(new Event('input')));
  q.addEventListener('keydown', e => {
    if (e.key === 'Escape') drop.hidden = true;
    if (e.key === 'ArrowDown' && !drop.hidden) { const f = $('a, button', drop); if (f) { e.preventDefault(); f.focus(); } }
  });
  drop.addEventListener('keydown', e => {
    const items = $$('a, button', drop), i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[Math.min(i + 1, items.length - 1)]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); (i > 0 ? items[i - 1] : q).focus(); }
    else if (e.key === 'Escape') { drop.hidden = true; q.focus(); }
  });
  drop.addEventListener('click', e => {
    if (e.target.closest('[data-clear-searches]')) { searches.clear(); idle(); return; }
    const r = e.target.closest('[data-recent]'); if (r) searches.add(r.dataset.recent);
  });
  $('#search').addEventListener('submit', e => {
    e.preventDefault();
    const raw = q.value.trim(); if (!raw) return;
    let term = raw;
    if (store) { const c = correct(store.products, raw); if (c.changed && !search(store.products, raw).length) term = c.q; }
    searches.add(term);
    location.href = shopUrl({ q: term, cat: sel.value });
  });
  document.addEventListener('click', e => { if (!$('#search').contains(e.target)) drop.hidden = true; });
}


// ---------- assistant panel ----------
function initAssistant(st) {
  const KEY = 'mcentre-l-asst';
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

  const main = $('main');
  main.insertAdjacentHTML('beforebegin', header(active));
  main.insertAdjacentHTML('afterend', footer());
  if (active !== 'home') main.classList.add('wrap', 'pg');
  document.body.insertAdjacentHTML('afterbegin', SPRITE + A_SPRITE);
  document.body.insertAdjacentHTML('beforeend', OVERLAYS);
  // "Help me choose" counts the catalogue, so its buttons wait (aria-disabled, dimmed) until it is in.
  $$('[data-finder]').forEach(b => b.setAttribute('aria-disabled', 'true'));
  watchImages();

  const dept = $('#dept'), catBtn = $('#catBtn');
  const setCats = (open) => { dept.classList.toggle('is-open', open); catBtn.setAttribute('aria-expanded', open); };
  const small = window.matchMedia('(max-width: 960px)');
  catBtn.setAttribute('aria-haspopup', 'true');
  catBtn.addEventListener('click', () => { if (small.matches) { renderMenu(store?.navCats || null); openOverlay($('#menuDrawer')); } else setCats(!dept.classList.contains('is-open')); });
  document.addEventListener('click', e => { if (!dept.contains(e.target)) setCats(false); });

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
    if (t.closest('[data-open-recent]')) { e.preventDefault(); renderRecent(); return openOverlay($('#recentDrawer')); }
    if (t.closest('[data-open-wish]')) { e.preventDefault(); return openOverlay($('#wishDrawer')); }
    if (t.closest('[data-open-branch]')) { e.preventDefault(); return openOverlay($('#branchDrawer')); }
    const pickB = t.closest('[data-pick-branch]');
    if (pickB) { branch.choose(pickB.dataset.pickBranch); const b = branch.current(); toast(`<span class="toast__ok">${icon('check')}</span><span><b>Pickup branch set</b>${esc(b.name)}</span>`); return closeOverlay(); }
    const ck = t.closest('[data-cookie]');
    if (ck) { cookie.set(ck.dataset.cookie); return renderCookie(); }
    if (t.closest('[data-cookie-settings]')) { renderCookie(true); const b = $('#cookie button'); b?.focus(); return; }
    if (t.closest('[data-cookie-choose]')) return renderCookie(true, true);
    if (t.closest('[data-cookie-back]')) return renderCookie(true);
    if (t.closest('[data-cookie-save]')) { const pr = { analytics: $('#ckA').checked, marketing: $('#ckM').checked }; try { localStorage.setItem(CK_PREFS, JSON.stringify(pr)); } catch {} cookie.set(pr.analytics && pr.marketing ? 'all' : pr.analytics || pr.marketing ? 'custom' : 'necessary'); return renderCookie(); }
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
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const wasOpen = dept.classList.contains('is-open'); closeOverlay(); setCats(false); if (wasOpen && dept.contains(document.activeElement)) catBtn.focus(); } });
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
  $('#deptMenu').innerHTML = megaHtml(cats);
  wireMega();
  renderMenu(cats);
  $('#searchCat').insertAdjacentHTML('beforeend', catOptions(cats));
  { const p = new URLSearchParams(location.search); if (location.pathname.endsWith('shop.html')) $('#searchCat').value = store.tree.some(c => c.slug === p.get('cat')) ? p.get('cat') : ''; }
  $('#ftShop').innerHTML = footerCats(cats);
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
  const done = (i) => { if (i.naturalWidth) i.classList.add("is-loaded", "is-ready"); else i.classList.add("is-broken"); };
  document.addEventListener('load', e => { if (e.target.tagName === 'IMG') done(e.target); }, true);
  $$('img').forEach(i => { if (i.complete) done(i); });
}
return { CAT_ICONS, CAT_ORDER, catMenu, mountLayout, syncCards };
});
