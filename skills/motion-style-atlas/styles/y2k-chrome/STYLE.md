# Y2K liquid chrome

`y2k-chrome` · Retro

![Y2K liquid chrome](poster.jpg)

**Look.** Swollen mirror-chrome letters and blobs reflecting a pink and cyan studio, floating on an icy gradient with star flares.

**Motion.** Keep the shape slow and the reflection fast. Blobs merge and pinch off like mercury; flares wink on highlights.

**Good for.** Fashion, music, beauty, tech throwbacks.

**Palette.** `#ded6fa` `#85a8ec` `#8a8aa3` `#0b0e1e` `#bca9ce` `#354258` `#5a719f`

## Render it

```sh
node engine/render.mjs y2k-chrome --out y2k-chrome.mp4                       # 1280x720
node engine/render.mjs y2k-chrome --w 1080 --h 1920 --out y2k-chrome_reel.mp4  # vertical
node engine/render.mjs y2k-chrome --still 1,2,3 --out frames/y2k-chrome        # check frames first
```

Change it without touching code: `--text.title "cyber"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "y2k-chrome".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Swollen mirror-chrome letters and blobs reflecting a pink and cyan studio, floating on an icy gradient with star flares.
Motion: Keep the shape slow and the reflection fast. Blobs merge and pinch off like mercury; flares wink on highlights.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #523 Y2K liquid chrome lettering, #605 Glossy eco-futurism, #310 Liquid armour on sea kale, #474 Wet-plate collodion portraiture
- Cutline style library: #45 Y2K chrome

The code in this folder was written for this atlas. Nothing was copied from the sources above.
