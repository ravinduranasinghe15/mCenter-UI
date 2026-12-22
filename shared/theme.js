__mc.def('shared/theme.js', [], async function (__import, __meta) { 'use strict';
// Colour dial for the prototypes: each design maps two roles, "Main" and
// "Accent", onto its own CSS tokens. Presets are per design; the first is always
// mCentre's brand colours (sampled from shared/logo.png: navy #243f87, red #cf202d).
// The choice is saved per design in localStorage and applied as inline custom
// properties on <html>, so it overrides each style.css :root without editing it.

const BRAND = { navy: '#243f87', red: '#cf202d' };

const darker = (c, pct = 82) => `color-mix(in srgb, ${c} ${pct}%, #000)`;

// roles: [label, hint, apply(colour) -> {cssVar: value}, textOn ('white' | 'auto')]
const THEMES = {
  a: {
    roles: {
      main: ['Main', 'Blue bar, buttons, links', c => ({ '--blue': c, '--blue-d': darker(c), '--navy': darker(c, 42) }), 'white'],
      accent: ['Accent', 'Sale badges, cart count, deals', c => ({ '--red': c }), 'white'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.navy, accent: BRAND.red },
      { name: 'Original', main: '#1a55e3', accent: '#e5252c' },
      { name: 'Emerald', main: '#0f7a5c', accent: '#e8590c' },
      { name: 'Graphite', main: '#1f2937', accent: '#e11d48' },
      { name: 'Royal', main: '#5b3cc4', accent: '#f43f5e' },
    ],
  },
  c: {
    roles: {
      main: ['Main', 'Buttons, links, prices', c => ({ '--blue': c, '--blue-d': darker(c) }), 'white'],
      accent: ['Accent', 'Tags, hero disc, highlights', c => ({ '--yellow': c, '--on-yellow': onColour(c) }), 'auto'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.navy, accent: BRAND.red },
      { name: 'Original', main: '#2271e8', accent: '#ffe100' },
      { name: 'Sunset', main: '#d9480f', accent: '#ffd43b' },
      { name: 'Forest', main: '#1b7a4b', accent: '#c6f26b' },
      { name: 'Grape', main: '#6d3fd8', accent: '#ffc9e3' },
    ],
  },
  l: {
    roles: {
      main: ['Main', 'Buttons, prices, tags, category tab', c => ({ '--red': c, '--red-d': darker(c) }), 'white'],
      accent: ['Accent', 'Nav bar, footer, dark buttons', c => ({ '--bar': c }), 'white'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.red, accent: BRAND.navy },
      { name: 'Original', main: '#e21c1c', accent: '#111111' },
      { name: 'Ocean', main: '#0e7490', accent: '#0b1f2a' },
      { name: 'Ember', main: '#ea580c', accent: '#1c1917' },
      { name: 'Violet', main: '#7c3aed', accent: '#1e1b4b' },
    ],
  },
  k: {
    roles: {
      main: ['Main', 'Headings, prices, add to cart', c => ({ '--main': c, '--main-d': darker(c) }), 'white'],
      accent: ['Accent', 'Price tag, next button, statement text', c => ({ '--accent': c, '--on-accent': onColour(c) }), 'auto'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.navy, accent: BRAND.red },
      { name: 'Original', main: '#a3271c', accent: '#f6b042' },
      { name: 'Olive', main: '#4d5d2a', accent: '#e9c46a' },
      { name: 'Ink', main: '#1d2b4f', accent: '#7fd1c1' },
      { name: 'Plum', main: '#6b2147', accent: '#f4a7b9' },
    ],
  },
  f: {
    roles: {
      main: ['Main', 'Gradient start, buttons, glow', c => ({ '--main': c, '--main-d': darker(c) }), 'white'],
      accent: ['Accent', 'Gradient end, badges, highlights', c => ({ '--accent': c }), 'white'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.navy, accent: BRAND.red },
      { name: 'Original', main: '#7c3aed', accent: '#ec4899' },
      { name: 'Aurora', main: '#0891b2', accent: '#22c55e' },
      { name: 'Sunset', main: '#ea580c', accent: '#db2777' },
      { name: 'Cyber', main: '#2563eb', accent: '#a3e635' },
    ],
  },
  // Category vibes (designs/m/vibes.js) keep their own colours; the dial drives buttons, links and the default vibe.
  m: {
    roles: {
      main: ['Main', 'Buttons, links, default glow', c => ({ '--main': c, '--main-d': darker(c) }), 'white'],
      accent: ['Accent', 'Sale tags, cart count, second glow', c => ({ '--accent': c }), 'white'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.navy, accent: BRAND.red },
      { name: 'Original', main: '#3b6cff', accent: '#ff4d5e' },
      { name: 'Volt', main: '#0f9d6b', accent: '#f59e0b' },
      { name: 'Ember', main: '#e2500f', accent: '#c026d3' },
      { name: 'Orchid', main: '#7c4dff', accent: '#ff3d81' },
    ],
  },
  // Pink (--pink) is a fixed third colour; the dial drives the colour tiles and the bar.
  e: {
    roles: {
      main: ['Main', 'Colour tiles, buttons, links', c => ({ '--main': c, '--main-d': darker(c) }), 'white'],
      accent: ['Accent', 'Header bar, lime tiles, add buttons', c => ({ '--accent': c, '--on-accent': onColour(c) }), 'auto'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.navy, accent: BRAND.red },
      { name: 'Original', main: '#5340f0', accent: '#d9f23c' },
      { name: 'Fintech', main: '#0f5c3a', accent: '#b6f01e' },
      { name: 'Tangerine', main: '#1d3fb8', accent: '#ffb224' },
      { name: 'Ink', main: '#17171c', accent: '#7df0c8' },
    ],
  },
  // Yellow, green and black tiles are fixed; the dial drives the red (buttons, sale banner) and blue (tile, slide dots).
  d: {
    roles: {
      main: ['Main', 'Buttons, sale discs, red tile and banner', c => ({ '--main': c, '--main-d': darker(c) }), 'white'],
      accent: ['Accent', 'Blue tile, slide dots, focus rings', c => ({ '--accent': c }), 'white'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.red, accent: BRAND.navy },
      { name: 'Original', main: '#e02a2a', accent: '#2563eb' },
      { name: 'Coral', main: '#d9480f', accent: '#0f766e' },
      { name: 'Berry', main: '#be185d', accent: '#6d28d9' },
      { name: 'Ocean', main: '#0369a1', accent: '#e11d48' },
    ],
  },
  // A's roles in G's layout: Main acts (buttons, prices, blue tile and band), Accent shouts (tags, discs, yellow tile and band).
  i: {
    roles: {
      main: ['Main', 'Buttons, prices, blue tile and sale band', c => ({ '--main': c, '--main-d': darker(c) }), 'white'],
      accent: ['Accent', 'Tags, hero disc, yellow tile and band', c => ({ '--accent': c, '--on-accent': onColour(c) }), 'auto'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.navy, accent: BRAND.red },
      { name: 'Original', main: '#1f68d8', accent: '#ffe100' },
      { name: 'Sunset', main: '#c2410c', accent: '#ffd43b' },
      { name: 'Forest', main: '#1b7a4b', accent: '#c6f26b' },
      { name: 'Grape', main: '#6d3fd8', accent: '#ffc9e3' },
    ],
  },
  // Neo-brutalist: Main is the loud page frame (and solid tags); Accent is the second ticker band and sale fills.
  // Ink, paper and rules are fixed; text never takes a dial colour, so any pick still reads in both modes.
  h: {
    roles: {
      main: ['Main', 'Page frame, tags, active states', c => ({ '--main': c, '--on-main': onColour(c) }), 'auto'],
      accent: ['Accent', 'Second ticker band, sale fills, highlights', c => ({ '--accent': c, '--on-accent': onColour(c) }), 'auto'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.navy, accent: BRAND.red },
      { name: 'Original', main: '#ff6b00', accent: '#ff90e8' },
      { name: 'Mint', main: '#1fb57a', accent: '#ffd23f' },
      { name: 'Grape', main: '#7b3fe4', accent: '#c6ff3d' },
      { name: 'Tomato', main: '#f0412c', accent: '#8fd3ff' },
    ],
  },
  // Main is the night sea (buttons, stages, links on paper); Accent is the firefly amber (tags, badges, sparks).
  j: {
    roles: {
      main: ['Main', 'Buttons, night stages, links', c => ({ '--main': c, '--main-d': darker(c) }), 'white'],
      accent: ['Accent', 'Tags, cart count, fireflies', c => ({ '--accent': c, '--on-accent': onColour(c) }), 'auto'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.navy, accent: BRAND.red },
      { name: 'Original', main: '#2b3f7a', accent: '#dfa03a' },
      { name: 'Bordeaux', main: '#5e1f2d', accent: '#d8b26e' },
      { name: 'Vineyard', main: '#2f4a33', accent: '#c9d16a' },
      { name: 'Midnight', main: '#1f2a44', accent: '#7fc8e8' },
    ],
  },
  // Main is the lagoon teal (tide panels, buttons, prices, the canvas tint); Accent is the navy (dark buttons, menu knob, navy panel, footer).
  b: {
    roles: {
      main: ['Main', 'Tide panels, buttons, prices, page tint', c => ({ '--main': c, '--main-d': darker(c) }), 'white'],
      accent: ['Accent', 'Dark buttons, menu knob, navy panel, footer', c => ({ '--accent': c, '--on-accent': onColour(c) }), 'auto'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.red, accent: BRAND.navy },
      { name: 'Original', main: '#0f8b8d', accent: '#1f2740' },
      { name: 'Tangerine', main: '#e8590c', accent: '#1f2740' },
      { name: 'Orchid', main: '#9b3ec8', accent: '#1d1b2f' },
      { name: 'Moss', main: '#4f7a28', accent: '#2a1f14' },
    ],
  },
  // Main fills buttons and tags on the pale sheet (dark mode lifts it toward white); Accent colours stats and highlights on the dark panels.
  g: {  // was Design O (re-lettered 2026-12-02)
    roles: {
      main: ['Main', 'Buttons, tags, cart count', c => ({ '--main': c, '--on-main': onColour(c) }), 'auto'],
      accent: ['Accent', 'Stats and highlights on dark panels', c => ({ '--accent': c, '--on-accent': onColour(c) }), 'auto'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.navy, accent: BRAND.red },
      { name: 'Original', main: '#141416', accent: '#d6d6dc' },
      { name: 'Graphite', main: '#3a3f47', accent: '#9fb4c7' },
      { name: 'Signal', main: '#141416', accent: '#ff5a36' },
      { name: 'Ice', main: '#1d3b53', accent: '#8fd3ff' },
    ],
  },
  // Main is the moss green (hovered cells, the category band, links, button hover); Accent is the burnt orange (discount tags, cart count).
  // Ink, sheet and rules are fixed; big type on the tint takes Main mixed toward black (light) or white (dark), so any pick reads.
  n: {
    roles: {
      main: ['Main', 'Hovered cells, category band, links', c => ({ '--main': c, '--main-d': darker(c) }), 'white'],
      accent: ['Accent', 'Discount tags, cart count', c => ({ '--accent': c, '--on-accent': onColour(c) }), 'auto'],
    },
    presets: [
      { name: 'mCentre brand', main: BRAND.navy, accent: BRAND.red },
      { name: 'Original', main: '#2f5d3a', accent: '#e2582a' },
      { name: 'Ice', main: '#1f6fb5', accent: '#ffd23f' },
      { name: 'Plum', main: '#6a2c70', accent: '#f2a541' },
      { name: 'Graphite', main: '#2b2f36', accent: '#c6f26b' },
    ],
  },
};

// ---- contrast helpers (WCAG relative luminance) ----
function lum(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; })
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
}
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// Black-ish or white text, whichever reads better on c.
const onColour = (c) => (contrast(c, '#ffffff') >= contrast(c, '#1c1c1f') ? '#ffffff' : '#1c1c1f');

// ---- state ----
const key = (d) => `mcentre-theme-${d}`;
function readTheme(d) {
  try { return JSON.parse(localStorage.getItem(key(d))) || null; } catch { return null; }
}
function saveTheme(d, t) {
  try { t ? localStorage.setItem(key(d), JSON.stringify(t)) : localStorage.removeItem(key(d)); } catch { /* storage blocked */ }
}

let applied = [];
function applyTheme(d, t) {
  const root = document.documentElement;
  applied.forEach(v => root.style.removeProperty(v));
  applied = [];
  const cfg = THEMES[d];
  if (!cfg || !t) return;
  for (const role of ['main', 'accent']) {
    if (!t[role]) continue;
    for (const [v, val] of Object.entries(cfg.roles[role][2](t[role]))) { root.style.setProperty(v, val); applied.push(v); }
  }
}
return { BRAND, THEMES, contrast, onColour, readTheme, saveTheme, applyTheme };
});
