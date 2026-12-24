# Card deck shuffle

`card-shuffle` · Graphic

![Card deck shuffle](poster.jpg)

**Look.** Rounded cards with one symbol and one word each, thick paper edge, soft stacked shadows, saturated flat backs.

**Motion.** Deck lands, fans in an arc, flips card by card, deals into a row, gathers again. Every step overlaps the one before.

**Good for.** Lists, features, tips, choices, event line-ups.

**Palette.** `#f3f0e8` `#2f2535` `#7d4de3` `#2d97c0` `#f0597d` `#ffb703` `#706972`

## Render it

```sh
node engine/render.mjs card-shuffle --out card-shuffle.mp4                       # 1280x720
node engine/render.mjs card-shuffle --w 1080 --h 1920 --out card-shuffle_reel.mp4  # vertical
node engine/render.mjs card-shuffle --still 1,2,3 --out frames/card-shuffle        # check frames first
```

Change it without touching code: `--text.t "Plan|Shoot|Cut|Post|Rest"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "card-shuffle".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Rounded cards with one symbol and one word each, thick paper edge, soft stacked shadows, saturated flat backs.
Motion: Deck lands, fans in an arc, flips card by card, deals into a row, gathers again. Every step overlaps the one before.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Cinetic (MIT): Card stack
- Cutline style library: #54 App walkthrough
- Library: anime.js 4.2.2 by Julian Garnier (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
