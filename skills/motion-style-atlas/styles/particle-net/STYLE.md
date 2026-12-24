# Linked particle field

`particle-net` · Graphic

![Linked particle field](poster.jpg)

**Look.** Small dots drifting on a deep flat colour, thin lines appearing between neighbours, one quiet headline in the clear middle.

**Motion.** Dots wander at constant speed. A pointer passes through and pulls lines towards it; the field never stops or loops visibly.

**Good for.** Tech, networks, community, hero backgrounds.

**Palette.** `#18103b` `#2f2c5c` `#54507a` `#f3fbff` `#767aa1` `#c4c8d8` `#a9a6b8`

## Render it

```sh
node engine/render.mjs particle-net --out particle-net.mp4                       # 1280x720
node engine/render.mjs particle-net --w 1080 --h 1920 --out particle-net_reel.mp4  # vertical
node engine/render.mjs particle-net --still 1,2,3 --out frames/particle-net        # check frames first
```

Change it without touching code: `--text.t "Connected"`, `--text.s "every dot knows its neighbours"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "particle-net".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Small dots drifting on a deep flat colour, thin lines appearing between neighbours, one quiet headline in the clear middle.
Motion: Dots wander at constant speed. A pointer passes through and pulls lines towards it; the field never stops or loops visibly.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Cinetic (MIT): Particle network
- Cutline style library: #23 Paper cut-out
- Library: particles.js 2.0.0 by Vincent Garreau (MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
