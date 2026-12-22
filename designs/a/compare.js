__mc.main('designs/a/compare.js', ["shared/store.js","data/product-details.js","designs/a/layout.js","designs/a/components.js"], async function (__import, __meta) { 'use strict';
// Design A: product comparison (compare.html). Signature feature of Design A.
// Up to 4 products side by side; ids come from the `compare` store in components.js.
const { rs, discountPct, saving, img, esc, primaryCategory, SPECIAL } = __import('shared/store.js');
const { getProductDetails } = __import('data/product-details.js');
const { mountLayout } = __import('designs/a/layout.js');
const { $, icon, productUrl, shopUrl, stock, addButton, compare, COMPARE_MAX, sk } = __import('designs/a/components.js');

function emptyState() {
  return `<div class="empty empty--wide">${icon('compare')}<h3>Nothing to compare yet</h3>
      <p>Tick "Compare" on any product to add it here. You can compare up to ${COMPARE_MAX} products side by side.</p>
      <a class="btn btn--blue" href="shop.html">Browse products ${icon('right', 'i--xs')}</a></div>`;
}

// First paint, before the catalogue: the ids to compare are in localStorage, so the table's frame
// (one column per product, the overview row labels) shows at once with placeholders in the cells.
const ready = mountLayout('compare');
{
  const n = compare.list().length;
  $('#count').textContent = n ? `${n} of ${COMPARE_MAX}` : '';
  const cells = (html) => Array.from({ length: n }, () => `<td>${html}</td>`).join('');
  if (n) $('#cmp').innerHTML = `<div class="cmp__bar" aria-hidden="true">${sk('170px', 'sk--btn')}</div>
    <div class="cmp__scroll" aria-hidden="true"><table class="cmpt cmpt--sk" style="--n:${n}">
      <thead><tr><td class="cmpt__corner">${n} of ${COMPARE_MAX} products</td>${Array.from({ length: n }, () => `<th class="cmpt__prod"><span class="cmpt__img">${sk('', 'sk--fill')}</span>${sk('92%')}${sk('64%')}</th>`).join('')}</tr></thead>
      <tbody>${['Price', 'Old price', 'You save', 'Availability', 'Brand', 'Type', 'Category'].map(l => `<tr><th scope="row">${l}</th>${cells(sk('60%'))}</tr>`).join('')}</tbody>
    </table></div>`;
  else $('#cmp').innerHTML = emptyState();
}
const store = await ready;
const { byId, catBySlug, brandBySlug } = store;
const details = new Map(); // id -> parsed details (or a pending promise)
let diffOn = false;
let renderId = 0;

document.addEventListener('change', e => {
  if (e.target.id !== 'diff') return;
  diffOn = e.target.checked;
  e.target.closest('.fopt').classList.toggle('is-on', diffOn);
  $('#cmpTable')?.classList.toggle('is-diff', diffOn);
});

async function render() {
  const id = ++renderId;
  const ps = compare.list().map(x => byId.get(x)).filter(Boolean);
  $('#count').textContent = ps.length ? `${ps.length} of ${COMPARE_MAX}` : '';
  if (!ps.length) {
    $('#cmp').innerHTML = emptyState();
    return;
  }
  const ready = ps.every(p => details.has(p.id) && !(details.get(p.id) instanceof Promise));
  draw(ps, ready);
  if (ready) return;
  await Promise.all(ps.map(loadDetails));
  if (id === renderId) draw(ps, true);
}

function loadDetails(p) {
  if (!details.has(p.id)) {
    details.set(p.id, getProductDetails(p).then(d => {
      const parsed = parseDetails(d);
      details.set(p.id, parsed);
      return parsed;
    }));
  }
  return details.get(p.id);
}

// Spec tables become key/value pairs so rows line up across products.
function parseDetails(d) {
  const doc = new DOMParser().parseFromString(d.specsHtml || '', 'text/html');
  const pairs = [...doc.querySelectorAll('tr')]
    .map(tr => [...tr.children].filter(c => /^T[DH]$/.test(c.tagName)))
    .filter(cells => cells.length === 2)
    .map(([k, v]) => [txt(k.textContent).replace(/\s*:$/, ''), txt(v.textContent)])
    .filter(([k, v]) => k && v);
  const specsText = txt(doc.body.textContent);
  return { source: d.source, highlights: d.highlights, pairs, specsHtml: !pairs.length && specsText ? d.specsHtml : '' };
}
const txt = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

function categoryLabel(p) {
  const cat = primaryCategory(p);
  if (!cat) return '';
  const parent = cat.includes('/') ? catBySlug.get(cat.split('/')[0])?.name : '';
  return `<a href="${shopUrl({ cat })}">${esc([parent, catBySlug.get(cat)?.name || cat].filter(Boolean).join(' / '))}</a>`;
}

const none = (t = 'None') => `<span class="cmpt__none">${t}</span>`;
const notAvailable = (p) => `<p class="cmpt__na">Not available in this prototype.</p>
  <a class="textlink" href="${esc(p.url)}" target="_blank" rel="noopener">View on mcentre.lk ${icon('ext', 'i--xs')}</a>`;

function draw(ps, ready) {
  const priced = ps.filter(p => p.price != null).map(p => p.price);
  const low = priced.length > 1 && Math.min(...priced) < Math.max(...priced) ? Math.min(...priced) : null;

  // [label, diff key fn (null = never dimmed), cell html fn, row class]
  const overview = [
    ['Price', p => p.price ?? '', p => `<div class="cmpt__price ${p.price === low ? 'is-low' : ''}"><b>${rs(p.price)}</b>${p.price === low ? '<span class="tag tag--green">Lowest price</span>' : ''}</div>`],
    ['Old price', p => p.price_before ?? '', p => p.price_before ? `<s class="cmpt__old">${rs(p.price_before)}</s>` : none()],
    ['You save', p => saving(p), p => discountPct(p) ? `<span class="cmpt__save"><b>${rs(saving(p))}</b> (${discountPct(p)}%)</span>` : none('No discount')],
    ['Availability', p => `${p.in_stock}|${p.stock_label}`, p => stock(p)],
    ['Brand', p => p.brands.join(), p => p.brands.length ? p.brands.map(b => `<a href="${shopUrl({ brand: b })}">${esc(brandBySlug.get(b)?.name || b)}</a>`).join(', ') : none('Not listed')],
    ['Type', p => p.type, p => p.type ? esc(p.type) : none('Not listed')],
    ['Category', p => primaryCategory(p), p => categoryLabel(p) || none('Not listed')],
    ['Collections', p => p.categories.filter(c => SPECIAL.includes(c)).join(), p => {
      const cs = p.categories.filter(c => SPECIAL.includes(c));
      return cs.length ? `<div class="cmpt__tags">${cs.map(c => `<a class="tag ${c === 'black-friday-sale-2026' ? 'tag--red' : ''}" href="${shopUrl({ cat: c })}">${esc(catBySlug.get(c)?.name || c)}</a>`).join('')}</div>` : none();
    }],
    ['Product images', p => p.images.length, p => `${p.images.length || 1} ${p.images.length === 1 || !p.images.length ? 'image' : 'images'}`],
    ['', null, p => addButton(p, 'btn btn--blue btn--sm'), 'cmpt__actions'],
  ];

  const d = (p) => (ready ? details.get(p.id) : null);
  const loading = '<div class="cmpt__skel"><i></i><i></i><i></i></div>';
  const features = ['Key features', ready ? p => d(p).highlights.join('|') : null, p => {
    if (!ready) return loading;
    const x = d(p);
    if (x.highlights.length) return `<ul class="cmpt__feats">${x.highlights.map(h => `<li>${icon('check')}<span>${esc(h)}</span></li>`).join('')}</ul>`;
    return x.source === 'none' ? notAvailable(p) : none('Not listed');
  }];

  // Union of spec keys, in first-seen order; matched case-insensitively.
  const keys = new Map();
  if (ready) ps.forEach(p => d(p).pairs.forEach(([k]) => { const n = k.toLowerCase(); if (!keys.has(n)) keys.set(n, k); }));
  const val = (p, n) => d(p).pairs.find(([k]) => k.toLowerCase() === n)?.[1];
  const specRows = [...keys].map(([n, label]) => [label, p => (val(p, n) || '').toLowerCase(), p => (val(p, n) ? esc(val(p, n)) : none('Not listed'))]);
  const sheet = [keys.size ? 'Specification sheet' : 'Specifications', null, p => {
    if (!ready) return loading;
    const x = d(p);
    if (x.source === 'none') return notAvailable(p);
    if (x.specsHtml) return `<div class="prose cmpt__prose">${x.specsHtml}</div>`;
    return `${none('No spec sheet on mcentre.lk')}<br><a class="textlink" href="${esc(p.url)}" target="_blank" rel="noopener">Product page ${icon('ext', 'i--xs')}</a>`;
  }];
  const footer = ['', null, p => `<button type="button" class="btn btn--line btn--sm" data-compare-remove="${p.id}">${icon('trash')}Remove</button>`, 'cmpt__actions'];

  const row = ([label, key, cell, cls = '']) => {
    const same = ps.length > 1 && key && new Set(ps.map(p => String(key(p)))).size === 1;
    return `<tr class="${cls} ${same ? 'is-same' : ''}"><th scope="row">${esc(label)}</th>${ps.map(p => `<td>${cell(p)}</td>`).join('')}</tr>`;
  };
  const section = (title) => `<tr class="cmpt__section"><th scope="rowgroup" colspan="${ps.length + 1}"><span>${title}</span></th></tr>`;

  $('#cmp').innerHTML = `
    <div class="cmp__bar">
      <label class="fopt cmp__diff ${diffOn ? 'is-on' : ''}"><input type="checkbox" id="diff" ${diffOn ? 'checked' : ''} ${ps.length < 2 ? 'disabled' : ''}><i class="switch"></i>Highlight differences</label>
      <p class="cmp__hint">${ps.length < 2 ? 'Add at least one more product to see differences.' : 'Dims the rows where every product is the same.'}</p>
      <div class="cmp__acts">
        ${ps.length < COMPARE_MAX ? `<a class="btn btn--line btn--sm" href="shop.html">${icon('plus')}Add products</a>` : ''}
        <button type="button" class="btn btn--line btn--sm" data-compare-clear>Clear all</button>
      </div>
    </div>
    <div class="cmp__scroll" role="region" aria-label="Comparison table, scrolls sideways" tabindex="0">
      <table class="cmpt ${diffOn ? 'is-diff' : ''}" id="cmpTable" style="--n:${ps.length}">
        <caption class="sr-only">Comparison of ${ps.length} products</caption>
        <thead><tr><td class="cmpt__corner">${ps.length} of ${COMPARE_MAX} products</td>${ps.map(p => `<th scope="col" class="cmpt__prod">
          <button type="button" class="cmpt__x" data-compare-remove="${p.id}" aria-label="Remove ${esc(p.title)}">${icon('close')}</button>
          <a class="cmpt__img" href="${productUrl(p)}" tabindex="-1"><img src="${img(p.image)}" alt=""></a>
          <a class="cmpt__title" href="${productUrl(p)}">${esc(p.title)}</a></th>`).join('')}</tr></thead>
        <tbody>${overview.map(row).join('')}</tbody>
        <tbody>${section('Key features')}${row(features)}</tbody>
        <tbody>${section('Specifications')}${specRows.map(row).join('')}${row(sheet)}${row(footer)}</tbody>
      </table>
    </div>
    ${ready && ps.some(p => d(p).source === 'none') ? `<p class="cmp__foot">Descriptions and specifications are pre-loaded for featured products only. Run <code>python3 scraper/proxy.py</code> to load any product live.</p>` : ''}`;
}

// Start last: the helpers above are consts and must be initialised first.
render();
compare.subscribe(render);
return {  };
});
