# Split-screen comparison

`split-screen` · Editorial

![Split-screen comparison](poster.jpg)

**Look.** Two halves of one frame, matched exactly, each with its own light and one short label. A clean line divides them.

**Motion.** Both halves run in step. The divider travels once each way, eases, and rests so the eye can compare.

**Good for.** Before and after, choices, history, product tests.

**Palette.** `#67764f` `#eddcc1` `#72c3f1` `#b0a37f` `#43372f` `#bc3d26` `#1f5fa8`

## Render it

```sh
node engine/render.mjs split-screen --out split-screen.mp4                       # 1280x720
node engine/render.mjs split-screen --w 1080 --h 1920 --out split-screen_reel.mp4  # vertical
node engine/render.mjs split-screen --still 1,2,3 --out frames/split-screen        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.a "1998"`, `--text.b "Today"`, `--text.c "Same road, same tree"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "split-screen".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Two halves of one frame, matched exactly, each with its own light and one short label. A clean line divides them.
Motion: Both halves run in step. The divider travels once each way, eases, and rests so the eye can compare.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #558 Split-screen match cut
- Cinetic (MIT): Split-screen contrast
- Cutline style library: #38 Low-poly, #95 Ken Burns photos

The code in this folder was written for this atlas. Nothing was copied from the sources above.
