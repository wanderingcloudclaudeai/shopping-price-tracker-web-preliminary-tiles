<!-- FILE START: 2026-12-19T15:21:26Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Changelog
All times are UTC (ISO 8601). Brief = "Shopping-Price-Tracker-Tiles-ProjectSpecifications-Brief-[AlwaysUpdated]". Version = primary app version + look + variation (brief 4.1).

## Site 1.0.6.0.15 — 2026-12-20T20:45:23Z (brief 1.8 and 1.9)
### Added
- **Main page `shopping_price_checker.html`** at the site root (brief 1.9): the page for users. It is the Main app 1.0.6.7.1, built by `tools/build-looks.js` with `<base href="v1.0.6.7.1/">`, so its links, offline cache and manifest are that look's own. If a default look is chosen in App Look and Version, it opens that look instead (only folders that exist are accepted).
- Its App Look and Version list is rebuilt with every release: it names all 32 looks and both earlier versions, so look 8 now shows there too.
- **Look limit** (brief 1.8): `tools/looks.json` `max_look: 8`; the build stops on a look number above 8 until a new look is asked for. New UI changes go on the source version being worked on (now 1.0.6; the source repository has no newer version).
### Changed
- **`index.html` 1.0.6.0.15** is now always the list of revisions (brief 1.9): it no longer opens the default look by itself. "Open the app" goes to the main page.
- Build 1.0.6.0.4, `tools/looks.json` 1.0.6.0.15 (`main_page`, `max_look`), workflow 1.0.6.0.2 (publishes the main page), tile tests 1.0.6.0.9 (main page and launcher checks).
### Not changed
- Every look folder, `releases/` and every skin: rebuilt byte-for-byte identical. No new look version.

## 1.0.4.8.1 and 1.0.4.8.2 — 2026-12-20T19:52:54Z (My tiles and My tiles, high contrast, app 1.0.4)
### Added
- **1.0.4.8.1 My tiles** (`v1.0.4.8.1/`): look 8 on the source app 1.0.4, the same rules as 1.0.6.8.1 (proposal USE CASES [2.9]). Large tiles layout; **Customise Home** editor with a Show tick box, ↑ and ↓, and drag and drop per screen; **Reset to standard** and **Done**; saved on this device (`spt_tiles_home`).
- **1.0.4.8.2 My tiles, high contrast** (`v1.0.4.8.2/`): the same with high contrast on by default.
- **Skin `v1.0.4.0.8`**, shared by both: skin v1.0.4.0.7 plus the My tiles code of skin v1.0.6.0.8, copied unchanged.
- `tools/looks.json` 1.0.6.0.14; launcher 1.0.6.0.14 (two tiles after Shopping mode in the 1.0.4 group).
- Release copies of both in `releases/`.
- The tile tests run their My tiles checks on these looks too.
### Not changed
- Every earlier look folder, `releases/` and the earlier skins: rebuilt byte-for-byte identical. Look 8 stays the last look for both apps (variations .1 and .2).

## 1.0.6.8.1 and 1.0.6.8.2 — 2026-12-20T18:55:31Z (My tiles and My tiles, high contrast, app 1.0.6)
### Added
- **1.0.6.8.1 My tiles** (`v1.0.6.8.1/`): a new look 8, Home the way you want it (proposal USE CASES [2.9]). Large tiles layout.
  - **Customise Home** opens an editor on Home: one row per screen with a Show tick box, ↑ and ↓ buttons, and drag and drop with a mouse.
  - Every change is saved on this device at once (`spt_tiles_home`) and focus stays on the control you used.
  - **Reset to standard** shows all 11 in the menu order; **Done** closes the editor.
  - Hidden screens stay in the menu. If every tile is hidden, Home says so.
- **1.0.6.8.2 My tiles, high contrast** (`v1.0.6.8.2/`): the same with high contrast on by default; editor rows with 3 px borders, hidden rows dashed, outlined tick boxes, a 4 px drop outline.
- **Skin `v1.0.6.0.8`**, shared by both: skin v1.0.6.0.7 plus the My tiles editor (`TILES.custom`).
- **Build 1.0.6.0.3**: looks marked `"custom": true` also get `TILES.custom` and `homeKey`. Other looks' build is unchanged.
- `tools/looks.json` 1.0.6.0.13: `storage.home_key`.
- Release copies of both in `releases/`.
- **Launcher 1.0.6.0.13**: two tiles after Shopping mode.
- **Tile tests 1.0.6.0.8**: My tiles checks (editor, hiding, ↑ ↓, drag and drop, saved after reload, all hidden, reset, Done, high contrast rows).
- Proposal USE CASES [2.9] done.
### Not changed
- Every earlier look folder, `releases/` and the earlier skins: rebuilt byte-for-byte identical. The Main apps' App Look and Version lists are frozen at their release, so they do not list look 8 yet.

## 1.0.4.7.1 and 1.0.4.7.2 — 2026-12-20T18:14:28Z (Main app and Main app, high contrast, app 1.0.4; brief 1.7)
### Added
- **1.0.4.7.1 Main app** (`v1.0.4.7.1/`): look 7 on app 1.0.4, the same as 1.0.6.7.1. Home has the 11 screen tiles and the App Look and Version button. The App Look and Version card lists all 28 looks of both apps and both baselines, each with a radio button to make it the default and an Open link.
- **1.0.4.7.2 Main app, high contrast** (`v1.0.4.7.2/`): the same with high contrast on by default.
- Either can be made the default; the site's main page then opens it. The standard default stays the Main app 1.0.6.7.1.
- **Skin `v1.0.4.0.7`**, shared by both: skin v1.0.4.0.6 plus the main app CSS and script of skin v1.0.6.0.7, copied unchanged. Texts stay those of app 1.0.4.
- Release copies of both in `releases/`.
- **Launcher 1.0.6.0.12**: two tiles, first in the app 1.0.4 group.
- Tests: the main app checks now also run on the two 1.0.4 looks (no new test code).
### Not changed
- Every earlier look folder, `releases/`, the earlier skins and the build script: rebuilt byte-for-byte identical. The 1.0.6.7.x list stays frozen at its release, so it does not list 1.0.4.7.x.

## 1.0.6.7.1 and 1.0.6.7.2 — 2026-12-20T17:27:28Z (Main app and Main app, high contrast, app 1.0.6; brief 1.7)
The brief (now headed 1.0.6.1.x) adds 1.7: clean up the main app page to one interface, Small tiles, as the default opening page, with a sub section "App Look and Version" where every look, earlier versions included, can be chosen, and a radio button to make one the new default. Look 7 is that main app.
### Added
- **1.0.6.7.1 Main app** (`v1.0.6.7.1/`): Small tiles, the page the site opens by default.
  - **Home** keeps the 11 screen tiles; the "Other looks" grid is gone. In its place one **App Look and Version** button names the current default and opens the section.
  - **App Look and Version** (a card in Settings, below Appearance): every look of both apps (1.0.6 and 1.0.4) and both source baselines (earlier versions), grouped by app. Each row has a radio button to make it the default, its name, version and contrast, and an Open link. The current look and the default are marked in words. "Use the standard default" goes back to the Main app. The choice is saved on the device (`spt_tiles_default`).
  - Appearance keeps the theme and contrast switches only.
- **1.0.6.7.2 Main app, high contrast** (`v1.0.6.7.2/`): the same with high contrast on by default; 24 px radio buttons with a 3 px outline, 3 px row borders (5 px for the default).
- **Site main page** (`index.html`, launcher 1.0.6.0.11): opens the default look (the saved choice, else the Main app). The list of all looks is shown at `index.html#looks`, when opened from a look's "All looks" link, or without script. New "Open the app" button names the default; two Main app tiles first in the 1.0.6 group.
- **Skin `v1.0.6.0.7`**: skin v1.0.6.0.6 plus the main app (`TILES.main`).
- **Build 1.0.6.0.2**: looks marked `"main": true` also get every look of both apps, the baselines and the default key. Other looks' build is unchanged.
- `tools/looks.json` 1.0.6.0.11: `storage.default_key` and `default_look`.
- Release copies of both in `releases/`.
- **Tile tests 1.0.6.0.7**: main app checks (Home, the section, radios, saving, reset, high contrast radios) and the main page checks (opens the Main app, opens the saved default, ignores an unknown value, `#looks` shows all looks).
- Brief 1.7 done. Proposal USE CASES [2.11] (the launcher remembers a look) is covered by the default look.
### Not changed
- Every earlier look folder, `releases/` and the earlier skins: rebuilt byte-for-byte identical. Their "All looks" link (`../index.html`) still shows all looks, because it comes from a look on the same site.

## 1.0.4.6.1 and 1.0.4.6.2 — 2026-12-20T15:37:02Z (Shopping mode and Shopping mode, high contrast, app 1.0.4)
### Added
- **1.0.4.6.1 Shopping mode** (`v1.0.4.6.1/`): look 6 on app 1.0.4, the same as 1.0.6.6.1. Bottom bar with Home, Add, Receipt, Compare and List; four big in-store tiles; Your list on Home with each item's cheapest store, ticked off and saved like the List screen; bigger text and controls; Keep screen on where the browser supports it. App 1.0.4 has the same list and price helpers as 1.0.6.
- **1.0.4.6.2 Shopping mode, high contrast** (`v1.0.4.6.2/`): the same look with high contrast on by default.
- **Skin `v1.0.4.0.6`**, shared by both (released together): skin v1.0.4.0.5 plus the Shopping mode CSS and script of skin v1.0.6.0.6, copied unchanged. Texts stay those of app 1.0.4.
- Release copies of both in `releases/`.
- **Launcher 1.0.6.0.10**: two tiles in the app 1.0.4 group.
- Tests: the Shopping mode and bottom bar checks now also run on the two 1.0.4 looks (no new test code).
### Not changed
- Every earlier look folder, `releases/` and the earlier skins: rebuilt byte-for-byte identical.

## 1.0.6.6.1 and 1.0.6.6.2 — 2026-12-20T14:41:43Z (Shopping mode and Shopping mode, high contrast, app 1.0.6)
### Added
- **1.0.6.6.1 Shopping mode** (`v1.0.6.6.1/`): a new look 6, for use in the store with one hand (proposal USE CASES [2.8]).
  - **Bottom bar** (as look 4) with Home, Add, Receipt, Compare and List; More opens the other 7 screens. On wide screens all 12 fit in the bar.
  - **Home** starts with four big in-store tiles: Receipt (scan), Add, List and Compare.
  - **Your list** on Home: what is left to buy, each item with its cheapest store and price (the List screen's own rule). Tick items off right there; the tick is saved like on the List screen.
  - The other screens follow as compact tiles.
  - **Bigger text** (17 px) and controls (52 px), 26–28 px tick boxes, 56 px list rows.
  - **Keep screen on** button (Screen Wake Lock), shown only where the browser supports it; let go when pressed again or when you leave the app.
- **1.0.6.6.2 Shopping mode, high contrast** (`v1.0.6.6.2/`): the same look with high contrast on by default; solid list card borders, ink text, outlined tick boxes, dashed hover.
- **Skin `v1.0.6.0.6`**, shared by both (released together): skin v1.0.6.0.5 plus the Shopping mode look. The bottom bar rules of look 4 are shared with it through `:is()`, with the same selector strength, so the Bottom bar looks keep their own skins unchanged.
- Release copies of both in `releases/`.
- **Launcher 1.0.6.0.9**: two tiles.
- **Tile tests 1.0.6.0.6**: the bottom bar checks now also run on Shopping mode, plus 16 new Shopping mode checks. The dashboard tooltip check now measures again if Home was just redrawn (it failed once on timing).
- Proposal USE CASES [2.8] (Shopping mode) done.
### Not changed
- Every earlier look folder, `releases/` and the earlier skins: rebuilt byte-for-byte identical.

## 1.0.4.5.1 and 1.0.4.5.2 — 2026-12-20T14:04:26Z (Dashboard and Dashboard, high contrast, app 1.0.4)
### Added
- **1.0.4.5.1 Dashboard** (`v1.0.4.5.1/`): look 5 on app 1.0.4, the same as 1.0.6.5.1. Home opens with three chart cards (Spent this month with a 6-month bar chart, Latest prices, Cheapest store), each with hover tooltips, a table view and an Open button. App 1.0.4 has the same price, currency and standard-unit helpers as 1.0.6, so the charts follow the same rules.
- **1.0.4.5.2 Dashboard, high contrast** (`v1.0.4.5.2/`): the same look with high contrast on by default (bars in the text colour, 3 px card borders, bold chart labels, dashed hover only).
- **Skin `v1.0.4.0.5`**, shared by both (released together): skin v1.0.4.0.4 plus the Dashboard CSS and script of skin v1.0.6.0.5, copied unchanged. Texts stay those of app 1.0.4.
- Release copies of both in `releases/`.
- **Launcher 1.0.6.0.8**: two tiles in the app 1.0.4 group.
- Tests: the 15 dashboard checks and the high contrast checks now also run on the two 1.0.4 looks (no new test code).
### Not changed
- Every earlier look folder, `releases/` and the earlier skins: rebuilt byte-for-byte identical.

## 1.0.6.5.1 and 1.0.6.5.2 — 2026-12-20T13:25:14Z (Dashboard and Dashboard, high contrast, app 1.0.6)
### Added
- **1.0.6.5.1 Dashboard** (`v1.0.6.5.1/`): a new look 5. Home opens with three chart cards above compact screen tiles:
  - **Spent this month:** a big figure, the change on last month in words with an arrow, and bars for the last 6 months. It uses the Spending screen's rule: the price (the sale price if any) × packs bought, in the home currency.
  - **Latest prices:** the 5 newest prices, with store and date.
  - **Cheapest store:** how many products each store has the lowest price per standard unit for, as bars.
  - each chart has hover tooltips, a table view and an Open button to its screen
  - amounts in another currency are converted when a rate is known, otherwise left out and counted in a note
- **1.0.6.5.2 Dashboard, high contrast** (`v1.0.6.5.2/`): the same look with high contrast on by default. Bars are drawn in the text colour, chart cards have 3 px borders, chart labels are bold, and hover is a dashed outline only.
- **Skin `v1.0.6.0.5`**, shared by both (released together): skin v1.0.6.0.4 plus the Dashboard look. The bar colour was checked with a palette validator: `#1d4ed8` in light mode, and `#5b8def` in dark mode, because the dark accent `#7aa7ff` was too light for bars.
- Release copies of both in `releases/`.
- **Launcher 1.0.6.0.7**: two tiles.
- **Tile tests 1.0.6.0.5**: 15 dashboard checks, with sample records held in memory only.
### Not changed
- Every earlier look folder, `releases/` and the earlier skins: rebuilt byte-for-byte identical.

## 1.0.4.4.1 and 1.0.4.4.2 — 2026-12-20T05:12:00Z (Bottom bar and Bottom bar, high contrast, app 1.0.4)
### Added
- **1.0.4.4.1** (`v1.0.4.4.1/`): the Bottom bar look on app 1.0.4, matching 1.0.6.4.1. A release copy is in `releases/`.
- **1.0.4.4.2** (`v1.0.4.4.2/`): the same look with high contrast on by default, matching 1.0.6.4.2. A release copy is in `releases/`.
- **Skin `v1.0.4.0.4`**, used by both. It is skin v1.0.4.0.3 plus, copied unchanged from skin v1.0.6.0.4:
  - the bottom bar rules
  - the high contrast bottom bar rules
  - the More button script, including "✕ Close" while open
  - 10 px labels under 340 px, so none is cut off
- **Launcher 1.0.6.0.6**: two tiles in the app 1.0.4 group.
### Not changed
- No test code changed: the bottom bar checks and the bottom bar high contrast checks already run on every bottom bar look.
- Every earlier look folder, `releases/` and the earlier skins: rebuilt byte-for-byte identical. The released 1.0.4 looks keep their frozen lists of links to other looks.

## 1.0.6.4.2 — 2026-12-20T04:42:24Z (Bottom bar, high contrast, app 1.0.6)
### Added
- **1.0.6.4.2** (`v1.0.6.4.2/`): the Bottom bar look (1.0.6.4.1) with the high contrast theme on by default. Light: black on white; dark: white on black. Thick borders, solid colours, no shadows, AAA tile colours, and a Contrast switch (High / Normal / Device). A release copy is in `releases/`.
- **Skin `v1.0.6.0.4`**, used only by 1.0.6.4.2. It adds high contrast rules for the bottom bar:
  - the bar has a 3 px top edge
  - the current screen is yellow and bold, with an 8 px colour stripe on top; its outline is drawn inside the button, so it never covers the next one
  - hover is a dashed outline only
  - More has a border like the other buttons; open, it is inverted (black with white text) and reads **✕ Close**, so it never looks like the current screen
  - More is marked like the current screen when the open screen is under it
  - on phones, the shade behind the More rows is 85 % instead of 45 %
  - labels are 10 px under 340 px wide, so none is cut off
- **Launcher 1.0.6.0.5**: a tile for 1.0.6.4.2.
- **Tile tests 1.0.6.0.4**: 12 bottom bar high contrast checks, including no cut-off labels at 320, 360 and 390 px.
### Why a new skin
- A draft built with skin v1.0.6.0.3 had these problems:
  - open More had the same yellow fill as the current screen
  - More had no border
  - the current screen's outline spilled over the next button
  - at 12 px, some labels were cut off on a phone
### Not changed
- Every earlier look folder, `releases/` and the earlier skins, including v1.0.6.0.3 used by 1.0.6.4.1: rebuilt byte-for-byte identical.

## 1.0.6.4.1 — 2026-12-20T04:13:14Z (Bottom bar, app 1.0.6)
### Added
- **1.0.6.4.1** (`v1.0.6.4.1/`): a new look 4, the menu as a bar fixed to the bottom of the screen like a phone app. Each screen is an icon over a short label; the current screen has a coloured line on top. A release copy is in `releases/`.
  - wide screens (900 px and up): all 12 screens in one row
  - phones: Home, Add, Receipt, Records and List, plus **More**, which opens the other 7 screens in rows above the bar. It closes on a screen choice, Escape or a tap outside, and is marked when the open screen is one of the 7
  - the page, footer and messages stay clear of the bar; safe-area padding for phones with a home indicator
- **Skin `v1.0.6.0.3`**: skin v1.0.6.0.2 plus the bottom bar rules and the More button. Only 1.0.6.4.1 uses it. It also holds basic high contrast rules for the bar, ready for a later 1.0.6.4.2.
- **Launcher 1.0.6.0.4**: a tile for 1.0.6.4.1.
- **Tile tests 1.0.6.0.3**: 16 bottom bar checks.
- **1.0.6 suite 1.0.6.0.2**: on a phone, the Android step opens More before the Data screen (as a person would). The checks are the same.
### Why More is outside the menu
- The app sends every click inside `#menu` to `show()`. More sits next to the menu, so the app code stays unchanged and the Home screen still shows 11 tiles.
### Not changed
- Every earlier look folder, `releases/` and the earlier skins: rebuilt byte-for-byte identical.

## 1.0.4.3.2 — 2026-12-20T02:36:24Z (Side menu, high contrast, app 1.0.4)
### Added
- **1.0.4.3.2** (`v1.0.4.3.2/`): the Side menu look on app 1.0.4 with high contrast on by default, matching 1.0.6.3.2. A release copy is in `releases/`.
- **Skin `v1.0.4.0.3`**: skin v1.0.4.0.2 plus the side menu high contrast rules from v1.0.6.0.2, unchanged. Only 1.0.4.3.2 uses it.
- **Launcher 1.0.6.0.3**: a tile in the app 1.0.4 group.
### Not changed
- No test code changed: the side menu high contrast checks already run on every high contrast side menu look.
- Every earlier look folder, `releases/` and the earlier skins: rebuilt byte-for-byte identical. The released 1.0.4 looks keep their frozen lists of links to other looks.

## 1.0.6.3.2 — 2026-12-20T02:01:02Z (Side menu, high contrast)
### Added
- **1.0.6.3.2** (`v1.0.6.3.2/`): the Side menu look (1.0.6.3.1) with the high contrast theme on by default. Light: black on white; dark: white on black. Thick borders, solid colours, no shadows, AAA tile colours, and a Contrast switch (High / Normal / Device). A release copy is in `releases/`.
- **Skin `v1.0.6.0.2`**, used only by 1.0.6.3.2. It adds high contrast rules for the side menu:
  - the side bar has a 3 px edge
  - hover is a dashed outline only, so it never looks like the current screen
  - the current screen keeps its yellow fill, outline and underline, and gets back its 8 px colour stripe
  - menu labels are bold
  - on phones, the drawer has an edge and the shade behind it is 85 % instead of 45 %
- **Launcher 1.0.6.0.2**: a tile for 1.0.6.3.2.
- **Tile tests 1.0.6.0.2**: 4 new side menu high contrast checks.
### Why a new skin
- A draft built with skin v1.0.6.0.1 showed three problems that only occur in the side menu look: hover had the same yellow fill as the current screen, the side bar had no edge against the page, and on phones the page showed through the drawer's shade.
### Not changed
- Every earlier look folder, `releases/` and the skins v1.0.4.0.1, v1.0.4.0.2 and v1.0.6.0.1: rebuilt byte-for-byte identical.

## 1.0.6.x — 2026-12-20T00:58:21Z (rebuilt on the source app 1.0.6)
### Added
- **Five 1.0.6 looks**, one for each 1.0.4 look, built on the source app 1.0.6 (2026-12-19T21:57:31Z):
  - `v1.0.6.1.1/` Small tiles
  - `v1.0.6.1.2/` Small tiles, high contrast
  - `v1.0.6.2.1/` Large tiles
  - `v1.0.6.2.2/` Large tiles, high contrast
  - `v1.0.6.3.1/` Side menu
- **New features from the source**: OCR receipt scan (on-device, or Claude AI vision with your own API key), product search on History, similar products / synonyms, undo and snapshot levels, camera + gallery buttons. Release copies are in `releases/`.
- **Revision backup**: `v1.0.6/` = the source app 1.0.6 without tiles, with its own storage (`spt-tiles-v106`), published at /v1.0.6/.
- **Skin `v1.0.6.0.1`**: the same as `v1.0.4.0.2`, plus:
  - tile and tooltip texts for the 1.0.6 features
  - a baseline link that names the look's own source version
  - high contrast styles for the OCR review's "hard to read" fields: solid background and a thick dashed outline
- **Launcher 1.0.6.0.1**: the 1.0.6 looks and baseline come first; the 1.0.4 looks are grouped below.
- **Tests**: `tests/e2e-1.0.6.test.js`, the source app's 1.0.6 suite adapted for the looks (176 checks per look).
### Changed (tooling only)
- `tools/looks.json` 1.0.6.0.1: "primaries" (one entry per source version, each with its own baseline) replaces "primary" and "baseline"; every look names its primary.
- `tools/build-looks.js` 1.0.6.0.1: builds looks from more than one source, and a look links only to the looks of its own source version.
- `tests/run-all.js` runs each look's own source suite.
- `tests/tiles.test.js` 1.0.6.0.1 adds checks for:
  - the 1.0.6 tile texts and baseline link
  - the high contrast OCR fields
  - shared data between 1.0.4 and 1.0.6 looks (both ways)
  - every launcher link
- Pages workflow 1.0.6.0.1 publishes every baseline.
### Not changed
- The 1.0.4 looks, the v1.0.4 baseline, `releases/` and skins v1.0.4.0.1 / v1.0.4.0.2: rebuilt byte-for-byte identical.
### Data
- 1.0.4 and 1.0.6 use the same data schema (3), so all ten looks share `spt-tiles`. A record saved in a 1.0.4 look shows in a 1.0.6 look and back (tested). The Claude API key (Settings → Receipt scan) is kept in the shared settings on this device only and is never exported.

## 1.0.4.2.2 — 2026-12-19T23:37:31Z (Large tiles, high contrast)
### Added
- **1.0.4.2.2** (`v1.0.4.2.2/`): Large tiles with the high contrast theme on by default (light: black on white; dark: white on black), thick borders, solid colours, no shadows, underlined links, 4 px focus ring, AAA tile colours, and the large look's 16 px text and 48 px controls. Contrast switch High / Normal / Device. Release copy in `releases/`.
- Launcher 1.0.4.0.4: tile for 1.0.4.2.2.
### Not changed
- Uses skin `v1.0.4.0.2` as it is; no build or test code changed. Earlier released folders, `releases/` and both skins checked byte-for-byte unchanged.
- Tests: 120 source checks on each of 5 looks, plus 139 tile checks; 739 in all.
### Note
- The source app is now at 1.0.6 (2026-12-19T21:57:31Z). These looks are still built on 1.0.4, as asked. A rebuild on 1.0.6 would be versions 1.0.6.L.V (see the prompt summary).

## 1.0.4.1.2 — 2026-12-19T16:54:39Z (Small tiles, high contrast)
### Added
- **1.0.4.1.2** (`v1.0.4.1.2/`): Small tiles with a high contrast theme, on by default. Light: black on white; dark (Dark theme or a dark device): white on black. 2–3 px borders, solid colours, no shadows or see-through layers, underlined links, 4 px focus ring, tile colours at WCAG AAA (7:1), Windows contrast themes respected.
- Contrast switch (High → Normal → Device) in the header and in Settings → Appearance, saved in `spt_tiles_contrast`. Device follows the "more contrast" setting.
- Proposal USE CASES [2.7] (high contrast variation) done.
### Changed (tooling only)
- Skin versioned: `skin/v1.0.4.0.1/` (moved, unchanged, used by the three released looks) and `skin/v1.0.4.0.2/` (new). `tools/build-looks.js` 1.0.4.0.2 reads each look's skin folder from `tools/looks.json`, and a look only links to looks released by its own date. Released folders and `releases/` were checked byte-for-byte unchanged.
- Launcher 1.0.4.0.3: tile for 1.0.4.1.2. Tile tests 1.0.4.0.3: 106 checks (39 new, 16 of them for high contrast); 586 checks in all.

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
