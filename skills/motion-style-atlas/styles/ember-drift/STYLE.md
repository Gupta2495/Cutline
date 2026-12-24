# Rising embers

`ember-drift` · Light

![Rising embers](poster.jpg)

**Look.** Warm sparks of mixed size climbing through dark air above a silhouette, some sharp, some large and soft, light haze below.

**Motion.** Rise at uneven speeds with a sideways sway, flicker in and out. A slow gust swells the sparks it passes.

**Good for.** Festivals, remembrance, craft and fire, music beds, end cards.

**Palette.** `#080307` `#351110` `#5f2011` `#764529` `#896d4e` `#9e8f7a` `#c7a260`

## Render it

```sh
node engine/render.mjs ember-drift --out ember-drift.mp4                       # 1280x720
node engine/render.mjs ember-drift --w 1080 --h 1920 --out ember-drift_reel.mp4  # vertical
node engine/render.mjs ember-drift --still 1,2,3 --out frames/ember-drift        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "ember-drift".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Warm sparks of mixed size climbing through dark air above a silhouette, some sharp, some large and soft, light haze below.
Motion: Rise at uneven speeds with a sideways sway, flicker in and out. A slow gust swells the sparks it passes.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #160 Elastic mould over plaster
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): diwali
- Cutline style library: #22 Doodle notes
- Library: particles.js 2.0.0 by Vincent Garreau (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
