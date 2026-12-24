# Linocut woodblock

`linocut` · Print

![Linocut woodblock](poster.jpg)

**Look.** Bold black block print with carved gouge lines that follow each form, chattered edges, and one spot colour pressed behind.

**Motion.** Hold drawings for two or three frames (8 fps). Press the spot block first, then the key block, with a small jolt as each lands.

**Good for.** Folk tales, history, protest and harvest themes, book covers.

**Palette.** `#efe6d3` `#242020` `#888279` `#55504c` `#beb5a6` `#d3452c` `#a33421`

## Render it

```sh
node engine/render.mjs linocut --out linocut.mp4                       # 1280x720
node engine/render.mjs linocut --w 1080 --h 1920 --out linocut_reel.mp4  # vertical
node engine/render.mjs linocut --still 1,2,3 --out frames/linocut        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, main, main2, accent).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "linocut".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Bold black block print with carved gouge lines that follow each form, chattered edges, and one spot colour pressed behind.
Motion: Hold drawings for two or three frames (8 fps). Press the spot block first, then the key block, with a small jolt as each lands.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #326 Brazilian cordel woodcut, #576 Reduction linocut, #281 Magnetic flip signs
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Woodcut Print
- Cutline style library: #142 Linocut print

The code in this folder was written for this atlas. Nothing was copied from the sources above.
