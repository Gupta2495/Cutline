# Fireworks

`fireworks` · Light

![Fireworks](poster.jpg)

**Look.** Bursting shells of glowing trails on deep blue, smoke lit from inside, a dark skyline and its reflection.

**Motion.** Rise, a held breath, burst, droop. Each spark follows gravity and drag, so everything slows as it falls.

**Good for.** Diwali, New Year, launches, finales.

**Palette.** `#04040f` `#18162d` `#3f374c` `#69606d` `#908990` `#ded1d6` `#b8b0b5`

## Render it

```sh
node engine/render.mjs fireworks --out fireworks.mp4                       # 1280x720
node engine/render.mjs fireworks --w 1080 --h 1920 --out fireworks_reel.mp4  # vertical
node engine/render.mjs fireworks --still 1,2,3 --out frames/fireworks        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "fireworks".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Bursting shells of glowing trails on deep blue, smoke lit from inside, a dark skyline and its reflection.
Motion: Rise, a held breath, burst, droop. Each spark follows gravity and drag, so everything slows as it falls.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #160 Elastic mould over plaster
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): diwali
- Cutline style library: #22 Doodle notes

The code in this folder was written for this atlas. Nothing was copied from the sources above.
