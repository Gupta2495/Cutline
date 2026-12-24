# Art Nouveau

`art-nouveau` · Graphic

![Art Nouveau](poster.jpg)

**Look.** Long curving stems that whip back on themselves, a round halo behind the subject, muted olive, plum and old gold, thick outer contour and thin inner line.

**Motion.** Stems grow in one slow breath, curling at the tip before the flower opens. Hair, smoke and water follow the same curve.

**Good for.** Perfume, jewellery, tea, theatre, invitations, spring.

**Palette.** `#d6bf8e` `#536948` `#c0ab7f` `#353129` `#68495c` `#927d4f` `#b88d46`

## Render it

```sh
node engine/render.mjs art-nouveau --out art-nouveau.mp4                       # 1280x720
node engine/render.mjs art-nouveau --w 1080 --h 1920 --out art-nouveau_reel.mp4  # vertical
node engine/render.mjs art-nouveau --still 1,2,3 --out frames/art-nouveau        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.title "Le Paon"`, `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "art-nouveau".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Long curving stems that whip back on themselves, a round halo behind the subject, muted olive, plum and old gold, thick outer contour and thin inner line.
Motion: Stems grow in one slow breath, curling at the tip before the flower opens. Hair, smoke and water follow the same curve.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #169 Art Nouveau, #410 Symbolism

The code in this folder was written for this atlas. Nothing was copied from the sources above.
