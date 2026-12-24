# Grainy gradient

`grain-gradient` · Light

![Grainy gradient](poster.jpg)

**Look.** Huge soft colour fields melting into each other under heavy fine grain, with one small line of type.

**Motion.** So slow it is felt more than seen. Light source drifts, grain flickers, the type fades by letter.

**Good for.** Backgrounds, meditation, music, premium openers.

**Palette.** `#ca3f39` `#93374c` `#e25247` `#9b4870` `#aa7bb7` `#b86384` `#f9eae4`

## Render it

```sh
node engine/render.mjs grain-gradient --out grain-gradient.mp4                       # 1280x720
node engine/render.mjs grain-gradient --w 1080 --h 1920 --out grain-gradient_reel.mp4  # vertical
node engine/render.mjs grain-gradient --still 1,2,3 --out frames/grain-gradient        # check frames first
```

Change it without touching code: `--text.title "slow down"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "grain-gradient".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Huge soft colour fields melting into each other under heavy fine grain, with one small line of type.
Motion: So slow it is felt more than seen. Light source drifts, grain flickers, the type fades by letter.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #539 Mesh gradient abstraction, #515 Colour Field soak-stain, #543 American Tonalism
- Cinetic (MIT): Soft air
- Cutline style library: #114 Grainy gradient opener

The code in this folder was written for this atlas. Nothing was copied from the sources above.
