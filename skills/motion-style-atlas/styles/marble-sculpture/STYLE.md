# Marble sculpture

`marble-sculpture` · 3D

![Marble sculpture](poster.jpg)

**Look.** White stone with grey veins, polished edges that glow slightly, a dark plinth, one narrow gallery light and quiet black.

**Motion.** Turn once, very slowly. Let light and shadow do the performance; add nothing that a museum would remove.

**Good for.** Luxury, art, history, brand marks, quotes.

**Palette.** `#050506` `#1b1718` `#3b352e` `#c9c6c2` `#e5e3df` `#5e5d61` `#a39d97`

## Render it

```sh
node engine/render.mjs marble-sculpture --out marble-sculpture.mp4                       # 1280x720
node engine/render.mjs marble-sculpture --w 1080 --h 1920 --out marble-sculpture_reel.mp4  # vertical
node engine/render.mjs marble-sculpture --still 1,2,3 --out frames/marble-sculpture        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "marble-sculpture".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: White stone with grey veins, polished edges that glow slightly, a dark plinth, one narrow gallery light and quiet black.
Motion: Turn once, very slowly. Let light and shadow do the performance; add nothing that a museum would remove.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #42 Prismatic lantern glass
- Cutline style library: #51 3D product spin
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Marble sculpture

The code in this folder was written for this atlas. Nothing was copied from the sources above.
