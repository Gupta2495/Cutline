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

## Options

- `--words "one|two"` splits on `|`. In `freeze-notes` each part is `label, x, y`, with x from -50 to 50 and y from -28 to 28.
- `--at` and `--len` in seconds pick the part of the clip. `--accent "#ff5a36"` sets the colour. `--still 2.4` makes one picture, so you can check before a long render.
- `--key "#00b140"` replaces the matte when the speaker stands in front of a green screen.
- `--w` and `--h` change the size. Vertical works: labels move below the chin.
- `freeze-sticker` and `freeze-notes` add time, so they come out without sound. Cut them in your editor and let the voice run on.

## Using them well

- One effect for one sentence, on the word that matters. Three in a minute is plenty.
- The word on screen should be the word being said, within two or three frames.
- Behind the head is stronger than on top of it. Keep the eyes and mouth clear.
- Go back to the plain picture between effects. The plain picture is what makes the next one land.
- Mattes flicker at hair and fast hands. Look at the edges at full size before you publish. `--smooth 0.7` in `matte.py` helps, and a plain wall helps more.

## How speakers are framed

Four layouts that keep turning up: the head breaking the top edge of a rounded card; the card's edge dissolving into small squares; an outline that draws itself round the card as a progress bar; the speaker cut out small on a flat colour taken from the example being shown.

## Tested on

Every effect was rendered wide and vertical on the drawn presenter that comes with the skill. `matte.py`, `type-wall`, `blackout` and `freeze-sticker` were also run on a photograph of a real person turned into a short clip, and the edges held. None of them has been run on long footage of someone talking. The head position is read from the matte, not from a face tracker, so a raised arm above the head will fool it.

The person-cutting model is U2-Net human segmentation (Apache 2.0) through rembg (MIT). It is downloaded on first use and is not part of this repository.

Ideas for these came from reels by @tenfoldmarc and others. No footage, artwork or code of theirs is used.
