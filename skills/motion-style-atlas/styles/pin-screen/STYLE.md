# Pin-art screen

`pin-screen` · 3D

![Pin-art screen](poster.jpg)

**Look.** A board of thousands of round metal pins. The picture exists only as pin height, read through highlight and shadow.

**Motion.** Something presses from behind and the pins ride up with a small lag, wave across, then settle. The light crosses slowly.

**Good for.** Reveals, tactile tech, data as relief, idents.

**Palette.** `#131620` `#2a3149` `#4a4c57` `#545f7f` `#7b7d89` `#9ba1b3` `#c7c9d0`

## Render it

```sh
node engine/render.mjs pin-screen --out pin-screen.mp4                       # 1280x720
node engine/render.mjs pin-screen --w 1080 --h 1920 --out pin-screen_reel.mp4  # vertical
node engine/render.mjs pin-screen --still 1,2,3 --out frames/pin-screen        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "pin-screen".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A board of thousands of round metal pins. The picture exists only as pin height, read through highlight and shadow.
Motion: Something presses from behind and the pins ride up with a small lag, wave across, then settle. The light crosses slowly.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #312 Javanese batik, #402 Landscapes inside jaws
- Library: three.js r162 (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
