__mc.def('data/product-details.js', [], async function (__import, __meta) { 'use strict';
/**
 * Product descriptions and spec tables for the mockups. Not stored in
 * snapshot.json on purpose. Resolution order:
 *
 *   1. data/details.json   pre-fetched showcase products (scraper/details.py), works when hosted
 *   2. live proxy          python3 scraper/proxy.py on localhost:8787, any product, local only
 *   3. nothing             { source: 'none' }; show snapshot fields and a link to mcentre.lk
 *
 *   import { getProductDetails } from '../../data/product-details.js';
 *   const d = await getProductDetails(product);
 *   descEl.innerHTML = d.descriptionHtml;   // already sanitised
 *   specsEl.innerHTML = d.specsHtml;
 *
 * Returns { descriptionHtml, specsHtml, highlights[], source: 'prefetched'|'live'|'none' }.
 * The site's third tab ("Review") is a rating widget with no reviews, so it is not used.
 */
const PROXY = 'http://localhost:8787';
const SITE = 'https://www.mcentre.lk';
const DETAILS_URL = new URL('details.js', __meta.url);
const cache = new Map();
// Note: gallery images come from snapshot.json (images/thumbnails), not from here.
let prefetched;

function sanitiseNode(root) {
  root.querySelectorAll('script,style,iframe,object,embed,form,link,meta,input,button').forEach(n => n.remove());
  // the site repeats the tab name as the first heading of each pane
  const first = root.firstElementChild;
  if (first && /^H[1-6]$/.test(first.tagName) && /^(product details|specifications)$/i.test(first.textContent.trim())) first.remove();
  root.querySelectorAll('*').forEach(el => {
    for (const a of [...el.attributes]) {
      const n = a.name.toLowerCase();
      if (n.startsWith('on') || n === 'style' || n === 'class' || (['href', 'src'].includes(n) && /^\s*javascript:/i.test(a.value))) el.removeAttribute(a.name);
    }
    for (const attr of ['src', 'href']) {
      const v = el.getAttribute(attr);
      if (v && v.startsWith('/')) el.setAttribute(attr, SITE + v);
    }
    if (el.tagName === 'A') { el.target = '_blank'; el.rel = 'noopener noreferrer'; }
    if (el.tagName === 'IMG') { el.loading = 'lazy'; el.referrerPolicy = 'no-referrer'; }
  });
  // drop wrappers left empty after cleaning
  root.querySelectorAll('div,p,span').forEach(el => { if (!el.textContent.trim() && !el.querySelector('img,table')) el.remove(); });
  return root.innerHTML.trim();
}

// DOMParser documents never run scripts or load images, so parsing here is safe.
function sanitiseHtml(html) {
  const doc = new DOMParser().parseFromString(`<div id="r">${html || ''}</div>`, 'text/html');
  return sanitiseNode(doc.getElementById('r'));
}
const clean = sanitiseHtml;

// First bullet list in the description, as plain strings (for "Key features").
function highlights(descriptionHtml) {
  const doc = new DOMParser().parseFromString(descriptionHtml || '', 'text/html');
  return [...(doc.querySelector('ul')?.querySelectorAll(':scope > li') ?? [])]
    .map(li => li.textContent.replace(/\s+/g, ' ').trim()).filter(t => t && t.length < 140).slice(0, 6);
}

// When a product has no Specifications tab on mcentre.lk, the second tab is the
// (always empty) review widget: "Ratings & Reviews of ...", "Please Login to review".
const isReviewWidget = (html) => /Ratings\s*(&amp;|&)\s*Reviews|to review this product/i.test(html || '');

function finish(descriptionHtml, specsHtml, source) {
  const d = clean(descriptionHtml), s = isReviewWidget(specsHtml) ? '' : clean(specsHtml);
  return { descriptionHtml: d, specsHtml: s, highlights: highlights(d), source };
}

async function fromPrefetched(id) {
  prefetched ??= __mc.data(DETAILS_URL, 'details').then(d => d || { products: {} }).catch(() => ({ products: {} }));
  return (await prefetched).products[id];
}

async function fromProxy(url, signal) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 8000);
  signal?.addEventListener('abort', () => ctl.abort());
  try {
    const res = await fetch(`${PROXY}/product?url=${encodeURIComponent(url)}`, { signal: ctl.signal });
    if (!res.ok) return null;
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    const body = doc.querySelector('.l-product__description .c-tabs__body');
    const panes = body ? [...body.querySelectorAll(':scope > ul > li')] : [];
    return panes.length ? { descriptionHtml: panes[0]?.innerHTML, specsHtml: panes[1]?.innerHTML } : null;
  } catch { return null; } finally { clearTimeout(timer); }
}

async function getProductDetails(product, { signal } = {}) {
  if (cache.has(product.id)) return cache.get(product.id);
  const pre = await fromPrefetched(product.id);
  const raw = pre ? { ...pre, source: 'prefetched' } : await fromProxy(product.url, signal).then(r => r && { ...r, source: 'live' });
  const details = raw ? finish(raw.descriptionHtml, raw.specsHtml, raw.source) : { descriptionHtml: '', specsHtml: '', highlights: [], source: 'none' };
  if (details.source !== 'none') cache.set(product.id, details);
  return details;
}
return { PROXY, sanitiseHtml, getProductDetails };
});
