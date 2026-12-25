# Bhil painting

`bhil` · Culture

![Bhil painting](poster.jpg)

**Look.** Flat bright animals and trees covered in even rows of round dots. The rows follow the body, and every painter keeps a dot pattern of their own.

**Motion.** Shapes slide in flat, then dots pop on row by row like seeds dropped in a line. Colour bands ripple along the body.

**Good for.** Jhabua and Malwa tribal stories, forests, ancestors, seasons.

**From.** Bhil communities of Jhabua, Madhya Pradesh.

**Palette.** `#e3d6bb` `#cbc2a9` `#2c734a` `#c24339` `#98ae4b` `#2f5b99` `#3a1e14`

## Render it

```sh
node engine/render.mjs bhil --out bhil.mp4                       # 1280x720
node engine/render.mjs bhil --w 1080 --h 1920 --out bhil_reel.mp4  # vertical
node engine/render.mjs bhil --still 1,2,3 --out frames/bhil        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "bhil".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Flat bright animals and trees covered in even rows of round dots. The rows follow the body, and every painter keeps a dot pattern of their own.
Motion: Shapes slide in flat, then dots pop on row by row like seeds dropped in a line. Colour bands ripple along the body.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
