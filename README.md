<!-- FILE START: 2026-12-19T15:21:26Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Shopping Price Tracker — Tiles (web, preliminary)

Tile looks for the [Shopping Price Tracker](https://github.com/wanderingcloudclaudeai/shopping-price-tracker-web-preliminary) app, built on its versions 1.0.6 (newest) and 1.0.4. Every look has the same features as the source version it is built on. The looks only change how it looks and how you move around.

Main page for users (brief 1.9): `https://wanderingcloudclaudeai.github.io/shopping-price-tracker-web-preliminary-tiles/shopping_price_checker.html`. It is the **Main app 1.0.6.7.1** (brief 1.7), and opens the look chosen as default in the app's **App Look and Version** section (Settings) instead, if one is chosen. Its App Look and Version list is rebuilt with every release, so it always names every look.

Revisions (brief 1.9): `https://wanderingcloudclaudeai.github.io/shopping-price-tracker-web-preliminary-tiles/index.html` (also the site's address with no file name) lists every look and earlier version, each in its own folder with its own `shopping_price_checker.html`, so each one works on its own and can be saved for offline use. The "All looks" button in every look links there.

Looks (brief 1.8): looks 1 to 8 exist for both source versions, each with variation .1 (normal) and .2 (high contrast). No look 9 is made until asked; a new UI change goes on the source version being worked on (now 1.0.6). The build stops on a look number above `max_look` (8) in `tools/looks.json`.

| Version | Look | Folder / address | What it is |
|---|---|---|---|
| 1.0.6.7.1 | Main app (app 1.0.6, default) | `v1.0.6.7.1/shopping_price_checker.html` | Brief 1.7: one interface (Small tiles), the page the site opens by default; App Look and Version lists every look and earlier version, with a radio button to make one the default |
| 1.0.6.7.2 | Main app, high contrast (app 1.0.6) | `v1.0.6.7.2/shopping_price_checker.html` | Main app with high contrast on by default |
| 1.0.6.1.1 | Small tiles (app 1.0.6) | `v1.0.6.1.1/shopping_price_checker.html` | As 1.0.4.1.1, with the 1.0.6 features: OCR receipt scan, product search on History, synonyms |
| 1.0.6.1.2 | Small tiles, high contrast (app 1.0.6) | `v1.0.6.1.2/shopping_price_checker.html` | As 1.0.4.1.2, with the 1.0.6 features |
| 1.0.6.2.1 | Large tiles (app 1.0.6) | `v1.0.6.2.1/shopping_price_checker.html` | As 1.0.4.2.1, with the 1.0.6 features |
| 1.0.6.2.2 | Large tiles, high contrast (app 1.0.6) | `v1.0.6.2.2/shopping_price_checker.html` | As 1.0.4.2.2, with the 1.0.6 features |
| 1.0.6.3.1 | Side menu (app 1.0.6) | `v1.0.6.3.1/shopping_price_checker.html` | As 1.0.4.3.1, with the 1.0.6 features |
| 1.0.6.3.2 | Side menu, high contrast (app 1.0.6) | `v1.0.6.3.2/shopping_price_checker.html` | Side menu with high contrast on by default: a solid side bar edge, current screen clearly marked, hover by outline only |
| 1.0.6.4.1 | Bottom bar (app 1.0.6) | `v1.0.6.4.1/shopping_price_checker.html` | Menu bar at the bottom like a phone app; on phones five screens plus More for the other seven |
| 1.0.6.4.2 | Bottom bar, high contrast (app 1.0.6) | `v1.0.6.4.2/shopping_price_checker.html` | Bottom bar with high contrast on by default: a solid bar edge, current screen clearly marked, More inverted when open |
| 1.0.6.5.1 | Dashboard (app 1.0.6) | `v1.0.6.5.1/shopping_price_checker.html` | Home opens with charts: spent this month and the last 6 months, latest prices, cheapest store |
| 1.0.6.5.2 | Dashboard, high contrast (app 1.0.6) | `v1.0.6.5.2/shopping_price_checker.html` | Dashboard with high contrast on by default: bars in the text colour, bold chart labels |
| 1.0.6.6.1 | Shopping mode (app 1.0.6) | `v1.0.6.6.1/shopping_price_checker.html` | For use in the store: bottom bar with Add, Receipt, List, Compare; big in-store tiles; tick your list off on Home; Keep screen on |
| 1.0.6.6.2 | Shopping mode, high contrast (app 1.0.6) | `v1.0.6.6.2/shopping_price_checker.html` | Shopping mode with high contrast on by default |
| 1.0.6.8.1 | My tiles (app 1.0.6) | `v1.0.6.8.1/shopping_price_checker.html` | Large tiles; choose which screens show on Home and in what order (USE CASES 2.9), saved on the device |
| 1.0.6.8.2 | My tiles, high contrast (app 1.0.6) | `v1.0.6.8.2/shopping_price_checker.html` | My tiles with high contrast on by default |
| 1.0.6 | Baseline (revision backup) | `v1.0.6/shopping_price_checker.html` | The source app 1.0.6 without tiles, with its own data |
| 1.0.4.1.1 | Small tiles | `v1.0.4.1.1/shopping_price_checker.html` | Small square Home tiles; menu as a strip of coloured tiles |
| 1.0.4.1.2 | Small tiles, high contrast | `v1.0.4.1.2/shopping_price_checker.html` | Small tiles with high contrast on by default (black/white, thick borders, AAA colours); switch High / Normal / Device |
| 1.0.4.2.1 | Large tiles | `v1.0.4.2.1/shopping_price_checker.html` | Large Home tiles with a description and a live figure; bigger text and controls |
| 1.0.4.2.2 | Large tiles, high contrast | `v1.0.4.2.2/shopping_price_checker.html` | Large tiles with high contrast on by default (black/white, thick borders, AAA colours); switch High / Normal / Device |
| 1.0.4.3.1 | Side menu | `v1.0.4.3.1/shopping_price_checker.html` | Coloured side bar on wide screens, ☰ drawer on phones |
| 1.0.4.3.2 | Side menu, high contrast | `v1.0.4.3.2/shopping_price_checker.html` | Side menu with high contrast on by default (as 1.0.6.3.2, on app 1.0.4) |
| 1.0.4.4.1 | Bottom bar | `v1.0.4.4.1/shopping_price_checker.html` | Menu bar at the bottom like a phone app (as 1.0.6.4.1, on app 1.0.4) |
| 1.0.4.4.2 | Bottom bar, high contrast | `v1.0.4.4.2/shopping_price_checker.html` | Bottom bar with high contrast on by default (as 1.0.6.4.2, on app 1.0.4) |
| 1.0.4.5.1 | Dashboard | `v1.0.4.5.1/shopping_price_checker.html` | Home opens with charts (as 1.0.6.5.1, on app 1.0.4) |
| 1.0.4.5.2 | Dashboard, high contrast | `v1.0.4.5.2/shopping_price_checker.html` | Dashboard with high contrast on by default (as 1.0.6.5.2, on app 1.0.4) |
| 1.0.4.6.1 | Shopping mode | `v1.0.4.6.1/shopping_price_checker.html` | For use in the store (as 1.0.6.6.1, on app 1.0.4) |
| 1.0.4.6.2 | Shopping mode, high contrast | `v1.0.4.6.2/shopping_price_checker.html` | Shopping mode with high contrast on by default (as 1.0.6.6.2, on app 1.0.4) |
| 1.0.4.7.1 | Main app | `v1.0.4.7.1/shopping_price_checker.html` | The Main app (as 1.0.6.7.1, on app 1.0.4): App Look and Version with the default radio buttons |
| 1.0.4.7.2 | Main app, high contrast | `v1.0.4.7.2/shopping_price_checker.html` | Main app with high contrast on by default (as 1.0.6.7.2, on app 1.0.4) |
| 1.0.4.8.1 | My tiles | `v1.0.4.8.1/shopping_price_checker.html` | My tiles on app 1.0.4: choose which screens show on Home and in what order, saved on the device |
| 1.0.4.8.2 | My tiles, high contrast | `v1.0.4.8.2/shopping_price_checker.html` | My tiles with high contrast on by default |
| 1.0.4 | Baseline (revision backup) | `v1.0.4/shopping_price_checker.html` | The source app v1.0.4 without tiles, with its own data |
| 1.0.0 | Starter page (PR #1) | `starter_v1.0.0.html` (+ `css/`, `js/`) | The first simple tile page: add an item and a target price. Backup in `archive/` |

**Version numbers** (brief 4.1): primary app version · look · variation. `1.0.4.1.2` would be a variation of Small tiles; `1.0.4.2.1` is a different look. Shared tooling uses look 0 (`1.0.4.0.1`).

**Themes** (brief 1.4): the header button switches System → Light → Dark, and Settings → Appearance does the same. The choice is saved on the device and applies to every look. The high contrast looks (x.x.x.1.2 and x.x.x.2.2) add a Contrast switch (High → Normal → Device); its choice is saved separately.

**Data**: all looks, 1.0.4 and 1.0.6, share one store on the device (IndexedDB `spt-tiles`; both versions use data schema 3), so you can switch looks and keep your records. That store is separate from the source app's site and from the v1.0.4 and v1.0.6 baselines. To move data between them, use Data → ZIP export and import.

**Revision backups**: a released look folder is never changed. A new variation gets its own folder, so every earlier look stays online at its own address. `releases/` holds single-file copies named `shopping_price_checker_tiles_v<version>_<UTC time>.html`.

## How the looks are built
Each source release is kept unchanged in `upstream/` and listed in `tools/looks.json` "primaries"; each look names the one it is built on. `tools/build-looks.js` copies it into each look folder and adds:
- `skin/v<skin version>/tiles.css`: themes, colours and the rules for each look (`html[data-look=…]`, `html[data-contrast=high]`)
- `skin/v<skin version>/tiles.js`: Home screen, menu tiles, theme and contrast switches, drawer, More button (bottom bar), Appearance card
- Each look names its skin folder in `tools/looks.json`. A new look gets a new skin version, so released looks never change.
- its own storage name, service worker cache (`sptt-<version>`) and manifest

The app's own code is not edited. Every replacement the build makes must match exactly once, or the build stops; this catches a source update that moved something. Looks are listed in `tools/looks.json`, which the build, tests, launcher checks and Pages workflow all read.

```bash
npm install
```
```bash
npm run build
```
```bash
npm test
```
`npm test` runs, on every look, the source app's suite for that look's version: `tests/e2e.test.js` for 1.0.4 (120 checks) and `tests/e2e-1.0.6.test.js` for 1.0.6 (176 checks). Then it runs `tests/tiles.test.js` (1418 checks).

To redo all this for a new primary version, follow `docs/Tiles-Prompt-Summary_v1.0.6.0.1_2026-12-20T005821Z.md` (brief 1.6).

## File checksums
`CHECKSUMS.sha256` holds the SHA-256 of every file in the repository. Rebuild it after changing files; GitHub Actions checks it before the tests:
```bash
npm run checksums
```
```bash
npm run checksums:check
```
It also works with `sha256sum -c CHECKSUMS.sha256`. The site has a copy at `…/CHECKSUMS.sha256`.

## GitHub Pages
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions** (not "Deploy from a branch"; see Method B in `docs/GitHub-Pages-Publish-Procedure_2026-12-19T15-03-27Z.md`). After that, every push to `main` that passes the checks is published (`.github/workflows/test-and-pages.yml`).

## Files
- `shopping_price_checker.html`: the main page (brief 1.9), built by `tools/build-looks.js` from the default look
- `index.html`: launcher, every revision (brief 1.9)
- `starter_v1.0.0.html`, `css/`, `js/`, `archive/`, `.nojekyll`: starter page from PR #1 and its backup
- `v1.0.6.1.1/` … `v1.0.6.8.2/` and `v1.0.4.1.1/` … `v1.0.4.8.2/`: the looks (built, committed, published)
- `v1.0.6/`, `v1.0.4/`: source baselines (revision backups)
- `upstream/`: the untouched source releases (1.0.4 and 1.0.6)
- `skin/v1.0.4.0.1/`, `skin/v1.0.4.0.2/`, `skin/v1.0.4.0.3/`, `skin/v1.0.4.0.4/`, `skin/v1.0.4.0.5/`, `skin/v1.0.4.0.6/`, `skin/v1.0.4.0.7/`, `skin/v1.0.4.0.8/`, `skin/v1.0.6.0.1/`, `skin/v1.0.6.0.2/`, `skin/v1.0.6.0.3/`, `skin/v1.0.6.0.4/`, `skin/v1.0.6.0.5/`, `skin/v1.0.6.0.6/`, `skin/v1.0.6.0.7/`, `skin/v1.0.6.0.8/`, `tools/build-looks.js`, `tools/looks.json`: the build
- `tools/checksums.js`, `CHECKSUMS.sha256`: file checksums
- `releases/`: single-file copies of each look
- `tests/`: browser tests
- `docs/`: versions log (md and csv), prompt summary, proposals
- `CHANGELOG.md`, `LICENSE`

Known limits are those of the source app (see its README): cloud backup needs your client IDs, live rates and maps need a connection, folder saving needs Chrome or Edge.

## Copyright
Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)

<!-- FILE END: 2026-12-20T20:45:23Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
