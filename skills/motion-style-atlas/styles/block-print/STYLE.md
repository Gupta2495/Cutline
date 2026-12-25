# Hand block print (Bagh)

`block-print` · Culture

![Hand block print (Bagh)](poster.jpg)

**Look.** Madder red and iron black stamped on cotton in a tight repeat. Each stamp lands slightly differently, with starved edges.

**Motion.** Stamp the repeat unit by unit with a tiny drop and thud, outline block first, colour block second.

**Good for.** Textile heritage, Malwa and Rajasthan stories, brand patterns.

**From.** Bagh, Madhya Pradesh.

**Palette.** `#e4d8c1` `#8e271e` `#312625` `#bdab96` `#9d4338` `#9b7769` `#594f48`

## Render it

```sh
node engine/render.mjs block-print --out block-print.mp4                       # 1280x720
node engine/render.mjs block-print --w 1080 --h 1920 --out block-print_reel.mp4  # vertical
node engine/render.mjs block-print --still 1,2,3 --out frames/block-print        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "block-print".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Madder red and iron black stamped on cotton in a tight repeat. Each stamp lands slightly differently, with starved edges.
Motion: Stamp the repeat unit by unit with a tiny drop and thud, outline block first, colour block second.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #312 Javanese batik, #335 Islamic geometric pattern, #575 Super 8 daylight reversal, #607 İznik underglaze ceramics
- Cinetic (MIT): Blockprint
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Pattern animation

The code in this folder was written for this atlas. Nothing was copied from the sources above.
