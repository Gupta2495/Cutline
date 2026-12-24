# Ukiyo-e woodblock

`ukiyo-e` · Print

![Ukiyo-e woodblock](poster.jpg)

**Look.** Flat woodblock colour with a graded bokashi sky, indigo outlines, clawed wave foam and visible wood grain.

**Motion.** Move whole blocks, not details: waves roll as cut-outs, foam fingers open and close on twos. The far shore never moves.

**Good for.** Sea, weather, travel, legends.

**Palette.** `#e0cca7` `#456583` `#6b8da2` `#a4b4b4` `#eae0ca` `#c74f3a` `#bb8e57`

## Render it

```sh
node engine/render.mjs ukiyo-e --out ukiyo-e.mp4                       # 1280x720
node engine/render.mjs ukiyo-e --w 1080 --h 1920 --out ukiyo-e_reel.mp4  # vertical
node engine/render.mjs ukiyo-e --still 1,2,3 --out frames/ukiyo-e        # check frames first
```

Change it without touching code: `--text.title "沖"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "ukiyo-e".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Flat woodblock colour with a graded bokashi sky, indigo outlines, clawed wave foam and visible wood grain.
Motion: Move whole blocks, not details: waves roll as cut-outs, foam fingers open and close on twos. The far shore never moves.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #305 Ukiyo-e woodblock printing, #516 Japanese gyotaku fish printing
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Ukiyo-e
- Cutline style library: #135 Ukiyo-e woodblock

The code in this folder was written for this atlas. Nothing was copied from the sources above.
