# Saura ikon

`saura` · Culture

![Saura ikon](poster.jpg)

**Look.** White paste on red earth. A thick patterned frame is filled inward with rows of tiny stick people, horses, elephants, monkeys, trees, sun and moon, like a net pulled tight.

**Motion.** Work from the frame to the middle, row by row. Once placed, every small figure keeps its own beat: dancers sway, horses trot, a sun turns.

**Good for.** Odisha stories, community, offerings, crowds, data told with people.

**From.** Saura communities of southern Odisha.

**Palette.** `#692213` `#561b0f` `#c0b3a3` `#7a5144` `#d5c9b7` `#90695a` `#ab9788`

## Render it

```sh
node engine/render.mjs saura --out saura.mp4                       # 1280x720
node engine/render.mjs saura --w 1080 --h 1920 --out saura_reel.mp4  # vertical
node engine/render.mjs saura --still 1,2,3 --out frames/saura        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "saura".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: White paste on red earth. A thick patterned frame is filled inward with rows of tiny stick people, horses, elephants, monkeys, trees, sun and moon, like a net pulled tight.
Motion: Work from the frame to the middle, row by row. Once placed, every small figure keeps its own beat: dancers sway, horses trot, a sun turns.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
