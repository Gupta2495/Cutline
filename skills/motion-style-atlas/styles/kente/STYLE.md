# Kente strip weave

`kente` · Textile

![Kente strip weave](poster.jpg)

**Look.** Narrow silk strips side by side. Blocks of warp stripes alternate with dense geometric weft: steps, zigzags and checks in gold, green, red and black.

**Motion.** Each strip weaves itself upward row by row at its own pace, then the whole cloth ripples once.

**Good for.** Celebration, graduation, African stories, music, bold patterns.

**Palette.** `#1e1318` `#aa982b` `#7e7326` `#af3532` `#ccbc3b` `#613220` `#178c5c`

## Render it

```sh
node engine/render.mjs kente --out kente.mp4                       # 1280x720
node engine/render.mjs kente --w 1080 --h 1920 --out kente_reel.mp4  # vertical
node engine/render.mjs kente --still 1,2,3 --out frames/kente        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "kente".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Narrow silk strips side by side. Blocks of warp stripes alternate with dense geometric weft: steps, zigzags and checks in gold, green, red and black.
Motion: Each strip weaves itself upward row by row at its own pace, then the whole cloth ripples once.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #391 Ghanaian kente weaving

The code in this folder was written for this atlas. Nothing was copied from the sources above.
