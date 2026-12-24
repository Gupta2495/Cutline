# Code rain

`code-rain` · Screen

![Code rain](poster.jpg)

**Look.** Columns of green glyphs falling at different speeds, white-hot heads, fading tails, and a figure that only the density shows.

**Motion.** Columns fall at fixed speeds and glyphs change as they pass. Let the hidden shape appear by brightness, never by outline.

**Good for.** Hacking, language, AI, data, big reveals.

**Palette.** `#000502` `#02240c` `#054a1f` `#0b6e35` `#109c55` `#3c9966` `#71aa89`

## Render it

```sh
node engine/render.mjs code-rain --out code-rain.mp4                       # 1280x720
node engine/render.mjs code-rain --w 1080 --h 1920 --out code-rain_reel.mp4  # vertical
node engine/render.mjs code-rain --still 1,2,3 --out frames/code-rain        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.g "अआइईउऊएओकखगघचछजझटठडढतथदधनपफबभमयरलवशसह०१२३४५६७८९"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "code-rain".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Columns of green glyphs falling at different speeds, white-hot heads, fading tails, and a figure that only the density shows.
Motion: Columns fall at fixed speeds and glyphs change as they pass. Let the hidden shape appear by brightness, never by outline.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #500 Electrical contact drawing
- Cutline style library: #59 Code rain

The code in this folder was written for this atlas. Nothing was copied from the sources above.
