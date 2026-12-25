# Sanja (Malwa)

`sanja` · Culture

![Sanja (Malwa)](poster.jpg)

**Look.** Fat rolls of fresh cow dung pressed on a mud wall into a fort with one gate, filled with sun, moon, swastik, ladder and bullock cart, then studded with petals and scraps of shiny foil.

**Motion.** The fort wall is pinched on roll by roll. Each day's motif is pressed in with a small bounce, petals land in rows, and foil winks as the evening lamp moves.

**Good for.** Malwa and Nimar stories, Pitru Paksha, girls' songs, village evenings.

**From.** Malwa, Madhya Pradesh.

**Note.** The satiya is the Hindu sign of good fortune and belongs in a Sanja. For viewers who may misread it, set `--text.satiya off` and a flower takes its place.

**Palette.** `#967e4e` `#b19551` `#7e683c` `#a6926f` `#573d15` `#c2beb1` `#c35b93`

## Render it

```sh
node engine/render.mjs sanja --out sanja.mp4                       # 1280x720
node engine/render.mjs sanja --w 1080 --h 1920 --out sanja_reel.mp4  # vertical
node engine/render.mjs sanja --still 1,2,3 --out frames/sanja        # check frames first
```

Change it without touching code: `--text.satiya "on"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "sanja".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Fat rolls of fresh cow dung pressed on a mud wall into a fort with one gate, filled with sun, moon, swastik, ladder and bullock cart, then studded with petals and scraps of shiny foil.
Motion: The fort wall is pinched on roll by roll. Each day's motif is pressed in with a small bounce, petals land in rows, and foil winks as the evening lamp moves.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
