# Fauvism

`fauvism` · Paint

![Fauvism](poster.jpg)

**Look.** Raw colour straight from the tube: pink water, orange trees, green shadows. Wide flat dabs with bare canvas showing between them and loose blue contours.

**Motion.** Repaint at 6 fps. Let one colour change its mind every second while the drawing stays put.

**Good for.** Travel, joy, summer, food, music, artist stories.

**Palette.** `#e07f9a` `#1395a5` `#224964` `#bba88e` `#537bbb` `#d84d2a` `#e3bf2f`

## Render it

```sh
node engine/render.mjs fauvism --out fauvism.mp4                       # 1280x720
node engine/render.mjs fauvism --w 1080 --h 1920 --out fauvism_reel.mp4  # vertical
node engine/render.mjs fauvism --still 1,2,3 --out frames/fauvism        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, main, main2, accent).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "fauvism".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Raw colour straight from the tube: pink water, orange trees, green shadows. Wide flat dabs with bare canvas showing between them and loose blue contours.
Motion: Repaint at 6 fps. Let one colour change its mind every second while the drawing stays put.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #270 Fauvism

The code in this folder was written for this atlas. Nothing was copied from the sources above.
