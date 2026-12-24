# App walkthrough

`app-walkthrough` · Screen

![App walkthrough](poster.jpg)

**Look.** One device on a soft tint, real interface at readable size, a touch dot, short captions beside it and nothing else.

**Motion.** Tap, respond, move on. The tapped element becomes the next screen; the camera leans in on what matters.

**Good for.** App launches, onboarding, support, stores.

**Palette.** `#d8f0dc` `#2f7d5c` `#14221f` `#ffffff` `#adcdbc` `#29433b` `#769f8c`

## Render it

```sh
node engine/render.mjs app-walkthrough --out app-walkthrough.mp4                       # 1280x720
node engine/render.mjs app-walkthrough --w 1080 --h 1920 --out app-walkthrough_reel.mp4  # vertical
node engine/render.mjs app-walkthrough --still 1,2,3 --out frames/app-walkthrough        # check frames first
```

Change it without touching code: `--text.a "Pick a day"`, `--text.b "Choose milk"`, `--text.c "Done"`, `--text.h "Milk by 6 AM"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "app-walkthrough".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: One device on a soft tint, real interface at readable size, a touch dot, short captions beside it and nothing else.
Motion: Tap, respond, move on. The tapped element becomes the next screen; the camera leans in on what matters.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Tabletop App Flythrough, Mascot Screencast
- Cinetic (MIT): Product surface push-in
- Cutline style library: #54 App walkthrough, #116 Product tour with claims, #131 Keynote UI
- Library: onetake (ideas on carrying one element across scenes), brag (launch film from your own project)

The code in this folder was written for this atlas. Nothing was copied from the sources above.
