# ASCII terminal

`ascii-terminal` · Screen

![ASCII terminal](poster.jpg)

**Look.** Phosphor characters on black glass: a typed command, a picture built only from letters, scan lines and slight curve.

**Motion.** Type, wait, print. The picture prints row by row, then shimmers as characters swap for neighbours of equal weight.

**Good for.** Hackers, AI, old tech, dry humour.

**Palette.** `#040201` `#382205` `#684a12` `#8d6b1c` `#a98626` `#b99f37` `#ceb84c`

## Render it

```sh
node engine/render.mjs ascii-terminal --out ascii-terminal.mp4                       # 1280x720
node engine/render.mjs ascii-terminal --w 1080 --h 1920 --out ascii-terminal_reel.mp4  # vertical
node engine/render.mjs ascii-terminal --still 1,2,3 --out frames/ascii-terminal        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.p "draw --elephant --mood=calm"`, `--text.d "done. 1 elephant."`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "ascii-terminal".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Phosphor characters on black glass: a typed command, a picture built only from letters, scan lines and slight curve.
Motion: Type, wait, print. The picture prints row by row, then shimmers as characters swap for neighbours of equal weight.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #558 Split-screen match cut
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): CRT ASCII Terminal, Mascot Screencast
- Cutline style library: #53 Terminal typing

The code in this folder was written for this atlas. Nothing was copied from the sources above.
