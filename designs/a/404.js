__mc.main('designs/a/404.js', ["shared/store.js","designs/a/layout.js","designs/a/components.js"], async function (__import, __meta) { 'use strict';
// Design A, Round 4: page not found.
const { mountLayout } = __import('designs/a/layout.js');
const { $, icon, shopUrl } = __import('designs/a/components.js');
const ready = mountLayout('shop');
$('#pg').innerHTML = `<div class="empty empty--page"><span>${icon('search')}</span><h1>We can't find that page</h1>
  <p>The link may be old, or the page has moved. Try a search, or start from one of these.</p>
  <form class="e404" action="shop.html" role="search"><input name="q" type="search" placeholder="Search products" aria-label="Search products"><button class="btn btn--blue" type="submit">Search</button></form>
  <div class="e404__l"><a class="btn btn--white" href="index.html">Home</a><a class="btn btn--white" href="shop.html">All products</a><a class="btn btn--white" href="offers.html">Offers</a><a class="btn btn--white" href="branches.html">Branches</a><a class="btn btn--white" href="help.html">Help centre</a></div></div>`;
await ready;
return {};
});
