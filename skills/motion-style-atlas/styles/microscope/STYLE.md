# Under the microscope

`microscope` · Science

![Under the microscope](poster.jpg)

**Look.** A lit round field with soft vignette, translucent cells with dark edges and bright halos, slight colour fringes.

**Motion.** Things drift, pulse and divide on their own time. Rack focus to change subject; nudge the slide, never cut.

**Good for.** Biology, health, food safety, hidden worlds.

**Palette.** `#030304` `#93a18a` `#b8c5b0` `#d3e1c9` `#718167` `#505a4a` `#383b31`

## Render it

```sh
node engine/render.mjs microscope --out microscope.mp4                       # 1280x720
node engine/render.mjs microscope --w 1080 --h 1920 --out microscope_reel.mp4  # vertical
node engine/render.mjs microscope --still 1,2,3 --out frames/microscope        # check frames first
```

Change it without touching code: `--text.t "400×"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "microscope".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A lit round field with soft vignette, translucent cells with dark edges and bright halos, slight colour fringes.
Motion: Things drift, pulse and divide on their own time. Rack focus to change subject; nudge the slide, never cut.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #6 Orbital backlight, #455 Hydraulic jump relief
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Under the Microscope
- Cutline style library: #128 Flat science journey

The code in this folder was written for this atlas. Nothing was copied from the sources above.
