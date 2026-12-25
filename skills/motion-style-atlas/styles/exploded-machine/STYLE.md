# Take-apart 3D model

`exploded-machine` · 3D

![Take-apart 3D model](poster.jpg)

**Look.** A real solid object with believable metal, floating in clean space, its parts lifted apart along one axis with thin labels.

**Motion.** Turn as one piece, open from the top down with a small stagger, hold while labels arrive, close with a click.

**Good for.** How it works, product launches, repair guides, teaching.

**Palette.** `#dfe6e8` `#989d9f` `#e36b55` `#b15130` `#212122` `#dfa778` `#504d4c`

## Render it

```sh
node engine/render.mjs exploded-machine --out exploded-machine.mp4                       # 1280x720
node engine/render.mjs exploded-machine --w 1080 --h 1920 --out exploded-machine_reel.mp4  # vertical
node engine/render.mjs exploded-machine --still 1,2,3 --out frames/exploded-machine        # check frames first
```

Change it without touching code: `--text.t "kettle|grate|burner|fuel tank|base"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "exploded-machine".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A real solid object with believable metal, floating in clean space, its parts lifted apart along one axis with thin labels.
Motion: Turn as one piece, open from the top down with a small stagger, hold while labels arrive, close with a click.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #312 Javanese batik
- Cutline style library: #132 Finance chart
- Library: Sculta 0.5.0 (GPL-3.0, installed separately), three.js r162 (MIT), Teardown (idea: any machine as a take-apart model)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
