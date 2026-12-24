# Frosted glass interface

`glass-ui` · Screen

![Frosted glass interface](poster.jpg)

**Look.** Translucent frosted cards with bright rims floating over blurred colour, white type and very soft shadows.

**Motion.** Cards float up on long springs and tilt a hair. The background moves, so the frost keeps changing.

**Good for.** Assistants, weather, health, OS-style product films.

**Palette.** `#2e2050` `#c67081` `#945981` `#633b6c` `#f7d5a4` `#fefefe` `#67caf6`

## Render it

```sh
node engine/render.mjs glass-ui --out glass-ui.mp4                       # 1280x720
node engine/render.mjs glass-ui --w 1080 --h 1920 --out glass-ui_reel.mp4  # vertical
node engine/render.mjs glass-ui --still 1,2,3 --out frames/glass-ui        # check frames first
```

Change it without touching code: `--text.a "32°"`, `--text.b "Mandsaur"`, `--text.c "Clear evening"`, `--text.d "6:12"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "glass-ui".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Translucent frosted cards with bright rims floating over blurred colour, white type and very soft shadows.
Motion: Cards float up on long springs and tilt a hair. The background moves, so the frost keeps changing.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #538 Frosted glass interface, #626 Neumorphic controls, #537 Soft 3D app icon
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Glass Product Render
- Cinetic (MIT): Frost, Footage + glass UI
- Cutline style library: #58 Glassmorphism, #89 Weather report, #131 Keynote UI

The code in this folder was written for this atlas. Nothing was copied from the sources above.
