# Scratchboard

`scratchboard` · Print

![Scratchboard](poster.jpg)

**Look.** Fine white scratches cut into black ink. Light is something you carve out, so form appears only where the blade has been.

**Motion.** Reveal with a moving light: scratches appear where it passes. Long takes, no cuts.

**Good for.** Night stories, mystery, wildlife, suspense.

**Palette.** `#070709` `#212020` `#5c5a56` `#3e3d3b` `#7f7d77` `#aaa69e` `#d9d4c9`

## Render it

```sh
node engine/render.mjs scratchboard --out scratchboard.mp4                       # 1280x720
node engine/render.mjs scratchboard --w 1080 --h 1920 --out scratchboard_reel.mp4  # vertical
node engine/render.mjs scratchboard --still 1,2,3 --out frames/scratchboard        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "scratchboard".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Fine white scratches cut into black ink. Light is something you carve out, so form appears only where the blade has been.
Motion: Reveal with a moving light: scratches appear where it passes. Long takes, no cuts.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #36 Moonlit mezzotint, #88 Ballpoint tangles
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Scratchboard Long Take, Scratch Film

The code in this folder was written for this atlas. Nothing was copied from the sources above.
