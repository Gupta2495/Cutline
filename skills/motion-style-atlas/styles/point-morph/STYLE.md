# Point-cloud morph

`point-morph` · 3D

![Point-cloud morph](poster.jpg)

**Look.** Fine glowing points on near black forming solid shapes, two colours shifting by depth, no lines, no surfaces.

**Motion.** Hold a shape, scatter it with a swirl of noise, gather into the next. Points never travel in straight lines or arrive together.

**Good for.** AI and data stories, idents, music, transitions between ideas.

**Palette.** `#08070f` `#2d213e` `#673555` `#3f5596` `#9b4f74` `#a07ba6` `#eeb4de`

## Render it

```sh
node engine/render.mjs point-morph --out point-morph.mp4                       # 1280x720
node engine/render.mjs point-morph --w 1080 --h 1920 --out point-morph_reel.mp4  # vertical
node engine/render.mjs point-morph --still 1,2,3 --out frames/point-morph        # check frames first
```

Change it without touching code: `--text.t "नमस्ते"`, `--text.a "peacock"`, `--text.b "lotus"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "point-morph".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Fine glowing points on near black forming solid shapes, two colours shifting by depth, no lines, no surfaces.
Motion: Hold a shape, scatter it with a swirl of noise, gather into the next. Points never travel in straight lines or arrive together.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #160 Elastic mould over plaster, #402 Landscapes inside jaws
- Cinetic (MIT): Particle morph
- Library: three.js r162 (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
