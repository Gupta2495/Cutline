# Kolam

`kolam` · Culture

![Kolam](poster.jpg)

**Look.** Unbroken white lines of rice flour looping around a grid of dots on wet dark ground, perfectly symmetrical, with soft powder edges and a red kaavi band.

**Motion.** Dots drop first, then each line flows without lifting, curving round the dots until it meets its own start. Early light creeps over the step.

**Good for.** Tamil Nadu mornings, Pongal, patience, mathematics, rituals.

**From.** Tamil Nadu.

**Palette.** `#261a19` `#40271d` `#ecccb1` `#bca494` `#614e46` `#7b757d` `#9a7b62`

## Render it

```sh
node engine/render.mjs kolam --out kolam.mp4                       # 1280x720
node engine/render.mjs kolam --w 1080 --h 1920 --out kolam_reel.mp4  # vertical
node engine/render.mjs kolam --still 1,2,3 --out frames/kolam        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "kolam".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Unbroken white lines of rice flour looping around a grid of dots on wet dark ground, perfectly symmetrical, with soft powder edges and a red kaavi band.
Motion: Dots drop first, then each line flows without lifting, curving round the dots until it meets its own start. Early light creeps over the step.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
