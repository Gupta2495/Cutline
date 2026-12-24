# Flat vector explainer

`flat-vector` · Graphic

![Flat vector explainer](poster.jpg)

**Look.** Clean shapes without outlines, a limited friendly palette, long 45° shadows and simplified app screens.

**Motion.** Snappy eases with a little overshoot. One idea per scene, camera barely moves, objects morph into the next object.

**Good for.** Apps, fintech, services, how-it-works.

**Palette.** `#5f6ffa` `#f7f8ff` `#252950` `#ffd562` `#26c585` `#b8bef3` `#a3664a`

## Render it

```sh
node engine/render.mjs flat-vector --out flat-vector.mp4                       # 1280x720
node engine/render.mjs flat-vector --w 1080 --h 1920 --out flat-vector_reel.mp4  # vertical
node engine/render.mjs flat-vector --still 1,2,3 --out frames/flat-vector        # check frames first
```

Change it without touching code: `--text.title "Pay the milkman in one tap"`, `--text.cta "Pay ₹64"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "flat-vector".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Clean shapes without outlines, a limited friendly palette, long 45° shadows and simplified app screens.
Motion: Snappy eases with a little overshoot. One idea per scene, camera barely moves, objects morph into the next object.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #628 Long-shadow graphics, #33 Echo contours
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Scale Zoom Explainer
- Cutline style library: #28 Flat explainer, #29 Step-by-step, #54 App walkthrough, #117 Flat vector promo
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Monoline icon morph

The code in this folder was written for this atlas. Nothing was copied from the sources above.
