# Domino chain reaction

`domino-run` · 3D

![Domino chain reaction](poster.jpg)

**Look.** Hundreds of small painted blocks standing on a matte table, colour changing along the line, soft window shadow, toy scale.

**Motion.** One push starts it. The wave travels at a steady speed while the camera rides just behind the front, then lifts to show the whole.

**Good for.** Cause and effect, processes, launches, habits, supply chains.

**Palette.** `#e4dac6` `#b4a59b` `#e8c070` `#6c8999` `#ca9a51` `#a04146` `#425e72`

## Render it

```sh
node engine/render.mjs domino-run --out domino-run.mp4                       # 1280x720
node engine/render.mjs domino-run --w 1080 --h 1920 --out domino-run_reel.mp4  # vertical
node engine/render.mjs domino-run --still 1,2,3 --out frames/domino-run        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "domino-run".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Hundreds of small painted blocks standing on a matte table, colour changing along the line, soft window shadow, toy scale.
Motion: One push starts it. The wave travels at a steady speed while the camera rides just behind the front, then lifts to show the whole.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #42 Prismatic lantern glass, #160 Elastic mould over plaster
- Cutline style library: #33 Kawaii chibi
- Library: three.js r162 (MIT), onetake (idea: one thing carries the whole take)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
