# Moving maths lesson

`maths-lesson` · Data

![Moving maths lesson](poster.jpg)

**Look.** Deep ink-green board with a faint number plane, cream lines and four quiet colours. Each colour means one quantity, in the drawing and in the algebra alike.

**Motion.** Nothing appears without a reason. Shapes slide or grow to make the point, and each symbol travels from its old place to its new one instead of being replaced.

**Good for.** School lessons, exam help, proofs, physics, finance formulas, “why does this work” reels.

**Note.** Six ready topics: `--text.topic square`, `circle`, `sums`, `triangle`, `slope` or `grid`; join several with a semicolon. For a new topic, `engine/maths.js` sets any line of algebra (`eq`) and moves it into the next one (`morphEq`). Numbers on screen are worked out by the code, not typed in.

**Palette.** `#132e32` `#63b8ab` `#dca243` `#40524f` `#db745f` `#babdaf` `#eee8d6`

## Render it

```sh
node engine/render.mjs maths-lesson --out maths-lesson.mp4                       # 1280x720
node engine/render.mjs maths-lesson --w 1080 --h 1920 --out maths-lesson_reel.mp4  # vertical
node engine/render.mjs maths-lesson --still 1,2,3 --out frames/maths-lesson        # check frames first
```

Change it without touching code: `--text.topic "square;circle;sums"`, `--pal.main "#c8321f"` (roles: ground, ground2, ink, a, b, c, d).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "maths-lesson".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Deep ink-green board with a faint number plane, cream lines and four quiet colours. Each colour means one quantity, in the drawing and in the algebra alike.
Motion: Nothing appears without a reason. Shapes slide or grow to make the point, and each symbol travels from its old place to its new one instead of being replaced.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Library: Drawn on canvas, no maths package needed
- Idea of showing maths by moving it, made popular by Manim (3b1b/manim and ManimCommunity, MIT). Own code, own layout and own colours.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
