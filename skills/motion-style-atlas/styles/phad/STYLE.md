# Phad scroll

`phad` · Culture

![Phad scroll](poster.jpg)

**Look.** A long hand-spun cloth crowded with flat figures of many sizes in orange, yellow, red and green with a thin black line. The hero is always the largest, on a black mare, and every face is in profile.

**Motion.** The cloth slides sideways like a scroll being walked past, and an oil lamp lights one scene after another while the rest stays in dusk. Horses canter in place.

**Good for.** Rajasthan heroes, epics, long journeys, night storytelling.

**From.** Bhilwara and Shahpura, Rajasthan.

**Palette.** `#7e6c5c` `#a79178` `#7a190e` `#d1c1a3` `#352213` `#a45718` `#d2a92e`

## Render it

```sh
node engine/render.mjs phad --out phad.mp4                       # 1280x720
node engine/render.mjs phad --w 1080 --h 1920 --out phad_reel.mp4  # vertical
node engine/render.mjs phad --still 1,2,3 --out frames/phad        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "phad".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A long hand-spun cloth crowded with flat figures of many sizes in orange, yellow, red and green with a thin black line. The hero is always the largest, on a black mare, and every face is in profile.
Motion: The cloth slides sideways like a scroll being walked past, and an oil lamp lights one scene after another while the rest stays in dusk. Horses canter in place.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
