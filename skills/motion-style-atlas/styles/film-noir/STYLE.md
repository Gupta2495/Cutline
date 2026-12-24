# Film noir

`film-noir` · Retro

![Film noir](poster.jpg)

**Look.** High-contrast black and white, venetian-blind light, a hat in profile, rising smoke, wet highlights, deep empty black.

**Motion.** Slow. A match flares, smoke climbs, blinds slide across a face. Let voice-over do the talking.

**Good for.** Crime, investigations, confession, parody.

**Palette.** `#080808` `#bcbec2` `#1c1c1c` `#3c3d3e` `#5e5f61` `#858689` `#fdfdfe`

## Render it

```sh
node engine/render.mjs film-noir --out film-noir.mp4                       # 1280x720
node engine/render.mjs film-noir --w 1080 --h 1920 --out film-noir_reel.mp4  # vertical
node engine/render.mjs film-noir --still 1,2,3 --out frames/film-noir        # check frames first
```

Change it without touching code: `--text.t "She had a train to catch."`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "film-noir".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: High-contrast black and white, venetian-blind light, a hat in profile, rising smoke, wet highlights, deep empty black.
Motion: Slow. A match flares, smoke climbs, blinds slide across a face. Let voice-over do the talking.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #21 Solarised silver
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): 60s Spy Title Sequence, Radar Sweep Documentary
- Cutline style library: #47 Film noir

The code in this folder was written for this atlas. Nothing was copied from the sources above.
