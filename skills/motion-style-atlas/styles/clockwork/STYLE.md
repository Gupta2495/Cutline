# Clockwork mechanism

`clockwork` · 3D

![Clockwork mechanism](poster.jpg)

**Look.** Brass and blued-steel wheels on a dark plate, cut teeth, jewel bearings, engraved rings and a raking warm light.

**Motion.** Every gear turns at its true ratio. Tick, do not slide: move, stop, settle, five times a second.

**Good for.** Time, history, systems, cause and effect.

**Palette.** `#474b4d` `#070606` `#c7b16a` `#807e76` `#c4ba98` `#a78846` `#c9183e`

## Render it

```sh
node engine/render.mjs clockwork --out clockwork.mp4                       # 1280x720
node engine/render.mjs clockwork --w 1080 --h 1920 --out clockwork_reel.mp4  # vertical
node engine/render.mjs clockwork --still 1,2,3 --out frames/clockwork        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "clockwork".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Brass and blued-steel wheels on a dark plate, cut teeth, jewel bearings, engraved rings and a raking warm light.
Motion: Every gear turns at its true ratio. Tick, do not slide: move, stop, settle, five times a second.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #19 Folded brass automata, #278 Chiaroscuro cinematography, #500 Electrical contact drawing
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Color-Coded Mechanism, Line-Art Cutaway
- Cutline style library: #109 Domino reveal
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Mechanical toy animation, Industrial process 3D

The code in this folder was written for this atlas. Nothing was copied from the sources above.
