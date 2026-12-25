# Godna tattoo painting

`godna` · Culture

![Godna tattoo painting](poster.jpg)

**Look.** Lampblack dots and double lines on paper washed with cow dung, with small touches of madder, leaf green and turmeric. Rings of people, horses, elephants and birds circle a tree.

**Motion.** Everything is pricked, never brushed: dots land in quick clusters like a needle, then join into a line. Rings fill one after another from the middle out, and slowly turn.

**Good for.** Tribal and village stories, women's histories, identity, memory, tattoo studios, music videos.

**From.** Surguja, Chhattisgarh and Mithila, Bihar.

**Palette.** `#c1a56c` `#aa8f5d` `#221912` `#483e27` `#796942` `#9f472b` `#ce9420`

## Render it

```sh
node engine/render.mjs godna --out godna.mp4                       # 1280x720
node engine/render.mjs godna --w 1080 --h 1920 --out godna_reel.mp4  # vertical
node engine/render.mjs godna --still 1,2,3 --out frames/godna        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "godna".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Lampblack dots and double lines on paper washed with cow dung, with small touches of madder, leaf green and turmeric. Rings of people, horses, elephants and birds circle a tree.
Motion: Everything is pricked, never brushed: dots land in quick clusters like a needle, then join into a line. Rings fill one after another from the middle out, and slowly turn.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
