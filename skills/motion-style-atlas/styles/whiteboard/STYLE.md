# Whiteboard explainer

`whiteboard` · Sketch

![Whiteboard explainer](poster.jpg)

**Look.** Black marker with one or two accent colours on glossy white, slightly uneven strokes, half-erased ghosts, simple icons.

**Motion.** The pen never stops while the voice talks. Draw an icon in the time it takes to say its name, then an arrow to the next.

**Good for.** Explainers, training, pitches.

**Palette.** `#f9fafa` `#272a2f` `#da473c` `#cbcdd7` `#a2acb8` `#5f6265` `#4d8cd9`

## Render it

```sh
node engine/render.mjs whiteboard --out whiteboard.mp4                       # 1280x720
node engine/render.mjs whiteboard --w 1080 --h 1920 --out whiteboard_reel.mp4  # vertical
node engine/render.mjs whiteboard --still 1,2,3 --out frames/whiteboard        # check frames first
```

Change it without touching code: `--text.a "rain"`, `--text.b "roof"`, `--text.c "tank"`, `--text.d "save it for summer"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "whiteboard".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Black marker with one or two accent colours on glossy white, slightly uneven strokes, half-erased ghosts, simple icons.
Motion: The pen never stops while the voice talks. Draw an icon in the time it takes to say its name, then an arrow to the next.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #95 White correction pen, #617 Industrial design marker sketch
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Whiteboard Explainer, Marker on Paper, Tablet Sketch Explainer
- Cinetic (MIT): Marker on grid
- Cutline style library: #21 Whiteboard sketch

The code in this folder was written for this atlas. Nothing was copied from the sources above.
