__mc.main('designs/c/toner.js', ["shared/store.js","designs/c/layout.js","designs/c/components.js","designs/c/features.js"], async function (__import, __meta) { 'use strict';
// Design C, Round 4: find ink or toner. The catalogue has no printer-compatibility data, so the finder
// matches the brand, the supply type and the model or cartridge number against product titles. It says so.
const { esc } = __import('shared/store.js');
const { mountLayout } = __import('designs/c/layout.js');
const { $, $$, icon, card, TINTS, shopUrl } = __import('designs/c/components.js');
const { topCategory } = __import('designs/c/features.js');

const ready = mountLayout('toner');
const root = $('#pg');
const store = await ready;
document.title = 'Find ink and toner | mCentre';
const supplies = store.products.filter(p => p.categories.some(c => c === 'toner-cartridges' || c.startsWith('toner-cartridges/')));
// The catalogue brand is the cartridge maker (Canon, Quali Print). Shoppers think in printer brands, so
// the printer brand is read from the title ("... Toner Cartridge for HP"); Canon supplies are for Canon.
const PRINTERS = ['HP', 'Canon', 'Epson', 'Brother', 'Samsung', 'Xerox', 'Ricoh', 'Lexmark', 'Kyocera', 'Konica', 'Sharp', 'Pantum'];
const printerOf = (p) => { const s = p.title + ' ' + (p.long_title || ''); return PRINTERS.find(n => new RegExp('\\b' + n + '\\b', 'i').test(s)) || (p.brands.includes('canon') ? 'Canon' : ''); };
const brandNames = [...new Set(supplies.map(printerOf).filter(Boolean))].sort().map(n => ({ slug: n, name: n }));
const kind = (p) => /ink bottle|ink tank|bottle|refill/i.test(p.title) ? 'bottle' : /toner|drum|laser/i.test(p.title) ? 'toner' : /ink|cartridge|PG-|CL-/i.test(p.title) ? 'ink' : 'other';
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '');
const state = { brand: (new URLSearchParams(location.search).get('brand') || '').replace(/^./, c => c.toUpperCase()), kind: '', q: new URLSearchParams(location.search).get('q') || '' };

root.innerHTML = `<div class="phead"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${icon('right')}<span aria-current="page">Ink and toner finder</span></nav>
  <h1>Find ink and toner <small class="phead__n">${supplies.length} supplies</small></h1>
  <p class="phead__lead">Choose your printer brand, then type the cartridge number printed on your old cartridge, or your printer model.</p></div>
  <div class="tnr">
    <form class="tnr__f" id="tf" novalidate>
      <label class="field"><span>1. Printer brand it fits</span><select id="tb"><option value="">Any brand</option>${brandNames.map(b => `<option value="${b.slug}" ${b.slug === state.brand ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}</select></label>
      <label class="field"><span>2. Type</span><select id="tk"><option value="">Any type</option><option value="ink">Ink cartridge</option><option value="toner">Toner / drum</option><option value="bottle">Ink bottle</option></select></label>
      <label class="field tnr__q"><span>3. Cartridge number or printer model <em>(optional)</em></span><input id="tq" type="search" value="${esc(state.q)}" placeholder="e.g. PG-745, CF217A, 003" autocomplete="off"></label>
    </form>
    <p class="tnr__note">${icon('shield')}<span>Matches are by the number in the product name. Please check the cartridge number in your printer's manual before you buy, or <a class="acc__link" id="twa" href="https://wa.me/94762515921" target="_blank" rel="noopener">send us your printer model on WhatsApp</a>.</span></p>
    <p class="tnr__count" id="tc" aria-live="polite"></p>
    <div class="grid" id="tg"></div>
  </div>`;

function run() {
  state.brand = $('#tb').value; state.kind = $('#tk').value; state.q = $('#tq').value.trim();
  const tokens = state.q.split(/\s+/).map(norm).filter(Boolean);
  const list = supplies.filter(p => (!state.brand || printerOf(p) === state.brand) && (!state.kind || kind(p) === state.kind)
    && tokens.every(t => norm(p.title + ' ' + (p.long_title || '')).includes(t)))
    .sort((a, b) => (b.in_stock - a.in_stock) || (a.price || 0) - (b.price || 0));
  $('#tc').textContent = list.length ? `${list.length} ${list.length === 1 ? 'match' : 'matches'}${list.length > 24 ? ', showing the first 24' : ''}` : '';
  $('#tg').innerHTML = list.length ? list.slice(0, 24).map((p, i) => card(p, { tint: TINTS[i % TINTS.length] })).join('')
    : `<div class="empty empty--page"><span>${icon('search')}</span><h2>No match for that</h2><p>Check the number, remove a filter, or ask us: we can look it up for you.</p>
      <a class="btn btn--blue" href="https://wa.me/94762515921?text=${encodeURIComponent('Hi mCentre, I need ink or toner for my printer: ' + state.q)}" target="_blank" rel="noopener">${icon('chat')}Ask on WhatsApp</a>
      <a class="btn btn--white" href="${shopUrl({ cat: 'toner-cartridges' })}">Browse all supplies</a></div>`;
}
$('#tf').addEventListener('input', run);
$('#tf').addEventListener('submit', e => e.preventDefault());
run();
return {};
});
