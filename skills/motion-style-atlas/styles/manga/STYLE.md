# Manga panels

`manga` · Cartoon

![Manga panels](poster.jpg)

**Look.** Black ink and white paper only: screentone greys, speed lines, tapered strokes, slanted panels, huge hand-cut sound.

**Motion.** Pan across a still drawing while the speed lines flicker on twos. Cut on impact; hold on the eyes.

**Good for.** Sport, exams, rivalry, comedy panic.

**Palette.** `#ffffff` `#0f0f11` `#e0e0e0` `#4d4d4e` `#a2a2a3` `#c1c1c2` `#7e7e7f`

## Render it

```sh
node engine/render.mjs manga --out manga.mp4                       # 1280x720
node engine/render.mjs manga --w 1080 --h 1920 --out manga_reel.mp4  # vertical
node engine/render.mjs manga --still 1,2,3 --out frames/manga        # check frames first
```

Change it without touching code: `--text.s "ドドド"`, `--text.b "I can still|make it!"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "manga".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Black ink and white paper only: screentone greys, speed lines, tapered strokes, slanted panels, huge hand-cut sound.
Motion: Pan across a still drawing while the speed lines flicker on twos. Cut on impact; hold on the eyes.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Manga Panels
- Cutline style library: #34 Comic panels, #111 Anime opening

The code in this folder was written for this atlas. Nothing was copied from the sources above.
