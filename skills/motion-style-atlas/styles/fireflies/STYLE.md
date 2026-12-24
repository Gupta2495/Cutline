# Firefly night

`fireflies` · Light

![Firefly night](poster.jpg)

**Look.** Deep blue-green dusk, hundreds of warm lights with soft halos, reed silhouettes, and a shape you notice late.

**Motion.** Lights blink on their own clocks, drift, then fall slowly into step until the shape is there. Hold. Let it scatter.

**Good for.** Childhood, longing, nature, quiet endings.

**Palette.** `#030c17` `#09232d` `#113e41` `#87855e` `#4b5140` `#bfb480` `#d8d2ae`

## Render it

```sh
node engine/render.mjs fireflies --out fireflies.mp4                       # 1280x720
node engine/render.mjs fireflies --w 1080 --h 1920 --out fireflies_reel.mp4  # vertical
node engine/render.mjs fireflies --still 1,2,3 --out frames/fireflies        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "fireflies".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Deep blue-green dusk, hundreds of warm lights with soft halos, reed silhouettes, and a shape you notice late.
Motion: Lights blink on their own clocks, drift, then fall slowly into step until the shape is there. Hold. Let it scatter.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Firefly Pointillism
- Cutline style library: #52 Particle field

The code in this folder was written for this atlas. Nothing was copied from the sources above.
