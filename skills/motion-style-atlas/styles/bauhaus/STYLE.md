# Bauhaus shapes

`bauhaus` · Graphic

![Bauhaus shapes](poster.jpg)

**Look.** Circles, quarter arcs, bars and squares in red, blue, yellow and black on cream, tiled so shapes read across tile edges.

**Motion.** Each tile turns 90° at a time in a wave, so the pattern keeps re-forming new figures. Snap, hold, snap.

**Good for.** Brand idents, loops, title cards, music.

**Palette.** `#ede2cf` `#1d4ea0` `#dd422b` `#edb21f` `#141414` `#bc8970` `#7a5850`

## Render it

```sh
node engine/render.mjs bauhaus --out bauhaus.mp4                       # 1280x720
node engine/render.mjs bauhaus --w 1080 --h 1920 --out bauhaus_reel.mp4  # vertical
node engine/render.mjs bauhaus --still 1,2,3 --out frames/bauhaus        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "bauhaus".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Circles, quarter arcs, bars and squares in red, blue, yellow and black on cream, tiled so shapes read across tile edges.
Motion: Each tile turns 90° at a time in a wave, so the pattern keeps re-forming new figures. Snap, hold, snap.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #113 Bauhaus, #372 Racquet string graphics
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Bauhaus Shapes
- Cutline style library: #4 Bauhaus geometric

The code in this folder was written for this atlas. Nothing was copied from the sources above.
