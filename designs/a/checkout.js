__mc.main('designs/a/checkout.js', ["shared/store.js","shared/cart.js","designs/a/layout.js","designs/a/components.js","designs/a/features.js","designs/a/cartx.js"], async function (__import, __meta) { 'use strict';
// Design A: checkout (prototype). Nothing is sent anywhere: "Place order"
// validates the form, shows a confirmation and clears the demo cart.
const { rs, img, esc } = __import('shared/store.js');
const { cart } = __import('shared/cart.js');
const { mountLayout } = __import('designs/a/layout.js');
const { $, $$, icon, productUrl, stepper } = __import('designs/a/components.js');
const { branch, user } = __import('designs/a/features.js');
const { promo, estimate, dist, DISTRICTS } = __import('designs/a/cartx.js');
document.documentElement.classList.add('is-checkout');

// Delivery charges come from the published courier rates (first kg); weight is unknown in the
// prototype, so the charge shown is the minimum. Express is removed: it is not in the delivery policy.
const DELIVERY = [
  { id: 'standard', title: 'Home delivery', sub: 'Island-wide, 2 to 6 working days', fee: null },
  { id: 'pickup', title: 'Pick up from a branch', sub: 'Free, usually ready in 1 to 2 working days', fee: 0 },
];
// Bank-transfer hold time and the cash-on-delivery limit are business rules still to be confirmed.
const PAYMENT = [
  { id: 'card', title: 'Credit or debit card', sub: 'Visa, Mastercard, Amex. You pay on a secure payment page.' },
  { id: 'bank', title: 'Bank transfer', sub: 'We email the account details; the order is held until payment clears (hold time to be confirmed).' },
  { id: 'cod', title: 'Cash on delivery', sub: 'Pay when your order arrives (order limit to be confirmed).' },
];

// The form needs no catalogue, so it is drawn (and can be filled in) at once; the order summary
// shows placeholders and the submit button waits until snapshot.json is in.
const ready = mountLayout('checkout');
let byId = null;
const state = { delivery: 'standard', payment: 'card', vat: false };

const field = (name, label, { type = 'text', auto = '', full = false, optional = false, attrs = '' } = {}) => `
  <label class="field ${full ? 'field--full' : ''}"><span>${label}${optional ? ' <em>(optional)</em>' : ''}</span>
    <input name="${name}" type="${type}" ${auto ? `autocomplete="${auto}"` : ''} ${optional ? '' : 'required'} ${attrs}>
    <small class="field__err" id="err-${name}" aria-live="polite"></small></label>`;

const choice = (group, o, extra = '') => `
  <label class="choice ${state[group] === o.id ? 'is-on' : ''}" data-choice="${group}">
    <input type="radio" name="${group}" value="${o.id}" ${state[group] === o.id ? 'checked' : ''}>
    <i class="radio"></i><span class="choice__text"><b>${o.title}</b><small>${o.sub}</small></span>${extra}</label>`;

function steps(active) {
  return `<ol class="steps">${['Cart', 'Details', 'Payment', 'Done'].map((s, i) =>
    `<li class="${i < active ? 'is-done' : i === active ? 'is-on' : ''}"><span>${i < active ? icon('check') : i + 1}</span>${s}</li>`).join('')}</ol>`;
}

const page = (inner, active) => `<h1 class="sr">${active === 3 ? 'Order confirmed' : 'Checkout'}</h1><div class="phead phead--steps">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${icon('right')}<span aria-current="page">Checkout</span></nav>
  ${steps(active)}</div>${inner}`;

function deliveryFee() {
  if (state.delivery === 'pickup') return 0;
  const e = estimate($('[name=district]')?.value);
  return e ? e.from : null; // null: not known until a district is chosen
}
function fees() {
  const t = cart.totals(byId);
  const off = promo.discount(t.subtotal);
  const d = deliveryFee();
  return { ...t, off, delivery: d, total: t.subtotal - off + (d || 0) };
}

function summary() {
  if (!byId) {
    const n = cart.count();
    return `<h2>Order summary <small>${n} ${n === 1 ? 'item' : 'items'}</small></h2>
    <div class="osum__lines" aria-hidden="true">${'<div class="oline oline--sk"><span class="oline__img"></span><div class="oline__info"><span class="skt" style="width:92%">&nbsp;</span><span class="skt" style="width:60%">&nbsp;</span><span class="sk oline__sk"></span></div><b><span class="skt" style="width:5.5em">&nbsp;</span></b></div>'.repeat(Math.min(n, 3))}</div>
    <dl class="sum" aria-hidden="true">${['Subtotal', 'Delivery', 'Total'].map((l, i) => `<div class="${i === 2 ? 'sum__total' : ''}"><dt>${l}</dt><dd><span class="skt" style="width:${i === 1 ? 3.5 : 6}em">&nbsp;</span></dd></div>`).join('')}</dl>
    <button type="submit" form="coForm" class="btn btn--blue btn--lg btn--block" disabled>Loading your order</button>
    <p class="osum__note">${icon('shield')}Prototype: no order is sent and no payment is taken.</p>`;
  }
  const lines = cart.lines(byId);
  const f = fees();
  return `<h2>Order summary <small>${f.count} ${f.count === 1 ? 'item' : 'items'}</small></h2>
    <div class="osum__lines">${lines.map(({ product: p, qty }) => `<div class="oline">
      <a class="oline__img" href="${productUrl(p)}" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""><span class="oline__qty">${qty}</span></a>
      <div class="oline__info"><a href="${productUrl(p)}">${esc(p.title)}</a><div class="line__row">${stepper(qty, p.id)}<button type="button" class="line__rm" data-remove="${p.id}" aria-label="Remove ${esc(p.title)}">${icon('trash')}</button></div></div>
      <b>${rs(p.price * qty)}</b></div>`).join('')}</div>
    <dl class="sum">
      <div><dt>Subtotal</dt><dd>${rs(f.subtotal)}</dd></div>
      ${f.savings ? `<div><dt>You save</dt><dd class="sum__save">${rs(f.savings)}</dd></div>` : ''}
      ${f.off ? `<div><dt>Promo ${esc(promo.get())}</dt><dd class="sum__save">&minus;${rs(f.off)}</dd></div>` : ''}
      <div><dt>Delivery</dt><dd>${f.delivery === null ? 'Choose a district' : f.delivery ? `from ${rs(f.delivery)}` : 'Free'}</dd></div>
      <div class="sum__total"><dt>Total</dt><dd>${rs(f.total)}${f.delivery === null ? ' <small>+ delivery</small>' : ''}</dd></div>
    </dl>
    <button type="submit" form="coForm" class="btn btn--blue btn--lg btn--block">${state.payment === 'card' ? 'Continue to payment' : 'Place order'} ${icon('arrow')}</button>
    <p class="fnote">VAT treatment to be confirmed by mCentre. Delivery shown is the minimum; the final charge depends on weight.</p>
    <p class="osum__note">${icon('shield')}Prototype: no order is sent and no payment is taken.</p>${trust()}`;
}
const trust = () => `<ul class="trust"><li>${icon('shield')}<span><b>Secure payment</b>Card details are entered on the payment provider's page, never on this site.</span></li>
  <li>${icon('truck')}<span><b>Returns</b>Terms to be supplied by mCentre.</span></li>
  <li>${icon('phone')}<span><b>Need help?</b><a href="tel:0114700210">011 470 0210</a> or <a href="https://wa.me/94762515921" target="_blank" rel="noopener">WhatsApp</a></span></li></ul>`;

function renderForm() {
  if (!cart.count()) {
    $('#co').innerHTML = page(`<div class="empty empty--page"><span>${icon('basket')}</span><h1>Your cart is empty</h1>
      <p>Add a product to try the checkout.</p><a class="btn btn--blue" href="shop.html">Start shopping</a></div>`, 0);
    return;
  }
  $('#co').innerHTML = page(`<div class="co">
    <form class="co__form" id="coForm" novalidate>
      <section class="cbox"><h2><span>1</span>Contact</h2>
        <div class="fields">${field('email', 'Email', { type: 'email', auto: 'email' })}
          ${field('phone', 'Mobile number', { type: 'tel', auto: 'tel', attrs: 'placeholder="07X XXX XXXX (+94 also works)" inputmode="tel"' })}</div>
        ${user.get() ? `<p class="fnote">Signed in as ${esc(user.get().email)}. <a class="acc__link" href="account.html">Account</a></p>` : `<p class="fnote">Checking out as a guest. <a class="acc__link" href="account.html">Sign in</a> to use saved addresses.</p>`}
      </section>

      <section class="cbox"><h2><span>2</span>Delivery</h2>
        <div class="choices" id="delivery">${DELIVERY.map(o => choice('delivery', o, `<strong id="fee-${o.id}">${o.fee === 0 ? 'Free' : 'from Rs. 125'}</strong>`)).join('')}</div>
        <div class="fields" id="addr">
          ${field('first', 'First name', { auto: 'given-name' })}${field('last', 'Last name', { auto: 'family-name' })}
          ${field('address', 'Street address', { auto: 'street-address', full: true })}
          ${field('city', 'City', { auto: 'address-level2' })}
          <label class="field"><span>District</span><select name="district" required><option value="">Select district</option>${DISTRICTS.map(d => `<option ${d === dist.get() ? 'selected' : ''}>${d}</option>`).join('')}</select><small class="field__err" id="err-district" aria-live="polite"></small></label>
          ${field('postcode', 'Postal code', { auto: 'postal-code', optional: true, attrs: 'inputmode="numeric"' })}
          <label class="field field--full"><span>Delivery notes <em>(optional)</em></span><textarea name="notes" rows="2" placeholder="Landmark, gate code, best time to call"></textarea></label>
        </div>
        <div class="pickup" id="pickup" hidden><span>${icon('pin')}</span><div><b>Choose a branch</b>
          <label class="field"><span class="sr">Branch</span><select name="branch" aria-label="Pickup branch">${branch.list.map(b => `<option value="${b.id}" ${b.id === branch.id() ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}</select></label>
          <p id="pickAddr"></p><p class="fnote">We'll call you on the number above when your order is ready. Stock by branch is not connected in this prototype.</p></div></div>
        <div class="invoice"><label class="check"><input type="checkbox" name="vat"><i class="box">${icon('check')}</i><span>I need a company or VAT invoice</span></label>
          <div class="fields" id="vatFields" hidden>${field('company', 'Company name', { optional: true, auto: 'organization' })}${field('vatno', 'VAT registration number', { optional: true })}</div></div>
      </section>

      <section class="cbox"><h2><span>3</span>Payment</h2>
        <div class="choices">${PAYMENT.map(o => choice('payment', o)).join('')}</div>
      </section>

      <label class="check"><input type="checkbox" name="terms" required><i class="box">${icon('check')}</i><span>I agree to the <a href="#">terms and conditions</a> and <a href="#">warranty policy</a>.</span></label>
      <small class="field__err" id="err-terms" aria-live="polite"></small>
    </form>
    <aside class="osum" id="osum" aria-label="Order summary">${summary()}</aside>
  </div>`, 1);
  const u = user.get();
  if (u) { $('[name=email]').value = u.email; const [fn, ...ln] = (u.name || '').split(' '); $('[name=first]').value = fn || ''; $('[name=last]').value = ln.join(' '); }
  syncDelivery();
}

function syncDelivery() {
  const pickup = state.delivery === 'pickup';
  $('#addr').hidden = pickup;
  $('#pickup').hidden = !pickup;
  $$('#addr [name]').forEach(i => { i.disabled = pickup; });
  const b = branch.list.find(x => x.id === $('[name=branch]')?.value);
  if (b) $('#pickAddr').innerHTML = `${esc(b.address)}<br>${esc(b.hours)} &middot; <a class="acc__link" href="tel:${b.tel}">${esc(b.phone)}</a>`;
  const e = estimate($('[name=district]')?.value);
  const fee = $('#fee-standard'); if (fee) fee.textContent = e ? `from ${rs(e.from)}` : 'from Rs. 125';
  $('#vatFields').hidden = !state.vat;
  $('#osum').innerHTML = summary();
}

function setChoice(group, id) {
  state[group] = id;
  $$(`[data-choice=${group}]`).forEach(l => { const r = l.querySelector('input'); r.checked = r.value === id; l.classList.toggle('is-on', r.checked); });
  if (group === 'delivery') syncDelivery();
  $('#osum').innerHTML = summary();
}

const RULES = {
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address',
  phone: v => /^(?:\+94|0)?7\d{8}$/.test(v.replace(/[\s-]/g, '')) || 'Enter a Sri Lankan mobile number, e.g. 077 123 4567',
  first: v => !!v.trim() || 'Required', last: v => !!v.trim() || 'Required',
  address: v => v.trim().length > 4 || 'Enter your street address',
  city: v => !!v.trim() || 'Required', district: v => !!v || 'Select a district',
};
function validate(form, only) {
  let first = null;
  for (const [name, rule] of Object.entries(RULES)) {
    if (only && only !== name) continue;
    const el = form.elements[name];
    if (!el || el.disabled) continue;
    const res = rule(el.value);
    const msg = res === true ? '' : res;
    $('#err-' + name).textContent = msg;
    el.setAttribute('aria-invalid', !!msg);
    if (msg && !first) first = el;
  }
  if (!only) {
    const terms = form.elements.terms;
    $('#err-terms').textContent = terms.checked ? '' : 'Please accept the terms to continue';
    if (!terms.checked && !first) first = terms;
  }
  return first;
}

function confirmation(form) {
  const f = fees();
  const lines = cart.lines(byId);
  const no = 'MC' + Date.now().toString().slice(-7);
  const pay = PAYMENT.find(p => p.id === state.payment);
  const del = DELIVERY.find(d => d.id === state.delivery);
  const v = (n) => esc(form.elements[n]?.value || '');
  const br = branch.list.find(x => x.id === form.elements.branch?.value);
  const next = state.delivery === 'pickup'
    ? ['We confirm your order by email and SMS.', `We prepare it at ${br ? esc(br.name) : 'your branch'} (usually 1 to 2 working days).`, 'We call you when it is ready to collect. Bring your order number and ID.']
    : ['We confirm your order by email and SMS.', 'We pack it and hand it to the courier (2 to 6 working days).', 'The courier calls you before delivery.'];
  $('#co').innerHTML = page(`<div class="done">
    <div class="done__head"><span>${icon('check')}</span><div><span class="tag tag--lg">Order placed</span><h1>Thank you${v('first') ? `, ${v('first')}` : ''}!</h1>
      <p>Order <b>#${no}</b>. A confirmation would be sent to <b>${v('email')}</b>. (Prototype: nothing was sent.)</p></div></div>
    <div class="cbox"><h2>What happens next</h2><ol class="next">${next.map(s => `<li>${s}</li>`).join('')}</ol>
      <p><a class="acc__link" href="account.html#track">Track this order</a> with the order number and your email, or call <a class="acc__link" href="tel:0114700210">011 470 0210</a>.</p></div>
    <div class="done__grid">
      <div class="cbox"><h2>${state.delivery === 'pickup' ? 'Pickup' : 'Delivery'}</h2><p><b>${del.title}</b><br>${state.delivery === 'pickup' ? (br ? `${esc(br.name)}<br>${esc(br.address)}<br>${esc(br.hours)}` : 'mCentre branch') : `${v('first')} ${v('last')}<br>${v('address')}<br>${v('city')}, ${v('district')} ${v('postcode')}`}<br>${v('phone')}</p>${state.vat && v('company') ? `<p><b>Invoice to</b><br>${v('company')}${v('vatno') ? `<br>VAT no. ${v('vatno')}` : ''}</p>` : ''}</div>
      <div class="cbox"><h2>Payment</h2><p><b>${pay.title}</b><br>${state.payment === 'card' ? 'Paid on the secure payment page (simulated).' : pay.sub}</p></div>
      <div class="cbox done__items"><h2>Items</h2>${lines.map(({ product: p, qty }) => `<div class="oline"><span class="oline__img"><img loading="lazy" decoding="async" src="${img(p.image)}" alt=""><span class="oline__qty">${qty}</span></span><div class="oline__info">${esc(p.title)}</div><b>${rs(p.price * qty)}</b></div>`).join('')}
        <dl class="sum">${f.off ? `<div><dt>Promo ${esc(promo.get())}</dt><dd class="sum__save">&minus;${rs(f.off)}</dd></div>` : ''}<div><dt>Delivery (minimum)</dt><dd>${f.delivery ? rs(f.delivery) : 'Free'}</dd></div><div class="sum__total"><dt>Total</dt><dd>${rs(f.total)}</dd></div></dl></div>
    </div>
    <div class="done__actions"><a class="btn btn--blue" href="shop.html">Continue shopping ${icon('arrow')}</a><a class="btn btn--ghost" href="index.html">Back to home</a></div>
  </div>`, 3);
  cart.clear();
  promo.clear();
  scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- events ----
$('#co').addEventListener('change', e => {
  const t = e.target;
  if (t.matches('[name=delivery], [name=payment]')) return setChoice(t.name, t.value);
  if (t.name === 'district') { dist.set(t.value); syncDelivery(); }
  if (t.name === 'branch') { branch.choose(t.value); syncDelivery(); }
  if (t.name === 'vat') { state.vat = t.checked; syncDelivery(); }
  if (RULES[t.name] && t.getAttribute('aria-invalid') === 'true') validate(t.form, t.name);
  if (t.name === 'terms' && t.checked) $('#err-terms').textContent = '';
});
$('#co').addEventListener('focusout', e => { const t = e.target; if (RULES[t.name] && t.value) validate(t.form, t.name); });
$('#co').addEventListener('submit', e => {
  e.preventDefault();
  if (!byId) return; // prices and the total are not known until the catalogue is in
  const bad = validate(e.target);
  if (bad) { bad.focus(); bad.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
  const btn = $('.osum button[type=submit]');
  btn.disabled = true;
  btn.innerHTML = `<span class="spin" aria-hidden="true"></span>${state.payment === 'card' ? 'Opening payment page' : 'Placing order'}`;
  setTimeout(() => confirmation(e.target), 1100);
});
cart.subscribe(() => {
  if (!$('#coForm')) return;
  if (!cart.count()) return renderForm();
  $('#osum').innerHTML = summary();
});

renderForm();
byId = (await ready).byId;
if ($('#osum')) $('#osum').innerHTML = summary();
return {  };
});
