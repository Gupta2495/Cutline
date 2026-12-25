# Parchin kari stone inlay

`pietra-dura` · Culture

![Parchin kari stone inlay](poster.jpg)

**Look.** Milky white marble with grey veins, inlaid with thin slices of real stone: lapis, malachite, carnelian, jasper and mother of pearl, in tulips, irises and scrolling stems with a cusped border.

**Motion.** Grooves are cut first as faint shadows. Each stone slides in and seats with a tiny settle, then the slab is polished and evening light glows through the marble and the carnelian.

**Good for.** Agra and Mughal gardens, weddings, hotels, jewellery, calm premium titles.

**From.** Agra, Uttar Pradesh.

**Palette.** `#cfbeaf` `#a59f9f` `#0c1121` `#3a5047` `#9a3414` `#b38043` `#e04412`

## Render it

```sh
node engine/render.mjs pietra-dura --out pietra-dura.mp4                       # 1280x720
node engine/render.mjs pietra-dura --w 1080 --h 1920 --out pietra-dura_reel.mp4  # vertical
node engine/render.mjs pietra-dura --still 1,2,3 --out frames/pietra-dura        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "pietra-dura".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Milky white marble with grey veins, inlaid with thin slices of real stone: lapis, malachite, carnelian, jasper and mother of pearl, in tulips, irises and scrolling stems with a cusped border.
Motion: Grooves are cut first as faint shadows. Each stone slides in and seats with a tiny settle, then the slab is polished and evening light glows through the marble and the carnelian.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
