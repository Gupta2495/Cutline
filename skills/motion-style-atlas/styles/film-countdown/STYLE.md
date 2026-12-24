# Film leader countdown

`film-countdown` · Editorial

![Film leader countdown](poster.jpg)

**Look.** Grey leader, crossed hairlines, two circles, a sweeping wedge, heavy numerals, dirt and punched-frame marks.

**Motion.** One turn of the wedge per count. Cut to the next number exactly on the turn, with gate weave and one flash frame.

**Good for.** Openers, launches, countdowns, sync marks.

**Palette.** `#c3bcac` `#858175` `#aca697` `#050505` `#736f65` `#eae2ce` `#4a4741`

## Render it

```sh
node engine/render.mjs film-countdown --out film-countdown.mp4                       # 1280x720
node engine/render.mjs film-countdown --w 1080 --h 1920 --out film-countdown_reel.mp4  # vertical
node engine/render.mjs film-countdown --still 1,2,3 --out frames/film-countdown        # check frames first
```

Change it without touching code: `--text.n "5432"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "film-countdown".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Grey leader, crossed hairlines, two circles, a sweeping wedge, heavy numerals, dirt and punched-frame marks.
Motion: One turn of the wedge per count. Cut to the next number exactly on the turn, with gate weave and one flash frame.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #104 Flameworked glass calligraphy
- Cutline style library: #111 Anime opening

The code in this folder was written for this atlas. Nothing was copied from the sources above.
