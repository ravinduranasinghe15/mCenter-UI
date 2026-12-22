__mc.def('designs/l/pdx.js', ["designs/l/features.js"], async function (__import, __meta) { 'use strict';
// Design L, Round 2: product-page helpers that need no server. Reviews and "notify me" requests are
// kept in localStorage (this browser only). Delivery charges are the published courier rates from the
// mCentre delivery policy; installment amounts are an even split and clearly marked indicative.
const { topCategory } = __import('designs/l/features.js');

const mem = {};
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return mem[k] ?? d; } };
const set = (k, v) => { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } window.dispatchEvent(new CustomEvent('c:change', { detail: k })); };

// ---------- reviews (demo: stored in this browser) ----------
const RK = 'mcentre-l-reviews';
const reviews = {
  list: (id) => (get(RK, {})[id] || []),
  add(id, r) { const all = get(RK, {}); all[id] = [{ ...r, date: new Date().toISOString() }, ...(all[id] || [])]; set(RK, all); },
  summary(id) {
    const l = reviews.list(id);
    const n = l.length, avg = n ? l.reduce((a, r) => a + r.rating, 0) / n : 0;
    const dist = [5, 4, 3, 2, 1].map(s => l.filter(r => r.rating === s).length);
    return { n, avg, dist };
  },
};

// ---------- notify me (demo) ----------
const NK = 'mcentre-l-notify';
const notify = {
  has: (id) => get(NK, []).some(x => x.id === id),
  add: (id, contact) => set(NK, [...get(NK, []).filter(x => x.id !== id), { id, contact }]),
  contact: (id) => (get(NK, []).find(x => x.id === id) || {}).contact || '',
};

// ---------- installments (indicative) ----------
const MIN_INSTALMENT = 20000;
function installments(price) {
  if (price == null || price < MIN_INSTALMENT) return null;
  return [12, 24].map(m => ({ months: m, each: Math.ceil(price / m / 10) * 10 }));
}

// ---------- delivery (rates from the delivery policy; first kg, then each extra kg) ----------
const DISTRICTS = ['Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar', 'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya'];
function deliveryZone(district) {
  if (district === 'Colombo') return { label: 'Colombo district', first: 125, extra: 70, note: 'Rs. 125 inside Colombo Municipal Council limits; Rs. 250 elsewhere in the Western Province.' };
  if (district === 'Gampaha' || district === 'Kalutara') return { label: 'Western Province', first: 250, extra: 125, note: '' };
  return { label: 'Other provinces', first: 500, extra: 250, note: '' };
}
function addWorkingDays(from, n) {
  const d = new Date(from);
  while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) n--; }
  return d;
}
const fmtDay = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
function deliveryWindow(from = new Date()) { return [fmtDay(addWorkingDays(from, 2)), fmtDay(addWorkingDays(from, 6))]; }
function pickupWindow(from = new Date()) { return [fmtDay(addWorkingDays(from, 1)), fmtDay(addWorkingDays(from, 2))]; }

// ---------- frequently bought together (simple rules, not sales data) ----------
// Returns up to 2 products that make sense with `p`; each rule says why.
function bundleFor(p, products, specsOf) {
  const t = topCategory(p), pool = products.filter(x => x.id !== p.id && x.in_stock && x.price != null);
  const bySub = (sub) => pool.filter(x => x.categories.includes(sub)).sort((a, b) => a.price - b.price);
  const pick = (list, n = 1, offset = 0) => list.slice(offset, offset + n);
  if (t === 'laptops') return { title: 'Frequently bought with laptops', items: [...pick(bySub('computer-accessories/bags-cases')), ...pick(bySub('computer-accessories/mouse'))].slice(0, 2) };
  if (t === 'printers') {
    const brand = p.brands[0];
    const supplies = pool.filter(x => x.categories.some(c => c.startsWith('toner-cartridges')) && x.brands.includes(brand)).sort((a, b) => a.price - b.price);
    return { title: `${brand ? brand[0].toUpperCase() + brand.slice(1) : 'Matching'} ink and toner (check your model)`, items: supplies.slice(0, 2), note: 'Compatibility is matched by brand only. Check the cartridge number for your printer model.' };
  }
  if (t === 'monitors-displays') return { title: 'Frequently bought with monitors', items: [...pick(bySub('computer-accessories/monitor-arm')), ...pick(bySub('computer-accessories/data-cables'))].slice(0, 2) };
  if (t === 'computer-accessories' || t === 'pos-products') return { title: 'You may also need', items: pick(pool.filter(x => topCategory(x) === t && x.brands.some(b => p.brands.includes(b))).sort((a, b) => a.price - b.price), 2) };
  return { title: '', items: [] };
}

return { reviews, notify, installments, MIN_INSTALMENT, DISTRICTS, deliveryZone, deliveryWindow, pickupWindow, bundleFor };
});
