# Data storytelling

`data-story` · Data

![Data storytelling](poster.jpg)

**Look.** One chart at a time, direct labels, a single highlight colour, and a sentence that says what the shape means.

**Motion.** Morph, never cut: dots become bars become a line. Move the axis with the data and ring the point you are talking about.

**Good for.** Reports, climate, money, journalism.

**Palette.** `#f5f5f0` `#6e7478` `#1e2834` `#d84631` `#c3c9cd` `#5f9ed5` `#a7958e`

## Render it

```sh
node engine/render.mjs data-story --out data-story.mp4                       # 1280x720
node engine/render.mjs data-story --w 1080 --h 1920 --out data-story_reel.mp4  # vertical
node engine/render.mjs data-story --still 1,2,3 --out frames/data-story        # check frames first
```

Change it without touching code: `--text.title "Wells are getting deeper"`, `--text.a "1980"`, `--text.b "2020"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "data-story".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: One chart at a time, direct labels, a single highlight colour, and a sentence that says what the shape means.
Motion: Morph, never cut: dots become bars become a line. Move the axis with the data and ring the point you are talking about.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #406 Gravity histogram, #303 The icicle beneath the ice, #203 Travel-time terrain
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Data Storytelling, Data Physicalization
- Cutline style library: #11 Bar chart race, #12 Growth line chart, #13 Donut reveal, #105 3D data chart, #132 Finance chart
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Recipe data bars, Animated tensile chart, Instrument dial motion

The code in this folder was written for this atlas. Nothing was copied from the sources above.
