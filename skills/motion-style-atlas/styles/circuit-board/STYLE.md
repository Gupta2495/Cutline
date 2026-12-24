# Circuit board

`circuit-board` · Light

![Circuit board](poster.jpg)

**Look.** Green-black solder mask, copper traces at 45°, silver pads, one big chip, and pulses of light running the tracks.

**Motion.** Signals travel at one constant speed and everything reacts on arrival. Light a path to tell a sequence.

**Good for.** AI, chips, networks, reaction-time stories.

**Palette.** `#062e21` `#155c40` `#2f8965` `#64a37b` `#a6c2b8` `#444646` `#e9eee4`

## Render it

```sh
node engine/render.mjs circuit-board --out circuit-board.mp4                       # 1280x720
node engine/render.mjs circuit-board --w 1080 --h 1920 --out circuit-board_reel.mp4  # vertical
node engine/render.mjs circuit-board --still 1,2,3 --out frames/circuit-board        # check frames first
```

Change it without touching code: `--text.chip "DIL-1"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "circuit-board".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Green-black solder mask, copper traces at 45°, silver pads, one big chip, and pulses of light running the tracks.
Motion: Signals travel at one constant speed and everything reacts on arrival. Light a path to tell a sequence.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #555 Circuit board macro, #500 Electrical contact drawing
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Circuit Board

The code in this folder was written for this atlas. Nothing was copied from the sources above.
