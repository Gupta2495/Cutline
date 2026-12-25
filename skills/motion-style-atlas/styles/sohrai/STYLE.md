# Sohrai and Khovar

`sohrai` · Culture

![Sohrai and Khovar](poster.jpg)

**Look.** A mud wall coated black, then creamy white, with animals and plants scraped out by a broken comb. Every form is made of parallel comb tracks, with ochre and red earth fills.

**Motion.** The white coat is smeared on by hand first. Then the comb pulls through while it is wet, several lines at once, and black appears behind it.

**Good for.** Jharkhand, harvest, cattle, forest life, weddings, women artists.

**From.** Hazaribagh, Jharkhand.

**Palette.** `#c0b397` `#a49881` `#d7c9aa` `#261b15` `#8b6b4f` `#584535` `#c4804d`

## Render it

```sh
node engine/render.mjs sohrai --out sohrai.mp4                       # 1280x720
node engine/render.mjs sohrai --w 1080 --h 1920 --out sohrai_reel.mp4  # vertical
node engine/render.mjs sohrai --still 1,2,3 --out frames/sohrai        # check frames first
```

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "sohrai".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: A mud wall coated black, then creamy white, with animals and plants scraped out by a broken comb. Every form is made of parallel comb tracks, with ochre and red earth fills.
Motion: The white coat is smeared on by hand first. Then the comb pulls through while it is wet, several lines at once, and black appears behind it.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
