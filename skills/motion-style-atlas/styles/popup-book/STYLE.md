# Pop-up book

`popup-book` · Paper

![Pop-up book](poster.jpg)

**Look.** Thick card layers standing on an open book, white cut edges, cast shadows and slightly naive printed colour.

**Motion.** The spread opens and every layer rises on its hinge at a different speed. Close it to end the scene.

**Good for.** Fairy tales, festivals, places, children.

**Palette.** `#875537` `#a1bb86` `#fdb965` `#e97638` `#64944c` `#fbf7e0` `#42889b`

## Render it

```sh
node engine/render.mjs popup-book --out popup-book.mp4                       # 1280x720
node engine/render.mjs popup-book --w 1080 --h 1920 --out popup-book_reel.mp4  # vertical
node engine/render.mjs popup-book --still 1,2,3 --out frames/popup-book        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "popup-book".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Thick card layers standing on an open book, white cut edges, cast shadows and slightly naive printed colour.
Motion: The spread opens and every layer rises on its hinge at a different speed. Close it to end the scene.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #189 Contact print under suction
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Paper Pop-up Book
- Cutline style library: #39 Storybook

The code in this folder was written for this atlas. Nothing was copied from the sources above.
