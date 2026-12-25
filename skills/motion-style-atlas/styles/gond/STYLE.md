# Gond

`gond` · Culture

![Gond](poster.jpg)

**Look.** Bold animal shapes filled edge to edge with rows of tiny dots and dashes that flow along the body, with trees growing out of antlers or backs.

**Motion.** March the dots along their rows so the still animal seems to breathe. Grow branches outward from the body.

**Good for.** Forest stories, wildlife, tribal legends of central India.

**From.** Gond communities of Mandla and Dindori, Madhya Pradesh.

**Palette.** `#f2ead8` `#232020` `#2e5e6c` `#929998` `#d36732` `#724b5c` `#e5b263`

## Render it

```sh
node engine/render.mjs gond --out gond.mp4                       # 1280x720
node engine/render.mjs gond --w 1080 --h 1920 --out gond_reel.mp4  # vertical
node engine/render.mjs gond --still 1,2,3 --out frames/gond        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "gond".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Bold animal shapes filled edge to edge with rows of tiny dots and dashes that flow along the body, with trees growing out of antlers or backs.
Motion: March the dots along their rows so the still animal seems to breathe. Grow branches outward from the body.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #606 Gond animal painting, #608 Tingatinga enamel painting

The code in this folder was written for this atlas. Nothing was copied from the sources above.
