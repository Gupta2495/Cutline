# Security X-ray

`xray` · Science

![Security X-ray](poster.jpg)

**Look.** Overlapping see-through objects on white: orange for organic, green for mixed, blue for metal, dark where things stack.

**Motion.** The belt moves at a constant crawl, stops, and a box draws itself round the thing you should notice.

**Good for.** Hidden contents, travel, investigations, product insides.

**Palette.** `#f8f5f1` `#e1d3b0` `#16202d` `#88a79f` `#f08538` `#37598e` `#379d3b`

## Render it

```sh
node engine/render.mjs xray --out xray.mp4                       # 1280x720
node engine/render.mjs xray --w 1080 --h 1920 --out xray_reel.mp4  # vertical
node engine/render.mjs xray --still 1,2,3 --out frames/xray        # check frames first
```

Change it without touching code: `--text.t "ITEM 3 OF 5"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "xray".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Overlapping see-through objects on white: orange for organic, green for mixed, blue for metal, dark where things stack.
Motion: The belt moves at a constant crawl, stops, and a box draws itself round the thing you should notice.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #502 Minimalist character animation
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Security X-ray

The code in this folder was written for this atlas. Nothing was copied from the sources above.
