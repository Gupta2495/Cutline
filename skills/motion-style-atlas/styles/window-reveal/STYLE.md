# Window-mask title reveal

`window-reveal` · Editorial

![Window-mask title reveal](poster.jpg)

**Look.** The place framed by a dark doorway or cave edge, a wide title tucked behind the frame, picture strips sliding at the sides.

**Motion.** Push through the opening while the title rises from behind its lower edge. Frame, title and view move at three speeds.

**Good for.** Travel reels, heritage, hotels, chapter openers.

**Palette.** `#170e10` `#e2a880` `#74576f` `#623842` `#ba8472` `#f3e8d3` `#e3d2b6`

## Render it

```sh
node engine/render.mjs window-reveal --out window-reveal.mp4                       # 1280x720
node engine/render.mjs window-reveal --w 1080 --h 1920 --out window-reveal_reel.mp4  # vertical
node engine/render.mjs window-reveal --still 1,2,3 --out frames/window-reveal        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.a "MANDU"`, `--text.b "in the rain"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "window-reveal".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: The place framed by a dark doorway or cave edge, a wide title tucked behind the frame, picture strips sliding at the sides.
Motion: Push through the opening while the title rises from behind its lower edge. Frame, title and view move at three speeds.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): papercut
- Cinetic (MIT): Mask reveal, Parallax
- Cutline style library: #111 Anime opening, #130 Storytime reaction

The code in this folder was written for this atlas. Nothing was copied from the sources above.
