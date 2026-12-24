# De Stijl grid

`de-stijl` · Graphic

![De Stijl grid](poster.jpg)

**Look.** Thick black bars divide a white field into unequal rectangles; only a few carry red, blue or yellow.

**Motion.** Slide the bars. Rectangles grow, starve and swap colour as the divisions move, never as separate objects.

**Good for.** Architecture, planning, loops, editorial openers.

**Palette.** `#e9e6dc` `#f1c516` `#1b3d90` `#131215` `#d4221e` `#504411` `#5d6063`

## Render it

```sh
node engine/render.mjs de-stijl --out de-stijl.mp4                       # 1280x720
node engine/render.mjs de-stijl --w 1080 --h 1920 --out de-stijl_reel.mp4  # vertical
node engine/render.mjs de-stijl --still 1,2,3 --out frames/de-stijl        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "de-stijl".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Thick black bars divide a white field into unequal rectangles; only a few carry red, blue or yellow.
Motion: Slide the bars. Rectangles grow, starve and swap colour as the divisions move, never as separate objects.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #120 De Stijl, #466 Precisionism
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Bauhaus Shapes

The code in this folder was written for this atlas. Nothing was copied from the sources above.
