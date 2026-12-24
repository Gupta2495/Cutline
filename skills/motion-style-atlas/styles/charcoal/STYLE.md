# Charcoal smudge

`charcoal` · Paint

![Charcoal smudge](poster.jpg)

**Look.** Soft black charcoal dragged over toothy paper, thumb-smudged shadows and highlights lifted out with an eraser.

**Motion.** Redraw on threes and leave ghosts of the last frame behind the new one, so movement carries its own smear.

**Good for.** Memory, grief, struggle, documentary portraits.

**Palette.** `#e7dfcf` `#d5cec0` `#bcb6aa` `#2a2826` `#9c978d` `#4b4844` `#736f68`

## Render it

```sh
node engine/render.mjs charcoal --out charcoal.mp4                       # 1280x720
node engine/render.mjs charcoal --w 1080 --h 1920 --out charcoal_reel.mp4  # vertical
node engine/render.mjs charcoal --still 1,2,3 --out frames/charcoal        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "charcoal".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Soft black charcoal dragged over toothy paper, thumb-smudged shadows and highlights lifted out with an eraser.
Motion: Redraw on threes and leave ghosts of the last frame behind the new one, so movement carries its own smear.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #109 Rubbed charcoal, #193 Three chalks on grey, #200 Burnished graphite, #214 Chisel charcoal
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Charcoal smudge

The code in this folder was written for this atlas. Nothing was copied from the sources above.
