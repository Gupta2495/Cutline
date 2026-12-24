# Wood marquetry

`wood-marquetry` · Craft

![Wood marquetry](poster.jpg)

**Look.** Each shape is a different veneer with its own grain direction, fitted flush under satin varnish.

**Motion.** Pieces slide in from the side they were cut and drop flush with a click. Then a soft window reflection crosses the varnish.

**Good for.** Craft, furniture, heritage, calm brand stories.

**Palette.** `#e9b473` `#623b22` `#c6965e` `#a6794d` `#885332` `#fcd996` `#291910`

## Render it

```sh
node engine/render.mjs wood-marquetry --out wood-marquetry.mp4                       # 1280x720
node engine/render.mjs wood-marquetry --w 1080 --h 1920 --out wood-marquetry_reel.mp4  # vertical
node engine/render.mjs wood-marquetry --still 1,2,3 --out frames/wood-marquetry        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "wood-marquetry".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Each shape is a different veneer with its own grain direction, fitted flush under satin varnish.
Motion: Pieces slide in from the side they were cut and drop flush with a click. Then a soft window reflection crosses the varnish.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #1 Chased brass marquetry, #202 Kerf-cut plywood concertina, #627 Turned wooden toys, #225 Arts and Crafts, #174 Rod theatre in carved blackwood

The code in this folder was written for this atlas. Nothing was copied from the sources above.
