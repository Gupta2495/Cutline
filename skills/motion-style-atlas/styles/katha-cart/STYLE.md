# Bullock cart journey

`katha-cart` · Culture

![Bullock cart journey](poster.jpg)

**Look.** Six painted cloth layers in deep green, indigo and old gold: hills, a fort, banana groves, a lotus pond and a flowering edge, all passing a small bullock cart with a flat-faced traveller.

**Motion.** The cart barely moves, only sways. Each layer slides at its own speed, wheels turn exactly as far as the road goes, petals drift the other way. Then the view pushes softly into a carved window.

**Good for.** Katha and folk tale series, journeys, pilgrimages, Dadi stories, chapter openings.

**From.** Rajasthan and Malwa.

**Palette.** `#1b3438` `#304864` `#386e4c` `#ab7853` `#804831` `#a78c92` `#dfd3c3`

## Render it

```sh
node engine/render.mjs katha-cart --out katha-cart.mp4                       # 1280x720
node engine/render.mjs katha-cart --w 1080 --h 1920 --out katha-cart_reel.mp4  # vertical
node engine/render.mjs katha-cart --still 1,2,3 --out frames/katha-cart        # check frames first
```

Change it without touching code: `--text.title "लंबी राह"`, `--text.part "1/5"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "katha-cart".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Six painted cloth layers in deep green, indigo and old gold: hills, a fort, banana groves, a lotus pond and a flowering edge, all passing a small bullock cart with a flat-faced traveller.
Motion: The cart barely moves, only sways. Each layer slides at its own speed, wheels turn exactly as far as the road goes, petals drift the other way. Then the view pushes softly into a carved window.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Idea: a cart that stays centred while painted land scrolls, seen in a Hindi katha reel. Nothing copied.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
