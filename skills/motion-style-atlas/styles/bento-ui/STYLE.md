# Bento grid dashboard

`bento-ui` · Screen

![Bento grid dashboard](poster.jpg)

**Look.** Rounded tiles of unequal size on a quiet ground, each with a single number, chart or picture and generous padding.

**Motion.** Tiles scale in from the centre with short delays, then each performs once. Finish by letting one tile grow to fill the frame.

**Good for.** Product features, results, weekly summaries.

**Palette.** `#f6efee` `#23262a` `#c9e265` `#ff6445` `#7a6cff` `#fab29d` `#73766e`

## Render it

```sh
node engine/render.mjs bento-ui --out bento-ui.mp4                       # 1280x720
node engine/render.mjs bento-ui --w 1080 --h 1920 --out bento-ui_reel.mp4  # vertical
node engine/render.mjs bento-ui --still 1,2,3 --out frames/bento-ui        # check frames first
```

Change it without touching code: `--text.big "1,24,860"`, `--text.label "views this week"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "bento-ui".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Rounded tiles of unequal size on a quiet ground, each with a single number, chart or picture and generous padding.
Motion: Tiles scale in from the centre with short delays, then each performs once. Finish by letting one tile grow to fill the frame.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #540 Responsive modular layout, #556 Knolling, #288 Vacuum fluorescent dashboard
- Cinetic (MIT): Tray
- Cutline style library: #20 KPI dashboard, #14 Stat counter, #83 Pricing table, #90 Annual report, #131 Keynote UI
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Bento-grid motion, Spring dashboard, Editorial dashboard

The code in this folder was written for this atlas. Nothing was copied from the sources above.
