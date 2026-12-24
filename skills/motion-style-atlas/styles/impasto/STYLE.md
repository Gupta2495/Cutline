# Impasto oil

`impasto` · Paint

![Impasto oil](poster.jpg)

**Look.** Thick oil strokes laid side by side, following the form, with bristle ridges catching light from the upper left.

**Motion.** Repaint on threes (8 fps) so strokes shimmer in place. Let the sky swirl slowly while solid forms hold.

**Good for.** Emotional history, poetry, sunrise and storm scenes.

**Palette.** `#f0cd6b` `#c6a752` `#82883c` `#bb4334` `#658ba4` `#46393c` `#daddd0`

## Render it

```sh
node engine/render.mjs impasto --out impasto.mp4                       # 1280x720
node engine/render.mjs impasto --w 1080 --h 1920 --out impasto_reel.mp4  # vertical
node engine/render.mjs impasto --still 1,2,3 --out frames/impasto        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, main, main2, accent).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "impasto".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Thick oil strokes laid side by side, following the form, with bristle ridges catching light from the upper left.
Motion: Repaint on threes (8 fps) so strokes shimmer in place. Let the sky swirl slowly while solid forms hold.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #8 Sunlit impasto, #116 Palette knife swipes, #249 Impressionism, #263 Post-Impressionism, #577 Sculptural encaustic painting
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Impasto Oil Painting
- Cutline style library: #133 Living painting

The code in this folder was written for this atlas. Nothing was copied from the sources above.
