# Light painting

`light-painting` · Light

![Light painting](poster.jpg)

**Look.** A dark street or field at blue hour, one continuous glowing line drawn in the air, brighter where the hand slowed, with its reflection on wet ground.

**Motion.** The line is drawn in one take behind a moving spark and stays. Stars and traffic smear while it happens.

**Good for.** Wishes, festivals, signatures, music, night reveals.

**Palette.** `#050b28` `#0d226e` `#88a4c4` `#2c5ba1` `#6187aa` `#c1cbd9` `#60466d`

## Render it

```sh
node engine/render.mjs light-painting --out light-painting.mp4                       # 1280x720
node engine/render.mjs light-painting --w 1080 --h 1920 --out light-painting_reel.mp4  # vertical
node engine/render.mjs light-painting --still 1,2,3 --out frames/light-painting        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "light-painting".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A dark street or field at blue hour, one continuous glowing line drawn in the air, brighter where the hand slowed, with its reflection on wet ground.
Motion: The line is drawn in one take behind a moving spark and stays. Stars and traffic smear while it happens.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #91 Light in flight, #385 Stroboscopic whirl
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): light-graffiti

The code in this folder was written for this atlas. Nothing was copied from the sources above.
