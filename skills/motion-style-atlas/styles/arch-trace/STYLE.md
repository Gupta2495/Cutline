# Folk art traced on a photo

`arch-trace` · Craft

![Folk art traced on a photo](poster.jpg)

**Look.** A real carved doorway in evening light, with hot pink scallops, white buds and small folk tiles drawn flat on top of it, following every edge of the arch.

**Motion.** The line starts at the crown and runs down both sides together. Buds pop behind it, door panels fill with tiles that blink on the beat, and lotuses walk along the sill last.

**Good for.** Your own temple, haveli and fort photos, festival posts, heritage walks, wedding venues, travel reels.

**Note.** On your own photo, pass `--image door.jpg --text.arch "x,spring,half,crown,base"`: centre of the arch, the height where the curve begins, half its width, its top and its foot, all in canvas units (short side is 100, the centre is 0,0, y goes down). Check with `--still 5` and nudge the numbers until the pink line sits on the stone.

**Palette.** `#b9714a` `#d79153` `#52402e` `#ebe2d4` `#ccb4ae` `#2a4db3` `#19b8a6`

## Render it

```sh
node engine/render.mjs arch-trace --out arch-trace.mp4                       # 1280x720
node engine/render.mjs arch-trace --w 1080 --h 1920 --out arch-trace_reel.mp4  # vertical
node engine/render.mjs arch-trace --still 1,2,3 --out frames/arch-trace        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "arch-trace".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A real carved doorway in evening light, with hot pink scallops, white buds and small folk tiles drawn flat on top of it, following every edge of the arch.
Motion: The line starts at the crown and runs down both sides together. Buds pop behind it, door panels fill with tiles that blink on the beat, and lotuses walk along the sill last.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Idea: drawing over a photo of an arched door, seen in a short reel. Nothing copied.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
