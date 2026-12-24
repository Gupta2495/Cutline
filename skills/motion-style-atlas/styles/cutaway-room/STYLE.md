# Isometric room diorama

`cutaway-room` · 3D

![Isometric room diorama](poster.jpg)

**Look.** A room cut open like a doll house, soft pastel surfaces, rounded furniture, warm lamp, cool window light, plain backdrop.

**Motion.** Furniture drops in piece by piece, the lamp clicks on, day slides to evening. The camera barely turns.

**Good for.** Homes, interiors, habits, app stories, sleep and study themes.

**Palette.** `#443f73` `#41303f` `#150d12` `#725c6d` `#9f7755` `#7884a9` `#d1c193`

## Render it

```sh
node engine/render.mjs cutaway-room --out cutaway-room.mp4                       # 1280x720
node engine/render.mjs cutaway-room --w 1080 --h 1920 --out cutaway-room_reel.mp4  # vertical
node engine/render.mjs cutaway-room --still 1,2,3 --out frames/cutaway-room        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "cutaway-room".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A room cut open like a doll house, soft pastel surfaces, rounded furniture, warm lamp, cool window light, plain backdrop.
Motion: Furniture drops in piece by piece, the lamp clicks on, day slides to evening. The camera barely turns.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #42 Prismatic lantern glass, #189 Contact print under suction
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): isometric-room
- Cutline style library: #50 Risograph
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Pastel diorama
- Library: Hairline (idea: cutaway views)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
