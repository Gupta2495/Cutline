# Three-strip musical

`technicolor` · Retro

![Three-strip musical](poster.jpg)

**Look.** Studio stage with a painted sunset, a wide white staircase, satin curtains and dancers in one colour each; lipstick reds, emerald and butter yellow, soft bloom.

**Motion.** Crane up as the chorus steps in canon. Umbrellas or skirts open like flowers on the beat, then everyone holds the pose.

**Good for.** Songs, weddings, celebrations, love letters to cinema.

**Palette.** `#790912` `#c66166` `#da9c9b` `#e4dfcc` `#6c3974` `#e0ba13` `#119d50`

## Render it

```sh
node engine/render.mjs technicolor --out technicolor.mp4                       # 1280x720
node engine/render.mjs technicolor --w 1080 --h 1920 --out technicolor_reel.mp4  # vertical
node engine/render.mjs technicolor --still 1,2,3 --out frames/technicolor        # check frames first
```

Change it without touching code: `--text.title "Sawan!"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "technicolor".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Studio stage with a painted sunset, a wide white staircase, satin curtains and dancers in one colour each; lipstick reds, emerald and butter yellow, soft bloom.
Motion: Crane up as the chorus steps in canon. Umbrellas or skirts open like flowers on the beat, then everyone holds the pose.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #257 Golden Age Hollywood musical, #264 Three-strip Technicolor
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): technicolor

The code in this folder was written for this atlas. Nothing was copied from the sources above.
