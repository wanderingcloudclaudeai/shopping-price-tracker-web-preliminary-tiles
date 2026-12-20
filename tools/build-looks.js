// ============================================================================
// FILE START: 2026-12-19T15:21:26Z
// tools/build-looks.js — builds every tile look (and the source baseline)
// from the untouched source app in upstream/
// Version 1.0.6.0.3
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// VERSION HISTORY
// - 1.0.6.0.3 (2026-12-20T18:55:31Z) My tiles look (USE CASES 2.9, 1.0.6.8.1 and 1.0.6.8.2): a look
//             with "custom": true also gets TILES.custom and homeKey
//             (storage.home_key), where its Home tile choice and order are
//             saved. Every other look's TILES is unchanged.
// - 1.0.6.0.2 (2026-12-20T17:27:28Z) Main app look (brief 1.7, 1.0.6.7.1 and 1.0.6.7.2): a look
//             with "main": true also gets TILES.main, allLooks (every look of
//             both source versions released by its date), baselines,
//             defaultKey (storage.default_key) and defaultFolder (default_look)
//             for its "App Look and Version" section. Every other look's
//             TILES is unchanged, so released looks build byte-for-byte as before.
// - 1.0.6.0.1 (2026-12-20T00:58:21Z) More than one source version: looks.json "primaries"
//             lists each source app version (file, SHA-256, its own baseline)
//             and every look names the one it is built on. A look links only
//             to the looks of its own source version. Builds the 1.0.6 looks
//             and the v1.0.6 baseline; the 1.0.4 looks and baseline come out
//             byte-for-byte as before.
// - 1.0.4.0.2 (2026-12-19T16:54:39Z) Skin is versioned: each look names its skin
//             folder (skin/v<skin version>/) in tools/looks.json, so a new skin
//             never changes a released look. A look links only to the looks
//             released by its own date (its list is frozen with it). Optional
//             "contrast" default per look (high contrast theme, 1.0.4.1.2).
// - 1.0.4.0.1 (2026-12-19T15:21:26Z) First version: looks 1.0.4.1.1 (small
//             tiles), 1.0.4.2.1 (large tiles), 1.0.4.3.1 (side menu) and the
//             v1.0.4 source baseline in v1.0.4/.
// ----------------------------------------------------------------------------
// Usage:   node tools/build-looks.js        (npm run build)
// Reads:   tools/looks.json, upstream/<source file of each primary>, skin/v<version>/tiles.css + tiles.js, icon.svg
// Writes:  <look folder>/shopping_price_checker.html, sw.js, manifest.webmanifest, icon.svg
//          v<primary>/ (source baseline of each primary, its own storage)
//          releases/shopping_price_checker_tiles_v<version>_<released>.html (first build only)
// A folder that already exists for a released version is a revision backup:
// it is rebuilt from the same inputs, so its contents only change if the
// skin or the source changes. Give a changed look a new version number
// (brief 1.5) instead of changing a released one.
// Every text replacement must match exactly once, or the build stops: this
// catches a source update that moved something the skin relies on.
// ============================================================================
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const wr = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };
const CFG = JSON.parse(rd('tools/looks.json'));
const COPY = 'Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)';
const SOURCE_SITE = 'https://wanderingcloudclaudeai.github.io/shopping-price-tracker-web-preliminary/';

// once(): replace exactly one occurrence, else stop the build
function once(src, find, repl, what) {
  const n = src.split(find).length - 1;
  if (n !== 1) throw new Error(`build: "${what}" matched ${n} times (expected 1). Did the source change?`);
  return src.replace(find, () => repl);
}

// ---- 1. Check each source is the one named in looks.json ----
const SOURCES = {};
for (const P of CFG.primaries) {
  const src = rd(P.source_file);
  const sum = crypto.createHash('sha256').update(src).digest('hex');
  if (sum !== P.source_sha256) throw new Error(`build: ${P.source_file} SHA-256 is ${sum}, looks.json says ${P.source_sha256}`);
  SOURCES[P.version] = src;
}
const primaryOf = L => { const P = CFG.primaries.find(x => x.version === L.primary); if (!P) throw new Error(`build: look ${L.version} names primary ${L.primary}, which is not in looks.json`); return P; };

// ---- 2. Changes every copy needs: own storage, working baseline links ----
// storage(): give a copy its own IndexedDB and settings key
function storage(src, db, key) {
  src = once(src, "indexedDB.open('spt', 1)", `indexedDB.open('${db}', 1)`, 'IndexedDB name');
  src = once(src, "localStorage.setItem('spt_settings'", `localStorage.setItem('${key}'`, 'settings save key');
  src = once(src, "localStorage.getItem('spt_settings')", `localStorage.getItem('${key}')`, 'settings load key');
  return src;
}
// The source's older baselines live on the source repository's site
function baselineLinks(src, P) {
  for (const v of P.baseline_links) src = once(src, `href="${v}/shopping_price_checker.html"`, `href="${SOURCE_SITE}${v}/shopping_price_checker.html"`, `${v} link`);
  return src;
}
const banner = (title, lines) => `<!--
  ============================================================================
  ${title}
  ${COPY}
${lines.map(l => '  ' + l).join('\n')}
  ============================================================================
-->\n`;

// ---- 3. Service worker and manifest for one folder ----
function sw(folder, version, cache, label, stamp) {
  return `// ============================================================================
// FILE START: ${stamp}
// ${folder}/sw.js — service worker for offline use (${label})
// Version ${version}
// ${COPY}
// VERSION HISTORY
// - ${version} First version (built by tools/build-looks.js).
// Cache names start with "sptt-" so the source app's service worker on the same
// github.io site (which removes old "spt-*" caches) never deletes them, and this
// one never deletes any other cache: every look and revision keeps working offline.
// ============================================================================
const CACHE = '${cache}';
const SHELL = ['shopping_price_checker.html', 'manifest.webmanifest', 'icon.svg'];

// Install: store the app shell
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
// Activate: keep every cache (other looks and revisions use theirs)
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
// Fetch: same-origin GETs only; network first, fall back to cache when offline
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
// ============================================================================
// FILE END: ${stamp}
// ${COPY}
// ============================================================================
`;
}
function manifest(id, name, short, desc, color, stamp) {
  return JSON.stringify({ _file_start: stamp, _copyright: COPY, id, name, short_name: short, description: desc,
    start_url: 'shopping_price_checker.html', scope: './', display: 'standalone', background_color: '#eef2f8', theme_color: color,
    icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }], _file_end: stamp }, null, 2) + '\n';
}

// ---- 4. One tile look ----
function buildLook(L) {
  const P = primaryOf(L), source = SOURCES[P.version];
  const css = rd(`${L.skin}/tiles.css`), js = rd(`${L.skin}/tiles.js`);
  // Frozen link list: only looks of the same source version released by this look's own date
  const known = CFG.looks.filter(o => o.primary === L.primary && o.released <= L.released);
  const conf = { version: L.version, look: L.look, shortName: L.short_name, primary: P.version, themeKey: CFG.storage.theme_key,
    baselineFolder: P.baseline.folder, looks: known.map(({ version, folder, look, short_name }) => ({ version, folder, look, short_name })) };
  if (L.contrast) { conf.contrastKey = CFG.storage.contrast_key; conf.contrastDefault = L.contrast; }
  // Main app look (brief 1.7): the "App Look and Version" section lists every look of
  // every source version released by this look's date, and both baselines. Only
  // looks marked "main" get these fields, so every other look builds as before.
  if (L.main) {
    conf.main = true;
    conf.defaultKey = CFG.storage.default_key; conf.defaultFolder = CFG.default_look;
    conf.allLooks = CFG.looks.filter(o => o.released <= L.released)
      .map(({ version, folder, look, short_name, primary, contrast }) => ({ version, folder, look, short_name, primary, contrast: contrast || 'normal' }));
    conf.baselines = CFG.primaries.map(P2 => ({ version: P2.version, folder: P2.baseline.folder }));
  }
  // My tiles look (USE CASES 2.9): Home tiles chosen and ordered by the user,
  // saved on the device. Only looks marked "custom" get these fields.
  if (L.custom) { conf.custom = true; conf.homeKey = CFG.storage.home_key; }
  let h = storage(source, CFG.storage.indexeddb, CFG.storage.settings_key);
  h = baselineLinks(h, P);
  h = once(h, '<!DOCTYPE html>\n', '<!DOCTYPE html>\n' + banner(`FILE START: ${L.released}`, [
    `Shopping Price Tracker — TILES look ${L.version} "${L.short_name}" (brief 1.0.4.1.x)`,
    `File: ${L.folder}/shopping_price_checker.html · built by tools/build-looks.js`,
    `Source: ${P.source_repo} v${P.version} (${P.source_released}),`,
    `        ${P.source_file}, SHA-256 ${P.source_sha256.slice(0, 16)}…`,
    'VERSION HISTORY',
    `- ${L.version} (${L.released}) ${L.description}`,
    'Changes made to the source for this look (application code is untouched):',
    ` - storage: IndexedDB "${CFG.storage.indexeddb}", settings "${CFG.storage.settings_key}" (shared by all looks)`,
    ' - <html data-look>, theme set before first paint, skin CSS after the app CSS',
    ' - header: look badge, theme button, ☰ drawer button; title names the look',
    ' - footer second line shows the tiles version; skin script after the app script',
  ]), 'file banner');
  h = once(h, '<html lang="en">', `<html lang="en" data-look="${L.look}">`, 'html tag');
  h = once(h, '<title>Shopping Price Tracker</title>', `<title>Shopping Price Tracker — Tiles ${L.version} (${L.short_name})</title>
<script>/* Theme before first paint (no flash). ${COPY} */
try { var t = localStorage.getItem('${CFG.storage.theme_key}'); if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;${L.contrast ? ` var c = localStorage.getItem('${CFG.storage.contrast_key}') || '${L.contrast}'; if (c === 'high' || (c === 'system' && matchMedia('(prefers-contrast: more)').matches)) document.documentElement.dataset.contrast = 'high';` : ''} } catch (e) {}</script>`, 'title');
  h = once(h, '</style>\n</head>', `</style>\n<style id="tiles-skin">\n${css}</style>\n</head>`, 'end of app style');
  h = once(h, '<h1>🛒 Shopping Price Tracker</h1>', `<h1><button type="button" id="drawerBtn" aria-label="Open the menu" title="Open the menu" aria-controls="menu" aria-expanded="false">☰</button><span class="tiles-title">🛒 Shopping Price Tracker</span> <span class="tiles-badge" title="Tiles look and version">${L.short_name} · ${L.version}</span> <button type="button" id="themeBtn"><span aria-hidden="true">🖥️</span><span class="tl"> System</span></button></h1>`, 'heading');
  h = once(h, `<div id="footerVersion">Shopping Price Tracker · version ${P.version}</div>`, `<div id="footerVersion">Shopping Price Tracker · version ${L.version} (${L.short_name})</div>`, 'footer version');
  h = once(h, '</script>\n</body>', `</script>\n<script>\nwindow.TILES = ${JSON.stringify(conf)};\n</script>\n<script>\n${js}</script>\n</body>`, 'end of app script');
  h = h.trimEnd() + `\n<!-- FILE END: ${L.released} — ${L.folder}/shopping_price_checker.html tiles ${L.version} (${L.short_name}) · ${COPY} -->\n`;
  wr(`${L.folder}/shopping_price_checker.html`, h);
  wr(`${L.folder}/sw.js`, sw(L.folder, L.version, `sptt-${L.version}`, `tiles ${L.short_name}`, L.released));
  wr(`${L.folder}/manifest.webmanifest`, manifest(`spt-tiles-${L.version}`, `Price Tracker Tiles — ${L.short_name}`, `Tiles ${L.look}`,
    `Shopping Price Tracker, ${L.short_name} look, version ${L.version} (${L.released})`, '#1d4ed8', L.released));
  wr(`${L.folder}/icon.svg`, rd('icon.svg'));
  const rel = `releases/shopping_price_checker_tiles_v${L.version}_${L.released.replace(/:/g, '')}.html`;
  if (!fs.existsSync(path.join(ROOT, rel))) wr(rel, h);
  return h;
}

// ---- 5. The source baseline of each primary (revision backup of the source app) ----
function buildBaseline(P) {
  const B = P.baseline, stamp = B.released, source = SOURCES[P.version];
  let h = storage(source, B.indexeddb, B.settings_key);
  h = baselineLinks(h, P);
  h = once(h, '<!DOCTYPE html>\n', '<!DOCTYPE html>\n' + banner(`BASELINE COPY — FILE START: ${stamp}`, [
    `Frozen copy of the source app v${B.version} (${P.source_released}), served at /${B.folder}/`,
    `from ${P.source_file}. Only these changes were made:`,
    ` - this header and the end comment`,
    ` - its own storage (IndexedDB "${B.indexeddb}", settings key "${B.settings_key}") and offline cache`,
    ` - title and heading say "v${B.version} baseline"; baseline links point to the source site`,
  ]), 'file banner');
  h = once(h, '<title>Shopping Price Tracker</title>', `<title>Shopping Price Tracker — v${B.version} baseline</title>`, 'title');
  h = once(h, '<h1>🛒 Shopping Price Tracker</h1>', `<h1>🛒 Shopping Price Tracker <small style="font-size:12px; color:var(--warn)">v${B.version} baseline (no tiles) · <a href="../index.html">all looks</a></small></h1>`, 'heading');
  h = h.trimEnd() + `\n<!-- BASELINE COPY END: ${stamp} · ${COPY} -->\n`;
  wr(`${B.folder}/shopping_price_checker.html`, h);
  wr(`${B.folder}/sw.js`, sw(B.folder, B.version, B.cache, `v${B.version} source baseline`, stamp));
  wr(`${B.folder}/manifest.webmanifest`, manifest(`spt-tiles-baseline-${B.version}`, `Price Tracker v${B.version} baseline`, `Tracker ${B.version}`,
    `Shopping Price Tracker v${B.version}, source baseline (no tiles)`, '#1f6feb', stamp));
  wr(`${B.folder}/icon.svg`, rd('icon.svg'));
}

CFG.looks.forEach(buildLook);
CFG.primaries.forEach(buildBaseline);
console.log(`Built ${CFG.looks.length} looks (${CFG.looks.map(l => l.version).join(', ')}) and the ${CFG.primaries.map(P => P.baseline.folder).join(', ')} baselines from ${CFG.primaries.map(P => P.source_file).join(', ')}`);
// ============================================================================
// FILE END: 2026-12-20T18:55:31Z
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// ============================================================================
