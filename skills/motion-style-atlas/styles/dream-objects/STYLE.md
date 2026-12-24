# Surreal dreamscape

`dream-objects` · Paint

![Surreal dreamscape](poster.jpg)

**Look.** A smooth empty plain under a clean sky. A door stands alone and opens on the sea, a boat rests on a cloud, stairs stop in mid-air, and every object throws one long shadow.

**Motion.** Everything floats at a different slow speed, and one impossible thing happens calmly: the door opens and the tide comes out.

**Good for.** Dreams, poetry, psychology, songs, brand riddles.

**Palette.** `#4e8991` `#275571` `#9ab2ac` `#dfd5b6` `#cb9855` `#6f381c` `#9b6645`

## Render it

```sh
node engine/render.mjs dream-objects --out dream-objects.mp4                       # 1280x720
node engine/render.mjs dream-objects --w 1080 --h 1920 --out dream-objects_reel.mp4  # vertical
node engine/render.mjs dream-objects --still 1,2,3 --out frames/dream-objects        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "dream-objects".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A smooth empty plain under a clean sky. A door stands alone and opens on the sea, a boat rests on a cloud, stairs stop in mid-air, and every object throws one long shadow.
Motion: Everything floats at a different slow speed, and one impossible thing happens calmly: the door opens and the tide comes out.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #375 Surrealism, #368 Dada

The code in this folder was written for this atlas. Nothing was copied from the sources above.
