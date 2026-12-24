# One-line drawing

`one-line` · Sketch

![One-line drawing](poster.jpg)

**Look.** A single unbroken black line on cream, even in weight, that keeps turning into the next thing. One small touch of colour.

**Motion.** Constant pen speed, no cuts, no lifts. The camera follows the tip and the old drawing slides out behind it.

**Good for.** Life stories, love, brands, quiet reflections.

**Palette.** `#f0ebdf` `#dd554a` `#1b1a1d` `#aba79f` `#555452` `#e5978b` `#8f3d37`

## Render it

```sh
node engine/render.mjs one-line --out one-line.mp4                       # 1280x720
node engine/render.mjs one-line --w 1080 --h 1920 --out one-line_reel.mp4  # vertical
node engine/render.mjs one-line --still 1,2,3 --out frames/one-line        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "one-line".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A single unbroken black line on cream, even in weight, that keeps turning into the next thing. One small touch of colour.
Motion: Constant pen speed, no cuts, no lifts. The camera follows the tip and the old drawing slides out behind it.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #102 Continuous vermilion contour, #44 Velvet weather, #544 Bent wire portraiture
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): One-line Drawing
- Cutline style library: #101 Visual-metaphor essay
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): SVG line art, Single-line path reveal

The code in this folder was written for this atlas. Nothing was copied from the sources above.
