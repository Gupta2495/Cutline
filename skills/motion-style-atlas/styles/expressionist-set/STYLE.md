# Expressionist film set

`expressionist-set` · Retro

![Expressionist film set](poster.jpg)

**Look.** A painted street where nothing is straight. Shards of light and shadow are brushed on the walls, windows are crooked, and the frame is tinted tobacco or blue.

**Motion.** Hold the set still and move only the light. The shadow arrives before the person, grows, and climbs the wall.

**Good for.** Dread, dreams, folk horror, guilt, stylised history.

**Palette.** `#090e1c` `#222d3c` `#3f4e60` `#5b6e84` `#8ca9c3` `#728aa2` `#a7c8e5`

## Render it

```sh
node engine/render.mjs expressionist-set --out expressionist-set.mp4                       # 1280x720
node engine/render.mjs expressionist-set --w 1080 --h 1920 --out expressionist-set_reel.mp4  # vertical
node engine/render.mjs expressionist-set --still 1,2,3 --out frames/expressionist-set        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "expressionist-set".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A painted street where nothing is straight. Shards of light and shadow are brushed on the walls, windows are crooked, and the frame is tinted tobacco or blue.
Motion: Hold the set still and move only the light. The shadow arrives before the person, grows, and climbs the wall.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #439 German Expressionist cinema, #340 Baroque chiaroscuro, #445 Expressionism
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): film-noir

The code in this folder was written for this atlas. Nothing was copied from the sources above.
