# Infrared photograph

`infrared` · Light

![Infrared photograph](poster.jpg)

**Look.** Leaves and grass burn white, the sky drops to near black, clouds stand out like marble, soft glow around foliage and a fine grain.

**Motion.** Clouds race while the land holds still. A slow push in; wind passes through the white leaves.

**Good for.** Dreams, memory, places without people, music films.

**Palette.** `#cfc7bc` `#b2aba2` `#050505` `#898681` `#ebe2d5` `#585756` `#2e2e2e`

## Render it

```sh
node engine/render.mjs infrared --out infrared.mp4                       # 1280x720
node engine/render.mjs infrared --w 1080 --h 1920 --out infrared_reel.mp4  # vertical
node engine/render.mjs infrared --still 1,2,3 --out frames/infrared        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "infrared".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Leaves and grass burn white, the sky drops to near black, clouds stand out like marble, soft glow around foliage and a fine grain.
Motion: Clouds race while the land holds still. A slow push in; wind passes through the white leaves.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #572 Reflected infrared photography, #504 High-key black-and-white photography

The code in this folder was written for this atlas. Nothing was copied from the sources above.
