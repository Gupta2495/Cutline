# Cutline

Video skills for coding agents. The agent writes the film as code, so every frame can be changed, repeated and explained.

**[See every style moving →](https://cutline-motion-styles.pages.dev)**

## Motion Style Atlas

250 distinct visual styles. Each one has its own drawing code, a reference sheet, a sample clip and a prompt you can copy.

| | | |
| --- | --- | --- |
| [![Stained glass](skills/motion-style-atlas/styles/stained-glass/poster.jpg)](https://cutline-motion-styles.pages.dev/styles/stained-glass/)<br>Stained glass | [![Gond](skills/motion-style-atlas/styles/gond/poster.jpg)](https://cutline-motion-styles.pages.dev/styles/gond/)<br>Gond | [![Silk embroidery](skills/motion-style-atlas/styles/embroidery/poster.jpg)](https://cutline-motion-styles.pages.dev/styles/embroidery/)<br>Silk embroidery |
| [![Shadow puppet theatre](skills/motion-style-atlas/styles/shadow-puppet/poster.jpg)](https://cutline-motion-styles.pages.dev/styles/shadow-puppet/)<br>Shadow puppet theatre | [![Synthwave](skills/motion-style-atlas/styles/synthwave/poster.jpg)](https://cutline-motion-styles.pages.dev/styles/synthwave/)<br>Synthwave | [![Isometric infographic](skills/motion-style-atlas/styles/isometric/poster.jpg)](https://cutline-motion-styles.pages.dev/styles/isometric/)<br>Isometric infographic |
| [![Linocut woodblock](skills/motion-style-atlas/styles/linocut/poster.jpg)](https://cutline-motion-styles.pages.dev/styles/linocut/)<br>Linocut woodblock | [![Y2K liquid chrome](skills/motion-style-atlas/styles/y2k-chrome/poster.jpg)](https://cutline-motion-styles.pages.dev/styles/y2k-chrome/)<br>Y2K liquid chrome | [![Animated map](skills/motion-style-atlas/styles/animated-map/poster.jpg)](https://cutline-motion-styles.pages.dev/styles/animated-map/)<br>Animated map |

[All styles by family](skills/motion-style-atlas/references/styles.md) · [How the engine works](skills/motion-style-atlas/references/engine.md) · [Credits](skills/motion-style-atlas/CREDITS.md)

### Try it

```sh
git clone https://github.com/Gupta2495/Cutline.git
cd Cutline/skills/motion-style-atlas
npm install
python3 -m pip install moderngl
node engine/render.mjs stained-glass --out film.mp4
node engine/render.mjs isometric --w 1080 --h 1920 --out reel.mp4
```

You need Node 20 or later, ffmpeg and Python 3. On a Linux server without a graphics card, also run `apt install libegl1 libgl1-mesa-dri libgbm1`. Rendering uses no browser and no account.

### Use it as a skill

Copy `skills/motion-style-atlas` into your agent's skills folder. For Claude Code that is `~/.claude/skills/motion-style-atlas`. Then ask for a video:

> Use the Motion Style Atlas skill, style "gond". Make a 20-second 9:16 video about how our village lake came back.

## Effects for someone talking

`tools/talk.mjs` puts fifteen effects on footage of a person speaking: type behind the head, a freeze-frame sticker, a blackout with one lit word, note tags, a paper cut-out and more. `tools/matte.py` cuts the person out on your own computer. The list, options and what was tested are in [talking-head.md](skills/motion-style-atlas/references/talking-head.md).

`tools/many.mjs` films one subject in many styles, ending on a wall where all of them move together.

## Editing tools

They work on any style and on your own clips, photos and screenshots. The guide is [edit.md](skills/motion-style-atlas/references/edit.md).

| Tool | What it does |
| --- | --- |
| `link.mjs` | many scenes in one film, cut to the beat of a song, with 27 kinds of scene change, split screens, music, voice and sounds |
| `camera.mjs` | 15 camera moves, freeze and slow motion |
| `titles.mjs` | 33 animated titles, Hindi and English |
| `fx.mjs` | 42 effects |
| `page.mjs` | a product film from one screenshot |
| `logo.mjs` | 8 endings on your own logo |
| `beat.mjs`, `tune.mjs`, `sfx.mjs` | finds the beat, writes a free backing track, makes 27 sound effects |
| `check.mjs` | measures a finished film: shots, joins, stillness, beat, flashing, loudness |

 `tools/making.mjs` makes a vertical "how I made this" for any style.

## Voices and sound

[`skills/cutline-voices`](skills/cutline-voices) picks and runs a narration voice, writes the time of every word, and lists sound sources that are free to use.

| Voice | Where it runs | Hindi | Key | Tried here |
| --- | --- | --- | --- | --- |
| Supertonic 3 | your computer | yes | none | yes, clearest in our Hindi test |
| Laghu | your computer | yes | none | yes, tiny and fast, slurs some words |
| Piper | your computer | yes | none | yes, some voices are not for paid work |
| Maya 2 Native | your computer, NVIDIA card of 12 GB | yes | none | no, no graphics card here |
| edge-tts | Microsoft, unofficial | yes | none | no, blocked by the test network |
| Azure, Sarvam, ElevenLabs, Google | online | yes | your own | no key to test with |
| Gradium | online | not confirmed | your own | no |

Licences, prices, speed and the full test: [voices.md](skills/cutline-voices/references/voices.md).

## 3D objects with Sculta

[`skills/sculta-3d`](skills/sculta-3d) explains [Sculta](https://github.com/wrong-nebula/sculta), called Forma until December 2026, a script-based 3D modeller written in Rust, with five tested examples and the path from model to moving picture in three.js. Sculta is GPL-3.0 and is installed separately; none of its code is here.

## MCP server

An open, read-only server gives any MCP app the styles, prompts, skills and code in this repository. No sign-in and no key.

```
https://cutline-skills-mcp.gupta-nikhilesh24.workers.dev/mcp
```

Claude Code: `claude mcp add --transport http cutline https://cutline-skills-mcp.gupta-nikhilesh24.workers.dev/mcp`. Other apps and the source are in [`mcp/`](mcp).


## Status

Complete: 250 styles with code, clip and sheet, the gallery, the voices and Sculta skills, and the read-only MCP server.

Not every idea in the studied collections became a style. The [coverage map](skills/motion-style-atlas/references/coverage.md) shows what is covered, what is close, and what is not. Online voices are written from their documents and have not been run.

## Licence

Code is [MIT](LICENSE). Bundled fonts keep their own open licences, listed in `skills/motion-style-atlas/engine/fonts/LICENSES.txt`. The ideas behind the styles came from several open projects, credited in [CREDITS.md](skills/motion-style-atlas/CREDITS.md).
