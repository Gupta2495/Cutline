# Layered paper cut-out

`papercut-layers` · Paper

![Layered paper cut-out](poster.jpg)

**Look.** Coloured card cut by hand and stacked with spacers, so each layer throws a soft shadow on the one behind.

**Motion.** Slide layers on from the edges like stage flats, overshoot a little, then drift the camera sideways for parallax.

**Good for.** Folk stories, explainers, kids, brand films.

**Palette.** `#f4dcaf` `#406b5a` `#6b7fad` `#e3ae86` `#dc5951` `#f4b73b` `#fbf9f2`

## Render it

```sh
node engine/render.mjs papercut-layers --out papercut-layers.mp4                       # 1280x720
node engine/render.mjs papercut-layers --w 1080 --h 1920 --out papercut-layers_reel.mp4  # vertical
node engine/render.mjs papercut-layers --still 1,2,3 --out frames/papercut-layers        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, main, main2, accent).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "papercut-layers".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Coloured card cut by hand and stacked with spacers, so each layer throws a soft shadow on the one behind.
Motion: Slide layers on from the edges like stage flats, overshoot a little, then drift the camera sideways for parallax.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #35 Cane and candlelight, #90 Porcelain lithophane grotto, #426 Dimensional paper animation, #152 Breakaway paper, #461 False-depth peepshow
- Cinetic (MIT): Paper collage
- Cutline style library: #23 Paper cut-out, #98 Stop-motion collage
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Paper cut-out, Cut-paper collage

The code in this folder was written for this atlas. Nothing was copied from the sources above.
