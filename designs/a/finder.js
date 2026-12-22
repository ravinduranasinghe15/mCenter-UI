__mc.def('designs/a/finder.js', ["shared/store.js","designs/a/components.js"], async function (__import, __meta) { 'use strict';
// Design A signature feature: "Help me choose" product finder.
// A three-step wizard (category, budget, brand) in a modal sheet. Every count is
// applyFilters() on the real snapshot, so the number on the final button is the
// number shop.html shows when it opens with the same query string.
const { rs, img, esc, inCategory, applyFilters, writeFilters, readFilters, SPECIAL } = __import('shared/store.js');
const { $, $$, icon, productUrl, TINTS } = __import('designs/a/components.js');

const STEPS = ['Category', 'Budget', 'Brand'];
const TITLES = ['What are you shopping for?', 'What’s your budget?', 'Any preferred brand?'];
const LEADS = [
  'Pick a type of product. Categories with sub-types let you narrow it down.',
  'Price bands come from the real prices in this category.',
  'Choose one or more brands, or leave it open.',
];

let store, el, step = 0, s, returnTo = null;
const blank = () => ({ cat: '', top: '', q: '', brands: [], min: null, max: null, stock: false, sale: false, sort: 'featured', page: 1 });
const count = (patch = {}) => applyFilters(store.products, { ...s, ...patch }).length;
const plural = (n, w = 'product') => `${n} ${w}${n === 1 ? '' : 's'}`;
const catName = (slug) => store.catBySlug.get(slug)?.name || slug;

// Two significant figures: 24,990 -> 25,000; 187,450 -> 190,000.
const nice = (x) => { const r = 10 ** Math.max(2, Math.floor(Math.log10(x)) - 1); return Math.round(x / r) * r; };

// Representative photo: the in-stock, priced product with the most gallery images.
function photo(slug) {
  const ps = inCategory(store.products, slug);
  const pick = [...ps].sort((a, b) => (b.in_stock && b.price != null) - (a.in_stock && a.price != null) || b.images.length - a.images.length || b.id - a.id)[0];
  return pick ? img(pick.image) : '';
}

// Quartiles of the category's real prices, rounded, as non-empty bands.
function bands() {
  const prices = inCategory(store.products, s.cat).map(p => p.price).filter(p => p != null).sort((a, b) => a - b);
  if (prices.length < 2) return [];
  const lo = prices[0], hi = prices[prices.length - 1];
  const cuts = [...new Set([.25, .5, .75].map(q => nice(prices[Math.floor(q * (prices.length - 1))])))].filter(c => c > lo && c < hi);
  if (!cuts.length) return [];
  return [[null, cuts[0]], ...cuts.slice(1).map((c, i) => [cuts[i], c]), [cuts[cuts.length - 1], null]];
}
const bandLabel = ([lo, hi]) => lo == null ? `Under ${rs(hi)}` : hi == null ? `${rs(lo)} and up` : `${rs(lo)} to ${rs(hi).replace('Rs. ', '')}`;

// ---------- markup ----------
function shell() {
  return `<div class="fd" id="finder" hidden>
  <div class="fd__box" role="dialog" aria-modal="true" aria-labelledby="fdTitle">
    <div class="fd__head">
      <ol class="fd__steps" id="fdSteps"></ol>
      <button type="button" class="rbtn" data-fd-close aria-label="Close product finder">${icon('close')}</button>
    </div>
    <div class="fd__body" id="fdBody"></div>
    <div class="fd__foot" id="fdFoot"></div>
  </div></div>`;
}

function stepsBar() {
  return STEPS.map((l, i) => `<li><button type="button" data-key="step-${i}" data-step-to="${i}" class="${i === step ? 'is-on' : i < step ? 'is-done' : ''}"
    ${i === step ? 'aria-current="step"' : ''} ${i > 0 && !s.cat ? 'disabled' : ''}><span>${i < step ? icon('check') : i + 1}</span>${l}</button></li>`).join('');
}

function stepCategory() {
  const tiles = store.navCats.map(c => ({ c, n: inCategory(store.products, c.slug).length })).filter(x => x.n);
  const node = store.navCats.find(c => c.slug === s.top);
  const kids = node ? node.children.map(k => ({ k, n: inCategory(store.products, k.slug).length })).filter(x => x.n) : [];
  return `<div class="fd__tiles" role="group" aria-label="Product categories">${tiles.map(({ c, n }, i) => `<button type="button" class="fd__tile ${s.top === c.slug ? 'is-on' : ''}" data-key="cat-${c.slug}" data-top="${c.slug}" aria-pressed="${s.top === c.slug}">
      <span class="fd__media t-${TINTS[i % TINTS.length]}"><img src="${photo(c.slug)}" alt="" loading="lazy"></span>
      <b>${esc(c.name)}</b><small>${plural(n)}</small><i class="fd__tick">${icon('check')}</i></button>`).join('')}</div>
    ${kids.length > 1 ? `<div class="fd__refine" id="fdRefine"><h3>Narrow down ${esc(node.name.toLowerCase())}</h3><div class="fd__pills">
      <button type="button" class="fd__pill ${s.cat === node.slug ? 'is-on' : ''}" data-key="sub-all" data-sub="${node.slug}" aria-pressed="${s.cat === node.slug}">All ${esc(node.name)}<small>${inCategory(store.products, node.slug).length}</small></button>
      ${kids.map(({ k, n }) => `<button type="button" class="fd__pill ${s.cat === k.slug ? 'is-on' : ''}" data-key="sub-${k.slug}" data-sub="${k.slug}" aria-pressed="${s.cat === k.slug}">${esc(k.name)}<small>${n}</small></button>`).join('')}
    </div></div>` : ''}`;
}

function stepBudget() {
  const bs = bands();
  const anyOn = s.min == null && s.max == null;
  const priced = inCategory(store.products, s.cat).map(p => p.price).filter(p => p != null);
  const opt = (key, label, lo, hi, on) => {
    const n = count({ min: lo, max: hi });
    return `<button type="button" class="fd__opt ${on ? 'is-on' : ''}" data-key="${key}" data-band="${lo ?? ''}-${hi ?? ''}" aria-pressed="${on}" ${n || on ? '' : 'disabled'}>
      <i class="fd__radio"></i><span><b>${label}</b><small>${n ? plural(n) : 'No matches'}</small></span></button>`;
  };
  const sw = (k, label) => {
    const n = count({ [k]: true });
    return `<button type="button" class="fd__switch" role="switch" aria-checked="${s[k]}" data-key="flag-${k}" data-flag="${k}" ${n || s[k] ? '' : 'disabled'}>
      <i class="switch"></i>${label}<small>${n}</small></button>`;
  };
  return `${priced.length ? `<p class="fd__note">Prices in ${esc(catName(s.cat))} run from <b>${rs(Math.min(...priced))}</b> to <b>${rs(Math.max(...priced))}</b>.</p>` : ''}
    <div class="fd__opts" role="group" aria-label="Budget">${opt('band-any', 'Any budget', null, null, anyOn)}${bs.map(([lo, hi]) => opt(`band-${lo}-${hi}`, bandLabel([lo, hi]), lo, hi, s.min === lo && s.max === hi)).join('')}</div>
    <div class="fd__switches" role="group" aria-label="Availability">${sw('stock', 'In stock only')}${sw('sale', 'On sale only')}</div>`;
}

function stepBrand() {
  const counts = new Map();
  applyFilters(store.products, s, { skip: 'brands' }).forEach(p => p.brands.forEach(b => counts.set(b, (counts.get(b) || 0) + 1)));
  s.brands.forEach(b => counts.has(b) || counts.set(b, 0));
  const list = [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const top = applyFilters(store.products, s).slice(0, 3);
  return `<div class="fd__pills fd__pills--lg" role="group" aria-label="Brands">
      <button type="button" class="fd__pill ${s.brands.length ? '' : 'is-on'}" data-key="brand-none" data-brand="" aria-pressed="${!s.brands.length}">No preference<small>${count({ brands: [] })}</small></button>
      ${list.map(([b, n]) => { const on = s.brands.includes(b); return `<button type="button" class="fd__pill ${on ? 'is-on' : ''}" data-key="brand-${b}" data-brand="${b}" aria-pressed="${on}" ${n || on ? '' : 'disabled'}>${esc(store.brandBySlug.get(b)?.name || b)}<small>${n}</small></button>`; }).join('')}
    </div>
    ${list.length ? '' : '<p class="fd__note">No brand information for this selection.</p>'}
    <div class="fd__preview"><h3>Top matches</h3><ul>${top.map((p, i) => `<li><a href="${productUrl(p)}">
      <span class="fd__thumb t-${TINTS[(i + 1) % TINTS.length]}"><img src="${img(p.image)}" alt="" loading="lazy"></span>
      <span class="fd__pt">${esc(p.title)}</span><b>${rs(p.price)}</b></a></li>`).join('')}</ul></div>`;
}

function render(focusHeading = false) {
  const key = el.contains(document.activeElement) ? document.activeElement.dataset.key : null;
  const n = count();
  $('#fdSteps').innerHTML = stepsBar();
  $('#fdBody').innerHTML = `<p class="kicker">Step ${step + 1} of 3</p><h2 id="fdTitle" tabindex="-1">${TITLES[step]}</h2><p class="fd__lead">${LEADS[step]}</p>
    ${[stepCategory, stepBudget, stepBrand][step]()}`;
  const last = step === 2;
  $('#fdFoot').innerHTML = `<p class="fd__count" aria-live="polite"><b>${n}</b> ${n === 1 ? 'product matches' : 'products match'}${s.cat ? ` in ${esc(catName(s.cat))}` : ''}</p>
    <div class="fd__nav">
      ${step ? `<button type="button" class="btn btn--line" data-key="back" data-fd-back>${icon('left')}Back</button>` : ''}
      ${last ? `<a class="btn btn--blue" data-key="go" href="shop.html${writeFilters(s)}">Show ${plural(n)} ${icon('arrow')}</a>`
        : `<button type="button" class="btn btn--blue" data-key="next" data-fd-next ${s.cat ? '' : 'disabled'}>${s.cat ? 'Next' : 'Pick a category'} ${icon('arrow')}</button>`}
    </div>`;
  if (focusHeading) { $('#fdBody').scrollTop = 0; $('#fdTitle').focus(); }
  else if (key) (el.querySelector(`[data-key="${CSS.escape(key)}"]:not(:disabled)`) || $('#fdTitle')).focus();
}

// ---------- state changes ----------
function setCat(slug, top) { s = { ...blank(), cat: slug, top: top || slug }; }
function go(n) { step = Math.max(0, Math.min(2, n)); render(true); }

function onClick(e) {
  const t = e.target;
  if (t === el || t.closest('[data-fd-close]')) return close();
  const b = t.closest('button');
  if (!b || b.disabled) return;
  if (b.dataset.top) {
    const first = s.top !== b.dataset.top;
    if (first) setCat(b.dataset.top);
    render();
    if (first) $('#fdRefine')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    return;
  }
  if (b.dataset.sub) { setCat(b.dataset.sub, s.top); return render(); }
  if (b.dataset.band != null) {
    const [lo, hi] = b.dataset.band.split('-').map(x => (x === '' ? null : +x));
    s = { ...s, min: lo, max: hi };
    return render();
  }
  if (b.dataset.flag) { s = { ...s, [b.dataset.flag]: !s[b.dataset.flag] }; return render(); }
  if (b.dataset.brand != null) {
    const v = b.dataset.brand;
    s = { ...s, brands: !v ? [] : s.brands.includes(v) ? s.brands.filter(x => x !== v) : [...s.brands, v] };
    return render();
  }
  if (b.dataset.stepTo) return go(+b.dataset.stepTo);
  if (b.hasAttribute('data-fd-next')) return go(step + 1);
  if (b.hasAttribute('data-fd-back')) return go(step - 1);
}

function onKey(e) {
  if (e.key === 'Escape') { e.stopPropagation(); return close(); }
  if (e.key !== 'Tab') return;
  const f = $$('button:not(:disabled), a[href], [tabindex="0"]', el).filter(x => x.offsetParent !== null);
  const first = f[0], last = f[f.length - 1];
  const a = document.activeElement;
  if (e.shiftKey && (a === first || !el.contains(a))) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

// ---------- open / close ----------
// While the dialog is open, the page behind it is inert: screen readers and Tab cannot reach it.
const lock = (on) => [...document.body.children].forEach(c => {
  if (c === el || /^(SCRIPT|STYLE|LINK)$/.test(c.tagName)) return;
  if (on) { if (!c.inert) { c.inert = true; c.dataset.fdInert = '1'; } }
  else if (c.dataset.fdInert) { c.inert = false; delete c.dataset.fdInert; }
});

function openFinder({ cat = '' } = {}) {
  returnTo = document.activeElement;
  s = blank();
  const c = store.catBySlug.get(cat);
  if (c && !SPECIAL.includes(cat) && c.count) setCat(cat, cat.split('/')[0]);
  if (!store.navCats.some(n => n.slug === s.top)) s = blank();
  step = 0;
  el.hidden = false;
  lock(true);
  document.documentElement.classList.add('no-scroll');
  render(true);
  requestAnimationFrame(() => el.classList.add('is-open'));
}

function close() {
  if (el.hidden) return;
  el.classList.remove('is-open');
  lock(false);
  document.documentElement.classList.remove('no-scroll');
  setTimeout(() => { if (!el.classList.contains('is-open')) el.hidden = true; }, 260);
  returnTo?.focus?.();
}

// Any element with [data-finder] opens it; data-finder="shop" starts from the
// listing's current category.
function initFinder(st) {
  store = st;
  document.body.insertAdjacentHTML('beforeend', shell());
  el = $('#finder');
  el.addEventListener('click', onClick);
  el.addEventListener('keydown', onKey);
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-finder]');
    if (!t) return;
    e.preventDefault();
    openFinder({ cat: t.dataset.finder === 'shop' ? readFilters().cat : t.dataset.finder });
  });
}
return { openFinder, initFinder };
});
