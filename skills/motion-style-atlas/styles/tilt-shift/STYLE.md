# Tilt-shift miniature

`tilt-shift` · 3D

![Tilt-shift miniature](poster.jpg)

**Look.** A real place seen from above that reads as a toy: a thin band of sharp focus, heavy blur above and below, boosted colour.

**Motion.** Time-lapse at twelve frames a second. Cars and people jerk along their paths; the camera is locked off.

**Good for.** City stories, traffic, logistics, tourism.

**Palette.** `#e9dec1` `#c95632` `#9a9e98` `#5a575c` `#f4b054` `#4cb91c` `#2e98d6`

## Render it

```sh
node engine/render.mjs tilt-shift --out tilt-shift.mp4                       # 1280x720
node engine/render.mjs tilt-shift --w 1080 --h 1920 --out tilt-shift_reel.mp4  # vertical
node engine/render.mjs tilt-shift --still 1,2,3 --out frames/tilt-shift        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "tilt-shift".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A real place seen from above that reads as a toy: a thin band of sharp focus, heavy blur above and below, boosted colour.
Motion: Time-lapse at twelve frames a second. Cars and people jerk along their paths; the camera is locked off.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #42 Prismatic lantern glass
- Cinetic (MIT): Miniature / tilt-shift
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Tilt-shift miniature

The code in this folder was written for this atlas. Nothing was copied from the sources above.
