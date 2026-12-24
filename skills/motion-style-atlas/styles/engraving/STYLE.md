# Copperplate engraving

`engraving` · Print

![Copperplate engraving](poster.jpg)

**Look.** Fine black lines that swell and thin to make tone, cross-hatched in the shadows, on cream plate paper like an old natural-history book.

**Motion.** Let the lines grow from the darkest areas outward, then hold still. Movement comes from a slow push-in, never from wobble.

**Good for.** History, science, currency and heritage branding.

**Palette.** `#eae1d0` `#857e74` `#2a2421` `#5c564f` `#a49d90` `#beb6a8` `#3e3833`

## Render it

```sh
node engine/render.mjs engraving --out engraving.mp4                       # 1280x720
node engine/render.mjs engraving --w 1080 --h 1920 --out engraving_reel.mp4  # vertical
node engine/render.mjs engraving --still 1,2,3 --out frames/engraving        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.title "Elephas maximus"`, `--text.sub "PLATE XII"`, `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "engraving".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Fine black lines that swell and thin to make tone, cross-hatched in the shadows, on cream plate paper like an old natural-history book.
Motion: Let the lines grow from the darkest areas outward, then hold still. Movement comes from a slow push-in, never from wobble.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #221 Swell cut engraving, #242 Roulette engraving, #228 Drypoint burr
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Copperplate Engraving
- Cutline style library: #122 Vintage sketch
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Botanical ink engraving

The code in this folder was written for this atlas. Nothing was copied from the sources above.
