# Wool felt

`felt` · Textile

![Wool felt](poster.jpg)

**Look.** Soft wool shapes with fuzzy edges and tangled fibres, stacked on a felt sheet and tacked down with running stitches.

**Motion.** Animate at 12 fps. Pieces drop in with a small squash, then the fuzz trembles between frames.

**Good for.** Preschool, lullabies, cosy product stories.

**Palette.** `#95b3b8` `#799396` `#647f52` `#bad2d1` `#485738` `#ac4c39` `#cea343`

## Render it

```sh
node engine/render.mjs felt --out felt.mp4                       # 1280x720
node engine/render.mjs felt --w 1080 --h 1920 --out felt_reel.mp4  # vertical
node engine/render.mjs felt --still 1,2,3 --out frames/felt        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "felt".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Soft wool shapes with fuzzy edges and tangled fibres, stacked on a felt sheet and tacked down with running stitches.
Motion: Animate at 12 fps. Pieces drop in with a small squash, then the fuzz trembles between frames.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #419 Needle-felt stop motion, #37 Sheared mohair marionettes, #135 The comb of winter

The code in this folder was written for this atlas. Nothing was copied from the sources above.
