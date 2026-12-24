# Icon morph loop

`icon-morph` · Graphic

![Icon morph loop](poster.jpg)

**Look.** One bold filled icon in the middle, one word under it, a ground colour per idea, small sparks at the change.

**Motion.** The outline itself bends into the next icon with a squash before and a spring after. Word and colour change on the same frame.

**Good for.** Feature lists, values, app tours, icons for services.

**Palette.** `#ff5277` `#ffffff` `#e04869` `#e88da1` `#ff8aa4` `#ffeef2` `#ffc3d0`

## Render it

```sh
node engine/render.mjs icon-morph --out icon-morph.mp4                       # 1280x720
node engine/render.mjs icon-morph --w 1080 --h 1920 --out icon-morph_reel.mp4  # vertical
node engine/render.mjs icon-morph --still 1,2,3 --out frames/icon-morph        # check frames first
```

Change it without touching code: `--text.t "Start|Care|Home|Water|Power"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "icon-morph".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: One bold filled icon in the middle, one word under it, a ground colour per idea, small sparks at the change.
Motion: The outline itself bends into the next icon with a squash before and a spring after. Word and colour change on the same frame.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): shape-morph
- Cinetic (MIT): Morph chain
- Cutline style library: #33 Kawaii chibi
- Library: anime.js 4.2.2 by Julian Garnier (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
