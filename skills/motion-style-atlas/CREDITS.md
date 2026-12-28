# Credits

All render code, shaders, drawings and sample clips in this folder were written for this atlas. No code, text, images or footage were copied from the projects below. They were studied to decide which looks exist and what makes each one work. Each `STYLE.md` names the entries that informed it.

| Project | Author | Licence | What was used |
| --- | --- | --- | --- |
| [cpp-3d-styles](https://github.com/petergpt/cpp-3d-styles) | Peter Gostev | MIT | Style names and ideas |
| [Cinetic](https://github.com/Leonxlnx/cinetic) | Leonxlnx | MIT | Style names and ideas |
| [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) | lemomo-ai | Code MIT, guides CC BY-NC 4.0, films CC BY 4.0 | Style names and the idea of a gallery with a prompt per style. No guide text or film was reused |
| [onetake](https://github.com/feitangyuan/onetake) | feitangyuan | PolyForm Noncommercial 1.0.0 | Read for ideas only (uneven shot lengths, one element carried across scenes, measuring what survives a cut). No code or text was reused |
| [Papercraft](https://github.com/xikhar/papercraft) | xikhar | MIT | The idea of hinged paper scenes under a close-up lens, in `paper-world`. No code or artwork used |
| A Home Among the Bamboo | yuuki | Not stated | The idea of one building under several lights, in `four-lights`. Looked at only |
| [Video Shotcraft](https://github.com/vincentwei1021/video-shotcraft) | Vincent Wei | Apache 2.0 | The list of shots worth having, behind `app-moments`, `counting-dials`, `year-road` and the tools for camera, titles, joins, effects, page films and logo endings. Own code, sounds and pictures |
| [Manim](https://github.com/ManimCommunity/manim), [3b1b/manim](https://github.com/3b1b/manim) | The Manim Community; Grant Sanderson | MIT | The idea of moving maths, in `maths-lesson` and `engine/maths.js`. Own code and look |
| MengTo's skills | Meng To | MIT | The idea of showing a picture's working steps, in `tools/making.mjs`. Own code |
| [brag](https://github.com/latent-spaces/brag) | latent-spaces | MIT | The idea of building a short launch film from the project itself |
| [HTML Anime](https://github.com/blixvip/html-anime) | blixvip | MIT | Ideas for the cel anime style |
| [Teardown](https://github.com/elvarofficial/teardown), [Anatomy](https://github.com/wheresryan22/anatomy), [Hairline](https://github.com/lucasmarkes/hairline) | Their authors | MIT | Ideas for exploded and cutaway views |
| Instagram reels by @tenfoldmarc, @ankuruncovers, @storyfelted, @twentyai.xyz, @prompting.atlas and @uimukaram | Their authors | All rights theirs | Ideas for the talking-head effects, the gold path, joins between shots and the realism method. No footage, artwork, characters or code used |
| [Natural Earth](https://www.naturalearthdata.com) | Natural Earth | Public domain | The outline of India in `gold-path`, India point of view edition |
| Cutline style library | Nikhilesh Gupta | Own work | Style names and ideas |

`sources/index.json` lists the names of the source styles so each one can be traced.

## Fonts

The font files in `engine/fonts/` are open fonts packaged by Fontsource, under the SIL Open Font License 1.1 or the Apache License 2.0. The notices are in `engine/fonts/LICENSES.txt`.

## Libraries

[@napi-rs/canvas](https://github.com/Brooooooklyn/canvas) (MIT), [moderngl](https://github.com/moderngl/moderngl) (MIT) and [FFmpeg](https://ffmpeg.org) are installed separately and are not included here. `tools/matte.py` uses [rembg](https://github.com/danielgatis/rembg) (MIT) and downloads a U2-Net model (Apache-2.0) on first use. So are [three.js](https://github.com/mrdoob/three.js) r162 (MIT), [headless-gl](https://github.com/stackgl/headless-gl) (BSD-2-Clause), [anime.js](https://github.com/juliangarnier/anime) 4 by Julian Garnier (MIT) and [particles.js](https://github.com/VincentGarreau/particles.js) by Vincent Garreau (MIT).

The models in `exploded-machine`, `gear-train` and `print-layers` were written for this atlas and built with [Sculta](https://github.com/wrong-nebula/sculta), called Forma until December 2026 (GPL-3.0-or-later). Sculta itself is not included.
