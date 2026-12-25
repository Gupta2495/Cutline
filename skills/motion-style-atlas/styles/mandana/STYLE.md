# Mandana wall art

`mandana` · Culture

![Mandana wall art](poster.jpg)

**Look.** White lime lines drawn by finger on a red-ochre mud wall: squares inside squares, stepped triangles, lattices and paired peacocks.

**Motion.** Draw it the way a hand would: centre diamond first, then outward ring by ring, corners last. The line has a pulse, thick then thin.

**Good for.** Malwa and Rajasthan stories, Diwali, episode frames.

**From.** Rajasthan and Malwa, Madhya Pradesh.

**Palette.** `#933c21` `#dfd2c3` `#b6816b` `#c49e8a` `#d5c0b0` `#ece2d2` `#a55c44`

## Render it

```sh
node engine/render.mjs mandana --out mandana.mp4                       # 1280x720
node engine/render.mjs mandana --w 1080 --h 1920 --out mandana_reel.mp4  # vertical
node engine/render.mjs mandana --still 1,2,3 --out frames/mandana        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "mandana".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: White lime lines drawn by finger on a red-ochre mud wall: squares inside squares, stepped triangles, lattices and paired peacocks.
Motion: Draw it the way a hand would: centre diamond first, then outward ring by ring, corners last. The line has a pulse, thick then thin.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Own channel work: Pandora Box Mandana test, Pandora Box frame band

The code in this folder was written for this atlas. Nothing was copied from the sources above.
