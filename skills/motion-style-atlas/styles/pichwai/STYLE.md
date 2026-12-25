# Pichwai

`pichwai` · Culture

![Pichwai](poster.jpg)

**Look.** Deep green pond packed with pink lotuses, white cows with gold ornaments and dark lined eyes looking up, a kadamba tree, and a wide floral border edged in real-looking gold.

**Motion.** Lotuses open one after another from the water up. Cows lift their heads, leaves tremble, and a slow band of light runs over the gold.

**Good for.** Krishna stories, temple festivals, wedding films, Sharad Purnima, calm luxury.

**From.** Nathdwara, Rajasthan.

**Palette.** `#11322f` `#771c25` `#c8a6a1` `#b15d6f` `#ece5db` `#4c794a` `#af8b3c`

## Render it

```sh
node engine/render.mjs pichwai --out pichwai.mp4                       # 1280x720
node engine/render.mjs pichwai --w 1080 --h 1920 --out pichwai_reel.mp4  # vertical
node engine/render.mjs pichwai --still 1,2,3 --out frames/pichwai        # check frames first
```

Change it without touching code: `--pal.main "#c8321f"` (roles: main, main2, accent, accent2, dark, light, skin).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "pichwai".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Deep green pond packed with pink lotuses, white cows with gold ornaments and dark lined eyes looking up, a kadamba tree, and a wide floral border edged in real-looking gold.
Motion: Lotuses open one after another from the water up. Cows lift their heads, leaves tremble, and a slow band of light runs over the gold.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Drawn for this atlas, from the living tradition itself.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
