# Rangoli

`rangoli` · Culture

![Rangoli](poster.jpg)

**Look.** Loose coloured powder on a dark floor, seen from directly above, with soft grain edges, white dotted outlines and lit diyas around the rim.

**Motion.** Grow in rings from the centre with everything mirrored. Powder falls and settles; diyas light one by one at the end.

**Good for.** Diwali, Pongal, weddings, greetings, countdowns.

**Palette.** `#211615` `#c5943a` `#2aa397` `#c0b59c` `#4b251c` `#b77394` `#98287f`

## Render it

```sh
node engine/render.mjs rangoli --out rangoli.mp4                       # 1280x720
node engine/render.mjs rangoli --w 1080 --h 1920 --out rangoli_reel.mp4  # vertical
node engine/render.mjs rangoli --still 1,2,3 --out frames/rangoli        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "rangoli".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Loose coloured powder on a dark floor, seen from directly above, with soft grain edges, white dotted outlines and lit diyas around the rim.
Motion: Grow in rings from the centre with everything mirrored. Powder falls and settles; diyas light one by one at the end.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #335 Islamic geometric pattern
- Cutline style library: #91 Rangoli mandala, #99 Devotional diya

The code in this folder was written for this atlas. Nothing was copied from the sources above.
