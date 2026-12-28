# Rain on the window

`rain-glass` · Light

![Rain on the window](poster.jpg)

**Look.** A dark street of soft round lights seen through wet glass. Each drop holds a tiny sharp, upside-down copy of the lights; mist covers the rest.

**Motion.** Small drops sit and tremble. Big ones let go, run down in stops and starts, and leave a clear trail that mists over again. A word can be wiped into the mist with a finger.

**Good for.** Rainy evenings, longing, music, late-night talk, quotes, monsoon stories.

**Note.** Write on the glass with `--text.word "घर"` (one or two short words). To see your own style or place outside, use `--text.out hills` or draw into layer 0.

**Palette.** `#242842` `#3f3e5a` `#5f596b` `#84787e` `#b08d8c` `#cfbbc1` `#f7f3f0`

## Render it

```sh
node engine/render.mjs rain-glass --out rain-glass.mp4                       # 1280x720
node engine/render.mjs rain-glass --w 1080 --h 1920 --out rain-glass_reel.mp4  # vertical
node engine/render.mjs rain-glass --still 1,2,3 --out frames/rain-glass        # check frames first
```

Change it without touching code: `--text.out "street"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "rain-glass".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A dark street of soft round lights seen through wet glass. Each drop holds a tiny sharp, upside-down copy of the lights; mist covers the rest.
Motion: Small drops sit and tremble. Big ones let go, run down in stops and starts, and leave a clear trail that mists over again. A word can be wiped into the mist with a finger.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Seeing a street through a wet pane is an old film image. The drops are worked out here from scratch, one cell at a time.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
