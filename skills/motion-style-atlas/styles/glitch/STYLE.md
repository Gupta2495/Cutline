# Digital glitch

`glitch` · Screen

![Digital glitch](poster.jpg)

**Look.** A clean picture torn by horizontal slices, split into red and cyan, with chunks of the wrong image and hard digital noise.

**Motion.** Mostly still. Break it in bursts of three to six frames, then snap back clean. Never glitch for more than half a second.

**Good for.** Tension, tech failure, reveals, transitions.

**Palette.** `#040407` `#0d1490` `#08a76a` `#b9bbdd` `#5a5e5e` `#e10c56` `#caae60`

## Render it

```sh
node engine/render.mjs glitch --out glitch.mp4                       # 1280x720
node engine/render.mjs glitch --w 1080 --h 1920 --out glitch_reel.mp4  # vertical
node engine/render.mjs glitch --still 1,2,3 --out frames/glitch        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.title "SIGNAL LOST"`, `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "glitch".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A clean picture torn by horizontal slices, split into red and cyan, with chunks of the wrong image and hard digital noise.
Motion: Mostly still. Break it in bursts of three to six frames, then snap back clean. Never glitch for more than half a second.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #553 Digital glitch
- Cutline style library: #5 Glitch text

The code in this folder was written for this atlas. Nothing was copied from the sources above.
