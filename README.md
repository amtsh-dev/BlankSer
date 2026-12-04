# Blankser website (GitHub Pages)

**Live:** https://amtsh-dev.github.io/BlankSer/
**Repo:** https://github.com/amtsh-dev/BlankSer

Single-page static site for Blankser, with 8 browser-inspired theme modes.

> GitHub always puts the account name in the `github.io` URL, so the address keeps the username. The page itself shows no username and the GitHub nav link is hidden.

## What's here

- `index.html` — landing page: hero, live browser mockup, theme picker, features, download section.
- `styles.css` — all theme palettes. Each `[data-theme="..."]` block is one theme.
- `app.js` — theme switching, persistence, `T` keyboard shortcut, OS light/dark auto mode.
- `config.js` — **edit this** to set your repo URL and download link.
- `downloads/BlankSer-Setup-1.3.2.exe` — the Windows installer (80.7 MB).
- `downloads/Blankser-1.0.0-debug.apk` — the Android WebView build (21 KB; uses the device's system WebView).

Theme modes: Chrome-like, Firefox-like, Edge-like, Safari-like, Arc-like, Brave-like, Zen-like, Midnight (BlankSer neon). The mock browser preview recolors with the selected theme.

## Configure

Open `config.js`:

```js
window.BS_SITE = {
  repo: 'https://github.com/YOUR-USERNAME/BlankSer', // or '' to hide the GitHub link
  downloadUrl: './downloads/BlankSer-Setup-1.3.2.exe',
  apkUrl: './downloads/Blankser-1.0.0-debug.apk',
};
```

For a GitHub Release instead of shipping the 80 MB file in the repo, use:

```js
downloadUrl: 'https://github.com/YOUR-USERNAME/BlankSer/releases/latest/download/BlankSer-Setup-1.3.2.exe'
```

and delete `site/downloads/`. Known limitation: GitHub Pages has a **100 MB per-file limit**; 80.7 MB fits, but a Release is cleaner.

## Publish

1. Create a GitHub repo named `BlankSer` and push this folder's contents to its `main` branch (or use a `gh-pages` branch).
2. Repo → **Settings** → **Pages** → Source: **Deploy from a branch** → `main` / `gh-pages` → **Save**.
3. Site appears at `https://YOUR-USERNAME.github.io/BlankSer/`.

Quick CLI version:

```bash
cd site
git init
git add .
git commit -m "BlankSer site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/BlankSer.git
git push -u origin main
```

If the site lives in a subfolder, GitHub Pages adds that subfolder to the URL — keep asset paths relative (`./styles.css`) as they are here.

## Local preview

```bash
cd site
python -m http.server 8000
# open http://localhost:8000
```

Click any theme card, or press `T` to cycle. The choice is saved in `localStorage`; until you pick one, the site follows your OS light/dark setting.
