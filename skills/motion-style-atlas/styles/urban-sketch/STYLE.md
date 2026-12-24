# Pen and wash

`urban-sketch` · Sketch

![Pen and wash](poster.jpg)

**Look.** Quick broken pen lines that overshoot at corners, two or three transparent washes that ignore the lines, bare paper.

**Motion.** Pen first at real drawing speed, then colour floods in areas and dries. Leave some of it unfinished.

**Good for.** Travel diaries, architecture, city stories.

**Palette.** `#f6f3eb` `#95b7bb` `#cbd4cc` `#7a604e` `#dda05d` `#343034` `#a28567`

## Render it

```sh
node engine/render.mjs urban-sketch --out urban-sketch.mp4                       # 1280x720
node engine/render.mjs urban-sketch --w 1080 --h 1920 --out urban-sketch_reel.mp4  # vertical
node engine/render.mjs urban-sketch --still 1,2,3 --out frames/urban-sketch        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, water, water2, main).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "urban-sketch".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Quick broken pen lines that overshoot at corners, two or three transparent washes that ignore the lines, bare paper.
Motion: Pen first at real drawing speed, then colour floods in areas and dries. Leave some of it unfinished.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #88 Ballpoint tangles
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Urban Sketch · Pen & Wash
- Cutline style library: #122 Vintage sketch, #141 Leonardo codex

The code in this folder was written for this atlas. Nothing was copied from the sources above.
