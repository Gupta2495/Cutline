# Transit map

`transit-map` · Data

![Transit map](poster.jpg)

**Look.** Fat coloured lines that turn only at 45°, white station dots, plenty of air and one confident typeface.

**Motion.** Grow each line from its first stop; stations pop as the line passes. Then follow one train and let the map scroll under it.

**Good for.** Journeys, histories, careers, any story with stops.

**Palette.** `#f7f7f2` `#e0322c` `#339964` `#8e72bf` `#f2b705` `#282d38` `#df8883`

## Render it

```sh
node engine/render.mjs transit-map --out transit-map.mp4                       # 1280x720
node engine/render.mjs transit-map --w 1080 --h 1920 --out transit-map_reel.mp4  # vertical
node engine/render.mjs transit-map --still 1,2,3 --out frames/transit-map        # check frames first
```

Change it without touching code: `--text.st "Neemuch|Mandsaur|Ratlam|Nagda|Ujjain|Dewas|Indore"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "transit-map".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Fat coloured lines that turn only at 45°, white station dots, plenty of air and one confident typeface.
Motion: Grow each line from its first stop; stations pop as the line passes. Then follow one train and let the map scroll under it.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #619 Schematic transit map
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Transit Map
- Cutline style library: #16 Timeline

The code in this folder was written for this atlas. Nothing was copied from the sources above.
