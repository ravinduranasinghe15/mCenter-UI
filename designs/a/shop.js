__mc.main('designs/a/shop.js', ["shared/store.js","designs/a/layout.js","designs/a/components.js"], async function (__import, __meta) { 'use strict';
// Design A: category / search listing with filters. All state lives in the URL.
const { rs, esc, discountPct, inCategory, search, readFilters, writeFilters, applyFilters, SORTS, SPECIAL } = __import('shared/store.js');
const { mountLayout } = __import('designs/a/layout.js');
const { $, $$, icon, card, shopUrl, sk, skCards } = __import('designs/a/components.js');

const PER_PAGE = 24;
const PRICES = [[null, 10000], [10000, 50000], [50000, 150000], [150000, 300000], [300000, null]];
const BRANDS_SHOWN = 8;

// First paint, before the catalogue: shell, page head, filter sections, toolbar and a page of
// placeholder cards (in the saved grid / list view). render() replaces them once the data is in.
const ready = mountLayout('shop');
let f = readFilters();
let view = 'grid', brandsOpen = false, brandQuery = '';
try { view = localStorage.getItem('mcentre-a-view') || 'grid'; } catch { /* storage blocked */ }

$('#crumbs').innerHTML = sk('180px');
$('#title').innerHTML = `${f.cat ? sk('220px', 'sk--h1') : esc(f.q ? `Results for “${f.q}”` : 'All Products')} <small>${sk('70px', 'sk--inline')}</small>`;
if (f.cat) $('#subcats').innerHTML = [96, 84, 110, 74].map(w => sk(`${w}px`, 'sk--pill')).join('');
const skOpts = (n) => `<div class="fopts">${Array.from({ length: n }, (_, i) => `<span class="fopt">${sk('16px', 'sk--box')}${sk(`${48 + (i * 23) % 40}%`)}</span>`).join('')}</div>`;
$('#filterBody').innerHTML = [['Categories', 8], ['Availability', 2], ['Price (LKR)', 5], ['Brands', 8]]
  .map(([t, n]) => `<div class="fsec fsec--sk" aria-hidden="true"><p class="fsec__t">${t}${icon('chev', 'i--xs')}</p><div class="fsec__body">${t.startsWith('Price') ? `<div class="prange">${sk('', 'sk--field')}${sk('', 'sk--field')}</div>` : ''}${skOpts(n)}</div></div>`).join('');
$('#sort').innerHTML = Object.entries(SORTS).map(([k, s]) => `<option value="${k}">${s.label}</option>`).join('');
$('#sort').value = f.sort;
$('#showing').innerHTML = sk('130px', 'sk--inline');
$$('[data-view]').forEach(b => { b.classList.toggle('is-on', b.dataset.view === view); b.setAttribute('aria-pressed', b.dataset.view === view); });
$('#grid').className = `grid grid--${view}`;
$('#grid').innerHTML = skCards(view === 'list' ? 6 : 12, { layout: view });

// mobile filter panel (needs no data)
const panel = $('#filters');
const setPanel = (open) => { panel.classList.toggle('is-open', open); document.documentElement.classList.toggle('no-scroll', open); if (open) $('#filtersClose').focus(); };
$('#filtersOpen').addEventListener('click', () => setPanel(true));
$('#filtersClose').addEventListener('click', () => setPanel(false));
$('#filtersDone').addEventListener('click', () => { setPanel(false); $('#filtersOpen').focus(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('is-open')) setPanel(false); });

const store = await ready;
const { products, catBySlug, brandBySlug } = store;

const catName = (slug) => catBySlug.get(slug)?.name || slug;
const priceLabel = ([lo, hi]) => lo == null ? `Under ${rs(hi)}` : hi == null ? `Over ${rs(lo)}` : `${rs(lo)} to ${rs(hi).replace('Rs. ', '')}`;

function update(patch, { resetPage = true } = {}) {
  f = { ...f, ...patch, ...(resetPage ? { page: 1 } : {}) };
  history.replaceState(null, '', 'shop.html' + writeFilters(f));
  render();
}

// ---------- header area ----------
function renderHead(total) {
  const parent = f.cat.includes('/') ? f.cat.split('/')[0] : null;
  const crumbs = [['Home', 'index.html'], ['Shop', 'shop.html']];
  if (parent) crumbs.push([catName(parent), shopUrl({ cat: parent })]);
  if (f.cat) crumbs.push([catName(f.cat), null]);
  if (f.q) crumbs.push([`Search "${f.q}"`, null]);
  $('#crumbs').innerHTML = crumbs.map(([l, h], i) => h && i < crumbs.length - 1 ? `<a href="${h}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`).join(`${icon('right', 'i--xs')}`);

  const title = f.q ? `Results for “${f.q}”${f.cat ? ` in ${catName(f.cat)}` : ''}` : f.cat ? catName(f.cat) : 'All Products';
  $('#title').innerHTML = `${esc(title)} <small>${total} ${total === 1 ? 'product' : 'products'}</small>`;
  document.title = `${f.q ? `Search: ${f.q}` : f.cat ? catName(f.cat) : 'Shop'} | mCentre`;

  // sibling/child subcategory pills
  const base = parent || f.cat;
  const kids = base ? store.categories.filter(c => c.slug.startsWith(base + '/') && c.count > 0) : [];
  $('#subcats').innerHTML = kids.length ? `<a class="pill ${f.cat === base ? 'is-on' : ''}" href="${shopUrl({ cat: base, q: f.q })}">All ${esc(catName(base))}</a>` +
    kids.map(k => `<a class="pill ${f.cat === k.slug ? 'is-on' : ''}" href="${shopUrl({ cat: k.slug, q: f.q })}">${esc(k.name)}</a>`).join('') : '';

  const special = SPECIAL.includes(f.cat);
  if (special) {
    const best = Math.max(0, ...inCategory(products, f.cat).map(discountPct));
    $('#collection').innerHTML = `<div class="collection"><div><p class="eyebrow">${f.cat === 'best-seller' ? 'Customer favourites' : 'Limited time'}</p>
      <h2>${esc(catName(f.cat))}</h2><p>${f.cat === 'best-seller' ? 'The products mCentre customers buy most.' : `Save up to <b>${best}%</b> while stock lasts.`}</p></div>${icon(f.cat === 'best-seller' ? 'heart' : 'bolt')}</div>`;
  } else $('#collection').innerHTML = '';
}

// ---------- sidebar ----------
function section(id, title, body, open = true) {
  return `<details class="fsec" ${open ? 'open' : ''} data-sec="${id}"><summary>${title}${icon('chev', 'i--xs')}</summary><div class="fsec__body">${body}</div></details>`;
}

function renderFilters() {
  const qSet = f.q ? search(products, f.q) : products;
  const openState = Object.fromEntries($$('.fsec').map(d => [d.dataset.sec, d.open]));

  // Categories
  let catHtml;
  if (f.cat) {
    const top = f.cat.split('/')[0];
    const node = store.tree.find(c => c.slug === top);
    catHtml = `<a class="fcat fcat--back" href="${shopUrl({ q: f.q })}">${icon('left', 'i--xs')}All categories</a>` +
      (node ? `<a class="fcat ${f.cat === top ? 'is-on' : ''}" href="${shopUrl({ cat: top, q: f.q })}">${esc(node.name)}<small>${inCategory(qSet, top).length}</small></a>` +
        node.children.map(k => { const n = inCategory(qSet, k.slug).length; return n || !f.q ? `<a class="fcat fcat--sub ${f.cat === k.slug ? 'is-on' : ''}" href="${shopUrl({ cat: k.slug, q: f.q })}">${esc(k.name)}<small>${n}</small></a>` : ''; }).join('')
        : `<span class="fcat is-on">${esc(catName(f.cat))}</span>`);
  } else {
    catHtml = store.navCats.map(c => { const n = inCategory(qSet, c.slug).length; return n ? `<a class="fcat" href="${shopUrl({ cat: c.slug, q: f.q })}">${esc(c.name)}<small>${n}</small></a>` : ''; }).join('')
      || '<p class="fnote">No categories match this search.</p>';
  }

  // Price
  const priceSet = applyFilters(products, f, { skip: 'price' });
  const priceHtml = `<div class="prange">
      <label><span>Min</span><input type="number" id="pMin" min="0" step="1000" placeholder="0" value="${f.min ?? ''}"></label>
      <span class="prange__dash">to</span>
      <label><span>Max</span><input type="number" id="pMax" min="0" step="1000" placeholder="Any" value="${f.max ?? ''}"></label>
      <button type="button" class="btn btn--blue btn--sm" id="pGo">Go</button></div>
    <div class="fopts">${PRICES.map(([lo, hi]) => {
      const n = priceSet.filter(p => p.price != null && p.price >= (lo ?? 0) && p.price <= (hi ?? Infinity)).length;
      const on = f.min === lo && f.max === hi;
      return `<button type="button" class="fopt ${on ? 'is-on' : ''}" data-price="${lo ?? ''}-${hi ?? ''}" ${n || on ? '' : 'disabled'}><i class="radio"></i>${priceLabel([lo, hi])}<small>${n}</small></button>`;
    }).join('')}</div>`;

  // Brands (counts ignore the brand filter itself)
  const brandSet = applyFilters(products, f, { skip: 'brands' });
  const counts = new Map();
  brandSet.forEach(p => p.brands.forEach(b => counts.set(b, (counts.get(b) || 0) + 1)));
  f.brands.forEach(b => counts.has(b) || counts.set(b, 0));
  let brands = [...counts].sort((a, b) => f.brands.includes(b[0]) - f.brands.includes(a[0]) || b[1] - a[1]);
  const total = brands.length;
  if (brandQuery) brands = brands.filter(([s]) => (brandBySlug.get(s)?.name || s).toLowerCase().includes(brandQuery.toLowerCase()));
  const shown = brandsOpen || brandQuery ? brands : brands.slice(0, BRANDS_SHOWN);
  const brandHtml = total ? `${total > BRANDS_SHOWN ? `<input type="search" class="fsearch" id="brandSearch" placeholder="Find a brand" value="${esc(brandQuery)}" aria-label="Find a brand">` : ''}
    <div class="fopts">${shown.map(([s, n]) => `<label class="fopt ${f.brands.includes(s) ? 'is-on' : ''}"><input type="checkbox" data-brand="${s}" ${f.brands.includes(s) ? 'checked' : ''}><i class="box">${icon('check')}</i>${esc(brandBySlug.get(s)?.name || s)}<small>${n}</small></label>`).join('') || '<p class="fnote">No brand matches.</p>'}</div>
    ${!brandQuery && total > BRANDS_SHOWN ? `<button type="button" class="textlink" id="brandMore">${brandsOpen ? 'Show fewer' : `Show all ${total} brands`}</button>` : ''}` : '<p class="fnote">No brands in this selection.</p>';

  // Availability & offers
  const nStock = applyFilters(products, f, { skip: 'stock' }).filter(p => p.in_stock).length;
  const nSale = applyFilters(products, f, { skip: 'sale' }).filter(p => p.price_before).length;
  const availHtml = `<div class="fopts">
    <label class="fopt ${f.stock ? 'is-on' : ''}"><input type="checkbox" data-flag="stock" ${f.stock ? 'checked' : ''}><i class="switch"></i>In stock only<small>${nStock}</small></label>
    <label class="fopt ${f.sale ? 'is-on' : ''}"><input type="checkbox" data-flag="sale" ${f.sale ? 'checked' : ''}><i class="switch"></i>On sale<small>${nSale}</small></label></div>`;

  const o = (k) => openState[k] ?? true;
  $('#filterBody').innerHTML = section('cat', 'Categories', catHtml, o('cat')) + section('avail', 'Availability', availHtml, o('avail'))
    + section('price', 'Price (LKR)', priceHtml, o('price')) + section('brand', 'Brands', brandHtml, o('brand'));
}

// ---------- results ----------
function chips() {
  const out = [];
  if (f.q) out.push(['q', `“${f.q}”`]);
  f.brands.forEach(b => out.push(['brand:' + b, brandBySlug.get(b)?.name || b]));
  if (f.min != null || f.max != null) out.push(['price', priceLabel([f.min, f.max])]);
  if (f.stock) out.push(['stock', 'In stock']);
  if (f.sale) out.push(['sale', 'On sale']);
  $('#chips').innerHTML = out.length ? out.map(([k, l]) => `<button type="button" class="chip" data-chip="${k}" aria-label="Remove filter ${esc(l)}">${esc(l)}${icon('close', 'i--xs')}</button>`).join('') + `<button type="button" class="textlink" data-clear>Clear all</button>` : '';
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
  const list = applyFilters(products, f);
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  if (f.page > pages) f.page = pages;
  const slice = list.slice((f.page - 1) * PER_PAGE, f.page * PER_PAGE);

  renderHead(list.length);
  renderFilters();
  chips();
  $('#sort').value = f.sort;
  $$('[data-view]').forEach(b => { b.classList.toggle('is-on', b.dataset.view === view); b.setAttribute('aria-pressed', b.dataset.view === view); });
  $('#showing').textContent = list.length ? `Showing ${(f.page - 1) * PER_PAGE + 1}–${(f.page - 1) * PER_PAGE + slice.length} of ${list.length}` : '0 results';
  $('#filtersDone').textContent = `Show ${list.length} results`;

  const grid = $('#grid');
  grid.className = `grid grid--${view}`;
  grid.innerHTML = slice.length ? slice.map(p => card(p, { layout: view })).join('')
    : `<div class="empty empty--wide">${icon('search')}<h3>No products match these filters</h3><p>Try removing a filter or searching for something broader.</p>
        <button type="button" class="btn btn--blue" data-clear>Clear all filters</button>
        <div class="empty__links">${store.navCats.slice(0, 5).map(c => `<a class="pill" href="${shopUrl({ cat: c.slug })}">${esc(c.name)}</a>`).join('')}</div></div>`;
  $('#pager').innerHTML = pager(pages);
}

// ---------- events ----------
$('#sort').addEventListener('change', e => update({ sort: e.target.value }));

$('.shop').addEventListener('click', e => {
  const t = e.target;
  const v = t.closest('[data-view]');
  if (v) { view = v.dataset.view; try { localStorage.setItem('mcentre-a-view', view); } catch { /* ignore */ } return render(); }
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
    if (k === 'price') return update({ min: null, max: null });
    return update({ [k]: false });
  }
  if (t.closest('[data-clear]')) return update({ brands: [], min: null, max: null, stock: false, sale: false });
});
$('#filters').addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.brand) update({ brands: t.checked ? [...f.brands, t.dataset.brand] : f.brands.filter(b => b !== t.dataset.brand) });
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
