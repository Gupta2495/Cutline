# Mata ni Pachedi

`mata-ni-pachedi` · Culture

![Mata ni Pachedi](poster.jpg)

**Look.** Only black, deep red and unbleached cotton. A pillared shrine stands in the middle, with processions, riders, musicians and flowers packed in rows around it and block-printed borders.

**Motion.** Black comes first, then the cloth is dipped and red blooms wherever the alum was painted. River water ripples through the cloth at the end.

**Good for.** Gujarat, Navratri, goddess stories, processions, protest and pride.

**From.** Ahmedabad, Gujarat.

**Palette.** `#1d1412` `#c7b99c` `#aa9d85` `#82181c` `#7d6d5d` `#e1d2b3` `#484036`

## Render it

```sh
node engine/render.mjs mata-ni-pachedi --out mata-ni-pachedi.mp4                       # 1280x720
node engine/render.mjs mata-ni-pachedi --w 1080 --h 1920 --out mata-ni-pachedi_reel.mp4  # vertical
node engine/render.mjs mata-ni-pachedi --still 1,2,3 --out frames/mata-ni-pachedi        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "mata-ni-pachedi".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Only black, deep red and unbleached cotton. A pillared shrine stands in the middle, with processions, riders, musicians and flowers packed in rows around it and block-printed borders.
Motion: Black comes first, then the cloth is dipped and red blooms wherever the alum was painted. River water ripples through the cloth at the end.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
