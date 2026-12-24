# One dot, one take

`one-dot` · Graphic

![One dot, one take](poster.jpg)

**Look.** Almost nothing on screen: one round shape, one colour change per scene, huge margins and a few well-set words.

**Motion.** No cuts. The same shape turns into each next thing, and the background flips when it fills the frame. Rest after every change.

**Good for.** Product stories, brand films, explainers, short essays.

**Palette.** `#bfe3f2` `#2f6e62` `#7fb8a8` `#ffc02e` `#1a1a20` `#608284` `#e8cc72`

## Render it

```sh
node engine/render.mjs one-dot --out one-dot.mp4                       # 1280x720
node engine/render.mjs one-dot --w 1080 --h 1920 --out one-dot_reel.mp4  # vertical
node engine/render.mjs one-dot --still 1,2,3 --out frames/one-dot        # check frames first
```

Change it without touching code: `--text.a "Hello"`, `--text.b "7:00"`, `--text.c "Good morning"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "one-dot".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Almost nothing on screen: one round shape, one colour change per scene, huge margins and a few well-set words.
Motion: No cuts. The same shape turns into each next thing, and the background flips when it fills the frame. Rest after every change.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): shape-morph
- Cinetic (MIT): Morph chain, Match cut
- Cutline style library: #33 Kawaii chibi
- Library: onetake (idea: something must cross every boundary)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
