# Folding paper world

`paper-world` · Paper

![Folding paper world](poster.jpg)

**Look.** A village made only of printed card: box houses that fold up from flat nets, slotted trees, a river of cut strips and a stepped temple. Pale cut edges, plum-coloured shadows, and the narrow focus of a lens held very close.

**Motion.** Nothing slides in. Every piece turns on a hinge, a little past upright, then settles. The camera goes forward through one cut-out frame after another, and each part opens just before it arrives.

**Good for.** Folk tales, episode openings, festivals, village stories, children, travel, “once upon a time”.

**Note.** The order of the parts along the road is the story: a leaf frame, houses, a river, a palace window, the temple. Move, remove or repaint them in `road`, and keep each hinge opening about a second before the camera reaches it.

**Palette.** `#9b2f52` `#b2a894` `#ebcea4` `#ddab70` `#dd7c4a` `#b17459` `#466256`

## Render it

```sh
node engine/render.mjs paper-world --out paper-world.mp4                       # 1280x720
node engine/render.mjs paper-world --w 1080 --h 1920 --out paper-world_reel.mp4  # vertical
node engine/render.mjs paper-world --still 1,2,3 --out frames/paper-world        # check frames first
```

Change it without touching code: `--text.title "THE VALLEY FAIR"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "paper-world".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A village made only of printed card: box houses that fold up from flat nets, slotted trees, a river of cut strips and a stepped temple. Pale cut edges, plum-coloured shadows, and the narrow focus of a lens held very close.
Motion: Nothing slides in. Every piece turns on a hinge, a little past upright, then settles. The camera goes forward through one cut-out frame after another, and each part opens just before it arrives.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Library: three.js r162 (MIT)
- Idea of hinged paper scenes with a close-up lens studied from Papercraft by xikhar (MIT). No code or artwork taken.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
