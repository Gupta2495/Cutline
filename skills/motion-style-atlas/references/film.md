# From one style to a whole film

A style gives you one good shot. These rules turn shots into something people finish watching.

## Before drawing

1. Write the film in one sentence: who wants what, and what changes.
2. Think of three different ways to show it, one line each. Pick the one that would still make sense with the sound off.
3. Choose one main style. A second style is allowed only when the story moves to a different world (past and present, idea and reality). Cut it if the reason takes more than a sentence to explain.

## Beats

| Length | Beats | Shape |
| --- | --- | --- |
| 6 to 10 s | 1 to 3 | hook, turn |
| 15 to 25 s | 4 to 7 | hook, show, show faster, stop, name |
| 45 to 60 s | 8 to 14 | hook, question, three answers, surprise, ending |

- The first second must already move and already be about the subject. No logo first.
- One idea per beat. If a caption needs a comma, it is probably two beats.
- Put the still, quiet moment just before the most important line.

## Rhythm

- Make shot lengths clearly unequal. A run of equal shots reads as a slideshow. Try 0.8, 2.4, 1.1, 0.6, 3.0.
- Let something rest completely at least once. Movement only reads against stillness.
- Cut on the word or the action, not on an even grid. Voice first, picture second, music third.
- Speed up by shortening shots, not by making things fly faster.

## Joining shots

Every boundary should carry one thing across: a shape, a colour, a position, a direction of travel, or a sound that starts early. `one-dot`, `icon-morph` and `domino-run` are built only from this idea. When nothing carries, use a plain hard cut. Wipes and glitches do not repair a missing link.

## A launch film from a real project

1. Read the project first: its README, its real screens, its own words. Use those, never a made-up interface.
2. Find the one line that would make a stranger try it. That line is the ending.
3. Script it in 15 to 25 seconds: the need, the product doing it once at reading speed, three more results quickly, a stop, the name and where to get it.
4. `launch-film`, `ui-reel`, `app-walkthrough` and `node-graph` are good starting points.

## Sound

- Pick one room for everything: the same reverb, the same distance. Mixed rooms are what makes home-made sound tracks feel cheap.
- One small sound per visible contact, slightly quieter than you think. Silence is also a sound.
- Speech sits around -16 LUFS for phones, music 12 to 18 dB under it.
- Voices and sound sources are listed in the `cutline-voices` skill beside this one.

## Check the finished file

```sh
node tools/check.mjs film.mp4
```

It reports shot lengths, how unequal they are, how much of the film is still, black frames, and loudness. It measures; it does not judge. Look at a frame per beat yourself before you call it done.
