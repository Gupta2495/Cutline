# Kantha running stitch

`kantha` · Culture

![Kantha running stitch](poster.jpg)

**Look.** Soft worn white cotton covered in tiny running stitches that echo outward in rings, so the cloth puckers into waves. Simple birds, fish and a lotus are filled with coloured thread from old sari borders.

**Motion.** A needle dips and rises along each line, dash by dash. Outlines come first, then echo rings spread through the empty cloth like water.

**Good for.** Bengal, mothers and memory, recycling, lullabies, gentle family stories.

**From.** Bengal.

**Palette.** `#c4b59d` `#eddbbe` `#9d9381` `#5b6d6b` `#b52b30` `#98644a` `#cb8d28`

## Render it

```sh
node engine/render.mjs kantha --out kantha.mp4                       # 1280x720
node engine/render.mjs kantha --w 1080 --h 1920 --out kantha_reel.mp4  # vertical
node engine/render.mjs kantha --still 1,2,3 --out frames/kantha        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "kantha".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Soft worn white cotton covered in tiny running stitches that echo outward in rings, so the cloth puckers into waves. Simple birds, fish and a lotus are filled with coloured thread from old sari borders.
Motion: A needle dips and rises along each line, dash by dash. Outlines come first, then echo rings spread through the empty cloth like water.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
