# Archive light table

`light-table` · Editorial

![Archive light table](poster.jpg)

**Look.** A glowing white table in a dark room: mounted colour slides, strips of film and paper tags, all backlit, with a heavy glass loupe and red grease-pencil marks.

**Motion.** The tube flickers on. Slides are dealt with a small slide and turn, the loupe glides to one and bends the picture inside it, then a hand-drawn red ring picks the winner.

**Good for.** History, family archives, case studies, documentaries, “then and now”, photographer portfolios.

**Palette.** `#635f56` `#b7afa4` `#96887b` `#1b1e22` `#e7ebf0` `#582c17` `#da1811`

## Render it

```sh
node engine/render.mjs light-table --out light-table.mp4                       # 1280x720
node engine/render.mjs light-table --w 1080 --h 1920 --out light-table_reel.mp4  # vertical
node engine/render.mjs light-table --still 1,2,3 --out frames/light-table        # check frames first
```

Change it without touching code: `--text.place "UJJAIN"`, `--text.year "1957"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "light-table".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A glowing white table in a dark room: mounted colour slides, strips of film and paper tags, all backlit, with a heavy glass loupe and red grease-pencil marks.
Motion: The tube flickers on. Slides are dealt with a small slide and turn, the loupe glides to one and bends the picture inside it, then a hand-drawn red ring picks the winner.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Prompted by an archive light table look seen in a reference picture. Drawn fresh.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
