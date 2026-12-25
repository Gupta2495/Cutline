# Tanjore gold relief

`tanjore` · Culture

![Tanjore gold relief](poster.jpg)

**Look.** Thick gold foil over raised plaster work, set with red and green stones and pearls, around flat jewel-coloured forms under a carved arch and curtains.

**Motion.** Plaster rises first, then foil is laid and pressed so the pattern comes through. After that only the light moves, sliding over the gold and sparking in the stones.

**Good for.** Festivals, wedding invitations, jewellery, devotional intros, luxury titles.

**From.** Thanjavur, Tamil Nadu.

**Palette.** `#9e802c` `#74101b` `#158a69` `#155b86` `#baa57a` `#0c6d4a` `#b72344`

## Render it

```sh
node engine/render.mjs tanjore --out tanjore.mp4                       # 1280x720
node engine/render.mjs tanjore --w 1080 --h 1920 --out tanjore_reel.mp4  # vertical
node engine/render.mjs tanjore --still 1,2,3 --out frames/tanjore        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "tanjore".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Thick gold foil over raised plaster work, set with red and green stones and pearls, around flat jewel-coloured forms under a carved arch and curtains.
Motion: Plaster rises first, then foil is laid and pressed so the pattern comes through. After that only the light moves, sliding over the gold and sparking in the stones.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
