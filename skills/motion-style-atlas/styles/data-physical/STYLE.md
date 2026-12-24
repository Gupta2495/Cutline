# Physical data objects

`data-physical` · Data

![Physical data objects](poster.jpg)

**Look.** A chart built from real things on a table: stacked glasses, coins or blocks, with small printed tent cards as labels.

**Motion.** Pieces are stacked by an unseen hand, one count at a time, and wobble a little. The tallest stack settles last.

**Good for.** Reports, classrooms, budgets, food and money stories.

**Palette.** `#b65838` `#ceac79` `#c17247` `#7c4324` `#9a8e79` `#f8efe4` `#1e0f0a`

## Render it

```sh
node engine/render.mjs data-physical --out data-physical.mp4                       # 1280x720
node engine/render.mjs data-physical --w 1080 --h 1920 --out data-physical_reel.mp4  # vertical
node engine/render.mjs data-physical --still 1,2,3 --out frames/data-physical        # check frames first
```

Change it without touching code: `--text.l "Mon Tue Wed Thu Fri"`, `--text.u "cups of chai"`, `--text.v "3 5 4 8 6"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "data-physical".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A chart built from real things on a table: stacked glasses, coins or blocks, with small printed tent cards as labels.
Motion: Pieces are stacked by an unseen hand, one count at a time, and wobble a little. The tallest stack settles last.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #312 Javanese batik
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): data-physicalization
- Cutline style library: #99 Devotional diya, #101 Visual-metaphor essay

The code in this folder was written for this atlas. Nothing was copied from the sources above.
