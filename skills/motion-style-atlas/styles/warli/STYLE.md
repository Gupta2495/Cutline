# Warli

`warli` · Culture

![Warli](poster.jpg)

**Look.** White rice paste on a red-brown mud wall. People are two triangles and a dot, animals are combs of lines, and everything sits around a spiral dance.

**Motion.** The spiral turns one step at a time, each figure bending a beat after the one before. Fields, trees and huts draw on with a twig.

**Good for.** Village life, harvest, community, farming, counting stories.

**From.** Palghar, Maharashtra.

**Palette.** `#552716` `#68301c` `#411d11` `#8d7a6c` `#d3c7b7` `#ac9e90` `#785b4c`

## Render it

```sh
node engine/render.mjs warli --out warli.mp4                       # 1280x720
node engine/render.mjs warli --w 1080 --h 1920 --out warli_reel.mp4  # vertical
node engine/render.mjs warli --still 1,2,3 --out frames/warli        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "warli".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: White rice paste on a red-brown mud wall. People are two triangles and a dot, animals are combs of lines, and everything sits around a spiral dance.
Motion: The spiral turns one step at a time, each figure bending a beat after the one before. Fields, trees and huts draw on with a twig.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
