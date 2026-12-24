# VHS tape

`vhs` · Retro

![VHS tape](poster.jpg)

**Look.** Soft smeared colour, bleeding reds, wavy scan lines, head-switch noise at the bottom and a blocky date stamp.

**Motion.** Tape faults arrive in waves: tracking bar, jitter, dropouts, then calm. Zoom like a home camcorder, a little late.

**Good for.** Family memory, nineties, horror, music videos.

**Palette.** `#7daed9` `#4e7848` `#bb6822` `#853f15` `#7b938c` `#e1d4ab` `#28231e`

## Render it

```sh
node engine/render.mjs vhs --out vhs.mp4                       # 1280x720
node engine/render.mjs vhs --w 1080 --h 1920 --out vhs_reel.mp4  # vertical
node engine/render.mjs vhs --still 1,2,3 --out frames/vhs        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.p "PLAY ▶"`, `--text.d "DEC 25 1996"`, `--text.t "0:04:17"`, `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, water, water2, main).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "vhs".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Soft smeared colour, bleeding reds, wavy scan lines, head-switch noise at the bottom and a blocky date stamp.
Motion: Tape faults arrive in waves: tracking bar, jitter, dropouts, then calm. Zoom like a home camcorder, a little late.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #553 Digital glitch
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Liminal Found Footage
- Cutline style library: #43 VHS 80s

The code in this folder was written for this atlas. Nothing was copied from the sources above.
