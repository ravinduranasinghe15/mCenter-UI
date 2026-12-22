__mc.main('designs/c/product.js', ["shared/store.js","data/product-details.js","designs/c/layout.js","designs/c/components.js","designs/c/features.js","designs/c/pdx.js","shared/cart.js"], async function (__import, __meta) { 'use strict';
// Design C: product detail page (product.html?id=123).
const { rs, discountPct, saving, img, esc, primaryCategory, recent, SPECIAL } = __import('shared/store.js');
const { getProductDetails } = __import('data/product-details.js');
const { mountLayout } = __import('designs/c/layout.js');
const { $, $$, icon, shopUrl, tag, price, stepper, canBuy, card, TINTS, skText } = __import('designs/c/components.js');
const { wish, compare, branch, specsOf, cardFacts, FILTERS, topCategory } = __import('designs/c/features.js');
const { reviews, notify, installments, DISTRICTS, deliveryZone, deliveryWindow, pickupWindow, bundleFor } = __import('designs/c/pdx.js');

// Frame first: the page's shape with placeholders (tinted gallery tile, title and price bars, grey
// key-features panel, buy row, perks, tabs), replaced as one when snapshot.json arrives.
const ready = mountLayout('shop');
$('#pd').innerHTML = `
  <div class="phead phead--slim"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${icon('right')}<a href="shop.html">Shop</a>${icon('right')}${skText('8em')}</nav></div>
  <div class="pd pd--sk" aria-hidden="true">
    <div class="gallery"><div class="gallery__main t-mist"></div>
      <div class="thumbs">${'<span class="sk"></span>'.repeat(4)}</div></div>
    <div class="pinfo">
      <p class="kicker">${skText('9em')}</p>
      <h1>${skText('100%')}${skText('64%')}</h1>
      <p class="pinfo__sub">${skText('86%')}</p>
      <div class="pinfo__price"><div class="price price--xl">${skText('5.5em', '', 'b')}</div></div>
      <p class="stock">${skText('5em')}</p>
      <div class="keyf"><h2>Key features</h2><ul class="skeleton-list"><li></li><li></li><li></li></ul></div>
      <div class="buy buy--pd"><span class="qty sk"></span><span class="btn btn--lg sk"></span><span class="rbtn rbtn--lg sk"></span></div>
      <ul class="perks">${['14em', '12em', '15em'].map(w => `<li><span></span><div>${skText(w, '', 'b')}${skText('70%')}</div></li>`).join('')}</ul>
    </div>
  </div>
  <section class="ptabs" aria-hidden="true">
    <div class="ptabs__head"><button type="button" class="is-on" tabindex="-1">Description</button><button type="button" tabindex="-1">Specifications</button></div>
    <div class="ptabs__pane"><div class="skeleton-block"></div></div>
  </section>`;

const store = await ready;
const { byId, catBySlug, brandBySlug, products } = store;
const id = +new URLSearchParams(location.search).get('id');
const p = byId.get(id);

if (!p) {
  $('#pd').innerHTML = `<div class="empty empty--page"><span>${icon('search')}</span><h1>Product not found</h1>
    <p>This product isn't in the catalogue snapshot.</p><a class="btn btn--blue" href="shop.html">Browse all products</a></div>`;
}

function rail(railId, title, list) {
  if (!list.length) return '';
  return `<section class="sec sec--pd"><div class="sec__head"><h2>${title}</h2>
    <div class="sec__tools"><button class="rbtn" type="button" data-scroll="#${railId}" data-dir="-1" aria-label="Scroll left">${icon('left')}</button>
    <button class="rbtn" type="button" data-scroll="#${railId}" data-dir="1" aria-label="Scroll right">${icon('right')}</button></div></div>
    <div class="rail" id="${railId}">${list.map((x, i) => card(x, { tint: TINTS[(i + 2) % TINTS.length] })).join('')}</div></section>`;
}

function render() {
  recent.add(p.id);
  document.title = `${p.title} | mCentre`;
  const cat = primaryCategory(p);
  const parent = cat?.includes('/') ? cat.split('/')[0] : null;
  const crumbs = [['Home', 'index.html'], ['Shop', 'shop.html'], ...(parent ? [[catBySlug.get(parent)?.name, shopUrl({ cat: parent })]] : []),
    ...(cat ? [[catBySlug.get(cat)?.name || cat, shopUrl({ cat })]] : [])];
  const brand = brandBySlug.get(p.brands[0]);
  const pct = discountPct(p);
  const imgs = p.images.length ? p.images : [p.image];
  const collections = p.categories.filter(c => SPECIAL.includes(c));

  $('#pd').innerHTML = `
  <div class="phead phead--slim"><nav class="crumbs" aria-label="Breadcrumb">
    ${crumbs.map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join(icon('right'))}${icon('right')}<span aria-current="page">${esc(p.title)}</span>
  </nav></div>

  <div class="pd">
    <div class="gallery">
      <div class="gallery__main t-mist" id="zoom">
        ${tag(p)}
        <img id="mainImg" src="${img(imgs[0])}" alt="${esc(p.long_title || p.title)}">
        ${imgs.length > 1 ? `<button type="button" class="rbtn gallery__nav gallery__nav--prev" data-g="-1" aria-label="Previous image">${icon('left')}</button>
          <button type="button" class="rbtn gallery__nav gallery__nav--next" data-g="1" aria-label="Next image">${icon('right')}</button>
          <span class="gallery__count" id="gCount">1 / ${imgs.length}</span>` : ''}
      </div>
      ${imgs.length > 1 ? `<div class="thumbs">${imgs.slice(0, 7).map((u, i) => `<button type="button" class="${i ? '' : 'is-on'}" data-src="${img(u)}" aria-label="Image ${i + 1}"><img src="${img(p.thumbnails[i] || u)}" alt=""></button>`).join('')}</div>` : ''}
    </div>

    <div class="pinfo">
      <p class="kicker">${brand ? `<a href="${shopUrl({ brand: brand.slug })}">${esc(brand.name)}</a> · ` : ''}<a href="${shopUrl({ cat })}">${esc(p.type || catBySlug.get(cat)?.name || '')}</a></p>
      <h1>${esc(p.title)}</h1>
      ${p.long_title && p.long_title !== p.title ? `<p class="pinfo__sub">${esc(p.long_title)}</p>` : ''}
      ${collections.length || p.tags.some(t => !/off$/i.test(t)) ? `<div class="pinfo__tags">${collections.map(c => `<a class="tag" href="${shopUrl({ cat: c })}">${esc(catBySlug.get(c)?.name || c)}</a>`).join('')}${p.tags.filter(t => !/off$/i.test(t)).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>` : ''}

      ${ratingLine()}
      <div class="pinfo__price">${price(p, 'price price--xl')}</div>
      ${pct ? `<p class="pinfo__save">You save <b>${rs(saving(p))}</b> (${pct}%)</p>` : ''}
      ${instalBox()}
      ${stockBlock()}

      <div class="keyf" id="keyf"><h2>Key features</h2><ul class="skeleton-list"><li></li><li></li><li></li></ul></div>

      ${p.price == null ? quoteBox() : `<div class="buy buy--pd" id="buyRow">
        ${stepper(1)}
        <button type="button" class="btn btn--blue btn--lg" data-add-qty="${p.id}" ${canBuy(p) ? '' : 'disabled'}>${icon('cart')}${canBuy(p) ? 'Add to cart' : 'Out of stock'}</button>
        <button type="button" class="rbtn rbtn--lg pbtn ${wish.has(p.id) ? 'is-on' : ''}" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="Add to wish list">${icon('heart')}</button>
        <button type="button" class="rbtn rbtn--lg pbtn ${compare.has(p.id) ? 'is-on' : ''}" data-compare="${p.id}" aria-pressed="${compare.has(p.id)}" aria-label="Add to compare">${icon('compare')}</button>
      </div>`}

      ${deliveryPanel()}
      ${shareRow()}
      <a class="more" href="${esc(p.url)}" target="_blank" rel="noopener">View on mcentre.lk ${icon('ext')}</a>
    </div>
  </div>

  <section class="ptabs">
    <div class="ptabs__head" role="tablist">
      <button type="button" role="tab" id="t-desc" aria-controls="p-desc" aria-selected="true" class="is-on">Description</button>
      <button type="button" role="tab" id="t-spec" aria-controls="p-spec" aria-selected="false">Specifications</button>
      <button type="button" role="tab" id="t-rev" aria-controls="p-rev" aria-selected="false">Reviews <span class="ptabs__n">${reviews.summary(p.id).n}</span></button>
      <button type="button" role="tab" id="t-del" aria-controls="p-del" aria-selected="false">Delivery and returns</button>
      <button type="button" role="tab" id="t-war" aria-controls="p-war" aria-selected="false">Warranty</button>
    </div>
    <div class="ptabs__pane prose" role="tabpanel" id="p-desc" aria-labelledby="t-desc"><div class="skeleton-block"></div></div>
    <div class="ptabs__pane prose" role="tabpanel" id="p-spec" aria-labelledby="t-spec" hidden><div class="skeleton-block"></div></div>
    <div class="ptabs__pane" role="tabpanel" id="p-rev" aria-labelledby="t-rev" hidden>${reviewsPane()}</div>
    <div class="ptabs__pane prose" role="tabpanel" id="p-del" aria-labelledby="t-del" hidden>${deliveryPane()}</div>
    <div class="ptabs__pane prose" role="tabpanel" id="p-war" aria-labelledby="t-war" hidden>${warrantyPane()}</div>
  </section>

  ${bundleSection()}
  ${rail('related', 'Related Products', related(cat))}
  ${rail('recent', 'Recently Viewed', recent.list().filter(x => x !== p.id).map(x => byId.get(x)).filter(Boolean))}`;

  wireGallery(imgs);
  wireTabs();
  wireExtras(imgs);
  loadDetails();
  injectSchema();
}

function related(cat) {
  const same = products.filter(x => x.id !== p.id && x.categories.includes(cat));
  const pool = same.length >= 4 ? same : products.filter(x => x.id !== p.id && x.type === p.type).concat(same);
  return [...new Set(pool)].sort((a, b) => (b.in_stock - a.in_stock) || Math.abs((a.price || 0) - (p.price || 0)) - Math.abs((b.price || 0) - (p.price || 0))).slice(0, 10);
}

function wireGallery(imgs) {
  let i = 0;
  const main = $('#mainImg'), zoom = $('#zoom');
  const show = (n) => {
    i = (n + imgs.length) % imgs.length;
    main.src = img(imgs[i]);
    $$('.gallery .thumbs button').forEach((b, k) => b.classList.toggle('is-on', k === i));
    if ($('#gCount')) $('#gCount').textContent = `${i + 1} / ${imgs.length}`;
  };
  $$('[data-g]').forEach(b => b.addEventListener('click', () => show(i + +b.dataset.g)));
  $$('.gallery .thumbs button').forEach((b, k) => b.addEventListener('click', () => { i = k; if ($('#gCount')) $('#gCount').textContent = `${k + 1} / ${imgs.length}`; }));
  if (matchMedia('(hover: hover)').matches) {
    zoom.addEventListener('mousemove', e => {
      if (e.target.closest('button')) return zoom.classList.remove('is-zoom');
      const r = zoom.getBoundingClientRect();
      main.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
      zoom.classList.add('is-zoom');
    });
    zoom.addEventListener('mouseleave', () => zoom.classList.remove('is-zoom'));
  }
}

function wireTabs() {
  const tabs = $$('.ptabs__head [role=tab]');
  const select = (t) => tabs.forEach(x => {
    const on = x === t;
    x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on);
    $('#' + x.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach(t => t.addEventListener('click', () => select(t)));
  $('.ptabs__head').addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const k = tabs.indexOf(document.activeElement), n = tabs[(k + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    n.focus(); select(n);
  });
}

const FACT_LABEL = { processor: 'Processor', ram: 'Memory', storage: 'Storage', screen: 'Screen', graphics: 'Graphics', warranty: 'Warranty', size: 'Screen size', refresh: 'Refresh rate', resolution: 'Resolution', panel: 'Panel', technology: 'Print technology', wireless: 'Connectivity', kind: 'Type', colour: 'Colour', btu: 'Capacity', inverter: 'Type' };
async function loadDetails() {
  const d = await getProductDetails(p);
  const fallback = (what) => `<div class="pnote"><span>${icon('ext')}</span><p>The full ${what} for this product is on mcentre.lk.<br><small>This prototype pre-loads details for featured products; run <code>python3 scraper/proxy.py</code> to load any product live.</small></p>
    <a class="btn btn--blue btn--sm" href="${esc(p.url)}" target="_blank" rel="noopener">Open on mcentre.lk</a></div>`;
  $('#p-desc').innerHTML = d.descriptionHtml || fallback('description');
  $('#p-spec').innerHTML = d.specsHtml || fallback('specifications');
  // No spec sheet on mcentre.lk for this product (its second tab is the review widget): hide the tab.
  if (!d.specsHtml && d.source !== 'none') { $('#t-spec').hidden = true; $('#p-spec').hidden = true; if ($('#t-spec').classList.contains('is-on')) $('#t-desc').click(); }
  // Catalogue copy is full of emoji; keep the UI plain.
  for (const pane of [$('#p-desc'), $('#p-spec')]) {
    const w = document.createTreeWalker(pane, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeValue = n.nodeValue.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]\s?/gu, '');
  }
  // Catalogue descriptions can be thousands of px tall: clamp with a toggle.
  for (const pane of [$('#p-desc'), $('#p-spec')]) {
    const wasHidden = pane.hidden; pane.hidden = false;
    const tall = pane.scrollHeight > 900;
    pane.hidden = wasHidden;
    if (!tall) continue;
    pane.classList.add('is-clamped');
    pane.insertAdjacentHTML('beforeend', `<div class="clampbar"><button type="button" class="btn btn--white btn--sm" aria-expanded="false">Show more ${icon('chev')}</button></div>`);
    const btn = pane.querySelector('.clampbar button');
    btn.addEventListener('click', () => {
      const open = pane.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
      btn.firstChild.textContent = open ? 'Show less ' : 'Show more ';
      if (!open) pane.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  }
  const facts = d.highlights.length ? d.highlights : Object.entries(specsOf(p)).filter(([, v]) => v).map(([k, v]) => `${FACT_LABEL[k] || k}: ${v}`);
  d.highlights = facts;
  $('#keyf').innerHTML = d.highlights.length ? `<h2>Key features</h2><ul>${d.highlights.map(h => `<li>${icon('check')}${esc(h)}</li>`).join('')}</ul>` : '';
  $('#keyf').hidden = !d.highlights.length;
}

// ================= Round 2: trust, stock, delivery, reviews, cross-sell =================
const stars = (avg, cls = '') => `<span class="stars ${cls}" role="img" aria-label="${avg ? avg.toFixed(1) + ' out of 5' : 'No rating yet'}">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" class="ic ${avg >= i - 0.25 ? 'is-full' : avg >= i - 0.75 ? 'is-half' : ''}" aria-hidden="true"><use href="#b-star"/></svg>`).join('')}</span>`;

function ratingLine() {
  const s = reviews.summary(p.id);
  return `<a class="rate" href="#reviews" data-tab-go="rev">${stars(s.avg)}<span>${s.n ? `<b>${s.avg.toFixed(1)}</b> · ${s.n} ${s.n === 1 ? 'review' : 'reviews'}` : 'No reviews yet · Be the first to review'}</span></a>`;
}

function instalBox() {
  const plans = installments(p.price);
  if (!plans) return '';
  return `<div class="instal" aria-label="Installment estimate">${icon('percent')}<div><b>Pay in installments</b>
    <span>From ${rs(plans[0].each)} a month for ${plans[0].months} months, or ${rs(plans[1].each)} a month for ${plans[1].months} months.</span>
    <small>Indicative: the price split evenly. Plans, interest and eligible cards are to be confirmed by mCentre.</small></div></div>`;
}

function stockBlock() {
  if (p.in_stock) return `<p class="stock">In stock</p>`;
  const label = /arriv/i.test(p.stock_label || '') ? 'To be arrived' : 'Out of stock';
  const done = notify.has(p.id);
  return `<p class="stock stock--out">${esc(label)}</p>
    <form class="notify" id="notify" novalidate>
      <b>${done ? 'We will let you know' : 'Get notified when it is available'}</b>
      ${done ? `<p class="fnote">Saved for ${esc(notify.contact(p.id))} (demo: nothing is sent).</p>` : `<div class="notify__row"><input id="notifyTo" type="text" inputmode="email" placeholder="Email or mobile number" aria-label="Email or mobile number" autocomplete="email"><button class="btn btn--blue btn--sm" type="submit">Notify me</button></div><span class="err" id="notifyErr" role="alert"></span>`}
    </form>`;
}

function quoteBox() {
  return `<div class="quote" id="quote"><h2>Price on request</h2><p>Ask for a quotation and our sales team will reply with a price and availability.</p>
    <form id="quoteForm" novalidate><div class="arow"><div class="afld"><label for="qName">Name</label><input id="qName" autocomplete="name"><span class="err" id="qNameErr" role="alert"></span></div>
      <div class="afld"><label for="qContact">Email or mobile</label><input id="qContact" autocomplete="email"><span class="err" id="qContactErr" role="alert"></span></div></div>
      <div class="afld"><label for="qQty">Quantity</label><input id="qQty" type="number" min="1" value="1"></div>
      <button class="btn btn--blue btn--lg" type="submit">Request a quote</button>
      <a class="btn btn--line btn--lg" href="${waLink(`Hi mCentre, I would like a quote for: ${p.title}`)}" target="_blank" rel="noopener">${icon('chat')}WhatsApp</a></form>
    <p class="fnote" id="quoteOut" aria-live="polite">Demo only: the request is not sent anywhere.</p></div>`;
}

const waLink = (text) => `https://wa.me/94762515921?text=${encodeURIComponent(text)}`;

function deliveryPanel() {
  const b = branch.current(), [pa, pb] = pickupWindow(), [da, db] = deliveryWindow();
  return `<div class="dlv" id="dlv" aria-label="Delivery and pickup">
    <div class="dlv__row">${icon('pin')}<div><b>Free pickup${b ? ` at ${esc(b.name.replace(' (Head Office)', ''))}` : ' at any of 10 branches'}</b>
      <span>Ready in 1 to 2 working days (${pa} to ${pb})</span>
      <span class="dlv__links">${b ? `<a href="tel:${b.tel}">Call to confirm stock</a><a href="https://wa.me/${b.wa}?text=${encodeURIComponent('Hi, is this in stock: ' + p.title)}" target="_blank" rel="noopener">WhatsApp</a>` : ''}<button type="button" data-open-branch>${b ? 'Change branch' : 'Choose a branch'}</button></span>
      <small>Stock by branch is not connected in this prototype; please confirm by phone.</small></div></div>
    <div class="dlv__row">${icon('truck')}<div><b>Delivery across Sri Lanka</b>
      <span>2 to 6 working days (${da} to ${db})</span>
      <label class="dlv__sel">Check the charge for your district <select id="dlvDist" aria-describedby="dlvOut"><option value="">Select a district</option>${DISTRICTS.map(d => `<option>${d}</option>`).join('')}</select></label>
      <span id="dlvOut" class="dlv__out" aria-live="polite"></span></div></div>
    <div class="dlv__row">${icon('shield')}<div><b>Genuine product</b><span>${specsOf(p).warranty ? `${specsOf(p).warranty} warranty. ` : ''}Supplied with the manufacturer warranty.</span></div></div>
    <div class="dlv__row">${icon('chat')}<div><b>Questions about this product?</b><a class="acc__link" href="${waLink(`Hi mCentre, I'd like to know more about: ${p.title}`)}" target="_blank" rel="noopener">Ask on WhatsApp</a> or call <a class="acc__link" href="tel:0114700210">011 470 0210</a></div></div>
  </div>`;
}

function shareRow() {
  const url = location.href;
  return `<div class="share" aria-label="Share this product"><span>${icon('share')}Share</span>
    <a href="${waLink(`${p.title} ${url}`)}" target="_blank" rel="noopener">WhatsApp</a>
    <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener">Facebook</a>
    <button type="button" id="copyLink">Copy link</button></div>`;
}

function reviewsPane() {
  const s = reviews.summary(p.id), l = reviews.list(p.id);
  const bars = s.dist.map((n, i) => `<div class="rbar"><span>${5 - i}</span>${icon('star')}<i><b style="width:${s.n ? Math.round(n / s.n * 100) : 0}%"></b></i><em>${n}</em></div>`).join('');
  return `<div class="revs"><div class="revs__sum"><div class="revs__avg">${s.n ? s.avg.toFixed(1) : '–'}</div>${stars(s.avg, 'stars--lg')}<p>${s.n ? `${s.n} ${s.n === 1 ? 'review' : 'reviews'}` : 'No reviews yet'}</p><div class="rbars">${bars}</div></div>
    <div class="revs__main">
      <div class="revs__list">${l.length ? l.map(r => `<article class="rev"><div class="rev__h">${stars(r.rating)}<b>${esc(r.title)}</b></div><p>${esc(r.text)}</p><small>${esc(r.name)} · ${new Date(r.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</small></article>`).join('') : '<p class="fnote">Be the first to review this product.</p>'}</div>
      <form class="revf" id="revForm" novalidate><h3>Write a review</h3>
        <fieldset class="revf__rate"><legend>Your rating</legend>${[1, 2, 3, 4, 5].map(i => `<label><input type="radio" name="rate" value="${i}"><span aria-label="${i} star${i > 1 ? 's' : ''}">${icon('star')}</span></label>`).join('')}</fieldset><span class="err" id="rateErr" role="alert"></span>
        <div class="afld"><label for="rvName">Your name</label><input id="rvName" autocomplete="name"><span class="err" id="rvNameErr" role="alert"></span></div>
        <div class="afld"><label for="rvTitle">Review title</label><input id="rvTitle"><span class="err" id="rvTitleErr" role="alert"></span></div>
        <div class="afld"><label for="rvText">Your review</label><textarea id="rvText" rows="4" style="height:auto;padding:12px 16px"></textarea><span class="err" id="rvTextErr" role="alert"></span></div>
        <button class="btn btn--blue" type="submit">Submit review</button>
        <p class="fnote">Demo only: reviews are saved in this browser, not on a server. On the live site only verified buyers should be able to review.</p></form>
    </div></div>`;
}

function deliveryPane() {
  return `<h3>Delivery</h3><ul><li>Delivery is available within Sri Lanka only, on working days (not public, bank or mercantile holidays).</li>
    <li>Orders paid with a Sri Lankan bank card: 2 to 5 working days. Foreign-issued cards: 3 to 7 working days. Timelines can change.</li>
    <li>Courier charges (first kg, then each extra kg): Colombo Municipal limits Rs. 125 / Rs. 70; rest of the Western Province Rs. 250 / Rs. 125; all other provinces Rs. 500 / Rs. 250.</li>
    <li>Once an order has been handed to the courier it cannot be cancelled.</li></ul>
    <h3>Pickup</h3><ul><li>Free pickup at any of the 10 branches, usually ready in 1 to 2 working days.</li></ul>
    <h3>Returns and replacements</h3><div class="pnote"><span>${icon('ext')}</span><p>Return and replacement terms are to be supplied by mCentre.<br><small>This section is a placeholder in the prototype.</small></p></div>
    <p class="fnote">Source for delivery details: the mCentre delivery policy.</p>`;
}

function warrantyPane() {
  const w = specsOf(p).warranty;
  return `<h3>Warranty</h3><ul><li>${w ? `This product is listed with a <b>${esc(w)}</b> warranty.` : 'This product is supplied with the manufacturer warranty.'}</li>
    <li>Keep your invoice: it is needed for warranty claims.</li><li>Warranty service is handled through mCentre branches and service centres.</li></ul>
    <p class="fnote">Warranty terms and the list of service-enabled branches are to be confirmed by mCentre.</p>`;
}

function bundleSection() {
  const b = bundleFor(p, products, specsOf);
  if (!b.items.length || p.price == null || !p.in_stock) return '';
  const all = [p, ...b.items];
  const total = all.reduce((a, x) => a + x.price, 0);
  return `<section class="sec sec--pd bundle" id="bundle"><div class="sec__head"><h2>${esc(b.title)}</h2></div>
    <div class="bundle__row">${all.map((x, i) => `<label class="bundle__it ${i ? '' : 'is-fixed'}"><input type="checkbox" data-bid="${x.id}" checked ${i ? '' : 'disabled'}><i class="box">${icon('check')}</i>
      <a href="${i ? `product.html?id=${x.id}` : '#'}" class="bundle__img t-${TINTS[i % TINTS.length]}" tabindex="-1" aria-hidden="true"><img src="${img(x.image)}" alt=""></a>
      <span><small>${i ? 'Add' : 'This item'}</small>${esc(x.title)}<b>${rs(x.price)}</b></span></label>`).join('<span class="bundle__plus" aria-hidden="true">+</span>')}
      <div class="bundle__tot"><span>Total for <b id="bCount">${all.length}</b> items</span><b id="bTotal">${rs(total)}</b><button type="button" class="btn btn--blue" id="bAdd">${icon('cart')}Add selected to cart</button></div></div>
    ${b.note ? `<p class="fnote">${esc(b.note)}</p>` : ''}</section>`;
}

function wireExtras(imgs) {
  // rating link and "tab-go" links open the tab and scroll to it
  const goTab = (key) => { $('#t-' + key)?.click(); $('.ptabs').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  document.addEventListener('click', e => { const g = e.target.closest('[data-tab-go]'); if (g) { e.preventDefault(); goTab(g.dataset.tabGo); } });

  // delivery estimator
  $('#dlvDist')?.addEventListener('change', e => {
    const d = e.target.value, out = $('#dlvOut');
    if (!d) { out.textContent = ''; return; }
    const z = deliveryZone(d);
    out.innerHTML = `${esc(d)} (${esc(z.label)}): about Rs. ${z.first} for the first kg and Rs. ${z.extra} for each extra kg. ${z.note ? esc(z.note) + ' ' : ''}Checkout shows the exact charge.`;
  });
  window.addEventListener('c:change', () => { const b = $('#dlv'); if (b) { const cur = $('#dlvDist')?.value; b.outerHTML = deliveryPanel(); const s = $('#dlvDist'); if (s && cur) { s.value = cur; s.dispatchEvent(new Event('change')); } } });

  // share
  $('#copyLink')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); $('#copyLink').textContent = 'Link copied'; } catch { $('#copyLink').textContent = 'Press Ctrl+C to copy'; prompt('Copy this link', location.href); }
    setTimeout(() => { if ($('#copyLink')) $('#copyLink').textContent = 'Copy link'; }, 2200);
  });

  // notify me
  $('#notify')?.addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#notifyTo').value.trim();
    const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) || /^(?:\+?94|0)\s?7\d[\s-]?\d{3}[\s-]?\d{4}$/.test(v);
    $('#notifyErr').textContent = ok ? '' : 'Enter a valid email or Sri Lankan mobile number.';
    $('#notifyTo').setAttribute('aria-invalid', !ok);
    if (!ok) return $('#notifyTo').focus();
    notify.add(p.id, v);
    $('#notify').outerHTML = stockBlock().replace(/^<p class="stock[^]*?<\/p>/, '');
  });

  // quote form (price on request)
  $('#quoteForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#qName').value.trim(), c = $('#qContact').value.trim();
    const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c) || /^(?:\+?94|0)\s?7\d[\s-]?\d{3}[\s-]?\d{4}$/.test(c);
    $('#qNameErr').textContent = n ? '' : 'Enter your name.'; $('#qContactErr').textContent = ok ? '' : 'Enter a valid email or Sri Lankan mobile number.';
    if (!n) return $('#qName').focus(); if (!ok) return $('#qContact').focus();
    $('#quoteOut').textContent = `Thanks ${n.split(' ')[0]}. In the live site our sales team would reply to ${c}. Demo only: nothing was sent.`;
  });

  // reviews
  $('#revForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const rate = +(document.querySelector('input[name=rate]:checked')?.value || 0);
    const name = $('#rvName').value.trim(), title = $('#rvTitle').value.trim(), text = $('#rvText').value.trim();
    $('#rateErr').textContent = rate ? '' : 'Choose a rating from 1 to 5 stars.';
    $('#rvNameErr').textContent = name ? '' : 'Enter your name.'; $('#rvTitleErr').textContent = title ? '' : 'Add a short title.'; $('#rvTextErr').textContent = text.length >= 10 ? '' : 'Write at least 10 characters.';
    if (!rate || !name || !title || text.length < 10) return;
    reviews.add(p.id, { rating: rate, name, title, text });
    $('#p-rev').innerHTML = reviewsPane();
    $('.rate').outerHTML = ratingLine();
    $('#t-rev .ptabs__n').textContent = reviews.summary(p.id).n;
    injectSchema();
  });

  // bundle
  const bundle = $('#bundle');
  if (bundle) {
    const sum = () => {
      const ids = $$('#bundle [data-bid]').filter(c => c.checked).map(c => +c.dataset.bid);
      $('#bCount').textContent = ids.length;
      $('#bTotal').textContent = rs(ids.reduce((a, id) => a + byId.get(id).price, 0));
      return ids;
    };
    bundle.addEventListener('change', sum);
    $('#bAdd').addEventListener('click', () => { import_cart().add_many(sum()); });
  }

  // lightbox on click / Enter on the main image
  const main = $('#mainImg'), zoom = $('#zoom');
  zoom.setAttribute('tabindex', '0'); zoom.setAttribute('role', 'button'); zoom.setAttribute('aria-label', 'Open image full screen');
  const open = () => lightbox(imgs, Math.max(0, imgs.findIndex(u => main.src.endsWith(encodeURI(decodeURI(u)).split('/').pop()))));
  zoom.addEventListener('click', e => { if (!e.target.closest('button')) open(); });
  zoom.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === zoom) open(); });
  // swipe on touch screens
  let x0 = null;
  zoom.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  zoom.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) $(`[data-g="${dx < 0 ? 1 : -1}"]`)?.click(); });

  stickyBar();
}

// Small adapter: the cart module is imported lazily so the file keeps one import list.
const { cart } = __import('shared/cart.js');
function import_cart() { return { add_many: (ids) => { ids.forEach(id => cart.add(id)); document.querySelector('[data-open-cart]').click(); } }; }

function lightbox(imgs, start) {
  let i = start;
  const el = document.createElement('div');
  el.className = 'lbox'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Image viewer');
  const draw = () => { el.innerHTML = `<button type="button" class="rbtn lbox__x" aria-label="Close">${icon('close')}</button>
    ${imgs.length > 1 ? `<button type="button" class="rbtn lbox__n lbox__n--p" aria-label="Previous image">${icon('left')}</button><button type="button" class="rbtn lbox__n lbox__n--n" aria-label="Next image">${icon('right')}</button>` : ''}
    <img src="${img(imgs[i])}" alt="${esc(p.title)} (image ${i + 1} of ${imgs.length})"><p>${i + 1} / ${imgs.length}</p>`; };
  const close = () => { el.remove(); document.documentElement.classList.remove('no-scroll'); document.removeEventListener('keydown', key); $('#zoom')?.focus(); };
  const key = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') { i = (i - 1 + imgs.length) % imgs.length; draw(); } if (e.key === 'ArrowRight') { i = (i + 1) % imgs.length; draw(); } };
  el.addEventListener('click', e => {
    if (e.target.closest('.lbox__x') || e.target === el) return close();
    if (e.target.closest('.lbox__n--p')) { i = (i - 1 + imgs.length) % imgs.length; draw(); }
    if (e.target.closest('.lbox__n--n')) { i = (i + 1) % imgs.length; draw(); }
  });
  document.addEventListener('keydown', key);
  draw(); document.body.append(el); document.documentElement.classList.add('no-scroll');
  el.querySelector('.lbox__x').focus();
}

// Phones: a bar with the price and Add to cart appears once the main buy row has scrolled away.
function stickyBar() {
  const row = $('#buyRow'); if (!row || !canBuy(p)) return;
  const bar = document.createElement('div');
  bar.className = 'sbar'; bar.hidden = true;
  bar.innerHTML = `<div><b>${rs(p.price)}</b><span>${esc(p.title)}</span></div><button type="button" class="btn btn--blue" data-add-qty="${p.id}">${icon('cart')}Add to cart</button>`;
  document.body.append(bar);
  const upd = () => { bar.hidden = row.getBoundingClientRect().bottom > 0; };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
}

function injectSchema() {
  $('#ld')?.remove();
  const s = reviews.summary(p.id);
  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: p.title, image: p.images.length ? p.images : [p.image], brand: p.brands[0] || undefined,
    offers: p.price != null ? { '@type': 'Offer', priceCurrency: 'LKR', price: p.price, availability: p.in_stock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' } : undefined,
    aggregateRating: s.n ? { '@type': 'AggregateRating', ratingValue: s.avg.toFixed(1), reviewCount: s.n } : undefined };
  const el = document.createElement('script'); el.type = 'application/ld+json'; el.id = 'ld'; el.textContent = JSON.stringify(ld); document.head.append(el);
}
if (p) render();
return {  };
});
