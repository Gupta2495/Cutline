# Sand animation

`sand-animation` · Light

![Sand animation](poster.jpg)

**Look.** Brown sand on a glowing table. Thin sand is amber, thick sand is black, and every line is a finger wiped clean.

**Motion.** Never cut. Wipe one picture away with a hand-wide stroke and pour the next into the space.

**Good for.** Life stories, tributes, legends told in one take.

**Palette.** `#200500` `#c39e61` `#ae8245` `#ddb97a` `#f5d392` `#97622a` `#5a2407`

## Render it

```sh
node engine/render.mjs sand-animation --out sand-animation.mp4                       # 1280x720
node engine/render.mjs sand-animation --w 1080 --h 1920 --out sand-animation_reel.mp4  # vertical
node engine/render.mjs sand-animation --still 1,2,3 --out frames/sand-animation        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "sand-animation".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Brown sand on a glowing table. Thin sand is amber, thick sand is black, and every line is a finger wiped clean.
Motion: Never cut. Wipe one picture away with a hand-wide stroke and pour the next into the space.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #440 Sand animation, #205 Black sand handwriting, #479 Flour silhouettes
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Scratchboard Long Take

The code in this folder was written for this atlas. Nothing was copied from the sources above.
