# Manjusha

`manjusha` · Culture

![Manjusha](poster.jpg)

**Look.** Three colours only, pink, green and yellow, with even dark green outlines on white. Snakes loop through every scene, figures have big almond eyes, and borders repeat leaves, waves and triangles.

**Motion.** Snakes travel first and draw the path; the boat, the champa flowers and the sun follow behind them. Borders tick along like a serpent's back.

**Good for.** Bihar and Ang region legends, rivers, courage, serial stories, Shravan.

**From.** Bhagalpur, Bihar.

**Palette.** `#ede9dc` `#ddb71b` `#c8dbc8` `#339353` `#29502f` `#c7346e` `#908f27`

## Render it

```sh
node engine/render.mjs manjusha --out manjusha.mp4                       # 1280x720
node engine/render.mjs manjusha --w 1080 --h 1920 --out manjusha_reel.mp4  # vertical
node engine/render.mjs manjusha --still 1,2,3 --out frames/manjusha        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "manjusha".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Three colours only, pink, green and yellow, with even dark green outlines on white. Snakes loop through every scene, figures have big almond eyes, and borders repeat leaves, waves and triangles.
Motion: Snakes travel first and draw the path; the boat, the champa flowers and the sun follow behind them. Borders tick along like a serpent's back.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
