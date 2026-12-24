# Pictogram statistics

`pictogram` · Data

![Pictogram statistics](poster.jpg)

**Look.** Rows of identical signage figures on a flat ground; quantity is shown by repeating the sign, never by stretching it.

**Motion.** Stamp the row, then change only the ones that matter, one tick each. Let the counter follow the figures.

**Good for.** Statistics, public information, social issues.

**Palette.** `#f3e9d2` `#d9412b` `#b8ad94` `#202b44` `#7b7d82` `#2f7de0` `#e5937c`

## Render it

```sh
node engine/render.mjs pictogram --out pictogram.mp4                       # 1280x720
node engine/render.mjs pictogram --w 1080 --h 1920 --out pictogram_reel.mp4  # vertical
node engine/render.mjs pictogram --still 1,2,3 --out frames/pictogram        # check frames first
```

Change it without touching code: `--text.title "7 of 10 households"`, `--text.sub "now cook with gas"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "pictogram".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Rows of identical signage figures on a flat ground; quantity is shown by repeating the sign, never by stretching it.
Motion: Stamp the row, then change only the ones that matter, one tick each. Let the counter follow the figures.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #92 Sunshade pictograms, #624 Isotype pictorial statistics, #629 Wayfinding pictograms
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Pictogram Motion
- Cutline style library: #19 Pictogram isotype, #35 Stick figures
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Animated pictograms

The code in this folder was written for this atlas. Nothing was copied from the sources above.
