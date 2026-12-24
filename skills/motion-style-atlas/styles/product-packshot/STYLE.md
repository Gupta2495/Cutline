# Product packshot

`product-packshot` · 3D

![Product packshot](poster.jpg)

**Look.** One pack, dead centre, real label artwork, a two-tone set, soft big light, clean contact shadow and a few props.

**Motion.** Spin in fast, settle facing front with a small overshoot, then drift. Props land around it on the beat.

**Good for.** Shops, launches, ads, menus.

**Palette.** `#decc6a` `#cf8d4b` `#63300d` `#568365` `#e2dbcb` `#142817` `#c24e26`

## Render it

```sh
node engine/render.mjs product-packshot --out product-packshot.mp4                       # 1280x720
node engine/render.mjs product-packshot --w 1080 --h 1920 --out product-packshot_reel.mp4  # vertical
node engine/render.mjs product-packshot --still 1,2,3 --out frames/product-packshot        # check frames first
```

Change it without touching code: `--text.a "चाय"`, `--text.b "ASSAM  •  125 g"`, `--text.c "Kadak"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "product-packshot".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: One pack, dead centre, real label artwork, a two-tone set, soft big light, clean contact shadow and a few props.
Motion: Spin in fast, settle facing front with a small overshoot, then drift. Props land around it on the beat.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #42 Prismatic lantern glass, #312 Javanese batik
- Cinetic (MIT): Hero object, Product render
- Cutline style library: #51 3D product spin, #130 Storytime reaction
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Studio packshot

The code in this folder was written for this atlas. Nothing was copied from the sources above.
