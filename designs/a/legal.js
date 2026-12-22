__mc.main('designs/a/legal.js', ["shared/store.js","designs/a/layout.js","designs/a/components.js"], async function (__import, __meta) { 'use strict';
// Design A: About, Terms and Privacy. Only facts already on the site are stated; legal wording is left for mCentre to supply.
const { mountLayout } = __import('designs/a/layout.js');
const { $, icon } = __import('designs/a/components.js');
const ready = mountLayout('help');
const tbc = '<p class="tbc">The wording for this section is to be confirmed by mCentre. Nothing here is a legal commitment.</p>';
$('#pg').innerHTML = `<div class="legal"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${icon('right')}<span aria-current="page">About, terms and privacy</span></nav>
  <h1>About, terms and privacy</h1>
  <section id="about"><h2>About mCentre</h2>
    <p>mCentre is the online store of Metropolitan, selling IT products, printers, displays and office equipment with island-wide delivery and pickup from 10 branches.</p>
    <p>Questions? Call <a href="tel:0114700210">011 470 0210</a> or <a href="https://wa.me/94762515921" target="_blank" rel="noopener">message us on WhatsApp</a>. See also the <a href="branches.html">branches</a> and the <a href="help.html">help centre</a>.</p></section>
  <section id="terms"><h2>Terms and conditions</h2>${tbc}</section>
  <section id="privacy"><h2>Privacy policy</h2>
    <p>This prototype keeps your cart, wish list, compare list and chosen branch in your browser only. Forms such as sign-in, reviews and newsletter are demos: nothing is sent and passwords are never stored.</p>${tbc}</section></div>`;
document.title = 'About, terms and privacy | mCentre';
await ready;
if (location.hash) $(location.hash)?.scrollIntoView();
return {};
});
