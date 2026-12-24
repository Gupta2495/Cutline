# Swiss grid

`swiss-grid` · Graphic

![Swiss grid](poster.jpg)

**Look.** Tight grotesk type locked to a visible grid, lots of white, one red shape doing all the work.

**Motion.** Everything moves along grid lines and stops dead on the beat. One element at a time; no fades, no bounce.

**Good for.** Brand films, announcements, talks, tech and design.

**Palette.** `#f3f1ed` `#111111` `#e3261b` `#484847` `#696867` `#c5c4c0` `#ec8f88`

## Render it

```sh
node engine/render.mjs swiss-grid --out swiss-grid.mp4                       # 1280x720
node engine/render.mjs swiss-grid --w 1080 --h 1920 --out swiss-grid_reel.mp4  # vertical
node engine/render.mjs swiss-grid --still 1,2,3 --out frames/swiss-grid        # check frames first
```

Change it without touching code: `--text.a "form"`, `--text.b "follows"`, `--text.c "flow"`, `--text.sub "Lecture series 12 – 18 March"`, `--text.num "07"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "swiss-grid".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Tight grotesk type locked to a visible grid, lots of white, one red shape doing all the work.
Motion: Everything moves along grid lines and stops dead on the beat. One element at a time; no fades, no bounce.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #134 Swiss International Typographic Style, #351 International Style glass architecture
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Swiss Motion Graphics
- Cinetic (MIT): Drafting, Swiss poster type
- Cutline style library: #3 Swiss minimal

The code in this folder was written for this atlas. Nothing was copied from the sources above.
