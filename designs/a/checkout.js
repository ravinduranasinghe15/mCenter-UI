__mc.main('designs/a/checkout.js', ["shared/store.js","shared/cart.js","designs/a/layout.js","designs/a/components.js"], async function (__import, __meta) { 'use strict';
// Design A: checkout (prototype). Nothing is sent anywhere: "Place order"
// validates the form, shows a confirmation and clears the demo cart.
const { rs, img, esc } = __import('shared/store.js');
const { cart } = __import('shared/cart.js');
const { mountLayout } = __import('designs/a/layout.js');
const { $, $$, icon, productUrl, stepper, sk } = __import('designs/a/components.js');

// Sample values for the prototype, not mCentre's real rates.
const DELIVERY = [
  { id: 'standard', title: 'Standard delivery', sub: 'Island-wide, 2 to 4 working days', fee: 750 },
  { id: 'express', title: 'Express delivery', sub: 'Colombo and suburbs, next working day', fee: 1500, colomboOnly: true },
  { id: 'pickup', title: 'Pick up from store', sub: 'Ready within 1 working day', fee: 0 },
];
const PAYMENT = [
  { id: 'card', title: 'Credit or debit card', sub: 'Visa, Mastercard, Amex. You pay on a secure payment page.' },
  { id: 'cod', title: 'Cash on delivery', sub: 'Pay when your order arrives.' },
  { id: 'bank', title: 'Bank transfer', sub: 'We email the account details; the order ships once payment clears.' },
];
const DISTRICTS = ['Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar', 'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya'];
const COLOMBO = ['Colombo', 'Gampaha', 'Kalutara'];

// The form needs no catalogue, so it renders at once and can be filled in while snapshot.json loads;
// the order summary shows placeholders and the submit button waits until the data is in.
const ready = mountLayout('checkout');
let byId = null;
const state = { delivery: 'standard', payment: 'card' };

const field = (name, label, { type = 'text', auto = '', full = false, optional = false, attrs = '' } = {}) => `
  <label class="field ${full ? 'field--full' : ''}"><span>${label}${optional ? ' <em>(optional)</em>' : ''}</span>
    <input name="${name}" type="${type}" ${auto ? `autocomplete="${auto}"` : ''} ${optional ? '' : 'required'} ${attrs}>
    <small class="field__err" id="err-${name}" aria-live="polite"></small></label>`;

const choice = (group, o, extra = '') => `
  <label class="choice ${state[group] === o.id ? 'is-on' : ''}" data-choice="${group}">
    <input type="radio" name="${group}" value="${o.id}" ${state[group] === o.id ? 'checked' : ''} ${o.disabled ? 'disabled' : ''}>
    <i class="radio"></i><span class="choice__text"><b>${o.title}</b><small>${o.sub}</small></span>${extra}</label>`;

function steps(active) {
  return `<ol class="steps">${['Cart', 'Details', 'Payment', 'Done'].map((s, i) =>
    `<li class="${i < active ? 'is-done' : i === active ? 'is-on' : ''}"><span>${i < active ? icon('check') : i + 1}</span>${s}</li>`).join('')}</ol>`;
}

function page(inner, active) {
  return `<div class="pagehead pagehead--slim"><div class="wrap co__head">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${icon('right', 'i--xs')}<span aria-current="page">Checkout</span></nav>
    ${steps(active)}</div></div>${inner}`;
}

function fees() {
  const t = cart.totals(byId);
  const d = DELIVERY.find(x => x.id === state.delivery);
  return { ...t, delivery: d.fee, total: t.subtotal + d.fee };
}

function summary() {
  if (!byId) { // catalogue still loading: item count from localStorage, prices not yet known
    const n = cart.count(), kinds = Object.keys(cart.items()).length, d = DELIVERY.find(x => x.id === state.delivery);
    return `<h2>Order summary <small>${n} ${n === 1 ? 'item' : 'items'}</small></h2>
    <div class="osum__lines" aria-hidden="true">${Array.from({ length: Math.min(kinds, 4) }, () => `<div class="oline oline--sk">
      <span class="oline__img sk"></span><div class="oline__info">${sk('94%')}${sk('60%')}${sk('', 'sk--qty')}</div>${sk('64px')}</div>`).join('')}</div>
    <dl class="sum">
      <div><dt>Subtotal</dt><dd>${sk('96px', 'sk--inline')}</dd></div>
      <div><dt>Delivery</dt><dd>${d.fee ? rs(d.fee) : 'Free'}</dd></div>
      <div class="sum__total"><dt>Total</dt><dd>${sk('120px', 'sk--inline')}</dd></div>
    </dl>
    <button type="submit" form="coForm" class="btn btn--blue btn--lg btn--block" disabled><span class="spin" aria-hidden="true"></span>Loading prices</button>
    <p class="osum__note">${icon('shield')}Prototype: no order is sent and no payment is taken.</p>`;
  }
  const lines = cart.lines(byId);
  const f = fees();
  return `<h2>Order summary <small>${f.count} ${f.count === 1 ? 'item' : 'items'}</small></h2>
    <div class="osum__lines">${lines.map(({ product: p, qty }) => `<div class="oline">
      <a class="oline__img" href="${productUrl(p)}"><img src="${img(p.image)}" alt=""><span class="oline__qty">${qty}</span></a>
      <div class="oline__info"><a href="${productUrl(p)}">${esc(p.title)}</a><div class="line__row">${stepper(qty, p.id)}<button type="button" class="line__rm" data-remove="${p.id}" aria-label="Remove ${esc(p.title)}">${icon('trash')}</button></div></div>
      <b>${rs(p.price * qty)}</b></div>`).join('')}</div>
    <dl class="sum">
      <div><dt>Subtotal</dt><dd>${rs(f.subtotal)}</dd></div>
      ${f.savings ? `<div class="sum__save"><dt>You save</dt><dd>${rs(f.savings)}</dd></div>` : ''}
      <div><dt>Delivery</dt><dd>${f.delivery ? rs(f.delivery) : 'Free'}</dd></div>
      <div class="sum__total"><dt>Total</dt><dd>${rs(f.total)}</dd></div>
    </dl>
    <button type="submit" form="coForm" class="btn btn--blue btn--lg btn--block">${state.payment === 'card' ? 'Continue to payment' : 'Place order'} ${icon('right', 'i--xs')}</button>
    <p class="osum__note">${icon('shield')}Prototype: no order is sent and no payment is taken.</p>`;
}

function renderForm() {
  if (!cart.count()) {
    $('#co').innerHTML = page(`<div class="wrap"><div class="empty empty--wide">${icon('cart')}<h1>Your cart is empty</h1>
      <p>Add a product to try the checkout.</p><a class="btn btn--blue" href="shop.html">Start shopping</a></div></div>`, 0);
    return;
  }
  $('#co').innerHTML = page(`<div class="wrap co">
    <form class="co__form" id="coForm" novalidate>
      <section class="cbox"><h2><span>1</span>Contact</h2>
        <div class="fields">${field('email', 'Email', { type: 'email', auto: 'email' })}
          ${field('phone', 'Mobile number', { type: 'tel', auto: 'tel', attrs: 'placeholder="07X XXX XXXX" inputmode="tel"' })}</div>
      </section>

      <section class="cbox"><h2><span>2</span>Delivery</h2>
        <div class="choices" id="delivery">${DELIVERY.map(o => choice('delivery', o, `<strong>${o.fee ? rs(o.fee) : 'Free'}</strong>`)).join('')}</div>
        <div class="fields" id="addr">
          ${field('first', 'First name', { auto: 'given-name' })}${field('last', 'Last name', { auto: 'family-name' })}
          ${field('address', 'Street address', { auto: 'street-address', full: true })}
          ${field('city', 'City', { auto: 'address-level2' })}
          <label class="field"><span>District</span><select name="district" required><option value="">Select district</option>${DISTRICTS.map(d => `<option>${d}</option>`).join('')}</select><small class="field__err" id="err-district" aria-live="polite"></small></label>
          ${field('postcode', 'Postal code', { auto: 'postal-code', optional: true, attrs: 'inputmode="numeric"' })}
          <label class="field field--full"><span>Delivery notes <em>(optional)</em></span><textarea name="notes" rows="2" placeholder="Landmark, gate code, best time to call"></textarea></label>
        </div>
        <div class="pickup" id="pickup" hidden>${icon('pin')}<div><b>mCentre showroom</b><p>We'll call you on the number above when your order is ready to collect.</p></div></div>
      </section>

      <section class="cbox"><h2><span>3</span>Payment</h2>
        <div class="choices">${PAYMENT.map(o => choice('payment', o)).join('')}</div>
      </section>

      <label class="check"><input type="checkbox" name="terms" required><i class="box">${icon('check')}</i><span>I agree to the <a href="#">terms &amp; conditions</a> and <a href="#">warranty policy</a>.</span></label>
      <small class="field__err" id="err-terms" aria-live="polite"></small>
    </form>
    <aside class="osum" id="osum" aria-label="Order summary">${summary()}</aside>
  </div>`, 1);
  syncDelivery();
}

function syncDelivery() {
  const district = $('[name=district]')?.value;
  const pickup = state.delivery === 'pickup';
  $('#addr').hidden = pickup;
  $('#pickup').hidden = !pickup;
  $$('#addr [name]').forEach(i => { i.disabled = pickup; });
  // express only makes sense around Colombo
  const express = $('[name=delivery][value=express]');
  const outside = district && !COLOMBO.includes(district);
  express.disabled = outside;
  express.closest('.choice').classList.toggle('is-disabled', outside);
  express.closest('.choice').querySelector('small').textContent = outside ? `Not available in ${district}` : DELIVERY[1].sub;
  if (outside && state.delivery === 'express') setChoice('delivery', 'standard');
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
  $('#co').innerHTML = page(`<div class="wrap done">
    <div class="done__head">${icon('check')}<div><p class="eyebrow">Order placed</p><h1>Thank you, ${v('first') || 'for your order'}!</h1>
      <p>Order <b>#${no}</b>. A confirmation would be sent to <b>${v('email')}</b>.</p></div></div>
    <div class="done__grid">
      <div class="cbox"><h2>Delivery</h2><p><b>${del.title}</b><br>${state.delivery === 'pickup' ? 'mCentre showroom' : `${v('first')} ${v('last')}<br>${v('address')}<br>${v('city')}, ${v('district')} ${v('postcode')}`}<br>${v('phone')}</p></div>
      <div class="cbox"><h2>Payment</h2><p><b>${pay.title}</b><br>${state.payment === 'card' ? 'Paid on the secure payment page (simulated).' : pay.sub}</p></div>
      <div class="cbox done__items"><h2>Items</h2>${lines.map(({ product: p, qty }) => `<div class="oline"><span class="oline__img"><img src="${img(p.image)}" alt=""><span class="oline__qty">${qty}</span></span><div class="oline__info">${esc(p.title)}</div><b>${rs(p.price * qty)}</b></div>`).join('')}
        <dl class="sum"><div><dt>Delivery</dt><dd>${f.delivery ? rs(f.delivery) : 'Free'}</dd></div><div class="sum__total"><dt>Total</dt><dd>${rs(f.total)}</dd></div></dl></div>
    </div>
    <div class="done__actions"><a class="btn btn--blue" href="shop.html">Continue shopping ${icon('right', 'i--xs')}</a><a class="btn btn--line" href="index.html">Back to home</a></div>
  </div>`, 3);
  cart.clear();
  scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- events ----
$('#co').addEventListener('change', e => {
  const t = e.target;
  if (t.matches('[name=delivery], [name=payment]')) return setChoice(t.name, t.value);
  if (t.name === 'district') syncDelivery();
  if (RULES[t.name] && t.getAttribute('aria-invalid') === 'true') validate(t.form, t.name);
  if (t.name === 'terms' && t.checked) $('#err-terms').textContent = '';
});
$('#co').addEventListener('focusout', e => { const t = e.target; if (RULES[t.name] && t.value) validate(t.form, t.name); });
$('#co').addEventListener('submit', e => {
  e.preventDefault();
  if (!byId) return; // prices not in yet (the button is disabled until then)
  const bad = validate(e.target);
  if (bad) { bad.focus(); bad.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
  const btn = $('.osum button[type=submit]');
  btn.disabled = true;
  btn.innerHTML = `<span class="spin" aria-hidden="true"></span>${state.payment === 'card' ? 'Opening payment page' : 'Placing order'}`;
  setTimeout(() => confirmation(e.target), 1100);
});
// quantity changes in the summary go through the shared cart; refresh totals only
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
