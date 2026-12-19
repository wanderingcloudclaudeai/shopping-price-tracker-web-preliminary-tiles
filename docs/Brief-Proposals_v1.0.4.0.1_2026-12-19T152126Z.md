<!-- FILE START: 2026-12-19T15:21:26Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Tiles brief — what was built and proposals (v1.0.4.0.1)

Brief: "Shopping-Price-Tracker-Tiles-ProjectSpecifications-Brief-[AlwaysUpdated]", version 1.0.4.1.x · prepared 2026-12-19T15:21:26Z for WanderingCloudAI.

## What each brief item got
| Brief | Done |
|---|---|
| 1.1, 1.3 | Three tile looks over the existing app: 1.0.4.1.1 Small tiles, 1.0.4.2.1 Large tiles, 1.0.4.3.1 Side menu. Each starts on a Home screen of tiles. |
| 1.2 | Source pulled from shopping-price-tracker-web-preliminary (v1.0.4, release file kept unchanged in `upstream/`, SHA-256 checked by the build); pushed to shopping-price-tracker-web-preliminary-tiles. |
| 1.4 | Theme button (System → Light → Dark) in the header and an Appearance card in Settings, saved on the device. 12 screen colours; white text on each is at least 4.5:1 (tested). |
| 1.5 | Version = primary.look.variation. Each version has its own folder, which is never changed after release (revision backup). |
| 1.6 | `docs/Tiles-Prompt-Summary_v1.0.4.0.1_2026-12-19T152126Z.md`. |
| 2.1, 3.1 | The app code is untouched. The source's own test suite (120 checks) passes on all three looks. |
| 2.2, 2.3, 2.4 | Small tiles, large tiles, and a side menu (suggested look). |
| 4.1 | No conflict: brief 1.0.4.1.x matches the source's 1.0.4. Tooling files use 1.0.4.0.1 (look 0 = shared parts). |
| 5.1 | `docs/Tiles-Versions-Log.md` and `docs/tiles-versions-log.csv` in the repository, plus a spreadsheet and a document in Drive. |
| 5.2 | Drive: Output/2026-12-19T152126Z/. |
| 6.1–6.3 | Copyright in comments at the start and end of every file (tested) and at the bottom of every page. |
| Prompt: revision backup | `v1.0.4/` holds the source app v1.0.4 without tiles, with its own storage, published at /v1.0.4/. Each look folder is also kept as its revision. |
| Prompt: checksums | `CHECKSUMS.sha256` for every file; `npm run checksums:check`; checked in GitHub Actions; published on the site. |

## 6.1 Copyright label — recommendation
The brief's label is "Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created)". The recommended label, already used by the source app and kept here so both repositories match:

> Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)

Why: it uses the © symbol, states "All rights reserved" (matching the LICENSE), and names the AI tool and its maker correctly. When ownership moves to a company (6.4), change the name in `tools/build-looks.js` (COPY), `skin/`, `index.html`, `LICENSE` and rebuild.

## USE CASES (proposed)
- **USE CASES [2.5]:** Look 4 "Dashboard" (x.x.x.4.1): Home tiles show small charts (this month's spending, last 5 prices, cheapest store) instead of figures.
- **USE CASES [2.6]:** Look 5 "Bottom bar" (x.x.x.5.1): phone-style bar of the 5 most-used screens at the bottom, with "More" for the rest.
- **USE CASES [2.7]:** Look variation x.x.x.L.2 "High contrast": thicker borders, larger text and a high-contrast theme for low vision.
- **USE CASES [2.8]:** Shopping mode: a large-tile screen to use in the store, with only Scan, Add, List and Compare.
- **USE CASES [2.9]:** Pick which tiles show on Home, and in what order (drag to sort), saved per device.

## PRODUCT FEATURES (proposed)
- **PRODUCT FEATURES [3.2]:** Colour accent picker in Appearance (blue, teal, purple, orange), on top of Light/Dark/System.
- **PRODUCT FEATURES [3.3]:** Alerts tile on Home showing the number of price rises and good prices this week.
- **PRODUCT FEATURES [3.4]:** Keyboard shortcuts on desktop (Alt+1 … Alt+9 for the screens, H for Home).
- **PRODUCT FEATURES [3.5]:** "Last used look" memory: the launcher opens the look you used last.

## CODING REQUIREMENTS (proposed)
- **CODING REQUIREMENTS [4.2]:** The app code must stay untouched; looks only add CSS/JS via `tools/build-looks.js`. Every replacement must match exactly once (the build stops otherwise).
- **CODING REQUIREMENTS [4.3]:** A released look folder is never edited. A changed look gets a new variation number and folder.
- **CODING REQUIREMENTS [4.4]:** The source app's test suite runs on every look; tiles-specific tests live in `tests/tiles.test.js`.
- **CODING REQUIREMENTS [4.5]:** Tile colours must give at least 4.5:1 contrast with their text (tested automatically).
- **CODING REQUIREMENTS [4.6]:** All looks share one data store ("spt-tiles"), separate from the source app's site data, so a tiles bug can't touch your main data.

## Notes and limits
- The source app and these looks are both on wanderingcloudclaudeai.github.io, so they share one browser origin. The looks use their own storage names and cache names (`sptt-…`) so the two never mix or delete each other's offline files. To move data, use Data → ZIP export in one and import in the other.
- GitHub Pages is not switched on for this repository yet: Settings → Pages → Source: GitHub Actions. Pages also publishes only from `main`; this work is on the branch `claude/vigilant-curie-c7ekxb` until you merge it.

<!-- FILE END: 2026-12-19T15:21:26Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
