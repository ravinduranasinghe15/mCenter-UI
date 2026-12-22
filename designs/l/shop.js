__mc.main('designs/l/shop.js', ["shared/store.js","designs/l/layout.js","designs/l/components.js","designs/l/features.js"], async function (__import, __meta) { 'use strict';
// Design L: category / search listing with filters. All state lives in the URL.
const { rs, esc, discountPct, inCategory, search, readFilters, writeFilters, applyFilters, baseSet, SORTS, SPECIAL } = __import('shared/store.js');
const { mountLayout } = __import('designs/l/layout.js');
const { $, $$, icon, card, shopUrl, TINTS, skText, skCards } = __import('designs/l/components.js');
const { FILTERS, specsOf, topCategory, correct, rank, searches } = __import('designs/l/features.js');

// "Best selling": mCentre's own Best Seller collection first, then the usual featured order.
// (No sales or rating numbers exist in the catalogue, so this is the only honest basis.)
const ALL_SORTS = { ...SORTS }; Object.keys(ALL_SORTS).forEach(k => delete SORTS[k]); SORTS.featured = ALL_SORTS.featured;
SORTS.best = { label: 'Best selling', fn: (a, b) => (b.categories.includes('best-seller') - a.categories.includes('best-seller')) || SORTS.featured.fn(a, b) };
Object.assign(SORTS, Object.fromEntries(Object.entries(ALL_SORTS).filter(([k]) => k !== 'featured')));

const PER_PAGE = 24;
const PRICES = [[null, 10000], [10000, 50000], [50000, 150000], [150000, 300000], [300000, null]];
const BRANDS_SHOWN = 8;

// ---------- frame first: placeholders until snapshot.json arrives ----------
const ready = mountLayout('shop');
let f = readFilters();
// Attribute filters (processor, RAM...) live in the URL as s_<key>=value1|value2.
const readSpecs = () => { const o = {}; new URLSearchParams(location.search).forEach((v, k) => { if (k.startsWith('s_') && v) o[k.slice(2)] = v.split('|').filter(Boolean); }); return o; };
let specSel = readSpecs();
const specString = () => Object.entries(specSel).filter(([, v]) => v.length).map(([k, v]) => `s_${k}=${encodeURIComponent(v.join('|'))}`).join('&');
const matchSpecs = (ps, skip) => ps.filter(p => Object.entries(specSel).every(([k, v]) => k === skip || !v.length || v.includes(specsOf(p)[k])));
let view = (() => { try { return localStorage.getItem('mcentre-l-view') || 'grid'; } catch { return 'grid'; } })();
{
  const fsk = (title, rows, extra = '') => `<details class="fsec" open><summary>${title}${icon('chev')}</summary><div class="fsec__body">${extra}<div class="fopts">${rows.map(w => `<span class="fopt">${skText(w)}<small>${skText('2ch')}</small></span>`).join('')}</div></div></details>`;
  const crumbs = [`<a href="index.html">Home</a>`, `<a href="shop.html">Shop</a>`, ...(f.cat ? [skText('7em')] : [])];
  $('#crumbs').innerHTML = crumbs.join(icon('right'));
  const title = f.cat ? skText('min(9ch, 100%)') : f.q ? esc(`Results for “${f.q}”`) : 'All Products';
  $('#title').innerHTML = `${title} <small>${skText('6.5em')}</small>`;
  if (f.cat && !SPECIAL.includes(f.cat)) $('#subcats').innerHTML = [92, 120, 104, 136, 98].map(w => `<span class="chip sk" style="width:${w}px" aria-hidden="true"></span>`).join('');
  if (SPECIAL.includes(f.cat)) $('#collection').innerHTML = `<div class="collection ${f.cat !== 'best-seller' ? 'collection--sale' : ''}" aria-hidden="true"><h2>${skText('7em')}</h2><p>${skText('16em')}</p></div>`;
  $('#filterBody').inert = true;
  $('#filterBody').innerHTML = fsk('Categories', ['68%', '52%', '74%', '60%', '48%', '66%', '56%']) + fsk('Availability', ['58%', '44%'])
    + fsk('Price (LKR)', ['54%', '70%', '72%', '76%', '50%'], '<div class="prange" aria-hidden="true"><span class="sk"></span><span class="sk"></span><span class="sk"></span></div>')
    + fsk('Brands', ['40%', '56%', '36%', '62%', '44%', '50%']);
  $('#showing').innerHTML = skText('11em');
  $('#grid').innerHTML = skCards(12);
}
$('#sort').innerHTML = Object.entries(SORTS).map(([k, s]) => `<option value="${k}">${s.label}</option>`).join('');
$('#sort').value = f.sort;

// mobile filter panel (works while the data loads; it shows the placeholders until then)
const panel = $('#filters');
const setPanel = (open) => { panel.classList.toggle('is-open', open); document.documentElement.classList.toggle('no-scroll', open); if (open) $('#filtersClose').focus(); };
$('#filtersOpen').addEventListener('click', () => setPanel(true));
$('#filtersClose').addEventListener('click', () => setPanel(false));
$('#filtersDone').addEventListener('click', () => { setPanel(false); $('#filtersOpen').focus(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('is-open')) setPanel(false); });

const store = await ready;
const { products, catBySlug, brandBySlug } = store;
// A search with no match is retried with the closest catalogue spelling; the page says so.
let typed = '';
if (f.q && !search(products, f.q).length) { const c = correct(products, f.q); if (c.changed) { typed = f.q; f.q = c.q; } }
if (f.q) searches.add(f.q);
$('#filterBody').inert = false;
let brandsOpen = false, brandQuery = '';

const catName = (slug) => catBySlug.get(slug)?.name || slug;
// "8 GB" < "16 GB" < "1 TB"; plain text sorts alphabetically.
const numSort = (a, b) => { const n = (s) => { const m = String(s).match(/^([\d.,]+)\s*(TB|GB|Hz|BTU|")?/i); if (!m) return NaN; return parseFloat(m[1].replace(',', '')) * (/TB/i.test(m[2]) ? 1000 : 1); }; const x = n(a), y = n(b); return isNaN(x) || isNaN(y) ? String(a).localeCompare(b) : x - y; };
const priceLabel = ([lo, hi]) => lo == null ? `Under ${rs(hi)}` : hi == null ? `Over ${rs(lo)}` : `${rs(lo)} to ${rs(hi).replace('Rs. ', '')}`;

function update(patch, { resetPage = true } = {}) {
  f = { ...f, ...patch, ...(resetPage ? { page: 1 } : {}) };
  if (patch.cat !== undefined) specSel = {};
  const base = writeFilters(f), sp = specString();
  history.replaceState(null, '', 'shop.html' + (base || sp ? (base ? base + (sp ? '&' + sp : '') : '?' + sp) : ''));
  render();
}

// ---------- page head ----------
function renderHead(total) {
  const parent = f.cat.includes('/') ? f.cat.split('/')[0] : null;
  const crumbs = [['Home', 'index.html'], ['Shop', 'shop.html']];
  if (parent) crumbs.push([catName(parent), shopUrl({ cat: parent })]);
  if (f.cat) crumbs.push([catName(f.cat), null]);
  if (f.q) crumbs.push([`Search "${f.q}"`, null]);
  $('#crumbs').innerHTML = crumbs.map(([l, h], i) => h && i < crumbs.length - 1 ? `<a href="${h}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`).join(icon('right'));

  const title = f.q ? `Results for “${f.q}”${f.cat ? ` in ${catName(f.cat)}` : ''}` : f.cat ? catName(f.cat) : 'All Products';
  $('#title').innerHTML = `${esc(title)} <small>${total} ${total === 1 ? 'product' : 'products'}</small>`;
  document.title = `${f.q ? `Search: ${f.q}` : f.cat ? catName(f.cat) : 'Shop'} | mCentre`;

  const base = parent || f.cat;
  const kids = base ? store.categories.filter(c => c.slug.startsWith(base + '/') && c.count > 0) : [];
  $('#subcats').innerHTML = kids.length ? `<a class="chip ${f.cat === base ? 'chip--on' : ''}" href="${shopUrl({ cat: base, q: f.q })}">All ${esc(catName(base))}</a>` +
    kids.map(k => `<a class="chip ${f.cat === k.slug ? 'chip--on' : ''}" href="${shopUrl({ cat: k.slug, q: f.q })}">${esc(k.name)}</a>`).join('') : '';

  if (SPECIAL.includes(f.cat)) {
    const sale = f.cat !== 'best-seller';
    const best = Math.max(0, ...inCategory(products, f.cat).map(discountPct));
    $('#collection').innerHTML = `<div class="collection ${sale ? 'collection--sale' : ''}">
      ${sale && best ? `<span class="tag tag--lg">Up to ${best}% off</span>` : ''}
      <h2>${esc(catName(f.cat))}</h2>
      <p>${sale ? 'Sale prices while stock lasts.' : 'The products mCentre customers buy most.'}</p></div>`;
  } else $('#collection').innerHTML = '';
}

// ---------- sidebar ----------
const section = (id, title, body, open = true) => `<details class="fsec" ${open ? 'open' : ''} data-sec="${id}"><summary>${title}${icon('chev')}</summary><div class="fsec__body">${body}</div></details>`;

function renderFilters() {
  const qSet = f.q ? search(products, f.q) : products;
  const openState = Object.fromEntries($$('.fsec').map(d => [d.dataset.sec, d.open]));

  let catHtml;
  if (f.cat) {
    const top = f.cat.split('/')[0];
    const node = store.tree.find(c => c.slug === top);
    catHtml = `<a class="fcat fcat--back" href="${shopUrl({ q: f.q })}">${icon('left')}All categories</a>` +
      (node ? `<a class="fcat ${f.cat === top ? 'is-on' : ''}" href="${shopUrl({ cat: top, q: f.q })}">${esc(node.name)}<small>${inCategory(qSet, top).length}</small></a>` +
        node.children.map(k => { const n = inCategory(qSet, k.slug).length; return n || !f.q ? `<a class="fcat fcat--sub ${f.cat === k.slug ? 'is-on' : ''}" href="${shopUrl({ cat: k.slug, q: f.q })}">${esc(k.name)}<small>${n}</small></a>` : ''; }).join('')
        : `<span class="fcat is-on">${esc(catName(f.cat))}</span>`);
  } else {
    catHtml = store.navCats.map(c => { const n = inCategory(qSet, c.slug).length; return n ? `<a class="fcat" href="${shopUrl({ cat: c.slug, q: f.q })}">${esc(c.name)}<small>${n}</small></a>` : ''; }).join('')
      || '<p class="fnote">No categories match this search.</p>';
  }

  const priceSet = matchSpecs(applyFilters(products, f, { skip: 'price' }));
  const priceHtml = `<div class="prange">
      <label><span>Min</span><input type="number" id="pMin" min="0" step="1000" placeholder="0" value="${f.min ?? ''}"></label>
      <label><span>Max</span><input type="number" id="pMax" min="0" step="1000" placeholder="Any" value="${f.max ?? ''}"></label>
      <button type="button" class="btn btn--blue btn--sm" id="pGo">Go</button></div>
    <div class="fopts">${PRICES.map(([lo, hi]) => {
      const n = priceSet.filter(p => p.price != null && p.price >= (lo ?? 0) && p.price <= (hi ?? Infinity)).length;
      const on = f.min === lo && f.max === hi;
      return `<button type="button" class="fopt ${on ? 'is-on' : ''}" data-price="${lo ?? ''}-${hi ?? ''}" ${n || on ? '' : 'disabled'}><i class="radio"></i>${priceLabel([lo, hi])}<small>${n}</small></button>`;
    }).join('')}</div>`;

  const brandSet = matchSpecs(applyFilters(products, f, { skip: 'brands' }));
  const counts = new Map();
  brandSet.forEach(p => p.brands.forEach(b => counts.set(b, (counts.get(b) || 0) + 1)));
  f.brands.forEach(b => counts.has(b) || counts.set(b, 0));
  let brands = [...counts].sort((a, b) => f.brands.includes(b[0]) - f.brands.includes(a[0]) || b[1] - a[1]);
  const total = brands.length;
  if (brandQuery) brands = brands.filter(([s]) => (brandBySlug.get(s)?.name || s).toLowerCase().includes(brandQuery.toLowerCase()));
  const shown = brandsOpen || brandQuery ? brands : brands.slice(0, BRANDS_SHOWN);
  const brandHtml = total ? `${total > BRANDS_SHOWN ? `<input type="search" class="fsearch" id="brandSearch" placeholder="Find a brand" value="${esc(brandQuery)}" aria-label="Find a brand">` : ''}
    <div class="fopts">${shown.map(([s, n]) => `<label class="fopt ${f.brands.includes(s) ? 'is-on' : ''}"><input type="checkbox" data-brand="${s}" ${f.brands.includes(s) ? 'checked' : ''}><i class="box">${icon('check')}</i>${esc(brandBySlug.get(s)?.name || s)}<small>${n}</small></label>`).join('') || '<p class="fnote">No brand matches.</p>'}</div>
    ${!brandQuery && total > BRANDS_SHOWN ? `<button type="button" class="more" id="brandMore">${brandsOpen ? 'Show fewer' : `Show all ${total} brands`}</button>` : ''}` : '<p class="fnote">No brands in this selection.</p>';

  const nStock = matchSpecs(applyFilters(products, f, { skip: 'stock' })).filter(p => p.in_stock).length;
  const nSale = matchSpecs(applyFilters(products, f, { skip: 'sale' })).filter(p => p.price_before).length;
  const availHtml = `<div class="fopts">
    <label class="fopt ${f.stock ? 'is-on' : ''}"><input type="checkbox" data-flag="stock" ${f.stock ? 'checked' : ''}><i class="switch"></i>In stock only<small>${nStock}</small></label>
    <label class="fopt ${f.sale ? 'is-on' : ''}"><input type="checkbox" data-flag="sale" ${f.sale ? 'checked' : ''}><i class="switch"></i>On sale<small>${nSale}</small></label></div>`;

  // Attribute filters for the category being browsed (laptops, monitors, printers, toner, air conditioners...).
  const topCat = f.cat ? f.cat.split('/')[0] : '';
  const defs = FILTERS[topCat] || [];
  const specBase = baseSet(products, f);
  const specHtml = defs.map(([key, label]) => {
    const pool = matchSpecs(applyFilters(products, f, { skip: 'none' }), key);
    const counts = new Map();
    pool.forEach(p => { const v = specsOf(p)[key]; if (v) counts.set(v, (counts.get(v) || 0) + 1); });
    (specSel[key] || []).forEach(v => counts.has(v) || counts.set(v, 0));
    const opts = [...counts].sort((a, b) => numSort(a[0], b[0]));
    if (opts.length < 2 && !(specSel[key] || []).length) return '';
    return section('s-' + key, label, `<div class="fopts">${opts.map(([v, n]) => `<label class="fopt ${(specSel[key] || []).includes(v) ? 'is-on' : ''}"><input type="checkbox" data-spec="${key}" data-val="${esc(v)}" ${(specSel[key] || []).includes(v) ? 'checked' : ''}><i class="box">${icon('check')}</i>${esc(v)}<small>${n}</small></label>`).join('')}</div>`, openState['s-' + key] ?? (key !== 'warranty'));
  }).join('');

  const o = (k) => openState[k] ?? true;
  $('#filterBody').innerHTML = section('cat', 'Categories', catHtml, o('cat')) + specHtml + section('avail', 'Availability', availHtml, o('avail'))
    + section('price', 'Price (LKR)', priceHtml, o('price')) + section('brand', 'Brands', brandHtml, o('brand'));
}

// ---------- results ----------
function chips() {
  const out = [];
  if (f.q) out.push(['q', `“${f.q}”`]);
  f.brands.forEach(b => out.push(['brand:' + b, brandBySlug.get(b)?.name || b]));
  if (f.min != null || f.max != null) out.push(['price', priceLabel([f.min, f.max])]);
  Object.entries(specSel).forEach(([k, vs]) => vs.forEach(v => out.push([`spec:${k}:${v}`, v])));
  if (f.stock) out.push(['stock', 'In stock']);
  if (f.sale) out.push(['sale', 'On sale']);
  $('#chips').innerHTML = out.length ? out.map(([k, l]) => `<button type="button" class="chip chip--x" data-chip="${k}" aria-label="Remove filter ${esc(l)}">${esc(l)}${icon('close')}</button>`).join('') + `<button type="button" class="more" data-clear>Clear all</button>` : '';
  const n = out.length - (f.q ? 1 : 0);
  $('#filterCount').textContent = n ? `(${n})` : '';
}

function pager(pages) {
  if (pages <= 1) return '';
  const nums = [...new Set([1, f.page - 1, f.page, f.page + 1, pages])].filter(n => n >= 1 && n <= pages).sort((a, b) => a - b);
  let html = `<button type="button" data-page="${f.page - 1}" ${f.page === 1 ? 'disabled' : ''} aria-label="Previous page">${icon('left')}</button>`;
  nums.forEach((n, i) => {
    if (i && n - nums[i - 1] > 1) html += '<span>…</span>';
    html += `<button type="button" data-page="${n}" class="${n === f.page ? 'is-on' : ''}" ${n === f.page ? 'aria-current="page"' : ''}>${n}</button>`;
  });
  return html + `<button type="button" data-page="${f.page + 1}" ${f.page === pages ? 'disabled' : ''} aria-label="Next page">${icon('right')}</button>`;
}

function render() {
  let list = matchSpecs(applyFilters(products, f));
  if (f.q && f.sort === 'featured') list = rank(list, f.q);
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  if (f.page > pages) f.page = pages;
  const slice = list.slice((f.page - 1) * PER_PAGE, f.page * PER_PAGE);

  renderHead(list.length);
  { let n = $('#shopfix'); if (!n) { n = document.createElement('p'); n.id = 'shopfix'; n.className = 'shopfix'; $('#title').closest('div,header,section').after(n); } n.hidden = !typed; n.innerHTML = typed ? `Showing results for <b>${esc(f.q)}</b>. No products matched "${esc(typed)}".` : ''; }
  renderFilters();
  chips();
  $('#sort').value = f.sort;
  $('#showing').textContent = list.length ? `Showing ${(f.page - 1) * PER_PAGE + 1} to ${(f.page - 1) * PER_PAGE + slice.length} of ${list.length}` : '0 results';
  $('#filtersDone').textContent = `Show ${list.length} results`;

  $('#grid').classList.toggle('grid--list', view === 'list');
  $$('.vtog button').forEach(b => { b.classList.toggle('is-on', b.dataset.view === view); b.setAttribute('aria-pressed', b.dataset.view === view); });
  $('#grid').innerHTML = slice.length ? slice.map((p, i) => card(p, { tint: TINTS[i % TINTS.length] })).join('')
    : `<div class="empty empty--wide"><span>${icon('search')}</span><h3>No products match these filters</h3><p>Try removing a filter or searching for something broader.</p>
        <button type="button" class="btn btn--blue" data-clear>Clear all filters</button>
        <div class="empty__links">${store.navCats.slice(0, 5).map(c => `<a class="chip" href="${shopUrl({ cat: c.slug })}">${esc(c.name)}</a>`).join('')}</div></div>`;
  $('#pager').innerHTML = pager(pages);
}

// ---------- events ----------
document.addEventListener('click', e => {
  const v = e.target.closest('.vtog button');
  if (!v) return;
  view = v.dataset.view;
  try { localStorage.setItem('mcentre-l-view', view); } catch { /* storage blocked */ }
  render();
});
$('#sort').addEventListener('change', e => update({ sort: e.target.value }));

$('.shop').addEventListener('click', e => {
  const t = e.target;
  const pg = t.closest('[data-page]');
  if (pg && !pg.disabled) { update({ page: +pg.dataset.page }, { resetPage: false }); return $('.results').scrollIntoView({ behavior: 'smooth' }); }
  const pr = t.closest('[data-price]');
  if (pr) {
    const [lo, hi] = pr.dataset.price.split('-').map(x => (x === '' ? null : +x));
    return update(f.min === lo && f.max === hi ? { min: null, max: null } : { min: lo, max: hi });
  }
  if (t.closest('#pGo')) {
    const lo = $('#pMin').value === '' ? null : Math.max(0, +$('#pMin').value);
    const hi = $('#pMax').value === '' ? null : +$('#pMax').value;
    return update(lo != null && hi != null && lo > hi ? { min: hi, max: lo } : { min: lo, max: hi });
  }
  if (t.closest('#brandMore')) { brandsOpen = !brandsOpen; return renderFilters(); }
  const chip = t.closest('[data-chip]');
  if (chip) {
    const k = chip.dataset.chip;
    if (k === 'q') { location.href = shopUrl({ cat: f.cat }); return; }
    if (k.startsWith('brand:')) return update({ brands: f.brands.filter(b => b !== k.slice(6)) });
    if (k.startsWith('spec:')) { const [, key, ...rest] = k.split(':'); const val = rest.join(':'); specSel[key] = (specSel[key] || []).filter(x => x !== val); return update({}); }
    if (k === 'price') return update({ min: null, max: null });
    return update({ [k]: false });
  }
  if (t.closest('[data-clear]')) { specSel = {}; return update({ brands: [], min: null, max: null, stock: false, sale: false }); }
});
$('#filters').addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.spec) {
    const k = t.dataset.spec, v = t.dataset.val, cur = specSel[k] || [];
    specSel[k] = t.checked ? [...cur, v] : cur.filter(x => x !== v);
    update({});
  } else if (t.dataset.brand) update({ brands: t.checked ? [...f.brands, t.dataset.brand] : f.brands.filter(b => b !== t.dataset.brand) });
  else if (t.dataset.flag) update({ [t.dataset.flag]: t.checked });
});
$('#filters').addEventListener('input', e => {
  if (e.target.id !== 'brandSearch') return;
  brandQuery = e.target.value;
  renderFilters();
  const s = $('#brandSearch'); s.focus(); s.setSelectionRange(s.value.length, s.value.length);
});
$('#filters').addEventListener('keydown', e => { if (e.key === 'Enter' && ['pMin', 'pMax'].includes(e.target.id)) $('#pGo').click(); });

render();
return {  };
});
