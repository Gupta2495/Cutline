# Shadow puppet theatre

`shadow-puppet` · Culture

![Shadow puppet theatre](poster.jpg)

**Look.** Jointed figures of pierced, dyed leather pressed against a cloth lit by one oil lamp. Colour glows through the holes; edges soften away from the cloth.

**Motion.** Move limbs from the joints with rods, never by morphing. Pull a puppet back from the cloth to blur and enlarge it. Lamp flicker is constant.

**Good for.** Ramayana and Mahabharata episodes, battles, night stories.

**Palette.** `#d8caa2` `#350601` `#ab6416` `#843408` `#c39a4f` `#315842` `#51765f`

## Render it

```sh
node engine/render.mjs shadow-puppet --out shadow-puppet.mp4                       # 1280x720
node engine/render.mjs shadow-puppet --w 1080 --h 1920 --out shadow-puppet_reel.mp4  # vertical
node engine/render.mjs shadow-puppet --still 1,2,3 --out frames/shadow-puppet        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "shadow-puppet".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Jointed figures of pierced, dyed leather pressed against a cloth lit by one oil lamp. Colour glows through the holes; edges soften away from the cloth.
Motion: Move limbs from the joints with rods, never by morphing. Pull a puppet back from the cloth to blur and enlarge it. Lamp flicker is constant.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #83 Scrapyard shadow puppetry, #174 Rod theatre in carved blackwood, #384 Replacement animation
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Shadow Puppetry
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Shadow theatre

The code in this folder was written for this atlas. Nothing was copied from the sources above.
