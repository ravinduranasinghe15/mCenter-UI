__mc.main('designs/c/branches.js', ["shared/store.js","designs/c/layout.js","designs/c/components.js","designs/c/features.js"], async function (__import, __meta) { 'use strict';
// Design C, Round 4: the 10 branches. Addresses and phone numbers are the ones already in features.js.
// There is no map or coordinates in the data, so "nearest" is a search box and Directions opens Google Maps.
const { esc } = __import('shared/store.js');
const { mountLayout } = __import('designs/c/layout.js');
const { $, $$, icon } = __import('designs/c/components.js');
const { branch } = __import('designs/c/features.js');

const ready = mountLayout('branches');
const root = $('#pg');

// Hours as listed: Mon to Fri 9am to 6pm, Sat 9am to 5pm. Sunday is not listed, so it shows as closed.
function openNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(now);
  const get = (t) => parts.find(p => p.type === t).value;
  const day = get('weekday'), mins = (+get('hour') % 24) * 60 + +get('minute');
  const hours = { Mon: [9, 18], Tue: [9, 18], Wed: [9, 18], Thu: [9, 18], Fri: [9, 18], Sat: [9, 17] }[day];
  if (!hours) return { open: false, text: 'Closed today' };
  if (mins >= hours[0] * 60 && mins < hours[1] * 60) return { open: true, text: `Open now, until ${hours[1] > 12 ? hours[1] - 12 : hours[1]}pm` };
  return { open: false, text: mins < hours[0] * 60 ? 'Opens at 9am' : 'Closed now' };
}

function draw(q = '') {
  const st = openNow(), cur = branch.id(), v = q.trim().toLowerCase();
  const list = branch.list.filter(b => !v || (b.name + ' ' + b.address).toLowerCase().includes(v));
  $('#bgrid').innerHTML = list.map(b => `<article class="bch ${b.id === cur ? 'is-mine' : ''}">
      <header><h2>${esc(b.name)}</h2><span class="bch__st ${st.open ? 'is-open' : ''}">${st.text}</span></header>
      <p class="bch__a">${icon('pin')}${esc(b.address)}</p>
      <p class="bch__h">${esc(b.hours)}</p>
      <div class="bch__b">
        <a class="btn btn--blue btn--sm" href="tel:${b.tel}">${icon('phone')}${esc(b.phone)}</a>
        <a class="btn btn--white btn--sm" href="https://wa.me/${b.wa}?text=${encodeURIComponent('Hi mCentre ' + b.name)}" target="_blank" rel="noopener">${icon('chat')}WhatsApp</a>
        <a class="btn btn--white btn--sm" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('mCentre ' + b.address)}" target="_blank" rel="noopener">${icon('ext')}Directions</a>
      </div>
      <button type="button" class="bch__pick" data-pick="${b.id}">${b.id === cur ? 'Your pickup branch' : 'Use for pickup'}</button></article>`).join('')
    || `<p class="bnd__none">No branch matches that. Try a town name, or <a class="acc__link" href="tel:0114700210">call 011 470 0210</a>.</p>`;
}

await ready;
document.title = 'Our branches | mCentre';
root.innerHTML = `<div class="phead"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${icon('right')}<span aria-current="page">Branches</span></nav>
  <h1>Our branches <small class="phead__n">${branch.list.length} locations</small></h1>
  <p class="phead__lead">Collect your order for free at any branch, usually within 1 to 2 working days. Call first to check stock: stock by branch is not shown online yet.</p></div>
  <div class="bnd"><div class="bnd__tools"><label class="bnd__search"><span class="sr">Find your nearest branch</span>${icon('search')}<input id="bq" type="search" placeholder="Type your town, e.g. Galle" autocomplete="off"></label></div>
  <div class="bch__grid" id="bgrid"></div>
  <p class="fnote">Map and distance sorting are not included in this prototype. Directions open in Google Maps.</p></div>`;
draw();
$('#bq').addEventListener('input', e => draw(e.target.value));
root.addEventListener('click', e => { const b = e.target.closest('[data-pick]'); if (b) { branch.choose(b.dataset.pick); draw($('#bq').value); } });
window.addEventListener('c:change', () => draw($('#bq')?.value || ''));
setInterval(() => draw($('#bq')?.value || ''), 60000);
return {};
});
