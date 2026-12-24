# Animated map

`animated-map` · Data

![Animated map](poster.jpg)

**Look.** Aged relief map with soft hill shading, inked rivers and hand-set names; the route is the only bright thing on it.

**Motion.** Lead with the line. The camera follows its tip, names appear just ahead of it, and terrain drifts in parallax.

**Good for.** Travel, rivers, wars, trade routes, migrations.

**Palette.** `#c6b082` `#ead39f` `#a38b63` `#d23521` `#b5d4cc` `#473023` `#81533a`

## Render it

```sh
node engine/render.mjs animated-map --out animated-map.mp4                       # 1280x720
node engine/render.mjs animated-map --w 1080 --h 1920 --out animated-map_reel.mp4  # vertical
node engine/render.mjs animated-map --still 1,2,3 --out frames/animated-map        # check frames first
```

Change it without touching code: `--text.a "Amarkantak"`, `--text.b "Bharuch"`, `--text.title "the Narmada, 1,312 km"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "animated-map".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Aged relief map with soft hill shading, inked rivers and hand-set names; the route is the only bright thing on it.
Motion: Lead with the line. The camera follows its tip, names appear just ahead of it, and terrain drifts in parallax.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #203 Travel-time terrain, #53 Chitin interference, #564 Global flow map
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): 3D Map Explainer
- Cutline style library: #15 Map route, #78 Geography map, #97 Documentary map
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Animated cartography

The code in this folder was written for this atlas. Nothing was copied from the sources above.
