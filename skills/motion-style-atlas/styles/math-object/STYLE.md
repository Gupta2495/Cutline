# One-object maths

`math-object` · Data

![One-object maths](poster.jpg)

**Look.** A single luminous object on near-black, thin precise lines, and an equation that changes only when the picture does.

**Motion.** Transform the object step by step so the proof is visible. Never replace it. Pause a full second after each change.

**Good for.** Maths, physics, algorithms.

**Palette.** `#0e1014` `#439ba7` `#3776ae` `#294754` `#ffffff` `#68684d` `#819396`

## Render it

```sh
node engine/render.mjs math-object --out math-object.mp4                       # 1280x720
node engine/render.mjs math-object --w 1080 --h 1920 --out math-object_reel.mp4  # vertical
node engine/render.mjs math-object --still 1,2,3 --out frames/math-object        # check frames first
```

Change it without touching code: `--text.f "π r²"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "math-object".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A single luminous object on near-black, thin precise lines, and an equation that changes only when the picture does.
Motion: Transform the object step by step so the proof is visible. Never replace it. Pause a full second after each change.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Oscilloscope Math
- Cutline style library: #71 Equation solver, #77 Formula reveal, #107 Maths diagram, #129 One-object maths

The code in this folder was written for this atlas. Nothing was copied from the sources above.
