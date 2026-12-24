# Moiré interference

`moire` · Light

![Moiré interference](poster.jpg)

**Look.** Two sets of fine regular lines in one or two inks; the picture is the interference between them, not the lines.

**Motion.** Move one layer a hair and the pattern sweeps. Keep the shift tiny and constant; the illusion does the travelling.

**Good for.** Music, science, tension, abstract loops, posters.

**Palette.** `#1e347c` `#1e1029` `#d23438` `#ddd0cb` `#782635` `#c28b92` `#656792`

## Render it

```sh
node engine/render.mjs moire --out moire.mp4                       # 1280x720
node engine/render.mjs moire --w 1080 --h 1920 --out moire_reel.mp4  # vertical
node engine/render.mjs moire --still 1,2,3 --out frames/moire        # check frames first
```

Change it without touching code: `--text.t "WAVE"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "moire".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Two sets of fine regular lines in one or two inks; the picture is the interference between them, not the lines.
Motion: Move one layer a hair and the pattern sweeps. Keep the shift tiny and constant; the illusion does the travelling.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #402 Landscapes inside jaws, #351 International Style glass architecture
- Cinetic (MIT): Optical and op-art

The code in this folder was written for this atlas. Nothing was copied from the sources above.
