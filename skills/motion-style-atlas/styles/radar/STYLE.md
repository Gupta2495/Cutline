# Radar sweep

`radar` · Science

![Radar sweep](poster.jpg)

**Look.** A green or amber disc, range rings, a rotating beam with a decaying tail, and targets that exist only when touched.

**Motion.** One revolution every two to three seconds, always. New information may appear only as the beam passes it.

**Good for.** Aviation, sea, weather, investigation, countdown.

**Palette.** `#010704` `#0a3317` `#1ea247` `#c9ebd1` `#6b7d71` `#46644f` `#99af9e`

## Render it

```sh
node engine/render.mjs radar --out radar.mp4                       # 1280x720
node engine/render.mjs radar --w 1080 --h 1920 --out radar_reel.mp4  # vertical
node engine/render.mjs radar --still 1,2,3 --out frames/radar        # check frames first
```

Change it without touching code: `--text.t "CONTACT 07"`, `--text.s "BRG 214  RNG 32"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "radar".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A green or amber disc, range rings, a rotating beam with a decaying tail, and targets that exist only when touched.
Motion: One revolution every two to three seconds, always. New information may appear only as the beam passes it.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Radar Sweep Documentary
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Target tracking animation

The code in this folder was written for this atlas. Nothing was copied from the sources above.
