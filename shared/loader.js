// Tiny module loader so the pages work when the .html files are opened straight from disk
// (file://), where browsers refuse <script type="module"> and fetch().
// Each page lists its scripts in order: this file first, then every module it needs, then
// the page's own entry scripts. A module file looks like:
//   __mc.def('designs/a/components.js', ['shared/store.js'], async function (__import, __meta) { ... return { exports }; });
// Entry scripts use __mc.main(...) instead, which runs the module (and its imports) straight away.
// Data files (data/*.js) register themselves with __mc.put(name, value); load them with __mc.data(url, name).
(function () {
  'use strict';
  const src = document.currentScript && document.currentScript.src;
  const root = new URL('../', src || location.href).href; // the project folder
  const defs = new Map(), done = new Map(), running = new Map(), data = {}, loading = new Map();

  function instantiate(id) {
    if (running.has(id)) return running.get(id);
    const def = defs.get(id);
    if (!def) return Promise.reject(new Error(`Module not loaded: ${id} (add a <script> tag for it to the page)`));
    const p = (async () => {
      for (const dep of def.deps) await instantiate(dep);
      const exports = await def.fn((dep) => {
        if (!done.has(dep)) throw new Error(`Module ${dep} imported by ${id} is not ready`);
        return done.get(dep);
      }, { url: root + id });
      done.set(id, exports || {});
      return exports;
    })();
    running.set(id, p);
    p.catch((e) => console.error(`[${id}]`, e));
    return p;
  }

  window.__mc = {
    root,
    def(id, deps, fn) { defs.set(id, { deps, fn }); },
    main(id, deps, fn) { defs.set(id, { deps, fn }); instantiate(id); },
    put(name, value) { data[name] = value; },
    // Loads a data/*.js file once by adding a <script> tag; resolves with what it registered.
    data(url, name) {
      if (name in data) return Promise.resolve(data[name]);
      if (!loading.has(name)) {
        loading.set(name, new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = String(url);
          s.onload = () => (name in data ? resolve(data[name]) : reject(new Error(`${url} did not define ${name}`)));
          s.onerror = () => reject(new Error(`Could not load ${url}`));
          document.head.append(s);
        }));
      }
      return loading.get(name);
    },
  };
})();
