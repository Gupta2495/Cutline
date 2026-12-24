# Light through water

`caustics` · Light

![Light through water](poster.jpg)

**Look.** A net of bright refracted lines sliding over pale tiles, turquoise depth, bent grout and one clear shadow.

**Motion.** Layer two nets drifting at different speeds and take the brighter. Subjects glide; their shadows arrive a beat later.

**Good for.** Summer, spas, sea life, calm titles.

**Palette.** `#bdd6d4` `#93c0c5` `#73a5aa` `#3a7480` `#bb905b` `#b7b3a2` `#48a5c3`

## Render it

```sh
node engine/render.mjs caustics --out caustics.mp4                       # 1280x720
node engine/render.mjs caustics --w 1080 --h 1920 --out caustics_reel.mp4  # vertical
node engine/render.mjs caustics --still 1,2,3 --out frames/caustics        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: main, main2, accent, accent2, dark, light).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "caustics".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A net of bright refracted lines sliding over pale tiles, turquoise depth, bent grout and one clear shadow.
Motion: Layer two nets drifting at different speeds and take the brighter. Subjects glide; their shadows arrive a beat later.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #312 Javanese batik, #104 Flameworked glass calligraphy, #266 Strain grid in gel

The code in this folder was written for this atlas. Nothing was copied from the sources above.
