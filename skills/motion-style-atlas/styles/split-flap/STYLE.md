# Split-flap board

`split-flap` · Screen

![Split-flap board](poster.jpg)

**Look.** Rows of black flaps with cream condensed letters, a hinge line through the middle, and the odd worn edge.

**Motion.** Flip through wrong letters before landing. Stagger left to right; the clatter is half the effect.

**Good for.** Travel, countdowns, lists, reveals.

**Palette.** `#1d1d1d` `#3d3c3b` `#b0a38e` `#fdf9e4` `#bfe0a0` `#a75f39` `#d5a839`

## Render it

```sh
node engine/render.mjs split-flap --out split-flap.mp4                       # 1280x720
node engine/render.mjs split-flap --w 1080 --h 1920 --out split-flap_reel.mp4  # vertical
node engine/render.mjs split-flap --still 1,2,3 --out frames/split-flap        # check frames first
```

Change it without touching code: `--text.rows "UJJAIN      06:15  ON TIME|MANDSAUR    09:40  BOARDING|INDORE      11:05  DELAYED|YOUR STORY  12:00  NOW"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "split-flap".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Rows of black flaps with cream condensed letters, a hinge line through the middle, and the odd worn edge.
Motion: Flip through wrong letters before landing. Stagger left to right; the clatter is half the effect.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #281 Magnetic flip signs, #295 Electrophoretic luggage tags
- Cutline style library: #9 Countdown reveal
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Split-flap typography

The code in this folder was written for this atlas. Nothing was copied from the sources above.
