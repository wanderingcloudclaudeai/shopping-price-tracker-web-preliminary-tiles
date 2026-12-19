<!-- FILE START: 2026-12-19T16:54:39Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Prompt summary — rerun when the primary app is updated (brief 1.6)

Version 1.0.4.0.2 · 2026-12-19T16:54:39Z · prepared for WanderingCloudAI (replaces 1.0.4.0.1: skins are now versioned)

Use this when a new version of the source app (shopping-price-tracker-web-preliminary) is released. The tile looks are a **skin**: CSS and a script added on top of the source file, built by `tools/build-looks.js`. Skins are versioned in `skin/v<skin version>/`, and each look names its skin in `tools/looks.json`, so released looks never change. The app's own code is never edited, so every feature stays as it is in the source (brief 2.1, 3.1).

## Prompt to paste (replace X.Y.Z with the new primary version)
```text
Process the instructions in "Shopping-Price-Tracker-Tiles-ProjectSpecifications-Brief-[AlwaysUpdated]".
The primary app is now version X.Y.Z.
1. Pull https://github.com/wanderingcloudclaudeai/shopping-price-tracker-web-preliminary
   and copy releases/shopping_price_checker_vX.Y.Z_<stamp>.html to upstream/ in
   shopping-price-tracker-web-preliminary-tiles, unchanged.
2. In tools/looks.json: set primary.version, source_file, source_released and
   source_sha256 (sha256sum of the file); add looks X.Y.Z.1.1 (small tiles),
   X.Y.Z.2.1 (large tiles), X.Y.Z.3.1 (side menu) and, if wanted, X.Y.Z.1.2 (small
   tiles, high contrast: "contrast": "high") with new folders vX.Y.Z.L.V, a new
   released stamp and "skin": the newest skin folder; set baseline.folder to vX.Y.Z (own storage name).
   Keep the earlier look folders: they are the revision backups.
3. Run npm run build. If a replacement "matched 0 times", the source moved
   something the skin relies on: update the find text in tools/build-looks.js.
4. Run npm test (source suite on every look + tests/tiles.test.js). If the source
   suite changed, copy the new tests/e2e.test.js and redo the tiles edits listed in
   its version history.
5. Run npm run checksums, update README, CHANGELOG, docs/Tiles-Versions-Log.md and
   docs/tiles-versions-log.csv, commit and push.
6. Put all output files in Google Drive under
   2026-12-December-Shopping-Price-tracker-webApp-Tiles/Output/<ISO date-time>/
   and add rows to the cumulative versions spreadsheet and document.
```

## Prompt for a new variation of a look (brief 1.5)
```text
Make tiles version X.Y.Z.L.V+1: a variation of look L (<short name>) with <the change>.
Add it to tools/looks.json with its own folder. Copy the newest skin/v<version>/
to a new skin version, make the change there (html[data-look=...] or
html[data-contrast=high] rules in tiles.css; tiles.js if needed), point only the
new look at it, then build, check the released folders are byte-for-byte
unchanged, test, update checksums and the versions log, and push.
Example (done): 1.0.4.1.2 = Small tiles with a high contrast theme, skin v1.0.4.0.2.
```

## Prompt for a new primary look (brief 2.4)
```text
Make tiles version X.Y.Z.<next look number>.1, a new look called "<name>": <description>.
Add a data-look value in tools/looks.json and its CSS block in a new skin version, then
build, test, update checksums and the versions log, and push.
```

## Commands
```bash
npm install
```
```bash
npm run build
```
```bash
npm test
```
```bash
npm run checksums
```
```bash
npm run checksums:check
```

<!-- FILE END: 2026-12-19T16:54:39Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
