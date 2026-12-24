# Raw concrete

`concrete` · 3D

![Raw concrete](poster.jpg)

**Look.** Huge raw concrete forms with timber board marks, tie holes and rain stains, hard sunlight cutting through a slot, one small person for scale.

**Motion.** The building never moves. The sun does: shadows slide a whole day in five seconds while the camera drifts a hand’s width.

**Good for.** Architecture, power, silence, city history, serious titles.

**Palette.** `#131416` `#a79f92` `#968c7e` `#bdb2a2` `#2e3036` `#597388` `#73685d`

## Render it

```sh
node engine/render.mjs concrete --out concrete.mp4                       # 1280x720
node engine/render.mjs concrete --w 1080 --h 1920 --out concrete_reel.mp4  # vertical
node engine/render.mjs concrete --still 1,2,3 --out frames/concrete        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "concrete".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Huge raw concrete forms with timber board marks, tie holes and rain stains, hard sunlight cutting through a slot, one small person for scale.
Motion: The building never moves. The sun does: shadows slide a whole day in five seconds while the camera drifts a hand’s width.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #190 Brutalism, #243 Concrete tide, #210 Contours of sunlight

The code in this folder was written for this atlas. Nothing was copied from the sources above.
