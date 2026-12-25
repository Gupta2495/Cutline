# Kalamkari

`kalamkari` · Culture

![Kalamkari](poster.jpg)

**Look.** Bamboo-pen drawing on cream cotton: a curling tree of life with birds and flowers, soft vegetable red, indigo, olive and mustard, black lines of changing width, and a fine printed border.

**Motion.** The pen runs ahead and the dye follows, soaking outward in the weave. Colours arrive in the dyer's order: black, red, yellow, then blue.

**Good for.** Andhra and Telangana stories, textiles, nature, epics, slow craft films.

**From.** Srikalahasti and Machilipatnam, Andhra Pradesh.

**Palette.** `#cfbf9f` `#54572c` `#b4a68a` `#857964` `#33261c` `#823328` `#2a3c53`

## Render it

```sh
node engine/render.mjs kalamkari --out kalamkari.mp4                       # 1280x720
node engine/render.mjs kalamkari --w 1080 --h 1920 --out kalamkari_reel.mp4  # vertical
node engine/render.mjs kalamkari --still 1,2,3 --out frames/kalamkari        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "kalamkari".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Bamboo-pen drawing on cream cotton: a curling tree of life with birds and flowers, soft vegetable red, indigo, olive and mustard, black lines of changing width, and a fine printed border.
Motion: The pen runs ahead and the dye follows, soaking outward in the weave. Colours arrive in the dyer's order: black, red, yellow, then blue.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
