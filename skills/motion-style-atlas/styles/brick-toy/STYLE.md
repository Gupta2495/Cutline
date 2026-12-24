# Toy brick build

`brick-toy` · 3D

![Toy brick build](poster.jpg)

**Look.** Glossy ABS bricks with round studs, primary colours, tiny gaps between parts and shallow desk-top focus.

**Motion.** Bricks drop in one at a time with a click and a tiny bounce. Everything moves on the stud grid, never between studs.

**Good for.** Kids, engineering, step-by-step builds, nostalgia.

**Palette.** `#b7d3d9` `#7da5b0` `#1a6aac` `#a51510` `#207c39` `#3e0d0c` `#b2a698`

## Render it

```sh
node engine/render.mjs brick-toy --out brick-toy.mp4                       # 1280x720
node engine/render.mjs brick-toy --w 1080 --h 1920 --out brick-toy_reel.mp4  # vertical
node engine/render.mjs brick-toy --still 1,2,3 --out frames/brick-toy        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "brick-toy".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Glossy ABS bricks with round studs, primary colours, tiny gaps between parts and shallow desk-top focus.
Motion: Bricks drop in one at a time with a click and a tiny bounce. Everything moves on the stud grid, never between studs.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #281 Magnetic flip signs
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Brick Toy
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Toy brick world

The code in this folder was written for this atlas. Nothing was copied from the sources above.
