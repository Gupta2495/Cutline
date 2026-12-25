# Cel anime

`cel-anime` · Cartoon

![Cel anime](poster.jpg)

**Look.** Two-tone cel shading with a hard shadow edge, painted sky, huge clouds, wind in hair and cloth, and a lens of light.

**Motion.** Hold the character almost still and animate wind, blinks and light. Pan the painting slowly on threes.

**Good for.** Longing, youth, journeys, opening titles.

**Palette.** `#529571` `#faf8f1` `#abc6ef` `#437cd9` `#402f3c` `#e9b791` `#de493e`

## Render it

```sh
node engine/render.mjs cel-anime --out cel-anime.mp4                       # 1280x720
node engine/render.mjs cel-anime --w 1080 --h 1920 --out cel-anime_reel.mp4  # vertical
node engine/render.mjs cel-anime --still 1,2,3 --out frames/cel-anime        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "cel-anime".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Two-tone cel shading with a hard shadow edge, painted sky, huge clouds, wind in hair and cloth, and a lens of light.
Motion: Hold the character almost still and animate wind, blinks and light. Pan the painting slowly on threes.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #201 Ring flash rodeo
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): 80s Cel Anime, Sci-Fi Sitcom Toon
- Cutline style library: #111 Anime opening, #104 Mythic animated short
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Flat anime illustration
- Library: HTML Anime (lead, MIT)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
