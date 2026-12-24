# Contour lines

`topo-contour` · Data

![Contour lines](poster.jpg)

**Look.** Even thin contour lines with every fifth one heavier, elevation numbers set into the line, two inks on tinted paper.

**Motion.** Raise the water level or time through the field, and let the lines flow outward from the peaks.

**Good for.** Trekking, terrain, sound, calm backgrounds.

**Palette.** `#d6dbc1` `#a3c5c1` `#ad6c45` `#c0a17f` `#2e6b82` `#6d9ea9` `#0f3a35`

## Render it

```sh
node engine/render.mjs topo-contour --out topo-contour.mp4                       # 1280x720
node engine/render.mjs topo-contour --w 1080 --h 1920 --out topo-contour_reel.mp4  # vertical
node engine/render.mjs topo-contour --still 1,2,3 --out frames/topo-contour        # check frames first
```

Change it without touching code: `--text.t "every line is ten metres"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "topo-contour".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Even thin contour lines with every fifth one heavier, elevation numbers set into the line, two inks on tinted paper.
Motion: Raise the water level or time through the field, and let the lines flow outward from the peaks.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #33 Echo contours, #420 Stylus topography, #371 String envelopes
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Terrain contour visual

The code in this folder was written for this atlas. Nothing was copied from the sources above.
