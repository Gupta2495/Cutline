# Cheriyal scroll

`cheriyal` · Culture

![Cheriyal scroll](poster.jpg)

**Look.** A brick-red scroll split into panels by floral bands. Village people in blue, yellow and green with big eyes, thin black line and rows of white pearl dots.

**Motion.** The scroll unrolls downward panel by panel, as a singer would show it. In each panel one small act repeats: a pot is lifted, a drum beaten, a bullock nods.

**Good for.** Telangana village life, folk epics, step by step stories, children.

**From.** Cheriyal, Telangana.

**Palette.** `#8e2617` `#1b4581` `#b9832c` `#362117` `#bd857a` `#2e6a45` `#d3cbba`

## Render it

```sh
node engine/render.mjs cheriyal --out cheriyal.mp4                       # 1280x720
node engine/render.mjs cheriyal --w 1080 --h 1920 --out cheriyal_reel.mp4  # vertical
node engine/render.mjs cheriyal --still 1,2,3 --out frames/cheriyal        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "cheriyal".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A brick-red scroll split into panels by floral bands. Village people in blue, yellow and green with big eyes, thin black line and rows of white pearl dots.
Motion: The scroll unrolls downward panel by panel, as a singer would show it. In each panel one small act repeats: a pot is lifted, a drum beaten, a bullock nods.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
