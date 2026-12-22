__mc.def('shared/cart.js', [], async function (__import, __meta) { 'use strict';
// Demo cart shared by all designs: { productId: qty } in localStorage, so it
// survives page changes and design switches. Listen with cart.subscribe(fn).
const KEY = 'mcentre-cart';
let memory = {};

function read() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return { ...memory }; }
}
function write(items) {
  memory = items;
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage blocked: memory only */ }
  window.dispatchEvent(new CustomEvent('cart:change', { detail: items }));
}

const cart = {
  items: read,
  qty: (id) => read()[id] || 0,
  count: () => Object.values(read()).reduce((a, b) => a + b, 0),
  add(id, n = 1) { const it = read(); it[id] = Math.min(99, (it[id] || 0) + n); write(it); },
  set(id, n) { const it = read(); if (n > 0) it[id] = Math.min(99, n); else delete it[id]; write(it); },
  remove(id) { this.set(id, 0); },
  clear() { write({}); },
  // [{ product, qty }] for ids that still exist in the snapshot
  lines(byId) { return Object.entries(read()).map(([id, qty]) => ({ product: byId.get(+id), qty })).filter(l => l.product); },
  totals(byId) {
    return this.lines(byId).reduce((t, { product: p, qty }) => ({
      count: t.count + qty,
      subtotal: t.subtotal + (p.price || 0) * qty,
      savings: t.savings + (p.price_before && p.price ? p.price_before - p.price : 0) * qty,
    }), { count: 0, subtotal: 0, savings: 0 });
  },
  subscribe(fn) {
    window.addEventListener('cart:change', fn);
    window.addEventListener('storage', e => { if (e.key === KEY) fn(); });
  },
};
return { cart };
});
