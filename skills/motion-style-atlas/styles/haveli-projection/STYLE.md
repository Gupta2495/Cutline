# Haveli light show

`haveli-projection` · Light

![Haveli light show](poster.jpg)

**Look.** A carved stone front in the dark, lit only by moving light that knows where every arch, balcony and lattice is. Saffron, magenta, teal and white on sandstone, with real carving still showing through.

**Motion.** The light first finds the edges, then fills the arches one by one, then the whole wall seems to turn into tiles, flowers and falling water. Changes land together, like beats.

**Good for.** Festivals, city events, heritage, brand nights, music, announcements.

**Note.** Four parts, about two seconds each: edges, arches, tiles, water. The house is invented, so do not caption it with a real name.

**Palette.** `#deaf65` `#583e49` `#715ba3` `#c45164` `#d4d0b7` `#1b121b` `#48a286`

## Render it

```sh
node engine/render.mjs haveli-projection --out haveli-projection.mp4                       # 1280x720
node engine/render.mjs haveli-projection --w 1080 --h 1920 --out haveli-projection_reel.mp4  # vertical
node engine/render.mjs haveli-projection --still 1,2,3 --out frames/haveli-projection        # check frames first
```

Change it without touching code: `--pal.main "#c8321f"` (roles: a, b, c, d).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "haveli-projection".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A carved stone front in the dark, lit only by moving light that knows where every arch, balcony and lattice is. Saffron, magenta, teal and white on sandstone, with real carving still showing through.
Motion: The light first finds the edges, then fills the arches one by one, then the whole wall seems to turn into tiles, flowers and falling water. Changes land together, like beats.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Projection mapping on buildings is a common light-show form; the wall here is an invented one.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
