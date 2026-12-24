# Space and planets

`planet` · Science

![Space and planets](poster.jpg)

**Look.** A huge banded planet cut by hard shadow, a thin bright atmosphere, ice rings, tiny moons and a restrained starfield.

**Motion.** Slow means big. Rotate a planet a few degrees a second, drift the camera past the ring plane, no sound of whoosh.

**Good for.** Astronomy, myth, scale, science fiction.

**Palette.** `#010102` `#b7aa98` `#d1c7b9` `#73695d` `#968a7c` `#463e37` `#2b436b`

## Render it

```sh
node engine/render.mjs planet --out planet.mp4                       # 1280x720
node engine/render.mjs planet --w 1080 --h 1920 --out planet_reel.mp4  # vertical
node engine/render.mjs planet --still 1,2,3 --out frames/planet        # check frames first
```

Change it without touching code: `--text.t "SHANI"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "planet".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A huge banded planet cut by hard shadow, a thin bright atmosphere, ice rings, tiny moons and a restrained starfield.
Motion: Slow means big. Rotate a planet a few degrees a second, drift the camera past the ring plane, no sound of whoosh.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #6 Orbital backlight, #293 Korean jogakbo, #25 Solar flux filaments
- Cutline style library: #60 Space & planets

The code in this folder was written for this atlas. Nothing was copied from the sources above.
