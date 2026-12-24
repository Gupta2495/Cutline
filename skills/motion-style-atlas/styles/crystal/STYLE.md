# Polarised crystals

`crystal` · Science

![Polarised crystals](poster.jpg)

**Look.** Fans and feathers of crystal in impossible stained-glass colours on black, with sharp grain boundaries.

**Motion.** Grow outward from seeds at a steady rate until fronts meet. Turning the filter rotates every colour at once.

**Good for.** Chemistry, sugar and salt, wonder, abstract loops.

**Palette.** `#2c382a` `#24b6a5` `#29a72f` `#c62bbc` `#7d3768` `#ad8fa2` `#91b83b`

## Render it

```sh
node engine/render.mjs crystal --out crystal.mp4                       # 1280x720
node engine/render.mjs crystal --w 1080 --h 1920 --out crystal_reel.mp4  # vertical
node engine/render.mjs crystal --still 1,2,3 --out frames/crystal        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "crystal".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Fans and feathers of crystal in impossible stained-glass colours on black, with sharp grain boundaries.
Motion: Grow outward from seeds at a steady rate until fronts meet. Turning the filter rotates every colour at once.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #12 Glacial backlight, #63 Brilliant cut

The code in this folder was written for this atlas. Nothing was copied from the sources above.
