# Soap bubbles

`soap-film` · 3D

![Soap bubbles](poster.jpg)

**Look.** Near-invisible spheres that show only as swirling interference colour at the rim, window reflections and a dark ground.

**Motion.** Drift and wobble slowly while the colour bands drain downward. End with one pop, two frames long.

**Good for.** Childhood, fragility, physics, beauty, dream scenes.

**Palette.** `#070818` `#23273f` `#6c217f` `#138a2f` `#437973` `#a7adb7` `#979445`

## Render it

```sh
node engine/render.mjs soap-film --out soap-film.mp4                       # 1280x720
node engine/render.mjs soap-film --w 1080 --h 1920 --out soap-film_reel.mp4  # vertical
node engine/render.mjs soap-film --still 1,2,3 --out frames/soap-film        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "soap-film".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Near-invisible spheres that show only as swirling interference colour at the rim, window reflections and a dark ground.
Motion: Drift and wobble slowly while the colour bands drain downward. End with one pop, two frames long.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #2 Pulled amber, #263 Post-Impressionism, #455 Hydraulic jump relief

The code in this folder was written for this atlas. Nothing was copied from the sources above.
