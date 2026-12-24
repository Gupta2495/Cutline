# Quiz card

`quiz-card` · Editorial

![Quiz card](poster.jpg)

**Look.** One question, four fat answer tiles in different colours, a visible timer, bold rounded type and a big correct mark.

**Motion.** Tiles deal in, the timer drains, tension wobble in the last second, then wrong answers fall away and the right one swells.

**Good for.** Learning, engagement posts, events, kids.

**Palette.** `#5f32d4` `#fcfbfd` `#f5a719` `#2c1271` `#aea4c9` `#ffcb6b` `#2fcf7a`

## Render it

```sh
node engine/render.mjs quiz-card --out quiz-card.mp4                       # 1280x720
node engine/render.mjs quiz-card --w 1080 --h 1920 --out quiz-card_reel.mp4  # vertical
node engine/render.mjs quiz-card --still 1,2,3 --out frames/quiz-card        # check frames first
```

Change it without touching code: `--text.q "Which animal sleeps standing up?"`, `--text.o "Otter|Horse|Panda|Frog"`, `--text.a "2"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "quiz-card".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: One question, four fat answer tiles in different colours, a visible timer, bold rounded type and a big correct mark.
Motion: Tiles deal in, the timer drains, tension wobble in the last second, then wrong answers fall away and the right one swells.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #189 Contact print under suction
- Cutline style library: #73 Vocab flashcards, #74 Phonics ABC

The code in this folder was written for this atlas. Nothing was copied from the sources above.
