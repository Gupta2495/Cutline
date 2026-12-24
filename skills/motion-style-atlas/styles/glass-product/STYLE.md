# Glass product render

`glass-product` · 3D

![Glass product render](poster.jpg)

**Look.** A clear bottle on a coloured seamless ground: bent background, bright rims, tinted liquid and a pool of light in the shadow.

**Motion.** Turn slowly at one speed. Move the light, not the camera, and let the caustic slide across the floor.

**Good for.** Perfume, drinks, skincare, premium launches.

**Palette.** `#997f6f` `#b59784` `#7b675a` `#ad5f44` `#a03e2f` `#c6bfbb` `#e0d3d1`

## Render it

```sh
node engine/render.mjs glass-product --out glass-product.mp4                       # 1280x720
node engine/render.mjs glass-product --w 1080 --h 1920 --out glass-product_reel.mp4  # vertical
node engine/render.mjs glass-product --still 1,2,3 --out frames/glass-product        # check frames first
```

Change it without touching code: `--text.t "nuit"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "glass-product".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A clear bottle on a coloured seamless ground: bent background, bright rims, tinted liquid and a pool of light in the shadow.
Motion: Turn slowly at one speed. Move the light, not the camera, and let the caustic slide across the floor.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #42 Prismatic lantern glass, #312 Javanese batik
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Glass Product Render
- Cutline style library: #51 3D product spin
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Shaped light and glass

The code in this folder was written for this atlas. Nothing was copied from the sources above.
