# Procedural ocean

`ocean` · 3D

![Procedural ocean](poster.jpg)

**Look.** Endless swell under a low sun: dark troughs, glassy lit crests, foam streaks and a glitter path to the horizon.

**Motion.** Several wave trains at different speeds so it never loops in the eye. The camera breathes with the swell.

**Good for.** Epics, monsoon, trade, calm openers.

**Palette.** `#15252d` `#8c7b6c` `#aa947a` `#6e625b` `#414649` `#c6b18f` `#ddd1bb`

## Render it

```sh
node engine/render.mjs ocean --out ocean.mp4                       # 1280x720
node engine/render.mjs ocean --w 1080 --h 1920 --out ocean_reel.mp4  # vertical
node engine/render.mjs ocean --still 1,2,3 --out frames/ocean        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "ocean".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Endless swell under a low sun: dark troughs, glassy lit crests, foam streaks and a glitter path to the horizon.
Motion: Several wave trains at different speeds so it never loops in the eye. The camera breathes with the swell.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #13 Pelagic silver, #201 Ring flash rodeo, #266 Strain grid in gel
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Animated ocean simulation

The code in this folder was written for this atlas. Nothing was copied from the sources above.
