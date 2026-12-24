# Futurist speed painting

`futurism` · Paint

![Futurist speed painting](poster.jpg)

**Look.** The same vehicle or body repeated in overlapping phases, wheels turned into arcs, wedges of light and noise driving forward, dabbed paint in ochre, violet and steel.

**Motion.** Trails lead and lag the subject. Force lines sweep through every half second. The picture is never sharp in one place only.

**Good for.** Speed, sport, traffic, city energy, music.

**Palette.** `#604950` `#a0967b` `#8d754b` `#352742` `#beb692` `#7a6c6f` `#bfae46`

## Render it

```sh
node engine/render.mjs futurism --out futurism.mp4                       # 1280x720
node engine/render.mjs futurism --w 1080 --h 1920 --out futurism_reel.mp4  # vertical
node engine/render.mjs futurism --still 1,2,3 --out frames/futurism        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "futurism".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: The same vehicle or body repeated in overlapping phases, wheels turned into arcs, wedges of light and noise driving forward, dabbed paint in ochre, violet and steel.
Motion: Trails lead and lag the subject. Force lines sweep through every half second. The picture is never sharp in one place only.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #382 Futurism

The code in this folder was written for this atlas. Nothing was copied from the sources above.
