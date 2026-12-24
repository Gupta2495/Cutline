# Coloured pencil

`colored-pencil` · Paint

![Coloured pencil](poster.jpg)

**Look.** Waxy pencil strokes layered in two directions, a darker pencil line at the edges, and white paper tooth sparkling through.

**Motion.** Hatch each area in along the stroke direction, light colours first, darker layer second.

**Good for.** Nature facts, school science, gentle explainers.

**Palette.** `#f6f6f3` `#447ea6` `#6b7451` `#9ab9c9` `#494532` `#9ba180` `#c56248`

## Render it

```sh
node engine/render.mjs colored-pencil --out colored-pencil.mp4                       # 1280x720
node engine/render.mjs colored-pencil --w 1080 --h 1920 --out colored-pencil_reel.mp4  # vertical
node engine/render.mjs colored-pencil --still 1,2,3 --out frames/colored-pencil        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "colored-pencil".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Waxy pencil strokes layered in two directions, a darker pencil line at the edges, and white paper tooth sparkling through.
Motion: Hatch each area in along the stroke direction, light colours first, darker layer second.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #193 Three chalks on grey
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Colored-Pencil Science Illustration, Crayon World 3D

The code in this folder was written for this atlas. Nothing was copied from the sources above.
