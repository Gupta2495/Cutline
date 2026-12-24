# Silkscreen travel poster

`travel-poster` · Print

![Silkscreen travel poster](poster.jpg)

**Look.** Six flat inks in stacked layers, long shadows, a huge sun, and tall condensed lettering locked to the horizon.

**Motion.** Slide layers apart in parallax and lock them. Type rises from behind the horizon like part of the scenery.

**Good for.** Travel reels, place intros, episode openers.

**Palette.** `#3a284e` `#faeed0` `#f3b45d` `#5b2d4b` `#f6cf87` `#d36c4b` `#ad8d7d`

## Render it

```sh
node engine/render.mjs travel-poster --out travel-poster.mp4                       # 1280x720
node engine/render.mjs travel-poster --w 1080 --h 1920 --out travel-poster_reel.mp4  # vertical
node engine/render.mjs travel-poster --still 1,2,3 --out frames/travel-poster        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.title "MAHESHWAR"`, `--text.sub "on the Narmada"`, `--pal.main "#c8321f"` (roles: sky, sun, far, mid, near, water, water2, main).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "travel-poster".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Six flat inks in stacked layers, long shadows, a huge sun, and tall condensed lettering locked to the horizon.
Motion: Slide layers apart in parallax and lock them. Type rises from behind the horizon like part of the scenery.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #38 Airbrushed railway poster
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Silkscreen Travel Poster
- Cutline style library: #96 Cinematic title, #27 Isometric world

The code in this folder was written for this atlas. Nothing was copied from the sources above.
