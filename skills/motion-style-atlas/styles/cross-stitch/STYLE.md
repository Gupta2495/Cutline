# Cross-stitch

`cross-stitch` · Textile

![Cross-stitch](poster.jpg)

**Look.** The whole picture made of small X stitches in cotton floss on open-weave cloth, with visible thread twist and a stitched border.

**Motion.** Stitch in rows, each X in two strokes. Only move things in whole-stitch steps.

**Good for.** Kids, home, festival greetings, craft brands.

**Palette.** `#d5ccb9` `#b1aa9c` `#64768b` `#a07267` `#893b41` `#475c63` `#c49a78`

## Render it

```sh
node engine/render.mjs cross-stitch --out cross-stitch.mp4                       # 1280x720
node engine/render.mjs cross-stitch --w 1080 --h 1920 --out cross-stitch_reel.mp4  # vertical
node engine/render.mjs cross-stitch --still 1,2,3 --out frames/cross-stitch        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "cross-stitch".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: The whole picture made of small X stitches in cotton floss on open-weave cloth, with visible thread twist and a stitched border.
Motion: Stitch in rows, each X in two strokes. Only move things in whole-stitch steps.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #437 Sympathetic embroidery, #125 Stuffed trapunto theatre
- Cutline style library: #140 Cross-stitch

The code in this folder was written for this atlas. Nothing was copied from the sources above.
