# Op art

`op-art` · Graphic

![Op art](poster.jpg)

**Look.** Only black and white lines. Spacing changes make spheres and folds swell out of a flat surface.

**Motion.** Slide the phase and let the eye do the rest. Two slow currents in opposite directions are enough.

**Good for.** Trance, hypnosis, perception, music, transitions.

**Palette.** `#070707` `#fdfbf8` `#292928` `#d4d3d0` `#adaca9` `#595857` `#81807e`

## Render it

```sh
node engine/render.mjs op-art --out op-art.mp4                       # 1280x720
node engine/render.mjs op-art --w 1080 --h 1920 --out op-art_reel.mp4  # vertical
node engine/render.mjs op-art --still 1,2,3 --out frames/op-art        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "op-art".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Only black and white lines. Spacing changes make spheres and folds swell out of a flat surface.
Motion: Slide the phase and let the eye do the rest. Two slow currents in opposite directions are enough.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #463 Op Art, #260 Split chevron camouflage
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Op-art motion

The code in this folder was written for this atlas. Nothing was copied from the sources above.
