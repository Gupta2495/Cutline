# Kinetic typography

`kinetic-type` · Graphic

![Kinetic typography](poster.jpg)

**Look.** Words fill the frame edge to edge and change size, weight and colour with the voice. No illustration at all.

**Motion.** One word per beat. Each enters with a different verb: slam, stretch, slide, split. The important word gets a hold and a flood of colour.

**Good for.** Hooks, quotes, speeches, promos.

**Palette.** `#111111` `#ff4b1f` `#2c1712` `#cd3e1b` `#6e2716` `#211511` `#552114`

## Render it

```sh
node engine/render.mjs kinetic-type --out kinetic-type.mp4                       # 1280x720
node engine/render.mjs kinetic-type --w 1080 --h 1920 --out kinetic-type_reel.mp4  # vertical
node engine/render.mjs kinetic-type --still 1,2,3 --out frames/kinetic-type        # check frames first
```

Change it without touching code: `--text.words "STOP SCROLLING. THIS STORY IS TRUE."`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "kinetic-type".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Words fill the frame edge to edge and change size, weight and colour with the voice. No illustration at all.
Motion: One word per beat. Each enters with a different verb: slam, stretch, slide, split. The important word gets a hold and a flood of colour.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #521 Variable-width kinetic typography, #162 Confectionery in register
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Text Flash Cuts
- Cinetic (MIT): Shout, Lettering and motion
- Cutline style library: #1 Kinetic typography, #8 Split-screen type, #61 Reel hook, #115 Poster colour-block type
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Kinetic typography, Kinetic Typography (Pandora Paradox)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
