# Broadcast news graphics

`news-package` · Editorial

![Broadcast news graphics](poster.jpg)

**Look.** Deep blue and one hot accent, stacked bars, bold condensed type, a live tag, ticker and map or picture behind.

**Motion.** Bars slide in as one family with tiny offsets, text wipes after them. In and out in the same half second every time.

**Good for.** News, sport, live streams, updates.

**Palette.** `#081d44` `#f9fbfc` `#3c5479` `#93a1b6` `#f7b500` `#e5231b` `#ef7c78`

## Render it

```sh
node engine/render.mjs news-package --out news-package.mp4                       # 1280x720
node engine/render.mjs news-package --w 1080 --h 1920 --out news-package_reel.mp4  # vertical
node engine/render.mjs news-package --still 1,2,3 --out frames/news-package        # check frames first
```

Change it without touching code: `--text.k "LIVE"`, `--text.h "Monsoon reaches the coast early"`, `--text.s "Kochi, 6:10 AM"`, `--text.t "Fishing boats told to stay in harbour  •  Schools open as usual  •  Reservoirs at 41 percent  •  "`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "news-package".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Deep blue and one hot accent, stacked bars, bold condensed type, a live tag, ticker and map or picture behind.
Motion: Bars slide in as one family with tiny offsets, text wipes after them. In and out in the same half second every time.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #558 Split-screen match cut
- Cinetic (MIT): Broadcast
- Cutline style library: #68 Quote card, #91 Rangoli mandala, #118 Flat pop with photos

The code in this folder was written for this atlas. Nothing was copied from the sources above.
