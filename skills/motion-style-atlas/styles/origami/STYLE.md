# Origami

`origami` · Paper

![Origami](poster.jpg)

**Look.** Flat-shaded paper facets, one side coloured and one white, sharp creases and soft shadows on a plain ground.

**Motion.** Each fold is one hinge: lift, swing over, settle. Show the crease a moment before the fold happens.

**Good for.** Calm stories, peace, craft, transformations.

**Palette.** `#e8dcc8` `#dacdb9` `#da463b` `#ba332c` `#e8695e` `#9d9587` `#e99f96`

## Render it

```sh
node engine/render.mjs origami --out origami.mp4                       # 1280x720
node engine/render.mjs origami --w 1080 --h 1920 --out origami_reel.mp4  # vertical
node engine/render.mjs origami --still 1,2,3 --out frames/origami        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "origami".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Flat-shaded paper facets, one side coloured and one white, sharp creases and soft shadows on a plain ground.
Motion: Each fold is one hinge: lift, swing over, settle. Show the crease a moment before the fold happens.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #63 Brilliant cut
- Cutline style library: #23 Paper cut-out

The code in this folder was written for this atlas. Nothing was copied from the sources above.
