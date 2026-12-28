# Cardboard theatre

`cardboard` · Craft

![Cardboard theatre](poster.jpg)

**Look.** A little town cut from brown boxes: marker outlines, a few dabs of poster paint, wavy corrugation on every cut edge, tape, and fold-out props holding it up.

**Motion.** Pieces fold up from the table in turn and overshoot by a few degrees. The camera walks round to the back, so the tape and struts become the punchline.

**Good for.** School projects, handmade brands, kids, recycling, “behind the scenes” stories, playful openers.

**Palette.** `#d8b890` `#d9a056` `#d6522e` `#8b4b2f` `#60873b` `#2f251b` `#365d66`

## Render it

```sh
node engine/render.mjs cardboard --out cardboard.mp4                       # 1280x720
node engine/render.mjs cardboard --w 1080 --h 1920 --out cardboard_reel.mp4  # vertical
node engine/render.mjs cardboard --still 1,2,3 --out frames/cardboard        # check frames first
```

Change it without touching code: `--text.title "ONCE IN A TOWN"`, `--text.back "this side up"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "cardboard".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A little town cut from brown boxes: marker outlines, a few dabs of poster paint, wavy corrugation on every cut edge, tape, and fold-out props holding it up.
Motion: Pieces fold up from the table in turn and overshoot by a few degrees. The camera walks round to the back, so the tape and struts become the punchline.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Library: three.js r162 (MIT)
- Prompted by a cardboard diorama look seen in a reference picture. Built fresh.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
