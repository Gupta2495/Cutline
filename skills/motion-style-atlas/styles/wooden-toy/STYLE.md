# Wooden toys

`wooden-toy` · 3D

![Wooden toys](poster.jpg)

**Look.** Turned and sanded beech with visible grain, a few chalky paint colours, rounded edges and a soft nursery light.

**Motion.** Pull-along speed. Wheels turn exactly as far as the toy travels, and coaches follow with a small rattle.

**Good for.** Preschool, slow living, craft shops, bedtime.

**Palette.** `#b5afa5` `#d9d4c9` `#d2b78a` `#6d8993` `#100b08` `#a07653` `#3e332e`

## Render it

```sh
node engine/render.mjs wooden-toy --out wooden-toy.mp4                       # 1280x720
node engine/render.mjs wooden-toy --w 1080 --h 1920 --out wooden-toy_reel.mp4  # vertical
node engine/render.mjs wooden-toy --still 1,2,3 --out frames/wooden-toy        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "wooden-toy".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Turned and sanded beech with visible grain, a few chalky paint colours, rounded edges and a soft nursery light.
Motion: Pull-along speed. Wheels turn exactly as far as the toy travels, and coaches follow with a small rattle.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #189 Contact print under suction, #281 Magnetic flip signs

The code in this folder was written for this atlas. Nothing was copied from the sources above.
