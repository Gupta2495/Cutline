# Chibi vinyl mascot

`vinyl-mascot` · 3D

![Chibi vinyl mascot](poster.jpg)

**Look.** Huge head, tiny body, glossy vinyl, two dots for eyes, blush, one accessory, a candy-coloured round stage.

**Motion.** Anticipate, hop, squash, settle, wave. Eyes blink on the settle. One idea per loop, played for charm.

**Good for.** Brand mascots, stickers, apps, kids, festivals.

**Palette.** `#dfd1ca` `#dce4e5` `#8ca6b8` `#b49b7c` `#434e6b` `#212029` `#6f5147`

## Render it

```sh
node engine/render.mjs vinyl-mascot --out vinyl-mascot.mp4                       # 1280x720
node engine/render.mjs vinyl-mascot --w 1080 --h 1920 --out vinyl-mascot_reel.mp4  # vertical
node engine/render.mjs vinyl-mascot --still 1,2,3 --out frames/vinyl-mascot        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "vinyl-mascot".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Huge head, tiny body, glossy vinyl, two dots for eyes, blush, one accessory, a candy-coloured round stage.
Motion: Anticipate, hop, squash, settle, wave. Eyes blink on the settle. One idea per loop, played for charm.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #189 Contact print under suction, #4 Thumbprint clay
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): vinyl-toy
- Cutline style library: #36 Clay look, #140 Cross-stitch
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Vinyl toy mascot

The code in this folder was written for this atlas. Nothing was copied from the sources above.
