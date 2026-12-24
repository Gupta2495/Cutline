# Pen plotter

`pen-plotter` · Sketch

![Pen plotter](poster.jpg)

**Look.** Hundreds of near-parallel technical pen lines in one or two inks; density alone makes hills and shadow.

**Motion.** Machine rhythm: line, lift, travel, line. Speed up time, but keep the pen head visible.

**Good for.** Data portraits, terrain, music, generative art.

**Palette.** `#f3f0ea` `#727986` `#d6cac6` `#a6a9ae` `#2e323c` `#d98677` `#c94633`

## Render it

```sh
node engine/render.mjs pen-plotter --out pen-plotter.mp4                       # 1280x720
node engine/render.mjs pen-plotter --w 1080 --h 1920 --out pen-plotter_reel.mp4  # vertical
node engine/render.mjs pen-plotter --still 1,2,3 --out frames/pen-plotter        # check frames first
```

Change it without touching code: `--text.t "ELEVATION 8,848.86 m"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "pen-plotter".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Hundreds of near-parallel technical pen lines in one or two inks; density alone makes hills and shadow.
Motion: Machine rhythm: line, lift, travel, line. Speed up time, but keep the pen head visible.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #33 Echo contours, #420 Stylus topography, #371 String envelopes
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Pen Plotter
- Cutline style library: #57 Wireframe grid

The code in this folder was written for this atlas. Nothing was copied from the sources above.
