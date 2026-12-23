# Experiments flow

The **Experiments** flow (Screens tab → Flow → Experiments) shows design explorations that live on the Figma page, so people can look at them and leave comments without opening Figma. Figma stays the source of truth: each entry is a Figma frame exported as an image.

## Add or refresh an experiment
1. Tell Claude the Figma link(s), e.g. "add this section to Experiments" (or re-export a frame that changed).
2. Claude exports each frame with Figma `get_screenshot`, copies the PNGs to `figma-export/exp/` and edits `figma-export/exp/manifest.json` (`id`, `node`, `name`, `group`, `bp` = mobile | tablet | desktop, `file`).
3. `python3 tools/exp.py` writes `src/exp.js` (WebP, embedded), then `python3 build.py`.

Groups become headings in the Screens tab. Tap an image to zoom to full size. Comments use the normal pin/comment capture and land in the same comments Sheet with flow = `exp`, the entry id (e.g. YGk2) and the Figma node id.

Currently included: Your gifts (Figma 3477, 3585, 3587, 3594), Occasion selector and preview header options (3572:1711), Status emails: carry the celebration (3565:31014; E01/E02/E04/E11 at Light, Medium, Heavy plus inbox views).

Added Dec 23: Your gifts MVP direction (3667:1843), Dec 22 call options (3745:2269 pill reduction, 3746:2003 send flow, 3747:2080 withdraw/chart/delete details, 3765:2200 dashboard home and signed-in account, 3766:2210 what-you-can-do pages) and the three ChatGPT studies (3770:2253, 3771:2253, 3772:2253). 111 entries in total. Not included: the Dec 20 edge-fade and ultra-wide A–D boards (decided and built) and the 85-frame email boards.
