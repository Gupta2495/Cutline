# Candlelight chiaroscuro

`candlelight` · Paint

![Candlelight chiaroscuro](poster.jpg)

**Look.** A dark room and one small flame. Warm light touches brass, clay and fruit, then falls off fast into brown black; edges are lost on the shadow side, with a varnish crackle.

**Motion.** Only the flame moves, so every shadow in the picture breathes with it. A slow push in and nothing else.

**Good for.** Confession, prayer, old letters, history, festivals, food.

**Palette.** `#0a0300` `#351203` `#6f3009` `#b64909` `#e7d6b4` `#e2a432` `#dcb45f`

## Render it

```sh
node engine/render.mjs candlelight --out candlelight.mp4                       # 1280x720
node engine/render.mjs candlelight --w 1080 --h 1920 --out candlelight_reel.mp4  # vertical
node engine/render.mjs candlelight --still 1,2,3 --out frames/candlelight        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "candlelight".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A dark room and one small flame. Warm light touches brass, clay and fruit, then falls off fast into brown black; edges are lost on the shadow side, with a varnish crackle.
Motion: Only the flame moves, so every shadow in the picture breathes with it. A slow push in and nothing else.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #340 Baroque chiaroscuro, #396 Dutch Golden Age still life, #568 Single practical lighting, #333 Renaissance

The code in this folder was written for this atlas. Nothing was copied from the sources above.
