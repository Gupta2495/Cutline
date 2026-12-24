# Patchwork quilt

`patchwork` · Textile

![Patchwork quilt](poster.jpg)

**Look.** Printed cotton triangles and squares pieced into stars and flying geese, soft puffs between the quilting lines, tiny running stitches and worn edges.

**Motion.** Patches drop into their seams with a soft bounce, the stitches run along, then the whole quilt breathes as if someone is asleep under it.

**Good for.** Home, grandmothers, memory, family history, winter, charity.

**Palette.** `#918b7e` `#b5af9f` `#726357` `#8e3b30` `#323c49` `#aa7e4a` `#46707f`

## Render it

```sh
node engine/render.mjs patchwork --out patchwork.mp4                       # 1280x720
node engine/render.mjs patchwork --w 1080 --h 1920 --out patchwork_reel.mp4  # vertical
node engine/render.mjs patchwork --still 1,2,3 --out frames/patchwork        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "patchwork".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Printed cotton triangles and squares pieced into stars and flying geese, soft puffs between the quilting lines, tiny running stitches and worn edges.
Motion: Patches drop into their seams with a soft bounce, the stitches run along, then the whole quilt breathes as if someone is asleep under it.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #405 Hawaiian quilting, #306 Sliding clay

The code in this folder was written for this atlas. Nothing was copied from the sources above.
