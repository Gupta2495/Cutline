# Lippan mud and mirror

`lippan` · Culture

![Lippan mud and mirror](poster.jpg)

**Look.** Thin raised ropes of white-washed clay in circles, diamonds and rows of tiny cones, studded with round and diamond mirrors on a smooth white mud wall.

**Motion.** Clay ropes roll outward ring by ring, mirrors are pressed in with a wink, then lamplight walks across and each mirror flares at its own moment.

**Good for.** Kutch, desert homes, festivals of light, interiors, logo and title reveals.

**From.** Kutch, Gujarat.

**Palette.** `#a79a8c` `#bfb4a4` `#8d8075` `#675f5f` `#423a39` `#d3c9bb` `#2a4a76`

## Render it

```sh
node engine/render.mjs lippan --out lippan.mp4                       # 1280x720
node engine/render.mjs lippan --w 1080 --h 1920 --out lippan_reel.mp4  # vertical
node engine/render.mjs lippan --still 1,2,3 --out frames/lippan        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "lippan".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Thin raised ropes of white-washed clay in circles, diamonds and rows of tiny cones, studded with round and diamond mirrors on a smooth white mud wall.
Motion: Clay ropes roll outward ring by ring, mirrors are pressed in with a wink, then lamplight walks across and each mirror flares at its own moment.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
