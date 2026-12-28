# Counting dials

`counting-dials` · Data

![Counting dials](poster.jpg)

**Look.** Green enamel panel with brass rims, cream number wheels that curve away at the edges, a red needle and a lit ring. Screws, scratches and one soft reflection.

**Motion.** Wheels spin fast and stop one after another from the left, each with a small click back. The needle overshoots and settles. The ring fills last.

**Good for.** Milestones, finance, results, sports numbers, year in review, “this many people” hooks.

**Note.** Give each small dial as `number|words|unit`: `--text.left "82|watched to the end|%"`. A unit of `%` runs to 100, `/5` runs to 5. Leave one empty (`--text.right "|"`) to hide it.

**Palette.** `#1e3d35` `#435c4e` `#e9dfc7` `#665025` `#a69e8c` `#efca7b` `#b28841`

## Render it

```sh
node engine/render.mjs counting-dials --out counting-dials.mp4                       # 1280x720
node engine/render.mjs counting-dials --w 1080 --h 1920 --out counting-dials_reel.mp4  # vertical
node engine/render.mjs counting-dials --still 1,2,3 --out frames/counting-dials        # check frames first
```

Change it without touching code: `--text.value "73,000"`, `--text.label "views in one day"`, `--text.left "82|watched to the end|%"`, `--text.right "4.6|rating out of 5|/5"`, `--pal.main "#c8321f"` (roles: panel, panel2, brass, brass2, wheel, ink, needle, glow).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "counting-dials".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Green enamel panel with brass rims, cream number wheels that curve away at the edges, a red needle and a lit ring. Screws, scratches and one soft reflection.
Motion: Wheels spin fast and stop one after another from the left, each with a small click back. The needle overshoots and settles. The ring fills last.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Rolling digits and gauges are a common way to show a number; the idea was noted while going through Video Shotcraft (Apache 2.0). Own drawing and code.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
