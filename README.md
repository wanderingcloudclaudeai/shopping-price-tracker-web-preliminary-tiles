<!-- FILE START: 2026-12-19T15:21:26Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Shopping Price Tracker — Tiles (web, preliminary)

Tile looks for the [Shopping Price Tracker](https://github.com/wanderingcloudclaudeai/shopping-price-tracker-web-preliminary) app v1.0.4. Every look has the same features as the source app. The looks only change how it looks and how you move around.

Site (once GitHub Pages is on): `https://wanderingcloudclaudeai.github.io/shopping-price-tracker-web-preliminary-tiles/`. It opens a launcher with one tile per look.

| Version | Look | Folder / address | What it is |
|---|---|---|---|
| 1.0.4.1.1 | Small tiles | `v1.0.4.1.1/shopping_price_checker.html` | Small square Home tiles; menu as a strip of coloured tiles |
| 1.0.4.1.2 | Small tiles, high contrast | `v1.0.4.1.2/shopping_price_checker.html` | Small tiles with high contrast on by default (black/white, thick borders, AAA colours); switch High / Normal / Device |
| 1.0.4.2.1 | Large tiles | `v1.0.4.2.1/shopping_price_checker.html` | Large Home tiles with a description and a live figure; bigger text and controls |
| 1.0.4.2.2 | Large tiles, high contrast | `v1.0.4.2.2/shopping_price_checker.html` | Large tiles with high contrast on by default (black/white, thick borders, AAA colours); switch High / Normal / Device |
| 1.0.4.3.1 | Side menu | `v1.0.4.3.1/shopping_price_checker.html` | Coloured side bar on wide screens, ☰ drawer on phones |
| 1.0.4 | Baseline (revision backup) | `v1.0.4/shopping_price_checker.html` | The source app v1.0.4 without tiles, with its own data |
| 1.0.0 | Starter page (PR #1) | `starter_v1.0.0.html` (+ `css/`, `js/`) | The first simple tile page: add an item and a target price. Backup in `archive/` |

**Version numbers** (brief 4.1): primary app version · look · variation. `1.0.4.1.2` would be a variation of Small tiles; `1.0.4.2.1` is a different look. Shared tooling uses look 0 (`1.0.4.0.1`).

**Themes** (brief 1.4): the header button switches System → Light → Dark, and Settings → Appearance does the same. The choice is saved on the device and applies to every look. 1.0.4.1.2 and 1.0.4.2.2 add a Contrast switch (High → Normal → Device); its choice is saved separately.

**Data**: all looks share one store on the device (IndexedDB `spt-tiles`), so you can switch looks and keep your records. That store is separate from the source app's site and from the v1.0.4 baseline. To move data between them, use Data → ZIP export and import.

**Revision backups**: a released look folder is never changed. A new variation gets its own folder, so every earlier look stays online at its own address. `releases/` holds single-file copies named `shopping_price_checker_tiles_v<version>_<UTC time>.html`.

## How the looks are built
The source release is kept unchanged in `upstream/`. `tools/build-looks.js` copies it into each look folder and adds:
- `skin/v<skin version>/tiles.css`: themes, colours and the rules for each look (`html[data-look=…]`, `html[data-contrast=high]`)
- `skin/v<skin version>/tiles.js`: Home screen, menu tiles, theme and contrast switches, drawer, Appearance card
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
`npm test` runs the source app's test suite on every look (120 checks each) and then `tests/tiles.test.js` (139 checks).

To redo all this for a new primary version, follow `docs/Tiles-Prompt-Summary_v1.0.4.0.2_2026-12-19T165439Z.md` (brief 1.6).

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
- `index.html`: launcher
- `starter_v1.0.0.html`, `css/`, `js/`, `archive/`, `.nojekyll`: starter page from PR #1 and its backup
- `v1.0.4.1.1/`, `v1.0.4.1.2/`, `v1.0.4.2.1/`, `v1.0.4.2.2/`, `v1.0.4.3.1/`: the looks (built, committed, published)
- `v1.0.4/`: source baseline (revision backup)
- `upstream/`: the untouched source release
- `skin/v1.0.4.0.1/`, `skin/v1.0.4.0.2/`, `tools/build-looks.js`, `tools/looks.json`: the build
- `tools/checksums.js`, `CHECKSUMS.sha256`: file checksums
- `releases/`: single-file copies of each look
- `tests/`: browser tests
- `docs/`: versions log (md and csv), prompt summary, proposals
- `CHANGELOG.md`, `LICENSE`

Known limits are those of the source app (see its README): cloud backup needs your client IDs, live rates and maps need a connection, folder saving needs Chrome or Edge.

## Copyright
Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)

<!-- FILE END: 2026-12-19T15:21:26Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
