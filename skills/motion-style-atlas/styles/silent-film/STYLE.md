# Silent film

`silent-film` · Retro

![Silent film](poster.jpg)

**Look.** Orthochromatic greys with a warm tint, heavy vignette, dust and scratches, ornate title cards and an iris that closes.

**Motion.** Sixteen frames a second with uneven speed. Cut to a card whenever someone speaks. End on an iris.

**Good for.** Comedy, history, romance, parody.

**Palette.** `#040403` `#faecc4` `#e0cfac` `#b9ab8e` `#8f846e` `#696050` `#2e2b24`

## Render it

```sh
node engine/render.mjs silent-film --out silent-film.mp4                       # 1280x720
node engine/render.mjs silent-film --w 1080 --h 1920 --out silent-film_reel.mp4  # vertical
node engine/render.mjs silent-film --still 1,2,3 --out frames/silent-film        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.a "Meanwhile, the milk|had other plans."`, `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, water, water2, main).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "silent-film".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Orthochromatic greys with a warm tint, heavy vignette, dust and scratches, ornate title cards and an iris that closes.
Motion: Sixteen frames a second with uneven speed. Cut to a card whenever someone speaks. End on an iris.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #21 Solarised silver
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): 1920s Silent Film, 1920s Newsreel

The code in this folder was written for this atlas. Nothing was copied from the sources above.
