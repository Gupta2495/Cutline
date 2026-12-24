# Synthwave

`synthwave` · Retro

![Synthwave](poster.jpg)

**Look.** A striped magenta sun sinks behind wire mountains over a neon grid; chrome italic letters catch the horizon line.

**Motion.** Drive forward forever at constant speed. Pulse the grid on the kick and flash the title on the snare.

**Good for.** Tech nostalgia, music, gaming, night drives.

**Palette.** `#270837` `#6f1f6b` `#ea39c1` `#3547ad` `#ff92a6` `#ffde93` `#ade7f4`

## Render it

```sh
node engine/render.mjs synthwave --out synthwave.mp4                       # 1280x720
node engine/render.mjs synthwave --w 1080 --h 1920 --out synthwave_reel.mp4  # vertical
node engine/render.mjs synthwave --still 1,2,3 --out frames/synthwave        # check frames first
```

Change it without touching code: `--text.title "NIGHTDRIVE"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "synthwave".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A striped magenta sun sinks behind wire mountains over a neon grid; chrome italic letters catch the horizon line.
Motion: Drive forward forever at constant speed. Pulse the grid on the kick and flash the title on the snare.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #552 Synthwave, #536 Hidden-line wireframe
- Cutline style library: #42 Synthwave, #41 Vaporwave

The code in this folder was written for this atlas. Nothing was copied from the sources above.
