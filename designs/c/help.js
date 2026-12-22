__mc.main('designs/c/help.js', ["shared/store.js","designs/c/layout.js","designs/c/components.js","designs/c/pdx.js"], async function (__import, __meta) { 'use strict';
// Design C, Round 4: one help centre with six sections (FAQ, delivery, returns, warranty, contact, quote).
// Only facts mCentre has published are stated as facts; everything else says "to be confirmed".
const { esc } = __import('shared/store.js');
const { mountLayout } = __import('designs/c/layout.js');
const { $, $$, icon } = __import('designs/c/components.js');

const ready = mountLayout('help');
const root = $('#pg');
await ready;
document.title = 'Help centre | mCentre';
const TBC = (what) => `<div class="pnote"><span>${icon('ext')}</span><p>${what} to be supplied by mCentre.<br><small>Placeholder in the prototype.</small></p></div>`;

const FAQ = [
  ['How long does delivery take?', 'Delivery is within Sri Lanka on working days. Orders paid with a Sri Lankan bank card usually arrive in 2 to 5 working days, and foreign-issued cards in 3 to 7. Timelines can change, for example around holidays.'],
  ['What does delivery cost?', 'Courier charges depend on weight and place. Inside Colombo Municipal limits it is Rs. 125 for the first kg and Rs. 70 for each extra kg; the rest of the Western Province is Rs. 250 and Rs. 125; other provinces are Rs. 500 and Rs. 250. Your cart shows an estimate once you choose a district.'],
  ['Can I collect my order from a branch?', 'Yes. Pickup is free at any of our 10 branches and is usually ready in 1 to 2 working days. We call you when it is ready. See the <a class="acc__link" href="branches.html">branches page</a> for addresses and hours.'],
  ['Can I cancel an order?', 'Once an order has been handed to the courier it cannot be cancelled. Before that, call us on 011 470 0210 as soon as you can.'],
  ['How do I track my order?', 'Use <a class="acc__link" href="account.html#track">Track an order</a> with your order number and the email you used.'],
  ['Which payment methods can I use?', 'Credit or debit card, bank transfer and cash on delivery are planned. The bank-transfer hold time and the cash-on-delivery limit are to be confirmed by mCentre.'],
  ['Do products come with a warranty?', 'Products are supplied with the manufacturer warranty. The length is shown on the product page when it is known. See <a class="acc__link" href="#warranty">Warranty</a>.'],
  ['Can I get a VAT or company invoice?', 'You can ask for one at checkout by ticking "I need a company or VAT invoice". How VAT is shown is to be confirmed by mCentre.'],
  ['How do I find the right ink or toner?', 'Use the <a class="acc__link" href="toner.html">ink and toner finder</a>. Check the cartridge number in your printer manual, or send us your printer model on WhatsApp.'],
  ['A product is out of stock. What can I do?', 'Open the product and use "Notify me", or ask us on WhatsApp whether it is due to arrive.'],
];

root.innerHTML = `<div class="phead"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${icon('right')}<span aria-current="page">Help centre</span></nav>
  <h1>Help centre</h1><p class="phead__lead">Answers about delivery, returns, warranty and how to reach us.</p></div>
  <div class="hlp">
    <nav class="hlp__nav" aria-label="Help sections">${[['faq', 'FAQ'], ['delivery', 'Delivery'], ['returns', 'Returns'], ['warranty', 'Warranty'], ['contact', 'Contact'], ['quote', 'Request a quote']].map(([k, l]) => `<a href="#${k}" data-s="${k}">${l}</a>`).join('')}</nav>
    <div class="hlp__main">
      <section id="faq" data-sec="faq"><h2>Frequently asked questions</h2>
        <label class="bnd__search"><span class="sr">Search the FAQ</span>${icon('search')}<input id="fq" type="search" placeholder="Search the FAQ, e.g. delivery" autocomplete="off"></label>
        <div id="fl">${FAQ.map(([q, a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
        <p class="bnd__none" id="fnone" hidden>No answer found. <a class="acc__link" href="#contact">Contact us</a> and we will help.</p></section>

      <section id="delivery" data-sec="delivery"><h2>Delivery policy</h2><div class="prose">
        <ul><li>Delivery is available within Sri Lanka only, on working days (not public, bank or mercantile holidays).</li>
        <li>Sri Lankan bank card orders: 2 to 5 working days. Foreign-issued cards: 3 to 7 working days. Timelines can change.</li>
        <li>Courier charges, first kg then each extra kg: Colombo Municipal limits Rs. 125 / Rs. 70; rest of the Western Province Rs. 250 / Rs. 125; all other provinces Rs. 500 / Rs. 250.</li>
        <li>Free pickup is available at all 10 branches, usually ready in 1 to 2 working days.</li>
        <li>Once an order is handed to the courier it cannot be cancelled.</li></ul></div></section>

      <section id="returns" data-sec="returns"><h2>Returns and replacements</h2>${TBC('Return and replacement terms, the return window and the refund method are')}</section>

      <section id="warranty" data-sec="warranty"><h2>Warranty</h2><div class="prose">
        <ul><li>Products are supplied with the manufacturer warranty. The period (for example 2 years on many laptops) is shown on the product page when known.</li>
        <li>Keep your invoice: it is needed for any warranty claim.</li></ul></div>${TBC('Warranty claim steps and the list of service-enabled branches are')}</section>

      <section id="contact" data-sec="contact"><h2>Contact us</h2>
        <div class="hlp__cards">
          <a class="hlp__c" href="tel:0114700210">${icon('phone')}<b>Sales and orders</b><span>011 470 0210</span></a>
          <a class="hlp__c" href="tel:0114700200">${icon('phone')}<b>Head office</b><span>011 470 0200</span></a>
          <a class="hlp__c" href="https://wa.me/94762515921" target="_blank" rel="noopener">${icon('chat')}<b>WhatsApp</b><span>076 251 5921</span></a>
          <a class="hlp__c" href="mailto:websales1@metropolitan.lk">${icon('ext')}<b>Email</b><span>websales1@metropolitan.lk</span></a>
        </div><p class="fnote">Opening hours for the phone lines are to be confirmed. Branch hours are on the <a class="acc__link" href="branches.html">branches page</a>.</p></section>

      <section id="quote" data-sec="quote"><h2>Request a quote</h2>
        <p>Buying for a business, or need a price for a larger order, POS, photocopiers or interactive displays? Tell us what you need.</p>
        <form class="qf" id="qf" novalidate>
          <div class="arow"><div class="afld"><label for="qn">Name</label><input id="qn" autocomplete="name"><span class="err" id="qnE" role="alert"></span></div>
            <div class="afld"><label for="qc">Email or mobile</label><input id="qc" autocomplete="email"><span class="err" id="qcE" role="alert"></span></div></div>
          <div class="arow"><div class="afld"><label for="qo">Company <em>(optional)</em></label><input id="qo" autocomplete="organization"></div>
            <div class="afld"><label for="qq">Quantity</label><input id="qq" type="number" min="1" value="1"></div></div>
          <div class="afld"><label for="qd">What do you need?</label><textarea id="qd" rows="4" placeholder="Products, models, delivery place"></textarea><span class="err" id="qdE" role="alert"></span></div>
          <button class="btn btn--blue" type="submit">Send request</button>
          <p class="fnote" id="qout" aria-live="polite">Demo only: nothing is sent.</p></form></section>
    </div>
  </div>`;

// FAQ search
$('#fq').addEventListener('input', e => {
  const v = e.target.value.trim().toLowerCase(); let n = 0;
  $$('.faq').forEach(d => { const m = !v || d.textContent.toLowerCase().includes(v); d.hidden = !m; if (m) n++; if (v && m) d.open = true; });
  $('#fnone').hidden = n > 0;
});
// quote form
$('#qf').addEventListener('submit', e => {
  e.preventDefault();
  const n = $('#qn').value.trim(), c = $('#qc').value.trim(), d = $('#qd').value.trim();
  const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c) || /^(?:\+?94|0)\s?7\d[\s-]?\d{3}[\s-]?\d{4}$/.test(c);
  $('#qnE').textContent = n ? '' : 'Enter your name.';
  $('#qcE').textContent = ok ? '' : 'Enter a valid email or Sri Lankan mobile number.';
  $('#qdE').textContent = d.length >= 5 ? '' : 'Tell us what you need.';
  if (!n || !ok || d.length < 5) return;
  $('#qout').textContent = `Thanks ${n.split(' ')[0]}. In the live site our sales team would reply to ${c}. Demo only: nothing was sent.`;
});
// highlight the section in view
const mark = () => { const h = location.hash.slice(1) || 'faq'; $$('.hlp__nav a').forEach(a => a.classList.toggle('is-on', a.dataset.s === h)); };
addEventListener('hashchange', mark); mark();
if (location.hash) setTimeout(() => $(location.hash)?.scrollIntoView(), 50);
return {};
});
