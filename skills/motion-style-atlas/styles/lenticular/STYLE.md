# Lenticular flip card

`lenticular` · Print

![Lenticular flip card](poster.jpg)

**Look.** A glossy card with fine vertical ridges. Two pictures are sliced together, so at the turning point stripes of both show at once with a slight rainbow edge.

**Motion.** Tilt the card slowly left and right. The change sweeps across like a blind opening, never as a cut.

**Good for.** Before and after, day and night, truth and rumour, toys.

**Palette.** `#afa8a0` `#837e77` `#dbce63` `#7377a1` `#69b99f` `#c7c2c7` `#91c2c7`

## Render it

```sh
node engine/render.mjs lenticular --out lenticular.mp4                       # 1280x720
node engine/render.mjs lenticular --w 1080 --h 1920 --out lenticular_reel.mp4  # vertical
node engine/render.mjs lenticular --still 1,2,3 --out frames/lenticular        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "lenticular".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A glossy card with fine vertical ridges. Two pictures are sliced together, so at the turning point stripes of both show at once with a slight rainbow edge.
Motion: Tilt the card slowly left and right. The change sweeps across like a blind opening, never as a cut.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #604 Lenticular 3D print

The code in this folder was written for this atlas. Nothing was copied from the sources above.
