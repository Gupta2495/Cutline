# Thermal camera

`thermal` · Science

![Thermal camera](poster.jpg)

**Look.** Blurred heat blobs in an iron palette, low resolution, a colour scale, crosshair and temperature read-outs.

**Motion.** Heat lingers. Leave fading handprints and trails; numbers update four times a second.

**Good for.** Health, energy loss, wildlife, suspense.

**Palette.** `#260345` `#3a055e` `#cf7020` `#8a1a55` `#dfb943` `#e6e3d0` `#a899b4`

## Render it

```sh
node engine/render.mjs thermal --out thermal.mp4                       # 1280x720
node engine/render.mjs thermal --w 1080 --h 1920 --out thermal_reel.mp4  # vertical
node engine/render.mjs thermal --still 1,2,3 --out frames/thermal        # check frames first
```

Change it without touching code: `--text.a "36.4"`, `--text.b "21.8"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "thermal".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Blurred heat blobs in an iron palette, low resolution, a colour scale, crosshair and temperature read-outs.
Motion: Heat lingers. Leave fading handprints and trails; numbers update four times a second.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #502 Minimalist character animation
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Thermal Camera

The code in this folder was written for this atlas. Nothing was copied from the sources above.
