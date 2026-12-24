# Watercolour wash

`watercolor` · Paint

![Watercolour wash](poster.jpg)

**Look.** Transparent washes on cold-press paper. Pigment pools at the edges, blooms where it was wet, and leaves slivers of white paper between shapes.

**Motion.** Washes spread outward from the middle of each shape and dry lighter. Work back to front, sky first; keep the camera still.

**Good for.** Storybooks, travel, monsoon, gentle narration.

**Palette.** `#e6d2b1` `#75a0a7` `#f4f0e8` `#d47a45` `#a95530` `#d19f7a` `#4c3d3e`

## Render it

```sh
node engine/render.mjs watercolor --out watercolor.mp4                       # 1280x720
node engine/render.mjs watercolor --w 1080 --h 1920 --out watercolor_reel.mp4  # vertical
node engine/render.mjs watercolor --still 1,2,3 --out frames/watercolor        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, water, water2, main).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "watercolor".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Transparent washes on cold-press paper. Pigment pools at the edges, blooms where it was wet, and leaves slivers of white paper between shapes.
Motion: Washes spread outward from the middle of each shape and dry lighter. Work back to front, sky first; keep the camera still.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #115 Watercolour storybook animation, #165 Watercolour backruns, #438 Expanding penumbra wash, #515 Colour Field soak-stain
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Watercolor Brush, Urban Sketch · Pen & Wash
- Cutline style library: #39 Storybook, #136 Watercolour wash

The code in this folder was written for this atlas. Nothing was copied from the sources above.
