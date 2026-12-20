<!-- FILE START: 2026-12-20T00:58:21Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Tiles brief: rebuild on the source app 1.0.6, what was done and proposals (v1.0.6.0.1)

Prepared for WanderingCloudAI · 2026-12-20T00:58:21Z. Earlier proposals are in `Brief-Proposals_v1.0.4.0.1_2026-12-19T152126Z.md`. Numbering continues from there.

## What each brief item got
| Brief | Done |
|---|---|
| 1.2 | Source pulled again from shopping-price-tracker-web-preliminary: v1.0.6 (released 2026-12-19T21:57:31Z, SHA-256 3522a482…). It is kept unchanged in `upstream/`, next to 1.0.4. |
| 1.5 | Rebuilding on 1.0.6 gives five new versions, 1.0.6.1.1 to 1.0.6.3.1, one for each 1.0.4 look and variation. Each has its own folder. The 1.0.4 looks stay as revision backups. |
| 1.6 | `docs/Tiles-Prompt-Summary_v1.0.6.0.1_2026-12-20T005821Z.md`, now for "add a source version" rather than "replace it". |
| 2.1, 3.1 | The app code is untouched. The source's own 1.0.6 suite passes on every 1.0.6 look: 176 checks each, its 187 less the 20 checks for baselines that live on the source site, plus 9 tiles checks. |
| 4.1 | No conflict: the new looks are 1.0.6.L.V, and shared tooling uses look 0 (1.0.6.0.1). The brief's own version (1.0.4.1.x) is unchanged; consider updating it to 1.0.6.1.x. |
| 5.1 | Five rows added to the versions log (md, csv, Drive sheet and doc). |
| 5.2 | Drive: Output/2026-12-20T005821Z/. |
| 6.2, 6.3 | Copyright at the start and end of every new file and at the bottom of every page (tested). |
| Prompt: revision backup | `v1.0.6/` holds the source app 1.0.6 without tiles, with its own storage, published at /v1.0.6/. Each new look folder and its copy in `releases/` are frozen too. |

## USE CASES (proposed)
- **USE CASES [2.10]:** A "Scan receipt" quick tile at the top of Home in the large looks. It opens the camera straight away, which suits use at the checkout.
- **USE CASES [2.11]:** The launcher remembers the last look you opened and offers "Continue in <look>".

## PRODUCT FEATURES (proposed)
- **PRODUCT FEATURES [3.6]:** A Receipt tile figure such as "3 receipts this month · last scan 12 Dec", read from `meta.receipts`.
- **PRODUCT FEATURES [3.7]:** A History tile figure such as "Compare: 2 products picked", when a product search is in progress.
- **PRODUCT FEATURES [3.8]:** A note on the 1.0.4 looks: "A newer version (1.0.6) of this look is available", linking to the same look in 1.0.6.

## CODING REQUIREMENTS (proposed)
- **CODING REQUIREMENTS [4.7]:** Looks of different source versions may share storage only while the data schema version is the same. A schema change gets its own store and an import step.
- **CODING REQUIREMENTS [4.8]:** Each source version keeps its own test suite (`tests/e2e-<version>.test.js`), and `tests/run-all.js` runs each look's own suite.
- **CODING REQUIREMENTS [4.9]:** A rebuild on a new source must rebuild every older look byte-for-byte unchanged. The CI "build matches" step checks this.

## Notes
- **Shared data:** the API key for AI vision (Settings → Receipt scan) is stored in the shared tiles settings on this device. Older 1.0.4 looks keep it but do not use it. The source app never exports it.
- **Network:** on-device OCR downloads Tesseract.js from cdn.jsdelivr.net the first time, and AI vision calls api.anthropic.com. The tests mock both.

<!-- FILE END: 2026-12-20T00:58:21Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
