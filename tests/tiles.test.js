// ============================================================================
// FILE START: 2026-12-19T15:21:26Z
// tests/tiles.test.js — browser tests for the tile skin (every look)
// Version 1.0.4.0.2
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// Run:  node tests/tiles.test.js        (npm test runs it after the app suite)
// VERSION HISTORY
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
  const css = fs.readFileSync(path.join(ROOT, 'skin', 'tiles.css'), 'utf8');
  const cols = [...css.matchAll(/\{ --c:(#[0-9a-f]{6}); \}/gi)].map(m => m[1]);
  check('12 or more screen colours defined', cols.length >= 12, String(cols.length));
  const low = cols.filter(c => contrastWhite(c) < 4.5);
  check('white text on every tile colour is at least 4.5:1', low.length === 0, low.map(c => c + ' ' + contrastWhite(c).toFixed(2)).join(', '));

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
    check('System theme with a light device is light', !(await p.evaluate(() => document.documentElement.dataset.theme)) && await bg() === '#eef2f8');
    await p.click('#themeBtn');
    check('theme button → Light', await p.evaluate(() => document.documentElement.dataset.theme) === 'light');
    await p.click('#themeBtn');
    check('theme button → Dark (dark colours on a light device)', await p.evaluate(() => document.documentElement.dataset.theme) === 'dark' && await bg() === '#0d1220');
    await p.reload(); await p.waitForTimeout(400);
    check('Dark theme is remembered after reload', await p.evaluate(() => document.documentElement.dataset.theme) === 'dark' && await bg() === '#0d1220');
    await p.click('nav [data-screen=settings]'); await p.waitForTimeout(150);
    check('Settings has an Appearance card with the theme pressed', await p.evaluate(() => document.querySelector('#tilesThemeSeg [data-theme=dark]').getAttribute('aria-pressed') === 'true'));
    await p.click('#tilesThemeSeg [data-theme=system]');
    check('Appearance → System removes the forced theme', await p.evaluate(() => !document.documentElement.dataset.theme && localStorage.getItem('spt_tiles_theme') === 'system'));
    const links = await p.evaluate(() => [...document.querySelectorAll('#tilesAppearance a')].map(a => a.getAttribute('href')));
    check('Appearance links to the other looks and the baseline, and the files exist',
      links.length === CFG.looks.length &&
      links.every(h => fs.existsSync(path.join(ROOT, L.folder, h))), links.join(' '));
    const dark = await browser.newContext({ viewport: { width: 1100, height: 850 }, colorScheme: 'dark' }); await block(dark);
    const pd = await dark.newPage(); await pd.goto(url(`${L.folder}/shopping_price_checker.html`)); await pd.waitForTimeout(300);
    check('System theme with a dark device is dark', await pd.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()) === '#0d1220');
    await dark.close();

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
  await sc.close();

  console.log('Launcher page (index.html)');
  const lc = await browser.newContext(); const l = await lc.newPage(); const lerr = []; l.on('pageerror', e => lerr.push(e.message));
  await l.goto(url('index.html')); await l.waitForTimeout(200);
  const hrefs = await l.evaluate(() => [...document.querySelectorAll('a.look')].map(a => a.getAttribute('href')));
  check('launcher links every look and the baseline', CFG.looks.every(L => hrefs.includes(`${L.folder}/shopping_price_checker.html`)) && hrefs.includes('v1.0.4/shopping_price_checker.html'), hrefs.join(' '));
  check('launcher links the starter page from PR #1', hrefs.includes('starter_v1.0.0.html') && fs.existsSync(path.join(ROOT, 'starter_v1.0.0.html')));
  check('launcher shows the copyright', (await l.textContent('footer')).includes('Copyright © 2026 Naresh Seegobin'));
  check('launcher has no page errors', lerr.length === 0, lerr.join(' | '));
  await lc.close();

  console.log('Copyright notices (6.2)');
  const files = ['skin/tiles.css', 'skin/tiles.js', 'tools/build-looks.js', 'index.html', ...CFG.looks.flatMap(L => [`${L.folder}/shopping_price_checker.html`, `${L.folder}/sw.js`])];
  const bad = files.filter(f => { const s = fs.readFileSync(path.join(ROOT, f), 'utf8'); return !(s.slice(0, 700).includes('Copyright ©') && s.slice(-500).includes('Copyright ©')); });
  check('copyright at the start and end of every built and skin file', bad.length === 0, bad.join(', '));

  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
// ============================================================================
// FILE END: 2026-12-19T15:21:26Z
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// ============================================================================
