# UI component reel

`ui-reel` · Screen

![UI component reel](poster.jpg)

**Look.** Single interface parts, enlarged and alone on a flat ground: toggle, button, slider, chart, search. No device frame.

**Motion.** Each part does its one real job, with a cursor or thumb, then slides out as the next slides in on the same axis.

**Good for.** Design systems, product teasers, app stores, portfolios.

**Palette.** `#23212f` `#363052` `#f9f9f9` `#8a8893` `#514b6e` `#b4b1c0` `#9e92ee`

## Render it

```sh
node engine/render.mjs ui-reel --out ui-reel.mp4                       # 1280x720
node engine/render.mjs ui-reel --w 1080 --h 1920 --out ui-reel_reel.mp4  # vertical
node engine/render.mjs ui-reel --still 1,2,3 --out frames/ui-reel        # check frames first
```

Change it without touching code: `--text.n "₹ 48,250"`, `--text.a "Paid"`, `--text.b "Notify me"`, `--text.c "Search trains"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "ui-reel".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Single interface parts, enlarged and alone on a flat ground: toggle, button, slider, chart, search. No device frame.
Motion: Each part does its one real job, with a cursor or thumb, then slides out as the next slides in on the same axis.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Tabletop App Flythrough, motion-tokens
- Cinetic (MIT): UI choreography
- Cutline style library: #54 App walkthrough, #60 Space & planets, #116 Product tour with claims
- Library: brag (idea: film the real product, not a mock)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
