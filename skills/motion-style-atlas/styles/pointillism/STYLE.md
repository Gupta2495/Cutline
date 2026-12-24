# Pointillism

`pointillism` · Paint

![Pointillism](poster.jpg)

**Look.** Small round dabs of nearly pure colour. Neighbouring dots disagree on purpose, so the mix happens in the eye.

**Motion.** Dots settle from scattered to placed, then breathe slightly. Light changes by swapping dot colours, not by fading.

**Good for.** Sunlight on water, gardens, slow mornings.

**Palette.** `#f3d378` `#5a9696` `#bfc4a4` `#e29550` `#4f94da` `#b1657d` `#493e5e`

## Render it

```sh
node engine/render.mjs pointillism --out pointillism.mp4                       # 1280x720
node engine/render.mjs pointillism --w 1080 --h 1920 --out pointillism_reel.mp4  # vertical
node engine/render.mjs pointillism --still 1,2,3 --out frames/pointillism        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, water, water2, main).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "pointillism".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Small round dabs of nearly pure colour. Neighbouring dots disagree on purpose, so the mix happens in the eye.
Motion: Dots settle from scattered to placed, then breathe slightly. Light changes by swapping dot colours, not by fading.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #256 Pointillism
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Firefly Pointillism

The code in this folder was written for this atlas. Nothing was copied from the sources above.
