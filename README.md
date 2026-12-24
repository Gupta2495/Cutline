# Cutline

Video skills for coding agents. The agent writes the film as code, so every frame can be changed, repeated and explained.

**[See every style moving →](https://cutline-motion-styles.pages.dev)**

## Motion Style Atlas

86 distinct visual styles. Each one has its own drawing code, a reference sheet, a sample clip and a prompt you can copy.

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


## Status

Done: engine, gallery, and the styles listed above.

Still being added: more styles (film, comics, 3D, science instruments), styles made with three.js, particles and anime.js, a Forma 3D skill, voice options, and a read-only MCP server.


## Licence

Code is [MIT](LICENSE). Bundled fonts keep their own open licences, listed in `skills/motion-style-atlas/engine/fonts/LICENSES.txt`. The ideas behind the styles came from several open projects, credited in [CREDITS.md](skills/motion-style-atlas/CREDITS.md).
