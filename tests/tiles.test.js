// ============================================================================
// FILE START: 2026-12-19T16:54:39Z
// tests/tiles.test.js — browser tests for the tile skin (every look)
// Version 1.0.6.0.9
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// Run:  node tests/tiles.test.js        (npm test runs it after the app suite)
// VERSION HISTORY
// - 1.0.6.0.9 (2026-12-20T20:45:23Z) Brief 1.9: index.html always shows the launcher (no
//             redirect) and its "Open the app" goes to the main page; the main
//             page shopping_price_checker.html at the root is the Main app
//             (links, sw.js and manifest resolve to its folder, App Look and
//             Version lists every look), opens the saved default, ignores an
//             unknown value, has no page errors and has the copyright. Brief 1.8:
//             no look number above 8. The "opening 1.0.4.1.1 leaves the contrast
//             choice alone" check waits 250 ms after saving before it navigates
//             (the saved value was sometimes lost under load).
// - 1.0.6.0.8 (2026-12-20T18:55:31Z) My tiles (USE CASES 2.9, 1.0.6.8.1 and 1.0.6.8.2): Customise Home
//             button, editor with one row per screen and focus on its heading,
//             hiding a tile (menu keeps it, focus stays), ↑ / ↓ (first and last
//             disabled, focus stays), drag and drop, saved after reload, every
//             tile hidden shows a note, Reset to standard, Done; high contrast
//             rows have 3 px borders.
// - 1.0.6.0.7 (2026-12-20T17:27:28Z) Main app (brief 1.7, 1.0.6.7.1 and 1.0.6.7.2): its Appearance card
//             keeps theme and contrast only, and the "App Look and Version" card
//             links every look of both apps and both baselines (files exist);
//             new main checks: no "Other looks" grid on Home, the App Look and
//             Version button opens the card with focus on its heading, one radio
//             per look and baseline, the standard default checked, choosing one
//             saves it and marks it, reset, 24 px radios in high contrast. Root
//             page: opens the Main app by default, opens the saved default,
//             ignores an unknown value, and #looks shows the launcher.
// - 1.0.6.0.6 (2026-12-20T14:41:43Z) Shopping mode (1.0.6.6.1, 1.0.6.6.2): the bottom bar
//             checks and the high contrast bottom bar checks also run on look
//             "shop" (bar: Home, Add, Receipt, Compare, List); new shop checks:
//             big in-store tiles, compact other tiles, 17 px text, the list card
//             (summary, cheapest store, order, tap sizes, ticking, saved after
//             reload, Open), Keep screen on, high contrast list card.
// - 1.0.6.0.5 (2026-12-20T13:25:14Z) Dashboard look (1.0.6.5.1, 1.0.6.5.2): three chart cards
//         on Home; with sample records in memory: spent this month equals the
//         Spending rule (price × packs bought), 6 month bars and labels, value
//         label on the current month only, change on last month in words, a
//         table view, a hover tooltip; latest 5 prices newest first; cheapest
//         store counts; an amount in a currency with no rate is left out and
//         noted; bars use --bar (ink in high contrast); Open buttons go to their
//         screen and are not counted as Home tiles; empty state messages.
// - 1.0.6.0.4 (2026-12-20T04:42:24Z) Bottom bar with high contrast (1.0.6.4.2): 3 px bar edge,
//         current screen yellow and bold with an 8 px stripe and an outline kept
//         inside the button, hover by dashed outline only, More bordered, open
//         More inverted and reading "Close", More marked for a screen under it,
//         85 % shade on phones; no bar label cut off at 320, 360 and 390 px.
// - 1.0.6.0.3 (2026-12-20T04:13:14Z) Bottom bar look (1.0.6.4.1): bar fixed to the bottom on
//         phones and wide screens, 5 screens plus More on a phone (the other 7
//         hidden), More opens and closes (screen choice, Escape, tap outside),
//         More marked for a screen under it, 44 px buttons, footer and toast
//         clear of the bar, all 12 screens in the bar on a wide screen; More is
//         outside #menu so the Home screen still has 11 tiles.
// - 1.0.6.0.2 (2026-12-20T02:01:02Z) Side menu with high contrast (1.0.6.3.2): side bar edge,
//         hover by outline only (not the current screen's fill), current screen
//         stripe and fill, drawer edge and an 85 % shade on phones.
// - 1.0.6.0.1 (2026-12-20T00:58:21Z) Looks built on the source app 1.0.6: each look links only
//         to the looks of its own source version and to its own baseline; 1.0.6
//         tile texts (OCR scan) and "v1.0.6 baseline" link; high contrast OCR
//         "unsure" fields shown by a dashed outline; data saved in a 1.0.4 look
//         shows in a 1.0.6 look and back; the launcher links every baseline.
// - 1.0.4.0.3 (2026-12-19T16:54:39Z) Skin versions in skin/v*/; each look links only to
//         the looks released by its date; high contrast (1.0.4.1.2): default on,
//         switch High → Normal → Device, saved, device "more contrast", 21:1 text,
//         AAA tile colours, older looks leave the contrast choice alone.
// - 1.0.4.0.2 (2026-12-19T15:45:00Z) Launcher links the starter page, and the file exists.
// - 1.0.4.0.1 (2026-12-19T15:21:26Z) First version: Home tiles, theme switch
//         (System / Light / Dark, saved), colour contrast, side drawer, links
//         between looks, shared data, launcher page, copyright notices.
// ============================================================================
'use strict';
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const ROOT = path.resolve(__dirname, '..');
const CFG = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'looks.json'), 'utf8'));
const url = f => 'file://' + path.join(ROOT, f);
let passed = 0, failed = 0;
function check(name, cond, detail = '') {
  if (cond) { passed++; console.log('  ✓ ' + name); }
  else { failed++; console.log('  ✗ ' + name + (detail ? '  → ' + detail : '')); }
}
// WCAG contrast ratio of white text on a #rrggbb colour
function contrastWhite(hex) {
  const ch = hex.match(/[0-9a-f]{2}/gi).map(h => parseInt(h, 16) / 255).map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  return 1.05 / (L + 0.05);
}

(async () => {
  const browser = await chromium.launch();
  // Block network calls the app makes on its own (exchange rates)
  const block = async ctx => ctx.route(/^https?:\/\//, r => r.fulfill({ contentType: 'application/json', body: '{}' }));

  console.log('Tile colours (WCAG AA)');
  const SKINS = [...new Set(CFG.looks.map(L => L.skin))];
  for (const sk of SKINS) {
    const css = fs.readFileSync(path.join(ROOT, sk, 'tiles.css'), 'utf8');
    const cols = [...css.matchAll(/\{ --c:(#[0-9a-f]{6}); \}/gi)].map(m => m[1]);
    check(sk + ': 12 or more screen colours defined', cols.length >= 12, String(cols.length));
    const low = cols.filter(c => contrastWhite(c) < 4.5);
    check(sk + ': white text on every tile colour is at least 4.5:1', low.length === 0, low.map(c => c + ' ' + contrastWhite(c).toFixed(2)).join(', '));
    const hc = [...css.matchAll(/html\[data-contrast="high"\] \[data-screen="[a-z]+"\][^{]*\{ --c:(#[0-9a-f]{6}); \}/gi)].map(m => m[1]);
    if (hc.length) {
      const lowHc = hc.filter(c => contrastWhite(c) < 7);
      check(sk + ': high contrast tile colours (13) are at least 7:1 (AAA)', hc.length === 13 && lowHc.length === 0, hc.length + ' ' + lowHc.join(', '));
    }
  }

  for (const L of CFG.looks) {
    console.log(`Look ${L.version} (${L.short_name})`);
    const ctx = await browser.newContext({ viewport: { width: 1100, height: 850 }, colorScheme: 'light' }); await block(ctx);
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(url(`${L.folder}/shopping_price_checker.html`)); await p.waitForTimeout(600);
    check('html data-look is ' + L.look, await p.evaluate(() => document.documentElement.dataset.look) === L.look);
    check('title names the look and version', (await p.title()).includes(L.version) && (await p.title()).includes(L.short_name));
    check('starts on the Home screen', await p.evaluate(() => currentScreen === 'home' && document.querySelector('#screen-home').classList.contains('active')));
    check('Home has one tile per screen (11)', await p.locator('#screen-home [data-go]').count() === 11);
    check('menu has Home plus the 11 app buttons', await p.locator('#menu button').count() === 12);
    check('every menu button has a coloured icon and a tooltip', await p.evaluate(() => [...document.querySelectorAll('#menu button')].every(b => b.querySelector('.ni') && b.title)));
    await p.click('#screen-home [data-go=records]'); await p.waitForTimeout(150);
    check('a Home tile opens its screen', await p.evaluate(() => currentScreen === 'records' && document.querySelector('#menu [data-screen=records]').getAttribute('aria-current') === 'page'));
    await p.click('nav [data-screen=home]'); await p.waitForTimeout(100);
    check('the Home menu button goes back to Home', await p.evaluate(() => currentScreen === 'home'));

    // Theme: System → Light → Dark, saved on the device
    const bg = () => p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim());
    // Expected page colours: a look with high contrast on by default uses white / black
    const LIGHT = L.contrast === 'high' ? '#ffffff' : '#eef2f8', DARK = L.contrast === 'high' ? '#000000' : '#0d1220';
    check('System theme with a light device is light', !(await p.evaluate(() => document.documentElement.dataset.theme)) && await bg() === LIGHT);
    await p.click('#themeBtn');
    check('theme button → Light', await p.evaluate(() => document.documentElement.dataset.theme) === 'light');
    await p.click('#themeBtn');
    check('theme button → Dark (dark colours on a light device)', await p.evaluate(() => document.documentElement.dataset.theme) === 'dark' && await bg() === DARK);
    await p.reload(); await p.waitForTimeout(400);
    check('Dark theme is remembered after reload', await p.evaluate(() => document.documentElement.dataset.theme) === 'dark' && await bg() === DARK);
    await p.click('nav [data-screen=settings]'); await p.waitForTimeout(150);
    check('Settings has an Appearance card with the theme pressed', await p.evaluate(() => document.querySelector('#tilesThemeSeg [data-theme=dark]').getAttribute('aria-pressed') === 'true'));
    await p.click('#tilesThemeSeg [data-theme=system]');
    check('Appearance → System removes the forced theme', await p.evaluate(() => !document.documentElement.dataset.theme && localStorage.getItem('spt_tiles_theme') === 'system'));
    if (L.main) {
      const links = await p.evaluate(() => [...document.querySelectorAll('#tilesLooks a.lk-open')].map(a => a.getAttribute('href')));
      check('Main app: Appearance has no look links (they are in App Look and Version)', await p.locator('#tilesAppearance a').count() === 0);
      check('App Look and Version links every other look of both apps and both baselines, and the files exist',
        links.length === CFG.looks.filter(o => o.released <= L.released).length - 1 + CFG.primaries.length &&
        CFG.primaries.every(P => links.includes(`../${P.baseline.folder}/shopping_price_checker.html`)) &&
        links.every(h => fs.existsSync(path.join(ROOT, L.folder, h))), links.join(' '));
    } else {
    const links = await p.evaluate(() => [...document.querySelectorAll('#tilesAppearance a')].map(a => a.getAttribute('href')));
    check('Appearance links to the other looks and the baseline, and the files exist',
      links.length === CFG.looks.filter(o => o.primary === L.primary && o.released <= L.released).length &&
      links.includes(`../v${L.primary}/shopping_price_checker.html`) &&
      links.every(h => fs.existsSync(path.join(ROOT, L.folder, h))), links.join(' '));
    }
    if (L.primary === '1.0.6') {
      check('1.0.6: Settings names the v1.0.6 baseline', await p.evaluate(main => main ? document.querySelector('#tilesLooks').textContent.includes('v1.0.6 baseline')
        : [...document.querySelectorAll('#tilesAppearance a')].some(a => a.textContent.trim() === 'v1.0.6 baseline'), !!L.main));
      check('1.0.6: Settings still has the Receipt scan (OCR) card', await p.evaluate(() => !!document.querySelector('#sOcrMode') && !!document.querySelector('#sOcrKey')));
      await p.click('nav [data-screen=home]'); await p.waitForTimeout(100);
      check('1.0.6: Receipt tile mentions the scan', (await p.textContent('#screen-home [data-go=receipt]')).includes('Scan'));
      check('1.0.6: Home links only to the 1.0.6 looks', await p.evaluate(() => [...document.querySelectorAll('#screen-home a.tile[data-screen=looks]')].every(a => a.getAttribute('href').startsWith('../v1.0.6.'))));
    }
    const dark = await browser.newContext({ viewport: { width: 1100, height: 850 }, colorScheme: 'dark' }); await block(dark);
    const pd = await dark.newPage(); await pd.goto(url(`${L.folder}/shopping_price_checker.html`)); await pd.waitForTimeout(300);
    check('System theme with a dark device is dark', await pd.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()) === DARK);
    await dark.close();

    if (L.contrast) {
      // High contrast (1.0.4.1.2): on by default, switch, saved, device setting
      const ev = fn => p.evaluate(fn);
      const hcOn = () => ev(() => document.documentElement.dataset.contrast === 'high');
      await ev(() => localStorage.removeItem('spt_tiles_contrast')); await p.reload(); await p.waitForTimeout(400);
      check('high contrast is on by default', await hcOn() && await bg() === '#ffffff');
      check('body text is black on white (21:1)', await ev(() => getComputedStyle(document.body).color) === 'rgb(0, 0, 0)');
      check('no shadows on cards or tiles', await ev(() => [...document.querySelectorAll('.card, .tile')].every(e => getComputedStyle(e).boxShadow === 'none')));
      check('tiles have a solid 3 px border', await ev(() => [...document.querySelectorAll('#screen-home .tile')].every(e => getComputedStyle(e).borderTopWidth === '3px')));
      if (L.primary === '1.0.6') check('1.0.6: OCR unsure fields have a solid background and a dashed outline', await ev(() => { const e = document.createElement('span'); e.className = 'lowconf'; document.body.append(e); const cs = getComputedStyle(e); const ok = cs.outlineStyle === 'dashed' && cs.outlineWidth === '3px' && cs.backgroundColor === 'rgb(255, 255, 255)'; e.remove(); return ok; }));
      check('links to other looks are white on their tile', await ev(() => [...document.querySelectorAll('#screen-home a.tile')].every(a => getComputedStyle(a).color === 'rgb(255, 255, 255)')));
      check('contrast button is in the header and pressed', await ev(() => { const b = document.querySelector('header #contrastBtn'); return b && b.getAttribute('aria-pressed') === 'true' && b.title.startsWith('High contrast'); }));
      await p.click('#contrastBtn');
      check('contrast button → Normal turns it off', !(await hcOn()) && await ev(() => localStorage.getItem('spt_tiles_contrast')) === 'normal' && await bg() === '#eef2f8');
      await p.click('#contrastBtn');
      check('contrast button → Device (normal device: off)', !(await hcOn()) && await ev(() => localStorage.getItem('spt_tiles_contrast')) === 'system');
      await p.click('#contrastBtn');
      check('contrast button → High again', await hcOn());
      await p.click('#themeBtn'); await p.click('#themeBtn');
      check('high contrast dark: white on black', await ev(() => document.documentElement.dataset.theme) === 'dark' && await bg() === '#000000' && await ev(() => getComputedStyle(document.body).color) === 'rgb(255, 255, 255)');
      await p.click('#themeBtn');
      await p.reload(); await p.waitForTimeout(400);
      check('high contrast is remembered after reload (set before first paint)', await hcOn());
      await p.click('nav [data-screen=settings]'); await p.waitForTimeout(150);
      check('Appearance has a Contrast switch with High pressed', await ev(() => document.querySelector('#tilesContrastSeg [data-contrast=high]').getAttribute('aria-pressed') === 'true'));
      await p.click('#tilesContrastSeg [data-contrast=normal]');
      check('Appearance → Normal turns it off', !(await hcOn()));
      await p.click('#tilesContrastSeg [data-contrast=system]');
      const mc = await browser.newContext({ viewport: { width: 1100, height: 850 }, colorScheme: 'dark', contrast: 'more' }); await block(mc);
      const pm = await mc.newPage(); await pm.goto(url(`${L.folder}/shopping_price_checker.html`)); await pm.waitForTimeout(300);
      await pm.evaluate(() => localStorage.setItem('spt_tiles_contrast', 'system')); await pm.reload(); await pm.waitForTimeout(300);
      check('Device: a device asking for more contrast gets high contrast (dark)', await pm.evaluate(() => document.documentElement.dataset.contrast === 'high' && getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() === '#000000'));
      // An older look must not overwrite the contrast choice
      await pm.evaluate(() => localStorage.setItem('spt_tiles_contrast', 'high'));
      await pm.waitForTimeout(250); // let the saved choice reach storage before leaving the page (it was lost under load)
      await pm.goto(url(`${CFG.looks[0].folder}/shopping_price_checker.html`)); await pm.waitForTimeout(300);
      check('opening 1.0.4.1.1 leaves the contrast choice alone and shows no contrast switch', await pm.evaluate(() => localStorage.getItem('spt_tiles_contrast') === 'high' && !document.querySelector('#contrastBtn') && !document.documentElement.dataset.contrast));
      await mc.close();
      if (L.look === 'side') {
        // Side menu with high contrast (skin v1.0.6.0.2)
        await p.click('#tilesContrastSeg [data-contrast=high]'); await p.waitForTimeout(100);
        const nav = () => ev(() => { const n = document.querySelector('#menu'), cur = n.querySelector('[aria-current=page]'), cs = getComputedStyle(n), cc = getComputedStyle(cur);
          return { edge: cs.borderRightWidth + ' ' + cs.borderRightStyle, stripe: cc.borderLeftWidth, curBg: cc.backgroundColor, weight: cc.fontWeight }; });
        const n0 = await nav();
        check('side high contrast: side bar has a solid 3 px edge', n0.edge === '3px solid', n0.edge);
        check('side high contrast: current screen is yellow, bold, with an 8 px colour stripe', n0.curBg === 'rgb(255, 255, 0)' && n0.stripe === '8px' && Number(n0.weight) >= 700, JSON.stringify(n0));
        await p.hover('#menu [data-screen=stores]'); await p.waitForTimeout(100);
        const hv = await ev(() => { const cs = getComputedStyle(document.querySelector('#menu [data-screen=stores]')); return { bg: cs.backgroundColor, ol: cs.outlineStyle, w: cs.outlineWidth }; });
        check('side high contrast: hover is a dashed outline, not the current screen fill', hv.ol === 'dashed' && hv.w === '3px' && hv.bg === 'rgb(255, 255, 255)', JSON.stringify(hv));
        await p.mouse.move(700, 500);
        await p.setViewportSize({ width: 390, height: 780 }); await p.waitForTimeout(150);
        await p.click('#drawerBtn'); await p.waitForTimeout(350);
        const sh = await ev(() => ({ shade: getComputedStyle(document.body, '::after').backgroundColor, edge: getComputedStyle(document.querySelector('#menu')).borderRightWidth }));
        check('side high contrast: phone drawer has an edge and an almost solid shade (85 %)', sh.shade === 'rgba(0, 0, 0, 0.85)' && sh.edge === '3px', JSON.stringify(sh));
        await p.keyboard.press('Escape'); await p.setViewportSize({ width: 1100, height: 850 }); await p.waitForTimeout(200);
      }
      if (L.look === 'bottom' || L.look === 'shop') {
        // Bottom bar with high contrast (skin v1.0.6.0.4; Shopping mode shares it, skin v1.0.6.0.6)
        await p.click('#tilesContrastSeg [data-contrast=high]'); await p.waitForTimeout(100);
        await p.click('#menu [data-screen=home]'); await p.waitForTimeout(150);
        const b0 = await ev(() => { const n = document.querySelector('#menu'), cur = n.querySelector('[aria-current=page]'), cs = getComputedStyle(n), cc = getComputedStyle(cur);
          return { edge: cs.borderTopWidth + ' ' + cs.borderTopStyle, stripe: cc.borderTopWidth, curBg: cc.backgroundColor, weight: cc.fontWeight, ol: cc.outlineStyle, off: cc.outlineOffset, line: getComputedStyle(cur, '::before').display }; });
        check('bottom high contrast: bar has a solid 3 px top edge', b0.edge === '3px solid', b0.edge);
        check('bottom high contrast: current screen is yellow, bold, with an 8 px stripe and an inside outline', b0.curBg === 'rgb(255, 255, 0)' && b0.stripe === '8px' && Number(b0.weight) >= 700 && b0.ol === 'solid' && parseFloat(b0.off) <= 0 && b0.line === 'none', JSON.stringify(b0));
        await p.hover('#menu [data-screen=stores]'); await p.waitForTimeout(100);
        const bh = await ev(() => { const cs = getComputedStyle(document.querySelector('#menu [data-screen=stores]')); return { bg: cs.backgroundColor, ol: cs.outlineStyle, w: cs.outlineWidth }; });
        check('bottom high contrast: hover is a dashed outline, not the current screen fill', bh.ol === 'dashed' && bh.w === '3px' && bh.bg === 'rgb(255, 255, 255)', JSON.stringify(bh));
        await p.mouse.move(700, 300);
        await p.setViewportSize({ width: 390, height: 780 }); await p.waitForTimeout(150);
        const mb = () => ev(() => { const m = document.querySelector('#moreBtn'), cs = getComputedStyle(m); return { border: cs.borderLeftWidth + ' ' + cs.borderLeftStyle, bg: cs.backgroundColor, color: cs.color, label: m.querySelector('.nl').textContent, aria: m.getAttribute('aria-label'), ol: cs.outlineStyle }; });
        const m0 = await mb();
        check('bottom high contrast: More has a 2 px border like the other buttons', m0.border === '2px solid' && m0.label === 'More', JSON.stringify(m0));
        await p.click('#moreBtn'); await p.waitForTimeout(250);
        const m1 = await mb();
        const sh = await ev(() => getComputedStyle(document.body, '::after').backgroundColor);
        check('bottom high contrast: open More is inverted (black, white text) and reads Close', m1.bg === 'rgb(0, 0, 0)' && m1.color === 'rgb(255, 255, 255)' && m1.label === 'Close' && m1.aria === 'Close more screens', JSON.stringify(m1));
        check('bottom high contrast: open More never looks like the current screen', m1.bg !== b0.curBg);
        check('bottom high contrast: phone shade behind More is almost solid (85 %)', sh === 'rgba(0, 0, 0, 0.85)', sh);
        await p.click('#menu [data-screen=basket]'); await p.waitForTimeout(250);
        const m2 = await mb();
        check('bottom high contrast: More is marked (yellow, outline) for a screen under it, and reads More again', m2.bg === 'rgb(255, 255, 0)' && m2.ol === 'solid' && m2.label === 'More', JSON.stringify(m2));
        for (const w of [320, 360, 390]) {
          await p.setViewportSize({ width: w, height: 760 }); await p.waitForTimeout(120);
          await p.click('#moreBtn'); await p.waitForTimeout(200);
          const cut = await ev(() => [...document.querySelectorAll('#menu .nl, #moreBtn .nl')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent).join(','));
          check(`bottom high contrast: no bar label cut off at ${w} px`, cut === '', cut);
          await p.keyboard.press('Escape'); await p.waitForTimeout(100);
        }
        await p.setViewportSize({ width: 1100, height: 850 }); await p.waitForTimeout(200);
      }
      await p.click('nav [data-screen=home]');
    } else {
      check('no contrast switch in this look', await p.evaluate(() => !document.querySelector('#contrastBtn')));
    }

    // Phone width: no sideways scroll; side look uses a drawer
    await p.click('nav [data-screen=home]');
    await p.setViewportSize({ width: 360, height: 780 }); await p.waitForTimeout(150);
    check('no sideways scroll at 360 px', await p.evaluate(() => document.documentElement.scrollWidth <= 361));
    if (L.look === 'side') {
      const inView = () => p.evaluate(() => document.querySelector('#menu').getBoundingClientRect().right > 10);
      check('side menu is hidden on a phone', !(await inView()));
      await p.click('#drawerBtn'); await p.waitForTimeout(300);
      check('☰ opens the drawer', await inView() && await p.evaluate(() => document.querySelector('#drawerBtn').getAttribute('aria-expanded') === 'true'));
      await p.click('nav [data-screen=list]'); await p.waitForTimeout(300);
      check('choosing a screen closes the drawer', !(await inView()) && await p.evaluate(() => currentScreen === 'list'));
      await p.setViewportSize({ width: 1100, height: 850 }); await p.waitForTimeout(200);
      check('side bar shows on a wide screen', await inView() && await p.evaluate(() => getComputedStyle(document.querySelector('#menu')).position === 'fixed'));
    }
    if (L.look === 'bottom' || L.look === 'shop') {
      const BAR = L.look === 'shop' ? 'home,add,receipt,compare,list' : 'home,add,receipt,records,list';
      const vis = () => p.evaluate(() => [...document.querySelectorAll('#menu button')].filter(b => b.offsetParent).map(b => b.dataset.screen).join(','));
      const barAtBottom = () => p.evaluate(() => { const r = document.querySelector('#menu').getBoundingClientRect(); return getComputedStyle(document.querySelector('#menu')).position === 'fixed' && Math.abs(r.bottom - innerHeight) < 1; });
      const open = () => p.evaluate(() => document.documentElement.classList.contains('more-open') && document.querySelector('#moreBtn').getAttribute('aria-expanded') === 'true');
      check('bottom bar is fixed to the bottom on a phone', await barAtBottom());
      check(L.look === 'shop' ? 'phone bar shows Home, Add, Receipt, Compare, List' : 'phone bar shows Home, Add, Receipt, Records, List', await vis() === BAR, await vis());
      check('More button shows, outside the menu', await p.evaluate(() => { const m = document.querySelector('#moreBtn'); return getComputedStyle(m).display !== 'none' && !m.closest('#menu') && m.getAttribute('aria-controls') === 'menu'; }));
      check('bar buttons are at least 44 px tall', await p.evaluate(() => [...document.querySelectorAll('#menu button, #moreBtn')].filter(b => getComputedStyle(b).display !== 'none').every(b => b.getBoundingClientRect().height >= 44)));
      await p.click('#moreBtn'); await p.waitForTimeout(250);
      check('More opens the other 7 screens', await open() && (await vis()).split(',').length === 12);
      check('opened rows sit above the bar row', await p.evaluate(() => document.querySelector('#menu [data-screen=history]').getBoundingClientRect().bottom <= document.querySelector('#menu [data-screen=home]').getBoundingClientRect().top + 1));
      await p.keyboard.press('Escape'); await p.waitForTimeout(150);
      check('Escape closes More', !(await open()));
      await p.click('#moreBtn'); await p.waitForTimeout(200);
      await p.mouse.click(180, 150); await p.waitForTimeout(200);
      check('a tap outside closes More', !(await open()));
      await p.click('#moreBtn'); await p.waitForTimeout(200);
      await p.click('#menu [data-screen=stores]'); await p.waitForTimeout(300);
      check('choosing a screen under More opens it and closes More', !(await open()) && await p.evaluate(() => currentScreen === 'stores'));
      check('More is marked while that screen is open', await p.evaluate(() => document.querySelector('#moreBtn').classList.contains('has-current')));
      await p.evaluate(() => scrollTo(0, 1e6)); await p.waitForTimeout(150);
      check('footer stays clear of the bar', await p.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.querySelector('footer.copyright')); return r.getBoundingClientRect().bottom <= document.querySelector('#menu').getBoundingClientRect().top + 1; }));
      check('messages (toast) sit above the bar', await p.evaluate(() => parseFloat(getComputedStyle(document.querySelector('#toast')).bottom) >= document.querySelector('#menu').getBoundingClientRect().height));
      await p.click('#menu [data-screen=home]'); await p.waitForTimeout(200);
      check('More not marked on a bar screen', await p.evaluate(() => !document.querySelector('#moreBtn').classList.contains('has-current')));
      await p.setViewportSize({ width: 1100, height: 850 }); await p.waitForTimeout(200);
      check('wide screen: all 12 screens in the bar, no More', (await vis()).split(',').length === 12 && await p.evaluate(() => getComputedStyle(document.querySelector('#moreBtn')).display === 'none') && await barAtBottom());
      check('wide screen: the bar is one row', await p.evaluate(() => new Set([...document.querySelectorAll('#menu button')].map(b => Math.round(b.getBoundingClientRect().top))).size === 1));
      check('Home still has 11 screen tiles', await p.locator('#screen-home [data-go]').count() === 11);
    }
    if (L.look === 'dash') {
      const ev = (fn, a) => p.evaluate(fn, a);
      await p.setViewportSize({ width: 1100, height: 850 }); await p.waitForTimeout(150);
      await p.click('nav [data-screen=home]'); await p.waitForTimeout(150);
      // sample records in memory only (never saved), restored afterwards
      const now = new Date(), ym = d => d.toISOString().slice(0, 7);
      const m0 = ym(now), m1 = ym(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1))), m9 = ym(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 9, 1)));
      await ev(([m0, m1, m9]) => {
        window.__keep = records.slice();
        const R = (id, product, store_name, date, price, quantity, unit, qty_bought, extra = {}) => ({ id, product, store_name, date, price, quantity, unit, qty_bought, ...extra });
        records.splice(0, records.length,
          R('d1', 'Rice', 'Alpha', m0 + '-02', 10, 1, 'kg', 2),           // 20 this month
          R('d2', 'Rice', 'Beta', m0 + '-03', 12, 1, 'kg', 0),
          R('d3', 'Milk', 'Beta', m0 + '-04', 6, 1, 'l', 1, { sale_price: 5 }),   // 5 this month (sale price)
          R('d4', 'Milk', 'Alpha', m0 + '-05', 7, 1, 'l', 0),
          R('d5', 'Eggs', 'Alpha', m0 + '-06', 20, 12, 'each', 0),
          R('d6', 'Eggs', 'Gamma', m0 + '-07', 18, 12, 'each', 0),
          R('d7', 'Bread', 'Gamma', m1 + '-10', 8, 800, 'g', 5),          // 40 last month
          R('d8', 'Tea', 'Alpha', m0 + '-01', 9, 100, 'g', 1, { currency: 'XYZ' }), // no rate: left out
          R('d9', 'Oats', 'Beta', m9 + '-01', 4, 500, 'g', 3));          // outside the 6 months
        show('home');
      }, [m0, m1, m9]);
      await p.waitForTimeout(200);
      const D = await ev(() => {
        const t = s => (document.querySelector(s) || {}).textContent || '';
        return { cards: document.querySelectorAll('#screen-home .dash-card').length, big: t('#dashSpend .dash-big'), sub: t('#dashSpend .dash-sub'),
          bars: document.querySelectorAll('#dashSpend .bar').length, labels: [...document.querySelectorAll('#dashSpend svg text:not(.v)')].map(e => e.textContent),
          now: t('#dashSpend svg text.now'), vals: [...document.querySelectorAll('#dashSpend svg text.v')].map(e => e.textContent), rows: document.querySelectorAll('#dashSpend details tr').length,
          latest: [...document.querySelectorAll('#dashLatest li .n')].map(e => e.textContent), latestPrice: t('#dashLatest li .p'),
          stores: [...document.querySelectorAll('#dashStores .dash-row')].map(r => r.querySelector('.n').textContent + '=' + r.querySelector('.v').textContent),
          go: document.querySelectorAll('#screen-home [data-go]').length, open: document.querySelectorAll('#screen-home [data-dash-go]').length,
          aria: (document.querySelector('#dashSpend svg') || { getAttribute: () => '' }).getAttribute('aria-label') };
      });
      check('dashboard: three chart cards on Home', D.cards === 3, JSON.stringify(D.cards));
      check('dashboard: spent this month = price × packs bought, sale price used (TTD 25.00)', D.big === 'TTD 25.00', D.big);
      check('dashboard: change on last month in words and an arrow', /▼ Down 3[78] % on /.test(D.sub) && D.sub.includes('TTD 40.00'), D.sub);
      check('dashboard: an amount with no exchange rate is left out and noted', D.sub.includes('1 in other currencies not counted'), D.sub);
      check('dashboard: 6 month labels, current month in bold, bars only for months with spending', D.labels.length === 6 && D.now === D.labels[5] && D.bars === 2, JSON.stringify(D));
      check('dashboard: a value label on the current month only', D.vals.length === 1 && D.vals[0] === 'TTD 25.00', JSON.stringify(D.vals));
      check('dashboard: chart has a text alternative and a table view (6 months)', D.aria.startsWith('Spending, last 6 months') && D.rows === 7, D.aria + ' rows ' + D.rows);
      check('dashboard: latest 5 prices, newest first, sale price shown', D.latest.join(',') === 'Eggs,Eggs,Milk,Milk,Rice' && D.latestPrice === 'TTD 18.00', JSON.stringify(D.latest) + ' ' + D.latestPrice);
      check('dashboard: cheapest store counts (lowest price per standard unit)', D.stores.join(',') === 'Beta=2,Gamma=2,Alpha=1', D.stores.join(','));
      check('dashboard: Open buttons are not counted as Home tiles (still 11)', D.go === 11 && D.open === 3, JSON.stringify([D.go, D.open]));
      // Home is redrawn a few times just after loading; measure again if the bar was replaced
      const hit = p.locator('#dashSpend .hit').nth(5); let hb = null;
      for (let i = 0; i < 10 && !hb; i++) { hb = await hit.boundingBox(); if (!hb) await p.waitForTimeout(150); }
      await p.mouse.move(hb.x + hb.width / 2, hb.y + hb.height - 6); await p.waitForTimeout(120);
      const tip = await ev(() => { const t = document.querySelector('#dashSpend .dash-tip'); return getComputedStyle(t).display + '|' + t.textContent; });
      check('dashboard: hover shows a tooltip with the month and amount', tip.startsWith('block|') && tip.endsWith(': TTD 25.00'), tip);
      await p.mouse.move(5, 5); await p.waitForTimeout(80);
      const col = await ev(() => { const cs = getComputedStyle(document.documentElement), b = document.querySelector('#dashSpend .bar'), hb = document.querySelector('#dashStores .hbar');
        const probe = document.createElement('i'); probe.style.color = cs.getPropertyValue('--bar').trim(); document.body.append(probe); const want = getComputedStyle(probe).color; probe.remove();
        const ink = document.createElement('i'); ink.style.color = cs.getPropertyValue('--ink').trim(); document.body.append(ink); const inkc = getComputedStyle(ink).color; ink.remove();
        return { fill: getComputedStyle(b).fill, h: getComputedStyle(hb).backgroundColor, want, ink: inkc, hc: document.documentElement.dataset.contrast === 'high' }; });
      check('dashboard: bars use the one bar colour (ink in high contrast)', col.fill === col.want && col.h === col.want && (!col.hc || col.want === col.ink), JSON.stringify(col));
      await p.click('#dashSpend [data-dash-go]'); await p.waitForTimeout(200);
      check('dashboard: Open goes to its screen', await ev(() => currentScreen === 'spending'));
      await ev(() => { records.splice(0, records.length); show('home'); }); await p.waitForTimeout(150);
      const E = await ev(() => [...document.querySelectorAll('#screen-home .dash-empty')].length + '|' + document.querySelectorAll('#dashSpend details').length);
      check('dashboard: empty state messages and no empty table', E === '3|0', E);
      await ev(() => { records.splice(0, records.length, ...window.__keep); show('home'); }); await p.waitForTimeout(100);
    }
    if (L.look === 'shop') {
      // Shopping mode (skin v1.0.6.0.6, USE CASES 2.8). Sample records and list
      // in this look's own browser context only.
      const ev = (fn, a) => p.evaluate(fn, a);
      await p.setViewportSize({ width: 1100, height: 850 }); await p.waitForTimeout(150);
      await p.click('nav [data-screen=home]'); await p.waitForTimeout(150);
      const big = () => ev(() => [...document.querySelectorAll('#screen-home .shop-store [data-go]')].map(b => b.dataset.go).join(','));
      check('shop: four big in-store tiles: Receipt, Add, List, Compare', await big() === 'receipt,add,list,compare', await big());
      check('shop: the other 7 screens follow as compact tiles', await ev(() => [...document.querySelectorAll('#screen-home .shop-more [data-go]')].map(b => b.dataset.go).join(',')) === 'records,history,spending,basket,stores,data,settings');
      check('shop: wide screen: the four big tiles share one row', await ev(() => new Set([...document.querySelectorAll('#screen-home .shop-big')].map(b => Math.round(b.getBoundingClientRect().top))).size === 1));
      check('shop: bigger text (17 px)', await ev(() => getComputedStyle(document.body).fontSize === '17px'));
      check('shop: empty list explains what to do', await ev(() => !document.querySelector('#shopList .shop-row') && document.querySelector('#shopList').textContent.includes('The list is empty')));
      await ev(() => {
        const R = (id, product, store_name, price) => ({ id, product, store_name, date: '2026-12-1' + id.slice(1), price, quantity: 1, unit: 'kg', qty_bought: 0 });
        records.splice(0, records.length, R('s1', 'Rice', 'Alpha', 10), R('s2', 'Rice', 'Beta', 8), R('s3', 'Milk', 'Gamma', 6), R('s4', 'Milk', 'Alpha', 7));
        meta.list = [['Rice', 2, false], ['Milk', 1, false], ['Toothpaste', 1, false], ['Bread', 1, true]].map(([name, qty, done], i) => ({ id: 'L' + i, name, key: keyForName(name), qty, done }));
        show('home');
      });
      await p.waitForTimeout(150);
      const S = await ev(() => ({ sub: document.querySelector('#shopList .shop-sub').textContent,
        rows: [...document.querySelectorAll('#shopList .shop-row')].map(r => r.querySelector('.sn').textContent.replace(/\s+/g, ' ').trim() + ' | ' + r.querySelector('.sb').textContent + (r.classList.contains('done') ? ' | done' : '')) }));
      check('shop: list summary counts what is left and what you got', S.sub === '3 to buy · 1 got', S.sub);
      check('shop: items to buy first, each with its cheapest store (List screen rule)', S.rows.join(' / ') === 'Rice × 2 | Cheapest: Beta · TTD 8.00 / Milk × 1 | Cheapest: Gamma · TTD 6.00 / Toothpaste × 1 | No price yet / Bread × 1 | No price yet | done', S.rows.join(' / '));
      await p.setViewportSize({ width: 390, height: 800 }); await p.waitForTimeout(150);
      const Z = await ev(() => ({ rowH: Math.min(...[...document.querySelectorAll('#shopList .shop-row')].map(r => r.getBoundingClientRect().height)),
        box: Math.min(...[...document.querySelectorAll('#shopList input[type=checkbox]')].map(c => c.getBoundingClientRect().height)),
        tileH: Math.min(...[...document.querySelectorAll('#screen-home .shop-big')].map(b => b.getBoundingClientRect().height)),
        cols: new Set([...document.querySelectorAll('#screen-home .shop-big')].map(b => Math.round(b.getBoundingClientRect().left))).size }));
      check('shop: phone: big tiles in 2 columns, at least 130 px tall', Z.cols === 2 && Z.tileH >= 130, JSON.stringify(Z));
      check('shop: phone: list rows at least 56 px tall, tick boxes 28 px', Z.rowH >= 56 && Z.box >= 28, JSON.stringify(Z));
      check('shop: no sideways scroll at 390 px with a list', await ev(() => document.documentElement.scrollWidth <= 391));
      await p.setViewportSize({ width: 1100, height: 850 }); await p.waitForTimeout(150);
      await p.click('#shopList [data-shop-done=L1]'); await p.waitForTimeout(300);
      const K = await ev(() => ({ done: meta.list.find(i => i.id === 'L1').done, sub: document.querySelector('#shopList .shop-sub').textContent, focus: document.activeElement && document.activeElement.dataset.shopDone }));
      check('shop: ticking an item on Home marks it got and keeps the focus on it', K.done === true && K.sub === '2 to buy · 2 got' && K.focus === 'L1', JSON.stringify(K));
      await p.click('#shopList [data-shop-go=list]'); await p.waitForTimeout(250);
      check('shop: Open goes to the List screen, which shows the tick', await ev(() => currentScreen === 'list' && document.querySelector('#lTable [data-done=L1]').checked));
      await p.reload(); await p.waitForTimeout(700);
      check('shop: the tick is saved like the List screen (after reload)', await ev(() => (meta.list.find(i => i.id === 'L1') || {}).done === true));
      check('shop: Home still has 11 screen tiles and one list Open button', await ev(() => document.querySelectorAll('#screen-home [data-go]').length === 11 && document.querySelectorAll('#screen-home [data-shop-go]').length === 1));
      const hasWake = await ev(() => 'wakeLock' in navigator);
      if (hasWake) {
        const w0 = await ev(() => document.querySelector('#shopAwake').getAttribute('aria-pressed'));
        await p.click('#shopAwake'); await p.waitForTimeout(300);
        const w1 = await ev(() => ({ on: document.querySelector('#shopAwake').getAttribute('aria-pressed'), toast: (document.querySelector('#toast') || {}).textContent || '' }));
        check('shop: Keep screen on turns on, or says the browser would not', w0 === 'false' && (w1.on === 'true' || w1.toast.includes('would not keep the screen on')), JSON.stringify(w1));
        if (w1.on === 'true') { await p.click('#shopAwake'); await p.waitForTimeout(200); }
        check('shop: Keep screen on can be turned off again', await ev(() => document.querySelector('#shopAwake').getAttribute('aria-pressed') === 'false'));
      } else {
        check('shop: no Keep screen on button where the browser has no wake lock', await ev(() => !document.querySelector('#shopAwake')));
      }
      if (L.contrast) {
        const H = await ev(() => { const c = getComputedStyle(document.querySelector('#shopList')), sb = getComputedStyle(document.querySelector('#shopList .sb'));
          return { b: c.borderLeftWidth, t: c.borderTopWidth, sb: sb.color, ink: getComputedStyle(document.body).color }; });
        check('shop high contrast: list card has 3 px borders, an 8 px top and ink text', H.b === '3px' && H.t === '8px' && H.sb === H.ink, JSON.stringify(H));
      }
    }
    if (L.custom) {
      // My tiles (USE CASES 2.9): choose and order the Home tiles
      await p.click('nav [data-screen=home]'); await p.waitForTimeout(2200);   // past the first redraws
      const order = () => p.evaluate(() => [...document.querySelectorAll('#screen-home .tiles-grid [data-go]')].map(t => t.dataset.go).join(','));
      const STD = await p.evaluate(() => [...document.querySelectorAll('#menu button')].map(b => b.dataset.screen).filter(x => x !== 'home').join(','));
      check('custom: Home starts with all 11 tiles in the menu order', await order() === STD);
      check('custom: Customise Home button, closed', await p.getAttribute('#tilesEditBtn', 'aria-expanded') === 'false');
      await p.click('#tilesEditBtn'); await p.waitForTimeout(100);
      check('custom: the editor opens with one row per screen (11), focus on its heading', await p.locator('#tilesEdit .te-row').count() === 11 &&
        await p.evaluate(() => document.activeElement === document.querySelector('#tilesEdit h2')) && await p.getAttribute('#tilesEditBtn', 'aria-expanded') === 'true');
      check('custom: first ↑ and last ↓ are disabled', await p.evaluate(() => { const r = document.querySelectorAll('.te-row'); return r[0].querySelector('[data-te-up]').disabled && r[r.length - 1].querySelector('[data-te-down]').disabled; }));
      await p.uncheck('[data-te-show=basket]'); await p.waitForTimeout(100);
      check('custom: unticking hides the tile (10 left), focus stays on the tick box', !(await order()).includes('basket') && (await order()).split(',').length === 10 &&
        await p.evaluate(() => document.activeElement.dataset.teShow === 'basket'));
      check('custom: a hidden screen stays in the menu', await p.locator('#menu [data-screen=basket]').count() === 1);
      await p.click('[data-te-up=list]'); await p.click('[data-te-up=list]'); await p.waitForTimeout(100);
      check('custom: ↑ moves a tile up, focus stays on ↑', (await order()).split(',').indexOf('list') === STD.split(',').indexOf('list') - 2 && await p.evaluate(() => document.activeElement.dataset.teUp === 'list'));
      await p.click('[data-te-down=add]'); await p.waitForTimeout(100);
      check('custom: ↓ moves a tile down, focus stays on ↓', (await order()).startsWith('receipt,add') && await p.evaluate(() => document.activeElement.dataset.teDown === 'add'));
      await p.setViewportSize({ width: 1100, height: 1900 });
      await p.dragAndDrop('.te-row[data-te=settings]', '.te-row[data-te=receipt]'); await p.waitForTimeout(150);
      check('custom: drag and drop puts a tile before the one it is dropped on', (await order()).startsWith('settings,receipt'), await order());
      await p.setViewportSize({ width: 1100, height: 850 });
      const saved = await order();
      await p.reload(); await p.waitForTimeout(500);
      check('custom: the choice and order are kept after reload, editor closed', await order() === saved && await p.locator('#tilesEdit').count() === 0);
      check('custom: the bar says how many are shown', (await p.textContent('#screen-home .te-bar')).includes('10 of 11 tiles shown'));
      await p.click('#tilesEditBtn'); await p.waitForTimeout(2200);
      for (const x of STD.split(',')) { if (await p.isChecked(`[data-te-show=${x}]`)) await p.uncheck(`[data-te-show=${x}]`); }
      check('custom: with every tile hidden Home says so', await p.locator('#screen-home .tiles-grid[aria-label=Screens]').count() === 0 && (await p.textContent('#screen-home')).includes('All tiles are hidden'));
      await p.click('#tilesEditReset'); await p.waitForTimeout(100);
      check('custom: Reset to standard shows all 11 in the menu order', await order() === STD);
      if (L.contrast === 'high') {
        await p.evaluate(() => document.querySelector('#tilesContrastSeg [data-contrast=high]').click());
        check('custom high contrast: editor rows have 3 px borders', await p.evaluate(() => getComputedStyle(document.querySelector('.te-row')).borderTopWidth) === '3px');
      }
      await p.click('#tilesEditDone'); await p.waitForTimeout(100);
      check('custom: Done closes the editor, focus back on Customise Home', await p.locator('#tilesEdit').count() === 0 && await p.evaluate(() => document.activeElement.id === 'tilesEditBtn'));
      check('custom: Home still has 11 [data-go] tiles', await p.locator('#screen-home [data-go]').count() === 11);
    }
    if (L.main) {
      // Main app (brief 1.7): one interface and the App Look and Version section
      await p.click('nav [data-screen=home]'); await p.waitForTimeout(100);
      check('main: Home has no "Other looks" grid', await p.locator('#screen-home a.tile[data-screen=looks]').count() === 0 && !(await p.textContent('#screen-home')).includes('Other looks'));
      check('main: Home has the App Look and Version button (not a screen tile)', await p.locator('#screen-home #tilesLooksGo:not([data-go])').count() === 1);
      await p.click('#tilesLooksGo'); await p.waitForTimeout(200);
      check('main: the button opens Settings at App Look and Version, focus on its heading', await p.evaluate(() => currentScreen === 'settings' && document.activeElement === document.querySelector('#tilesLooks h2') && document.activeElement.textContent.includes('App Look and Version')));
      const nRows = CFG.looks.filter(o => o.released <= L.released).length + CFG.primaries.length;
      check('main: one radio button per look and earlier version (' + nRows + ')', await p.locator('#tilesLooks input[type=radio][name=defaultLook]').count() === nRows);
      check('main: every radio has a label with the look name', await p.evaluate(() => [...document.querySelectorAll('#tilesLooks input[name=defaultLook]')].every(r => r.labels.length === 1 && r.labels[0].querySelector('b').textContent.trim())));
      check('main: the standard default (Main app 1.0.6.7.1) is checked and marked', await p.evaluate(d => document.querySelector('#tilesLooks input[name=defaultLook]:checked').value === d &&
        document.querySelector('#tilesLooks .lk-row.is-default').textContent.includes('Default'), CFG.default_look));
      check('main: this look is marked in words', (await p.textContent('#tilesLooks .lk-row.is-current')).includes('This look'));
      check('main: both apps and the earlier versions are listed', await p.evaluate(() => { const t = document.querySelector('#tilesLooks').textContent; return t.includes('App 1.0.6 looks') && t.includes('App 1.0.4 looks') && t.includes('Earlier versions') && t.includes('v1.0.4 baseline'); }));
      await p.check('#tilesLooks input[value="v1.0.4.2.1"]'); await p.waitForTimeout(150);
      check('main: choosing a radio saves it as the default', await p.evaluate(() => localStorage.getItem('spt_tiles_default')) === 'v1.0.4.2.1');
      check('main: the new default is marked, focus stays on its radio', await p.evaluate(() => document.querySelector('#tilesLooks .lk-row.is-default input').value === 'v1.0.4.2.1' && document.activeElement.value === 'v1.0.4.2.1'));
      check('main: "Opens with" names the new default', (await p.textContent('#tilesLooksNow')).includes('Large tiles 1.0.4.2.1'));
      await p.reload(); await p.waitForTimeout(400);
      check('main: the default is remembered after reload', await p.evaluate(() => document.querySelector('#tilesLooks input[name=defaultLook]:checked').value) === 'v1.0.4.2.1');
      check('main: Home names the default', (await p.textContent('#tilesLooksGo')).includes('Large tiles 1.0.4.2.1'));
      await p.click('nav [data-screen=settings]'); await p.click('#tilesLooksReset'); await p.waitForTimeout(150);
      check('main: "Use the standard default" goes back to the Main app', await p.evaluate(d => localStorage.getItem('spt_tiles_default') === null && document.querySelector('#tilesLooks input[name=defaultLook]:checked').value === d, CFG.default_look));
      if (L.contrast === 'high') {
        await p.click('#tilesContrastSeg [data-contrast=high]'); await p.waitForTimeout(100);
        const rb = await p.evaluate(() => { const r = document.querySelector('#tilesLooks input[name=defaultLook]'), cs = getComputedStyle(r); return r.getBoundingClientRect().width + ' ' + cs.outlineStyle + ' ' + cs.outlineWidth; });
        check('main high contrast: 24 px radio buttons with a 3 px outline', rb === '24 solid 3px', rb);
      }
    }
    check('no page errors', errs.length === 0, errs.join(' | '));
    await ctx.close();
  }

  console.log('Shared data between looks');
  const sc = await browser.newContext(); await block(sc);
  const a = await sc.newPage(); await a.goto(url(`${CFG.looks[0].folder}/shopping_price_checker.html`)); await a.waitForTimeout(500);
  await a.click('nav [data-screen=add]'); await a.click('#btnNew');
  for (const [k, v] of Object.entries({ product: 'Shared Rice', store_name: 'Massy Stores', date: '2026-12-18', price: 9.5, quantity: 1, unit: 'kg' })) await a.fill(`#entryForm [name=${k}]`, String(v));
  await a.click('#btnSave'); await a.waitForTimeout(200);
  const b = await sc.newPage(); await b.goto(url(`${CFG.looks[1].folder}/shopping_price_checker.html`)); await b.waitForTimeout(500);
  check('a record saved in one look shows in another', await b.evaluate(() => records.some(r => r.product === 'Shared Rice')));
  check('the Home screen counts it', (await b.textContent('#screen-home .tiles-hero')).replace(/\s+/g, '').includes('1records'));
  const L6 = CFG.looks.filter(L => L.primary === '1.0.6');
  if (L6.length) {
    const c6 = await sc.newPage(); await c6.goto(url(`${L6[0].folder}/shopping_price_checker.html`)); await c6.waitForTimeout(500);
    check('a record saved in a 1.0.4 look shows in a 1.0.6 look', await c6.evaluate(() => records.some(r => r.product === 'Shared Rice')));
    await c6.click('nav [data-screen=add]'); await c6.click('#btnNew');
    for (const [k, v] of Object.entries({ product: 'Shared Tea', store_name: 'Hi-Lo Food Stores', date: '2026-12-19', price: 18, quantity: 100, unit: 'g' })) await c6.fill(`#entryForm [name=${k}]`, String(v));
    await c6.click('#btnSave'); await c6.waitForTimeout(200);
    await b.reload(); await b.waitForTimeout(500);
    check('a record saved in a 1.0.6 look shows in a 1.0.4 look', await b.evaluate(() => records.some(r => r.product === 'Shared Tea') && records.some(r => r.product === 'Shared Rice')));
  }
  await sc.close();

  console.log('Launcher page (index.html)');
  const lc = await browser.newContext(); const l = await lc.newPage(); const lerr = []; l.on('pageerror', e => lerr.push(e.message));
  await l.goto(url('index.html') + '#looks'); await l.waitForTimeout(200);
  check('#looks shows the launcher (all looks)', l.url().endsWith('index.html#looks') && await l.locator('a.look').count() > 0);
  const hrefs = await l.evaluate(() => [...document.querySelectorAll('a.look')].map(a => a.getAttribute('href')));
  check('launcher links every look and the baseline', CFG.looks.every(L => hrefs.includes(`${L.folder}/shopping_price_checker.html`)) && CFG.primaries.every(P => hrefs.includes(`${P.baseline.folder}/shopping_price_checker.html`)), hrefs.join(' '));
  check('every launcher link points to a file that exists', hrefs.every(h => fs.existsSync(path.join(ROOT, h))), hrefs.filter(h => !fs.existsSync(path.join(ROOT, h))).join(' '));
  check('launcher links the starter page from PR #1', hrefs.includes('starter_v1.0.0.html') && fs.existsSync(path.join(ROOT, 'starter_v1.0.0.html')));
  check('launcher shows the copyright', (await l.textContent('footer')).includes('Copyright © 2026 Naresh Seegobin'));
  check('launcher has no page errors', lerr.length === 0, lerr.join(' | '));
  await lc.close();

  console.log('Main page shopping_price_checker.html and launcher index.html (brief 1.9)');
  const rc = await browser.newContext(); await block(rc); const r = await rc.newPage(); const rerr = []; r.on('pageerror', e => rerr.push(e.message));
  await r.goto(url('index.html')); await r.waitForTimeout(400);
  check('index.html shows the launcher (no redirect)', r.url().endsWith('/index.html') && await r.locator('a.look').count() > 0, r.url());
  check('the launcher "Open the app" goes to the main page', (await r.getAttribute('#openDefault', 'href')) === 'shopping_price_checker.html');
  await r.goto(url(CFG.main_page.file)); await r.waitForTimeout(700);
  check('the main page stays at the root address', r.url().endsWith('/' + CFG.main_page.file) && !r.url().includes(CFG.default_look + '/'), r.url());
  const mp = await r.evaluate(() => ({ v: TILES.version, main: TILES.main, mp: TILES.mainPage, n: TILES.allLooks.length, base: document.baseURI, title: document.title }));
  check('the main page is the Main app (default look)', mp.main === true && mp.mp === true && CFG.looks.find(o => o.folder === CFG.default_look).version === mp.v, JSON.stringify(mp));
  check('the main page resolves links in the default look folder', mp.base.endsWith(`/${CFG.default_look}/`), mp.base);
  check('the main page App Look and Version lists every look', mp.n === CFG.looks.length, String(mp.n));
  check('"All looks" on the main page goes to index.html', await r.evaluate(() => { const a = document.querySelector('a[href^="../index.html"]'); return !!a && new URL(a.href).pathname.endsWith('/index.html') && !new URL(a.href).pathname.includes('/v1.0.'); }));
  check('every look link on the main page resolves to an existing folder', await r.evaluate(() => [...document.querySelectorAll('a[href^="../v1.0."]')].map(a => new URL(a.href).pathname)).then(ps => ps.length > 0 && ps.every(pn => fs.existsSync(path.join(ROOT, pn.replace(/^.*?\/(v1\.0\.[^/]+\/shopping_price_checker\.html)$/, '$1'))))));
  await r.evaluate(() => localStorage.setItem('spt_tiles_default', 'v1.0.6.3.1'));
  await r.goto(url(CFG.main_page.file)); await r.waitForTimeout(500);
  check('the main page opens the default chosen in App Look and Version', r.url().endsWith('v1.0.6.3.1/shopping_price_checker.html'), r.url());
  await r.goto(url('index.html')); await r.waitForTimeout(300);
  check('the launcher names the chosen default and stays', r.url().endsWith('/index.html') && (await r.textContent('#openDefault')).includes('Side menu 1.0.6.3.1'));
  await r.evaluate(() => localStorage.setItem('spt_tiles_default', '../evil'));
  await r.goto(url(CFG.main_page.file)); await r.waitForTimeout(500);
  check('an unknown saved value keeps the Main app on the main page', r.url().endsWith('/' + CFG.main_page.file), r.url());
  check('the main page has no page errors', rerr.length === 0, rerr.join(' | '));
  const mtxt = fs.readFileSync(path.join(ROOT, CFG.main_page.file), 'utf8');
  check('the main page has the copyright at its start and end', mtxt.slice(0, 700).includes('Copyright ©') && mtxt.slice(-500).includes('Copyright ©'));
  check('no look number above 8 (brief 1.8)', CFG.looks.every(L => +L.version.split('.')[3] <= 8));
  await rc.close();

  console.log('Copyright notices (6.2)');
  const files = [...new Set(CFG.looks.map(L => L.skin))].flatMap(sk => [`${sk}/tiles.css`, `${sk}/tiles.js`]).concat(['tools/build-looks.js', 'index.html']).concat([ ...CFG.looks.flatMap(L => [`${L.folder}/shopping_price_checker.html`, `${L.folder}/sw.js`])]).concat(CFG.primaries.flatMap(P => [`${P.baseline.folder}/shopping_price_checker.html`, `${P.baseline.folder}/sw.js`]));
  const bad = files.filter(f => { const s = fs.readFileSync(path.join(ROOT, f), 'utf8'); return !(s.slice(0, 700).includes('Copyright ©') && s.slice(-500).includes('Copyright ©')); });
  check('copyright at the start and end of every built and skin file', bad.length === 0, bad.join(', '));

  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
// ============================================================================
// FILE END: 2026-12-20T20:45:23Z
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// ============================================================================
