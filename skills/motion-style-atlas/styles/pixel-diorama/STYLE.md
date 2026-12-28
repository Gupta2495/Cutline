# Pixel diorama

`pixel-diorama` · Screen

![Pixel diorama](poster.jpg)

**Look.** A tiny ghat town of pixel-textured blocks under real light: flat sprites with long shadows, warm lamps, dark water with moving glints, and a lens that keeps only a narrow band sharp.

**Motion.** Sprites move on 8 frames a second while the camera glides smoothly, which is the whole trick. Lamps flicker, the boy walks to the water, a lamp floats away, then the text box types.

**Good for.** Games, folk quests, bedtime stories, festival nights, nostalgic explainers.

**Palette.** `#1e2032` `#611d20` `#8e6158` `#a43b2b` `#d07b4e` `#e0ae81` `#f4e9d2`

## Render it

```sh
node engine/render.mjs pixel-diorama --out pixel-diorama.mp4                       # 1280x720
node engine/render.mjs pixel-diorama --w 1080 --h 1920 --out pixel-diorama_reel.mp4  # vertical
node engine/render.mjs pixel-diorama --still 1,2,3 --out frames/pixel-diorama        # check frames first
```

Change it without touching code: `--text.say "दीया लेने कौन आया?"`, `--text.who "दादी"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "pixel-diorama".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A tiny ghat town of pixel-textured blocks under real light: flat sprites with long shadows, warm lamps, dark water with moving glints, and a lens that keeps only a narrow band sharp.
Motion: Sprites move on 8 frames a second while the camera glides smoothly, which is the whole trick. Lamps flicker, the boy walks to the water, a lamp floats away, then the text box types.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Library: three.js r162 (MIT)
- Prompted by a pixel sprites in a 3D set look seen in a reference picture. Every sprite and tile is drawn here in code.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
