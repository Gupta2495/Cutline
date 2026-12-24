# Neon tubes

`neon-tubes` · Light

![Neon tubes](poster.jpg)

**Look.** Bent glass tubes with white-hot cores and coloured spill on a brick wall. Unlit sections stay visible as grey glass.

**Motion.** Switch on tube by tube with two or three stutters, then hold with a faint hum. One letter may buzz.

**Good for.** Night food, music, street stories, hooks.

**Palette.** `#070203` `#441110` `#d3cbcb` `#921c3d` `#bda5a9` `#1d3b3e` `#8b7c6d`

## Render it

```sh
node engine/render.mjs neon-tubes --out neon-tubes.mp4                       # 1280x720
node engine/render.mjs neon-tubes --w 1080 --h 1920 --out neon-tubes_reel.mp4  # vertical
node engine/render.mjs neon-tubes --still 1,2,3 --out frames/neon-tubes        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.title "चाय"`, `--text.sub "OPEN LATE"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "neon-tubes".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Bent glass tubes with white-hot cores and coloured spill on a brick wall. Unlit sections stay visible as grey glass.
Motion: Switch on tube by tube with two or three stutters, then hold with a faint hum. One letter may buzz.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #524 Hand-bent neon script, #208 Torch calligraphy, #303 The icicle beneath the ice
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Neon Tubes
- Cinetic (MIT): Light on contact
- Cutline style library: #7 Neon glow
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Neon edge lighting

The code in this folder was written for this atlas. Nothing was copied from the sources above.
