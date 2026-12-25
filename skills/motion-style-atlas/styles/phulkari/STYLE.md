# Phulkari

`phulkari` · Culture

![Phulkari](poster.jpg)

**Look.** Glossy untwisted silk in marigold, magenta, orange and white, laid in long flat stitches as diamonds and flowers on rust-brown handspun cotton. The same thread looks light or dark by its direction.

**Motion.** A needle counts threads and fills shapes in rows from the centre out. As the cloth tilts, vertical and horizontal stitches trade light and dark.

**Good for.** Punjab weddings, Baisakhi, grandmothers' trousseaus, warm titles, textile brands.

**From.** Punjab.

**Palette.** `#66200b` `#9c4c05` `#b48c10` `#aa1041` `#bfb8aa` `#9d8e7a` `#158d37`

## Render it

```sh
node engine/render.mjs phulkari --out phulkari.mp4                       # 1280x720
node engine/render.mjs phulkari --w 1080 --h 1920 --out phulkari_reel.mp4  # vertical
node engine/render.mjs phulkari --still 1,2,3 --out frames/phulkari        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "phulkari".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Glossy untwisted silk in marigold, magenta, orange and white, laid in long flat stitches as diamonds and flowers on rust-brown handspun cotton. The same thread looks light or dark by its direction.
Motion: A needle counts threads and fills shapes in rows from the centre out. As the cloth tilts, vertical and horizontal stitches trade light and dark.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
