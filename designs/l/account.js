__mc.main('designs/l/account.js', ["shared/store.js","designs/l/layout.js","designs/l/components.js","designs/l/features.js"], async function (__import, __meta) { 'use strict';
// Design L: account page. Sign in, create account, forgot password, track order, and a signed-in area.
// PROTOTYPE: there is no server. A "session" is a name and email in localStorage; the password is
// checked for shape and then thrown away, so nothing here can be used to sign in anywhere real.
const { esc } = __import('shared/store.js');
const { mountLayout } = __import('designs/l/layout.js');
const { $, $$, icon } = __import('designs/l/components.js');
const { user, wish, compare } = __import('designs/l/features.js');

const ready = mountLayout('account');
const root = $('#acc');
document.title = 'My account | mCentre';
let tab = (location.hash || '').slice(1) || 'signin';
let flash = '';

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const PHONE = /^(?:\+?94|0)\s?7\d[\s-]?\d{3}[\s-]?\d{4}$/;
const DISTRICTS = ['Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar', 'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya'];

const fld = (id, label, { type = 'text', ac = '', ph = '', val = '', pw = false } = {}) => `<div class="afld"><label for="${id}">${label}</label>
  <div class="${pw ? 'pw' : ''}"><input id="${id}" name="${id}" type="${type}" ${ac ? `autocomplete="${ac}"` : ''} ${ph ? `placeholder="${ph}"` : ''} value="${esc(val)}" aria-describedby="${id}Err">${pw ? `<button type="button" data-showpw="${id}" aria-label="Show password">Show</button>` : ''}</div><span class="err" id="${id}Err" role="alert"></span></div>`;
const err = (id, msg) => { const i = $('#' + id), e = $('#' + id + 'Err'); if (!i) return; i.setAttribute('aria-invalid', !!msg); e.textContent = msg || ''; };
const side = `<aside class="acc__side"><h3>Your mCentre account</h3><ul>
  <li>${icon('check')}See every order and its status in one place</li>
  <li>${icon('check')}Save delivery addresses for faster checkout</li>
  <li>${icon('check')}Move an order placed as a guest into your account</li>
  <li>${icon('check')}Corporate customers see their agreed prices</li></ul>
  <p class="acc__note">Prototype: no account is created on a server. Your name and email are kept in this browser only, and your password is never stored.</p></aside>`;

function tabs(items) {
  return `<div class="acc__tabs" role="tablist">${items.map(([k, l]) => `<button type="button" role="tab" aria-selected="${tab === k}" data-tab="${k}">${l}</button>`).join('')}</div>`;
}

const track = () => `<h2>Track your order</h2><p class="acc__sub">Enter the order number from your confirmation email and the email you ordered with.</p>
  <form id="fTrack" novalidate>${fld('tNo', 'Order number', { ph: 'e.g. MC-100245' })}${fld('tMail', 'Email', { type: 'email', ac: 'email' })}
  <button class="btn btn--blue" type="submit">Find my order</button></form><div id="tOut" aria-live="polite"></div>`;

function signedOut() {
  const view = {
    signin: `<h2>Welcome back</h2><p class="acc__sub">Sign in to see your orders and saved addresses.</p>${flash ? `<div class="acc__ok" role="status">${esc(flash)}</div>` : ''}
      <form id="fIn" novalidate>${fld('siMail', 'Email', { type: 'email', ac: 'email' })}${fld('siPw', 'Password', { type: 'password', ac: 'current-password', pw: true })}
      <p style="margin:-4px 0 18px"><button type="button" class="acc__link" data-tab="forgot">Forgot password?</button></p>
      <button class="btn btn--blue btn--block btn--lg" type="submit">Sign in</button></form>
      <p class="acc__note">New to mCentre? <button type="button" class="acc__link" data-tab="join">Create an account</button></p>`,
    join: `<h2>Create your account</h2><p class="acc__sub">It takes a minute. You can still check out as a guest.</p>
      <form id="fJoin" novalidate><div class="arow">${fld('jFirst', 'First name', { ac: 'given-name' })}${fld('jLast', 'Last name', { ac: 'family-name' })}</div>
      ${fld('jMail', 'Email', { type: 'email', ac: 'email' })}${fld('jPhone', 'Mobile number', { type: 'tel', ac: 'tel', ph: '07x xxx xxxx' })}
      ${fld('jPw', 'Password (8 characters or more)', { type: 'password', ac: 'new-password', pw: true })}
      <button class="btn btn--blue btn--block btn--lg" type="submit">Create account</button></form>
      <p class="acc__note">Already have an account? <button type="button" class="acc__link" data-tab="signin">Sign in</button></p>`,
    forgot: `<h2>Reset your password</h2><p class="acc__sub">Enter your email and we will send a reset link. Demo only: no email is sent.</p>
      <form id="fForgot" novalidate>${fld('fMail', 'Email', { type: 'email', ac: 'email' })}<button class="btn btn--blue" type="submit">Send reset link</button></form><div id="fOut" aria-live="polite"></div>
      <p class="acc__note"><button type="button" class="acc__link" data-tab="signin">Back to sign in</button></p>`,
    track: track(),
  }[tab] || '';
  root.innerHTML = `<div class="phead"><nav class="crumbs"><a href="index.html">Home</a>${icon('right')}<span aria-current="page">Account</span></nav><h1>${tab === 'track' ? 'Track your order' : 'Sign in or join'}</h1></div>
    <div class="acc"><section class="acc__card" aria-label="Account">${tabs([['signin', 'Sign in'], ['join', 'Create account'], ['track', 'Track an order']])}${view}</section>${side}</div>`;
}

function signedIn() {
  const u = user.get();
  const addrs = user.addresses();
  const t = ['orders', 'addresses', 'track', 'profile'].includes(tab) ? tab : 'orders';
  const body = {
    orders: `<h2>Your orders</h2><p class="acc__sub">Orders placed while signed in appear here.</p>
      <div class="acc__order"><b>No orders yet</b><p class="fnote">This prototype does not place real orders. Checkout shows how an order would look.</p></div>
      <p class="acc__note">Placed an order as a guest? Use <button type="button" class="acc__link" data-tab="track">Track an order</button> with your order number and email.</p>
      <p class="acc__note">Wish list: ${wish.count()} saved · Compare: ${compare.count()} selected</p>`,
    addresses: `<h2>Saved addresses</h2><p class="acc__sub">Used to fill the checkout form faster.</p>
      ${addrs.map((a, i) => `<div class="acc__addr"><div><b>${esc(a.name)}</b><p>${esc(a.street)}, ${esc(a.city)}, ${esc(a.district)}</p><p>${esc(a.phone)}</p></div><button type="button" class="btn btn--line btn--sm" data-del-addr="${i}">Remove</button></div>`).join('') || '<p class="fnote">No saved addresses yet.</p>'}
      <h3 style="margin:22px 0 12px;font-size:18px">Add an address</h3>
      <form id="fAddr" novalidate>${fld('aName', 'Full name', { ac: 'name' })}${fld('aPhone', 'Mobile number', { type: 'tel', ac: 'tel' })}${fld('aStreet', 'Street address', { ac: 'street-address' })}
      <div class="arow">${fld('aCity', 'City or town', { ac: 'address-level2' })}<div class="afld"><label for="aDist">District</label><select id="aDist" aria-describedby="aDistErr"><option value="">Select a district</option>${DISTRICTS.map(d => `<option>${d}</option>`).join('')}</select><span class="err" id="aDistErr" role="alert"></span></div></div>
      <button class="btn btn--blue" type="submit">Save address</button></form>`,
    track: track(),
    profile: `<h2>Profile</h2><p class="acc__sub">Signed in as <b>${esc(u.name)}</b> (${esc(u.email)}).</p>
      <p class="acc__note">Member since ${new Date(u.since).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}.</p>
      <button type="button" class="btn btn--line" data-signout>Sign out</button>`,
  }[t];
  root.innerHTML = `<div class="phead"><nav class="crumbs"><a href="index.html">Home</a>${icon('right')}<span aria-current="page">Account</span></nav><h1>Hi, ${esc(u.name.split(' ')[0])}</h1></div>
    <div class="acc"><section class="acc__card" aria-label="Account">${tabs([['orders', 'Orders'], ['addresses', 'Addresses'], ['track', 'Track an order'], ['profile', 'Profile']])}${body}</section>${side}</div>`;
  tab = t;
}

function draw() { user.get() ? signedIn() : signedOut(); }
await ready;
draw();

document.addEventListener('click', e => {
  const t = e.target.closest('[data-tab]');
  if (t) { tab = t.dataset.tab; flash = ''; history.replaceState(null, '', '#' + tab); return draw(); }
  const sp = e.target.closest('[data-showpw]');
  if (sp) { const i = $('#' + sp.dataset.showpw); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; sp.textContent = show ? 'Hide' : 'Show'; sp.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); return; }
  if (e.target.closest('[data-signout]')) { user.signOut(); tab = 'signin'; flash = 'You have signed out.'; history.replaceState(null, '', '#signin'); return draw(); }
  const da = e.target.closest('[data-del-addr]');
  if (da) { const l = user.addresses(); l.splice(+da.dataset.delAddr, 1); user.saveAddresses(l); return draw(); }
});

document.addEventListener('submit', e => {
  e.preventDefault();
  const id = e.target.id;
  const v = (k) => ($('#' + k)?.value || '').trim();
  if (id === 'fIn') {
    const bad = [!EMAIL.test(v('siMail')) && ['siMail', 'Enter a valid email address.'], v('siPw').length < 1 && ['siPw', 'Enter your password.']].filter(Boolean);
    ['siMail', 'siPw'].forEach(k => err(k, ''));
    if (bad.length) return bad.forEach(([k, m]) => err(k, m)), $('#' + bad[0][0]).focus();
    // Demo: any well-formed email signs in; the display name comes from the email.
    const name = v('siMail').split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    user.signIn({ name, email: v('siMail') }); tab = 'orders'; history.replaceState(null, '', '#orders'); return draw();
  }
  if (id === 'fJoin') {
    const checks = [['jFirst', !v('jFirst'), 'Enter your first name.'], ['jLast', !v('jLast'), 'Enter your last name.'], ['jMail', !EMAIL.test(v('jMail')), 'Enter a valid email address.'], ['jPhone', !PHONE.test(v('jPhone')), 'Enter a Sri Lankan mobile number, for example 077 123 4567.'], ['jPw', v('jPw').length < 8, 'Use at least 8 characters.']];
    checks.forEach(([k, b, m]) => err(k, b ? m : ''));
    const first = checks.find(c => c[1]); if (first) return $('#' + first[0]).focus();
    user.signIn({ name: `${v('jFirst')} ${v('jLast')}`, email: v('jMail') }); tab = 'orders'; history.replaceState(null, '', '#orders'); return draw();
  }
  if (id === 'fForgot') {
    err('fMail', EMAIL.test(v('fMail')) ? '' : 'Enter a valid email address.');
    if (!EMAIL.test(v('fMail'))) return $('#fMail').focus();
    $('#fOut').innerHTML = `<div class="acc__ok" role="status" style="margin-top:16px">If ${esc(v('fMail'))} has an account, a reset link would be sent. Demo only: nothing was sent.</div>`; return;
  }
  if (id === 'fTrack') {
    err('tNo', v('tNo') ? '' : 'Enter your order number.'); err('tMail', EMAIL.test(v('tMail')) ? '' : 'Enter a valid email address.');
    if (!v('tNo') || !EMAIL.test(v('tMail'))) return $(!v('tNo') ? '#tNo' : '#tMail').focus();
    $('#tOut').innerHTML = `<div class="acc__order" style="margin-top:16px"><b>No order found for ${esc(v('tNo'))}</b><p class="fnote">Prototype: there is no order system behind this form. On the live site this would show the order status.</p></div>`; return;
  }
  if (id === 'fAddr') {
    const checks = [['aName', !v('aName'), 'Enter a name.'], ['aPhone', !PHONE.test(v('aPhone')), 'Enter a Sri Lankan mobile number.'], ['aStreet', !v('aStreet'), 'Enter the street address.'], ['aCity', !v('aCity'), 'Enter the city or town.']];
    checks.forEach(([k, b, m]) => err(k, b ? m : '')); $('#aDistErr').textContent = v('aDist') ? '' : 'Choose a district.';
    const first = checks.find(c => c[1]); if (first) return $('#' + first[0]).focus(); if (!v('aDist')) return $('#aDist').focus();
    user.saveAddresses([...user.addresses(), { name: v('aName'), phone: v('aPhone'), street: v('aStreet'), city: v('aCity'), district: v('aDist') }]); return draw();
  }
});
window.addEventListener('hashchange', () => { tab = location.hash.slice(1) || tab; draw(); });
return {};
});
