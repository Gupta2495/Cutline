# App moments

`app-moments` · Screen

![App moments](poster.jpg)

**Look.** One interface part at a time, drawn big on a quiet coloured ground: white cards, wide round corners, one strong colour, soft long shadows and plenty of air.

**Motion.** Every part answers a touch. Things grow from where the finger was, settle with one small overshoot, and then wait long enough to be read.

**Good for.** App launches, feature films, onboarding, product reels, pitch decks.

**Note.** Pick moments with `--text.topic`: `chat`, `search`, `theme`, `voice`, `team`, `hub`, `deal`, `shelf`, `list`, `dial`, `wall`, `pick`, joined by semicolons. The words come from `ask`, `answer`, `find`, `items` and `name`. For your real screens use `tools/page.mjs` with a screenshot instead; an audience can tell the difference.

**Palette.** `#e9e4f8` `#5b3df5` `#332e44` `#b3b0be` `#777287` `#a190f9` `#ff7a59`

## Render it

```sh
node engine/render.mjs app-moments --out app-moments.mp4                       # 1280x720
node engine/render.mjs app-moments --w 1080 --h 1920 --out app-moments_reel.mp4  # vertical
node engine/render.mjs app-moments --still 1,2,3 --out frames/app-moments        # check frames first
```

Change it without touching code: `--text.topic "chat;search;theme;hub"`, `--text.ask "Plan a weekend in Mandu"`, `--text.answer "Start at the Jahaz Mahal before the heat. Lunch near the lake. Keep the sunset for Rupmati’s pavilion."`, `--text.find "lamp"`, `--text.items "Brass lamp;Clay pot;Block print;Floor lamp;Lamp oil jar;Wool rug"`, `--text.name "Your app"`, `--pal.main "#c8321f"` (roles: ground, ground2, card, ink, soft, line, main, main2).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "app-moments".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: One interface part at a time, drawn big on a quiet coloured ground: white cards, wide round corners, one strong colour, soft long shadows and plenty of air.
Motion: Every part answers a touch. Things grow from where the finger was, settle with one small overshoot, and then wait long enough to be read.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- The list of moments worth showing came from going through Video Shotcraft (Apache 2.0). Every part here is Cutline’s own drawing and code.

The code in this folder was written for this atlas. Nothing was copied from the sources above.
