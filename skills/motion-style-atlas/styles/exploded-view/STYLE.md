# Exploded view

`exploded-view` · Data

![Exploded view](poster.jpg)

**Look.** Clean shaded parts floating apart along one axis on a pale ground, each with a thin leader and a small number.

**Motion.** Ease the parts out in order, hold long enough to read, then snap it back together with a click.

**Good for.** Products, repairs, anatomy, recipes.

**Palette.** `#e1e5e9` `#9facbe` `#2a65d0` `#d75d27` `#1b489f` `#35343c` `#ff9869`

## Render it

```sh
node engine/render.mjs exploded-view --out exploded-view.mp4                       # 1280x720
node engine/render.mjs exploded-view --w 1080 --h 1920 --out exploded-view_reel.mp4  # vertical
node engine/render.mjs exploded-view --still 1,2,3 --out frames/exploded-view        # check frames first
```

Change it without touching code: `--text.a "cap"`, `--text.b "spring"`, `--text.c "refill"`, `--text.d "grip"`, `--text.e "barrel"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "exploded-view".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Clean shaded parts floating apart along one axis on a pale ground, each with a thin leader and a small number.
Motion: Ease the parts out in order, hold long enough to read, then snap it back together with a click.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #231 Exploded axial drawing, #224 Following cutaway, #454 Two-way louvre carving
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Exploded Teardown, Color-Coded Mechanism
- Cutline style library: #72 Science diagram, #106 3D object explainer
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Exploded technical view, Faceted 3D product view
- Library: Teardown (lead)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
