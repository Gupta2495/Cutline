# Cinematic title

`cinematic-title` · Editorial

![Cinematic title](poster.jpg)

**Look.** Wide-tracked capitals in worn metal on near black, one moving light, lens streak, drifting dust and lots of empty space.

**Motion.** Letters separate very slightly the whole time while light crosses once. Fade up slowly, cut out hard.

**Good for.** Film titles, trailers, chapter cards, brand films.

**Palette.** `#080504` `#1d120b` `#352317` `#a59b8b` `#cfc8b9` `#7b6f61` `#564a49`

## Render it

```sh
node engine/render.mjs cinematic-title --out cinematic-title.mp4                       # 1280x720
node engine/render.mjs cinematic-title --w 1080 --h 1920 --out cinematic-title_reel.mp4  # vertical
node engine/render.mjs cinematic-title --still 1,2,3 --out frames/cinematic-title        # check frames first
```

Change it without touching code: `--text.t "NARMADA"`, `--text.s "a river remembers"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "cinematic-title".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Wide-tracked capitals in worn metal on near black, one moving light, lens streak, drifting dust and lots of empty space.
Motion: Letters separate very slightly the whole time while light crosses once. Fade up slowly, cut out hard.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): wuxia-ink, Radar Sweep Documentary
- Cinetic (MIT): Cinematic title, Dark cinematic
- Cutline style library: #89 Weather report, #24 Blueprint

The code in this folder was written for this atlas. Nothing was copied from the sources above.
