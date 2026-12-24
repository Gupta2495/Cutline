# Rubber hose cartoon

`rubber-hose` · Cartoon

![Rubber hose cartoon](poster.jpg)

**Look.** Black-and-white ink, limbs like noodles, white gloves, pie-cut eyes, painted wash background and a worn print.

**Motion.** Everything bounces on the beat, even the furniture. No joints: arms are curves that swing past their pose and back.

**Good for.** Music, comedy, food, retro shorts.

**Palette.** `#bdb8ae` `#dad5c9` `#a29e95` `#716e68` `#f1ebde` `#050505` `#2d2c2a`

## Render it

```sh
node engine/render.mjs rubber-hose --out rubber-hose.mp4                       # 1280x720
node engine/render.mjs rubber-hose --w 1080 --h 1920 --out rubber-hose_reel.mp4  # vertical
node engine/render.mjs rubber-hose --still 1,2,3 --out frames/rubber-hose        # check frames first
```

Change it without touching code: `--text.t "Tea Time!"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "rubber-hose".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Black-and-white ink, limbs like noodles, white gloves, pie-cut eyes, painted wash background and a worn print.
Motion: Everything bounces on the beat, even the furniture. No joints: arms are curves that swing past their pose and back.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): 1930s Rubber Hose Cartoon, Mid-century Cartoon
- Cutline style library: #32 Rubber-hose retro

The code in this folder was written for this atlas. Nothing was copied from the sources above.
