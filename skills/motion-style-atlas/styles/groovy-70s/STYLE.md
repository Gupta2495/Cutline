# Groovy seventies

`groovy-70s` · Retro

![Groovy seventies](poster.jpg)

**Look.** Fat rainbow bands in orange, mustard, brown and cream that swoop through the frame, with swollen soft lettering.

**Motion.** Everything flows in one direction like syrup. Bands ripple outward; letters wobble as if printed on warm wax.

**Good for.** Music, food, nostalgia, summer.

**Palette.** `#f7e7c5` `#e88231` `#f4c64b` `#643423` `#a94324` `#bfa286` `#8e654a`

## Render it

```sh
node engine/render.mjs groovy-70s --out groovy-70s.mp4                       # 1280x720
node engine/render.mjs groovy-70s --w 1080 --h 1920 --out groovy-70s_reel.mp4  # vertical
node engine/render.mjs groovy-70s --still 1,2,3 --out frames/groovy-70s        # check frames first
```

Change it without touching code: `--text.title "far out"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "groovy-70s".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Fat rainbow bands in orange, mustard, brown and cream that swoop through the frame, with swollen soft lettering.
Motion: Everything flows in one direction like syrup. Bands ripple outward; letters wobble as if printed on warm wax.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #239 Psychedelic poster
- Cutline style library: #44 Groovy 70s

The code in this folder was written for this atlas. Nothing was copied from the sources above.
