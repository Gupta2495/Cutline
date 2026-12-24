# Low-poly island

`lowpoly-island` · 3D

![Low-poly island](poster.jpg)

**Look.** A small island of flat triangles, one colour per facet, a clean light direction, simple trees and a plain sky.

**Motion.** One slow turntable. Waves lift and drop single facets; clouds and birds move, the land never does.

**Good for.** Travel, games, sustainability, onboarding.

**Palette.** `#9fdaea` `#eae8d9` `#5cb1cd` `#ecd89e` `#8cc86b` `#a49b9c` `#5d9067`

## Render it

```sh
node engine/render.mjs lowpoly-island --out lowpoly-island.mp4                       # 1280x720
node engine/render.mjs lowpoly-island --w 1080 --h 1920 --out lowpoly-island_reel.mp4  # vertical
node engine/render.mjs lowpoly-island --still 1,2,3 --out frames/lowpoly-island        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "lowpoly-island".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A small island of flat triangles, one colour per facet, a clean light direction, simple trees and a plain sky.
Motion: One slow turntable. Waves lift and drop single facets; clouds and birds move, the land never does.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #281 Magnetic flip signs
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): lowpoly
- Cutline style library: #49 Newspaper print
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Low-poly island

The code in this folder was written for this atlas. Nothing was copied from the sources above.
