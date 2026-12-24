# Toon-shaded 3D

`toon-3d` · 3D

![Toon-shaded 3D](poster.jpg)

**Look.** Real 3D forms painted with two or three flat steps of light, a dark outline, a hard highlight and halftone shade.

**Motion.** Bounce on every beat of travel, stretch forward, smear the wheels, throw dust. Animate on twos over a moving camera.

**Good for.** Games, vehicles, kids, comic ads.

**Palette.** `#efa85e` `#6d7678` `#281d29` `#2b6c58` `#f7eccb` `#b59024` `#af9c8d`

## Render it

```sh
node engine/render.mjs toon-3d --out toon-3d.mp4                       # 1280x720
node engine/render.mjs toon-3d --w 1080 --h 1920 --out toon-3d_reel.mp4  # vertical
node engine/render.mjs toon-3d --still 1,2,3 --out frames/toon-3d        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "toon-3d".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Real 3D forms painted with two or three flat steps of light, a dark outline, a hard highlight and halftone shade.
Motion: Bounce on every beat of travel, stretch forward, smear the wheels, throw dust. Animate on twos over a moving camera.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #281 Magnetic flip signs, #189 Contact print under suction
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): cel-3d
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Toon shading

The code in this folder was written for this atlas. Nothing was copied from the sources above.
