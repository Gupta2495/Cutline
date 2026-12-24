# Text behind the subject

`text-behind` · Editorial

![Text behind the subject](poster.jpg)

**Look.** Giant condensed type sits between background and subject, so the figure overlaps the letters and the flat shot gains depth.

**Motion.** Type arrives from behind the figure and drifts opposite to it. The subject never moves off its spot.

**Good for.** Reels, talking heads, sport, posters.

**Palette.** `#914522` `#512824` `#c67337` `#eaa648` `#eee3d2` `#dcceb7` `#b8afa2`

## Render it

```sh
node engine/render.mjs text-behind --out text-behind.mp4                       # 1280x720
node engine/render.mjs text-behind --w 1080 --h 1920 --out text-behind_reel.mp4  # vertical
node engine/render.mjs text-behind --still 1,2,3 --out frames/text-behind        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.a "GIANT"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "text-behind".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Giant condensed type sits between background and subject, so the figure overlaps the letters and the flat shot gains depth.
Motion: Type arrives from behind the figure and drifts opposite to it. The subject never moves off its spot.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Cinetic (MIT): Depth text
- Cutline style library: #94 2.5D parallax, #130 Storytime reaction
- Library: Segment the person first (rembg or SAM), then place the type between

The code in this folder was written for this atlas. Nothing was copied from the sources above.
