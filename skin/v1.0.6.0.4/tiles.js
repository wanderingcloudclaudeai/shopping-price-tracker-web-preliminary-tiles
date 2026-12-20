// ============================================================================
// FILE START: 2026-12-20T04:42:24Z
// skin/v1.0.6.0.4/tiles.js — tile looks for Shopping Price Tracker (inlined after the
// app script in each look's shopping_price_checker.html by tools/build-looks.js)
// Version 1.0.6.0.4
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// VERSION HISTORY
// - 1.0.6.0.4 (2026-12-20T04:42:24Z) Bottom bar with high contrast (1.0.6.4.2): open More
//             reads "✕ Close" (aria-label "Close more screens") so its state is
//             clear without colour. Released looks keep skin/v1.0.6.0.3 unchanged.
// - 1.0.6.0.3 (2026-12-20T04:13:14Z) Bottom bar look (TILES.look "bottom", 1.0.6.4.1):
//             adds a "More" button (#moreBtn) next to the menu, outside it so the
//             app's own menu handler never sees it. On phones it opens the 7
//             screens that do not fit in the bar (class .nav-more) and closes on a
//             screen choice, Escape or a tap outside; it is marked when the
//             current screen is one of them. "Other looks" tiles get a bottom bar
//             icon. Nothing changes for the other looks.
// - 1.0.6.0.2 (2026-12-20T04:13:14Z) No script change: same as 1.0.6.0.1 (new CSS only,
//             for the side menu look with high contrast, 1.0.6.3.2).
// - 1.0.6.0.1 (2026-12-20T00:58:21Z) Skin for the looks built on the source app 1.0.6
//             (1.0.6.1.1 to 1.0.6.3.1). Same as 1.0.4.0.2, plus: tile and tooltip
//             texts name the 1.0.6 features (OCR receipt scan, product search on
//             History, receipt scan and synonyms in Settings); the baseline link
//             and "All looks" tile name the look's own source version
//             (TILES.primary) instead of a fixed "v1.0.4". Released looks keep
//             skin/v1.0.4.0.1 and skin/v1.0.4.0.2 unchanged.
// - 1.0.4.0.2 (2026-12-19T16:54:39Z) Contrast switch for looks that set
//             TILES.contrastKey (1.0.4.1.2): High / Normal / System (follows the
//             device's "more contrast" setting), header button and Appearance
//             card, saved on the device in its own key so older looks never
//             overwrite it.
// - 1.0.4.0.1 (2026-12-19T15:21:26Z) First version: Home screen of tiles,
//             light / dark / system theme switch, coloured menu tiles, side
//             drawer, Appearance card in Settings, links to the other looks.
// ----------------------------------------------------------------------------
// RULES
// - The app's own code is not changed. This script only adds a Home screen,
//   decorates the existing menu buttons and wraps renderScreen() so "home"
//   can be drawn. Every original button, id and handler stays in place, so
//   the app works exactly as the source version (brief 2.1 / 3.1).
// - window.TILES (written by the build) holds this look's version, name and
//   the list of looks.
// ============================================================================
(function tilesSkin() {
  'use strict';
  const T = window.TILES;
  const root = document.documentElement;
  const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---- What each screen is for (home tiles and tooltips) ----
  const ABOUT = {
    add: 'Record one price, with photos and barcode', receipt: 'Scan (OCR) or type a whole receipt',
    records: 'Search, view, edit and tick records', history: 'Price graph, product search, targets, sales',
    compare: 'One product across stores', list: 'Shopping list with the cheapest store',
    spending: 'Spend by week, month or year', basket: 'Your own basket price index',
    stores: 'Stores, addresses and map', data: 'Export, import, backup and undo',
    settings: 'Currency, theme, receipt scan, synonyms',
  };

  // ==========================================================================
  // Theme: System (follow the device) / Light / Dark — saved on this device
  // ==========================================================================
  const THEMES = [['system', '🖥️', 'System'], ['light', '☀️', 'Light'], ['dark', '🌙', 'Dark']];
  const getTheme = () => { try { return localStorage.getItem(T.themeKey) || 'system'; } catch { return 'system'; } };
  function applyTheme(t) {
    if (t === 'light' || t === 'dark') root.dataset.theme = t; else { delete root.dataset.theme; t = 'system'; }
    try { localStorage.setItem(T.themeKey, t); } catch { /* private mode: not saved */ }
    const dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    const hc = root.dataset.contrast === 'high';
    const meta = q('meta[name="theme-color"]'); if (meta) meta.content = hc ? (dark ? '#000000' : '#ffffff') : dark ? '#0d1220' : '#1d4ed8';
    const th = THEMES.find(x => x[0] === t), b = q('#themeBtn');
    if (b) { b.innerHTML = `<span aria-hidden="true">${th[1]}</span><span class="tl"> ${th[2]}</span>`; b.title = 'Theme: ' + th[2] + '. Click to change (System → Light → Dark).'; b.setAttribute('aria-label', b.title); }
    qa('#tilesThemeSeg button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.theme === t)));
  }
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => applyTheme(getTheme()));

  // ==========================================================================
  // Contrast: High / Normal / System — only in looks with TILES.contrastKey
  // ==========================================================================
  const CONTRASTS = [['high', '🌓', 'High contrast'], ['normal', '⚪', 'Normal contrast'], ['system', '🖥️', 'Device contrast']];
  const hasContrast = !!T.contrastKey;
  const getContrast = () => { try { return localStorage.getItem(T.contrastKey) || T.contrastDefault || 'system'; } catch { return T.contrastDefault || 'system'; } };
  function applyContrast(c) {
    if (!hasContrast) return;
    if (!CONTRASTS.some(x => x[0] === c)) c = 'system';
    const on = c === 'high' || (c === 'system' && matchMedia('(prefers-contrast: more)').matches);
    if (on) root.dataset.contrast = 'high'; else delete root.dataset.contrast;
    try { localStorage.setItem(T.contrastKey, c); } catch { /* private mode: not saved */ }
    const k = CONTRASTS.find(x => x[0] === c), b = q('#contrastBtn');
    if (b) { b.innerHTML = `<span aria-hidden="true">${k[1]}</span><span class="tl"> ${k[2].split(' ')[0]}</span>`; b.title = k[2] + (c === 'system' ? ' (follows the device: ' + (on ? 'high' : 'normal') + ')' : '') + '. Click to change (High → Normal → Device).'; b.setAttribute('aria-label', b.title); b.setAttribute('aria-pressed', String(on)); }
    qa('#tilesContrastSeg button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.contrast === c)));
    applyTheme(getTheme());   // theme-color follows the contrast too
  }
  if (hasContrast) matchMedia('(prefers-contrast: more)').addEventListener('change', () => applyContrast(getContrast()));

  // ==========================================================================
  // Menu: Home button first; icon of each button in its own coloured square
  // ==========================================================================
  const menu = q('#menu');
  const homeBtn = document.createElement('button');
  homeBtn.type = 'button'; homeBtn.dataset.screen = 'home'; homeBtn.textContent = '🏠 Home';
  homeBtn.title = 'Home: all screens as tiles';
  menu.prepend(homeBtn);
  qa('button', menu).forEach(b => {
    const m = b.textContent.match(/^(\S+)\s+(.+)$/); if (!m) return;
    b.innerHTML = `<span class="ni" aria-hidden="true">${esc(m[1])}</span><span class="nl">${esc(m[2])}</span>`;
    if (!b.getAttribute('aria-label')) b.setAttribute('aria-label', m[2]);
    if (!b.title && ABOUT[b.dataset.screen]) b.title = m[2] + ': ' + ABOUT[b.dataset.screen];
  });

  // ==========================================================================
  // Home screen
  // ==========================================================================
  const home = document.createElement('section');
  home.id = 'screen-home'; home.className = 'screen';
  home.setAttribute('aria-label', 'Home');
  q('main').prepend(home);

  // stat(): a live figure for the large tiles; never throws
  function stat(screen) {
    try {
      const recs = Array.isArray(window.records) ? window.records : (typeof records !== 'undefined' ? records : []);
      const m = typeof meta !== 'undefined' ? meta : {};
      const stores = new Set(recs.map(r => r.store_name).filter(Boolean)).size;
      const products = new Set(recs.map(r => (r.product || '').toLowerCase()).filter(Boolean)).size;
      const last = recs.map(r => r.date).filter(Boolean).sort().pop();
      return ({
        add: last ? 'Last price ' + last : 'No prices yet', records: recs.length + ' records', history: products + ' products',
        compare: stores + ' stores', stores: stores + ' stores', list: ((m.list || []).length) + ' on the list',
        basket: ((m.basket || []).length) + ' in the basket', receipt: 'Scan or type', spending: 'Week · month · year',
        data: 'ZIP · CSV · XML', settings: 'Theme · currency',
      })[screen] || '';
    } catch { return ''; }
  }
  function counts() {
    try {
      const recs = typeof records !== 'undefined' ? records : [];
      return { records: recs.length, stores: new Set(recs.map(r => r.store_name).filter(Boolean)).size, products: new Set(recs.map(r => (r.product || '').toLowerCase()).filter(Boolean)).size };
    } catch { return { records: 0, stores: 0, products: 0 }; }
  }
  function renderHome() {
    const c = counts();
    const tiles = qa('button', menu).filter(b => b.dataset.screen !== 'home').map(b => {
      const s = b.dataset.screen, icon = q('.ni', b).textContent, name = q('.nl', b).textContent;
      return `<button type="button" class="tile" data-screen="${esc(s)}" data-go="${esc(s)}" title="${esc(name + ': ' + (ABOUT[s] || ''))}">
        <span class="ti" aria-hidden="true">${esc(icon)}</span><span class="tn">${esc(name)}</span>
        <span class="td">${esc(ABOUT[s] || '')}</span><span class="tv">${esc(stat(s))}</span></button>`;
    }).join('');
    const others = T.looks.filter(l => l.version !== T.version).map(l =>
      `<a class="tile" data-screen="looks" href="../${esc(l.folder)}/shopping_price_checker.html" title="${esc('Open the ' + l.short_name + ' look (same data)')}">
        <span class="ti" aria-hidden="true">${l.look === 'small' ? '▦' : l.look === 'large' ? '⬛' : l.look === 'bottom' ? '⬓' : '☰'}</span><span class="tn">${esc(l.short_name)}</span>
        <span class="td">Version ${esc(l.version)} · same data</span><span class="tv">Switch look</span></a>`).join('');
    home.innerHTML = `
      <div class="tiles-hero"><h2>🛒 Shopping Price Tracker</h2>
        <p>${esc(T.shortName)} look · version ${esc(T.version)} · app ${esc(T.primary)}</p>
        <div class="stats"><span class="stat"><b>${c.records}</b>records</span><span class="stat"><b>${c.products}</b>products</span><span class="stat"><b>${c.stores}</b>stores</span></div></div>
      <div class="tiles-grid" role="list" aria-label="Screens">${tiles}</div>
      <div class="tiles-section-title">Other looks</div>
      <div class="tiles-grid" aria-label="Other looks">${others}
        <a class="tile" data-screen="data" href="../index.html" title="All looks and the v${esc(T.primary)} source baseline"><span class="ti" aria-hidden="true">🧭</span><span class="tn">All looks</span><span class="td">Launcher and baseline</span><span class="tv">Open</span></a></div>`;
  }
  home.addEventListener('click', e => { const t = e.target.closest('[data-go]'); if (t) show(t.dataset.go); });

  // Wrap the app's renderScreen so show('home') draws the Home screen.
  // renderScreen is a global function declaration in the app script.
  const appRender = window.renderScreen;
  window.renderScreen = function (screen) { if (screen === 'home') renderHome(); else appRender(screen); };

  // ==========================================================================
  // Header buttons: theme, and ☰ drawer for the side-menu look on phones
  // ==========================================================================
  q('#themeBtn').addEventListener('click', () => { const i = THEMES.findIndex(x => x[0] === getTheme()); applyTheme(THEMES[(i + 1) % 3][0]); });
  if (hasContrast) {
    const cb = document.createElement('button');
    cb.type = 'button'; cb.id = 'contrastBtn';
    q('#themeBtn').before(cb);
    cb.addEventListener('click', () => { const i = CONTRASTS.findIndex(x => x[0] === getContrast()); applyContrast(CONTRASTS[(i + 1) % 3][0]); });
  }
  const drawer = q('#drawerBtn');
  const setDrawer = open => { root.classList.toggle('drawer-open', open); drawer.setAttribute('aria-expanded', String(open)); };
  drawer.addEventListener('click', e => { e.stopPropagation(); setDrawer(!root.classList.contains('drawer-open')); });
  menu.addEventListener('click', () => setDrawer(false));
  document.addEventListener('click', e => { if (root.classList.contains('drawer-open') && !e.target.closest('#menu')) setDrawer(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setDrawer(false); });
  // Bottom bar look: "More" button for the screens that do not fit on phones.
  // It sits next to #menu (not inside), so the app's #menu click handler and
  // the Home tiles (built from the #menu buttons) never include it.
  const BAR = ['home', 'add', 'receipt', 'records', 'list'];
  if (root.dataset.look === 'bottom') {
    qa('button', menu).forEach(b => { if (!BAR.includes(b.dataset.screen)) b.classList.add('nav-more'); });
    const mb = document.createElement('button');
    mb.type = 'button'; mb.id = 'moreBtn';
    mb.setAttribute('aria-controls', 'menu'); mb.setAttribute('aria-expanded', 'false');
    mb.setAttribute('aria-label', 'More screens'); mb.title = 'More: the other 7 screens';
    mb.innerHTML = '<span class="ni" aria-hidden="true">⋯</span><span class="nl">More</span>';
    menu.after(mb);
    const setMore = open => {
      root.classList.toggle('more-open', open); mb.setAttribute('aria-expanded', String(open));
      q('.ni', mb).textContent = open ? '✕' : '⋯'; q('.nl', mb).textContent = open ? 'Close' : 'More';
      mb.setAttribute('aria-label', open ? 'Close more screens' : 'More screens');
    };
    mb.addEventListener('click', e => { e.stopPropagation(); setMore(!root.classList.contains('more-open')); });
    menu.addEventListener('click', () => setMore(false));
    document.addEventListener('click', e => { if (root.classList.contains('more-open') && !e.target.closest('#menu, #moreBtn')) setMore(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('more-open')) { setMore(false); mb.focus(); } });
    // mark More when the current screen is one of its screens
    const mark = () => mb.classList.toggle('has-current', !!q('button.nav-more[aria-current="page"]', menu));
    new MutationObserver(mark).observe(menu, { subtree: true, attributes: true, attributeFilter: ['aria-current'] }); mark();
  }
  // The side bar starts under the header; keep --hdr equal to the header height
  const hdr = q('header');
  const setHdr = () => root.style.setProperty('--hdr', (hdr.getBoundingClientRect().height) + 'px');
  if ('ResizeObserver' in window) new ResizeObserver(setHdr).observe(hdr); setHdr();

  // ==========================================================================
  // Settings: Appearance card (theme + looks)
  // ==========================================================================
  const card = document.createElement('div');
  card.className = 'card'; card.id = 'tilesAppearance';
  card.innerHTML = `<h2>🎨 Appearance</h2>
    <label id="tilesThemeLbl">Theme</label>
    <div class="seg" id="tilesThemeSeg" role="group" aria-labelledby="tilesThemeLbl">${THEMES.map(t => `<button type="button" data-theme="${t[0]}" title="${t[2]} theme${t[0] === 'system' ? ': follow the device setting' : ''}">${t[1]} ${t[2]}</button>`).join('')}</div>
    ${hasContrast ? `<label id="tilesContrastLbl" style="margin-top:12px">Contrast</label>
    <div class="seg" id="tilesContrastSeg" role="group" aria-labelledby="tilesContrastLbl">${CONTRASTS.map(c => `<button type="button" data-contrast="${c[0]}" title="${c[2]}${c[0] === 'system' ? ': follow the device setting for more contrast' : ''}">${c[1]} ${c[2].split(' ')[0]}</button>`).join('')}</div>` : ''}
    <p class="muted">Look: <b>${esc(T.shortName)}</b> · tiles version ${esc(T.version)} · app version ${esc(T.primary)}. All looks share the same data on this device.</p>
    <div class="row">${T.looks.map(l => l.version === T.version ? `<span class="pill good">${esc(l.short_name)} (this look)</span>`
      : `<a class="btn small" href="../${esc(l.folder)}/shopping_price_checker.html">${esc(l.short_name)} ${esc(l.version)}</a>`).join('')}
      <a class="btn small" href="../${esc(T.baselineFolder)}/shopping_price_checker.html" title="The source app v${esc(T.primary)} without tiles (separate data)">v${esc(T.primary)} baseline</a></div>`;
  q('#screen-settings').prepend(card);
  card.addEventListener('click', e => { const b = e.target.closest('[data-theme]'); if (b) applyTheme(b.dataset.theme); const c = e.target.closest('[data-contrast]'); if (c) applyContrast(c.dataset.contrast); });

  // ==========================================================================
  // Start on the Home screen; redraw it once the data has loaded
  // ==========================================================================
  applyTheme(getTheme());
  applyContrast(getContrast());
  show('home');
  let tries = 0;
  const wait = setInterval(() => { tries++; if (currentScreen === 'home') renderHome(); if (tries > 8) clearInterval(wait); }, 250);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && currentScreen === 'home') renderHome(); });
})();
// ============================================================================
// FILE END: 2026-12-20T04:42:24Z
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// ============================================================================
