# Comic panels

`comic-panels` · Cartoon

![Comic panels](poster.jpg)

**Look.** Heavy ink outlines, flat colour with Ben-Day shadow, white gutters, caption boxes and one panel that breaks the grid.

**Motion.** Slam panels in on the beat, hold the camera on each, then pull out to the full page. Move inside a panel only slightly.

**Good for.** History, jokes, heroes, step-by-step drama.

**Palette.** `#f0c664` `#f8f0dc` `#3e3759` `#407e95` `#db5b2d` `#1b171d` `#7f442c`

## Render it

```sh
node engine/render.mjs comic-panels --out comic-panels.mp4                       # 1280x720
node engine/render.mjs comic-panels --w 1080 --h 1920 --out comic-panels_reel.mp4  # vertical
node engine/render.mjs comic-panels --still 1,2,3 --out frames/comic-panels        # check frames first
```

Change it without touching code: `--text.a "No fuel.|No signal."`, `--text.b "Then I heard it."`, `--text.s "VRRRMM!"`, `--text.d "Hop in, beta."`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "comic-panels".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Heavy ink outlines, flat colour with Ben-Day shadow, white gutters, caption boxes and one panel that breaks the grid.
Motion: Slam panels in on the beat, hold the camera on each, then pull out to the full page. Move inside a panel only slightly.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #406 Gravity histogram
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Comic History Cartoon
- Cutline style library: #34 Comic panels

The code in this folder was written for this atlas. Nothing was copied from the sources above.
