__mc.def('shared/review.js', [], async function (__import, __meta) { 'use strict';
// Review tools for the switcher bar (shared/switcher.js), used while showing the designs to people:
//   viewport(): preview the current page at Web (full window), Tablet (768px) or Mobile (390px) width.
//     Tablet and Mobile load the same page in a centred frame, so the design's own media queries apply.
//     The choice is saved for all designs (localStorage mcentre-view); shared/mode.js hides the page
//     underneath before first paint so it doesn't flash. The page inside the frame shows no bar.
//   feedback(): a dialog where each person enters their name and rates the current design 1-10
//     (optional comment), plus a Results tab with the average per design, every entry and a CSV export.
//     Entries are kept in this browser (localStorage); use Export CSV on the Results tab to collect them.

const VIEWS = {
  web: { label: 'Web', note: 'Full window' },
  tablet: { label: 'Tablet', note: '768 px', w: 768, h: 1024 },
  mobile: { label: 'Mobile', note: '390 px', w: 390, h: 844 },
};
const VIEW_KEY = 'mcentre-view';
const inFrame = (() => { try { return window.self !== window.top && !!window.top.document; } catch { return false; } })();

const svg = (d, s = 17) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  web: svg('<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),
  tablet: svg('<rect x="4.5" y="2.5" width="15" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
  mobile: svg('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
  feedback: svg('<path d="M20.5 12a8 8 0 0 1-11.8 7L3.5 20.5 5 15.6A8 8 0 1 1 20.5 12z"/><path d="M8.5 10.5h7M8.5 13.5h4.5"/>'),
};
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, f = null) { try { const v = localStorage.getItem(k); return v == null ? f : v; } catch { return f; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* storage blocked */ } },
};
const readView = () => (VIEWS[store.get(VIEW_KEY)] ? store.get(VIEW_KEY) : 'web');

// ---------------------------------------------------------------- viewport
// onNavigate(url) runs when the page inside the frame changes, so the bar's links follow it.
function viewport({ button, menu, say, onNavigate }) {
  let view = readView(), frame = null;
  const root = document.documentElement;

  function paint() {
    button.innerHTML = ICONS[view];
    button.setAttribute('aria-label', `Preview size: ${VIEWS[view].label}`);
    button.title = `Preview size: ${VIEWS[view].label} (V)`;
    menu.innerHTML = `<p class="vmenu__h">Preview size</p>${Object.entries(VIEWS).map(([k, v]) =>
      `<button type="button" role="menuitemradio" aria-checked="${k === view}" data-view="${k}">${ICONS[k]}<span>${v.label}</span><small>${v.note}</small></button>`).join('')}`;
  }
  function fit() {
    if (!frame) return;
    const v = VIEWS[view], box = frame.parentElement;
    // the frame's inside is exactly the device width; the 10px device border sits outside it
    const h = Math.min(v.h, innerHeight - 116), w = Math.min(v.w, innerWidth - 52);
    box.style.width = `${w + 20}px`; box.style.height = `${h + 20}px`;
  }
  function open() {
    root.dataset.view = view;
    if (!frame) {
      const stage = document.createElement('div');
      stage.className = 'dsw-stage';
      stage.innerHTML = `<div class="dsw-stage__dev"><iframe title="Page preview"></iframe></div><p class="dsw-stage__cap"></p>`;
      // straight on <body> (a design's own nav styles can turn the bar's <nav> into a containing block);
      // the bar's <style> still applies, and the bar stays on top
      document.body.append(stage);
      frame = stage.querySelector('iframe');
      frame.addEventListener('load', () => {
        let loc; try { loc = frame.contentWindow.location; } catch { return; }
        if (loc.href === 'about:blank') return;
        onNavigate?.(loc);
        // keyboard shortcuts work while focus is inside the frame
        frame.contentDocument.addEventListener('keydown', e => {
          const t = e.target; if (t.closest?.('input, textarea, select, [contenteditable]')) return;
          if (['\\', '[', ']', 'd', 'D', 'v', 'V', 'f', 'F'].includes(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault(); document.dispatchEvent(new KeyboardEvent('keydown', { key: e.key, bubbles: true }));
          }
        });
      });
      frame.src = location.href;
      addEventListener('resize', fit);
    }
    frame.closest('.dsw-stage').querySelector('.dsw-stage__cap').textContent = `${VIEWS[view].label} preview, ${VIEWS[view].w} px wide`;
    fit();
  }
  function close() {
    delete root.dataset.view;
    if (!frame) return;
    // carry the page you navigated to inside the frame back to the full window
    let href = location.href; try { href = frame.contentWindow.location.href; } catch { /* ignore */ }
    frame.closest('.dsw-stage').remove(); frame = null;
    removeEventListener('resize', fit);
    if (href !== location.href) location.href = href;
  }
  function set(v, announce = true) {
    if (!VIEWS[v]) return;
    view = v; store.set(VIEW_KEY, v === 'web' ? null : v);
    v === 'web' ? close() : open();
    paint();
    if (announce) say(`${VIEWS[v].label} preview${VIEWS[v].w ? `, ${VIEWS[v].w} px` : ''}. Press V for the next size.`);
  }
  const showMenu = (on) => {
    menu.hidden = !on; button.setAttribute('aria-expanded', on);
    button.closest('.dsw').classList.toggle('is-open', on);
    if (on) menu.querySelector('[aria-checked=true]')?.focus();
  };
  button.addEventListener('click', () => showMenu(menu.hidden));
  menu.addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (b) { set(b.dataset.view); showMenu(false); button.focus(); } });
  menu.addEventListener('keydown', e => {
    const items = [...menu.querySelectorAll('[data-view]')], i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus(); }
  });
  document.addEventListener('click', e => { if (!menu.hidden && !e.composedPath().includes(menu) && !e.composedPath().includes(button)) showMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { showMenu(false); button.focus(); } });

  paint();
  if (view !== 'web') open();
  const order = Object.keys(VIEWS);
  return { next() { set(order[(order.indexOf(view) + 1) % order.length]); }, get view() { return view; } };
}

// ---------------------------------------------------------------- feedback
const LOCAL_KEY = 'mcentre-feedback-local';
const NAME_KEY = 'mcentre-feedback-name'; // the last name entered stays filled in until someone changes it
const PAGE_NAMES = { 'index.html': 'Home', 'shop.html': 'Listing', 'product.html': 'Product', 'checkout.html': 'Checkout' };
const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const readLocal = () => { try { return JSON.parse(store.get(LOCAL_KEY, '[]')) || []; } catch { return []; } };
const writeLocal = (list) => store.set(LOCAL_KEY, list.length ? JSON.stringify(list) : null);

// designs: [{ key, label, shown }], current: design key, getPage(): file name, getView(): 'web' | ...
function feedback({ button, host, designs, current, getPage, getView }) {
  const dlg = document.createElement('div');
  dlg.className = 'fb'; dlg.hidden = true;
  host.append(dlg);
  const design = designs.find(d => d.key === current);
  const name = (k) => designs.find(d => d.key === k)?.label || `Design ${k.toUpperCase()}`;
  let tab = 'rate', last = null, from = null;

  dlg.innerHTML = `<div class="fb__scrim" data-close></div>
  <div class="fb__box" role="dialog" aria-modal="true" aria-labelledby="fbTitle">
    <header class="fb__head"><div><h2 id="fbTitle">Feedback</h2><p class="fb__sub"></p></div>
      <button type="button" class="fb__x" data-close aria-label="Close">${svg('<path d="M6 6l12 12M18 6 6 18"/>', 18)}</button></header>
    <div class="fb__tabs" role="tablist">
      <button type="button" role="tab" id="fbTabRate" aria-controls="fbRate" data-tab="rate">Rate this design</button>
      <button type="button" role="tab" id="fbTabRes" aria-controls="fbRes" data-tab="results">Results</button></div>
    <form class="fb__form" id="fbRate" role="tabpanel" aria-labelledby="fbTabRate" novalidate>
      <label class="fb__field"><span>Your name</span><input name="name" maxlength="80" autocomplete="off" required placeholder="e.g. Nimal"></label>
      <fieldset class="fb__rate"><legend>How would you rate ${esc(design?.label || 'this design')}?</legend>
        <div class="fb__scale">${Array.from({ length: 10 }, (_, i) => `<label><input type="radio" name="rating" value="${i + 1}" required><span>${i + 1}</span></label>`).join('')}</div>
        <p class="fb__ends"><span>1 Poor</span><span>10 Excellent</span></p></fieldset>
      <label class="fb__field"><span>Comment <small>(optional)</small></span><textarea name="comment" rows="3" maxlength="1000" placeholder="What works, what doesn't"></textarea></label>
      <p class="fb__warn" hidden></p>
      <p class="fb__msg" role="status" aria-live="polite"></p>
      <div class="fb__actions"><button type="submit" class="fb__go">Save rating</button></div>
    </form>
    <section class="fb__res" id="fbRes" role="tabpanel" aria-labelledby="fbTabRes" hidden></section>
  </div>`;

  const form = dlg.querySelector('form'), msg = dlg.querySelector('.fb__msg'), res = dlg.querySelector('.fb__res');
  const warnEl = dlg.querySelector('.fb__warn');
  async function check() { warnEl.hidden = true; return []; }
  const box = dlg.querySelector('.fb__box'), nameIn = form.querySelector('[name=name]');
  nameIn.value = store.get(NAME_KEY, '');
  nameIn.addEventListener('change', () => store.set(NAME_KEY, nameIn.value.trim() || null));

  function showTab(t) {
    tab = t;
    dlg.querySelectorAll('[data-tab]').forEach(b => { const on = b.dataset.tab === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    form.hidden = t !== 'rate'; res.hidden = t !== 'results';
    if (t === 'results') loadResults();
  }
  async function loadResults() {
    res.innerHTML = '<p class="fb__note">Loading...</p>';
    const list = await check();
    const all = [...(list || []), ...readLocal()].sort((a, b) => b.ts - a.ts);
    renderResults(all);
  }
  function renderResults(all) {
    const by = new Map();
    for (const e of all) { if (!by.has(e.design)) by.set(e.design, []); by.get(e.design).push(e); }
    const keys = [...new Set([...designs.filter(d => d.shown).map(d => d.key), ...by.keys()])].sort();
    const avg = (l) => l.reduce((s, e) => s + e.rating, 0) / l.length;
    const fmt = (t) => new Date(t).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    res.innerHTML = `
      <p class="fb__note">Ratings are kept in this browser. Use Export CSV to collect them.</p>
      <table class="fb__sum"><thead><tr><th scope="col">Design</th><th scope="col">People</th><th scope="col">Average</th><th scope="col"><span class="sr">Bar</span></th></tr></thead><tbody>
      ${keys.map(k => { const l = by.get(k) || [], a = l.length ? avg(l) : 0;
        return `<tr class="${k === current ? 'is-cur' : ''}"><th scope="row">${esc(name(k))}</th><td>${l.length}</td><td>${l.length ? a.toFixed(1) : '-'}</td><td><i class="fb__bar" style="--v:${a / 10}"></i></td></tr>`; }).join('')}
      </tbody></table>
      <div class="fb__listhead"><h3>All ratings (${all.length})</h3>${all.length ? '<button type="button" class="fb__csv" data-csv>Export CSV</button>' : ''}</div>
      ${all.length ? `<ul class="fb__list">${all.map(e => `<li><b class="fb__score">${e.rating}</b>
        <div><p><strong>${esc(e.name)}</strong> rated ${esc(name(e.design))} <span>${esc(PAGE_NAMES[e.page] || '')}${e.view && e.view !== 'web' ? `, ${esc(VIEWS[e.view]?.label || e.view)}` : ''}${e.mode ? `, ${esc(e.mode)}` : ''} &middot; ${fmt(e.ts)}</span></p>
        ${e.comment ? `<q>${esc(e.comment)}</q>` : ''}</div>
        <button type="button" class="fb__del" data-del="${esc(e.id)}" aria-label="Delete ${esc(e.name)}'s rating of ${esc(name(e.design))}">${svg('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', 16)}</button></li>`).join('')}</ul>`
        : '<p class="fb__empty">No ratings yet. Ask someone to rate a design on the first tab.</p>'}`;
    res._all = all;
  }
  function csv(all) {
    const cell = (v) => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
    const rows = [['time', 'design', 'page', 'view', 'mode', 'name', 'rating', 'comment'],
      ...all.map(e => [new Date(e.ts).toISOString(), name(e.design), PAGE_NAMES[e.page] || e.page, e.view, e.mode, e.name, e.rating, e.comment])];
    const blob = new Blob(['﻿' + rows.map(r => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `mcentre-feedback-${new Date().toISOString().slice(0, 10)}.csv` });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(form), who = String(fd.get('name') || '').trim(), rating = +fd.get('rating');
    if (!who) { msg.textContent = 'Please enter your name.'; msg.dataset.tone = 'err'; nameIn.focus(); return; }
    if (!rating) { msg.textContent = 'Please pick a rating from 1 to 10.'; msg.dataset.tone = 'err'; form.querySelector('[name=rating]').focus(); return; }
    const entry = { id: uid(), ts: Date.now(), design: current, page: getPage(), view: getView(), mode: document.documentElement.dataset.mode || '', name: who, rating, comment: String(fd.get('comment') || '').trim() };
    const btn = form.querySelector('.fb__go'); btn.disabled = true;
    const saved = true;
    writeLocal([...readLocal(), entry]);
    btn.disabled = false;
    last = entry;
    store.set(NAME_KEY, who);
    form.reset(); nameIn.value = who; // keep the name; clear only the rating and comment
    msg.dataset.tone = saved ? 'ok' : 'warn';
    if (!saved) check();
    msg.innerHTML = `${saved ? 'Saved' : 'Kept in this browser only'}: ${esc(who)} gave ${esc(design?.label)} ${rating}/10. Change the name above for the next person. <button type="button" class="fb__undo" data-undo>Undo</button>`;
    form.querySelector('[name=rating]').focus();
  });
  dlg.addEventListener('click', async e => {
    if (e.target.closest('[data-close]')) return close();
    const t = e.target.closest('[data-tab]'); if (t) return showTab(t.dataset.tab);
    if (e.target.closest('[data-csv]')) return csv(res._all || []);
    const u = e.target.closest('[data-undo]');
    if (u && last) { await remove(last.id); msg.textContent = `Removed ${last.name}'s rating.`; last = null; nameIn.focus(); return; }
    const d = e.target.closest('[data-del]');
    if (d) {
      const entry = (res._all || []).find(x => x.id === d.dataset.del);
      if (entry && confirm(`Delete ${entry.name}'s rating (${entry.rating}/10 for ${name(entry.design)})? This can't be undone.`)) { await remove(entry.id); loadResults(); }
    }
  });
  async function remove(id) {
    writeLocal(readLocal().filter(e => e.id !== id));
  }
  dlg.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
    if (e.key === 'Tab') { // keep focus inside the dialog
      const f = [...box.querySelectorAll('button, input, textarea, [tabindex="0"]')].filter(x => !x.disabled && x.offsetParent && !(x.type === 'radio' && !x.checked && box.querySelector(`[name="${x.name}"]:checked`)));
      const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && e.target.closest('[role=tab]')) showTab(tab === 'rate' ? 'results' : 'rate'), dlg.querySelector(`[data-tab="${tab}"]`).focus();
  });
  function open() {
    from = document.activeElement;
    dlg.hidden = false; document.documentElement.classList.add('fb-open');
    msg.textContent = ''; showTab('rate'); check(); nameIn.value = store.get(NAME_KEY, nameIn.value);
    dlg.querySelector('.fb__sub').textContent = `${design?.label || ''}, ${PAGE_NAMES[getPage()] || 'Home'} page`;
    (nameIn.value ? form.querySelector('[name=rating]') : nameIn).focus();
  }
  function close() {
    dlg.hidden = true; document.documentElement.classList.remove('fb-open');
    (from && from.isConnected ? from : button).focus();
  }
  button.addEventListener('click', () => (dlg.hidden ? open() : close()));
  return { open, toggle() { dlg.hidden ? open() : close(); } };
}
return { VIEWS, VIEW_KEY, inFrame, ICONS, esc, readView, viewport, feedback };
});
