# Slit-scan corridor

`slit-scan` · Light

![Slit-scan corridor](poster.jpg)

**Look.** Two walls of streaked coloured light rushing out of a vanishing line, sharp at the centre, smeared at the edges.

**Motion.** Constant acceleration toward the viewer, no cuts. Change palette every few seconds, not the direction.

**Good for.** Time travel, altered states, title openers, drops.

**Palette.** `#b0b45c` `#855762` `#879e95` `#1c99a9` `#3d4328` `#193b90` `#c4d4bb`

## Render it

```sh
node engine/render.mjs slit-scan --out slit-scan.mp4                       # 1280x720
node engine/render.mjs slit-scan --w 1080 --h 1920 --out slit-scan_reel.mp4  # vertical
node engine/render.mjs slit-scan --still 1,2,3 --out frames/slit-scan        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "slit-scan".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Two walls of streaked coloured light rushing out of a vanishing line, sharp at the centre, smeared at the edges.
Motion: Constant acceleration toward the viewer, no cuts. Change palette every few seconds, not the direction.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #295 Electrophoretic luggage tags, #402 Landscapes inside jaws

The code in this folder was written for this atlas. Nothing was copied from the sources above.
