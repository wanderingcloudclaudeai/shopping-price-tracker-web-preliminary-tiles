<!-- FILE START: 2026-12-19T15:21:26Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Changelog
All times are UTC (ISO 8601). Brief = "Shopping-Price-Tracker-Tiles-ProjectSpecifications-Brief-[AlwaysUpdated]". Version = primary app version + look + variation (brief 4.1).

## Merge with main — 2026-12-19T15:45:00Z
- Merged PR #1's starter site (other session): `css/`, `js/`, `archive/`, `.nojekyll` and `docs/GitHub-Pages-Publish-Procedure_2026-12-19T15-03-27Z.md` kept unchanged.
- Both added `index.html`: the tile launcher stays as the home page; the starter page is kept as `starter_v1.0.0.html` (same content, same `css/` and `js/` links) with a tile on the launcher (launcher 1.0.4.0.2).
- GitHub Pages uses the Actions workflow (tests first), which now also publishes the starter files. The procedure doc's Method B applies; Method A (deploy from a branch) is not used.

## 1.0.4.x — 2026-12-19T15:21:26Z (brief 1.0.4.1.x, primary app 1.0.4)
### Added
- **1.0.4.1.1 Small tiles** (`v1.0.4.1.1/`): Home screen of small square tiles; menu as a strip of coloured tiles.
- **1.0.4.2.1 Large tiles** (`v1.0.4.2.1/`): large Home tiles with description and live figure; medium menu tiles; larger text and controls.
- **1.0.4.3.1 Side menu** (`v1.0.4.3.1/`): coloured side bar on wide screens, slide-out drawer on phones.
- **1.4** Light / Dark / System theme (header button and Settings → Appearance), 12 screen colours (WCAG AA tested).
- **Revision backup**: `v1.0.4/` = the source app v1.0.4 without tiles, own storage, published at /v1.0.4/. Release copies in `releases/`.
- `index.html` launcher with one tile per look and the baseline.
- `tools/build-looks.js` + `tools/looks.json` + `skin/`: rebuilds every look from the untouched source in `upstream/`.
- `CHECKSUMS.sha256` (`npm run checksums`, `npm run checksums:check`), checked in GitHub Actions and published.
- Tests: the source suite (120 checks) on each look, and `tests/tiles.test.js` (66 checks); 426 checks in all.
- Docs: versions log (md + csv), prompt summary (brief 1.6), proposals.
### Not changed
- Application behaviour, data format (schema 3) and export files are those of source v1.0.4. `APP_VERSION` inside the app stays 1.0.4 so files move freely between the source app and the looks.

<!-- FILE END: 2026-12-19T15:21:26Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
