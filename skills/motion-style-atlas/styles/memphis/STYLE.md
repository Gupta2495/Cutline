# Memphis

`memphis` · Graphic

![Memphis](poster.jpg)

**Look.** Pastel fields with black squiggles, confetti, stripes and chunky solids with hard offset shadows. Loud on purpose.

**Motion.** Pop, wiggle, spin. Every piece has its own silly loop; new pieces arrive with a rubbery overshoot.

**Good for.** Youth, sales, parties, retail, 80s and 90s jokes.

**Palette.** `#fedbe3` `#ffe45e` `#81decf` `#1f1c27` `#de6264` `#5b5af5` `#17b9a9`

## Render it

```sh
node engine/render.mjs memphis --out memphis.mp4                       # 1280x720
node engine/render.mjs memphis --w 1080 --h 1920 --out memphis_reel.mp4  # vertical
node engine/render.mjs memphis --still 1,2,3 --out frames/memphis        # check frames first
```

Change it without touching code: `--text.title "saturday!"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "memphis".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Pastel fields with black squiggles, confetti, stripes and chunky solids with hard offset shadows. Loud on purpose.
Motion: Pop, wiggle, spin. Every piece has its own silly loop; new pieces arrive with a rubbery overshoot.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #246 Memphis design, #598 Memphis Milano
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Memphis Diorama

The code in this folder was written for this atlas. Nothing was copied from the sources above.
