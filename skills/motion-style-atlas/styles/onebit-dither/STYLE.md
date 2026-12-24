# 1-bit dither

`onebit-dither` · Screen

![1-bit dither](poster.jpg)

**Look.** Two colours only. Light and shade come from ordered dots at a visible, chunky resolution.

**Motion.** Animate the light, not the lines: let the dither pattern crawl as a value changes. Twelve frames a second is plenty.

**Good for.** Old computers, mystery, indie games, posters.

**Palette.** `#1b1729` `#88827d` `#f6edd1` `#514c53` `#bfb7a7` `#1b1729` `#1b1729`

## Render it

```sh
node engine/render.mjs onebit-dither --out onebit-dither.mp4                       # 1280x720
node engine/render.mjs onebit-dither --w 1080 --h 1920 --out onebit-dither_reel.mp4  # vertical
node engine/render.mjs onebit-dither --still 1,2,3 --out frames/onebit-dither        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, water, water2, main).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "onebit-dither".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Two colours only. Light and shade come from ordered dots at a visible, chunky resolution.
Motion: Animate the light, not the lines: let the dither pattern crawl as a value changes. Twelve frames a second is plenty.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #351 International Style glass architecture
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): 1-bit Dither

The code in this folder was written for this atlas. Nothing was copied from the sources above.
