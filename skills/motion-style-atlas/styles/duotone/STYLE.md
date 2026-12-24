# Duotone editorial

`duotone` · Print

![Duotone editorial](poster.jpg)

**Look.** Every picture squeezed into two inks with a visible line screen, cropped hard, with calm editorial type on top.

**Motion.** Swap the ink pair on the cut. Slow push on the image while the caption block slides on a grid.

**Good for.** Magazines, podcasts, essays, playlists.

**Palette.** `#e8d267` `#b8b05a` `#435c3b` `#81884c` `#11392d` `#fdf5e1` `#e4dbaf`

## Render it

```sh
node engine/render.mjs duotone --out duotone.mp4                       # 1280x720
node engine/render.mjs duotone --w 1080 --h 1920 --out duotone_reel.mp4  # vertical
node engine/render.mjs duotone --still 1,2,3 --out frames/duotone        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.title "After the rains"`, `--text.sub "ISSUE 14"`, `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, main, main2, accent).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "duotone".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Every picture squeezed into two inks with a visible line screen, cropped hard, with calm editorial type on top.
Motion: Swap the ink pair on the cut. Slow push on the image while the caption block slides on a grid.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #557 Editorial duotone, #509 Two-tone graphic silhouettes, #517 Sachplakat object poster, #522 Didone fashion masthead
- Cinetic (MIT): Folio
- Cutline style library: #49 Newspaper print, #68 Quote card
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Duotone screen print

The code in this folder was written for this atlas. Nothing was copied from the sources above.
