# Stone mosaic

`mosaic` · Craft

![Stone mosaic](poster.jpg)

**Look.** Small stone and glass tiles set in pale grout. Rows run parallel to each outline, and no two tiles share quite the same colour or tilt.

**Motion.** Lay the tiles outward from the outline in quick clicks. Afterwards let a low light rake across so tiles glint in turn.

**Good for.** Ancient history, religion, water themes.

**Palette.** `#2a5766` `#637270` `#978f7e` `#5d8992` `#723a29` `#c1753f` `#d4c1ad`

## Render it

```sh
node engine/render.mjs mosaic --out mosaic.mp4                       # 1280x720
node engine/render.mjs mosaic --w 1080 --h 1920 --out mosaic_reel.mp4  # vertical
node engine/render.mjs mosaic --still 1,2,3 --out frames/mosaic        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "mosaic".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Small stone and glass tiles set in pale grout. Rows run parallel to each outline, and no two tiles share quite the same colour or tilt.
Motion: Lay the tiles outward from the outline in quick clicks. Afterwards let a low light rake across so tiles glint in turn.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #15 Gilt smalti, #26 Marble tesserae, #390 Blister mosaic
- Cutline style library: #138 Roman mosaic

The code in this folder was written for this atlas. Nothing was copied from the sources above.
