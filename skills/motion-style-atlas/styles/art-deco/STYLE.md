# Art Deco

`art-deco` · Graphic

![Art Deco](poster.jpg)

**Look.** Symmetric gold fans, stepped frames and thin parallel lines on midnight blue, with high-waisted display type.

**Motion.** Unfold everything from the centre line, mirrored, like lift doors. Lines draw; fans open; the title settles last.

**Good for.** Cinema, hotels, awards, jewellery, vintage city stories.

**Palette.** `#0b162b` `#a87635` `#847152` `#ecbd6c` `#624e38` `#c79953` `#ffea8b`

## Render it

```sh
node engine/render.mjs art-deco --out art-deco.mp4                       # 1280x720
node engine/render.mjs art-deco --w 1080 --h 1920 --out art-deco_reel.mp4  # vertical
node engine/render.mjs art-deco --still 1,2,3 --out frames/art-deco        # check frames first
```

Change it without touching code: `--text.title "REGAL"`, `--text.sub "TALKIES  ·  1934"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "art-deco".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Symmetric gold fans, stepped frames and thin parallel lines on midnight blue, with high-waisted display type.
Motion: Unfold everything from the centre line, mirrored, like lift doors. Lines draw; fans open; the title settles last.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #176 Art Deco, #344 Streamline Moderne, #232 Vienna Secession, #211 Fluted slab serifs
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Art Deco
- Cutline style library: #46 Art Deco

The code in this folder was written for this atlas. Nothing was copied from the sources above.
