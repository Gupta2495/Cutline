# Cubism

`cubism` · Paint

![Cubism](poster.jpg)

**Look.** Angular planes in ochre, slate and rust, black contour, a face seen from front and side at once, scraped paint.

**Motion.** Rotate or slide planes independently until they agree for a second, then disagree again.

**Good for.** Identity, portraits, music, inner conflict.

**Palette.** `#a57f51` `#805134` `#bca47d` `#788482` `#484443` `#2a1e1a` `#c2c1ae`

## Render it

```sh
node engine/render.mjs cubism --out cubism.mp4                       # 1280x720
node engine/render.mjs cubism --w 1080 --h 1920 --out cubism_reel.mp4  # vertical
node engine/render.mjs cubism --still 1,2,3 --out frames/cubism        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "cubism".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Angular planes in ochre, slate and rust, black contour, a face seen from front and side at once, scraped paint.
Motion: Rotate or slide planes independently until they agree for a second, then disagree again.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #402 Landscapes inside jaws
- Cutline style library: #126 Art-history speedrun

The code in this folder was written for this atlas. Nothing was copied from the sources above.
