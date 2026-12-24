# Vaporwave

`vaporwave` · Retro

![Vaporwave](poster.jpg)

**Look.** Pink and teal haze, a marble-grey object, checkerboard floor, old dialog windows stacked in trails, full-width type.

**Motion.** Everything drifts too slowly. Windows multiply behind the cursor. Rotate the object at a dream pace and never stop.

**Good for.** Irony, music, internet nostalgia, malls and sunsets.

**Palette.** `#d4d0df` `#eea6c7` `#805dcb` `#bb7cc9` `#63b1c5` `#cd62a4` `#f9f460`

## Render it

```sh
node engine/render.mjs vaporwave --out vaporwave.mp4                       # 1280x720
node engine/render.mjs vaporwave --w 1080 --h 1920 --out vaporwave_reel.mp4  # vertical
node engine/render.mjs vaporwave --still 1,2,3 --out frames/vaporwave        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.t "सपना"`, `--text.w "memory.exe"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "vaporwave".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Pink and teal haze, a marble-grey object, checkerboard floor, old dialog windows stacked in trails, full-width type.
Motion: Everything drifts too slowly. Windows multiply behind the cursor. Rotate the object at a dream pace and never stop.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #295 Electrophoretic luggage tags
- Cutline style library: #41 Vaporwave

The code in this folder was written for this atlas. Nothing was copied from the sources above.
