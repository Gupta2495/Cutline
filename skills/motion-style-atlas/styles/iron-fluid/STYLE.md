# Magnetic liquid

`iron-fluid` · 3D

![Magnetic liquid](poster.jpg)

**Look.** Jet-black oil on a pale table. It rises into a crown of perfect cones that mirror two strips of light, one warm and one cool.

**Motion.** It swells on the beat, the cones grow from the middle outwards, lean, then melt back into a smooth drop. Nothing is ever still, nothing ever jerks.

**Good for.** Tech, sound, power, perfume and car films, tension before a reveal, music videos.

**Note.** It breathes every 1.5 seconds. For music, set `--text.bpm 120` and it rises on every second beat.

**Palette.** `#beb2a5` `#0a090a` `#a79787` `#907150` `#4e3f34` `#3b6182` `#d8d8d7`

## Render it

```sh
node engine/render.mjs iron-fluid --out iron-fluid.mp4                       # 1280x720
node engine/render.mjs iron-fluid --w 1080 --h 1920 --out iron-fluid_reel.mp4  # vertical
node engine/render.mjs iron-fluid --still 1,2,3 --out frames/iron-fluid        # check frames first
```

Change it without touching code: `--text.bpm "80"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "iron-fluid".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Jet-black oil on a pale table. It rises into a crown of perfect cones that mirror two strips of light, one warm and one cool.
Motion: It swells on the beat, the cones grow from the middle outwards, lean, then melt back into a smooth drop. Nothing is ever still, nothing ever jerks.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Ferrofluid is a real material. This is a drawn version of how it behaves, not a simulation.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
