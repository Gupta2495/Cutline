# Madhubani

`madhubani` · Culture

![Madhubani](poster.jpg)

**Look.** Double black outlines with the gap ticked by fine lines, flat plant colours, and flowers or leaves filling every empty patch.

**Motion.** Outline first, then hatch, then colour, then fill the background with flowers. Living parts swim or sway inside a fixed border.

**Good for.** Folk legends, nature, women’s art, festivals.

**From.** Mithila, Bihar.

**Palette.** `#eddcba` `#ab9c84` `#3f6c44` `#b53625` `#3e2c24` `#e0981c` `#28528a`

## Render it

```sh
node engine/render.mjs madhubani --out madhubani.mp4                       # 1280x720
node engine/render.mjs madhubani --w 1080 --h 1920 --out madhubani_reel.mp4  # vertical
node engine/render.mjs madhubani --still 1,2,3 --out frames/madhubani        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "madhubani".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Double black outlines with the gap ticked by fine lines, flat plant colours, and flowers or leaves filling every empty patch.
Motion: Outline first, then hatch, then colour, then fill the background with flowers. Living parts swim or sway inside a fixed border.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Cutline style library: #92 Madhubani folk

The code in this folder was written for this atlas. Nothing was copied from the sources above.
