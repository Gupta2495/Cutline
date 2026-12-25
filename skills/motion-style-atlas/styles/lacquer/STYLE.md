# Lacquer and eggshell

`lacquer` · Craft

![Lacquer and eggshell](poster.jpg)

**Look.** Deep black and red lacquer polished like water, with white areas built from crushed eggshell and gold leaf rubbed through in patches.

**Motion.** Move the light, not the object: a slow sheen crosses the panel and gold appears where it passes. The subject glides under the surface.

**Good for.** Luxury, night stories, Asia, tea, craft, chapter cards.

**Palette.** `#2c0908` `#9c8a46` `#aa3014` `#79622c` `#5c3212` `#a79f7e` `#c3c0b7`

## Render it

```sh
node engine/render.mjs lacquer --out lacquer.mp4                       # 1280x720
node engine/render.mjs lacquer --w 1080 --h 1920 --out lacquer_reel.mp4  # vertical
node engine/render.mjs lacquer --still 1,2,3 --out frames/lacquer        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "lacquer".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Deep black and red lacquer polished like water, with white areas built from crushed eggshell and gold leaf rubbed through in patches.
Motion: Move the light, not the object: a slow sheen crosses the panel and gold appears where it passes. The subject glides under the surface.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #349 Vietnamese lacquer painting, #186 Spirits in wet lacquer, #356 Filipino capiz shell windows

The code in this folder was written for this atlas. Nothing was copied from the sources above.
