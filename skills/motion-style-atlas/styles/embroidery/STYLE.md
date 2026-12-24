# Silk embroidery

`embroidery` · Textile

![Silk embroidery](poster.jpg)

**Look.** Silk satin stitch on dark cloth. Threads run across each shape in one direction and flash light as the angle changes; gold cord outlines the edges.

**Motion.** Sew shapes in one at a time along the thread direction, then roll a highlight across the silk.

**Good for.** Weddings, textile heritage, fashion, invitations.

**Palette.** `#4c0d23` `#b6ad7e` `#9b8e5c` `#43986e` `#5e79ad` `#2fa0a5` `#56508c`

## Render it

```sh
node engine/render.mjs embroidery --out embroidery.mp4                       # 1280x720
node engine/render.mjs embroidery --w 1080 --h 1920 --out embroidery_reel.mp4  # vertical
node engine/render.mjs embroidery --still 1,2,3 --out frames/embroidery        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "embroidery".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Silk satin stitch on dark cloth. Threads run across each shape in one direction and flash light as the angle changes; gold cord outlines the edges.
Motion: Sew shapes in one at a time along the thread direction, then roll a highlight across the silk.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #22 Silk on china, #27 Moonlit brocade, #118 Two-faced spangle cloth, #437 Sympathetic embroidery
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Gilded Illumination

The code in this folder was written for this atlas. Nothing was copied from the sources above.
