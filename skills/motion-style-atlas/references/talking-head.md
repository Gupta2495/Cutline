# Effects for a person talking to camera

Fifteen effects for footage you already have. They sit on, behind or around a speaker, and they are separate from the styles: a style draws a whole picture, these work on yours.

```sh
node tools/talk.mjs list                                   # what there is
node tools/talk.mjs type-wall --out try.mp4                # try it on the drawn presenter, no footage needed
python tools/matte.py talk.mp4 matte.mp4                   # cut the speaker out, on your own computer
node tools/talk.mjs type-wall --in talk.mp4 --matte matte.mp4 --words "SAY IT ONCE|MEAN IT" --at 12.4 --len 3 --out part.mp4
```

| Effect | What happens | Needs |
| --- | --- | --- |
| `type-wall` | Rows of huge capitals slide in opposite directions behind the speaker | matte |
| `stack` | A page or chart fills the top, the speaker sits in a rounded card | clip |
| `depth-scatter` | Words float at different depths, some behind the head, some in front and soft | matte |
| `glass-bar` | A frosted prompt bar floats in front of the speaker and types | clip |
| `wall-text` | Letters look painted on the wall, in perspective, with its shadows kept | matte |
| `freeze-sticker` | The frame freezes, a white outline on a sunburst, then the cut-out flies off | matte |
| `sticky-label` | A tag stays beside the head and follows a moment late | matte |
| `blackout` | The room goes dark, the speaker stays lit, one yellow word lights above | matte |
| `freeze-notes` | The frame stops and turns grey while note tags point at things | clip |
| `shatter` | The frame breaks into tiles, holds, then heals | clip |
| `chips` | Small pills land one by one under the face as things are named | clip |
| `serif-build` | A dark green card where an italic line builds word by word | clip |
| `spotlight` | A dark blue stage with one cone of light, words behind and in front | matte |
| `paper-cut` | The speaker becomes a torn paper cut-out, moving on twos | matte |
| `before-after` | A glowing slanted line wipes the raw picture into the graded one | clip |

## Several effects over one clip

Write a plan and run the clip once. Outside the parts you name, the clip plays untouched, the sound is kept, and each effect fades back to the plain picture.

```json
[
  { "fx": "type-wall", "at": 0,    "len": 3.5, "words": "DAILY NEWS|DAY ONE" },
  { "fx": "blackout",  "at": 15.9, "len": 2.5, "words": "TWICE" }
]
```

```sh
node tools/talk.mjs plan.json --in talk.mp4 --matte matte.mp4 --out done.mp4
```

Take the times from the spoken words. Whisper (`pip install faster-whisper`) lists the time of every word in a recording, on your own computer. Most effects need a short run-up before their word lands, so start them early:

| Effect | The word appears after |
| --- | --- |
| `blackout` | 0.8 s |
| `spotlight` | 0.5 s, the second word after 1.1 s |
| `chips` | 0.3 s, then one every 0.42 s |
| `glass-bar` | 0.8 s, then 22 letters a second |
| `sticky-label` | 0.2 s |
| `freeze-sticker` | freezes at 1.2 s, the label lands at 1.5 s, gone by 3.2 s |

In a plan, `freeze-sticker` and `freeze-notes` hold the picture while the voice runs on, so nothing slips out of time.

## Captions

Add `--captions words.json` to one effect or to a plan. The words come up two or three at a time: the one being said is bright, the next ones are dim, and any word with `"hi": true` is yellow.

```json
[{ "w": "Day", "s": 0.0, "e": 0.22 }, { "w": "one", "s": 0.24, "e": 0.42, "hi": true }]
```

- Whisper gives you the words and their times, but read them against the recording first. Names, numbers and a stumble at the start are where it goes wrong. Leave out what you are not sure of rather than guess.
- Captions step aside while `chips`, `glass-bar`, `spotlight` or `serif-build` already show the words. Put `"captions": true` on that part of the plan to keep them.
- Hindi works. The text switches to a Devanagari font by itself.
- They sit above the band where phone apps put their buttons. `--capy 40` moves them, in units from the middle of the picture.

## Options

- `--values "3,5,8"` gives `stack` your own bars. Without it the bars are only an example, so never leave them in a finished film.

- `--words "one|two"` splits on `|`. In `freeze-notes` each part is `label, x, y`, with x from -50 to 50 and y from -28 to 28.
- `--at` and `--len` in seconds pick the part of the clip. `--accent "#ff5a36"` sets the colour. `--still 2.4` makes one picture, so you can check before a long render.
- `--key "#00b140"` replaces the matte when the speaker stands in front of a green screen.
- `--w` and `--h` change the size. Vertical works: labels move below the chin.
- On their own, `freeze-sticker` and `freeze-notes` add time and come out without sound. In a plan they keep the sound.

## Using them well

- One effect for one sentence, on the word that matters. Three in a minute is plenty.
- The word on screen should be the word being said, within two or three frames.
- Behind the head is stronger than on top of it. Keep the eyes and mouth clear.
- Go back to the plain picture between effects. The plain picture is what makes the next one land.
- Look at the edges at full size before you publish, hair and fast hands above all. `--smooth 0.7` in `matte.py` calms flicker.

## How speakers are framed

Four layouts that keep turning up: the head breaking the top edge of a rounded card; the card's edge dissolving into small squares; an outline that draws itself round the card as a progress bar; the speaker cut out small on a flat colour taken from the example being shown.

## Tested on

- Every effect, wide and vertical, on the drawn presenter that comes with the skill.
- All fifteen on a real vertical phone clip of one person, hand-held, with a busy background. Seven of them ran together in one plan with the sound in place. The cut-out held at the hair, and its shape changed by about 0.3% from one picture to the next.

That test changed five things: loose bits of the room are now dropped from the cut-out, words painted on a dark wall turn light, labels move above the head when there is no room beside it, long words stay inside the frame, and the prompt bar keeps one text size while it types.

Expect about half a second a picture for the cut-out without a graphics card, so half a minute of film takes about seven minutes. A thin rim of the old wall's light can stay on the hair; `--tight 0.35` trims more. Not tried: several people, someone walking, very long clips. The head position is read from the cut-out, not from a face tracker, so an arm raised above the head will fool it.

The person-cutting model is U2-Net human segmentation (Apache 2.0) through rembg (MIT). It is downloaded on first use and is not part of this repository.

Ideas for these came from reels by @tenfoldmarc and others. No footage, artwork or code of theirs is used.
