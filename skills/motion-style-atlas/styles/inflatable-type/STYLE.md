# Inflatable lettering

`inflatable-type` · 3D

![Inflatable lettering](poster.jpg)

**Look.** Fat shiny vinyl letters with pinched seams, window highlights and coloured bounce, floating over a flat bright ground.

**Motion.** Pump each letter up in turn, overshoot, then let the whole word bob. Squeak, do not slam.

**Good for.** Sales, birthdays, festivals, youth brands.

**Palette.** `#fec32c` `#ac8520` `#cb2934` `#0fa66d` `#2f5ad3` `#68eaa5` `#fb5b85`

## Render it

```sh
node engine/render.mjs inflatable-type --out inflatable-type.mp4                       # 1280x720
node engine/render.mjs inflatable-type --w 1080 --h 1920 --out inflatable-type_reel.mp4  # vertical
node engine/render.mjs inflatable-type --still 1,2,3 --out frames/inflatable-type        # check frames first
```

Change it without touching code: `--text.t "HOLI|DAY"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "inflatable-type".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Fat shiny vinyl letters with pinched seams, window highlights and coloured bounce, floating over a flat bright ground.
Motion: Pump each letter up in turn, overshoot, then let the whole word bob. Squeak, do not slam.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #351 International Style glass architecture, #134 Swiss International Typographic Style
- Cutline style library: #115 Poster colour-block type

The code in this folder was written for this atlas. Nothing was copied from the sources above.
