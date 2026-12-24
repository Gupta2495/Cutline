# Flat science journey

`flat-cosmos` · Graphic

![Flat science journey](poster.jpg)

**Look.** Rounded shapes in deep violet, teal and hot orange, with soft inner gradients, rim glows and no outlines.

**Motion.** One continuous zoom through scales. Each world is hidden inside the last one; ease in, linger, dive.

**Good for.** Big science, scale, philosophy, curiosity.

**Palette.** `#f5718f` `#39c7c9` `#9bf98a` `#fdc0b8` `#aa79fc` `#ffc553` `#814be7`

## Render it

```sh
node engine/render.mjs flat-cosmos --out flat-cosmos.mp4                       # 1280x720
node engine/render.mjs flat-cosmos --w 1080 --h 1920 --out flat-cosmos_reel.mp4  # vertical
node engine/render.mjs flat-cosmos --still 1,2,3 --out frames/flat-cosmos        # check frames first
```

Change it without touching code: `--text.a "galaxy"`, `--text.b "planet"`, `--text.c "cell"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "flat-cosmos".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Rounded shapes in deep violet, teal and hot orange, with soft inner gradients, rim glows and no outlines.
Motion: One continuous zoom through scales. Each world is hidden inside the last one; ease in, linger, dive.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Scale Zoom Explainer
- Cutline style library: #128 Flat science journey, #60 Space & planets, #119 Continuous action explainer

The code in this folder was written for this atlas. Nothing was copied from the sources above.
