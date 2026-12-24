# Projection-mapped model

`white-model` · 3D

![Projection-mapped model](poster.jpg)

**Look.** An all-white foam-board city under one soft light, then colour projected onto its faces: grids, stripes, a sunrise.

**Motion.** Hold white long enough to understand the shape. Then let the light do everything: sweep, flood, count, go dark.

**Good for.** Architecture, urban plans, data on a place, launches.

**Palette.** `#08060a` `#665053` `#81676a` `#441b1c` `#7a3237` `#9c6348` `#b99062`

## Render it

```sh
node engine/render.mjs white-model --out white-model.mp4                       # 1280x720
node engine/render.mjs white-model --w 1080 --h 1920 --out white-model_reel.mp4  # vertical
node engine/render.mjs white-model --still 1,2,3 --out frames/white-model        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "white-model".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: An all-white foam-board city under one soft light, then colour projected onto its faces: grids, stripes, a sunrise.
Motion: Hold white long enough to understand the shape. Then let the light do everything: sweep, flood, count, go dark.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #231 Exploded axial drawing
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Projection-Mapped Model, Data Physicalization

The code in this folder was written for this atlas. Nothing was copied from the sources above.
