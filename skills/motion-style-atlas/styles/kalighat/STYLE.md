# Kalighat brush

`kalighat` · Culture

![Kalighat brush](poster.jpg)

**Look.** Confident brush outlines on plain mill paper, with shading made by one wet stroke that fades from dark edge to clear middle.

**Motion.** Each outline lands in one sweep with visible speed. Shade follows in a single pass; the background stays empty.

**Good for.** Satire, cats and fish, city characters, quick portraits.

**From.** Kolkata, West Bengal.

**Palette.** `#e6dabd` `#dacaa8` `#e8b545` `#1c1614` `#c05e2e` `#4f717d` `#7a4921`

## Render it

```sh
node engine/render.mjs kalighat --out kalighat.mp4                       # 1280x720
node engine/render.mjs kalighat --w 1080 --h 1920 --out kalighat_reel.mp4  # vertical
node engine/render.mjs kalighat --still 1,2,3 --out frames/kalighat        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "kalighat".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Confident brush outlines on plain mill paper, with shading made by one wet stroke that fades from dark edge to clear middle.
Motion: Each outline lands in one sweep with visible speed. Shade follows in a single pass; the background stays empty.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #487 Kalighat painting

The code in this folder was written for this atlas. Nothing was copied from the sources above.
