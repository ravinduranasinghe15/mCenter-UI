__mc.main('designs/c/offers.js', ["shared/store.js","designs/c/layout.js","designs/c/components.js","designs/c/features.js"], async function (__import, __meta) { 'use strict';
// Design C, Round 4: offers hub. Real discounts come from the catalogue; card offers, installments and
// vouchers have no data yet, so they show an honest "to be announced" state instead of invented terms.
const { esc, discountPct, buyable, inCategory } = __import('shared/store.js');
const { mountLayout } = __import('designs/c/layout.js');
const { $, icon, shopUrl, card, TINTS } = __import('designs/c/components.js');
const { topCategory } = __import('designs/c/features.js');

const ready = mountLayout('offers');
const root = $('#pg');
const store = await ready;
document.title = 'Offers and deals | mCentre';
const { products, categories } = store;

const live = buyable(products).filter(p => discountPct(p) >= 1);
const byTop = {};
live.forEach(p => { const t = topCategory(p); (byTop[t] ||= []).push(p); });
const tiles = Object.entries(byTop).map(([slug, list]) => ({ slug, name: store.catBySlug.get(slug)?.name || slug, n: list.length, max: Math.max(...list.map(discountPct)) }))
  .filter(t => t.name).sort((a, b) => b.max - a.max).slice(0, 8);
const campaigns = categories.filter(c => ['black-friday-sale-2026', 'best-seller'].includes(c.slug) && c.count);
const top = [...live].sort((a, b) => discountPct(b) - discountPct(a)).slice(0, 8);
const maxAll = top.length ? discountPct(top[0]) : 0;

root.innerHTML = `<div class="phead"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${icon('right')}<span aria-current="page">Offers</span></nav>
  <h1>Offers and deals <small class="phead__n">${live.length} products on sale</small></h1>
  <p class="phead__lead">Real price cuts from our catalogue, up to ${maxAll}% off right now.</p></div>
  <div class="ofr">
    <section aria-labelledby="o1"><h2 id="o1">Current campaigns</h2>
      <div class="ofr__tiles">${campaigns.map(c => `<a class="ofr__t ofr__t--blue" href="${shopUrl({ cat: c.slug })}"><b>${esc(c.name)}</b><span>${inCategory(products, c.slug).length} products</span></a>`).join('')}
        <a class="ofr__t ofr__t--yellow" href="${shopUrl({ sale: 1, sort: 'discount' })}"><b>All discounts</b><span>${live.length} products, biggest cut first</span></a></div></section>

    <section aria-labelledby="o2"><h2 id="o2">Deals by category</h2>
      <div class="ofr__tiles">${tiles.map(t => `<a class="ofr__t" href="${shopUrl({ cat: t.slug, sale: 1, sort: 'discount' })}"><b>${esc(t.name)}</b><span>Up to ${t.max}% off &middot; ${t.n} ${t.n === 1 ? 'product' : 'products'}</span></a>`).join('')}</div></section>

    <section aria-labelledby="o3"><div class="sec__head sec__head--tight"><h2 id="o3">Biggest discounts</h2><a class="more" href="${shopUrl({ sale: 1, sort: 'discount' })}">View all ${icon('go')}</a></div>
      <div class="grid">${top.map((p, i) => card(p, { tint: TINTS[i % TINTS.length] })).join('')}</div></section>

    <section aria-labelledby="o4"><h2 id="o4">Card offers, installments and vouchers</h2>
      <div class="ofr__tiles ofr__tiles--tbc">
        <div class="ofr__t ofr__t--tbc">${icon('percent')}<b>Installments</b><span>Pay in monthly installments on selected items. Plans and partner banks are to be announced.</span></div>
        <div class="ofr__t ofr__t--tbc">${icon('shield')}<b>Bank card offers</b><span>Card promotions will be listed here when they are active. None are running at the moment.</span></div>
        <div class="ofr__t ofr__t--tbc">${icon('check')}<b>Vouchers and promo codes</b><span>No public codes right now. If you have one, enter it in your cart.</span></div></div>
      <p class="fnote">These three are placeholders until mCentre confirms the programmes. Nothing here is a live offer.</p></section>
  </div>`;
return {};
});
