# Ajrakh

`ajrakh` · Culture

![Ajrakh](poster.jpg)

**Look.** Deep indigo and madder red cotton printed on both sides with interlocking stars and medallions, white resist lines, black outlines and tiny dots, all on one strict grid.

**Motion.** Printed blocks land row by row in pale paste. The cloth sinks into the vat, comes up green, and turns blue in the air while red wakes in the wash.

**Good for.** Kutch and Barmer craft, slow fashion, desert nights, geometry, product backdrops.

**From.** Kutch, Gujarat and Barmer, Rajasthan.

**Palette.** `#0a112e` `#771411` `#97776d` `#695f60` `#b1a192` `#3b3c49` `#d4c5b1`

## Render it

```sh
node engine/render.mjs ajrakh --out ajrakh.mp4                       # 1280x720
node engine/render.mjs ajrakh --w 1080 --h 1920 --out ajrakh_reel.mp4  # vertical
node engine/render.mjs ajrakh --still 1,2,3 --out frames/ajrakh        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "ajrakh".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Deep indigo and madder red cotton printed on both sides with interlocking stars and medallions, white resist lines, black outlines and tiny dots, all on one strict grid.
Motion: Printed blocks land row by row in pale paste. The cloth sinks into the vat, comes up green, and turns blue in the air while red wakes in the wash.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
