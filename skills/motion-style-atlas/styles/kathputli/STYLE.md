# Kathputli puppets

`kathputli` · Culture

![Kathputli puppets](poster.jpg)

**Look.** Carved wooden faces with huge painted eyes and gilt edges, no legs, long tiered skirts of old saris, on a small stage with a red arched curtain and visible strings.

**Motion.** Everything hangs. Hands move only when a string goes up, heads lag behind, skirts swirl late and settle. Entries are dropped in with a bounce and a whistle.

**Good for.** Rajasthan, children, comedy, folk songs, opening acts, brand mascots.

**From.** Rajasthan.

**Palette.** `#361529` `#8a211f` `#d78629` `#215434` `#d8af83` `#66646b` `#fceed0`

## Render it

```sh
node engine/render.mjs kathputli --out kathputli.mp4                       # 1280x720
node engine/render.mjs kathputli --w 1080 --h 1920 --out kathputli_reel.mp4  # vertical
node engine/render.mjs kathputli --still 1,2,3 --out frames/kathputli        # check frames first
```

Change it without touching code: `--text.sign "कठपुतली"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "kathputli".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Carved wooden faces with huge painted eyes and gilt edges, no legs, long tiered skirts of old saris, on a small stage with a red arched curtain and visible strings.
Motion: Everything hangs. Hands move only when a string goes up, heads lag behind, skirts swirl late and settle. Entries are dropped in with a bounce and a whistle.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
