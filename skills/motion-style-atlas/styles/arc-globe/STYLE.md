# Data globe with arcs

`arc-globe` · Data

![Data globe with arcs](poster.jpg)

**Look.** A dark globe made of small dots for land, a thin rim of light, coloured arcs with bright heads and small pulsing ports.

**Motion.** Slow turn. Arcs launch one after another, race over the curve and land with a ring. Numbers count while they fly.

**Good for.** Logistics, networks, travel, launches, global numbers.

**Palette.** `#080d1d` `#152751` `#264e8f` `#3273c2` `#fdfefe` `#90aadd` `#fd275c`

## Render it

```sh
node engine/render.mjs arc-globe --out arc-globe.mp4                       # 1280x720
node engine/render.mjs arc-globe --w 1080 --h 1920 --out arc-globe_reel.mp4  # vertical
node engine/render.mjs arc-globe --still 1,2,3 --out frames/arc-globe        # check frames first
```

Change it without touching code: `--text.n "1,204"`, `--text.l "parcels in the air"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "arc-globe".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A dark globe made of small dots for land, a thin rim of light, coloured arcs with bright heads and small pulsing ports.
Motion: Slow turn. Arcs launch one after another, race over the curve and land with a ring. Numbers count while they fly.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #558 Split-screen match cut
- Cinetic (MIT): Globe with arcs
- Cutline style library: #100 Festival fireworks
- Library: three.js r162 (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
