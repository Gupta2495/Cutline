# Flow field

`flow-field` · Light

![Flow field](poster.jpg)

**Look.** Fine tapered strokes combed along a smooth invisible field, a limited palette, dense in the folds and bare in the calm.

**Motion.** Grow every line at the same speed from its seed. The field itself turns slowly so the whole surface leans.

**Good for.** Wind, migration, markets, music visuals.

**Palette.** `#e9e0cf` `#e7a767` `#8d9ea4` `#3c7086` `#17385c` `#de603a` `#84354a`

## Render it

```sh
node engine/render.mjs flow-field --out flow-field.mp4                       # 1280x720
node engine/render.mjs flow-field --w 1080 --h 1920 --out flow-field_reel.mp4  # vertical
node engine/render.mjs flow-field --still 1,2,3 --out frames/flow-field        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "flow-field".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Fine tapered strokes combed along a smooth invisible field, a limited palette, dense in the folds and bare in the calm.
Motion: Grow every line at the same speed from its seed. The field itself turns slowly so the whole surface leans.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #11 Slipstream basalt, #25 Solar flux filaments, #104 Flameworked glass calligraphy
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Flow-field Wind Lines
- Cinetic (MIT): Particle river
- Cutline style library: #52 Particle field
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Generative particle portrait

The code in this folder was written for this atlas. Nothing was copied from the sources above.
