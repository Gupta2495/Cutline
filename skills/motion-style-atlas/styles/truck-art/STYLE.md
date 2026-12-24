# Truck art

`truck-art` · Culture

![Truck art](poster.jpg)

**Look.** Glossy enamel in orange, pink, green and blue, petals blended in one brush load, drop-shadow lettering, painted birds, reflectors and black tassels.

**Motion.** The whole panel rattles like an engine at idle. Lettering pops on, petals open, lamps blink and tassels swing late.

**Good for.** Road trips, food, humour, small business, India city stories.

**Palette.** `#e09d0b` `#ca1b5c` `#0a7658` `#0d5287` `#211514` `#d75e9e` `#cdd3b0`

## Render it

```sh
node engine/render.mjs truck-art --out truck-art.mp4                       # 1280x720
node engine/render.mjs truck-art --w 1080 --h 1920 --out truck-art_reel.mp4  # vertical
node engine/render.mjs truck-art --still 1,2,3 --out frames/truck-art        # check frames first
```

Change it without touching code: `--text.top "HORN"`, `--text.mid "OK"`, `--text.bot "PLEASE"`, `--text.hi "फिर मिलेंगे"`, `--text.plate "USE DIPPER AT NIGHT"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "truck-art".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Glossy enamel in orange, pink, green and blue, petals blended in one brush load, drop-shadow lettering, painted birds, reflectors and black tassels.
Motion: The whole panel rattles like an engine at idle. Lettering pops on, petals open, lamps blink and tassels swing late.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
