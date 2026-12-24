# Podcast frame

`podcast-studio` · Editorial

![Podcast frame](poster.jpg)

**Look.** Flat portraits in tinted tiles, one accent colour per voice, a waveform, episode label and one quote in large serif.

**Motion.** Only the speaker moves: ring, jaw and wave follow the voice. Swap emphasis on the turn, not on a timer.

**Good for.** Podcasts, interviews, audiograms, clips.

**Palette.** `#f0eadf` `#291e1e` `#357672` `#c1613f` `#979f98` `#69564b` `#cc8b60`

## Render it

```sh
node engine/render.mjs podcast-studio --out podcast-studio.mp4                       # 1280x720
node engine/render.mjs podcast-studio --w 1080 --h 1920 --out podcast-studio_reel.mp4  # vertical
node engine/render.mjs podcast-studio --still 1,2,3 --out frames/podcast-studio        # check frames first
```

Change it without touching code: `--text.n "Slow Trains"`, `--text.a "Meera"`, `--text.b "Kabir"`, `--text.q "We missed the train. That was the good part."`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "podcast-studio".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Flat portraits in tinted tiles, one accent colour per voice, a waveform, episode label and one quote in large serif.
Motion: Only the speaker moves: ring, jaw and wave follow the voice. Swap emphasis on the turn, not on a timer.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #189 Contact print under suction
- Cutline style library: #71 Equation solver, #72 Science diagram, #82 Testimonial

The code in this folder was written for this atlas. Nothing was copied from the sources above.
