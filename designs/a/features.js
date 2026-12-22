__mc.def('designs/a/features.js', [], async function (__import, __meta) { 'use strict';
// Design A, Round 1 features that need no server: wishlist, compare (up to 4), the chosen pickup
// branch, the demo sign-in, the 10 branches and spec facts read from the product titles.
// Everything is kept in localStorage; a "c:change" event tells the page something moved.
// Prototype only: nothing here is sent anywhere, and no password is ever stored.

const KEYS = { wish: 'mcentre-a-wish', compare: 'mcentre-a-compare', branch: 'mcentre-a-branch', user: 'mcentre-a-user', addr: 'mcentre-a-addr', cookie: 'mcentre-a-cookie' };
const mem = {};
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return mem[k] ?? d; } };
const set = (k, v) => { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked: memory only */ } window.dispatchEvent(new CustomEvent('c:change', { detail: k })); };

// ---------- wishlist ----------
const wish = {
  ids: () => get(KEYS.wish, []),
  has: (id) => wish.ids().includes(id),
  toggle(id) { const l = wish.ids(); const on = !l.includes(id); set(KEYS.wish, on ? [id, ...l] : l.filter(x => x !== id)); return on; },
  remove(id) { set(KEYS.wish, wish.ids().filter(x => x !== id)); },
  count: () => wish.ids().length,
};

// ---------- compare ----------
const MAX_COMPARE = 4;
const compare = {
  ids: () => get(KEYS.compare, []),
  has: (id) => compare.ids().includes(id),
  // returns 'added' | 'removed' | 'full'
  toggle(id) {
    const l = compare.ids();
    if (l.includes(id)) { set(KEYS.compare, l.filter(x => x !== id)); return 'removed'; }
    if (l.length >= MAX_COMPARE) return 'full';
    set(KEYS.compare, [...l, id]); return 'added';
  },
  remove(id) { set(KEYS.compare, compare.ids().filter(x => x !== id)); },
  clear() { set(KEYS.compare, []); },
  count: () => compare.ids().length,
};

// ---------- branches (from the live mCentre branch list) ----------
const HOURS = 'Mon to Fri 9.00am to 6.00pm, Sat 9.00am to 5.00pm';
const BRANCHES = [
  { id: 'battaramulla', name: 'Battaramulla', address: 'Pannipitiya Road, Battaramulla', phone: '0766 209 739' },
  { id: 'colombo-03', name: 'Colombo 03 (Head Office)', address: '418 Galle Road, Colombo 03', phone: '0766 209 429' },
  { id: 'galle', name: 'Galle', address: 'Wakwella Road, Galle', phone: '0772 663 593' },
  { id: 'kalutara', name: 'Kalutara', address: 'Galle Road, Kalutara', phone: '0766 677 261' },
  { id: 'kandy', name: 'Kandy', address: 'Dalada Veediya, Kandy', phone: '0766 209 045' },
  { id: 'kiribathgoda', name: 'Kiribathgoda', address: 'Kandy Road, Kiribathgoda', phone: '0766 209 171' },
  { id: 'matara', name: 'Matara', address: 'Anagarika Dharmapala Mawatha, Matara', phone: '076 076 4236' },
  { id: 'moratuwa', name: 'Moratuwa', address: 'Galle Road, Moratuwa', phone: '0763 434 152' },
  { id: 'negombo', name: 'Negombo', address: 'Main Street, Negombo', phone: '0766 209 734' },
  { id: 'nugegoda', name: 'Nugegoda', address: 'High Level Road, Nugegoda', phone: '0766 209 594' },
].map(b => ({ ...b, hours: HOURS, tel: b.phone.replace(/\s/g, ''), wa: '94' + b.phone.replace(/\s/g, '').replace(/^0/, '') }));
const branch = {
  list: BRANCHES,
  id: () => get(KEYS.branch, ''),
  current: () => BRANCHES.find(b => b.id === branch.id()) || null,
  choose: (id) => set(KEYS.branch, id),
};

// ---------- demo account (no server: name and email only, never a password) ----------
const user = {
  get: () => get(KEYS.user, null),
  signIn: (u) => set(KEYS.user, { name: u.name, email: u.email, since: u.since || new Date().toISOString() }),
  signOut: () => set(KEYS.user, null),
  addresses: () => get(KEYS.addr, []),
  saveAddresses: (l) => set(KEYS.addr, l),
};

const cookie = { get: () => get(KEYS.cookie, null), set: (v) => set(KEYS.cookie, v) };

// ---------- spec facts read from titles (the snapshot has no spec fields) ----------
const KIND = { 'bags-cases': 'Bags and cases', nas: 'NAS storage', 'nas-hdd': 'NAS hard drives', 'data-cables': 'Data cables', 'monitor-arm': 'Monitor arms', 'smart-watch': 'Smart watches', 'pos-accessories': 'POS accessories', 'pos-printers': 'POS printers', 'cash-counting-machine': 'Cash counting machines', 'touch-terminal': 'Touch terminals' };
const kindOf = (slug) => KIND[slug] || slug.replace(/-/g, ' ').replace(/^./, c => c.toUpperCase());
const T = (p) => `${p.title} ${p.long_title || ''}`.replace(/[–—]/g, '-');
const top = (p) => p.categories.find(c => !c.includes('/') && c !== 'best-seller' && c !== 'black-friday-sale-2026') || '';
const has = (p, slug) => p.categories.includes(slug);
const first = (s, ...res) => { for (const r of res) { const m = s.match(r); if (m) return m; } return null; };

function warranty(s) {
  const m = first(s, /(\d)[\s-]*(?:year|yr)s?\b/i, /(\d)\s*YW\b/i, /\((\d)Y\)/i);
  return m ? `${m[1]} ${m[1] === '1' ? 'year' : 'years'}` : '';
}
function laptopProcessor(s) {
  let m;
  if ((m = s.match(/Core\s*(?:™\s*)?Ultra\s*([3579])/i))) return `Intel Core Ultra ${m[1]}`;
  if ((m = s.match(/Core\s*(?:™\s*)?i([3579])/i))) return `Intel Core i${m[1]}`;
  if ((m = s.match(/Core\s*(?:™\s*)?([3579])[\s-]*\d{3}/i))) return `Intel Core ${m[1]}`;
  if ((m = s.match(/Core\s*(?:™\s*)?([3579])\b/i))) return `Intel Core ${m[1]}`;
  if ((m = s.match(/Ryzen\s*(?:™\s*)?([3579])/i))) return `AMD Ryzen ${m[1]}`;
  if (/Celeron|Pentium|N\d{3}\b/i.test(s)) return 'Intel Celeron / N-series';
  if (/Snapdragon/i.test(s)) return 'Snapdragon';
  return '';
}
function gb(n, u) { return u.toUpperCase() === 'TB' ? `${n} TB` : `${n} GB`; }
function laptopRam(s) {
  let m = first(s, /(\d{1,2})\s?GB\s*(?:\(\d+GB\s*\+\s*\d+GB\)\s*)?(?:LP)?DDR\d/i, /(\d{1,2})\s?GB\s*(?:Unified\s*)?RAM/i, /\b(8|12|16|24|32|64)\s?GB\b(?!\s*(?:SSD|NVMe|PCIe|eMMC))/i);
  return m ? `${m[1]} GB` : '';
}
function laptopStorage(s) {
  let m = first(s, /(\d{3,4}|\d)\s?(GB|TB)\s*(?:PCIe[\w\s]*|NVMe[\w\s]*|M\.2\s*)?(?:SSD|NVMe|eMMC)/i, /(\d{3,4})\s?(GB)?\s?SSD/i, /(\d)\s?(TB)\b/i);
  if (!m) return '';
  const n = +m[1], u = (m[2] || (n <= 4 ? 'TB' : 'GB'));
  return gb(n, u);
}
function inches(s) {
  const m = first(s, /(\d{2}(?:\.\d)?)\s?(?:["”″']{1,2}|inch|-inch|in\b)/i);
  return m ? `${(+m[1]).toString()}"` : '';
}
function graphics(s) {
  const m = s.match(/RTX\s?(\d{4})/i) || s.match(/GTX\s?(\d{4})/i);
  return m ? `NVIDIA ${/RTX/i.test(m[0]) ? 'RTX' : 'GTX'} ${m[1]}` : 'Integrated';
}

// Filter definitions per top category: key, label. `specs(p)` returns { key: value } (blank = unknown).
const FILTERS = {
  laptops: [['processor', 'Processor'], ['ram', 'Memory (RAM)'], ['storage', 'Storage'], ['screen', 'Screen size'], ['graphics', 'Graphics'], ['warranty', 'Warranty']],
  'monitors-displays': [['size', 'Screen size'], ['refresh', 'Refresh rate'], ['resolution', 'Resolution'], ['panel', 'Panel type']],
  printers: [['technology', 'Print technology'], ['wireless', 'Connectivity']],
  'toner-cartridges': [['kind', 'Type'], ['colour', 'Colour']],
  'air-conditioners': [['btu', 'Capacity (BTU)'], ['inverter', 'Inverter']],
  'pos-products': [['kind', 'Type']],
  'computer-accessories': [['kind', 'Type']],
};

function specs(p) {
  const s = T(p), t = top(p), o = {};
  if (t === 'laptops') {
    Object.assign(o, { processor: laptopProcessor(s), ram: laptopRam(s), storage: laptopStorage(s), screen: inches(s), graphics: graphics(s), warranty: warranty(s) });
  } else if (t === 'monitors-displays') {
    const hz = s.match(/(\d{2,3})\s?Hz/i);
    const res = /4K|UHD|2160/i.test(s) ? '4K UHD' : /QHD|2K|1440|WQHD/i.test(s) ? 'QHD' : /FHD|Full\s?HD|1080/i.test(s) ? 'Full HD' : /WUXGA|1920\s?[x×]\s?1200/i.test(s) ? 'WUXGA' : '';
    const panel = /OLED/i.test(s) ? 'OLED' : /\bIPS\b/i.test(s) ? 'IPS' : /\bVA\b/i.test(s) ? 'VA' : /\bTN\b/i.test(s) ? 'TN' : '';
    Object.assign(o, { size: inches(s), refresh: hz ? `${hz[1]} Hz` : '', resolution: res, panel, warranty: warranty(s) });
  } else if (t === 'printers') {
    const tech = has(p, 'printers/ink-tank-printer') ? 'Ink tank' : has(p, 'printers/inkjet-printers') ? 'Inkjet' : has(p, 'printers/laser-printers') ? 'Laser' : has(p, 'printers/dot-matrix-printer') ? 'Dot matrix' : has(p, 'printers/large-format-plotters') ? 'Large format'
      : (has(p, 'printers/bill-printer') || has(p, 'printers/mobile-bill-printer') || has(p, 'printers/label-printer')) ? 'Thermal / label' : has(p, 'printers/canon-maxify') ? 'Ink tank' : '';
    Object.assign(o, { technology: tech, wireless: /Wi-?Fi|Wireless|Bluetooth/i.test(s) ? 'Wireless' : 'USB / wired', warranty: warranty(s) });
  } else if (t === 'toner-cartridges') {
    const colour = /Multi\s?pack|Combo|Full Set|CMYK|4\s?colo/i.test(s) ? 'Multipack' : /Black|\bBK\b/i.test(s) ? 'Black' : /Cyan/i.test(s) ? 'Cyan' : /Magenta/i.test(s) ? 'Magenta' : /Yellow/i.test(s) ? 'Yellow' : '';
    const kind = has(p, 'toner-cartridges/toners') ? 'Toner' : has(p, 'toner-cartridges/ink-bottles') ? 'Ink bottle' : /Cartridge/i.test(s) ? 'Ink cartridge' : '';
    Object.assign(o, { kind, colour, warranty: warranty(s) });
  } else if (t === 'air-conditioners') {
    const b = s.match(/(\d{1,2}),?(\d{3})\s?BTU/i);
    Object.assign(o, { btu: b ? `${b[1]}${b[2]}`.replace(/(\d+)(\d{3})$/, '$1,$2') + ' BTU' : '', inverter: has(p, 'air-conditioners/inverter') ? 'Inverter' : has(p, 'air-conditioners/non-inverter') ? 'Non-inverter' : '' });
  } else if (t === 'pos-products') {
    const sub = p.categories.find(c => c.startsWith('pos-products/'));
    o.kind = sub ? kindOf(sub.split('/')[1]) : '';
  } else if (t === 'computer-accessories') {
    const sub = p.categories.find(c => c.startsWith('computer-accessories/'));
    o.kind = sub ? kindOf(sub.split('/')[1]) : '';
  }
  return o;
}

// Up to three short facts for the product card.
function cardFacts(p) {
  const s = specs(p), t = top(p);
  const pick = {
    laptops: ['processor', 'ram', 'storage'], 'monitors-displays': ['size', 'resolution', 'refresh'], printers: ['technology', 'wireless'],
    'toner-cartridges': ['kind', 'colour'], 'air-conditioners': ['btu', 'inverter'], 'pos-products': ['kind'], 'computer-accessories': ['kind'],
  }[t] || [];
  return pick.map(k => s[k]).filter(Boolean).slice(0, 3);
}


// ---------- smart search: typo repair, relevance ranking, recent searches ----------
const tokens = (s) => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
const editDist = (a, b) => {                       // Damerau-Levenshtein, tiny inputs only
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 2) return 9;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[m][n];
};
let vocab = null;
const vocabOf = (products) => {
  if (vocab) return vocab;
  vocab = new Map();
  products.forEach(p => new Set(tokens(p.title + ' ' + p.type + ' ' + p.brands.join(' '))).forEach(w => { if (w.length > 2) vocab.set(w, (vocab.get(w) || 0) + 1); }));
  return vocab;
};
const hay = (p) => (p.title + ' ' + p.long_title + ' ' + p.type + ' ' + p.brands.join(' ')).toLowerCase();
// Replace words that match nothing with the closest catalogue word ("lptop" -> "laptop").
function correct(products, q) {
  const v = vocabOf(products), words = q.toLowerCase().split(/\s+/).filter(Boolean);
  let changed = false;
  const out = words.map(w => {
    if (w.length < 4 || /\d/.test(w) || v.has(w) || products.some(p => hay(p).includes(w))) return w;
    const lim = w.length <= 5 ? 1 : 2;
    let best = null, bd = 9, bn = 0;
    v.forEach((n, c) => { const d = editDist(w, c); if (d <= lim && (d < bd || (d === bd && n > bn))) { best = c; bd = d; bn = n; } });
    if (best) { changed = true; return best; }
    return w;
  });
  return { q: out.join(' '), changed };
}
// Whole products first, accessories last: a title that starts with the word, or a product type that
// is the word, beats a "laptop bag" that only mentions it. In-stock wins ties.
function rank(list, q) {
  const words = tokens(q);
  const score = (p) => {
    const title = p.title.toLowerCase(), type = (p.type || '').toLowerCase();
    let s = 0;
    words.forEach(w => {
      const i = title.indexOf(w);
      if (i === 0) s += 6; else if (i > 0 && i < 24) s += 3; else if (i > 0) s += 1;
      if (type.split(/[^a-z0-9]+/).some(x => x.startsWith(w))) s += 4;
      if (p.brands.some(b => b.toLowerCase() === w)) s += 3;
    });
    if (/\b(bag|case|sleeve|stand|cover|skin|charger|adapter|cable|battery|keyboard|mouse)\b/.test(title) && !words.some(w => /bag|case|sleeve|stand|cover|charger|adapter|cable|battery|keyboard|mouse/.test(w))) s -= 5;
    return s + (p.in_stock ? 1 : 0);
  };
  return list.map(p => [score(p), p]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
}
const searches = {
  list() { return get('mcentre-a-searches', []); },
  add(q) { q = q.trim(); if (q.length < 2) return; set('mcentre-a-searches', [q, ...this.list().filter(x => x.toLowerCase() !== q.toLowerCase())].slice(0, 6)); },
  clear() { set('mcentre-a-searches', []); },
};

const memo = new WeakMap();
const specsOf = (p) => { if (!memo.has(p)) memo.set(p, specs(p)); return memo.get(p); };

return { wish, compare, MAX_COMPARE, branch, user, cookie, correct, rank, searches, FILTERS, specsOf, cardFacts, topCategory: top };
});
