__mc.main('designs/l/product.js', ["shared/store.js","data/product-details.js","designs/l/layout.js","designs/l/components.js"], async function (__import, __meta) { 'use strict';
// Design L: product detail page (product.html?id=123).
const { rs, discountPct, saving, img, esc, primaryCategory, recent, SPECIAL } = __import('shared/store.js');
const { getProductDetails } = __import('data/product-details.js');
const { mountLayout } = __import('designs/l/layout.js');
const { $, $$, icon, shopUrl, badge, stepper, canBuy, rail, heartBtn } = __import('designs/l/components.js');

const store = await mountLayout('shop');
const { byId, catBySlug, brandBySlug, products } = store;
const id = +new URLSearchParams(location.search).get('id');
const p = byId.get(id);

if (!p) {
  $('#pd').innerHTML = `<div class="wrap"><div class="empty empty--wide">${icon('search')}<h1>Product not found</h1>
    <p>This product isn't in the catalogue snapshot.</p><a class="btn" href="shop.html">Browse all products</a></div></div>`;
} else {
  render();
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
  const facts = [['Brand', brand && `<a href="${shopUrl({ brand: brand.slug })}">${esc(brand.name)}</a>`], ['Type', p.type && `<a href="${shopUrl({ cat })}">${esc(p.type)}</a>`],
    ['Availability', `<span class="stock ${p.in_stock ? '' : 'stock--out'}">${p.in_stock ? 'In stock' : esc(p.stock_label || 'Out of stock')}</span>`],
    ['Collections', collections.length ? collections.map(c => `<a href="${shopUrl({ cat: c })}">${esc(catBySlug.get(c)?.name || c)}</a>`).join(', ') : '']].filter(r => r[1]);

  $('#pd').innerHTML = `
  <div class="pagehead pagehead--slim"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb">
    ${crumbs.map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join('<i>/</i>')}<i>/</i><span aria-current="page">${esc(p.title)}</span>
  </nav></div></div>

  <div class="wrap pd">
    <div class="gallery">
      <div class="gallery__main" id="zoom">
        ${badge(p)}
        <img id="mainImg" src="${img(imgs[0])}" alt="${esc(p.long_title || p.title)}">
        ${imgs.length > 1 ? `<button type="button" class="gallery__nav gallery__nav--prev" data-g="-1" aria-label="Previous image">${icon('left')}</button>
          <button type="button" class="gallery__nav gallery__nav--next" data-g="1" aria-label="Next image">${icon('right')}</button>` : ''}
      </div>
      ${imgs.length > 1 ? `<div class="thumbs">${imgs.map((u, i) => `<button type="button" class="${i ? '' : 'is-on'}" data-src="${img(u)}" aria-label="Image ${i + 1}"><img src="${img(p.thumbnails[i] || u)}" alt=""></button>`).join('')}</div>` : ''}
    </div>

    <div class="pinfo">
      <h1>${esc(p.title)}</h1>
      ${p.long_title && p.long_title !== p.title ? `<p class="pinfo__sub">${esc(p.long_title)}</p>` : ''}
      <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>

      <div class="pinfo__price"><div class="price price--lg"><b>${rs(p.price)}</b>${p.price_before ? `<s>${rs(p.price_before)}</s>` : ''}</div>
        ${pct ? `<p class="pinfo__save">You save <b>${rs(saving(p))}</b> (${pct}%)</p>` : ''}</div>

      <div class="keyf" id="keyf"><h2>Key features</h2><ul class="skeleton-list"><li></li><li></li><li></li></ul></div>

      <div class="pbuy">
        ${stepper(1)}
        <button type="button" class="btn btn--lg" data-add-qty="${p.id}" ${canBuy(p) ? '' : 'disabled'}>${icon('cart')}${canBuy(p) ? 'Add to cart' : 'Out of stock'}</button>
        ${heartBtn(p, 'heart--lg')}
      </div>

      <ul class="perks">
        <li>${icon('truck')}<span><b>Delivery across Sri Lanka</b>Shipping cost shown at checkout</span></li>
        <li>${icon('shield')}<span><b>Genuine product</b>Supplied with manufacturer warranty</span></li>
        <li>${icon('chat')}<span><b>Questions about this product?</b>Chat with mCentre on WhatsApp</span></li>
      </ul>
      <a class="textlink" href="${esc(p.url)}" target="_blank" rel="noopener">View on mcentre.lk ${icon('ext', 'i--xs')}</a>
    </div>
  </div>

  <section class="wrap ptabs">
    <div class="ptabs__head" role="tablist">
      <button type="button" role="tab" id="t-desc" aria-controls="p-desc" aria-selected="true" class="is-on">Description</button>
      <button type="button" role="tab" id="t-spec" aria-controls="p-spec" aria-selected="false">Specifications</button>
    </div>
    <div class="ptabs__pane prose" role="tabpanel" id="p-desc" aria-labelledby="t-desc"><div class="skeleton-block"></div></div>
    <div class="ptabs__pane prose" role="tabpanel" id="p-spec" aria-labelledby="t-spec" hidden><div class="skeleton-block"></div></div>
  </section>

  <div class="wrap">
    ${rail('related', 'Related Products', related(cat))}
    ${rail('recent', 'Recently Viewed', recent.list().filter(x => x !== p.id).map(x => byId.get(x)).filter(Boolean))}
  </div>`;

  wireGallery(imgs);
  wireTabs();
  loadDetails();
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
  };
  $$('[data-g]').forEach(b => b.addEventListener('click', () => show(i + +b.dataset.g)));
  $$('.gallery .thumbs button').forEach((b, k) => b.addEventListener('click', () => { i = k; $$('.gallery .thumbs button').forEach((x, j) => x.classList.toggle('is-on', j === k)); main.src = img(imgs[k]); }));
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

async function loadDetails() {
  const d = await getProductDetails(p);
  const fallback = (what) => `<div class="pnote">${icon('ext')}<p>The full ${what} for this product is on mcentre.lk.<br><small>This prototype pre-loads details for featured products; run <code>python3 scraper/proxy.py</code> to load any product live.</small></p>
    <a class="btn btn--line btn--sm" href="${esc(p.url)}" target="_blank" rel="noopener">Open on mcentre.lk ${icon('ext', 'i--xs')}</a></div>`;
  $('#p-desc').innerHTML = d.descriptionHtml || fallback('description');
  $('#p-spec').innerHTML = d.specsHtml || fallback('specifications');
  // No spec sheet on mcentre.lk for this product (its second tab is the review widget): hide the tab.
  if (!d.specsHtml && d.source !== 'none') { $('#t-spec').hidden = true; $('#p-spec').hidden = true; if ($('#t-spec').classList.contains('is-on')) $('#t-desc').click(); }
  // Catalogue descriptions can be thousands of px tall: clamp with a toggle.
  for (const pane of [$('#p-desc'), $('#p-spec')]) {
    const wasHidden = pane.hidden; pane.hidden = false;
    const tall = pane.scrollHeight > 900;
    pane.hidden = wasHidden;
    if (!tall) continue;
    pane.classList.add('is-clamped');
    pane.insertAdjacentHTML('beforeend', `<div class="clampbar"><button type="button" class="btn btn--line btn--sm" aria-expanded="false">Show more</button></div>`);
    const btn = pane.querySelector('.clampbar button');
    btn.addEventListener('click', () => {
      const open = pane.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Show less' : 'Show more';
      if (!open) pane.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  }
  $('#keyf').innerHTML = d.highlights.length ? `<h2>Key features</h2><ul>${d.highlights.map(h => `<li>${icon('check')}${esc(h)}</li>`).join('')}</ul>` : '';
  $('#keyf').hidden = !d.highlights.length;
}
return {  };
});
