# Staggered shape grid

`stagger-grid` · Graphic

![Staggered shape grid](poster.jpg)

**Look.** A strict grid of identical small shapes in three flat colours on a plain ground. The pattern is made only by timing.

**Motion.** The same move ripples from a point: scale, turn, colour. Each wave starts somewhere new before the last has died.

**Good for.** Loops, brand patterns, loaders, stage screens, music.

**Palette.** `#f6e6d1` `#e4492f` `#f5a81d` `#1e2c53` `#f1b581` `#aca7a6` `#48506c`

## Render it

```sh
node engine/render.mjs stagger-grid --out stagger-grid.mp4                       # 1280x720
node engine/render.mjs stagger-grid --w 1080 --h 1920 --out stagger-grid_reel.mp4  # vertical
node engine/render.mjs stagger-grid --still 1,2,3 --out frames/stagger-grid        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "stagger-grid".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A strict grid of identical small shapes in three flat colours on a plain ground. The pattern is made only by timing.
Motion: The same move ripples from a point: scale, turn, colour. Each wave starts somewhere new before the last has died.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Cinetic (MIT): Staggered grid
- Cutline style library: #33 Kawaii chibi
- Library: anime.js 4.2.2 by Julian Garnier (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
