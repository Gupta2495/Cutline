# Early console 3D

`console-3d` · Screen

![Early console 3D](poster.jpg)

**Look.** A 320-pixel picture of chunky triangles, textures the size of stamps that bend and swim, corners that snap to the pixel grid, and fog that hides the end of the world.

**Motion.** Fifteen frames a second. The camera follows on a stiff arm; everything far away pops in all at once.

**Good for.** Gaming nostalgia, late-night internet mood, horror, racing, jokes.

**Palette.** `#675765` `#418137` `#33304e` `#a27468` `#cc895f` `#bb3c2a` `#d7cebc`

## Render it

```sh
node engine/render.mjs console-3d --out console-3d.mp4                       # 1280x720
node engine/render.mjs console-3d --w 1080 --h 1920 --out console-3d_reel.mp4  # vertical
node engine/render.mjs console-3d --still 1,2,3 --out frames/console-3d        # check frames first
```

Change it without touching code: `--text.hint "PRESS START"`, `--text.lap "LAP 1/3"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "console-3d".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A 320-pixel picture of chunky triangles, textures the size of stamps that bend and swim, corners that snap to the pixel grid, and fog that hides the end of the world.
Motion: Fifteen frames a second. The camera follows on a stiff arm; everything far away pops in all at once.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #602 Early home-console 3D

The code in this folder was written for this atlas. Nothing was copied from the sources above.
