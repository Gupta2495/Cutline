# 3D-print time-lapse

`print-layers` · 3D

![3D-print time-lapse](poster.jpg)

**Look.** Matte plastic with visible layer lines on a gridded bed, a brass nozzle, warm light on a dark workshop.

**Motion.** The object rises at a constant rate while the nozzle runs round the current layer. Speed up in the middle, end on a clean turn.

**Good for.** Makers, prototypes, progress, growth stories.

**Palette.** `#1a1d27` `#383c4e` `#582214` `#a04c34` `#cc6a45` `#ec8c59` `#fac49a`

## Render it

```sh
node engine/render.mjs print-layers --out print-layers.mp4                       # 1280x720
node engine/render.mjs print-layers --w 1080 --h 1920 --out print-layers_reel.mp4  # vertical
node engine/render.mjs print-layers --still 1,2,3 --out frames/print-layers        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "print-layers".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Matte plastic with visible layer lines on a gridded bed, a brass nozzle, warm light on a dark workshop.
Motion: The object rises at a constant rate while the nozzle runs round the current layer. Speed up in the middle, end on a clean turn.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #312 Javanese batik, #42 Prismatic lantern glass
- Library: Forma 0.4.6 (GPL-3.0, installed separately), three.js r162 (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
