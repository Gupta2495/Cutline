# Stained glass

`stained-glass` · Craft

![Stained glass](poster.jpg)

**Look.** Jewel-coloured panes of uneven glass held in dark lead, with daylight glowing through and spilling a little over the metal.

**Motion.** Keep the picture still and move the light: sun crosses behind the window, panes flare one after another.

**Good for.** Devotional, festive and legend sequences.

**Palette.** `#272f3b` `#2870af` `#63aed6` `#be7723` `#2db387` `#e9c25e` `#864995`

## Render it

```sh
node engine/render.mjs stained-glass --out stained-glass.mp4                       # 1280x720
node engine/render.mjs stained-glass --w 1080 --h 1920 --out stained-glass_reel.mp4  # vertical
node engine/render.mjs stained-glass --still 1,2,3 --out frames/stained-glass        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "stained-glass".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Jewel-coloured panes of uneven glass held in dark lead, with daylight glowing through and spilling a little over the metal.
Motion: Keep the picture still and move the light: sun crosses behind the window, panes flare one after another.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #9 Cathedral flash glass, #63 Brilliant cut, #337 Gothic, #46 Sunlit cells
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Stained Glass
- Cutline style library: #137 Stained glass

The code in this folder was written for this atlas. Nothing was copied from the sources above.
