# Hammered brass

`brass-repousse` · Craft

![Hammered brass](poster.jpg)

**Look.** Sheet brass pushed out from behind: soft bright ridges, planished hammer dimples and black patina in the recesses.

**Motion.** Turn the light around the plate slowly. Let highlights run along ridges like liquid.

**Good for.** Royal history, awards, festival metalware, titles.

**Palette.** `#7f662f` `#644d20` `#93793a` `#a58b49` `#b6a269` `#c6b584` `#e2dac2`

## Render it

```sh
node engine/render.mjs brass-repousse --out brass-repousse.mp4                       # 1280x720
node engine/render.mjs brass-repousse --w 1080 --h 1920 --out brass-repousse_reel.mp4  # vertical
node engine/render.mjs brass-repousse --still 1,2,3 --out frames/brass-repousse        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "brass-repousse".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Sheet brass pushed out from behind: soft bright ridges, planished hammer dimples and black patina in the recesses.
Motion: Turn the light around the plate slowly. Let highlights run along ridges like liquid.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #1 Chased brass marquetry, #18 Chased silver, #20 Gilded civic relief, #153 Lost-wax bronze and refractory plaster, #229 Rolling copper

The code in this folder was written for this atlas. Nothing was copied from the sources above.
