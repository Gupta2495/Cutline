# Launch film

`launch-film` · Editorial

![Launch film](poster.jpg)

**Look.** Quiet, near-empty frames: a prompt box, the real result shown large, a name in confident type. One accent colour.

**Motion.** Hook in the first second, show the product doing the work, speed up through three results, then stop dead for the name.

**Good for.** Shipping announcements, side projects, app launches.

**Palette.** `#f1eae0` `#1e535b` `#fec149` `#c33c53` `#2b214b` `#e25035` `#678360`

## Render it

```sh
node engine/render.mjs launch-film --out launch-film.mp4                       # 1280x720
node engine/render.mjs launch-film --w 1080 --h 1920 --out launch-film_reel.mp4  # vertical
node engine/render.mjs launch-film --still 1,2,3 --out frames/launch-film        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.p "make me a poster for the village fair"`, `--text.n "mela"`, `--text.l "Posters from a sentence"`, `--text.u "your-site.com"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "launch-film".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Quiet, near-empty frames: a prompt box, the real result shown large, a name in confident type. One accent colour.
Motion: Hook in the first second, show the product doing the work, speed up through three results, then stop dead for the name.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Mascot Screencast
- Cinetic (MIT): Launch film
- Cutline style library: #54 App walkthrough, #131 Keynote UI
- Library: brag (idea: 15 to 25 s built from the project itself), onetake (idea: uneven shot lengths, real stillness)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
