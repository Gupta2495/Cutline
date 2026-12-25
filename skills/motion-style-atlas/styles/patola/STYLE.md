# Patola double ikat

`patola` · Culture

![Patola double ikat](poster.jpg)

**Look.** Stepped elephants, dancers and flowers in a grid of red, green, yellow, white and black silk. Every edge is slightly feathered where dyed threads drift.

**Motion.** Pre-dyed warp threads hang in blurred stripes. The shuttle flies, and as each weft row is beaten in the picture snaps into focus from the bottom up.

**Good for.** Gujarat weddings, precision craft, heritage luxury, data made textile.

**From.** Patan, Gujarat.

**Palette.** `#2e1c1f` `#bdac50` `#ae2f37` `#429974` `#9da291` `#c6c2b7` `#826c43`

## Render it

```sh
node engine/render.mjs patola --out patola.mp4                       # 1280x720
node engine/render.mjs patola --w 1080 --h 1920 --out patola_reel.mp4  # vertical
node engine/render.mjs patola --still 1,2,3 --out frames/patola        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "patola".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Stepped elephants, dancers and flowers in a grid of red, green, yellow, white and black silk. Every edge is slightly feathered where dyed threads drift.
Motion: Pre-dyed warp threads hang in blurred stripes. The shuttle flies, and as each weft row is beaten in the picture snaps into focus from the bottom up.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
