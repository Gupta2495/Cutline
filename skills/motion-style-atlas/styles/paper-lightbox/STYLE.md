# Paper lightbox

`paper-lightbox` · Paper

![Paper lightbox](poster.jpg)

**Look.** Nested sheets of cut paper in a deep frame with a warm lamp behind. Far layers glow, near layers fall to silhouette.

**Motion.** Turn the lamp up slowly from black, then drift the camera so the nested frames slide past each other.

**Good for.** Bedtime stories, forests, quiet reveals.

**Palette.** `#18223b` `#484a54` `#797670` `#b0a58c` `#fffff9` `#e5d3a7` `#fcf1c3`

## Render it

```sh
node engine/render.mjs paper-lightbox --out paper-lightbox.mp4                       # 1280x720
node engine/render.mjs paper-lightbox --w 1080 --h 1920 --out paper-lightbox_reel.mp4  # vertical
node engine/render.mjs paper-lightbox --still 1,2,3 --out frames/paper-lightbox        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "paper-lightbox".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Nested sheets of cut paper in a deep frame with a warm lamp behind. Far layers glow, near layers fall to silhouette.
Motion: Turn the lamp up slowly from black, then drift the camera so the nested frames slide past each other.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #300 Chinese paper lantern making, #90 Porcelain lithophane grotto, #461 False-depth peepshow, #124 Steam graffiti
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Paper-cut Lightbox

The code in this folder was written for this atlas. Nothing was copied from the sources above.
