# Spring lettering

`letter-spring` · Graphic

![Spring lettering](poster.jpg)

**Look.** Fat rounded letters in bright flat colours, one word at a time, filling the frame, with a soft ground shadow.

**Motion.** Letters drop, squash, overshoot and settle on real spring curves, each a few frames after the last; the word then leaps out together.

**Good for.** Kids, snacks, stickers, playful openers, idents.

**Palette.** `#ffd23f` `#540d6e` `#ee4366` `#dca43c` `#0a7a5e` `#9bae4b` `#88495f`

## Render it

```sh
node engine/render.mjs letter-spring --out letter-spring.mp4                       # 1280x720
node engine/render.mjs letter-spring --w 1080 --h 1920 --out letter-spring_reel.mp4  # vertical
node engine/render.mjs letter-spring --still 1,2,3 --out frames/letter-spring        # check frames first
```

Change it without touching code: `--text.t "boing|squish|stretch"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "letter-spring".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Fat rounded letters in bright flat colours, one word at a time, filling the frame, with a soft ground shadow.
Motion: Letters drop, squash, overshoot and settle on real spring curves, each a few frames after the last; the word then leaps out together.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Cinetic (MIT): Kinetic type
- Cutline style library: #1 Kinetic typography, #16 Timeline
- Library: anime.js 4.2.2 by Julian Garnier (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
