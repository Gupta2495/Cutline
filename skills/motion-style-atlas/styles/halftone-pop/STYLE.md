# Halftone pop art

`halftone-pop` · Print

![Halftone pop art](poster.jpg)

**Look.** Ben-Day dots, flat primaries and a heavy black keyline, printed on slightly yellow comic stock.

**Motion.** Punch in with a hard scale overshoot, hold, then snap the background to the next colour on the beat. Dots grow and shrink; outlines never move alone.

**Good for.** Punchlines, reactions, product drops, comic panels.

**Palette.** `#fcecaa` `#dca44f` `#111116` `#c41b1e` `#5f433a` `#2168a1` `#9ec4db`

## Render it

```sh
node engine/render.mjs halftone-pop --out halftone-pop.mp4                       # 1280x720
node engine/render.mjs halftone-pop --w 1080 --h 1920 --out halftone-pop_reel.mp4  # vertical
node engine/render.mjs halftone-pop --still 1,2,3 --out frames/halftone-pop        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.title "BEEP!"`, `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, skin).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "halftone-pop".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Ben-Day dots, flat primaries and a heavy black keyline, printed on slightly yellow comic stock.
Motion: Punch in with a hard scale overshoot, hold, then snap the background to the next colour on the beat. Dots grow and shrink; outlines never move alone.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #456 Pop Art, #496 Comic book animation, #449 Editorial halftone, #594 Newspaper comic strip
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Pop Art
- Cutline style library: #34 Comic panels
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Halftone comic panel

The code in this folder was written for this atlas. Nothing was copied from the sources above.
