/*
 * Build-time pre-rendering.
 *
 * Without this step every URL of the site is served as an empty
 * <div id="root"></div>, and content only appears after JavaScript runs and
 * the API answers. Crawlers (Google Search, the AdSense reviewer) may then
 * see an empty or loading page — a common cause of "Low value content".
 *
 * This script runs after `vite build` and the SSR build. It renders:
 *   - every static page (home, about, contact, policies, guides, ...)
 *   - every live job / walk-in / exam page listed in the sitemap, with its
 *     data fetched from the API at build time (expired ones are skipped)
 * and writes them as dist/<path>/index.html with the right <title>, meta
 * tags and the full page content already in the HTML.
 *
 * In the browser React then takes over as usual. Pages created after the
 * last build still work exactly as before (served by the SPA fallback);
 * rebuild the site regularly (e.g. daily) so new listings are pre-rendered.
 *
 * Env (optional):
 *   PRERENDER_API_URL   API origin (defaults to VITE_API_BASE_URL)
 *   PRERENDER_SITEMAP   sitemap URL to discover listings
 *                       (defaults to <VITE_SITE_URL>/sitemap.xml)
 *   PRERENDER_SKIP_DYNAMIC=1  only pre-render static pages
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { loadEnv } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const env = { ...loadEnv("production", root, ""), ...process.env };

const SITE_URL = (env.VITE_SITE_URL || "https://dailyjobopenings.online").replace(/\/$/, "");
const API_URL = (env.PRERENDER_API_URL || env.VITE_API_BASE_URL || "").replace(/\/$/, "");
const SITEMAP_URL = env.PRERENDER_SITEMAP || `${SITE_URL}/sitemap.xml`;

const STATIC_ROUTES = [
  "/",
  "/about-us",
  "/contact-us",
  "/privacy",
  "/terms-and-conditions",
  "/disclaimer-page",
  "/advertise-with-us",
  "/resources",
  "/guides",
  "/walk-in-drive",
  "/user/view-exams",
  "/users/view-courses",
];

/* ── minimal browser globals for components that read window during render ── */
function installWindow(route) {
  const noop = () => {};
  const store = () => {
    const m = new Map();
    return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), clear: () => m.clear() };
  };
  globalThis.window = {
    innerWidth: 1280,
    innerHeight: 900,
    location: new URL(SITE_URL + route),
    navigator: { userAgent: "prerender" },
    localStorage: store(),
    sessionStorage: store(),
    addEventListener: noop,
    removeEventListener: noop,
    scrollTo: noop,
    requestAnimationFrame: noop,
    cancelAnimationFrame: noop,
    matchMedia: () => ({ matches: false, addEventListener: noop, removeEventListener: noop, addListener: noop, removeListener: noop }),
    __PRELOADED__: globalThis.__PRELOADED__,
  };
  if (!("localStorage" in globalThis)) globalThis.localStorage = globalThis.window.localStorage;
}

/* ── HTML helpers ── */
const HOISTABLE = /<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*rel="canonical"[^>]*>|<script type="application\/ld\+json">[\s\S]*?<\/script>/g;

function buildPage(template, { html, preloaded, route }) {
  // data-pr marks tags the browser app removes on start-up (main.jsx), since
  // react-helmet-async adds its own copies once the page renders.
  const headTags = (html.match(HOISTABLE) || []).map((t) => t.replace(/^<(\w+)/, '<$1 data-pr=""'));
  let body = html.replace(HOISTABLE, "");
  let out = template;

  if (route === "/") {
    // dist/index.html is also the host's SPA fallback for URLs that were not
    // pre-rendered. In that case hide the home-page markup until the app renders
    // the right page, so nobody sees home content under another URL.
    headTags.push(
      `<script>if(location.pathname!=="/")document.documentElement.setAttribute("data-spa-fallback","")</script>`,
      `<style>[data-spa-fallback] #root>[data-prerendered]{display:none}</style>`
    );
    body = `<div data-prerendered="">${body}</div>`;
  }

  const has = (re) => headTags.some((t) => re.test(t));
  if (has(/^<title\b/)) out = out.replace(/<title>[\s\S]*?<\/title>/, "");
  for (const name of ["description", "keywords", "robots"]) {
    const re = new RegExp(`<meta\\b[^>]*\\bname="${name}"`);
    if (has(re)) out = out.replace(new RegExp(`<meta\\s+name="${name}"[\\s\\S]*?/>`), "");
  }

  let inject = headTags.join("\n  ");
  if (preloaded) {
    const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);
    const json = JSON.stringify(preloaded).replace(/</g, "\\u003c").split(LS).join("\\u2028").split(PS).join("\\u2029");
    inject += `\n  <script>window.__PRELOADED__=${json}</script>`;
  }
  out = out.replace("</head>", `  ${inject}\n</head>`);
  out = out.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  return out;
}

function writeRoute(route, content) {
  if (route === "/") {
    fs.writeFileSync(path.join(dist, "index.html"), content);
    return;
  }
  // Write both /path/index.html and /path.html so the page is found whether
  // the host resolves "/path" to a directory index or to a .html file.
  const parts = route.split("/").filter(Boolean);
  const dirFile = path.join(dist, ...parts, "index.html");
  fs.mkdirSync(path.dirname(dirFile), { recursive: true });
  fs.writeFileSync(dirFile, content);
  fs.writeFileSync(path.join(dist, ...parts) + ".html", content);
}

function wordCount(html) {
  return html.replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
}

/* ── API ── */
async function getJSON(url, timeoutMs = 25000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { accept: "application/json" } });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

async function discoverDynamic() {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 90000);
  let xml = "";
  try {
    const res = await fetch(SITEMAP_URL, { signal: ctrl.signal });
    if (res.ok) xml = await res.text();
  } catch { /* handled below */ } finally { clearTimeout(t); }
  if (!xml) return [];

  const items = [];
  for (const [, loc] of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
    let p;
    try { p = new URL(loc).pathname; } catch { continue; }
    let m;
    if ((m = p.match(/^\/jobs\/([^/]+)$/)) && !["search", "categories"].includes(m[1])) {
      items.push({ route: p, kind: "job", slug: decodeURIComponent(m[1]), api: `/api/view-job/${m[1]}`, pick: (d) => (d?.success ? d.data : null) });
    } else if ((m = p.match(/^\/user\/walkins\/view-walkin\/([^/]+)$/))) {
      items.push({ route: p, kind: "walkin", slug: decodeURIComponent(m[1]), api: `/api/walkins/get-walkin-by-slug/${m[1]}`, pick: (d) => d?.walkIn || null });
    } else if ((m = p.match(/^\/user\/view-exams\/([^/]+)$/))) {
      items.push({ route: p, kind: "exam", slug: decodeURIComponent(m[1]), api: `/api/exams/get-exam/${m[1]}`, pick: (d) => d?.exam || null });
    }
  }
  return items;
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx]);
    }
  }));
  return results;
}

/* ── sitemap for the editorial pages (the main sitemap is served by the API) ── */
function writeGuidesSitemap(guideSlugs, guideDates) {
  const urls = [
    { loc: `${SITE_URL}/guides`, lastmod: Object.values(guideDates).sort().pop() },
    ...guideSlugs.map((s) => ({ loc: `${SITE_URL}/guides/${s}`, lastmod: guideDates[s] })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`)
    .join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(dist, "sitemap-guides.xml"), xml);
}

/* ── main ── */
async function main() {
  const templatePath = path.join(dist, "index.html");
  const template = fs.readFileSync(templatePath, "utf8");
  if (!template.includes('<div id="root"></div>')) throw new Error("dist/index.html has no empty #root — was it already pre-rendered?");

  // Keep an untouched copy of the SPA shell. Point the host's catch-all
  // rewrite at /app-shell.html so non-pre-rendered URLs never show the
  // pre-rendered home page markup first.
  fs.writeFileSync(path.join(dist, "app-shell.html"), template);

  const ssr = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);
  const { render, guideSlugs, guideDates } = ssr;

  const routes = [...STATIC_ROUTES, ...guideSlugs.map((s) => `/guides/${s}`)];
  let ok = 0;
  const pages = [];

  const renderOne = (route, preloaded) => {
    globalThis.__PRELOADED__ = preloaded || undefined;
    installWindow(route);
    try {
      const { html } = render(route);
      const page = buildPage(template, { html, preloaded, route });
      pages.push([route, page]);
      ok++;
      return wordCount(html);
    } finally {
      delete globalThis.__PRELOADED__;
      delete globalThis.window;
    }
  };

  for (const route of routes) {
    try {
      const words = renderOne(route);
      console.log(`  ✓ ${route}  (${words} words)`);
    } catch (e) {
      console.warn(`  ✗ ${route}  ${e.message}`);
    }
  }

  if (env.PRERENDER_SKIP_DYNAMIC !== "1" && API_URL && !/localhost|127\.0\.0\.1/.test(API_URL)) {
    // Wake the API up first (free hosting tiers can take a minute to start).
    await getJSON(`${API_URL}/health`, 90000);
    const items = await discoverDynamic();
    console.log(`\n  Found ${items.length} listings in ${SITEMAP_URL}`);
    let skipped = 0;
    const fetched = await mapLimit(items, 6, async (it) => {
      const data = it.pick(await getJSON(API_URL + it.api));
      return data ? { ...it, data } : null;
    });
    for (const it of fetched) {
      if (!it) { skipped++; continue; }
      try {
        const words = renderOne(it.route, { kind: it.kind, slug: it.slug, data: it.data });
        if (words < 80) console.warn(`  ! ${it.route} rendered only ${words} words`);
      } catch (e) {
        console.warn(`  ✗ ${it.route}  ${e.message}`);
      }
    }
    console.log(`  Pre-rendered ${fetched.length - skipped} live listings, skipped ${skipped} expired/unavailable`);
  } else {
    console.log("\n  Skipping job/walk-in/exam pages (no production API URL configured).");
  }

  for (const [route, page] of pages) {
    try { writeRoute(route, page); }
    catch (e) { ok--; console.warn(`  ✗ could not write ${route}: ${e.code || e.message}`); }
  }
  writeGuidesSitemap(guideSlugs, guideDates);
  console.log(`\n  Pre-rendered ${ok} pages into dist/`);
}

main().catch((e) => {
  // Never block a deploy: the site works without pre-rendering, just less well for crawlers.
  console.error("\n  Pre-rendering failed:", e);
  process.exitCode = 0;
});
