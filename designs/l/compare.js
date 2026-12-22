__mc.main('designs/l/compare.js', ["shared/store.js","designs/l/layout.js","designs/l/components.js","designs/l/features.js"], async function (__import, __meta) { 'use strict';
// Design L: compare page. Up to 4 products side by side; rows come from facts read off the titles.
const { rs, img, esc, discountPct } = __import('shared/store.js');
const { mountLayout } = __import('designs/l/layout.js');
const { $, $$, icon, productUrl, shopUrl, canBuy } = __import('designs/l/components.js');
const { compare, specsOf, FILTERS, topCategory } = __import('designs/l/features.js');

const ready = mountLayout('shop');
const root = $('#cmp');
root.innerHTML = '<div class="phead"><h1>Compare products</h1></div><p class="cmp__empty" aria-busy="true">Loading…</p>';
const store = await ready;
let diffOnly = false;
document.title = 'Compare products | mCentre';

const LABELS = { processor: 'Processor', ram: 'Memory (RAM)', storage: 'Storage', screen: 'Screen size', graphics: 'Graphics', warranty: 'Warranty', size: 'Screen size', refresh: 'Refresh rate', resolution: 'Resolution', panel: 'Panel type', technology: 'Print technology', wireless: 'Connectivity', kind: 'Type', colour: 'Colour', btu: 'Capacity', inverter: 'Inverter' };

function rows(ps) {
  const out = [
    ['Price', ps.map(p => `<b class="cmp__price">${rs(p.price)}</b>${p.price_before ? `<br><s class="na">${rs(p.price_before)}</s> <span class="tag">-${discountPct(p)}%</span>` : ''}`), ps.map(p => p.price ?? '')],
    ['Availability', ps.map(p => p.in_stock ? '<span class="stock stock--sm">In stock</span>' : '<span class="stock stock--sm stock--out">Out of stock</span>'), ps.map(p => p.in_stock)],
    ['Brand', ps.map(p => esc(p.brands.map(b => store.brandBySlug.get(b)?.name || b).join(', ')) || '<span class="na">Not listed</span>'), ps.map(p => p.brands.join())],
    ['Category', ps.map(p => esc(p.type || '')), ps.map(p => p.type)],
  ];
  const keys = [];
  ps.forEach(p => (FILTERS[topCategory(p)] || []).forEach(([k]) => { if (!keys.includes(k)) keys.push(k); }));
  keys.forEach(k => {
    const vals = ps.map(p => specsOf(p)[k] || '');
    if (vals.every(v => !v)) return;
    out.push([LABELS[k] || k, vals.map(v => v ? esc(v) : '<span class="na">Not listed</span>'), vals]);
  });
  return out;
}

function render() {
  const ps = compare.ids().map(id => store.byId.get(id)).filter(Boolean);
  if (ps.length < 1) {
    root.innerHTML = `<div class="phead"><nav class="crumbs"><a href="index.html">Home</a>${icon('right')}<span aria-current="page">Compare</span></nav><h1>Compare products</h1></div>
      <div class="cmp__empty"><div class="empty"><span>${icon('compare')}</span><h3>Nothing to compare yet</h3><p>Tap the compare button on up to 4 products, then come back here to see them side by side.</p><a class="btn btn--blue" href="${shopUrl({ cat: 'laptops' })}">Browse laptops</a></div></div>`;
    return;
  }
  const rs_ = rows(ps);
  const cols = ps.length;
  root.innerHTML = `<div class="phead"><nav class="crumbs"><a href="index.html">Home</a>${icon('right')}<span aria-current="page">Compare</span></nav>
      <h1>Compare products <small>${cols} of 4</small></h1></div>
    <div class="cmp">
      ${cols < 2 ? '<p class="fnote">Add at least one more product to compare.</p>' : ''}
      <div class="cmp__bar"><label class="check"><input type="checkbox" id="diff" ${diffOnly ? 'checked' : ''}><i class="box">${icon('check')}</i> Show differences only</label>
        <button type="button" class="btn btn--line btn--sm" data-compare-clear>Clear all</button></div>
      <div class="cmp__wrap"><table><caption class="sr">Product comparison</caption>
        <thead><tr><th scope="col" class="sr">Product</th>${ps.map(p => `<td><div class="cmph"><button type="button" class="cmph__x" data-compare="${p.id}" aria-label="Remove ${esc(p.title)}">${icon('close')}</button>
          <img src="${img(p.image)}" alt=""><a href="${productUrl(p)}">${esc(p.title)}</a>
          <button type="button" class="btn btn--blue btn--sm" data-add="${p.id}" ${canBuy(p) ? '' : 'disabled'}>${canBuy(p) ? 'Add to cart' : 'Out of stock'}</button></div></td>`).join('')}</tr></thead>
        <tbody>${rs_.map(([label, cells, raw]) => {
          const diff = cols > 1 && new Set(raw.map(String)).size > 1;
          if (diffOnly && !diff) return '';
          return `<tr class="${diff ? 'is-diff' : ''}"><th scope="row">${esc(label)}</th>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
        }).join('')}</tbody></table></div>
      <p class="fnote" style="margin-top:12px">Specs are read from product titles and may be incomplete. Rows with different values are highlighted.</p>
    </div>`;
}
document.addEventListener('change', e => { if (e.target.id === 'diff') { diffOnly = e.target.checked; render(); } });
window.addEventListener('c:change', render);
render();
return {};
});
