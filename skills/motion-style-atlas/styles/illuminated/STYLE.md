# Illuminated manuscript

`illuminated` · Culture

![Illuminated manuscript](poster.jpg)

**Look.** A giant decorated initial in burnished gold and lapis, vines curling through the margin, and dark blackletter on vellum.

**Motion.** Gild first, paint second, write last. Gold only moves when the page tilts to the candle.

**Good for.** Origin myths, chapter openings, book trailers.

**Palette.** `#e0d2b2` `#c8b693` `#1e3a79` `#a99169` `#344b36` `#836535` `#a6271f`

## Render it

```sh
node engine/render.mjs illuminated --out illuminated.mp4                       # 1280x720
node engine/render.mjs illuminated --w 1080 --h 1920 --out illuminated_reel.mp4  # vertical
node engine/render.mjs illuminated --still 1,2,3 --out frames/illuminated        # check frames first
```

Change it without touching code: `--text.initial "A"`, `--text.title "nd the river turned"`, `--text.sub "west, against all the others, and so it is called the maiden."`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "illuminated".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A giant decorated initial in burnished gold and lapis, vines curling through the margin, and dark blackletter on vellum.
Motion: Gild first, paint second, write last. Gold only moves when the page tilts to the candle.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #579 Historiated initial, #610 Byzantine icon painting
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Gilded Illumination
- Cutline style library: #79 History scroll, #141 Leonardo codex

The code in this folder was written for this atlas. Nothing was copied from the sources above.
