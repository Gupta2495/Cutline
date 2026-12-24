# Visual investigation

`visual-investigation` · Editorial

![Visual investigation](poster.jpg)

**Look.** Evidence frames on flat grey, thin yellow boxes and lines, small factual captions, coordinates and time stamps.

**Motion.** Show the whole, box the detail, enlarge it, draw the match. One claim per move, and hold it long enough to check.

**Good for.** Journalism, fact checks, legal, incident reviews.

**Palette.** `#1c1e21` `#b6bbb8` `#6b7375` `#514c48` `#fdd13d` `#f7f7f7` `#ac9032`

## Render it

```sh
node engine/render.mjs visual-investigation --out visual-investigation.mp4                       # 1280x720
node engine/render.mjs visual-investigation --w 1080 --h 1920 --out visual-investigation_reel.mp4  # vertical
node engine/render.mjs visual-investigation --still 1,2,3 --out frames/visual-investigation        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.a "Flag shows a west wind"`, `--text.b "Mast matches the 2019 photo"`, `--text.q "Taken after 4 pm"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "visual-investigation".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Evidence frames on flat grey, thin yellow boxes and lines, small factual captions, coordinates and time stamps.
Motion: Show the whole, box the detail, enlarge it, draw the match. One claim per move, and hold it long enough to check.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #558 Split-screen match cut
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Visual Investigation, satellite-map

The code in this folder was written for this atlas. Nothing was copied from the sources above.
