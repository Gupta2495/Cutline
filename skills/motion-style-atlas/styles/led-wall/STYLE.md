# LED dot board

`led-wall` · Screen

![LED dot board](poster.jpg)

**Look.** A dark panel of round lamps, three colours at most, letters built from dots, unlit lamps still faintly visible.

**Motion.** Scroll at one steady speed by whole lamps, or wipe line by line. Hold every message long enough to read twice.

**Good for.** Stations, scores, tickers, event signage.

**Palette.** `#0b0a07` `#46220b` `#785b06` `#1c5f1e` `#b6a803` `#8ecc8f` `#50a365`

## Render it

```sh
node engine/render.mjs led-wall --out led-wall.mp4                       # 1280x720
node engine/render.mjs led-wall --w 1080 --h 1920 --out led-wall_reel.mp4  # vertical
node engine/render.mjs led-wall --still 1,2,3 --out frames/led-wall        # check frames first
```

Change it without touching code: `--text.a "अगली गाड़ी"`, `--text.b "Platform 3   on time   09:42"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "led-wall".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A dark panel of round lamps, three colours at most, letters built from dots, unlit lamps still faintly visible.
Motion: Scroll at one steady speed by whole lamps, or wipe line by line. Hold every message long enough to read twice.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #500 Electrical contact drawing
- Cutline style library: #92 Madhubani folk

The code in this folder was written for this atlas. Nothing was copied from the sources above.
