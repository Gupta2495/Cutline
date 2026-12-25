# Pahari miniature

`pahari-miniature` · Culture

![Pahari miniature](poster.jpg)

**Look.** Flat jewel colours and hair-fine outlines on burnished paper. A pavilion, a patterned carpet, layered trees and a gold-flecked border.

**Motion.** Almost still. Drift the clouds, let one lamp flicker, bring in one bird. Reveal by unrolling the border inward.

**Good for.** Krishna stories, court history, love poems, Puranic tales.

**From.** Kangra and the Himachal hills.

**Palette.** `#4b8357` `#89252b` `#8da36e` `#5a80a5` `#bbaf9d` `#dcab4a` `#f8f2e2`

## Render it

```sh
node engine/render.mjs pahari-miniature --out pahari-miniature.mp4                       # 1280x720
node engine/render.mjs pahari-miniature --w 1080 --h 1920 --out pahari-miniature_reel.mp4  # vertical
node engine/render.mjs pahari-miniature --still 1,2,3 --out frames/pahari-miniature        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "pahari-miniature".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Flat jewel colours and hair-fine outlines on burnished paper. A pavilion, a patterned carpet, layered trees and a gold-flecked border.
Motion: Almost still. Drift the clouds, let one lamp flicker, bring in one bird. Reveal by unrolling the border inward.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #480 Persian miniature painting, #249 Impressionism
- Own channel work: Pandora Box look B

The code in this folder was written for this atlas. Nothing was copied from the sources above.
