# Mid-century title sequence

`midcentury-titles` · Graphic

![Mid-century title sequence](poster.jpg)

**Look.** Rough cut-paper bars and a single silhouette on two flat colours, with offbeat hand-set lettering.

**Motion.** Syncopate. Bars drop on the off-beat, stop at uneven heights, then become the scene: blinds, streets, legs, doors.

**Good for.** Openers, crime and comedy, jazz, credits.

**Palette.** `#162f48` `#edae34` `#e0552d` `#eee2ca` `#a3a197` `#cdc6b7` `#977c3d`

## Render it

```sh
node engine/render.mjs midcentury-titles --out midcentury-titles.mp4                       # 1280x720
node engine/render.mjs midcentury-titles --w 1080 --h 1920 --out midcentury-titles_reel.mp4  # vertical
node engine/render.mjs midcentury-titles --still 1,2,3 --out frames/midcentury-titles        # check frames first
```

Change it without touching code: `--text.a "a film by"`, `--text.b "Saul & Friends"`, `--text.title "The Long Lunch"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "midcentury-titles".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Rough cut-paper bars and a single silhouette on two flat colours, with offbeat hand-set lettering.
Motion: Syncopate. Bars drop on the off-beat, stop at uneven heights, then become the scene: blinds, streets, legs, doors.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #591 Mid-century limited animation, #183 Mid-century modernism, #580 Polish theatre poster
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): 60s Spy Title Sequence, Mid-century Cartoon
- Cutline style library: #47 Film noir

The code in this folder was written for this atlas. Nothing was copied from the sources above.
