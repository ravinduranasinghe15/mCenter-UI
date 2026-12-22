__mc.def('shared/autoplay.js', [], async function (__import, __meta) { 'use strict';
// Design-neutral hero autoplay. Each design renders and styles its own slides and controls;
// this only decides *when* to advance, following HIG "Make motion optional" and WCAG 2.2.2:
//   - never starts under prefers-reduced-motion (people still change slides by hand)
//   - pauses while the pointer is over the hero or focus is inside it
//   - pauses while the tab is hidden or the hero is scrolled out of view
//   - a pause / play button (data-autoplay-toggle inside root) stops it for good until pressed again
// Usage: const ap = autoplay(rootEl, () => next(), { interval: 6000 });
//        ap.reset() after a manual slide change restarts the countdown.
function autoplay(root, step, { interval = 6000 } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let timer = 0, hover = false, focus = false, visible = true, userPaused = reduce.matches;
  const running = () => !userPaused && !hover && !focus && visible && !document.hidden;
  const btn = root.querySelector('[data-autoplay-toggle]');
  const sync = () => {
    clearInterval(timer); timer = 0;
    if (running()) timer = setInterval(step, interval);
    if (btn) {
      btn.setAttribute('aria-pressed', String(userPaused));
      btn.setAttribute('aria-label', userPaused ? 'Play slideshow' : 'Pause slideshow');
      btn.dataset.state = userPaused ? 'paused' : 'playing';
    }
  };
  root.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hover = true; sync(); } });
  root.addEventListener('pointerleave', () => { hover = false; sync(); });
  root.addEventListener('focusin', e => { if (e.target !== btn) { focus = true; sync(); } });
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) { focus = false; sync(); } });
  document.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.25 }).observe(root);
  btn?.addEventListener('click', () => { userPaused = !userPaused; sync(); });
  sync();
  return { reset: sync, pause() { userPaused = true; sync(); }, play() { userPaused = false; sync(); }, get paused() { return userPaused; } };
}
return { autoplay };
});
