# Pattachitra

`pattachitra` · Culture

![Pattachitra](poster.jpg)

**Look.** Flat stone colours on coated cloth, a deep red ground, confident black outline with a white echo, and rows of flower borders framing the scene.

**Motion.** Borders bloom flower by flower, then figures sway in small mirrored moves. Nothing leaves the frame; the pattern does the travelling.

**Good for.** Mythology, temple stories, Odisha, festivals, scroll storytelling.

**From.** Raghurajpur, Odisha.

**Palette.** `#181512` `#832d1a` `#1d495e` `#68827b` `#336d37` `#bb9138` `#c6a394`

## Render it

```sh
node engine/render.mjs pattachitra --out pattachitra.mp4                       # 1280x720
node engine/render.mjs pattachitra --w 1080 --h 1920 --out pattachitra_reel.mp4  # vertical
node engine/render.mjs pattachitra --still 1,2,3 --out frames/pattachitra        # check frames first
```

Change it without touching code: `--pal.main "#c8321f"` (roles: sky, main, main2, accent, accent2, dark, light, sun).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "pattachitra".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Flat stone colours on coated cloth, a deep red ground, confident black outline with a white echo, and rows of flower borders framing the scene.
Motion: Borders bloom flower by flower, then figures sway in small mirrored moves. Nothing leaves the frame; the pattern does the travelling.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
