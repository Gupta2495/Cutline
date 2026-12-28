# Tholu bommalata leather puppets

`tholu-bommalata` · Culture

![Tholu bommalata leather puppets](poster.jpg)

**Look.** Large jointed puppets of see-through dyed leather against a lamp-lit cloth: red, green and amber glow like glass, thick black outlines, thousands of pin-holes sparkling as jewellery.

**Motion.** Puppets slap flat on the cloth and turn sharp, pull back and go soft and huge. Arms swing from shoulder and elbow on sticks, and the whole screen breathes with the flame.

**Good for.** Ramayana and Mahabharata tales, night fairs, Andhra and Telangana stories, dance, drama hooks.

**From.** Nimmalakunta, Andhra Pradesh.

**Palette.** `#a0722b` `#b79349` `#d0b571` `#1c0501` `#7a5416` `#891901` `#143a08`

## Render it

```sh
node engine/render.mjs tholu-bommalata --out tholu-bommalata.mp4                       # 1280x720
node engine/render.mjs tholu-bommalata --w 1080 --h 1920 --out tholu-bommalata_reel.mp4  # vertical
node engine/render.mjs tholu-bommalata --still 1,2,3 --out frames/tholu-bommalata        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "tholu-bommalata".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Large jointed puppets of see-through dyed leather against a lamp-lit cloth: red, green and amber glow like glass, thick black outlines, thousands of pin-holes sparkling as jewellery.
Motion: Puppets slap flat on the cloth and turn sharp, pull back and go soft and huge. Arms swing from shoulder and elbow on sticks, and the whole screen breathes with the flame.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Prompted by a coloured shadow puppet look seen in a reel. Drawn fresh.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
