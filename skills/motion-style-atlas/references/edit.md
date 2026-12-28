# Cutting, camera, titles, effects and sound

These tools work on every style, and also on your own clips, photos and screenshots. They share one film maker, `tools/link.mjs`, so anything one of them does can also go into a plan with many scenes. Run a tool with nothing after it to see its full list.

| Tool | What it adds | How many |
| --- | --- | --- |
| `tools/camera.mjs` | camera moves, freeze, slow motion, rewind, stepped motion | 15 moves |
| `tools/titles.mjs` | animated words, Hindi and English | 33 kinds |
| `tools/fx.mjs` | things that point, uncover, fill the air, hit once or change the look | 42 effects |
| `tools/joins.mjs` | ways one scene hands over to the next (used through `link.mjs`) | 27 joins |
| `tools/beat.mjs` | finds the beat in a music file | |
| `tools/tune.mjs` | writes a simple original backing track, free to use | 3 moods |
| `tools/sfx.mjs` | sound effects made from nothing, placed by what happens on screen | 27 sounds |
| `tools/page.mjs` | a product film from one screenshot | 5 steps |
| `tools/logo.mjs` | an ending on your own logo | 8 kinds |

## One scene

```sh
node tools/camera.mjs madhubani --moves "level@0.5; punch@2:-20,-8,2.1" --out a.mp4
node tools/titles.mjs clip.mp4 --title "जंगल की कहानी" --kind marker --key कहानी --out b.mp4
node tools/fx.mjs photo.jpg --len 4 --fx "petals; ring@1:10,-4,12" --sfx yes --out c.mp4
```

Places are in the frame's own units: `0,0` is the middle, up is minus, and the short side is 100. A move or effect is written `kind@start+length:x,y,amount`; only the kind is needed. With music (`--music song.mp3`) a start can be a beat: `punch@b5`.

## Many scenes

A plan is a list. Each scene names what it shows, how long it lasts and how it leaves.

```json
{ "sfx": true, "scenes": [
  { "style": "madhubani", "beats": 7, "camera": "punch@b5:-20,-8,2.1",
    "titles": [{ "kind": "stamp", "text": "Cut to the beat", "at": "b1", "len": 2 }], "join": "whip" },
  { "clip": "shop.mp4", "beats": 4, "fx": "leak", "join": "lotus" },
  { "compare": ["before.jpg", "after.jpg"], "labels": ["पहले", "अब"], "len": 3, "join": "cut" },
  { "split": ["gond", "warli", "pichwai"], "beats": 4, "join": "zoom" },
  { "logo": "logo.png", "kind": "draw", "text": "Your line", "len": 4 } ] }
```

```sh
node tools/link.mjs plan.json --beat song.mp3 --w 1080 --h 1920 --out film.mp4
```

A scene shows one of `style`, `clip`, `image`, `page`, `logo`, `split` (several at once) or `compare` (two, with a line sliding between them). `examples/beat.json` and `examples/shop.json` are complete plans.

## Cutting to music

`--beat song.mp3` moves every join on to a beat. Give a scene its length in beats (`"beats": 8`) or in seconds, in which case the nearest beat is used. The *felt* moment lands on the beat, not the start: a whip pan peaks halfway through, so it starts early.

- Look first: `node tools/beat.mjs song.mp3` prints the tempo, the beats, the strong hits and how sure it is. Under 60 % sure, tap along yourself and pass `--bpm`.
- It can read a slow song at double speed or a fast one at half. Both still cut in time. The first beat of the bar is a guess.
- Not every beat needs a cut. Hold long scenes for 8 or 16 beats and let `pulse` or a title mark the beats inside.
- Put the biggest change where the music lifts.
- `node tools/check.mjs film.mp4 --beat song.mp3` lists how far each change is from its beat. Within about 40 ms it feels in time.
- Use music you may use. `tools/tune.mjs --bpm 104 --bars 16 --mood bright` writes a plain original track to cut against or keep.

## Picking a join

Choose by meaning, not by looks. `node tools/link.mjs` prints what each one says. Most films want plain cuts, one join that belongs to the story, and nothing else. The four that carry something across (`step`, `dot`, `hero`, `ribbon`) are explained in [film.md](film.md).

## Titles

- Words are split by whole letters with their matras, so Hindi never breaks in the middle of a letter.
- Without `color`, a title turns dark on a light picture by itself. On a busy picture it puts a dark plate behind the words; set your own with `plate`, or `"color"` to stop both.
- One kind of title per film. Two at most: one for the hook, one for the rest.
- `sing` follows a voice when you give it word times: `"words": [[0.2,0.5],[0.5,0.9]]`. The voices skill writes them.

## A film from a screenshot

```sh
node tools/page.mjs shot.png --out film.mp4                 # finds the interesting blocks itself
node tools/page.mjs shot.png --plan yes                     # prints the steps it chose, to edit
node tools/page.mjs shot.png --do "lift@1.7+1.6:76,196,960,190; scroll@4+1:1230; click@8.2:980,3160,330,76" --out film.mp4
```

Take the picture of the whole page at double size. Numbers are pixels of that picture. The steps are `scroll`, `lift` (a card rises and the rest goes dark), `zoom`, `click` and `note`. Before you film a real page, take out names, addresses, money and anything private.

## Ending on a logo

`node tools/logo.mjs logo.png --kind draw --text "Your line" --out end.mp4`. Use a see-through PNG, or one on a single flat colour. Use only a logo you have the right to use, and leave it still for at least a second and a half.

## Sound

`--sfx yes` places sounds from what happens on screen: a thud when a word lands, a swish on a scroll, a click on a click. They are worked out by code, so there is no licence to check. `--music` adds music, `--voice` a narration, and the music goes down by itself while someone speaks. Levels: `--music-level`, `--sfx-level`. The sounds were measured, not listened to by a person, so play the film before you publish it.

## Safe flashing

`tools/check.mjs` counts flashes. More than three in a second over a quarter of the picture can hurt people with light-sensitive epilepsy, and platforms may refuse the film. Nothing here goes over that by itself; stacking `flash`, `impact` and fast cuts can.
