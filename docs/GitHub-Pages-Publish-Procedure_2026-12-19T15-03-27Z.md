<!-- Created: 2026-12-19T15:03:27Z -->
<!-- Document version: 1.0.0 -->

# Procedure: Publish `shopping-price-tracker-web-preliminary-tiles` to GitHub Pages

| Item | Value |
|---|---|
| **Source repository** | https://github.com/wanderingcloudclaudeai/shopping-price-tracker-web-preliminary-tiles |
| **Target URL** | https://wanderingcloudclaudeai.github.io/shopping-price-tracker-web-preliminary-tiles/ |
| **Document version** | 1.0.0 |
| **Created** | 2026-12-19T15:03:27Z |

### Version history

| Version | Date (ISO 8601) | Change |
|---|---|---|
| 1.0.0 | 2026-12-19T15:03:27Z | First release of the procedure |

---

## 0. Where the repository stands today

Checked on 2026-12-19:

| Check | Result | What it means |
|---|---|---|
| Visibility | **Public** | GitHub Pages works on the Free plan (private repos need Pro/Team). ✅ |
| Default branch | `main` | Pages will publish from `main`. |
| Contents | `README.md` only | **There is no `index.html` yet.** Without one, Pages renders the README as the page. |
| Pages enabled | **No** (`has_pages: false`) | You must turn it on in Settings (Step 3). |

**How the URL is formed:** `https://<owner>.github.io/<repo-name>/`
→ owner `wanderingcloudclaudeai` + repo `shopping-price-tracker-web-preliminary-tiles` gives exactly the target URL. If you rename the repo, the URL changes with it.

---

## 1. Pick a publishing method

| Method | Use it when | Effort |
|---|---|---|
| **A. Deploy from a branch** (recommended for this repo) | The site is plain HTML/CSS/JS files that need no build step | Lowest |
| **B. GitHub Actions** | The site uses a build tool (Vite, React, Vue, npm scripts) that outputs a `dist/` or `build/` folder | Medium |

Steps 2–5 cover Method A. Section 6 covers Method B.

---

## 2. Add the site files to the repository

GitHub Pages serves `index.html` from the publishing folder as the home page. Add one.

### Option 2a: on github.com (no tools needed)

1. Open https://github.com/wanderingcloudclaudeai/shopping-price-tracker-web-preliminary-tiles
2. Click **Add file → Create new file**.
3. Name it `index.html`.
4. Paste your page (a starter template is in the Appendix).
5. Click **Commit changes…**, choose **Commit directly to the `main` branch**, and click **Commit changes**.
6. Upload any CSS, JS and images with **Add file → Upload files**.

### Option 2b: from your computer with git

```bash
git clone https://github.com/wanderingcloudclaudeai/shopping-price-tracker-web-preliminary-tiles.git
```

```bash
cd shopping-price-tracker-web-preliminary-tiles
```

Create or copy `index.html` (plus `css/`, `js/`, `images/` folders) into this folder, then:

```bash
git add .
```

```bash
git commit -m "Add site files for GitHub Pages"
```

```bash
git push origin main
```

### File rules that prevent broken pages

- The file must be named **`index.html`** in lower case, at the top of the publishing folder.
- Use **relative paths** for your assets: `css/style.css` or `./css/style.css`.
  **Do not** use a leading slash (`/css/style.css`): on a project site that points to `https://wanderingcloudclaudeai.github.io/css/style.css` and gives a 404.
- File names are **case-sensitive** on Pages: `Logo.png` and `logo.png` are different files.
- Add an empty file named **`.nojekyll`** at the top if any of your folders or files start with an underscore (`_assets/`, `_next/`). Otherwise Jekyll hides them.

---

## 3. Turn on GitHub Pages

1. In the repository, click **⚙ Settings** (top bar of the repo; you need admin rights).
2. In the left sidebar, under **Code and automation**, click **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, choose **`main`** and folder **`/ (root)`**.
   (Choose `/docs` instead only if you keep the site files in a `docs/` folder.)
5. Click **Save**.

---

## 4. Wait for the first deployment

1. Click the **Actions** tab. A workflow named **pages build and deployment** starts automatically.
2. Wait for the green check mark ✅ (usually 30 seconds to 2 minutes; the very first publish can take up to 10 minutes).
3. Go back to **Settings → Pages**. The top of the page now says:
   **"Your site is live at https://wanderingcloudclaudeai.github.io/shopping-price-tracker-web-preliminary-tiles/"**
4. Click **Visit site**.

---

## 5. Verify and finish

- [ ] The page opens at https://wanderingcloudclaudeai.github.io/shopping-price-tracker-web-preliminary-tiles/ (note the trailing `/`).
- [ ] Styles, scripts and images load: press **F12 → Console** and look for red 404 errors.
- [ ] **Enforce HTTPS** is ticked in **Settings → Pages** (it is on by default for `github.io`).
- [ ] Optional: in the repo's main page, click the ⚙ next to **About**, tick **Use your GitHub Pages website**, so the link shows on the repo.

### Publishing later changes

Every push to `main` redeploys automatically. Edit, commit, push, wait ~1 minute, then hard-refresh the browser (**Ctrl + F5** on Windows, **Cmd + Shift + R** on Mac).

---

## 6. Method B: build with GitHub Actions (Vite / React / npm projects)

Use this only if the site needs `npm run build`.

### 6.1 Set the base path (Vite example)

Because the site lives under `/shopping-price-tracker-web-preliminary-tiles/`, the build must know that path. In `vite.config.js`:

```js
// vite.config.js
// Created: 2026-12-19T15:03:27Z  |  Version 1.0.0
// Version history:
//   1.0.0  2026-12-19T15:03:27Z  Set base path for GitHub Pages project site
import { defineConfig } from 'vite';

export default defineConfig({
  // Every asset URL is prefixed with this path, so files resolve under
  // https://wanderingcloudclaudeai.github.io/shopping-price-tracker-web-preliminary-tiles/
  base: '/shopping-price-tracker-web-preliminary-tiles/',
});
// End of file: 2026-12-19T15:03:27Z
```

(Create React App: add `"homepage": "https://wanderingcloudclaudeai.github.io/shopping-price-tracker-web-preliminary-tiles/"` to `package.json`.)

### 6.2 Add the workflow file

Create `.github/workflows/deploy-pages.yml`:

```yaml
# .github/workflows/deploy-pages.yml
# Created: 2026-12-19T15:03:27Z  |  Version 1.0.0
# Version history:
#   1.0.0  2026-12-19T15:03:27Z  Build with npm and deploy dist/ to GitHub Pages
name: Deploy to GitHub Pages

# Run on every push to main, and allow a manual run from the Actions tab.
on:
  push:
    branches: [main]
  workflow_dispatch:

# The deploy step needs to write to Pages and prove its identity (OIDC).
permissions:
  contents: read
  pages: write
  id-token: write

# Only one deployment at a time; a newer push cancels nothing already deploying.
concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      # Get the repository's files.
      - uses: actions/checkout@v4
      # Install Node.js and cache npm downloads.
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      # Install exact dependencies from package-lock.json, then build.
      - run: npm ci
      - run: npm run build
      # Prepare Pages settings, then upload the built folder (change to build/ for CRA).
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      # Publish the uploaded artifact to the live site.
      - id: deployment
        uses: actions/deploy-pages@v4
# End of file: 2026-12-19T15:03:27Z
```

### 6.3 Switch the Pages source

**Settings → Pages → Build and deployment → Source → GitHub Actions.** Push to `main`; the **Deploy to GitHub Pages** workflow builds and publishes. The live URL appears on the workflow run's summary.

---

## 7. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| 404 "There isn't a GitHub Pages site here" | Pages not enabled, or first deploy still running | Re-check Step 3; wait for the green check in **Actions** |
| Page shows the README text, not your site | No `index.html` at the top of the publishing folder | Add `index.html` (Step 2) |
| Page loads but has no styling / blank page | Asset paths start with `/`, or Vite `base` not set | Use relative paths (Step 2), or set `base` (6.1) |
| Image works locally but not online | Wrong letter case in the file name | Match the case exactly |
| Folder starting with `_` missing | Jekyll ignores it | Add an empty `.nojekyll` file |
| Old version still showing | Browser or CDN cache | Ctrl + F5; wait up to 10 minutes |
| **Pages** missing in Settings | You are not an admin, or the repo is private on a Free plan | Use the owner account, or keep the repo public |
| Workflow fails at "deploy" | Source not set to GitHub Actions, or missing `permissions` | Do 6.3; keep the `permissions` block |

---

## Appendix: starter `index.html`

```html
<!-- index.html -->
<!-- Created: 2026-12-19T15:03:27Z  |  Version 1.0.0 -->
<!-- Version history: -->
<!--   1.0.0  2026-12-19T15:03:27Z  Starter page for GitHub Pages -->
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Character set and mobile scaling -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shopping Price Tracker</title>
  <!-- Relative path (no leading slash) so it works under the repo sub-path -->
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <h1>Shopping Price Tracker</h1>
  <p>Preliminary tiles: coming soon.</p>
  <!-- Relative path to the script, loaded after the page content -->
  <script src="js/app.js"></script>
</body>
</html>
<!-- End of file: 2026-12-19T15:03:27Z -->
```

---

<!-- End of document: 2026-12-19T15:03:27Z | Version 1.0.0 -->
