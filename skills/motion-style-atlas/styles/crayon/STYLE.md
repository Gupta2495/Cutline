# Wax crayon

`crayon` · Paint

![Wax crayon](poster.jpg)

**Look.** Thick waxy scribbles that miss the edges, bright childlike colours, and paper showing between strokes.

**Motion.** Boil every line at 8 fps. Colour scribbles in after the outline, slightly outside the lines.

**Good for.** Children’s stories, preschool rhymes, first-person kid narration.

**Palette.** `#c9e1e8` `#75b563` `#bbb7be` `#d35756` `#6a5441` `#7086a7` `#f4ca5d`

## Render it

```sh
node engine/render.mjs crayon --out crayon.mp4                       # 1280x720
node engine/render.mjs crayon --w 1080 --h 1920 --out crayon_reel.mp4  # vertical
node engine/render.mjs crayon --still 1,2,3 --out frames/crayon        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, main, main2, accent).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "crayon".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Thick waxy scribbles that miss the edges, bright childlike colours, and paper showing between strokes.
Motion: Boil every line at 8 fps. Colour scribbles in after the outline, slightly outside the lines.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Crayon Picture Book, Crayon World 3D
- Cutline style library: #74 Phonics ABC, #80 Kids counting

The code in this folder was written for this atlas. Nothing was copied from the sources above.
