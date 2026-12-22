__mc.def('designs/a/cartx.js', ["designs/a/features.js","designs/a/pdx.js"], async function (__import, __meta) { 'use strict';
// Design A, Round 3: cart and checkout helpers shared by the cart drawer and the checkout page.
// Everything is mocked in this browser: promo codes, saved-for-later items and the delivery estimate.
const { topCategory } = __import('designs/a/features.js');
const { deliveryZone, DISTRICTS } = __import('designs/a/pdx.js');

const mem = {};
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return mem[k] ?? d; } };
const set = (k, v) => { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } window.dispatchEvent(new CustomEvent('c:change', { detail: k })); };

// ---------- promo code (prototype only: one demo code) ----------
const PK = 'mcentre-a-promo';
const DEMO = { code: 'DEMO5', pct: 5, label: '5% off (demo code)' };
const promo = {
  get: () => get(PK, null),
  apply(raw) {
    const code = String(raw || '').trim().toUpperCase();
    if (!code) return { ok: false, msg: 'Enter a promo code.' };
    if (code !== DEMO.code) return { ok: false, msg: 'That code is not valid.' };
    set(PK, DEMO.code); return { ok: true };
  },
  clear: () => set(PK, null),
  discount(subtotal) { return promo.get() === DEMO.code ? Math.round(subtotal * DEMO.pct / 100) : 0; },
  label: () => DEMO.label,
};

// ---------- save for later ----------
const SK = 'mcentre-a-later';
const later = {
  ids: () => get(SK, []),
  has: (id) => later.ids().includes(id),
  add: (id) => set(SK, [...new Set([...later.ids(), id])]),
  remove: (id) => set(SK, later.ids().filter(x => x !== id)),
};

// ---------- delivery estimate (policy rates; weight unknown so the first-kg rate is a minimum) ----------
const DK = 'mcentre-a-dist';
const dist = { get: () => get(DK, ''), set: (d) => set(DK, d) };
function estimate(district) {
  if (!district) return null;
  const z = deliveryZone(district);
  return { from: z.first, extra: z.extra, label: z.label, note: z.note };
}

// ---------- add-ons for the cart ----------
function addOns(inCart, products, byIdSet) {
  const tops = new Set(inCart.map(topCategory));
  const pool = products.filter(x => x.in_stock && x.price != null && !byIdSet.has(x.id));
  const pick = (cats, n) => pool.filter(x => x.categories.some(c => cats.includes(c))).sort((a, b) => a.price - b.price).slice(0, n);
  let list = [];
  if (tops.has('laptops')) list = pick(['computer-accessories/mouse', 'computer-accessories/bags-cases'], 2);
  else if (tops.has('printers')) list = pool.filter(x => topCategory(x) === 'toner-cartridges').sort((a, b) => a.price - b.price).slice(0, 2);
  else if (tops.has('monitors-displays')) list = pick(['computer-accessories/data-cables', 'computer-accessories/monitor-arm'], 2);
  return list;
}

// COD limit and bank-transfer hold time are business decisions: shown as "to be confirmed" in the UI.
return { promo, later, dist, estimate, addOns, DISTRICTS };
});
