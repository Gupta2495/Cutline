# Silhouette rhythm

`silhouette-rhythm` · Graphic

![Silhouette rhythm](poster.jpg)

**Look.** Solid black figures against a single flat colour, with one white detail. The ground colour changes on every beat.

**Motion.** Pose to pose on the beat with a small overshoot, and swap figure and ground on the accents.

**Good for.** Dance, sport, music, garba, iPod-era promos.

**Palette.** `#ffb400` `#0d0d10` `#de9d02` `#553f0b` `#ffffff` `#ad7b05` `#ffc438`

## Render it

```sh
node engine/render.mjs silhouette-rhythm --out silhouette-rhythm.mp4                       # 1280x720
node engine/render.mjs silhouette-rhythm --w 1080 --h 1920 --out silhouette-rhythm_reel.mp4  # vertical
node engine/render.mjs silhouette-rhythm --still 1,2,3 --out frames/silhouette-rhythm        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "silhouette-rhythm".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Solid black figures against a single flat colour, with one white detail. The ground colour changes on every beat.
Motion: Pose to pose on the beat with a small overshoot, and swap figure and ground on the accents.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #509 Two-tone graphic silhouettes, #616 Negative-space logo reveal, #567 Epic moonlit silhouette
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Silhouette Rhythm

The code in this folder was written for this atlas. Nothing was copied from the sources above.
