# Wireframe vector

`wireframe-vector` · Screen

![Wireframe vector](poster.jpg)

**Look.** Thin glowing lines on black, hidden lines removed, a grid ground, simple solids and arcade read-outs.

**Motion.** Fly at constant speed over the grid; objects appear at the horizon and pass. Lines never fade, they only arrive.

**Good for.** Retro computing, architecture previews, flight, games.

**Palette.** `#050906` `#185042` `#37947c` `#543c2d` `#75bfaf` `#a98d7f` `#cdd5d2`

## Render it

```sh
node engine/render.mjs wireframe-vector --out wireframe-vector.mp4                       # 1280x720
node engine/render.mjs wireframe-vector --w 1080 --h 1920 --out wireframe-vector_reel.mp4  # vertical
node engine/render.mjs wireframe-vector --still 1,2,3 --out frames/wireframe-vector        # check frames first
```

Change it without touching code: `--text.a "ALT"`, `--text.b "SPD"`, `--text.t "APPROACH"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "wireframe-vector".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Thin glowing lines on black, hidden lines removed, a grid ground, simple solids and arcade read-outs.
Motion: Fly at constant speed over the grid; objects appear at the horizon and pass. Lines never fade, they only arrive.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #558 Split-screen match cut, #293 Korean jogakbo
- Cutline style library: #57 Wireframe grid

The code in this folder was written for this atlas. Nothing was copied from the sources above.
