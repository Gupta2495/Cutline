# Scratch film

`scratch-film` · Retro

![Scratch film](poster.jpg)

**Look.** White scratches gouged through black emulsion, green and amber edges, hand-inked colour, sprocket holes and dirt.

**Motion.** Redraw everything from nothing every frame. Forms agree only roughly from frame to frame; cut to sound, not sense.

**Good for.** Jazz, punk, energy, transitions, credits.

**Palette.** `#090909` `#f2f1e5` `#1c4b2b` `#fdc435` `#c0bc7f` `#7e8f4e` `#98d2db`

## Render it

```sh
node engine/render.mjs scratch-film --out scratch-film.mp4                       # 1280x720
node engine/render.mjs scratch-film --w 1080 --h 1920 --out scratch-film_reel.mp4  # vertical
node engine/render.mjs scratch-film --still 1,2,3 --out frames/scratch-film        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.t "JUMP"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "scratch-film".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: White scratches gouged through black emulsion, green and amber edges, hand-inked colour, sprocket holes and dirt.
Motion: Redraw everything from nothing every frame. Forms agree only roughly from frame to frame; cut to sound, not sense.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #104 Flameworked glass calligraphy
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Scratch Film

The code in this folder was written for this atlas. Nothing was copied from the sources above.
