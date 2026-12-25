# Thangka scroll

`thangka` · Culture

![Thangka scroll](poster.jpg)

**Look.** Mineral blue, malachite green and vermilion on primed cotton: curling clouds, layered snow peaks and a gold wheel on a lotus between two deer, in a dark silk brocade frame.

**Motion.** A charcoal grid and outline come first. Flat colour fills from the sky down, shading deepens each cloud, and gold line goes on last, then a butter lamp moves across it.

**Good for.** Himalayan travel, monasteries, meditation, prayer, Losar, slow and quiet stories.

**From.** Ladakh, Sikkim and the Himachal valleys.

**Note.** A thangka is a sacred object and its deities follow strict proportions, so this style draws the wheel, deer, lotus and landscape and leaves deities out. If your story needs one, work from a trained painter's drawing.

**Palette.** `#171d34` `#345763` `#688874` `#7e4d20` `#b7b2a0` `#de9546` `#ac6e32`

## Render it

```sh
node engine/render.mjs thangka --out thangka.mp4                       # 1280x720
node engine/render.mjs thangka --w 1080 --h 1920 --out thangka_reel.mp4  # vertical
node engine/render.mjs thangka --still 1,2,3 --out frames/thangka        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "thangka".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Mineral blue, malachite green and vermilion on primed cotton: curling clouds, layered snow peaks and a gold wheel on a lotus between two deer, in a dark silk brocade frame.
Motion: A charcoal grid and outline come first. Flat colour fills from the sky down, shading deepens each cloud, and gold line goes on last, then a butter lamp moves across it.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
