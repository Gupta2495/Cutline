# Constructivist poster

`constructivist` · Graphic

![Constructivist poster](poster.jpg)

**Look.** Red, black and paper. Everything sits on a hard diagonal, with a wedge, halftone cut-out and stacked block letters.

**Motion.** Slam planes in along the diagonal like machine parts, one per beat, then drive the whole frame forward with a jolt.

**Good for.** Manifestos, labour, sport, industry, bold hooks.

**Palette.** `#e5dac2` `#191613` `#cd2b20` `#595349` `#a78d7c` `#d7a793` `#7c1e16`

## Render it

```sh
node engine/render.mjs constructivist --out constructivist.mp4                       # 1280x720
node engine/render.mjs constructivist --w 1080 --h 1920 --out constructivist_reel.mp4  # vertical
node engine/render.mjs constructivist --still 1,2,3 --out frames/constructivist        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.a "FASTER"`, `--text.b "FORWARD"`, `--text.c "1928"`, `--pal.main "#c8321f"` (roles: main, main2, accent, accent2, dark, light).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "constructivist".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Red, black and paper. Everything sits on a hard diagonal, with a wedge, halftone cut-out and stacked block letters.
Motion: Slam planes in along the diagonal like machine parts, one per beat, then drive the whole frame forward with a jolt.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #127 Constructivism, #459 Suprematism
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Constructivist Montage

The code in this folder was written for this atlas. Nothing was copied from the sources above.
