# Gallery walk-through

`gallery-walk` · 3D

![Gallery walk-through](poster.jpg)

**Look.** White walls, polished floor with soft reflection, framed pictures under their own lamps, one bench, long perspective.

**Motion.** Walk, turn the head to a picture, walk on. One continuous camera path with a step rhythm, no cuts.

**Good for.** Portfolios, year reviews, school events, photo stories.

**Palette.** `#e2ddd3` `#c2bbb0` `#8e9286` `#7c5d4e` `#282526` `#902619` `#ffbc7e`

## Render it

```sh
node engine/render.mjs gallery-walk --out gallery-walk.mp4                       # 1280x720
node engine/render.mjs gallery-walk --w 1080 --h 1920 --out gallery-walk_reel.mp4  # vertical
node engine/render.mjs gallery-walk --still 1,2,3 --out frames/gallery-walk        # check frames first
```

Change it without touching code: `--text.a "Rooms we remember"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "gallery-walk".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: White walls, polished floor with soft reflection, framed pictures under their own lamps, one bench, long perspective.
Motion: Walk, turn the head to a picture, walk on. One continuous camera path with a step rhythm, no cuts.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Cinetic (MIT): 3D gallery
- Cutline style library: #48 Polaroid scrapbook, #130 Storytime reaction
- Library: three.js r162 (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
