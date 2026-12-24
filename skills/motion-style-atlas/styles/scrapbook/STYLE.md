# Polaroid scrapbook

`scrapbook` · Editorial

![Polaroid scrapbook](poster.jpg)

**Look.** Instant photos with white borders on dotted paper, washi tape, handwriting, ticket stubs and tiny doodles.

**Motion.** Drop each photo with a small spin and settle, develop the picture after it lands, then write the caption.

**Good for.** Travel, birthdays, year in review, friendships.

**Palette.** `#f2e7ce` `#b9c4b5` `#ebb252` `#d3673b` `#717a57` `#6c9b9c` `#483944`

## Render it

```sh
node engine/render.mjs scrapbook --out scrapbook.mp4                       # 1280x720
node engine/render.mjs scrapbook --w 1080 --h 1920 --out scrapbook_reel.mp4  # vertical
node engine/render.mjs scrapbook --still 1,2,3 --out frames/scrapbook        # check frames first
```

Change it without touching code: `--text.a "Maheshwar, day 1"`, `--text.b "the ghat at six"`, `--text.c "chai no. 4"`, `--text.d "remember this"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "scrapbook".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Instant photos with white borders on dotted paper, washi tape, handwriting, ticket stubs and tiny doodles.
Motion: Drop each photo with a small spin and settle, develop the picture after it lands, then write the caption.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #95 White correction pen
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Archive Light Table
- Cutline style library: #48 Polaroid scrapbook, #95 Ken Burns photos, #26 Sticky-note board
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Animated contact sheet

The code in this folder was written for this atlas. Nothing was copied from the sources above.
