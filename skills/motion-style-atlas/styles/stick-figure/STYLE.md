# Stick figures

`stick-figure` · Sketch

![Stick figures](poster.jpg)

**Look.** Round heads and wire limbs on white, wobbly even lines, speech in plain handwriting. All the acting is in the pose.

**Motion.** Pose, hold, react. Boil the line at 8 to 10 fps and leave a beat of nothing before the punchline.

**Good for.** Jokes, explaining people problems, quick stories.

**Palette.** `#ffffff` `#1c1c1f` `#c2c2c3` `#959596` `#6d6d6f` `#4d4d50` `#e4e4e5`

## Render it

```sh
node engine/render.mjs stick-figure --out stick-figure.mp4                       # 1280x720
node engine/render.mjs stick-figure --w 1080 --h 1920 --out stick-figure_reel.mp4  # vertical
node engine/render.mjs stick-figure --still 1,2,3 --out frames/stick-figure        # check frames first
```

Change it without touching code: `--text.a "I made a video."`, `--text.b "with what?"`, `--text.c "...maths."`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "stick-figure".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Round heads and wire limbs on white, wobbly even lines, speech in plain handwriting. All the acting is in the pose.
Motion: Pose, hold, react. Boil the line at 8 to 10 fps and leave a beat of nothing before the punchline.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Stick-figure Explainer, Blob Simulation
- Cutline style library: #35 Stick figures, #130 Storytime reaction

The code in this folder was written for this atlas. Nothing was copied from the sources above.
