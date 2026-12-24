# Voxel world

`voxel-world` · 3D

![Voxel world](poster.jpg)

**Look.** A tiny world of equal cubes with flat colour per block, crisp top light, soft corner shade and a floating slab edge.

**Motion.** Orbit steadily while blocks pop in by height. Water shifts one block at a time; nothing moves by half a cube.

**Good for.** Games, maps, kids, city data.

**Palette.** `#c6d3d4` `#a4c48f` `#73b9d2` `#5c9662` `#205544` `#b87b5f` `#4d362d`

## Render it

```sh
node engine/render.mjs voxel-world --out voxel-world.mp4                       # 1280x720
node engine/render.mjs voxel-world --w 1080 --h 1920 --out voxel-world_reel.mp4  # vertical
node engine/render.mjs voxel-world --still 1,2,3 --out frames/voxel-world        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "voxel-world".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A tiny world of equal cubes with flat colour per block, crisp top light, soft corner shade and a floating slab edge.
Motion: Orbit steadily while blocks pop in by height. Water shifts one block at a time; nothing moves by half a cube.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #281 Magnetic flip signs
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): voxel-world
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Voxel world

The code in this folder was written for this atlas. Nothing was copied from the sources above.
