__mc.main('shared/switcher.js', ["shared/theme.js","shared/review.js"], async function (__import, __meta) { 'use strict';
// Floating "Design A / B / C / D" bar (collapses to A B C D + cog; the hovered item expands to its full name; position picked in the cog panel, default bottom right) with a colour dial. Include on every page of every design:
//   <script type="module" src="../../shared/switcher.js"></script>
// Keeps the current page name when switching, so the client compares like for like.
// The cog opens a colour panel (presets + custom Main / Accent), see shared/theme.js.
// The sun/moon button flips light/dark; the panel's Appearance row also offers Auto (follow the OS).
// Mode itself lives in shared/mode.js (loaded in <head> so there is no flash).
// Idle, the bar shows only the current design letter; hover, focus or a tap opens the full A-Z row.
// Keyboard (ignored while typing in a field): \ hides / shows the bar (saved for all designs),
// [ and ] go to the previous / next design on the same page, D flips light / dark,
// V cycles the preview size (Web / Tablet / Mobile), F opens the feedback form (see shared/review.js).
const { THEMES, readTheme, saveTheme, applyTheme, contrast } = __import('shared/theme.js');
const { viewport, feedback, inFrame, ICONS } = __import('shared/review.js');

const DESIGNS = [
  // Letters follow the ranking (A best). 2026-12-02 CTO ranking: A to F are shown; G to M are kept but disabled (old E hidden and moved to G).
  // Optional `pages: [...]` lists the shared pages a design has so far; the rest fall back to its home.
  // `disabled: true` hides a design from the bar and from [ / ] (its pages still load by direct URL).
  { key: 'a', label: 'Design A', ready: true },
  { key: 'b', label: 'Design B', ready: true },
  { key: 'c', label: 'Design C', ready: true },
  { key: 'd', label: 'Design D', ready: true },
  { key: 'e', label: 'Design E', ready: true },
  { key: 'f', label: 'Design F', ready: true },
  { key: 'g', label: 'Design G', ready: true, disabled: true },
  { key: 'h', label: 'Design H', ready: true, disabled: true },
  { key: 'i', label: 'Design I', ready: true, disabled: true },
  { key: 'j', label: 'Design J', ready: true, disabled: true },
  { key: 'k', label: 'Design K', ready: true, disabled: true },
  { key: 'l', label: 'Design L', ready: true, disabled: true },
  { key: 'm', label: 'Design M', ready: true, disabled: true },
  // Design N ("Cut-out", 2026-12-02).
  { key: 'n', label: 'Design N', ready: true },
];

const m = location.pathname.match(/\/designs\/([a-z])\/([^/]*)$/);
const current = m?.[1];
// Pages every design has; a design-only page (J's compare.html) maps to the other design's home.
// Designs shown in the bar. A disabled design appears only while you are on it, so the bar still works there.
const SHOWN = DESIGNS.filter(d => !d.disabled || d.key === current);
const SHARED_PAGES = ['index.html', 'shop.html', 'product.html', 'checkout.html'];
const pageOf = (path) => { const f = path.match(/\/designs\/[a-z]\/([^/]*)$/)?.[1]; return SHARED_PAGES.includes(f) ? f : 'index.html'; };
// Link to design d on the same page, keeping the query (product id, filters) when the page is shared.
function hrefFor(d, path = location.pathname, search = location.search) {
  const f = path.match(/\/designs\/[a-z]\/([^/]*)$/)?.[1], pg = pageOf(path);
  const keep = pg !== 'index.html' || f === 'index.html' || !f;
  return d.pages && !d.pages.includes(pg) ? `../${d.key}/index.html` : `../${d.key}/${pg}${keep ? search : ''}`;
}

// Where the bar sits: top|bottom + left|center|right, saved for all designs.
const POSITIONS = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'];
const POS_KEY = 'mcentre-switcher-pos';
let pos = 'bottom-right';
try { if (POSITIONS.includes(localStorage.getItem(POS_KEY))) pos = localStorage.getItem(POS_KEY); } catch { /* storage blocked */ }
const HIDE_KEY = 'mcentre-switcher-hidden';
let hidden = false;
try { hidden = localStorage.getItem(HIDE_KEY) === '1'; } catch { /* storage blocked */ }

const cfg = THEMES[current];
let theme = cfg ? readTheme(current) : null;
if (cfg) applyTheme(current, theme);

// Inside the Tablet / Mobile preview frame: no bar; follow mode and colour changes made in the outer bar.
if (inFrame) addEventListener('storage', e => {
  if (e.key === 'mcentre-mode') window.mcentreMode?.set(e.newValue || 'auto');
  if (cfg && e.key === `mcentre-theme-${current}`) { theme = readTheme(current); applyTheme(current, theme); }
});
else mountBar();

function mountBar() {

const cog = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';

const MODE = window.mcentreMode;
const sun = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>';
const moon = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>';

// "Design A" with the word "Design " collapsible, so the idle bar reads A B C D.
const tag = (d) => `<span class="dsw__w" aria-hidden="true">Design&nbsp;</span>${d.key.toUpperCase()}`;

const bar = document.createElement('nav');
bar.setAttribute('aria-label', 'Design switcher');
bar.innerHTML = `<style>
  .dsw{position:fixed;z-index:9999;display:flex;align-items:center;gap:2px;padding:5px;
    background:rgba(17,24,39,.92);border-radius:999px;box-shadow:0 8px 28px rgba(0,0,0,.28);font:600 13px/1 system-ui,sans-serif}
  .dsw>a,.dsw>.dsw__soon{display:flex;align-items:center;padding:9px 12px;border-radius:999px;color:#cbd5e1;text-decoration:none;white-space:nowrap;transition:padding .25s}
  .dsw>a:hover{color:#fff;background:rgba(255,255,255,.12)}
  .dsw>.on{background:#fff;color:#111827}
  .dsw>.dsw__soon{opacity:.45;cursor:not-allowed}
  .dsw[data-pos^=top]{top:18px}.dsw[data-pos^=bottom]{bottom:18px}
  .dsw[data-pos$=left]{left:18px}.dsw[data-pos$=right]{right:18px}.dsw[data-pos$=center]{left:50%;transform:translateX(-50%)}
  /* collapsed: "A B C" + cog; only the item under the pointer (or keyboard focus) expands to "Design A" */
  .dsw__w{display:inline-block;max-width:0;overflow:hidden;opacity:0;transition:max-width .25s,opacity .2s}
  .dsw>a:hover .dsw__w,.dsw>a:focus-visible .dsw__w,.dsw>.dsw__soon:hover .dsw__w{max-width:60px;opacity:1}
  .dsw>a:hover,.dsw>a:focus-visible{padding:9px 16px}
  .dsw__mode{width:33px;height:33px;margin-left:2px;border:0;border-left:1px solid rgba(255,255,255,.15);background:none;color:#cbd5e1;display:grid;place-items:center;cursor:pointer;padding:0 0 0 2px}
  .dsw__mode:hover{color:#fff}.dsw__mode:focus-visible{outline:2px solid #60a5fa;outline-offset:2px}
  .dsw__mode+.dsw__cog{border-left:0;margin-left:0}
  .tmode{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;padding-top:14px;border-top:1px solid rgba(255,255,255,.1)}
  .tmode b{display:block;color:#fff;font-size:13px}
  .tmode__seg{display:flex;gap:2px;padding:3px;border:1px solid rgba(255,255,255,.15);border-radius:999px}
  .tmode__seg button{border:0;border-radius:999px;background:none;color:#cbd5e1;padding:6px 11px;font:600 12px system-ui,sans-serif;cursor:pointer}
  .tmode__seg button:hover{color:#fff;background:rgba(255,255,255,.08)}
  .tmode__seg button.is-on{background:#fff;color:#111827}
  .dsw__cog{width:33px;height:33px;margin-left:2px;border:0;border-left:1px solid rgba(255,255,255,.15);border-radius:0 999px 999px 0;background:none;color:#cbd5e1;display:grid;place-items:center;cursor:pointer;padding:0 0 0 2px}
  .dsw__cog:hover,.dsw__cog[aria-expanded=true]{color:#fff}
  .dsw__cog svg{transition:transform .4s}.dsw__cog[aria-expanded=true] svg{transform:rotate(90deg)}
  .dsw__cog:focus-visible,.tpanel :focus-visible{outline:2px solid #60a5fa;outline-offset:2px}
  .tpanel{position:absolute;width:min(340px,calc(100vw - 24px));padding:16px;border-radius:16px;
    background:#111827;color:#e5e7eb;box-shadow:0 18px 50px rgba(0,0,0,.4);font:500 13px/1.4 system-ui,sans-serif;cursor:default}
  .tpanel[hidden]{display:none}
  [data-pos^=bottom] .tpanel{bottom:calc(100% + 12px)}[data-pos^=top] .tpanel{top:calc(100% + 12px)}
  [data-pos$=right] .tpanel{right:0}[data-pos$=left] .tpanel{left:0}[data-pos$=center] .tpanel{left:50%;transform:translateX(-50%)}
  .tpos{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;padding-top:14px;border-top:1px solid rgba(255,255,255,.1)}
  .tpos b{display:block;color:#fff;font-size:13px}
  .tpos__grid{display:grid;grid-template-columns:repeat(3,28px);gap:4px;padding:4px;border:1px solid rgba(255,255,255,.15);border-radius:8px}
  .tpos__grid button{height:20px;border:0;border-radius:4px;background:rgba(255,255,255,.1);cursor:pointer;padding:0}
  .tpos__grid button:hover{background:rgba(255,255,255,.28)}
  .tpos__grid button.is-on{background:#fff}
  .tpanel h2{margin:0 0 2px;font-size:14px;font-weight:700;color:#fff}
  .tpanel p{margin:0;color:#9ca3af;font-size:12px}
  .tpanel__presets{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:14px 0}
  .tpre{display:grid;justify-items:center;gap:6px;padding:8px 2px;border:1px solid transparent;border-radius:10px;background:none;color:#d1d5db;cursor:pointer;font:500 11px/1.2 system-ui,sans-serif;text-align:center}
  .tpre:hover{background:rgba(255,255,255,.06)}
  .tpre.is-on{border-color:#fff;color:#fff}
  .tpre i{width:30px;height:30px;border-radius:50%;box-shadow:0 0 0 2px rgba(255,255,255,.18)}
  .tpanel__roles{display:grid;gap:10px;padding-top:14px;border-top:1px solid rgba(255,255,255,.1)}
  .trole{display:grid;grid-template-columns:36px 1fr auto;gap:10px;align-items:center}
  .trole input[type=color]{width:36px;height:36px;padding:0;border:0;border-radius:8px;background:none;cursor:pointer}
  .trole input[type=color]::-webkit-color-swatch-wrapper{padding:0}.trole input[type=color]::-webkit-color-swatch{border:2px solid rgba(255,255,255,.25);border-radius:8px}
  .trole b{display:block;color:#fff;font-size:13px}.trole small{color:#9ca3af;font-size:11.5px}
  .trole code{font:500 12px ui-monospace,monospace;color:#d1d5db;text-transform:uppercase}
  .trole em{grid-column:2/-1;font-style:normal;font-size:11.5px;color:#fbbf24}
  .tpanel__foot{display:flex;justify-content:space-between;align-items:center;margin-top:14px}
  .tpanel__foot button{border:1px solid rgba(255,255,255,.2);background:none;color:#e5e7eb;border-radius:999px;padding:7px 14px;font:600 12px system-ui,sans-serif;cursor:pointer}
  .tpanel__foot button:hover{background:rgba(255,255,255,.08)}

  /* review tools (shared/review.js): preview size, feedback */
  .dsw__ic{width:33px;height:33px;margin-left:2px;border:0;border-radius:999px;background:none;color:#cbd5e1;display:grid;place-items:center;cursor:pointer;padding:0}
  .dsw__view{border-left:1px solid rgba(255,255,255,.15);border-radius:0;padding-left:2px}
  .dsw__ic:hover,.dsw__ic[aria-expanded=true]{color:#fff}.dsw__ic:focus-visible,.vmenu :focus-visible,.fb :focus-visible{outline:2px solid #60a5fa;outline-offset:2px}
  .vmenu{position:absolute;min-width:200px;padding:8px;border-radius:14px;background:#111827;color:#e5e7eb;box-shadow:0 18px 50px rgba(0,0,0,.4);font:500 13px/1.3 system-ui,sans-serif}
  .vmenu[hidden]{display:none}
  [data-pos^=bottom] .vmenu{bottom:calc(100% + 12px)}[data-pos^=top] .vmenu{top:calc(100% + 12px)}
  [data-pos$=right] .vmenu{right:0}[data-pos$=left] .vmenu{left:0}[data-pos$=center] .vmenu{left:50%;transform:translateX(-50%)}
  .vmenu__h{margin:4px 8px 6px;color:#9ca3af;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}
  .vmenu button{display:grid;grid-template-columns:20px 1fr auto;gap:10px;align-items:center;width:100%;min-height:40px;padding:8px 10px;border:0;border-radius:9px;background:none;color:#e5e7eb;font:600 13px system-ui,sans-serif;text-align:left;cursor:pointer}
  .vmenu button:hover{background:rgba(255,255,255,.08)}
  .vmenu button[aria-checked=true]{background:#fff;color:#111827}
  .vmenu small{color:inherit;opacity:.7;font-weight:500;font-size:12px}
  .dsw-stage{position:fixed;inset:0;z-index:9998;display:grid;place-items:center;align-content:center;gap:10px;background:#1f2430;
    background-image:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1px);background-size:22px 22px;visibility:visible}
  .dsw-stage__dev{border:10px solid #0b0d12;border-radius:28px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(255,255,255,.12),0 30px 80px rgba(0,0,0,.5)}
  html[data-view=tablet] .dsw-stage__dev{border-radius:22px}
  .dsw-stage__dev iframe{display:block;width:100%;height:100%;border:0;background:#fff}
  .dsw-stage__cap{margin:0;color:#aab0bd;font:500 12px system-ui,sans-serif}
  .fb{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:16px;visibility:visible}
  .fb[hidden]{display:none}
  .fb__scrim{position:absolute;inset:0;background:rgba(3,7,18,.6)}
  .fb__box{position:relative;width:min(520px,100%);max-height:calc(100dvh - 32px);overflow:auto;padding:20px;border-radius:18px;background:#111827;color:#e5e7eb;
    box-shadow:0 24px 70px rgba(0,0,0,.5);font:500 14px/1.45 system-ui,sans-serif;overscroll-behavior:contain}
  .fb__head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
  .fb h2{margin:0;color:#fff;font-size:18px;font-weight:700}.fb__sub{margin:2px 0 0;color:#9ca3af;font-size:13px}
  .fb__x{width:36px;height:36px;margin:-6px -6px 0 0;border:0;border-radius:999px;background:none;color:#cbd5e1;display:grid;place-items:center;cursor:pointer}
  .fb__x:hover{background:rgba(255,255,255,.08);color:#fff}
  .fb__tabs{display:flex;gap:2px;margin:16px 0;padding:3px;border:1px solid rgba(255,255,255,.15);border-radius:999px;width:max-content;max-width:100%}
  .fb__tabs button{border:0;border-radius:999px;background:none;color:#cbd5e1;padding:8px 14px;font:600 13px system-ui,sans-serif;cursor:pointer}
  .fb__tabs button:hover{color:#fff}.fb__tabs button[aria-selected=true]{background:#fff;color:#111827}
  .fb__form[hidden],.fb__res[hidden]{display:none}
  .fb__field{display:grid;gap:6px;margin-bottom:16px}.fb__field>span,.fb__rate legend{color:#fff;font-weight:600;font-size:14px}
  .fb__field small{color:#9ca3af;font-weight:500}
  .fb input:not([type=radio]),.fb textarea{width:100%;box-sizing:border-box;padding:11px 12px;border:1px solid rgba(255,255,255,.22);border-radius:10px;background:#0b1220;color:#fff;font:500 15px/1.4 system-ui,sans-serif}
  .fb textarea{resize:vertical;min-height:72px}
  .fb input::placeholder,.fb textarea::placeholder{color:#7c8494}
  .fb input:focus,.fb textarea:focus{outline:2px solid #60a5fa;outline-offset:1px;border-color:transparent}
  .fb__rate{margin:0 0 16px;padding:0;border:0;min-width:0}.fb__rate legend{padding:0;margin-bottom:8px}
  .fb__scale{display:grid;grid-template-columns:repeat(10,1fr);gap:5px}
  .fb__scale label{position:relative}
  .fb__scale input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}
  .fb__scale span{display:grid;place-items:center;height:44px;border:1px solid rgba(255,255,255,.22);border-radius:10px;color:#e5e7eb;font-weight:700;font-size:15px}
  .fb__scale label:hover span{border-color:#fff}
  .fb__scale input:checked+span{background:#fff;color:#111827;border-color:#fff}
  .fb__scale input:focus-visible+span{outline:2px solid #60a5fa;outline-offset:2px}
  .fb__ends{display:flex;justify-content:space-between;margin:6px 0 0;color:#9ca3af;font-size:12px}
  .fb__msg{min-height:20px;margin:0 0 12px;font-size:13px;color:#cbd5e1}.fb__msg[data-tone=err]{color:#fca5a5}.fb__msg[data-tone=ok]{color:#86efac}.fb__msg[data-tone=warn]{color:#fcd34d}
  .fb__warn{margin:0 0 14px;padding:10px 12px;border:1px solid #f59e0b;border-radius:10px;color:#fde68a;font-size:12.5px}.fb__warn[hidden]{display:none}.fb__warn code{color:#fff}.fb__warn b{color:#fff}
  .fb__undo{border:0;background:none;color:#fff;text-decoration:underline;font:600 13px system-ui,sans-serif;cursor:pointer;padding:0 2px}
  .fb__actions{display:flex;justify-content:flex-end}
  .fb__go,.fb__csv{border:0;border-radius:999px;background:#fff;color:#111827;padding:11px 20px;font:700 14px system-ui,sans-serif;cursor:pointer}
  .fb__go:hover,.fb__csv:hover{background:#e5e7eb}.fb__go:disabled{opacity:.6}
  .fb__csv{padding:8px 14px;font-size:13px}
  .fb__note{margin:0 0 14px;color:#9ca3af;font-size:12.5px}.fb__note code{color:#e5e7eb;font-size:12px}
  .fb__sum{width:100%;border-collapse:collapse;font-size:13.5px}
  .fb__sum th,.fb__sum td{padding:8px 6px;border-bottom:1px solid rgba(255,255,255,.1);text-align:left;font-weight:500}
  .fb__sum thead th{color:#9ca3af;font-size:12px;font-weight:600}
  .fb__sum tbody th{color:#fff;font-weight:600}.fb__sum tr.is-cur th{text-decoration:underline;text-underline-offset:3px}
  .fb__sum td:nth-child(3){color:#fff;font-weight:700;font-variant-numeric:tabular-nums}
  .fb__sum td:last-child{width:38%}
  .fb__bar{display:block;height:8px;border-radius:99px;background:linear-gradient(90deg,#fff calc(var(--v)*100%),rgba(255,255,255,.12) 0)}
  .fb .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
  .fb__listhead{display:flex;justify-content:space-between;align-items:center;margin:18px 0 8px}.fb__listhead h3{margin:0;color:#fff;font-size:14px}
  .fb__list{list-style:none;margin:0;padding:0;display:grid;gap:8px}
  .fb__list li{display:grid;grid-template-columns:40px 1fr auto;gap:10px;align-items:start;padding:10px;border:1px solid rgba(255,255,255,.1);border-radius:12px}
  .fb__score{display:grid;place-items:center;height:40px;border-radius:10px;background:#fff;color:#111827;font-size:16px}
  .fb__list p{margin:0;color:#cbd5e1;font-size:13px}.fb__list strong{color:#fff}.fb__list span{display:block;color:#9ca3af;font-size:12px}
  .fb__list q{display:block;margin-top:4px;color:#e5e7eb;font-size:13px;quotes:none}
  .fb__del{width:36px;height:36px;border:0;border-radius:999px;background:none;color:#9ca3af;display:grid;place-items:center;cursor:pointer}
  .fb__del:hover{background:rgba(255,255,255,.08);color:#fca5a5}
  .fb__empty{color:#9ca3af;font-size:13px}
  html.fb-open{overflow:hidden}
  html[data-view]{overflow:hidden}html[data-view] body{visibility:hidden}html[data-view] nav[aria-label="Design switcher"],html[data-view] .dsw-toast{visibility:visible}
  @media (max-width:480px){.fb__scale{grid-template-columns:repeat(5,1fr)}.fb__box{padding:16px}}
  @media print{.dsw,.dsw-stage,.fb{display:none}}
  @media (prefers-reduced-motion:reduce){.dsw__cog svg,.dsw__w,.dsw>a{transition:none}}
  @media (max-width:640px){.dsw[data-pos^=top]{top:12px}.dsw[data-pos^=bottom]{bottom:12px}.dsw[data-pos$=left]{left:12px}.dsw[data-pos$=right]{right:12px}}
  html.no-scroll .dsw{opacity:0;pointer-events:none}
  /* compact: only the current letter until the bar is hovered, focused, tapped open or its panel is open */
  .dsw:not(:hover):not(:focus-within):not(.is-open):not(.is-wide)>a:not(.on),
  .dsw:not(:hover):not(:focus-within):not(.is-open):not(.is-wide)>.dsw__soon{display:none}
  .dsw.is-hidden{display:none}
  .dsw__kbd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;padding-top:14px;border-top:1px solid rgba(255,255,255,.1)}
  .dsw__kbd b{display:block;color:#fff;font-size:13px}
  .dsw__kbd dl{display:grid;grid-template-columns:auto auto;gap:5px 8px;margin:0;align-items:center;font-size:12px;color:#cbd5e1}
  .dsw__kbd dt{justify-self:end}.dsw__kbd dd{margin:0}
  kbd.dsw__k{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 5px;border:1px solid rgba(255,255,255,.25);border-bottom-width:2px;border-radius:5px;font:600 11px ui-monospace,monospace;color:#fff}
  .dsw-toast{position:fixed;z-index:9999;left:50%;bottom:24px;transform:translateX(-50%);padding:10px 16px;border-radius:999px;background:rgba(17,24,39,.94);color:#e5e7eb;font:500 13px/1.3 system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.28);transition:opacity .3s}
  .dsw-toast[hidden]{display:block;opacity:0;pointer-events:none}
</style><div class="dsw${hidden ? ' is-hidden' : ''}" data-pos="${pos}" title="Shortcuts: \\ hide or show, [ ] previous or next design, D light or dark, V preview size, F feedback">${SHOWN.map(d =>
  d.key === current ? `<a class="on" aria-current="page" href="#" aria-label="${d.label}">${tag(d)}</a>`
  : d.ready ? `<a href="${hrefFor(d)}" aria-label="${d.label}" data-key="${d.key}">${tag(d)}</a>`
  : `<span class="dsw__soon" title="Coming soon">${tag(d)}</span>`).join('')}
  <button type="button" class="dsw__ic dsw__view" aria-haspopup="menu" aria-expanded="false" aria-controls="vmenu"></button>
  <div class="vmenu" id="vmenu" role="menu" aria-label="Preview size" hidden></div>
  <button type="button" class="dsw__ic dsw__fb" aria-label="Give feedback" title="Feedback (F)">${ICONS.feedback}</button>
  ${MODE ? `<button type="button" class="dsw__mode"></button>` : ''}
  ${cfg ? `<button type="button" class="dsw__cog" aria-label="Colours" aria-expanded="false" aria-controls="tpanel">${cog}</button>
  <div class="tpanel" id="tpanel" role="dialog" aria-label="Colours" hidden></div>` : ''}</div>`;
document.body.append(bar);

const dsw = bar.querySelector('.dsw');
// Touch screens have no hover: tapping the current letter opens the full row, tapping outside closes it.
bar.querySelector('.dsw > .on')?.addEventListener('click', e => { e.preventDefault(); dsw.classList.toggle('is-wide'); });
document.addEventListener('click', e => { if (!e.composedPath().includes(bar)) dsw.classList.remove('is-wide'); });

const toast = document.createElement('div');
toast.className = 'dsw-toast'; toast.setAttribute('role', 'status'); toast.hidden = true;
document.body.append(toast);
let toastTimer;
function say(msg) {
  toast.textContent = msg; toast.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
}
function setHidden(on) {
  hidden = on;
  dsw.classList.toggle('is-hidden', on);
  try { localStorage.setItem(HIDE_KEY, on ? '1' : '0'); } catch { /* storage blocked */ }
  if (on) { bar.querySelector('#tpanel')?.setAttribute('hidden', ''); dsw.classList.remove('is-open', 'is-wide'); }
  say(on ? 'Design switcher hidden. Press \\ to show it.' : 'Design switcher shown. Press \\ to hide it.');
}
// Preview size (Web / Tablet / Mobile) and feedback, see shared/review.js.
const vp = viewport({
  button: bar.querySelector('.dsw__view'), menu: bar.querySelector('#vmenu'), say,
  // the page inside the frame changed: keep the address bar and the design links in step with it
  onNavigate(loc) {
    const k = loc.pathname.match(/\/designs\/([a-z])\//)?.[1];
    if (!k) return;
    if (k !== current) { location.replace(loc.href); return; }
    if (loc.href !== location.href) history.replaceState(null, '', loc.pathname + loc.search + loc.hash);
    dsw.querySelectorAll(':scope > a[data-key]').forEach(a => { a.href = hrefFor(DESIGNS.find(d => d.key === a.dataset.key), loc.pathname, loc.search); });
  },
});
const fb = feedback({
  button: bar.querySelector('.dsw__fb'), host: document.body, current,
  designs: DESIGNS.map(d => ({ key: d.key, label: d.label, shown: !d.disabled })),
  getPage: () => pageOf(location.pathname), getView: () => vp.view,
});
const typing = (el) => el?.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || typing(e.target)) return;
  if (e.key === '\\') { e.preventDefault(); setHidden(!hidden); return; }
  if ((e.key === 'd' || e.key === 'D') && MODE) {
    e.preventDefault();
    const dark = MODE.mode !== 'dark';
    MODE.set(dark ? 'dark' : 'light');
    say(dark ? 'Dark mode. Press D for light.' : 'Light mode. Press D for dark.');
    return;
  }
  if (e.key === '[' || e.key === ']') {
    const all = [...dsw.querySelectorAll(':scope > a')];
    const i = all.findIndex(a => a.classList.contains('on'));
    if (i < 0) return;
    e.preventDefault();
    // step over a disabled design even when you are on it, so [ / ] never land on one
    const off = new Set(DESIGNS.filter(d => d.disabled).map(d => d.label));
    const step = e.key === ']' ? 1 : -1;
    let j = i, next;
    do { j = (j + step + all.length) % all.length; next = all[j]; } while (off.has(next.getAttribute('aria-label')) && j !== i);
    location.href = next.href;
    return;
  }
  if (e.key === 'v' || e.key === 'V') { e.preventDefault(); vp.next(); return; }
  if (e.key === 'f' || e.key === 'F') { e.preventDefault(); fb.toggle(); }
});

// light / dark toggle: flips the resolved mode (an explicit choice, so it sticks across designs)
const modeBtn = bar.querySelector('.dsw__mode');
function paintMode() {
  if (!modeBtn) return;
  const dark = MODE.mode === 'dark';
  modeBtn.innerHTML = dark ? sun : moon;
  modeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  modeBtn.title = dark ? 'Light mode' : 'Dark mode';
}
paintMode();
modeBtn?.addEventListener('click', () => MODE.set(MODE.mode === 'dark' ? 'light' : 'dark'));
document.addEventListener('mode:change', paintMode);

if (cfg) {
  const btn = bar.querySelector('.dsw__cog'), panel = bar.querySelector('#tpanel');
  const original = cfg.presets.find(p => p.name === 'Original');
  const now = () => ({ main: theme?.main || original.main, accent: theme?.accent || original.accent });
  const same = (a, b) => a.toLowerCase() === b.toLowerCase();

  function warn(role, c) {
    const textOn = cfg.roles[role][3];
    if (textOn === 'auto') return '';
    return contrast(c, '#ffffff') < 3 ? '<em>Light colour: white text on it will be hard to read.</em>' : '';
  }
  function render() {
    const cur = now();
    panel.innerHTML = `<h2>Colours</h2><p>Try the ${DESIGNS.find(d => d.key === current).label} look in other colours. Saved in this browser only.</p>
      <div class="tpanel__presets">${cfg.presets.map((p, i) => {
        const on = same(p.main, cur.main) && same(p.accent, cur.accent);
        return `<button type="button" class="tpre ${on ? 'is-on' : ''}" data-preset="${i}" aria-pressed="${on}"><i style="background:linear-gradient(135deg,${p.main} 50%,${p.accent} 50%)"></i>${p.name}</button>`;
      }).join('')}</div>
      <div class="tpanel__roles">${['main', 'accent'].map(r => `<label class="trole">
        <input type="color" data-role="${r}" value="${cur[r]}" aria-label="${cfg.roles[r][0]} colour">
        <span><b>${cfg.roles[r][0]}</b><small>${cfg.roles[r][1]}</small></span><code>${cur[r]}</code>${warn(r, cur[r])}</label>`).join('')}</div>
      ${MODE ? `<div class="tmode"><span><b>Appearance</b><p>Auto follows your device.</p></span>
        <div class="tmode__seg" role="group" aria-label="Appearance">${['auto', 'light', 'dark'].map(c => `<button type="button" data-mode="${c}" class="${c === MODE.choice ? 'is-on' : ''}" aria-pressed="${c === MODE.choice}">${c[0].toUpperCase() + c.slice(1)}</button>`).join('')}</div></div>` : ''}
      <div class="tpos"><span><b>Position</b><p>Move this bar to any edge.</p></span>
        <div class="tpos__grid" role="group" aria-label="Bar position">${POSITIONS.map(p => `<button type="button" data-pos="${p}" class="${p === pos ? 'is-on' : ''}" aria-pressed="${p === pos}" aria-label="${p.replace('-', ' ')}"></button>`).join('')}</div></div>
      <div class="dsw__kbd"><span><b>Shortcuts</b><p>Not while typing in a field.</p></span>
        <dl><dt><kbd class="dsw__k">\\</kbd></dt><dd>Hide or show this bar</dd><dt><kbd class="dsw__k">[</kbd> <kbd class="dsw__k">]</kbd></dt><dd>Previous or next design</dd><dt><kbd class="dsw__k">D</kbd></dt><dd>Light or dark mode</dd><dt><kbd class="dsw__k">V</kbd></dt><dd>Web, tablet or mobile</dd><dt><kbd class="dsw__k">F</kbd></dt><dd>Feedback</dd></dl></div>
      <div class="tpanel__foot"><p>Brand colours from the mCentre logo.</p><button type="button" data-reset>Reset</button></div>`;
  }
  function set(t) {
    theme = t;
    saveTheme(current, t);
    applyTheme(current, t);
  }
  const open = (on) => {
    panel.hidden = !on; btn.setAttribute('aria-expanded', on); bar.querySelector('.dsw').classList.toggle('is-open', on);
    if (on) { render(); panel.querySelector('.tpre.is-on, .tpre')?.focus(); }
  };
  btn.addEventListener('click', () => open(panel.hidden));
  panel.addEventListener('click', e => {
    const p = e.target.closest('[data-preset]');
    if (p) { const { main, accent } = cfg.presets[+p.dataset.preset]; set({ main, accent }); render(); panel.querySelector(`[data-preset="${p.dataset.preset}"]`).focus(); }
    if (e.target.closest('[data-reset]')) { set(null); render(); }
    const md = e.target.closest('.tmode [data-mode]');
    if (md) { MODE.set(md.dataset.mode); render(); panel.querySelector(`.tmode [data-mode="${md.dataset.mode}"]`).focus(); }
    const ps = e.target.closest('.tpos [data-pos]');
    if (ps) {
      pos = ps.dataset.pos;
      bar.querySelector('.dsw').dataset.pos = pos;
      try { localStorage.setItem(POS_KEY, pos); } catch { /* storage blocked */ }
      render(); panel.querySelector(`.tpos [data-pos="${pos}"]`).focus();
    }
  });
  // live preview while dragging; re-render (swatch highlight, warning) on commit
  panel.addEventListener('input', e => {
    const r = e.target.dataset.role; if (!r) return;
    const t = { ...now(), [r]: e.target.value };
    theme = t; applyTheme(current, t);
    e.target.closest('.trole').querySelector('code').textContent = e.target.value;
  });
  panel.addEventListener('change', e => { if (e.target.dataset.role) { set(now()); render(); panel.querySelector(`[data-role="${e.target.dataset.role}"]`).focus(); } });
  document.addEventListener('click', e => { if (!panel.hidden && !e.composedPath().includes(bar)) open(false); /* composedPath survives re-render */ });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus(); } });
}
}
return {  };
});
