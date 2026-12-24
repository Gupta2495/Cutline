# Sports telestrator

`telestrator` · Editorial

![Sports telestrator](poster.jpg)

**Look.** A frozen top view of play with glowing marker rings, arrows and zones drawn on top, plus one measured distance.

**Motion.** Play, freeze, draw, release. Strokes land at speaking pace; players move again only when the point is made.

**Good for.** Sport analysis, tactics, logistics, walk-throughs.

**Palette.** `#36a14e` `#e3f0e7` `#14171b` `#f2dc0a` `#eb5630` `#c0d6a3` `#2f52cb`

## Render it

```sh
node engine/render.mjs telestrator --out telestrator.mp4                       # 1280x720
node engine/render.mjs telestrator --w 1080 --h 1920 --out telestrator_reel.mp4  # vertical
node engine/render.mjs telestrator --still 1,2,3 --out frames/telestrator        # check frames first
```

Change it without touching code: `--text.a "gap opens here"`, `--text.b "14 m"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "telestrator".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A frozen top view of play with glowing marker rings, arrows and zones drawn on top, plus one measured distance.
Motion: Play, freeze, draw, release. Strokes land at speaking pace; players move again only when the point is made.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #558 Split-screen match cut
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): data-physicalization
- Cutline style library: #113 Creator roundup

The code in this folder was written for this atlas. Nothing was copied from the sources above.
