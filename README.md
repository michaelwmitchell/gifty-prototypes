# gifty-prototypes

Clickable Gifty MVP prototypes (Send and Receive) for usability tests and demos. One self-contained file, no build step needed to host it.

- `dist/index.html` is the whole prototype. Open it, or host it on GitHub Pages.
- Links to a screen: `index.html#send/S03`, `index.html#recv/R02`.
- Drawer, top left: **Screen list** (jump to any screen, switch Send/Receive, preview size Mobile / Tablet / Desktop) and **Animation controls** (the snow globe).
- Comment button, bottom right: saves a comment against the current screen on this device, and posts it to the Google Sheet when sync is set up.

## Turn on comment sync to the Google Sheet
1. Open the Sheet "Gifty prototypes · comments" > Extensions > Apps Script. Paste `apps-script/Code.gs`.
2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Copy the `/exec` URL.
3. In `dist/index.html`, change `"commentsUrl": ""` to that URL (near the top of the script), or rebuild with `COMMENTS_URL=<url> python3 build.py`.

## Publish with GitHub Desktop
1. File > New repository: name `gifty-prototypes`, local path somewhere sensible. Publish it (currently under `michaelwmitchell`; transfer it to `gifty-labs` when ready) (public is needed for free GitHub Pages).
2. Copy this folder's files into the repo folder, commit, push.
3. On github.com: repo Settings > Pages > Deploy from branch `main`, folder `/docs` (the build writes the same file to `docs/index.html` and `dist/index.html`).

## Rebuild
`build.py` reads `src/` plus the original snow globe file and writes `dist/index.html`.
