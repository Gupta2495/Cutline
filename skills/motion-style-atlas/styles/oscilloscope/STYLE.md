# Oscilloscope beam

`oscilloscope` · Science

![Oscilloscope beam](poster.jpg)

**Look.** A single green phosphor beam on a dark graticule, brighter where it slows down, with a fading afterglow.

**Motion.** The beam is always moving; pictures are loops of it. Morph from sine to Lissajous to drawing by blending the signal.

**Good for.** Sound, maths, electronics, live music.

**Palette.** `#010502` `#03240f` `#096c31` `#17a860` `#3fd29c` `#b0ead2` `#c9f3e2`

## Render it

```sh
node engine/render.mjs oscilloscope --out oscilloscope.mp4                       # 1280x720
node engine/render.mjs oscilloscope --w 1080 --h 1920 --out oscilloscope_reel.mp4  # vertical
node engine/render.mjs oscilloscope --still 1,2,3 --out frames/oscilloscope        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "oscilloscope".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A single green phosphor beam on a dark graticule, brighter where it slows down, with a fading afterglow.
Motion: The beam is always moving; pictures are loops of it. Morph from sine to Lissajous to drawing by blending the signal.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #58 Transonic telephoto
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Oscilloscope Math
- Cutline style library: #62 Podcast audiogram

The code in this folder was written for this atlas. Nothing was copied from the sources above.
