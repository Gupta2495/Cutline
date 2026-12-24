# Spreadsheet film

`spreadsheet` · Screen

![Spreadsheet film](poster.jpg)

**Look.** A plain worksheet, grey gridlines, a formula bar, and a picture painted entirely by cell colours.

**Motion.** Only do what a spreadsheet can: select, fill, sort, resize, type. The joke lands when the zoom reveals the image.

**Good for.** Work humour, finance, data confessions.

**Palette.** `#fad7a2` `#fafaf8` `#cf6c3c` `#4c91a8` `#b18ea3` `#147944` `#4f2e3d`

## Render it

```sh
node engine/render.mjs spreadsheet --out spreadsheet.mp4                       # 1280x720
node engine/render.mjs spreadsheet --w 1080 --h 1920 --out spreadsheet_reel.mp4  # vertical
node engine/render.mjs spreadsheet --still 1,2,3 --out frames/spreadsheet        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.f "=SUNSET(B2:Z18)"`, `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, water, water2, main).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "spreadsheet".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A plain worksheet, grey gridlines, a formula bar, and a picture painted entirely by cell colours.
Motion: Only do what a spreadsheet can: select, fill, sort, resize, type. The joke lands when the zoom reveals the image.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Spreadsheet Film
- Cutline style library: #53 Terminal typing

The code in this folder was written for this atlas. Nothing was copied from the sources above.
