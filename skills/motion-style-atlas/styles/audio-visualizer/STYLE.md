# Audio visualiser

`audio-visualizer` · Screen

![Audio visualiser](poster.jpg)

**Look.** A ring of bars around a central picture, one gradient, dark ground, soft glow and quiet track text.

**Motion.** Bars follow real frequency bands, with fast attack and slow fall. The centre breathes on the kick, nothing else does.

**Good for.** Music, podcasts, lyric videos, audiograms.

**Palette.** `#0a0419` `#41174d` `#892992` `#5f4760` `#b671a1` `#d3acbe` `#a4a6a1`

## Render it

```sh
node engine/render.mjs audio-visualizer --out audio-visualizer.mp4                       # 1280x720
node engine/render.mjs audio-visualizer --w 1080 --h 1920 --out audio-visualizer_reel.mp4  # vertical
node engine/render.mjs audio-visualizer --still 1,2,3 --out frames/audio-visualizer        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.t "Raat Rani"`, `--text.a "side A, track 2"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "audio-visualizer".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A ring of bars around a central picture, one gradient, dark ground, soft glow and quiet track text.
Motion: Bars follow real frequency bands, with fast attack and slow fall. The centre breathes on the kick, nothing else does.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): kinetic-type
- Cinetic (MIT): Music-visualizer beatwave
- Cutline style library: #82 Testimonial

The code in this folder was written for this atlas. Nothing was copied from the sources above.
