# Working gear model

`gear-train` · 3D

![Working gear model](poster.jpg)

**Look.** Machined parts in brass, steel and blued metal, correct tooth shapes, close camera, shallow light, dark bench.

**Motion.** Everything turns at its true ratio, so the mesh reads as real. Start slow, reach speed, let the camera drift across it.

**Good for.** Engineering, processes, precision, teamwork metaphors.

**Palette.** `#1e2334` `#060408` `#8d98ad` `#be292c` `#a7833b` `#6b0a0b` `#6b6b7c`

## Render it

```sh
node engine/render.mjs gear-train --out gear-train.mp4                       # 1280x720
node engine/render.mjs gear-train --w 1080 --h 1920 --out gear-train_reel.mp4  # vertical
node engine/render.mjs gear-train --still 1,2,3 --out frames/gear-train        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "gear-train".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Machined parts in brass, steel and blued metal, correct tooth shapes, close camera, shallow light, dark bench.
Motion: Everything turns at its true ratio, so the mesh reads as real. Start slow, reach speed, let the camera drift across it.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #312 Javanese batik
- Library: Sculta 0.5.0 (GPL-3.0, installed separately), three.js r162 (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
