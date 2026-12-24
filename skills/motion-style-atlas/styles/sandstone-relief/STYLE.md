# Sandstone relief

`sandstone-relief` · Craft

![Sandstone relief](poster.jpg)

**Look.** Figures carved out of warm sandstone, rounded and worn, with chisel marks and grit. Raking light does all the drawing.

**Motion.** Fix the carving and move the sun. Shadows lengthen across it from dawn to noon; dust drifts through the beam.

**Good for.** Temples, forts, archaeology, epics.

**Palette.** `#b09978` `#9a8566` `#c4ac88` `#806c52` `#d7c19c` `#34261f` `#523d2e`

## Render it

```sh
node engine/render.mjs sandstone-relief --out sandstone-relief.mp4                       # 1280x720
node engine/render.mjs sandstone-relief --w 1080 --h 1920 --out sandstone-relief_reel.mp4  # vertical
node engine/render.mjs sandstone-relief --still 1,2,3 --out frames/sandstone-relief        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "sandstone-relief".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Figures carved out of warm sandstone, rounded and worn, with chisel marks and grit. Raking light does all the drawing.
Motion: Fix the carving and move the sun. Shadows lengthen across it from dawn to noon; dust drifts through the beam.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #319 Egyptian sunken relief, #87 Basalt shadow relief, #17 Attic red figure, #47 Wicker and embers, #514 Pierced modernist sculpture, #55 Wind-cut salt relief

The code in this folder was written for this atlas. Nothing was copied from the sources above.
