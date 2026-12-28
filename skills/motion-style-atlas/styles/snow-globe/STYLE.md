# Snow globe

`snow-globe` · Craft

![Snow globe](poster.jpg)

**Look.** A heavy glass ball on a turned wooden base with a brass plate. The scene inside bulges a little, snow settles on its floor, and a window is mirrored on the glass.

**Motion.** Someone has just shaken it: the ball rocks, snow swirls round hard, slows, and falls straight. The scene inside never moves faster than the snow.

**Good for.** Memories, greetings, winter, gifts, “a small world of ours”, endings.

**Note.** Any scene or subject goes inside: `--scene ghat`, `--subject elephant`. Words on the plate: `--text.plate`.

**Palette.** `#2c1610` `#522b1b` `#92b5d6` `#f3f5f3` `#758ea2` `#a9523d` `#c3a799`

## Render it

```sh
node engine/render.mjs snow-globe --out snow-globe.mp4                       # 1280x720
node engine/render.mjs snow-globe --w 1080 --h 1920 --out snow-globe_reel.mp4  # vertical
node engine/render.mjs snow-globe --still 1,2,3 --out frames/snow-globe        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.plate "Home, in winter"`, `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, water, water2, main).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "snow-globe".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A heavy glass ball on a turned wooden base with a brass plate. The scene inside bulges a little, snow settles on its floor, and a window is mirrored on the glass.
Motion: Someone has just shaken it: the ball rocks, snow swirls round hard, slows, and falls straight. The scene inside never moves faster than the snow.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- A snow globe is an old souvenir form. Own drawing and glass.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
