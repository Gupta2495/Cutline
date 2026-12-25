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

## Joins and openings worth trying

Each of these carries something across the cut. Use one per film, not all of them.

- **Tile flip.** A thin 8 by 6 grid lies over the picture and the tiles turn over to the next shot in a stair or a spiral.
- **Growing slot title.** Black, a thin title, and behind it a narrow window that is taller after every hard cut, until the picture fills the frame.
- **Glowing slant.** A bright slanted line wipes old to new. Best for before and after. `node tools/talk.mjs before-after` does it to footage.
- **Frame breakout.** Someone steps out of a framed picture on a wall, and their shadow falls on the wall.
- **Step into the object.** A lantern, a slide or a window stands on a dark stage. The camera goes in, and what it shows fills the screen. `katha-cart` does this with a window.
- **One object, many pictures.** The same object opens a face, then an eye, then becomes a phone. One new picture per sentence.
- **Hero carried through.** One object stays still in the centre while everything about it changes: clay, wireframe, painted, finished.
- **Path as wipe.** A line of light is the route on the map and also the cut to the next place, as in `gold-path`.

## One scene, many styles

The same subject at the same moment in a dozen looks, names ticked off at the side, ending on a wall where all of them move together.

```sh
node tools/many.mjs --subject elephant --out many.mp4
node tools/many.mjs --subject peacock --styles gond,mosaic,felt,engraving,blueprint,knit --w 720 --h 1280 --out tall.mp4
```

It works with every style that takes `--subject`. Put looks that differ in material next to each other: ink, glass, thread, stone. `--text.blueprint.title "Elephant, side elevation"` changes the words inside one style.

## Captions

- One or two words at a time. Words still to come are grey, the one being said is white.
- One word in a line may have a colour or a tilted pill. Not two.
- Handwriting is for asides, never for the main line.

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
