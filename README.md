# Gifty prototypes: how to update

Single self-contained HTML (`dist/index.html`) built by `python3 build.py` from `src/`.

## Pipeline
- **Most screens** are line data (`FIGDATA`), rendered by `figScreen('ID')` in `src/fig.js`.
- **Refresh a screen from Figma:** run `tools/figma-export.js` in the Figma MCP `use_figma` tool
  (set `IDS={ScreenId:'nodeId'}`), paste the returned `@@ID` blocks into a file in `figma-export/`.
  `tools/gen.py` turns them into `src/gen.js`; `genMerge` in `src/fig.js` keeps the old header lines and
  replaces the rest. Add ` nohdr` after `# h=NNN` to drop the old back/step header.
- Header, `P` progress bars, `acts` (button text to action) and `hits` (tap areas) live on the old entry in
  `figdata.js` / `screens3.js`. New tap areas go in `src/hitfix.js`.
- **Hand-coded screens** (S01a/b, S02–S06, R02c, menus): `src/snowglobe-orig.html`, `src/core.js`,
  `src/screens2.js`. `build.py` patches some of them by regex, so update its patterns if you change those strings.
- **R05 family:** `src/r05new.js` (parametric builder). **Corporate flow C01–C06:** `tools/corp_gen.py` -> `src/corp.js`.
- **Drawer features** (floating button, sticky header, corporate switch): `src/drawer.js`, `src/shell.html`.

## Line format
`B x y w h c=#hex r=N l=#hex/w d=x,y,blur,spread,#hex/a g=stops o=op img`,
`X x y w h A F size color tracking lineheight - | text` (A=L/C/R; F=P3..P7 Poppins, OB Oswald, MM mono),
`V x y w h icon color`, `hdr`, `P x`, `# ID h=N`. `r>=9999` renders 50%; use 999 for non-square pills.

## Publish
`python3 build.py`, check with Playwright, `/home/claude/syncrepo.sh "message"`, then publish `dist/index.html`.

## Notes
- Bottom-sheet screens (T01-T05, L01, L02, D01, D02) are built by `sheet()` at the bottom of `src/hitfix.js` from a base screen plus sheet numbers.
- `W01c` (corporate branded message) is derived from the generated W01 in `src/hitfix.js`.
- Icon names the renderer knows are in `src/fig.js` (`BTC`, `chevd`, `arrne`, `caret-left`, `play`, `tick`, ...). Add new ones there.
- Test: `node scan.js` style Playwright scan across screens and breakpoints should print `[]`.

## Corporate tablet/desktop (Dec 9)
C01–C06 and W01c are drawn from the Figma wide frames: `figma-export/w_tablet.txt` and `w_desktop.txt` (keys `C01T`…`W01cD`, generated into FIGGEN by gen.py). `src/wide.js` (`corpFn`) renders them 1:1 inside the K-scaled shell and derives tap targets from the dark buttons/pills (`wideHits`). Registry entries carry `wnc:1` so the shell hides its own logo/menu in wide mode. Tablet CW is 672 and desktop CW 702 so the generic layouts hit Figma's 32/220 margins. M05, M05b and M04b have explicit wide branches in `src/menu.js`. R01 uses `emailInbox()` in `src/email.js`. Oswald: `npm i @fontsource/oswald`, convert the 700 woff2 to ttf with fonttools into `~/.fonts`, run `fc-cache -f` (otherwise screenshots use a wider fallback font).

## Dec 10
- Preview screens (P03a-d) are overlays on S03: mobile bottom sheet with handle; tablet/desktop modal card (28px radius, 45% scrim) built by src/prev.js from Figma measurements.
- Close returns straight to S03 (no stacking of variants).
- Hero card USD label moved clear of the approx sign; Send multiple gifts row matches Figma.

## Dec 13
- The experience now opens on S01b (Bitcoin preselected, no "Selected" pill). S01a stays in the list as a reference frame only.
- Asset carousel (`assetCarousel` in core.js + `initDock` in drawer.js): live drag, fling with momentum, spring snap, tap a tile to bring it to the centre, glides back to Bitcoin. Tiles are centred (icon, name, Soon pill).
- Post-demo screens added from Figma 3455:1116 (`src/post.js`, lines in `figma-export/b11.txt`): S03d date picker, S04t terms toast, S06f fund-from-balance sheet, S08bf funded gift detail, R06a alt claimed, R06c all lessons. Hooks: S03b/S03c to S03d, S06 balance row to S06f, R03/R05 "View all lessons" to R06c, S04 gets "Preview your gift".

## Dec 17
- R06c: restored header (logo, menu, back, LESSONS); play-button glow is now a soft disc inside each thumbnail; fixed last-row text overlap.
- P03c (mobile): gap between value chart and CRYPTO 101 now 64px as in Figma.
- S03b/S03c: selected lessons use a filled green check, aligned in the circle.
- Removed S01a from the prototype (it duplicated S01b and caused a Continue loop S01b→S01a→S01b); S01b now continues to S02. Folded in the in-page edits (empty amount until chosen, Bitcoin tile re-centred).

## Dec 19
- Drawer tabs renamed: **Screens** and **Features**.
- New **Experiments** flow (Figma frames as images, zoomable, commentable). See `docs/EXPERIMENTS.md`; data via `tools/exp.py` → `src/exp.js`.

## Dec 21
- **Your gifts (S08/R08) rebuilt** from Figma 3682:2632 / 2746 / 2816 / 2930 / 3000 / 3114: `ledgerWide()` in `src/screens3.js` is now the single builder for mobile, tablet (2 cols) and desktop (3 cols). Search box, chips (scroller on mobile), tiered status pills with icons, Recover / Gift details / Top up / Claim buttons. Old `buildS08/buildR08` in figdata.js are unused.
- **Edge fade E** (progressive blur + yellow fade) for the occasion row and the asset carousel at all sizes: `edgeFade()` at the end of `src/drawer.js`. The occasion row also drags with the mouse now.
- S06d (funded gift preview) is a hero zone and plays the occasion celebration.

## Dec 21 (later)
- S03 message text is 16px / 23.2 (was 18px and clipped in the card), per comment sheet.
- R03, R03b, R03c, R03d on tablet/desktop are full pages built by `recvWide()` in `src/prev.js` from the same Figma measurements as the preview modal (content x 67 tablet, 156.4 desktop). Fixes the broken "What you can do with it" grid. R05 family still uses the generic wide adapter.
- Gift tag on the preview/receive card follows the occasion (`occSub` maps "Happy birthday!").
- **Status emails E02–E14** use the photo-hero layout from Figma section 3703:75328 (Heavy · LIGHTER shade): `emailHero()` in `src/email.js`. 600px frame on tablet/desktop, phone-width frame on mobile. Occasion photo + `ESHADE` gradient (44→72%), white wordmark, eyebrow on recipient emails, headline anchored 28px above the hero bottom. Copy and footers updated to Figma; registry nodes point at the Just because frames. R01 uses the same shade.
- **Tablet/desktop sweep (Dec 21):** R05 family and R02 now use `recvWide()` too (`pvLines` variants `5a`–`5d`, `r2Lines`). S06 funding screens (`S06X`) use the column width. T01–T05, D01, D02, L01, L02 sheets sit over the real screens via `overSheet()` in core.js (new Your gifts, S08b, R06, R04b) with a full-stage scrim. R06 on wide shows the Figma wide claimed page (R06a).
- **Path B:** S08B is the Your gifts ledger (Self sent); R08b is the Received ledger with an empty state (`ledgerWide(kind,f,emp)`).
- **R07a placeholders:** R06t is the tutorial video overlay over R06d (Watch the tutorial first). R06i1–R06i4 are the Internet Identity placeholder steps (Open Internet Identity, tap to advance, step 4 returns to R06d). `l=color/width/dashed` is now allowed on B lines; `lock` icon added.
- **M04g:** Report an issue with no gift in context (Figma 1882:1257): email support or copy the address.
