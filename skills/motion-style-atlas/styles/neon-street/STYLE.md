# Wet neon street

`neon-street` · Light

![Wet neon street](poster.jpg)

**Look.** A narrow night street, saturated signs, rain streaks, silhouettes, and the whole picture melted again in the wet road.

**Motion.** One slow push forward. Signs flicker rarely; rain and ripples never stop. A figure crosses with an umbrella.

**Good for.** City nights, crime, music, longing.

**Palette.** `#2a276a` `#0c0d2c` `#604c8c` `#9963c3` `#bcaace` `#978892` `#5c84a2`

## Render it

```sh
node engine/render.mjs neon-street --out neon-street.mp4                       # 1280x720
node engine/render.mjs neon-street --w 1080 --h 1920 --out neon-street_reel.mp4  # vertical
node engine/render.mjs neon-street --still 1,2,3 --out frames/neon-street        # check frames first
```

Change it without touching code: `--text.a "चाट"`, `--text.b "HOTEL"`, `--text.c "रबड़ी"`, `--text.d "OPEN 24H"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "neon-street".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A narrow night street, saturated signs, rain streaks, silhouettes, and the whole picture melted again in the wet road.
Motion: One slow push forward. Signs flicker rarely; rain and ripples never stop. A figure crosses with an umbrella.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #302 Edge-lit acrylic annunciators, #551 Early ray-traced CGI
- Cutline style library: #56 Cyberpunk city
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Wet neon street

The code in this folder was written for this atlas. Nothing was copied from the sources above.
