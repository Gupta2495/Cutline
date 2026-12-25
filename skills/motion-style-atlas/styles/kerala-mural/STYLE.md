# Kerala mural

`kerala-mural` · Culture

![Kerala mural](poster.jpg)

**Look.** Only five colours: ochre red, ochre yellow, green, lamp black and bare white plaster. Full curved forms with dotted, stippled shading at the edges, heavy ornaments and long calm eyes.

**Motion.** Yellow goes on first, then red, then green, and black line last, the order painters keep. Then the picture breathes: an ear moves, an umbrella turns, a lamp flickers.

**Good for.** Kerala temples, Onam, Thrissur Pooram, Ayurveda, epic portraits.

**From.** Kerala temples.

**Palette.** `#8f2d19` `#22170f` `#9d6b21` `#bf8129` `#4c582a` `#afa28d` `#dfd3bb`

## Render it

```sh
node engine/render.mjs kerala-mural --out kerala-mural.mp4                       # 1280x720
node engine/render.mjs kerala-mural --w 1080 --h 1920 --out kerala-mural_reel.mp4  # vertical
node engine/render.mjs kerala-mural --still 1,2,3 --out frames/kerala-mural        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "kerala-mural".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Only five colours: ochre red, ochre yellow, green, lamp black and bare white plaster. Full curved forms with dotted, stippled shading at the edges, heavy ornaments and long calm eyes.
Motion: Yellow goes on first, then red, then green, and black line last, the order painters keep. Then the picture breathes: an ear moves, an umbrella turns, a lamp flickers.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
