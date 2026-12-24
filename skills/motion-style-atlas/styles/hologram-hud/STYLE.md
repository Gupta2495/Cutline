# Hologram HUD

`hologram-hud` · Screen

![Hologram HUD](poster.jpg)

**Look.** Cyan light in dark air: a wireframe object on an emitter ring, thin arcs, tiny labels, scan lines and slight flicker.

**Motion.** Everything assembles from its centre outward in under a second, then rotates or ticks. Flicker in on, never off.

**Good for.** Future tech, briefings, games, product internals.

**Palette.** `#04090f` `#18333e` `#65a8b1` `#316f7d` `#a0c8cb` `#637074` `#989493`

## Render it

```sh
node engine/render.mjs hologram-hud --out hologram-hud.mp4                       # 1280x720
node engine/render.mjs hologram-hud --w 1080 --h 1920 --out hologram-hud_reel.mp4  # vertical
node engine/render.mjs hologram-hud --still 1,2,3 --out frames/hologram-hud        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.t "LAUNCH WINDOW"`, `--text.a "fuel"`, `--text.b "thrust"`, `--text.c "trim"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "hologram-hud".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Cyan light in dark air: a wireframe object on an emitter ring, thin arcs, tiny labels, scan lines and slight flicker.
Motion: Everything assembles from its centre outward in under a second, then rotates or ticks. Flicker in on, never off.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #558 Split-screen match cut
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Sci-fi Hologram HUD
- Cutline style library: #55 Holographic HUD

The code in this folder was written for this atlas. Nothing was copied from the sources above.
