# Schlieren air image

`schlieren` · Science

![Schlieren air image](poster.jpg)

**Look.** A round mirror field in soft grey green. Objects are black silhouettes; heat, breath and sound appear as rippling light and dark smoke with no colour of its own.

**Motion.** Real time or slower. Plumes climb, shear and roll up. Start with nothing visible, then light the flame.

**Good for.** Physics, cooking, breath and illness, sound, engineering.

**Palette.** `#060606` `#727e74` `#535d56` `#919f93` `#262d2a` `#c5d6c6` `#f6f9e1`

## Render it

```sh
node engine/render.mjs schlieren --out schlieren.mp4                       # 1280x720
node engine/render.mjs schlieren --w 1080 --h 1920 --out schlieren_reel.mp4  # vertical
node engine/render.mjs schlieren --still 1,2,3 --out frames/schlieren        # check frames first
```

Change it without touching code: `--text.a "warm breath"`, `--text.b "flame"`, `--text.c "knife edge, 0.2 mm"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "schlieren".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A round mirror field in soft grey green. Objects are black silhouettes; heat, breath and sound appear as rippling light and dark smoke with no colour of its own.
Motion: Real time or slower. Plumes climb, shear and roll up. Start with nothing visible, then light the flame.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #84 Knife-edge schlieren, #79 Refracted breath

The code in this folder was written for this atlas. Nothing was copied from the sources above.
