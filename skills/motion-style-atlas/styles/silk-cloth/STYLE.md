# Flowing silk

`silk-cloth` · Textile

![Flowing silk](poster.jpg)

**Look.** Heavy silk filling the frame, long soft folds, bright anisotropic sheen and a woven gold border that follows the cloth.

**Motion.** One travelling wave, slow and heavy, with smaller ripples riding on it. Reveal words or products as a fold passes.

**Good for.** Saris, luxury, dance, title backgrounds.

**Palette.** `#ca468a` `#a91b55` `#7c0b2b` `#400410` `#cba385` `#e7ddc2` `#8d6232`

## Render it

```sh
node engine/render.mjs silk-cloth --out silk-cloth.mp4                       # 1280x720
node engine/render.mjs silk-cloth --w 1080 --h 1920 --out silk-cloth_reel.mp4  # vertical
node engine/render.mjs silk-cloth --still 1,2,3 --out frames/silk-cloth        # check frames first
```

Change it without touching code: `--text.t "रेशम"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "silk-cloth".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Heavy silk filling the frame, long soft folds, bright anisotropic sheen and a woven gold border that follows the cloth.
Motion: One travelling wave, slow and heavy, with smaller ripples riding on it. Reveal words or products as a fold passes.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #22 Silk on china, #351 International Style glass architecture

The code in this folder was written for this atlas. Nothing was copied from the sources above.
