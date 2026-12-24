# Karaoke captions

`karaoke-caption` · Editorial

![Karaoke captions](poster.jpg)

**Look.** Two or three big words at a time, heavy sans with a dark edge, the spoken word in a colour block, footage behind.

**Motion.** The highlight lands on the word as it is spoken, never early. A small pop per word; phrases replace each other on a cut.

**Good for.** Reels, talking heads, lyric videos, silent viewing.

**Palette.** `#28244c` `#4e3360` `#804c6c` `#ffffff` `#fcba6c` `#9d7b72` `#dedce1`

## Render it

```sh
node engine/render.mjs karaoke-caption --out karaoke-caption.mp4                       # 1280x720
node engine/render.mjs karaoke-caption --w 1080 --h 1920 --out karaoke-caption_reel.mp4  # vertical
node engine/render.mjs karaoke-caption --still 1,2,3 --out frames/karaoke-caption        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.t "Nobody told me|the best chai|is behind the|bus stand."`, `--text.hi "chai"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "karaoke-caption".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Two or three big words at a time, heavy sans with a dark edge, the spoken word in a colour block, footage behind.
Motion: The highlight lands on the word as it is spoken, never early. A small pop per word; phrases replace each other on a cut.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Cinetic (MIT): Kinetic captions
- Cutline style library: #66, #67 Before / after, #90 Annual report
- Library: onetake (idea: cut on the word, not the beat grid)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
