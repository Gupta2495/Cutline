# Plasticine relief

`plasticine` · Craft

![Plasticine relief](poster.jpg)

**Look.** Flat scenes pressed out of coloured modelling clay, with fingerprints, soft rounded edges and small shadows.

**Motion.** Twelve frames a second with a new thumbprint every other frame. Shapes swell into place instead of fading.

**Good for.** Kids’ rhymes, playful explainers, food.

**Palette.** `#6fb1da` `#3679be` `#4a312b` `#a55332` `#eba141` `#86a981` `#bab2d8`

## Render it

```sh
node engine/render.mjs plasticine --out plasticine.mp4                       # 1280x720
node engine/render.mjs plasticine --w 1080 --h 1920 --out plasticine_reel.mp4  # vertical
node engine/render.mjs plasticine --still 1,2,3 --out frames/plasticine        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, water, water2, main).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "plasticine".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Flat scenes pressed out of coloured modelling clay, with fingerprints, soft rounded edges and small shadows.
Motion: Twelve frames a second with a new thumbprint every other frame. Shapes swell into place instead of fading.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #4 Thumbprint clay, #363 Play-Doh stop motion, #595 Preschool playdough animation, #146 Clay cane portraiture
- Cutline style library: #36 Clay look
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Stepped clay animation

The code in this folder was written for this atlas. Nothing was copied from the sources above.
