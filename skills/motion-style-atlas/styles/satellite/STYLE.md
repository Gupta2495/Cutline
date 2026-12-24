# Satellite briefing

`satellite` · Data

![Satellite briefing](poster.jpg)

**Look.** Muted aerial imagery, thin white annotation, coordinates in mono type, one tinted overlay that carries the news.

**Motion.** One continuous zoom that decelerates into the target, then draw the overlay. Labels stay the same size as the map grows.

**Good for.** News, disaster, land, logistics, history of places.

**Palette.** `#30433a` `#325f85` `#4f7da9` `#6f674c` `#ebf0ed` `#a6eaf6` `#d8dcd5`

## Render it

```sh
node engine/render.mjs satellite --out satellite.mp4                       # 1280x720
node engine/render.mjs satellite --w 1080 --h 1920 --out satellite_reel.mp4  # vertical
node engine/render.mjs satellite --still 1,2,3 --out frames/satellite        # check frames first
```

Change it without touching code: `--text.a "23.4810° N"`, `--text.b "79.2260° E"`, `--text.t "flood line, 2 days later"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "satellite".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Muted aerial imagery, thin white annotation, coordinates in mono type, one tinted overlay that carries the news.
Motion: One continuous zoom that decelerates into the target, then draw the overlay. Labels stay the same size as the map grows.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Satellite Briefing, Visual Investigation
- Cutline style library: #78 Geography map, #89 Weather report, #97 Documentary map

The code in this folder was written for this atlas. Nothing was copied from the sources above.
