# Rogan art

`rogan` · Culture

![Rogan art](poster.jpg)

**Look.** Raised, shiny threads of oil colour on dark cloth: a perfectly mirrored tree of life in yellow, red, green, blue and white, with tiny dots and comb-like leaves.

**Motion.** A thick thread of paint falls from a metal rod and draws only one half. The cloth folds across the middle, opens again, and the other half is there.

**Good for.** Kutch craft films, symmetry reveals, weddings, tree of life, product stories.

**From.** Nirona in Kutch, Gujarat.

**Palette.** `#2f070e` `#c69617` `#7e5f12` `#488560` `#9c2521` `#2d69ae` `#99b69c`

## Render it

```sh
node engine/render.mjs rogan --out rogan.mp4                       # 1280x720
node engine/render.mjs rogan --w 1080 --h 1920 --out rogan_reel.mp4  # vertical
node engine/render.mjs rogan --still 1,2,3 --out frames/rogan        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "rogan".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Raised, shiny threads of oil colour on dark cloth: a perfectly mirrored tree of life in yellow, red, green, blue and white, with tiny dots and comb-like leaves.
Motion: A thick thread of paint falls from a metal rod and draws only one half. The cloth folds across the middle, opens again, and the other half is there.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
