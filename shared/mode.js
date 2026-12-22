// Light / dark mode for every design. A classic (non-module) script, loaded in each page's <head>
// right after the referrer meta so the page never flashes the wrong mode:
//   <script src="../../shared/mode.js"></script>
// Sets <html data-mode="light|dark"> (always resolved, never "auto"); each design's style.css
// restyles its tokens under :root[data-mode="dark"] (or [data-mode="light"] for the dark-first designs F, J and M).
// Choice: "auto" (follow the OS, default), "light" or "dark", saved for all designs in localStorage
// (mcentre-mode). ?mode=light|dark|auto in the URL sets it too (handy for screenshots and links).
// One-off moves of each design's saved settings (colour dial, wishlist, compare list, budget, grid/list
// view) when the design folders are re-lettered. Step 1 (2026-12-01, first ranking) runs only for browsers
// that never had it; step 2 (2026-12-02, CTO ranking; old O folded in as it had briefly become B) and step 3 (E hidden) run once.
(function () {
  try {
    if (localStorage.getItem('mcentre-relettered-3') === '1') return;
    var done2 = localStorage.getItem('mcentre-relettered-2') === '1';
    var move = function (from, to) {
      var moves = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i), m = /^mcentre-(theme-)?([a-o])(-.*)?$/.exec(k);
        if (!m || (!m[1] && !m[3]) || from.indexOf(m[2]) < 0) continue;
        moves.push([k, 'mcentre-' + (m[1] || '') + to.charAt(from.indexOf(m[2])) + (m[3] || ''), localStorage.getItem(k)]);
      }
      moves.forEach(function (x) { localStorage.removeItem(x[0]); });
      moves.forEach(function (x) { localStorage.setItem(x[1], x[2]); });
    };
    if (!done2) {
      if (localStorage.getItem('mcentre-relettered') !== '1') move('bkgmjihldacef', 'abcdefghijklm');
      move('abcdefghijklmo', 'cefbhidjkalgme');
    }
    move('efg', 'gef'); // step 3 (2026-12-02, E hidden): old E -> G, F -> E, G -> F
    localStorage.setItem('mcentre-relettered', '1');
    localStorage.setItem('mcentre-relettered-2', '1');
    localStorage.setItem('mcentre-relettered-3', '1');
  } catch (e) { /* storage blocked */ }
})();
// Design N was reused on 2026-12-02 ("Cut-out"; the old N, "Telemetry", is archived): drop the old N's saved settings once.
(function () {
  try {
    if (localStorage.getItem('mcentre-n-reset') === '1') return;
    var drop = [];
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^mcentre-(theme-n|n-.*)$/.test(k) && k !== 'mcentre-n-reset') drop.push(k); }
    drop.forEach(function (k) { localStorage.removeItem(k); });
    localStorage.setItem('mcentre-n-reset', '1');
  } catch (e) { /* storage blocked */ }
})();
(function () {
  var KEY = 'mcentre-mode', CHOICES = ['auto', 'light', 'dark'];
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  var choice = 'auto';
  try {
    var q = new URLSearchParams(location.search).get('mode');
    if (CHOICES.indexOf(q) >= 0) { q === 'auto' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, q); }
    var s = localStorage.getItem(KEY);
    if (CHOICES.indexOf(s) >= 0) choice = s;
  } catch (e) { /* storage blocked: follow the OS */ }

  function resolved() { return choice === 'auto' ? (mq && mq.matches ? 'dark' : 'light') : choice; }
  function apply() {
    var m = resolved(), root = document.documentElement;
    if (root.dataset.mode === m) return;
    root.dataset.mode = m;
    root.style.colorScheme = m;
    document.dispatchEvent(new CustomEvent('mode:change', { detail: { mode: m, choice: choice } }));
  }
  apply();
  if (mq) (mq.addEventListener ? mq.addEventListener('change', apply) : mq.addListener(apply));

  window.mcentreMode = {
    get choice() { return choice; },
    get mode() { return resolved(); },
    set: function (c) {
      if (CHOICES.indexOf(c) < 0) return;
      choice = c;
      try { c === 'auto' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, c); } catch (e) { /* storage blocked */ }
      apply();
    },
  };
})();

// Tablet / Mobile preview (shared/review.js): hide the full-size page before first paint; the switcher
// then shows the same page in a centred frame. Not inside that frame, and only on design pages.
(function () {
  try {
    var v = localStorage.getItem('mcentre-view');
    if ((v !== 'tablet' && v !== 'mobile') || window.self !== window.top || !/\/designs\/[a-z]\//.test(location.pathname)) return;
    document.documentElement.dataset.view = v;
    var st = document.createElement('style');
    st.textContent = 'html[data-view]{overflow:hidden;background:#1f2430}html[data-view] body{visibility:hidden}' +
      'html[data-view] nav[aria-label="Design switcher"],html[data-view] .dsw-toast{visibility:visible}';
    document.head.appendChild(st);
  } catch (e) { /* storage blocked */ }
})();
