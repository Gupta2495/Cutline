# Isometric infographic

`isometric` · Data

![Isometric infographic](poster.jpg)

**Look.** Little buildings, trucks and people at one fixed 30° angle, three-tone shading, no perspective, labels on short poles.

**Motion.** Buildings grow out of the plate one by one with a bounce; then traffic starts and never stops. The camera only slides.

**Good for.** Supply chains, cities, how a service works.

**Palette.** `#eee4d3` `#8fc17b` `#42444f` `#de6647` `#5d905c` `#80a1c9` `#dfaf8c`

## Render it

```sh
node engine/render.mjs isometric --out isometric.mp4                       # 1280x720
node engine/render.mjs isometric --w 1080 --h 1920 --out isometric_reel.mp4  # vertical
node engine/render.mjs isometric --still 1,2,3 --out frames/isometric        # check frames first
```

Change it without touching code: `--text.a "dairy"`, `--text.b "cold store"`, `--text.c "home"`, `--text.n "4 hours"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "isometric".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Little buildings, trucks and people at one fixed 30° angle, three-tone shading, no perspective, labels on short poles.
Motion: Buildings grow out of the plate one by one with a bounce; then traffic starts and never stops. The camera only slides.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #527 Isometric architectural cutaway, #535 Isometric pixel art
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Isometric Infographic, Isometric People Scene, Assembly-Line Diagram
- Cutline style library: #27 Isometric world
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Isometric logistics, Conveyor perspective
- Library: Anatomy (lead)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
