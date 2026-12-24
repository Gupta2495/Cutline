# Gold foil stamp

`gold-foil` · Print

![Gold foil stamp](poster.jpg)

**Look.** Hot-stamped gold on deep matte card, slightly debossed. The metal mirrors a dark room, so it goes from near-black to blazing.

**Motion.** Nothing moves but the light. One slow raking highlight sweeps the foil, then the card tilts a degree and settles.

**Good for.** Weddings, premium invites, title cards, awards.

**Palette.** `#0b1918` `#132a27` `#544e2e` `#8f6d2e` `#6f6f50` `#a88d4a` `#c0b07a`

## Render it

```sh
node engine/render.mjs gold-foil --out gold-foil.mp4                       # 1280x720
node engine/render.mjs gold-foil --w 1080 --h 1920 --out gold-foil_reel.mp4  # vertical
node engine/render.mjs gold-foil --still 1,2,3 --out frames/gold-foil        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.title "शुभ विवाह"`, `--text.sub "SAVE THE DATE"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "gold-foil".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Hot-stamped gold on deep matte card, slightly debossed. The metal mirrors a dark room, so it goes from near-black to blazing.
Motion: Nothing moves but the light. One slow raking highlight sweeps the foil, then the card tilts a degree and settles.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #623 Gold foil stationery, #1 Chased brass marquetry, #30 Broken gilt
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Gilded Illumination
- Cutline style library: #84 Event invite

The code in this folder was written for this atlas. Nothing was copied from the sources above.
