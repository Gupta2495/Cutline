# One place, four lights

`four-lights` · 3D

![One place, four lights](poster.jpg)

**Look.** A sandstone temple court that never changes while its light does: pink haze, hard white noon, a burning sunset behind the tower, then a blue wet night where every lamp lies in the floor.

**Motion.** One slow walk forward that never cuts. The day turns underneath it: shadows sweep across the paving, clouds race, lamps catch one after another from the ground up, and rain rings break the reflections.

**Good for.** Temple and heritage stories, “a day in the life of a place”, openings, meditation, travel, festival evenings.

**Note.** Hold a single light for the whole shot with `--text.light dawn`, `noon`, `dusk` or `rain`. The temple is a type (curved tower, stepped porch, lamp column), not a copy of a real one, so do not caption it with a real name.

**Palette.** `#090b1d` `#c48650` `#644a28` `#9c613a` `#3e2818` `#e0a96a` `#e8cb96`

## Render it

```sh
node engine/render.mjs four-lights --out four-lights.mp4                       # 1280x720
node engine/render.mjs four-lights --w 1080 --h 1920 --out four-lights_reel.mp4  # vertical
node engine/render.mjs four-lights --still 1,2,3 --out frames/four-lights        # check frames first
```

Change it without touching code: `--text.names "Dawn;Noon;Dusk;Rain"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "four-lights".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A sandstone temple court that never changes while its light does: pink haze, hard white noon, a burning sunset behind the tower, then a blue wet night where every lamp lies in the floor.
Motion: One slow walk forward that never cuts. The day turns underneath it: shadows sweep across the paving, clouds race, lamps catch one after another from the ground up, and rain rings break the reflections.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Library: three.js r162 (MIT)
- Idea of one building shown under several kinds of light and weather, seen in “A Home Among the Bamboo” by yuuki. Looked at only; nothing copied.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
