# Road of years

`year-road` · Graphic

![Road of years](poster.jpg)

**Look.** Flat painted countryside at the end of the day, a grey road with a dashed line, and white kilometre stones with yellow tops, the kind seen on Indian highways, each carrying a year.

**Motion.** One forward ride that never cuts. The car slows as each stone comes near, holds long enough to read it, then picks up speed. Hills turn slowly behind, trees pass quickly.

**Good for.** Histories, a company or family story, “how we got here”, anniversaries, exam revision.

**Note.** Write the stones as `year|short line` joined with semicolons: `--text.items "1998|We open;2010|Second shop;2026|Online"`. Three to seven work best. Check your dates before you publish. The five in the sample are Indian firsts.

**Palette.** `#5a5858` `#efc080` `#9a8e44` `#f8f0dd` `#c0a554` `#2d2432` `#a49c98`

## Render it

```sh
node engine/render.mjs year-road --out year-road.mp4                       # 1280x720
node engine/render.mjs year-road --w 1080 --h 1920 --out year-road_reel.mp4  # vertical
node engine/render.mjs year-road --still 1,2,3 --out frames/year-road        # check frames first
```

Change it without touching code: `--text.items "1853|First passenger train;1913|First full-length film;1975|First satellite, Aryabhata;1983|First Cricket World Cup;2023|First soft Moon landing"`, `--text.title "Five Indian firsts"`, `--pal.main "#c8321f"` (roles: sky, sky2, sun, hill, hill2, land, land2, road).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "year-road".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Flat painted countryside at the end of the day, a grey road with a dashed line, and white kilometre stones with yellow tops, the kind seen on Indian highways, each carrying a year.
Motion: One forward ride that never cuts. The car slows as each stone comes near, holds long enough to read it, then picks up speed. Hills turn slowly behind, trees pass quickly.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Riding along a line of dates was noted in Video Shotcraft (Apache 2.0). The road, the stones, the drawing and the code are Cutline’s own.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
