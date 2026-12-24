# Strobe motion study

`strobe-motion` · Science

![Strobe motion study](poster.jpg)

**Look.** Black studio, one figure lit from the side, every phase of a jump or throw kept on the same frame, joints joined by thin light lines over a measuring grid.

**Motion.** Flash, flash, flash: poses appear one at a time and stay. Then the curve through the joints draws itself, and the last pose lands.

**Good for.** Sport, dance, physics of movement, body stories, craft skills.

**Palette.** `#07080a` `#1e2126` `#8d939a` `#aeb1b3` `#6b7580` `#464f5d` `#cbcdcf`

## Render it

```sh
node engine/render.mjs strobe-motion --out strobe-motion.mp4                       # 1280x720
node engine/render.mjs strobe-motion --w 1080 --h 1920 --out strobe-motion_reel.mp4  # vertical
node engine/render.mjs strobe-motion --still 1,2,3 --out frames/strobe-motion        # check frames first
```

Change it without touching code: `--text.n "24 flashes / s"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "strobe-motion".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Black studio, one figure lit from the side, every phase of a jump or throw kept on the same frame, joints joined by thin light lines over a measuring grid.
Motion: Flash, flash, flash: poses appear one at a time and stay. Then the curve through the joints draws itself, and the last pose lands.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #119 Chronophotographic ranks, #385 Stroboscopic whirl

The code in this folder was written for this atlas. Nothing was copied from the sources above.
