# Dokra lost-wax brass

`dokra` · Culture

![Dokra lost-wax brass](poster.jpg)

**Look.** A chunky cast-brass elephant whose whole surface is wound thread: rings on the legs, coils on the flanks, beads and braids, with dark patina in the grooves and worn gold on the ridges.

**Motion.** Wax thread winds on from tail to trunk. Heat climbs from the feet as metal replaces the wax, the glow fades, and the finished brass turns slowly in the light.

**Good for.** Bastar and Bengal craft stories, tribal legends, making-of films, logos in metal, heritage shops.

**From.** Bastar, Chhattisgarh and Bankura, West Bengal.

**Palette.** `#371509` `#602c12` `#986a40` `#82552e` `#c19531` `#d8bf65` `#e6d27e`

## Render it

```sh
node engine/render.mjs dokra --out dokra.mp4                       # 1280x720
node engine/render.mjs dokra --w 1080 --h 1920 --out dokra_reel.mp4  # vertical
node engine/render.mjs dokra --still 1,2,3 --out frames/dokra        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "dokra".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A chunky cast-brass elephant whose whole surface is wound thread: rings on the legs, coils on the flanks, beads and braids, with dark patina in the grooves and worn gold on the ridges.
Motion: Wax thread winds on from tail to trunk. Heat climbs from the feet as metal replaces the wax, the glow fades, and the finished brass turns slowly in the light.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
