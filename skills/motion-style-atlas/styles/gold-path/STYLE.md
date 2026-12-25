# Gold path over India

`gold-path` · Data

![Gold path over India](poster.jpg)

**Look.** India at dusk as raised land on a dark globe. A ribbon of gold light jumps from temple to temple, each with a small lit spire, a name tag and a running distance.

**Motion.** The camera rides just behind the light, drops at each stop for a breath, streaks away in gold to the next, then climbs until the whole country and the finished path are in frame.

**Good for.** Temple circuits, yatra stories, journeys, history on a map, travel reels.

**Note.** Change the stops with `--text.places "Name,lat,lon;Name,lat,lon;…"`. Distances are straight lines worked out from those coordinates, so say "as the crow flies". The outline is the India edition of Natural Earth, simplified. Hills are only suggested. Check the outline against the current Survey of India map before you publish anything official.

**Palette.** `#0b0817` `#221f47` `#4b3455` `#7f6245` `#f2d49a` `#c68e67` `#99827c`

## Render it

```sh
node engine/render.mjs gold-path --out gold-path.mp4                       # 1280x720
node engine/render.mjs gold-path --w 1080 --h 1920 --out gold-path_reel.mp4  # vertical
node engine/render.mjs gold-path --still 1,2,3 --out frames/gold-path        # check frames first
```

Change it without touching code: `--text.places "Somnath,20.888,70.401;Ujjain,23.183,75.768;Kashi,25.311,83.011;Kedarnath,30.735,79.067"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "gold-path".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: India at dusk as raised land on a dark globe. A ribbon of gold light jumps from temple to temple, each with a small lit spire, a name tag and a running distance.
Motion: The camera rides just behind the light, drops at each stop for a breath, streaks away in gold to the next, then climbs until the whole country and the finished path are in frame.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Library: three.js r162 (MIT), Natural Earth 1:10m, India point of view edition (public domain)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
