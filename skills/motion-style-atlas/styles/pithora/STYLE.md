# Pithora wall

`pithora` · Culture

![Pithora wall](poster.jpg)

**Look.** White-washed mud wall with rows of bold horses in orange, blue, green and red, outlined and speckled with white dots, inside a patterned border with an open gate. Sun, moon, trees, bees and farm life fill the gaps.

**Motion.** The border is stamped first, then horses arrive one row at a time and keep a proud walk on the spot. Dots are pressed on last, by fingertip.

**Good for.** Gujarat and Madhya Pradesh tribal stories, vows, weddings, thanksgiving.

**From.** Rathwa communities of Chhota Udepur, Gujarat.

**Palette.** `#ddd5c2` `#98212f` `#c0b5a7` `#c28529` `#2b1d19` `#526b4d` `#40488b`

## Render it

```sh
node engine/render.mjs pithora --out pithora.mp4                       # 1280x720
node engine/render.mjs pithora --w 1080 --h 1920 --out pithora_reel.mp4  # vertical
node engine/render.mjs pithora --still 1,2,3 --out frames/pithora        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "pithora".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: White-washed mud wall with rows of bold horses in orange, blue, green and red, outlined and speckled with white dots, inside a patterned border with an open gate. Sun, moon, trees, bees and farm life fill the gaps.
Motion: The border is stamped first, then horses arrive one row at a time and keep a proud walk on the spot. Dots are pressed on last, by fingertip.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
