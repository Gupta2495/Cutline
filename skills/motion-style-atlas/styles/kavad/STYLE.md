# Kavad story box

`kavad` · Culture

![Kavad story box](poster.jpg)

**Look.** A small red wooden shrine with many hinged doors, every panel painted with flat yellow, white, green and black figures, floral edges and a hidden inner room.

**Motion.** Doors swing open in pairs, each pair telling one scene. The camera leans in a little with every pair until the lamp-lit centre is revealed.

**Good for.** Rajasthan storytellers, chapters, family histories, reveals, countdowns.

**From.** Bassi, Rajasthan.

**Palette.** `#211316` `#ae311d` `#cd912e` `#5e5833` `#efd5c1` `#ee989a` `#8e867d`

## Render it

```sh
node engine/render.mjs kavad --out kavad.mp4                       # 1280x720
node engine/render.mjs kavad --w 1080 --h 1920 --out kavad_reel.mp4  # vertical
node engine/render.mjs kavad --still 1,2,3 --out frames/kavad        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "kavad".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A small red wooden shrine with many hinged doors, every panel painted with flat yellow, white, green and black figures, floral edges and a hidden inner room.
Motion: Doors swing open in pairs, each pair telling one scene. The camera leans in a little with every pair until the lamp-lit centre is revealed.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
