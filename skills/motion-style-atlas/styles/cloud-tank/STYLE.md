# Ink in water

`cloud-tank` · Light

![Ink in water](poster.jpg)

**Look.** Coloured ink billowing through clear water on white or black, cauliflower edges, thin veils and no straight lines.

**Motion.** Fast at the drop, then endlessly slower. Shoot at double speed and play back at half; reverse it to gather a title.

**Good for.** Titles, creation myths, mood, mystery.

**Palette.** `#e6e7e9` `#272b68` `#e69489` `#dd5f43` `#cf1a27` `#8c8daa` `#362018`

## Render it

```sh
node engine/render.mjs cloud-tank --out cloud-tank.mp4                       # 1280x720
node engine/render.mjs cloud-tank --w 1080 --h 1920 --out cloud-tank_reel.mp4  # vertical
node engine/render.mjs cloud-tank --still 1,2,3 --out frames/cloud-tank        # check frames first
```

Change it without touching code: `--text.t "before the storm"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "cloud-tank".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Coloured ink billowing through clear water on white or black, cauliflower edges, thin veils and no straight lines.
Motion: Fast at the drop, then endlessly slower. Shoot at double speed and play back at half; reverse it to gather a title.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #57 Piped gingerbread, #201 Ring flash rodeo

The code in this folder was written for this atlas. Nothing was copied from the sources above.
