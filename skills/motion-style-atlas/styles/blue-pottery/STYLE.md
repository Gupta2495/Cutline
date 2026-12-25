# Blue pottery tile

`blue-pottery` · Culture

![Blue pottery tile](poster.jpg)

**Look.** Cobalt and turquoise brushed on white tile, under a thick glassy glaze with fine crackle and soft window reflections.

**Motion.** Paint in cobalt outline, then flood the colour, then fire it: the glaze gloss arrives last with a sweep of light.

**Good for.** Craft, homeware, Rajasthan stories, elegant patterns.

**From.** Jaipur, Rajasthan.

**Palette.** `#f2f5f3` `#9bc9e4` `#37afb7` `#295fab` `#a19c92` `#5b84c4` `#e6b33c`

## Render it

```sh
node engine/render.mjs blue-pottery --out blue-pottery.mp4                       # 1280x720
node engine/render.mjs blue-pottery --w 1080 --h 1920 --out blue-pottery_reel.mp4  # vertical
node engine/render.mjs blue-pottery --still 1,2,3 --out frames/blue-pottery        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: main, main2, accent, accent2, dark, light, sun, sky).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "blue-pottery".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Cobalt and turquoise brushed on white tile, under a thick glassy glaze with fine crackle and soft window reflections.
Motion: Paint in cobalt outline, then flood the colour, then fire it: the glaze gloss arrives last with a sweep of light.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #607 İznik underglaze ceramics, #342 Korean inlaid celadon, #398 Chulucanas pottery, #39 Gilded flower porcelain, #22 Silk on china

The code in this folder was written for this atlas. Nothing was copied from the sources above.
