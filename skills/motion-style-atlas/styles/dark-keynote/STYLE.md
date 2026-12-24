# Dark tech keynote

`dark-keynote` · Screen

![Dark tech keynote](poster.jpg)

**Look.** Near-black stage, a single object drawn by rim light, a faint floor reflection and one calm white sentence.

**Motion.** Light arrives before the object. Rotate a few degrees over the whole shot; the sentence fades up word by word.

**Good for.** Product launches, premium tech, chapter breaks.

**Palette.** `#020409` `#090d1f` `#141c3b` `#303853` `#6b7182` `#f5f5f5` `#b6b6b9`

## Render it

```sh
node engine/render.mjs dark-keynote --out dark-keynote.mp4                       # 1280x720
node engine/render.mjs dark-keynote --w 1080 --h 1920 --out dark-keynote_reel.mp4  # vertical
node engine/render.mjs dark-keynote --still 1,2,3 --out frames/dark-keynote        # check frames first
```

Change it without touching code: `--text.title "Room to think."`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "dark-keynote".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Near-black stage, a single object drawn by rim light, a faint floor reflection and one calm white sentence.
Motion: Light arrives before the object. Rotate a few degrees over the whole shot; the sentence fades up word by word.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #507 Black-on-black rim lighting, #414 Flush black glass, #6 Orbital backlight, #611 Automotive strip lighting
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Dark Tech Keynote
- Cinetic (MIT): Ember, Dark stage, shaped light and glass
- Cutline style library: #81 Product launch, #106 3D object explainer

The code in this folder was written for this atlas. Nothing was copied from the sources above.
