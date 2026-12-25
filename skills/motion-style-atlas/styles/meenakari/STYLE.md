# Meenakari enamel

`meenakari` · Culture

![Meenakari enamel](poster.jpg)

**Look.** Glassy ruby red, leaf green, deep blue and milk white pooled between thin gold walls: parrots, flowers and a petal medallion, with engraved gold glowing through the colour.

**Motion.** A graver cuts the bare gold. White goes in and is fired, then blue, then green, and red last because it can take the least heat. Each firing glows orange, then clears to glass.

**Good for.** Jewellery, weddings, Rajasthan stories, luxury products, festive titles, craft films.

**From.** Jaipur, Rajasthan and Varanasi, Uttar Pradesh.

**Palette.** `#917538` `#aa0306` `#a49877` `#c1beba` `#0a7f30` `#2b8d85` `#102a89`

## Render it

```sh
node engine/render.mjs meenakari --out meenakari.mp4                       # 1280x720
node engine/render.mjs meenakari --w 1080 --h 1920 --out meenakari_reel.mp4  # vertical
node engine/render.mjs meenakari --still 1,2,3 --out frames/meenakari        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "meenakari".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Glassy ruby red, leaf green, deep blue and milk white pooled between thin gold walls: parrots, flowers and a petal medallion, with engraved gold glowing through the colour.
Motion: A graver cuts the bare gold. White goes in and is fired, then blue, then green, and red last because it can take the least heat. Each firing glows orange, then clears to glass.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
