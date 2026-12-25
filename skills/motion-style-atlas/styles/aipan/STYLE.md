# Aipan (Kumaon)

`aipan` · Culture

![Aipan (Kumaon)](poster.jpg)

**Look.** White rice paste on a smooth deep red geru floor: a seat of nested stars and lotus petals, dots, vasudhara drips and a row of tiny Lakshmi footprints.

**Motion.** Fingers trail wet paste from the centre outward, dots last. The paste starts watery and turns bright as it dries, and footprints walk in at the end.

**Good for.** Uttarakhand, Diwali, home blessings, welcome scenes, invitations.

**From.** Kumaon, Uttarakhand.

**Palette.** `#7a1d0f` `#63170c` `#874d41` `#cfc4b7` `#e5ddcf` `#b99d8f` `#9d766a`

## Render it

```sh
node engine/render.mjs aipan --out aipan.mp4                       # 1280x720
node engine/render.mjs aipan --w 1080 --h 1920 --out aipan_reel.mp4  # vertical
node engine/render.mjs aipan --still 1,2,3 --out frames/aipan        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "aipan".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: White rice paste on a smooth deep red geru floor: a seat of nested stars and lotus petals, dots, vasudhara drips and a row of tiny Lakshmi footprints.
Motion: Fingers trail wet paste from the centre outward, dots last. The paste starts watery and turns bright as it dries, and footprints walk in at the end.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
