# Molecular motion

`molecule` · Science

![Molecular motion](poster.jpg)

**Look.** Glossy balls and sticks in clear colours on a pale lab ground, with soft shadows, labels in plain type and gentle vibration.

**Motion.** Everything jitters a little, always. Bonds stretch before they break; new bonds snap with a flash and settle.

**Good for.** Chemistry, medicine, food, materials.

**Palette.** `#d7e2eb` `#e7eef4` `#c1ccd6` `#b92b23` `#e74b3d` `#f37c6b` `#283b4f`

## Render it

```sh
node engine/render.mjs molecule --out molecule.mp4                       # 1280x720
node engine/render.mjs molecule --w 1080 --h 1920 --out molecule_reel.mp4  # vertical
node engine/render.mjs molecule --still 1,2,3 --out frames/molecule        # check frames first
```

Change it without touching code: `--text.a "2 H₂ + O₂"`, `--text.b "2 H₂O"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "molecule".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Glossy balls and sticks in clear colours on a pale lab ground, with soft shadows, labels in plain type and gentle vibration.
Motion: Everything jitters a little, always. Bonds stretch before they break; new bonds snap with a flash and settle.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #259 Granular force chains, #455 Hydraulic jump relief
- Cutline style library: #110 Glow atom, #72 Science diagram
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Molecular motion graphic

The code in this folder was written for this atlas. Nothing was copied from the sources above.
