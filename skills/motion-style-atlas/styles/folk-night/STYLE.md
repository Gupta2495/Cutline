# Folk night (Pandora Box A)

`folk-night` · Culture

![Folk night (Pandora Box A)](poster.jpg)

**Look.** Deep indigo night in flat vector shapes, a haloed moon, temples edged in gold light, floating diyas, and a Mandana zigzag band at the foot.

**Motion.** Slow 2.5D parallax with a 4.5% push. Lamps bob on the water; stars twinkle; figures breathe about five pixels.

**Good for.** Festivals, temples, night rituals told by Dadi.

**Palette.** `#141c3f` `#3d3c57` `#a36138` `#e89f49` `#fcd268` `#fef7d7` `#bc8d6e`

## Render it

```sh
node engine/render.mjs folk-night --out folk-night.mp4                       # 1280x720
node engine/render.mjs folk-night --w 1080 --h 1920 --out folk-night_reel.mp4  # vertical
node engine/render.mjs folk-night --still 1,2,3 --out frames/folk-night        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.title "देव दीपावली"`, `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, water, water2, main).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "folk-night".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Deep indigo night in flat vector shapes, a haloed moon, temples edged in gold light, floating diyas, and a Mandana zigzag band at the foot.
Motion: Slow 2.5D parallax with a 4.5% push. Lamps bob on the water; stars twinkle; figures breathe about five pixels.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Cutline style library: #99 Devotional diya, #100 Festival fireworks
- Own channel work: Pandora Box look A, episode 6

The code in this folder was written for this atlas. Nothing was copied from the sources above.
