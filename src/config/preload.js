/*
 * Data embedded into pre-rendered pages by scripts/prerender.mjs.
 *
 * At build time the prerender script sets globalThis.__PRELOADED__ before
 * rendering a job / walk-in / exam page, and writes the same object into the
 * generated HTML as window.__PRELOADED__. Detail pages read it for their
 * first render, so the server HTML and the first browser render show the same
 * content (no loading skeleton), and the page still refreshes from the API.
 */
export function getPreloaded(kind, slug) {
  const store = globalThis.__PRELOADED__;
  if (store && store.kind === kind && store.slug === slug) return store.data;
  return null;
}
