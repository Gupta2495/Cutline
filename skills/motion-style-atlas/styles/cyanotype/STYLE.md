# Cyanotype sun print

`cyanotype` · Print

![Cyanotype sun print](poster.jpg)

**Look.** White and pale-blue silhouettes in deep Prussian blue, with a brushed emulsion edge and faint fibres where the sun leaked under the leaf.

**Motion.** Expose the print: the sheet begins pale green, washes to blue, and the subject lifts away leaving its white shadow.

**Good for.** Botanical, memory and slow craft pieces.

**Palette.** `#052655` `#072e5f` `#e9ebe4` `#b3bec3` `#506987` `#2c4a71` `#8092a4`

## Render it

```sh
node engine/render.mjs cyanotype --out cyanotype.mp4                       # 1280x720
node engine/render.mjs cyanotype --w 1080 --h 1920 --out cyanotype_reel.mp4  # vertical
node engine/render.mjs cyanotype --still 1,2,3 --out frames/cyanotype        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "cyanotype".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: White and pale-blue silhouettes in deep Prussian blue, with a brushed emulsion edge and faint fibres where the sun leaked under the leaf.
Motion: Expose the print: the sheet begins pale green, washes to blue, and the subject lifts away leaving its white shadow.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #541 Botanical cyanotype, #131 Laundry negative
- Cutline style library: #139 Cyanotype

The code in this folder was written for this atlas. Nothing was copied from the sources above.
