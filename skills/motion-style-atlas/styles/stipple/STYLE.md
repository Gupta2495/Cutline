# Ink stipple

`stipple` · Print

![Ink stipple](poster.jpg)

**Look.** Tone built only from black dots on white paper. Dense where dark, scattered where light, with no outlines at all.

**Motion.** Dots arrive as if tapped in one by one, shadows first. When a form moves, the dots stay glued to it.

**Good for.** Scientific illustration, tattoo-like portraits, quiet nature pieces.

**Palette.** `#fbfaf6` `#171717` `#c0bfbc` `#323231` `#90908e` `#696867` `#4e4e4d`

## Render it

```sh
node engine/render.mjs stipple --out stipple.mp4                       # 1280x720
node engine/render.mjs stipple --w 1080 --h 1920 --out stipple_reel.mp4  # vertical
node engine/render.mjs stipple --still 1,2,3 --out frames/stipple        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "stipple".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Tone built only from black dots on white paper. Dense where dark, scattered where light, with no outlines at all.
Motion: Dots arrive as if tapped in one by one, shadows first. When a form moves, the dots stay glued to it.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #511 Black ink stippling, #48 Ember stipple
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Stipple animation

The code in this folder was written for this atlas. Nothing was copied from the sources above.
