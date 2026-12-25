# Bandhani tie-dye

`bandhani` · Culture

![Bandhani tie-dye](poster.jpg)

**Look.** Thousands of tiny square-ish rings, yellow and white with a dark dot inside, drawing elephants, flowers and big medallions on crimson silk that stays puckered from the knots.

**Motion.** The cloth starts knotted and tight. Thread is pulled, knots snap open in a wave with a small bounce, and the silk relaxes and ripples.

**Good for.** Gujarat and Rajasthan weddings, festivals, reveals, sari and fashion films.

**From.** Gujarat and Rajasthan.

**Palette.** `#8e0612` `#ab1124` `#9a5659` `#a8908b` `#ba9e28` `#9d5913` `#c1bab5`

## Render it

```sh
node engine/render.mjs bandhani --out bandhani.mp4                       # 1280x720
node engine/render.mjs bandhani --w 1080 --h 1920 --out bandhani_reel.mp4  # vertical
node engine/render.mjs bandhani --still 1,2,3 --out frames/bandhani        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "bandhani".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Thousands of tiny square-ish rings, yellow and white with a dark dot inside, drawing elephants, flowers and big medallions on crimson silk that stays puckered from the knots.
Motion: The cloth starts knotted and tight. Thread is pulled, knots snap open in a wave with a small bounce, and the silk relaxes and ripples.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
