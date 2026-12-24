# Strange attractor

`attractor` · Science

![Strange attractor](poster.jpg)

**Look.** A luminous knot of millions of accumulated points on black: silk where the path is busy, single threads where it is rare.

**Motion.** Change one parameter very slowly and let the shape breathe. Rotate no more than twenty degrees in a shot.

**Good for.** Chaos, weather, mathematics, ambient music.

**Palette.** `#020101` `#271d1e` `#d0cccd` `#b6aba9` `#51474f` `#9b8c8a` `#846e68`

## Render it

```sh
node engine/render.mjs attractor --out attractor.mp4                       # 1280x720
node engine/render.mjs attractor --w 1080 --h 1920 --out attractor_reel.mp4  # vertical
node engine/render.mjs attractor --still 1,2,3 --out frames/attractor        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "attractor".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A luminous knot of millions of accumulated points on black: silk where the path is busy, single threads where it is rare.
Motion: Change one parameter very slowly and let the shape breathe. Rotate no more than twenty degrees in a shot.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #25 Solar flux filaments, #104 Flameworked glass calligraphy

The code in this folder was written for this atlas. Nothing was copied from the sources above.
