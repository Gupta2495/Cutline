# Newspaper print

`newspaper` · Print

![Newspaper print](poster.jpg)

**Look.** Grey newsprint, black slab headlines, justified columns, thin rules and a coarse dotted photograph.

**Motion.** Spin in and stop dead, or push slowly into one line. Highlight words with a marker; do not animate the type itself.

**Good for.** History, breaking news, evidence, period pieces.

**Palette.** `#ddd8c8` `#422a1c` `#59564d` `#b0ab9f` `#827f76` `#e2cf46` `#a59730`

## Render it

```sh
node engine/render.mjs newspaper --out newspaper.mp4                       # 1280x720
node engine/render.mjs newspaper --w 1080 --h 1920 --out newspaper_reel.mp4  # vertical
node engine/render.mjs newspaper --still 1,2,3 --out frames/newspaper        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.n "The Malwa Times"`, `--text.h "RIVER RETURNS"`, `--text.s "After nine dry summers the lake is full again"`, `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, water, water2, main).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "newspaper".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Grey newsprint, black slab headlines, justified columns, thin rules and a coarse dotted photograph.
Motion: Spin in and stop dead, or push slowly into one line. Highlight words with a marker; do not animate the type itself.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #23 Monumental letterpress
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): 1920s Newsreel, Halftone Dossier
- Cutline style library: #49 Newspaper print
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Archival evidence page

The code in this folder was written for this atlas. Nothing was copied from the sources above.
