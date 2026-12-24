# Knitted wool

`knit` · Textile

![Knitted wool](poster.jpg)

**Look.** Fair Isle knitting: rows of V stitches in fuzzy yarn, pattern bands above and below, the picture snapped to the stitch grid.

**Motion.** Knit upward row by row from the bottom edge. Then let the cloth stretch and relax once.

**Good for.** Winter, home, gifts, cosy seasonal posts.

**Palette.** `#182937` `#672423` `#af3e37` `#97887c` `#6c5d55` `#b9af9e` `#ded3be`

## Render it

```sh
node engine/render.mjs knit --out knit.mp4                       # 1280x720
node engine/render.mjs knit --w 1080 --h 1920 --out knit_reel.mp4  # vertical
node engine/render.mjs knit --still 1,2,3 --out frames/knit        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "knit".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Fair Isle knitting: rows of V stitches in fuzzy yarn, pattern bands above and below, the picture snapped to the stitch grid.
Motion: Knit upward row by row from the bottom edge. Then let the cloth stretch and relax once.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #10 Cable-knit relief, #24 Fore-edge surfing, #293 Korean jogakbo

The code in this folder was written for this atlas. Nothing was copied from the sources above.
