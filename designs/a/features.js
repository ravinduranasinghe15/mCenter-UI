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


// ---------- assistant engine (rule-based, answers from the catalogue; not a language model) ----------
// reply(text, ctx) -> { text, products?: [], link?: {href,label}, links?: [], chips?: [], handoff?: true }
// ctx = { products, navCats, brands, S: { search, inCategory, buyable, discountPct }, branch }
const STOP = new Set('a an the i me my we you your for to of in on at is are do does can could would should want need looking look find show get buy some any with and or please have has there what which where how much cost price cheap cheapest best good new under below within less than max upto up about around good ok'.split(' '));
const money = (s, unit) => { const n = parseFloat(String(s).replace(/,/g, '')); if (isNaN(n)) return null; const u = (unit || '').toLowerCase(); return Math.round(n * (u === 'k' ? 1e3 : u === 'm' ? 1e6 : u === 'lakh' || u === 'lakhs' ? 1e5 : 1)); };
function parseBudget(t) {
  let m = t.match(/(?:between|from)\s*(?:rs\.?|lkr)?\s*([\d.,]+)\s*(k|m|lakhs?)?\s*(?:and|to|-)\s*(?:rs\.?|lkr)?\s*([\d.,]+)\s*(k|m|lakhs?)?/i);
  if (m) return { min: money(m[1], m[2] || m[4]), max: money(m[3], m[4]) };
  m = t.match(/(?:under|below|less than|within|max(?:imum)?|up to|upto|budget(?: is| of)?|<)\s*(?:rs\.?|lkr)?\s*([\d.,]+)\s*(k|m|lakhs?)?/i);
  if (m) return { min: null, max: money(m[1], m[2]) };
  m = t.match(/(?:rs\.?|lkr)\s*([\d.,]+)\s*(k|m|lakhs?)?/i) || t.match(/\b([\d.,]{2,})\s*(k|lakhs?)\b/i);
  if (m) return { min: null, max: money(m[1], m[2]) };
  return { min: null, max: null };
}
const rx = (t, re) => re.test(t);
function assist(raw, ctx) {
  const t = raw.toLowerCase().trim();
  const { products, navCats, brands, S, branch } = ctx;
  const WA = (q) => `https://wa.me/94762515921?text=${encodeURIComponent(`Hi mCentre, ${q}`)}`;
  const human = { handoff: true, link: { href: WA(`I need help with: "${raw.slice(0, 160)}"`), label: 'Continue on WhatsApp' } };
  if (!t) return { text: 'Type what you are looking for, for example "laptop under 150k".' };
  if (rx(t, /^(hi|hello|hey|good (morning|afternoon|evening)|ayubowan)\b/) && t.length < 25) return { text: 'Hello! I can help you find a product, check delivery, branches or warranty, or hand you to our team.', chips: true };
  if (rx(t, /^(thanks|thank you|thx|ok thanks|great)\b/)) return { text: 'You are welcome. Anything else I can look up?', chips: true };
  if (rx(t, /\b(human|person|agent|someone|staff|sales team|call me|speak to|talk to|whatsapp)\b/)) return { text: 'Our sales team can help directly. Call 011 470 0210 or continue on WhatsApp.', ...human, links: [{ href: 'tel:0114700210', label: 'Call 011 470 0210' }] };
  if (rx(t, /\b(track|tracking|where is my order|order status|my order)\b/)) return { text: 'You can track an order with your order number and email.', link: { href: 'account.html#track', label: 'Track an order' } };
  if (rx(t, /\b(branch|branches|store|showroom|pick ?up|collect|location|address|open|hours|near)\b/) && !rx(t, /\b(laptop|printer|monitor|toner|ink)\b/)) {
    const cur = branch && branch.current && branch.current();
    return { text: `We have 10 branches, with free pickup usually ready in 1 to 2 days.${cur ? ` Your chosen branch is ${cur.name}.` : ''}`, link: { href: 'branches.html', label: 'See branches and hours' } };
  }
  if (rx(t, /\b(deliver|delivery|shipping|ship|courier|how long)\b/)) return { text: 'We deliver island-wide in 2 to 6 working days. The delivery charge starts from Rs. 125 and the final charge depends on weight and district. Free pickup is available at our branches.', link: { href: 'help.html#delivery', label: 'Delivery details' } };
  if (rx(t, /\b(return|refund|exchange|replace|money back)\b/)) return { text: 'Return and refund terms are still to be confirmed by mCentre, so I cannot quote them yet. Our team can tell you today.', link: { href: 'help.html#returns', label: 'Returns page' }, ...human };
  if (rx(t, /\b(warranty|guarantee|repair|service cent)/)) return { text: 'Every product carries the manufacturer warranty. The steps for making a claim are to be confirmed by mCentre.', link: { href: 'help.html#warranty', label: 'Warranty page' } };
  if (rx(t, /\b(pay|payment|card|visa|master|amex|bank transfer|cash on delivery|cod|install?ment|koko|credit)\b/)) return { text: 'Planned payment methods are credit or debit card, bank transfer and cash on delivery. Installment plans, card offers and limits are to be confirmed by mCentre.', link: { href: 'help.html#faq', label: 'Payment FAQ' } };
  if (rx(t, /\b(vat|invoice|receipt)\b/)) return { text: 'You can ask for a company or VAT invoice at checkout. How VAT is shown is to be confirmed by mCentre.' };
  if (rx(t, /\b(quote|bulk|corporate|business|company|tender)\b/)) return { text: 'For business orders you can ask for a quote and our team will reply.', link: { href: 'help.html#quote', label: 'Request a quote' } };
  if (rx(t, /\b(compare|comparison)\b/) && !rx(t, /\b(laptop|printer|monitor)\b/)) return { text: 'Add up to 4 products with the compare icon on any product card, then open the compare page.', link: { href: 'compare.html', label: 'Open compare' } };
  if (rx(t, /\b(toner|ink|cartridge)s?\b/) && rx(t, /\b(for|my|fit|compatible|model)\b/)) return { text: 'Tell the finder your printer brand and model and it lists the toner or ink that fits.', link: { href: 'toner.html', label: 'Find ink or toner' } };

  // ---- product search ----
  const { min, max } = parseBudget(t);
  const words = t.replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w) && !/^\d/.test(w) && !/^(k|lakh|lakhs|rs|lkr)$/.test(w));
  const catHit = navCats.find(c => { const n = c.name.toLowerCase(); return words.some(w => w.length > 2 && (n.includes(w) || (w.length > 3 && w.startsWith(n.slice(0, Math.max(4, n.length - 2)))))); })
    || (rx(t, /\b(tv|tvs|television)\b/) ? navCats.find(c => c.slug === 'televisions') : null)
    || (rx(t, /\b(ac|aircon|air con)\b/) ? navCats.find(c => c.slug === 'air-conditioners') : null)
    || (rx(t, /\b(pos|bill printer|barcode|receipt)\b/) ? navCats.find(c => c.slug === 'pos-products') : null);
  const brandHit = brands.filter(b => words.includes(b.name.toLowerCase()) || words.includes(b.slug));
  const rest = words.filter(w => !brandHit.some(b => b.name.toLowerCase() === w || b.slug === w) && !(catHit && catHit.name.toLowerCase().includes(w)));
  let pool = catHit ? S.inCategory(products, catHit.slug) : products;
  if (brandHit.length) pool = pool.filter(p => p.brands.some(b => brandHit.some(h => h.slug === b)));
  let terms = rest.slice();
  let hits = S.buyable(pool);
  const apply = (ts) => hits.filter(p => { const h = (p.title + ' ' + p.type).toLowerCase(); return ts.every(w => h.includes(w)); });
  let list = apply(terms);
  while (!list.length && terms.length) { terms.pop(); list = apply(terms); }
  if (!catHit && !brandHit.length && !terms.length) return { text: 'I could not tell what you are looking for. Try a product, a brand or a budget, or ask our team.', chips: true, ...human };
  if (!catHit && !brandHit.length && !list.length) return { text: `I could not find "${raw.slice(0, 60)}". Check the spelling, or ask our team.`, chips: true, ...human };
  let inBudget = list.filter(p => (min == null || p.price >= min) && (max == null || p.price <= max));
  const budgetMiss = (min != null || max != null) && !inBudget.length && list.length;
  if (!budgetMiss) list = inBudget;
  list = [...list].sort(budgetMiss ? (a, b) => a.price - b.price : max != null ? (a, b) => b.price - a.price : (a, b) => S.discountPct(b) - S.discountPct(a) || b.id - a.id);
  const q = new URLSearchParams();
  if (catHit) q.set('cat', catHit.slug);
  if (brandHit.length) q.set('brand', brandHit.map(b => b.slug).join(','));
  if (terms.length && !(catHit && terms.every(w => /^(tv|tvs|ac|ups)$/.test(w)))) q.set('q', terms.join(' '));
  if (!budgetMiss && min != null) q.set('min', min);
  if (!budgetMiss && max != null) q.set('max', max);
  const label = [brandHit.map(b => b.name).join(' / '), catHit ? catHit.name.toLowerCase() : terms.join(' ')].filter(Boolean).join(' ');
  const price = (n) => 'Rs. ' + n.toLocaleString('en-US');
  const range = min != null && max != null ? ` between ${price(min)} and ${price(max)}` : max != null ? ` under ${price(max)}` : min != null ? ` from ${price(min)}` : '';
  if (!list.length) return { text: `I found no in-stock ${label}${range}.`, link: { href: 'shop.html' + (q.toString() ? '?' + q : ''), label: 'Browse the range' }, ...human };
  const note = budgetMiss ? ` Nothing is priced${range}; the cheapest start at ${price(list[0].price)}.` : '';
  return { text: `${list.length === 1 ? 'Here is 1' : `Here are ${Math.min(3, list.length)} of ${list.length}`} in-stock ${label}${range}.${note}`, products: list.slice(0, 3), link: { href: 'shop.html?' + q, label: `See all ${list.length}` } };
}

const memo = new WeakMap();
const specsOf = (p) => { if (!memo.has(p)) memo.set(p, specs(p)); return memo.get(p); };

return { assist, wish, compare, MAX_COMPARE, branch, user, cookie, correct, rank, searches, FILTERS, specsOf, cardFacts, topCategory: top };
});
