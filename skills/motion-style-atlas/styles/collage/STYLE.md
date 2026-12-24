# Cut-out collage

`collage` · Paper

![Cut-out collage](poster.jpg)

**Look.** Torn coloured paper with white fibre edges, black-and-white engraved cut-outs, ransom letters, tape and hard little shadows.

**Motion.** Eight frames a second. Pieces slide in by hand, overshoot, get nudged. Never tween smoothly and never fade.

**Good for.** Essays, absurd humour, music, history with attitude.

**Palette.** `#dcd3c2` `#2b6683` `#e5ac32` `#ca452c` `#768d64` `#3d4f53` `#181816`

## Render it

```sh
node engine/render.mjs collage --out collage.mp4                       # 1280x720
node engine/render.mjs collage --w 1080 --h 1920 --out collage_reel.mp4  # vertical
node engine/render.mjs collage --still 1,2,3 --out frames/collage        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`), `--text.a "GO"`, `--text.b "AWAY"`, `--text.c "for the weekend"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "collage".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Torn coloured paper with white fibre edges, black-and-white engraved cut-outs, ransom letters, tape and hard little shadows.
Motion: Eight frames a second. Pieces slide in by hand, overshoot, get nudged. Never tween smoothly and never fade.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Vintage Engraving Collage, Constructivist Montage
- Cutline style library: #98 Stop-motion collage, #123 Cartoon collage, #125 Vox paper collage
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Cut-paper collage

The code in this folder was written for this atlas. Nothing was copied from the sources above.
