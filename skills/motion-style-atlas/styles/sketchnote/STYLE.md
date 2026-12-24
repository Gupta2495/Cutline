# Sketchnote

`sketchnote` · Sketch

![Sketchnote](poster.jpg)

**Look.** Ruled notebook, ink doodles, banners and boxes, one highlighter colour, handwriting that leans into the margins.

**Motion.** Fill the page in reading order with a slow line boil. Circle, underline and highlight on the stressed word.

**Good for.** Study notes, talks, journals, book summaries.

**Palette.** `#f1f0e9` `#212741` `#a29fa6` `#f3d670` `#575b6c` `#c9902d` `#d65d74`

## Render it

```sh
node engine/render.mjs sketchnote --out sketchnote.mp4                       # 1280x720
node engine/render.mjs sketchnote --w 1080 --h 1920 --out sketchnote_reel.mp4  # vertical
node engine/render.mjs sketchnote --still 1,2,3 --out frames/sketchnote        # check frames first
```

Change it without touching code: `--text.title "why bees dance"`, `--text.a "round dance = food is close"`, `--text.b "waggle = far away!"`, `--text.c "angle = direction from the sun"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "sketchnote".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Ruled notebook, ink doodles, banners and boxes, one highlighter colour, handwriting that leans into the margins.
Motion: Fill the page in reading order with a slow line boil. Circle, underline and highlight on the stressed word.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #88 Ballpoint tangles
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Sketchnote, Comic History Cartoon
- Cutline style library: #22 Doodle notes, #26 Sticky-note board

The code in this folder was written for this atlas. Nothing was copied from the sources above.
