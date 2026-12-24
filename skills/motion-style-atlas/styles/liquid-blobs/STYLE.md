# Liquid motion

`liquid-blobs` · Graphic

![Liquid motion](poster.jpg)

**Look.** Glossy flat blobs that stretch, pinch off and flood the frame in clean candy colours.

**Motion.** Surface tension runs everything: necks thin before they break, droplets snap back round, floods end with a slosh.

**Good for.** Beauty, drinks, transitions, playful brands.

**Palette.** `#5c38db` `#fff7e6` `#ff5c6e` `#4429a2` `#7e5de7` `#bba8dd` `#b34ca1`

## Render it

```sh
node engine/render.mjs liquid-blobs --out liquid-blobs.mp4                       # 1280x720
node engine/render.mjs liquid-blobs --w 1080 --h 1920 --out liquid-blobs_reel.mp4  # vertical
node engine/render.mjs liquid-blobs --still 1,2,3 --out frames/liquid-blobs        # check frames first
```

Change it without touching code: `--text.title "melt"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "liquid-blobs".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Glossy flat blobs that stretch, pinch off and flood the frame in clean candy colours.
Motion: Surface tension runs everything: necks thin before they break, droplets snap back round, floods end with a slosh.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #630 Liquid motion graphics, #309 Lipstick relief, #625 Inflatable typography
- Cutline style library: #6 Liquid blobs
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Viscous fluid morph, Elastic squash and stretch

The code in this folder was written for this atlas. Nothing was copied from the sources above.
