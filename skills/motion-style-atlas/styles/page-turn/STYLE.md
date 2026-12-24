# Turning pages

`page-turn` · Paper

![Turning pages](poster.jpg)

**Look.** An open book seen from above and in front, thick cream paper, printed colour plates, soft lamp light and page-edge shadow.

**Motion.** Pages curl from the free corner, travel over on a bend, land with a breath of air. Text and picture wait for the landing.

**Good for.** Stories, history, menus, portfolios, recipes.

**Palette.** `#401c10` `#e7dcc6` `#aebfa7` `#787357` `#314843` `#983324` `#e17241`

## Render it

```sh
node engine/render.mjs page-turn --out page-turn.mp4                       # 1280x720
node engine/render.mjs page-turn --w 1080 --h 1920 --out page-turn_reel.mp4  # vertical
node engine/render.mjs page-turn --still 1,2,3 --out frames/page-turn        # check frames first
```

Change it without touching code: `--text.a "Once"`, `--text.b "there was a river"`, `--text.c "that forgot"`, `--text.d "its own name."`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "page-turn".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: An open book seen from above and in front, thick cream paper, printed colour plates, soft lamp light and page-edge shadow.
Motion: Pages curl from the free corner, travel over on a bend, land with a breath of air. Text and picture wait for the landing.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #189 Contact print under suction
- Cinetic (MIT): Page flip
- Cutline style library: #16 Timeline
- Library: three.js r162 (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
