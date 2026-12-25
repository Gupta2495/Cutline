# Chittara

`chittara` · Culture

![Chittara](poster.jpg)

**Look.** Ruled white, black and ochre lines on a red earth wall. Ladders, lattices and interlaced borders build a tall wedding chariot, with tiny comb-like people and birds.

**Motion.** Every element is made of repeated straight strokes, so it grows like counting: verticals, then rungs, then crossings. Nothing curves, nothing hurries.

**Good for.** Karnataka stories, weddings, geometry, weaving, architecture titles.

**From.** Deewaru community of Shivamogga, Karnataka.

**Palette.** `#7a2514` `#621f10` `#b7aa99` `#988776` `#7d582e` `#cec4b2` `#aa7733`

## Render it

```sh
node engine/render.mjs chittara --out chittara.mp4                       # 1280x720
node engine/render.mjs chittara --w 1080 --h 1920 --out chittara_reel.mp4  # vertical
node engine/render.mjs chittara --still 1,2,3 --out frames/chittara        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "chittara".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Ruled white, black and ochre lines on a red earth wall. Ladders, lattices and interlaced borders build a tall wedding chariot, with tiny comb-like people and birds.
Motion: Every element is made of repeated straight strokes, so it grows like counting: verticals, then rungs, then crossings. Nothing curves, nothing hurries.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
