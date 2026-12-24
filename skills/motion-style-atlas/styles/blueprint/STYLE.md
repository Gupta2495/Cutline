# Blueprint

`blueprint` · Data

![Blueprint](poster.jpg)

**Look.** Thin white construction lines on saturated blue, with grid, centre lines, dimension arrows and a title block.

**Motion.** Construct it: axes, then outline, then detail, then dimensions that count up. Pull parts out along their axis to explain.

**Good for.** Engineering, inventions, buildings, plans.

**Palette.** `#1749a3` `#1a4eaf` `#2f63bf` `#b8cceb` `#6088cb` `#e4effb` `#80a0d7`

## Render it

```sh
node engine/render.mjs blueprint --out blueprint.mp4                       # 1280x720
node engine/render.mjs blueprint --w 1080 --h 1920 --out blueprint_reel.mp4  # vertical
node engine/render.mjs blueprint --still 1,2,3 --out frames/blueprint        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.title "THREE-WHEELER, SIDE ELEVATION"`, `--text.no "DWG 014 / REV C"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "blueprint".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Thin white construction lines on saturated blue, with grid, centre lines, dimension arrows and a title block.
Motion: Construct it: axes, then outline, then detail, then dimensions that count up. Pull parts out along their axis to explain.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #526 Engineering blueprint, #525 Hidden-line instruction drawing, #245 Inside-out pipe drawing
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Blueprint, Engineering Briefing Board
- Cutline style library: #24 Blueprint, #141 Leonardo codex
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Blueprint cutaway, Orthographic drafting

The code in this folder was written for this atlas. Nothing was copied from the sources above.
