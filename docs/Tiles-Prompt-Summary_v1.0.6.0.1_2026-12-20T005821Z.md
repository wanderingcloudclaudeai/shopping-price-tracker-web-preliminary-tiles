<!-- FILE START: 2026-12-20T00:58:21Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Prompt summary: rerun when the primary app is updated (brief 1.6)

Version 1.0.6.0.1 · 2026-12-20T00:58:21Z · prepared for WanderingCloudAI. This replaces 1.0.4.0.2: `tools/looks.json` now holds more than one source version.

Use this when the source app (shopping-price-tracker-web-preliminary) releases a new version. The tile looks are a **skin**: CSS and a script added on top of the source file by `tools/build-looks.js`.
- The app's own code is never edited, so every feature stays as it is in the source (brief 2.1, 3.1).
- Each source version is one entry in `tools/looks.json` "primaries", with its own baseline folder.
- Each look names its primary and its skin, so a new source version adds looks and never changes released ones.

Done this way: the 1.0.6 looks (1.0.6.1.1, 1.0.6.1.2, 1.0.6.2.1, 1.0.6.2.2, 1.0.6.3.1), built with skin v1.0.6.0.1, with the v1.0.6 baseline.

## Prompt to paste (replace X.Y.Z with the new primary version)
```text
Process the instructions in "Shopping-Price-Tracker-Tiles-ProjectSpecifications-Brief-[AlwaysUpdated]".
Rebuild the tiles on the primary app version X.Y.Z.
1. Pull https://github.com/wanderingcloudclaudeai/shopping-price-tracker-web-preliminary
   and copy releases/shopping_price_checker_vX.Y.Z_<stamp>.html to upstream/ in
   shopping-price-tracker-web-preliminary-tiles, unchanged.
2. In tools/looks.json add an entry to "primaries": version, source_file,
   source_released, source_sha256 (sha256sum of the file), baseline_links (the
   older baseline folders the source links to, e.g. "v1.0.5") and baseline
   (folder vX.Y.Z, its own indexeddb / settings_key / cache names, released stamp).
   Check the data schema version in the source: if it is the same, the new looks
   can share "spt-tiles" with the older looks; if not, give them their own storage.
3. Add one look X.Y.Z.L.V for each look of the previous primary (same look,
   short_name, contrast), with "primary": "X.Y.Z", folder vX.Y.Z.L.V and a new
   released stamp. Copy the newest skin/v<version>/ to skin/vX.Y.Z.0.1, update the
   tile texts (ABOUT) for any new features and styles for any new elements, and
   point the new looks at it. Keep every earlier folder: they are the revision backups.
4. Run npm run build. If a replacement "matched 0 times", the source moved
   something the skin relies on: update the find text in tools/build-looks.js.
   Check that the older look folders, releases/ and older skins are byte-for-byte unchanged.
5. Copy the source's tests/e2e.test.js to tests/e2e-X.Y.Z.test.js and redo the
   tiles edits listed in tests/e2e-1.0.6.test.js's version history (look folder
   from the command line, tiles footer, Add opened before the 44 px check, the
   source's own baseline checks replaced by the vX.Y.Z baseline). Add it to SUITE
   in tests/run-all.js, then run npm test.
6. Add the new looks and baseline to index.html (launcher). Run npm run checksums,
   update README, CHANGELOG, docs/Tiles-Versions-Log.md and docs/tiles-versions-log.csv,
   commit, push and publish (main).
7. Put all output files in Google Drive under
   2026-12-December-Shopping-Price-tracker-webApp-Tiles/Output/<ISO date-time>/
   and add rows to the cumulative versions spreadsheet and document.
```

## Prompt for a new variation of a look (brief 1.5)
```text
Make tiles version X.Y.Z.L.V+1: a variation of look L (<short name>) with <the change>.
Add it to tools/looks.json with its own folder and "primary": "X.Y.Z". Copy the
newest skin of that primary to a new skin version, make the change there
(html[data-look=...] or html[data-contrast=high] rules in tiles.css; tiles.js if
needed), point only the new look at it, then build, check the released folders
are byte-for-byte unchanged, test, update checksums and the versions log, and push.
Examples (done): 1.0.4.1.2 and 1.0.4.2.2 = high contrast variations, skin v1.0.4.0.2.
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

<!-- FILE END: 2026-12-20T00:58:21Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
