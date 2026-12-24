# Ink wash

`ink-wash` · Paint

![Ink wash](poster.jpg)

**Look.** Black ink in water on rice paper: soft misty mountains, dry-brush bark, wide empty space, and one small red seal.

**Motion.** One long breath. Ink bleeds outward from the stroke, mist drifts sideways, the boat moves almost imperceptibly, and the seal lands last.

**Good for.** Poetry, meditation, legends, rivers and mist.

**Palette.** `#ede8dd` `#d7d2c8` `#c0bcb4` `#0d0e0f` `#8a8882` `#af372d` `#4b4a48`

## Render it

```sh
node engine/render.mjs ink-wash --out ink-wash.mp4                       # 1280x720
node engine/render.mjs ink-wash --w 1080 --h 1920 --out ink-wash_reel.mp4  # vertical
node engine/render.mjs ink-wash --still 1,2,3 --out frames/ink-wash        # check frames first
```

Change it without touching code: `--text.title "रेवा"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "ink-wash".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Black ink in water on rice paper: soft misty mountains, dry-brush bark, wide empty space, and one small red seal.
Motion: One long breath. Ink bleeds outward from the stroke, mist drifts sideways, the boat moves almost imperceptibly, and the seal lands last.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #473 Chinese ink wash painting, #81 Split brush ink, #38 Airbrushed railway poster
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Chinese Ink Wash
- Cinetic (MIT): Ink on white
- Cutline style library: #93 Ink wash, #134 Stroke-by-stroke ink wash

The code in this folder was written for this atlas. Nothing was copied from the sources above.
