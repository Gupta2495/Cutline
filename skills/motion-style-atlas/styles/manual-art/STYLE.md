# Instruction manual

`manual-art` · Data

![Instruction manual](poster.jpg)

**Look.** Even black outlines on white, no shading, numbered steps, a cheerful featureless person, big arrows and crossed-out mistakes.

**Motion.** One action per step. The arrow moves first, the part follows, a tick confirms. Mistakes get a shake and a cross.

**Good for.** How-to, DIY, safety, jokes about furniture.

**Palette.** `#ffffff` `#131313` `#373737` `#d2d2d2` `#818181` `#5d5d5d` `#adadad`

## Render it

```sh
node engine/render.mjs manual-art --out manual-art.mp4                       # 1280x720
node engine/render.mjs manual-art --w 1080 --h 1920 --out manual-art_reel.mp4  # vertical
node engine/render.mjs manual-art --still 1,2,3 --out frames/manual-art        # check frames first
```

Change it without touching code: `--text.n "1x"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "manual-art".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Even black outlines on white, no shading, numbered steps, a cheerful featureless person, big arrows and crossed-out mistakes.
Motion: One action per step. The arrow moves first, the part follows, a tick confirms. Mistakes get a shake and a cross.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #525 Hidden-line instruction drawing
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Instruction Manual Art, Line-Art Cutaway
- Cutline style library: #29 Step-by-step

The code in this folder was written for this atlas. Nothing was copied from the sources above.
