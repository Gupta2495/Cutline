# Claymation

`claymation` · 3D

![Claymation](poster.jpg)

**Look.** Soft matte clay with thumb dents and slightly wrong symmetry, googly eyes, a paper backdrop and one warm lamp.

**Motion.** Twelve frames a second. Let the surface crawl between frames, squash on every landing and blink in one frame.

**Good for.** Children, comedy, food, gentle public messages.

**Palette.** `#b58d60` `#b4c386` `#71b7c6` `#162027` `#bbd0d7` `#695d39` `#21617c`

## Render it

```sh
node engine/render.mjs claymation --out claymation.mp4                       # 1280x720
node engine/render.mjs claymation --w 1080 --h 1920 --out claymation_reel.mp4  # vertical
node engine/render.mjs claymation --still 1,2,3 --out frames/claymation        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "claymation".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Soft matte clay with thumb dents and slightly wrong symmetry, googly eyes, a paper backdrop and one warm lamp.
Motion: Twelve frames a second. Let the surface crawl between frames, squash on every landing and blink in one frame.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #4 Thumbprint clay, #189 Contact print under suction
- Cutline style library: #36 Clay look
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Claymation character

The code in this folder was written for this atlas. Nothing was copied from the sources above.
