// ============================================================================
// FILE START: 2026-12-20T17:27:28Z
// skin/v1.0.6.0.7/tiles.js — tile looks for Shopping Price Tracker (inlined after the
// app script in each look's shopping_price_checker.html by tools/build-looks.js)
// Version 1.0.6.0.7
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// VERSION HISTORY
// - 1.0.6.0.7 (2026-12-20T17:27:28Z) Main app (brief 1.7; TILES.main, 1.0.6.7.1 and 1.0.6.7.2):
//             one interface, Small tiles, as the page the site opens by
//             default. Home keeps the 11 screen tiles and drops the "Other
//             looks" grid; in its place one "App Look and Version" button
//             (#tilesLooksGo, not a [data-go] tile) opens that section in
//             Settings. The section (card #tilesLooks) lists every look of both
//             apps released by this look's date (TILES.allLooks) and the two
//             source baselines (previous versions), grouped by app: icon, name,
//             version, contrast, an Open link, and a radio button (name
//             "defaultLook") that makes the look the new default, saved on the
//             device in TILES.defaultKey; the site's main page (index.html)
//             opens that look. "Use the standard default" goes back to
//             TILES.defaultFolder. The current look and the default are marked
//             in words. In the main app the Appearance card keeps the theme and
//             contrast switches only. Nothing changes for the other looks.
// - 1.0.6.0.6 (2026-12-20T14:41:43Z) Shopping mode look (TILES.look "shop", 1.0.6.6.1 and
//             1.0.6.6.2), USE CASES 2.8: the bottom bar with More (look 4) with
//             Home, Add, Receipt, List and Compare; Home starts with four big
//             in-store tiles (Receipt, Add, List, Compare; still the same 11
//             [data-go] tiles), then "Your list" (items to buy with their
//             cheapest store, by the List screen's rule; ticking an item off
//             saves it like the List screen), then the other screens as compact
//             tiles; a "Keep screen on" button (Screen Wake Lock, shown only
//             where the browser has it). 🛍️ icon on "Other looks" tiles.
// - 1.0.6.0.5 (2026-12-20T13:25:14Z) Dashboard look (TILES.look "dash", 1.0.6.5.1 and
//             1.0.6.5.2): Home gets three chart cards above the tiles, built from
//             the app's own data and helpers (effectivePrice, qty_bought, convert,
//             productKey, stdCost, money), the same rules as the Spending screen:
//             spent this month with the change on last month and 6 monthly bars;
//             latest 5 prices; cheapest store (how many products each store has
//             the lowest standard cost for). Amounts in other currencies are
//             converted to the home currency when a rate is known, otherwise left
//             out and counted in a note. SVG and HTML bars, hover tooltips, a
//             table under each chart, "Open" buttons to the Spending, Records and
//             Compare screens (data-dash-go, so Home still has 11 [data-go]
//             tiles). "Other looks" tiles get a 📊 icon for the Dashboard.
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
  // ==========================================================================
  // Dashboard look: chart cards at the top of Home (USE CASES 2.5)
  // ==========================================================================
  const DASH = root.dataset.look === 'dash';
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthName = ym => MONTHS[+ym.slice(5, 7) - 1] + (ym.slice(5, 7) === '01' ? ' ' + ym.slice(0, 4) : '');
  // dashData(): every figure on the dashboard, from all records, in the home currency
  function dashData() {
    const recs = typeof records !== 'undefined' ? records : [];
    const home = homeCur();
    const inHome = (v, r) => { if (v == null) return null; const c = curOf(r); return c === home ? v : convert(v, c, home); };
    let skipped = 0;
    // spending per month, last 6 months (same rule as the Spending screen: price × packs bought)
    const now = todayISO().slice(0, 7), months = [];
    for (let d = new Date(now + '-01T00:00:00Z'), i = 0; i < 6; i++, d.setUTCMonth(d.getUTCMonth() - 1)) months.unshift(d.toISOString().slice(0, 7));
    const spend = Object.fromEntries(months.map(m => [m, 0]));
    recs.forEach(r => {
      const q = num(r.qty_bought), p = effectivePrice(r), m = (r.date || '').slice(0, 7);
      if (!(q > 0) || p == null || !(m in spend)) return;
      const v = inHome(p * q, r); if (v == null) { skipped++; return; } spend[m] += v;
    });
    // latest 5 prices
    const latest = recs.filter(r => r.date && effectivePrice(r) != null)
      .slice().sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 5);
    // cheapest store: for each product, the store with the lowest standard cost
    const best = {};
    recs.forEach(r => {
      if (!r.store_name || !r.product) return;
      const v = inHome(stdCost(r), r); if (v == null) return;
      const k = productKey(r); if (!best[k] || v < best[k].v) best[k] = { v, store: r.store_name };
    });
    const wins = {}; Object.values(best).forEach(b => { wins[b.store] = (wins[b.store] || 0) + 1; });
    const stores = Object.entries(wins).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5);
    return { home, months, spend, latest, stores, products: Object.keys(best).length, skipped };
  }
  // monthBars(): 6 vertical bars, rounded top ends, value label on the current month only
  function monthBars(d) {
    const W = 300, H = 120, top = 18, base = 96, n = d.months.length, slot = W / n, bw = Math.min(30, slot - 14);
    const max = Math.max(...d.months.map(m => d.spend[m]), 0) || 1;
    const bars = d.months.map((m, i) => {
      const v = d.spend[m], h = v > 0 ? Math.max(3, (base - top) * v / max) : 0, x = i * slot + (slot - bw) / 2, y = base - h, r = Math.min(4, h);
      const path = h ? `<path class="bar" d="M${x},${base} V${y + r} Q${x},${y} ${x + r},${y} H${x + bw - r} Q${x + bw},${y} ${x + bw},${y + r} V${base} Z"/>` : '';
      const now = i === n - 1;
      return `${path}<rect class="hit" x="${i * slot + 1}" y="${top - 14}" width="${slot - 2}" height="${base - top + 14}" rx="6" data-tip="${esc(monthName(m) + ': ' + money(v, d.home))}"/>
        <text x="${i * slot + slot / 2}" y="${base + 14}" text-anchor="middle"${now ? ' class="now"' : ''}>${esc(monthName(m))}</text>
        ${now && v > 0 ? `<text class="v" x="${i * slot + slot / 2}" y="${y - 5}" text-anchor="middle">${esc(money(v, d.home))}</text>` : ''}`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc('Spending, last 6 months: ' + d.months.map(m => monthName(m) + ' ' + money(d.spend[m], d.home)).join(', '))}">
      <line class="base" x1="0" x2="${W}" y1="${base + .5}" y2="${base + .5}"/>${bars}</svg>`;
  }
  function dashboard() {
    let d; try { d = dashData(); } catch { return ''; }
    const cur = d.months[d.months.length - 1], prev = d.months[d.months.length - 2];
    const a = d.spend[cur], b = d.spend[prev];
    const change = b > 0 ? Math.round((a - b) / b * 100) : null;
    const trend = change == null ? `No spending in ${monthName(prev)} to compare` : change === 0 ? `Same as ${monthName(prev)}` :
      `${change > 0 ? '▲ Up' : '▼ Down'} ${Math.abs(change)} % on ${monthName(prev)} (${money(b, d.home)})`;
    const anySpend = d.months.some(m => d.spend[m] > 0);
    const spendCard = `<div class="dash-card" data-screen="spending" id="dashSpend">
      <h3><span>💵 Spent this month</span><button type="button" class="dash-go" data-dash-go="spending" title="Open the Spending screen">Open</button></h3>
      <div class="dash-big">${esc(money(a, d.home))}</div>
      <div class="dash-sub">${esc(trend)}${d.skipped ? ` · ${d.skipped} in other currencies not counted (no rate)` : ''}</div>
      ${anySpend ? monthBars(d) : '<p class="dash-empty">No purchases yet. Fill in "Packs bought" when you add a price to see your spending here.</p>'}
      ${!anySpend ? '' : `<details><summary>Table</summary><table><tr><th>Month</th><th class="num">Spent</th></tr>${d.months.slice().reverse().map(m => `<tr><td>${esc(monthName(m))}</td><td class="num">${esc(money(d.spend[m], d.home))}</td></tr>`).join('')}</table></details>`}
      <div class="dash-tip" aria-hidden="true"></div></div>`;
    const latestCard = `<div class="dash-card" data-screen="records" id="dashLatest">
      <h3><span>📋 Latest prices</span><button type="button" class="dash-go" data-dash-go="records" title="Open the Records screen">Open</button></h3>
      ${d.latest.length ? `<ul class="dash-list">${d.latest.map(r => `<li><span class="n">${esc(r.product || '')}</span><span class="p">${esc(money(effectivePrice(r), curOf(r)))}</span><span class="m">${esc([r.store_name, r.date].filter(Boolean).join(' · '))}</span></li>`).join('')}</ul>`
        : '<p class="dash-empty">No prices yet. Add one to start.</p>'}</div>`;
    const maxW = d.stores.length ? d.stores[0][1] : 1;
    const storeCard = `<div class="dash-card" data-screen="compare" id="dashStores">
      <h3><span>🏪 Cheapest store</span><button type="button" class="dash-go" data-dash-go="compare" title="Open the Compare screen">Open</button></h3>
      ${d.stores.length ? `<div class="dash-sub">Stores with the lowest price per standard unit, out of ${d.products} product${d.products === 1 ? '' : 's'}</div>
      <div class="dash-rows" role="list">${d.stores.map(([s, n]) => `<div class="dash-row" role="listitem" data-tip="${esc(s + ': cheapest for ' + n + ' product' + (n === 1 ? '' : 's'))}">
        <span class="n">${esc(s)}</span><span class="track"><span class="hbar" style="width:${Math.max(4, n / maxW * 100)}%"></span></span><span class="v">${n}</span></div>`).join('')}</div>
      <details><summary>Table</summary><table><tr><th>Store</th><th class="num">Products cheapest</th></tr>${d.stores.map(([s, n]) => `<tr><td>${esc(s)}</td><td class="num">${n}</td></tr>`).join('')}</table></details>`
        : '<p class="dash-empty">Add prices with a store and a size to see which store is cheapest.</p>'}
      <div class="dash-tip" aria-hidden="true"></div></div>`;
    return `<div class="dash" aria-label="Dashboard">${spendCard}${latestCard}${storeCard}</div>`;
  }
  if (DASH) {
    // hover tooltips for the chart marks, placed inside the card
    const tipFor = el => { const card = el.closest('.dash-card'); return card && q('.dash-tip', card); };
    home.addEventListener('pointerover', e => {
      const t = e.target.closest('[data-tip]'); if (!t || !home.contains(t)) return;
      const tip = tipFor(t); if (!tip) return;
      const bar = t.previousElementSibling && t.previousElementSibling.classList.contains('bar') ? t.previousElementSibling : t; // anchor on the bar top
      const card = t.closest('.dash-card').getBoundingClientRect(), r = bar.getBoundingClientRect();
      tip.textContent = t.dataset.tip; tip.style.display = 'block';
      tip.style.left = (r.left - card.left + r.width / 2) + 'px'; tip.style.top = (r.top - card.top) + 'px';
    });
    home.addEventListener('pointerout', e => { const t = e.target.closest('[data-tip]'); if (t) { const tip = tipFor(t); if (tip) tip.style.display = 'none'; } });
    home.addEventListener('click', e => { const b = e.target.closest('[data-dash-go]'); if (b) show(b.dataset.dashGo); });
  }

  // ==========================================================================
  // Shopping mode look: in-store tiles, your list and keep-the-screen-on (USE CASES 2.8)
  // ==========================================================================
  const SHOP = root.dataset.look === 'shop';
  const STORE = ['receipt', 'add', 'list', 'compare'];   // big tiles, in this order
  const SHOP_MAX = 8;                                     // list rows shown on Home
  const canAwake = 'wakeLock' in navigator;
  let wantAwake = false, lock = null;
  // getLock(): asks the browser to keep the screen on; false when it says no
  async function getLock() {
    try { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); return true; }
    catch { lock = null; return false; }
  }
  async function toggleAwake() {
    if (wantAwake) { wantAwake = false; try { if (lock) await lock.release(); } catch { /* already released */ } lock = null; }
    else { wantAwake = await getLock(); if (!wantAwake && typeof toast === 'function') toast('This browser would not keep the screen on'); }
    if (currentScreen === 'home') renderHome();
    const b = q('#shopAwake'); if (b) b.focus();
  }
  // the browser drops the lock when the page is hidden; take it again on return
  document.addEventListener('visibilitychange', () => { if (SHOP && wantAwake && !document.hidden && !lock) getLock(); });
  function awakeHtml() {
    return canAwake ? `<div class="shop-tools"><button type="button" class="shop-awake" id="shopAwake" aria-pressed="${wantAwake}"
      title="Stop the screen from turning off while you shop. It is let go when you press again or leave the app.">${wantAwake ? '🔆 Screen stays on' : '🔅 Keep screen on'}</button></div>` : '';
  }
  // shopList(): the shopping list (meta.list) with the cheapest store for each
  // item, by the List screen's own rule (latest price per store, lowest cost per
  // standard unit). Items still to buy come first; ticking saves like the List.
  function shopList() {
    let items = [];
    try { items = (typeof meta !== 'undefined' && Array.isArray(meta.list)) ? meta.list : []; } catch { items = []; }
    const open = items.filter(i => !i.done), got = items.length - open.length;
    const best = i => {
      try { const key = i.key || keyForName(i.name); if (!key) return null;
        return Object.values(latestByStore(key)).sort((a, b) => stdCost(a) - stdCost(b))[0] || null; } catch { return null; }
    };
    const shown = open.concat(items.filter(i => i.done)).slice(0, SHOP_MAX), more = items.length - shown.length;
    const rows = shown.map(i => { const r = best(i);
      return `<li><label class="shop-row${i.done ? ' done' : ''}"><input type="checkbox" data-shop-done="${esc(i.id)}" ${i.done ? 'checked' : ''} aria-label="${esc('Got ' + i.name)}">
        <span class="sn">${esc(i.name)}<span class="sq"> × ${esc(i.qty)}</span></span>
        <span class="sb">${r ? 'Cheapest: ' + esc(r.store_name) + ' · ' + esc(money(effectivePrice(r), curOf(r))) : 'No price yet'}</span></label></li>`; }).join('');
    return `<div class="shop-card" data-screen="list" id="shopList"><h3><span>📝 Your list</span><button type="button" class="dash-go" data-shop-go="list" title="Open the List screen">Open</button></h3>
      <p class="shop-sub">${items.length ? `${open.length} to buy · ${got} got` : 'The list is empty.'}</p>
      ${items.length ? `<ul class="shop-items" aria-label="Your list">${rows}</ul>${more > 0 ? `<p class="shop-sub">and ${more} more on the List screen</p>` : ''}`
        : '<p class="shop-sub">Add what you need on the List screen, then tick items off here as you shop.</p>'}</div>`;
  }
  function shopHome(btns, tileHtml) {
    const store = STORE.map(s => btns.find(b => b.dataset.screen === s)).filter(Boolean);
    const rest = btns.filter(b => !STORE.includes(b.dataset.screen));
    return `${awakeHtml()}
      <div class="tiles-grid shop-store" role="list" aria-label="In the store">${store.map(b => tileHtml(b, ' shop-big')).join('')}</div>
      ${shopList()}
      <div class="tiles-section-title">More screens</div>
      <div class="tiles-grid shop-more" role="list" aria-label="More screens">${rest.map(b => tileHtml(b, '')).join('')}</div>`;
  }

  // ---- Main app (brief 1.7): the default look, saved on this device ----
  const allRows = () => [...(T.allLooks || []), ...(T.baselines || []).map(b => ({ version: b.version, folder: b.folder, look: 'baseline', short_name: 'v' + b.version + ' baseline', primary: b.version, contrast: 'normal' }))];
  function getDefault() {
    let f = null; try { f = localStorage.getItem(T.defaultKey); } catch { /* private mode */ }
    return allRows().some(r => r.folder === f) ? f : T.defaultFolder;
  }
  function defaultName() { const r = allRows().find(x => x.folder === getDefault()); return r ? `${r.short_name} ${r.version}` : getDefault(); }
  function setDefault(f) {
    try { if (f === T.defaultFolder) localStorage.removeItem(T.defaultKey); else localStorage.setItem(T.defaultKey, f); } catch { /* private mode: not saved */ }
    drawLooks();
    if (typeof toast === 'function') toast('The app now opens with: ' + defaultName());
  }
  function openLooks() {
    show('settings');
    const c = q('#tilesLooks'); if (!c) return;
    c.scrollIntoView({ block: 'start' });
    const h = q('h2', c); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
  }
  const lookIcon = l => l.look === 'small' ? '▦' : l.look === 'large' ? '⬛' : l.look === 'bottom' ? '⬓' : l.look === 'dash' ? '📊' : l.look === 'shop' ? '🛍️' : '☰';
  const MAIN = !!T.main;
  function renderHome() {
    const c = counts();
    const btns = qa('button', menu).filter(b => b.dataset.screen !== 'home');
    const tileHtml = (b, cls) => {
      const s = b.dataset.screen, icon = q('.ni', b).textContent, name = q('.nl', b).textContent;
      return `<button type="button" class="tile${cls}" data-screen="${esc(s)}" data-go="${esc(s)}" title="${esc(name + ': ' + (ABOUT[s] || ''))}">
        <span class="ti" aria-hidden="true">${esc(icon)}</span><span class="tn">${esc(name)}</span>
        <span class="td">${esc(ABOUT[s] || '')}</span><span class="tv">${esc(stat(s))}</span></button>`;
    };
    const tiles = btns.map(b => tileHtml(b, '')).join('');
    const others = T.looks.filter(l => l.version !== T.version).map(l =>
      `<a class="tile" data-screen="looks" href="../${esc(l.folder)}/shopping_price_checker.html" title="${esc('Open the ' + l.short_name + ' look (same data)')}">
        <span class="ti" aria-hidden="true">${lookIcon(l)}</span><span class="tn">${esc(l.short_name)}</span>
        <span class="td">Version ${esc(l.version)} · same data</span><span class="tv">Switch look</span></a>`).join('');
    home.innerHTML = `
      <div class="tiles-hero"><h2>🛒 Shopping Price Tracker</h2>
        <p>${esc(T.shortName)} look · version ${esc(T.version)} · app ${esc(T.primary)}</p>
        <div class="stats"><span class="stat"><b>${c.records}</b>records</span><span class="stat"><b>${c.products}</b>products</span><span class="stat"><b>${c.stores}</b>stores</span></div></div>
      ${DASH ? dashboard() : ''}
      ${SHOP ? shopHome(btns, tileHtml) : `<div class="tiles-grid" role="list" aria-label="Screens">${tiles}</div>`}
      ${MAIN ? `<div class="tiles-section-title">App Look and Version</div>
      <button type="button" class="tile looks-go" id="tilesLooksGo" data-screen="looks" title="App Look and Version: choose a look or an earlier version, and the one the app opens with">
        <span class="ti" aria-hidden="true">🎨</span><span><span class="tn">App Look and Version</span><br><span class="td">${(T.allLooks || []).length} looks and ${(T.baselines || []).length} earlier versions · opens with: ${esc(defaultName())}</span></span><span class="tv">Choose</span></button>`
      : `<div class="tiles-section-title">Other looks</div>
      <div class="tiles-grid" aria-label="Other looks">${others}
        <a class="tile" data-screen="data" href="../index.html" title="All looks and the v${esc(T.primary)} source baseline"><span class="ti" aria-hidden="true">🧭</span><span class="tn">All looks</span><span class="td">Launcher and baseline</span><span class="tv">Open</span></a></div>`}`;
  }
  home.addEventListener('click', e => { const t = e.target.closest('[data-go]'); if (t) show(t.dataset.go); });
  if (MAIN) home.addEventListener('click', e => { if (e.target.closest('#tilesLooksGo')) openLooks(); });
  if (SHOP) {
    home.addEventListener('click', e => {
      const g = e.target.closest('[data-shop-go]'); if (g) show(g.dataset.shopGo);
      if (e.target.closest('#shopAwake')) toggleAwake();
    });
    // tick an item off: the same change the List screen makes, then saved
    home.addEventListener('change', async e => {
      const c = e.target.closest('[data-shop-done]'); if (!c) return;
      const id = c.dataset.shopDone, it = (meta.list || []).find(i => String(i.id) === id); if (!it) return;
      it.done = c.checked;
      try { await saveData(); } catch { /* the app reports save errors itself */ }
      renderHome();
      const n = q(`[data-shop-done="${CSS.escape(id)}"]`, home); if (n) n.focus();
    });
  }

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
  // Shopping mode uses the same bar, with the in-store screens.
  const BAR = SHOP ? ['home', 'add', 'receipt', 'list', 'compare'] : ['home', 'add', 'receipt', 'records', 'list'];
  if (root.dataset.look === 'bottom' || SHOP) {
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
    ${MAIN ? '<p class="muted">Other looks and earlier versions: see App Look and Version below.</p>' : `<div class="row">${T.looks.map(l => l.version === T.version ? `<span class="pill good">${esc(l.short_name)} (this look)</span>`
      : `<a class="btn small" href="../${esc(l.folder)}/shopping_price_checker.html">${esc(l.short_name)} ${esc(l.version)}</a>`).join('')}
      <a class="btn small" href="../${esc(T.baselineFolder)}/shopping_price_checker.html" title="The source app v${esc(T.primary)} without tiles (separate data)">v${esc(T.primary)} baseline</a></div>`}`;
  q('#screen-settings').prepend(card);
  // Main app: the "App Look and Version" section (brief 1.7)
  const looksCard = document.createElement('div');
  looksCard.className = 'card'; looksCard.id = 'tilesLooks';
  function drawLooks() {
    if (!MAIN) return;
    const d = getDefault();
    const row = r => {
      const cur = r.look !== 'baseline' && r.version === T.version, def = r.folder === d;
      const id = 'lk-' + r.folder.replace(/\./g, '-');
      return `<li class="lk-row${def ? ' is-default' : ''}${cur ? ' is-current' : ''}">
        <label for="${id}"><input type="radio" name="defaultLook" id="${id}" value="${esc(r.folder)}"${def ? ' checked' : ''}>
          <span class="lk-ic" aria-hidden="true">${r.look === 'baseline' ? '🗄️' : esc(lookIcon(r))}</span>
          <span class="lk-name"><b>${esc(r.short_name)}</b><small>Version ${esc(r.version)}${r.look === 'baseline' ? ' · source app without tiles, its own data' : ' · ' + (r.contrast === 'high' ? 'high contrast' : 'normal contrast') + ' · same data'}</small></span></label>
        <span class="lk-tags">${def ? '<span class="pill good">Default</span>' : ''}${cur ? '<span class="pill">This look</span>'
          : `<a class="btn small lk-open" href="../${esc(r.folder)}/shopping_price_checker.html" aria-label="${esc('Open ' + r.short_name + ' ' + r.version)}">Open</a>`}</span></li>`;
    };
    const L6 = (T.allLooks || []).filter(l => l.primary === '1.0.6'), L4 = (T.allLooks || []).filter(l => l.primary === '1.0.4');
    const base = allRows().filter(r => r.look === 'baseline');
    looksCard.innerHTML = `<h2>🎨 App Look and Version</h2>
      <p class="muted">Pick the look the app opens with: choose its radio button. It is saved on this device, and the site's main page then opens that look. Open tries a look without changing the default. All looks share your data; the earlier versions (baselines) keep their own.</p>
      <fieldset style="border:0; padding:0; margin:0"><legend class="muted" style="padding:0">Open the app with (default look):</legend>
      <h3>App 1.0.6 looks</h3><ul class="lk-list">${L6.map(row).join('')}</ul>
      ${L4.length ? `<h3>App 1.0.4 looks</h3><ul class="lk-list">${L4.map(row).join('')}</ul>` : ''}
      <h3>Earlier versions</h3><ul class="lk-list">${base.map(row).join('')}</ul></fieldset>
      <div class="lk-foot"><span class="muted" id="tilesLooksNow">Opens with: <b>${esc(defaultName())}</b>${d === T.defaultFolder ? ' (standard)' : ''}</span>
        <button type="button" class="btn small" id="tilesLooksReset"${d === T.defaultFolder ? ' disabled' : ''}>Use the standard default</button>
        <a class="btn small" href="../index.html#looks">All looks page</a></div>`;
    if (currentScreen === 'home') renderHome();
  }
  if (MAIN) {
    card.after(looksCard);
    drawLooks();
    looksCard.addEventListener('change', e => { const r = e.target.closest('input[name="defaultLook"]'); if (r && r.checked) { setDefault(r.value); const n = q(`input[name="defaultLook"][value="${CSS.escape(r.value)}"]`, looksCard); if (n) n.focus(); } });
    looksCard.addEventListener('click', e => { if (e.target.closest('#tilesLooksReset')) { setDefault(T.defaultFolder); const n = q('input[name="defaultLook"]:checked', looksCard); if (n) n.focus(); } });
  }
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
// FILE END: 2026-12-20T17:27:28Z
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// ============================================================================
