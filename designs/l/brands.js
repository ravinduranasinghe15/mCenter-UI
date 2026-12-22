__mc.main('designs/l/brands.js', ["shared/store.js","designs/l/layout.js","designs/l/components.js"], async function (__import, __meta) { 'use strict';
// Design L, Round 4: brands A to Z. Counts and links come from the catalogue.
const { esc } = __import('shared/store.js');
const { mountLayout } = __import('designs/l/layout.js');
const { brandMark, $, $$, icon, shopUrl } = __import('designs/l/components.js');

const ready = mountLayout('brands');
const root = $('#pg');
root.innerHTML = `<div class="phead"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${icon('right')}<span aria-current="page">Brands</span></nav>
  <h1>Brands A to Z</h1></div><p class="cmp__empty" aria-busy="true">Loading brands…</p>`;
const store = await ready;
const brands = [...store.brands].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
const letterOf = (n) => { const c = n.trim()[0].toUpperCase(); return /[A-Z]/.test(c) ? c : '#'; };
const groups = {};
brands.forEach(b => (groups[letterOf(b.name)] ||= []).push(b));
const letters = Object.keys(groups).sort((a, b) => (a === '#') - (b === '#') || a.localeCompare(b));
const total = brands.reduce((n, b) => n + b.count, 0);

root.innerHTML = `<div class="phead"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${icon('right')}<span aria-current="page">Brands</span></nav>
  <h1>Brands A to Z <small class="phead__n">${brands.length} brands</small></h1>
  <p class="phead__lead">Every brand we stock, with the number of products. Pick one to see its range.</p></div>
  <div class="bnd">
    <div class="bnd__tools">
      <label class="bnd__search"><span class="sr">Find a brand</span>${icon('search')}<input id="bq" type="search" placeholder="Find a brand" autocomplete="off"></label>
      <nav class="bnd__letters" aria-label="Jump to letter">${letters.map(l => `<a href="#L${l === '#' ? '0' : l}" data-l="${l}">${l}</a>`).join('')}</nav>
    </div>
    <div id="bgroups">${letters.map(l => `<section class="bnd__g" id="L${l === '#' ? '0' : l}" data-g="${l}"><h2>${l}</h2><ul>${groups[l].map(b => `<li data-n="${esc(b.name.toLowerCase())}"><a href="${shopUrl({ brand: b.slug })}">${brandMark(b.name, b.slug)}<span><b>${esc(b.name)}</b><small>${b.count} ${b.count === 1 ? 'product' : 'products'}</small></span></a></li>`).join('')}</ul></section>`).join('')}</div>
    <p class="bnd__none" id="bnone" hidden>No brand matches that. <a class="acc__link" href="shop.html">Browse all ${total} products</a> or <a class="acc__link" href="https://wa.me/94762515921" target="_blank" rel="noopener">ask us on WhatsApp</a>.</p>
  </div>`;
document.title = 'Brands A to Z | mCentre';

$('#bq').addEventListener('input', e => {
  const v = e.target.value.trim().toLowerCase();
  let any = false;
  $$('.bnd__g').forEach(g => {
    let n = 0;
    $$('li', g).forEach(li => { const m = !v || li.dataset.n.includes(v); li.hidden = !m; if (m) n++; });
    g.hidden = !n; if (n) any = true;
  });
  $$('.bnd__letters a').forEach(a => { a.classList.toggle('is-off', !!$(`.bnd__g[data-g="${a.dataset.l}"][hidden]`)); });
  $('#bnone').hidden = any;
});
return {};
});
