# Chalkboard

`chalkboard` · Sketch

![Chalkboard](poster.jpg)

**Look.** White and coloured chalk on a dusty green-black board, broken lines, half-wiped older notes behind.

**Motion.** Draw everything on in the order you explain it. A diagram line arrives with the word that names it. Never slide or fade things in.

**Good for.** Lessons, maths, science explainers, school channels.

**Palette.** `#202e28` `#3c473b` `#d1cdc9` `#d2ae44` `#9e7947` `#6d8c98` `#adada9`

## Render it

```sh
node engine/render.mjs chalkboard --out chalkboard.mp4                       # 1280x720
node engine/render.mjs chalkboard --w 1080 --h 1920 --out chalkboard_reel.mp4  # vertical
node engine/render.mjs chalkboard --still 1,2,3 --out frames/chalkboard        # check frames first
```

Change it without touching code: `--text.title "सूर्य ग्रहण"`, `--text.a "Sun"`, `--text.b "Moon"`, `--text.c "Earth"`, `--text.sub "the shadow is only ~100 km wide"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "chalkboard".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: White and coloured chalk on a dusty green-black board, broken lines, half-wiped older notes behind.
Motion: Draw everything on in the order you explain it. A diagram line arrives with the word that names it. Never slide or fade things in.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Chalkboard
- Cutline style library: #25 Chalkboard, #71 Equation solver

The code in this folder was written for this atlas. Nothing was copied from the sources above.
