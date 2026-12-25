# Bidri silver inlay

`bidri` · Culture

![Bidri silver inlay](poster.jpg)

**Look.** Satin jet-black metal with bright silver set flush into it: poppies, curling vines and a leaf border, sharp as ink, with soft moving reflections.

**Motion.** A chisel cuts grey metal, silver wire is hammered in line by line, then dark soil paste is wiped across and the ground turns black while the silver stays bright.

**Good for.** Deccan stories, premium products, night titles, awards, before and after reveals.

**From.** Bidar, Karnataka.

**Palette.** `#06060a` `#48494d` `#9fa2a8` `#6d6f74` `#b9bcc2` `#85878d` `#212226`

## Render it

```sh
node engine/render.mjs bidri --out bidri.mp4                       # 1280x720
node engine/render.mjs bidri --w 1080 --h 1920 --out bidri_reel.mp4  # vertical
node engine/render.mjs bidri --still 1,2,3 --out frames/bidri        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "bidri".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Satin jet-black metal with bright silver set flush into it: poppies, curling vines and a leaf border, sharp as ink, with soft moving reflections.
Motion: A chisel cuts grey metal, silver wire is hammered in line by line, then dark soil paste is wiped across and the ground turns black while the silver stays bright.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
