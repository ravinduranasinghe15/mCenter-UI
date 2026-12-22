__mc.def('designs/l/wishlist.js', [], async function (__import, __meta) { 'use strict';
// Design L wish list: an ordered array of { id, price, addedAt } in localStorage
// (price = the price when the item was saved). Mirrors shared/cart.js: memory
// fallback when storage is blocked, broadcasts `wish:change`, wish.subscribe(fn).
const KEY = 'mcentre-l-wish';
let memory = [];

function read() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(v) ? v.filter(e => e && Number.isFinite(+e.id)) : [];
  } catch { return [...memory]; }
}
function write(items) {
  memory = items;
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage blocked: memory only */ }
  window.dispatchEvent(new CustomEvent('wish:change', { detail: items }));
}

const wish = {
  items: read,
  has: (id) => read().some(e => +e.id === +id),
  count: () => read().length,
  // Newest first, so the drawer shows the latest save on top.
  add(product) {
    const it = read();
    if (it.some(e => +e.id === product.id)) return;
    write([{ id: product.id, price: product.price ?? null, addedAt: Date.now() }, ...it]);
  },
  remove(id) { write(read().filter(e => +e.id !== +id)); },
  // Returns true when the product is now saved.
  toggle(product) { if (this.has(product.id)) { this.remove(product.id); return false; } this.add(product); return true; },
  clear() { write([]); },
  // [{ product, saved }] for ids that still exist in the snapshot
  lines(byId) { return read().map(saved => ({ product: byId.get(+saved.id), saved })).filter(l => l.product); },
  subscribe(fn) {
    window.addEventListener('wish:change', fn);
    window.addEventListener('storage', e => { if (e.key === KEY) fn(); });
  },
};
return { wish };
});
