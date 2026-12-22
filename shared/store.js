__mc.def('shared/store.js', [], async function (__import, __meta) { 'use strict';
// Shared data + helpers for all three designs. No design-specific markup here.
const ROOT = new URL('..', __meta.url);

// Snapshot brand names are title-cased slugs; fix the ones that read wrong.
const BRAND_NAMES = {
  adata: 'ADATA', asus: 'ASUS', asustor: 'ASUSTOR', bange: 'BANGE', cipe: 'CIPE', czur: 'CZUR', 'double-power-europe': 'Double Power Europe',
  eiboard: 'EIBOARD', 'g-tab': 'G-Tab', hp: 'HP', jbl: 'JBL', 'lead-ups-systems': 'LEAD UPS Systems', magicbit: 'Magicbit',
  metroeye: 'MetroEye', mext: 'MEXT', msi: 'MSI', 'nb-north-bayou': 'NB North Bayou', okpos: 'OKPOS', 'quali-print': 'Quali-Print',
  sonicgear: 'SonicGear', team: 'TEAM', 'tech-pro': 'Tech-Pro', viewsonic: 'ViewSonic', vmax: 'VMAX', xprinter: 'Xprinter', york: 'YORK',
};

let cached;
async function loadStore() {
  if (cached) return cached;
  const data = await __mc.data(new URL('data/snapshot.js', ROOT), 'snapshot');
  data.brands.forEach(b => { b.name = BRAND_NAMES[b.slug] || b.name; });
  // The site decorates some names with emoji ("⭐Best Seller"); keep UI text plain.
  data.categories.forEach(c => { c.name = plain(c.name); });
  const byId = new Map(data.products.map(p => [p.id, p]));
  const catBySlug = new Map(data.categories.map(c => [c.slug, c]));
  const brandBySlug = new Map(data.brands.map(b => [b.slug, b]));
  cached = { ...data, byId, catBySlug, brandBySlug, tree: categoryTree(data.categories) };
  return cached;
}

// Marketing collections, not real product types: keep them out of category navs.
const SPECIAL = ['best-seller', 'black-friday-sale-2026'];

function categoryTree(categories) {
  const top = categories.filter(c => !c.slug.includes('/') && !SPECIAL.includes(c.slug));
  return top.map(c => ({
    ...c,
    children: categories.filter(k => k.slug.startsWith(c.slug + '/') && k.count > 0),
  }));
}

const plain = (s) => String(s ?? '').replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();
const rs = (n) => n == null ? 'Price on request' : 'Rs. ' + Math.round(n).toLocaleString('en-LK');
const discountPct = (p) => p.price && p.price_before ? Math.round((1 - p.price / p.price_before) * 100) : 0;
const saving = (p) => p.price && p.price_before ? p.price_before - p.price : 0;
// Snapshot image URLs can contain raw spaces.
const img = (u) => u ? encodeURI(decodeURI(u)) : '';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const inCategory = (ps, slug) => ps.filter(p => p.categories.includes(slug));
const buyable = (ps) => ps.filter(p => p.in_stock && p.price != null);
const search = (ps, q) => {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  return ps.filter(p => words.every(w => (p.title + ' ' + p.long_title + ' ' + p.type + ' ' + p.brands.join(' ')).toLowerCase().includes(w)));
};

// Most specific category a product sits in (for breadcrumbs and "related").
function primaryCategory(p) {
  const real = p.categories.filter(c => !SPECIAL.includes(c));
  return real.sort((a, b) => b.split('/').length - a.split('/').length)[0] || p.categories[0];
}

// ---- Listing filters (URL query <-> state) ----
const SORTS = {
  featured: { label: 'Featured', fn: (a, b) => (b.in_stock - a.in_stock) || (discountPct(b) - discountPct(a)) || (b.id - a.id) },
  newest: { label: 'Newest', fn: (a, b) => b.id - a.id },
  'price-asc': { label: 'Price: low to high', fn: (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity) },
  'price-desc': { label: 'Price: high to low', fn: (a, b) => (b.price ?? -1) - (a.price ?? -1) },
  discount: { label: 'Biggest discount', fn: (a, b) => discountPct(b) - discountPct(a) },
  name: { label: 'Name: A to Z', fn: (a, b) => a.title.localeCompare(b.title) },
};

function readFilters(qs = location.search) {
  const u = new URLSearchParams(qs);
  const num = (k) => (u.get(k) && !isNaN(+u.get(k)) ? +u.get(k) : null);
  return {
    cat: u.get('cat') || '',
    q: u.get('q') || '',
    brands: (u.get('brand') || '').split(',').filter(Boolean),
    min: num('min'), max: num('max'),
    stock: u.get('stock') === '1',
    sale: u.get('sale') === '1',
    sort: SORTS[u.get('sort')] ? u.get('sort') : 'featured',
    page: Math.max(1, num('page') || 1),
  };
}

function writeFilters(f) {
  const u = new URLSearchParams();
  if (f.cat) u.set('cat', f.cat);
  if (f.q) u.set('q', f.q);
  if (f.brands.length) u.set('brand', f.brands.join(','));
  if (f.min != null) u.set('min', f.min);
  if (f.max != null) u.set('max', f.max);
  if (f.stock) u.set('stock', '1');
  if (f.sale) u.set('sale', '1');
  if (f.sort !== 'featured') u.set('sort', f.sort);
  if (f.page > 1) u.set('page', f.page);
  const s = u.toString();
  return s ? '?' + s : '';
}

// Everything except brands/price/etc. — the set the sidebar counts are based on.
function baseSet(products, f) {
  let ps = f.cat ? inCategory(products, f.cat) : products;
  if (f.q) ps = search(ps, f.q);
  return ps;
}

function applyFilters(products, f, { skip } = {}) {
  let ps = baseSet(products, f);
  if (f.brands.length && skip !== 'brands') ps = ps.filter(p => p.brands.some(b => f.brands.includes(b)));
  if ((f.min != null || f.max != null) && skip !== 'price') ps = ps.filter(p => p.price != null && p.price >= (f.min ?? 0) && p.price <= (f.max ?? Infinity));
  if (f.stock && skip !== 'stock') ps = ps.filter(p => p.in_stock);
  if (f.sale && skip !== 'sale') ps = ps.filter(p => p.price_before);
  return [...ps].sort(SORTS[f.sort].fn);
}

// ---- Recently viewed (per browser, best effort) ----
const RECENT_KEY = 'mcentre-recent';
const recent = {
  list() { try { return JSON.parse(localStorage.getItem(RECENT_KEY)) || []; } catch { return []; } },
  add(id) {
    try { localStorage.setItem(RECENT_KEY, JSON.stringify([id, ...this.list().filter(x => x !== id)].slice(0, 12))); } catch { /* storage blocked */ }
  },
};
return { loadStore, SPECIAL, plain, rs, discountPct, saving, img, esc, inCategory, buyable, search, primaryCategory, SORTS, readFilters, writeFilters, baseSet, applyFilters, recent };
});
