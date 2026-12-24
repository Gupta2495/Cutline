# Warm parchment (Pandora Box C)

`parchment-folk` · Culture

![Warm parchment (Pandora Box C)](poster.jpg)

**Look.** Glowing terracotta backdrop with aged paper texture, flat folk drawings, and cream label pills with thin gold borders stacked beside the subject.

**Motion.** Locked camera. Layers slide up a little and fade in one after another; labels follow the spoken word.

**Good for.** Food, farming, places, history told with a local character.

**Palette.** `#b1592b` `#7a371c` `#db9345` `#f4cb6e` `#f9f5e9` `#677a55` `#c2b9b4`

## Render it

```sh
node engine/render.mjs parchment-folk --out parchment-folk.mp4                       # 1280x720
node engine/render.mjs parchment-folk --w 1080 --h 1920 --out parchment-folk_reel.mp4  # vertical
node engine/render.mjs parchment-folk --still 1,2,3 --out frames/parchment-folk        # check frames first
```

Change it without touching code: `--text.title "रोटला और भाजी"`, `--text.a "मक्का"`, `--text.b "सरसों"`, `--text.c "गुड़"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "parchment-folk".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Glowing terracotta backdrop with aged paper texture, flat folk drawings, and cream label pills with thin gold borders stacked beside the subject.
Motion: Locked camera. Layers slide up a little and fade in one after another; labels follow the spoken word.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Own channel work: Pandora Box look C, episode 9

The code in this folder was written for this atlas. Nothing was copied from the sources above.
