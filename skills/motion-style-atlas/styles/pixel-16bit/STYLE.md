# 16-bit pixel art

`pixel-16bit` · Screen

![16-bit pixel art](poster.jpg)

**Look.** A tiny fixed palette on a true low-resolution grid, one-pixel outlines, tiled ground, parallax hills and a text box.

**Motion.** Two to four frames per action, no in-betweens. Move whole pixels only; scroll layers at different whole speeds.

**Good for.** Games, nostalgia, folk quests, playful lessons.

**Palette.** `#363364` `#7e4a85` `#d66d72` `#85978f` `#9f5b3a` `#f8f8f9` `#fddd87`

## Render it

```sh
node engine/render.mjs pixel-16bit --out pixel-16bit.mp4                       # 1280x720
node engine/render.mjs pixel-16bit --w 1080 --h 1920 --out pixel-16bit_reel.mp4  # vertical
node engine/render.mjs pixel-16bit --still 1,2,3 --out frames/pixel-16bit        # check frames first
```

Change it without touching code: `--text.t "The well is dry again..."`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "pixel-16bit".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A tiny fixed palette on a true low-resolution grid, one-pixel outlines, tiled ground, parallax hills and a text box.
Motion: Two to four frames per action, no in-betweens. Move whole pixels only; scroll layers at different whole speeds.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #281 Magnetic flip signs
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): 16-bit Pixel RPG, 2.5D Pixel Art, Microgame Frenzy
- Cutline style library: #37 Pixel art 8-bit

The code in this folder was written for this atlas. Nothing was copied from the sources above.
