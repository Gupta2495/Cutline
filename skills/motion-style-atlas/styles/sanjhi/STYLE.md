# Sanjhi paper cutting

`sanjhi` · Culture

![Sanjhi paper cutting](poster.jpg)

**Look.** One sheet of white paper cut by hand into lace: a kadamba tree, cows, peacocks and a jaali border, with coloured papers glowing through the holes.

**Motion.** Small scissors open the paper hole by hole from the centre out. Coloured sheets slide behind, and the lace lifts so its shadow moves.

**Good for.** Krishna and Braj stories, invitations, quiet openings, temple crafts.

**From.** Mathura and Vrindavan, Uttar Pradesh.

**Palette.** `#c5c3bb` `#e2ded6` `#a5a59e` `#1e5956` `#282e1f` `#8d7c5b` `#80541e`

## Render it

```sh
node engine/render.mjs sanjhi --out sanjhi.mp4                       # 1280x720
node engine/render.mjs sanjhi --w 1080 --h 1920 --out sanjhi_reel.mp4  # vertical
node engine/render.mjs sanjhi --still 1,2,3 --out frames/sanjhi        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "sanjhi".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: One sheet of white paper cut by hand into lace: a kadamba tree, cows, peacocks and a jaali border, with coloured papers glowing through the holes.
Motion: Small scissors open the paper hole by hole from the centre out. Coloured sheets slide behind, and the lace lifts so its shadow moves.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
