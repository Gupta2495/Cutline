---
name: motion-style-atlas
description: Make a short video in a named visual style by drawing it in code. Holds a library of distinct motion styles (print, paint, Indian folk art, craft, textile, paper, graphic, data, screen, retro, cartoon, light, 3D, science, editorial), each with working render code, a reference sheet, a sample clip and a prompt. Use when someone asks for a video, reel, animation or motion graphic "in the style of" a material, art form, era or medium, wants to compare looks before choosing one, or names a style from the atlas. Also puts 15 talking-head effects on a clip of someone speaking, films one subject in many styles, joins styles, clips, photos and screenshots into one film cut to the beat of a song, adds camera moves, animated titles (Hindi and English), effects and sounds, films a product page from one screenshot, ends on a logo, and makes a "how I made this" short.
license: MIT
---

# Motion Style Atlas

Every style is a small program. You change the program; you do not ask a video model.

```
styles/<id>/style.mjs    the drawing code
styles/<id>/STYLE.md     look, motion rule, palette, knobs, prompt, sources
styles/<id>/sheet.jpg    wide and vertical frames, five moments, palette
styles/<id>/clip.mp4     the sample
references/styles.md     one line per style, by family
references/indian-arts.md  Indian art forms by state, and how to use them with respect
references/coverage.md   which style covers which idea from the source collections
references/engine.md     drawing helpers, shader helpers, how to add a style
references/film.md       beats, rhythm, joining shots, launch films, captions, sound
references/edit.md       camera moves, cutting to music, titles, effects, sound effects, films from a screenshot, logo endings
references/talking-head.md  15 effects for footage of someone talking
references/realism.md    how to make a three.js scene look real, one step at a time
tools/check.mjs          measures a finished film: shots, joins, stillness, beat, flashing, loudness
tools/talk.mjs           puts talking-head effects on a clip; tools/matte.py cuts the person out
tools/many.mjs           one subject in many styles, in one film
tools/link.mjs           many scenes in one film: styles, clips, photos, screenshots, split screens; joins, music, voice, sounds
tools/camera.mjs  titles.mjs  fx.mjs  page.mjs  logo.mjs    one scene with camera moves, titles, effects; a film from a screenshot; a logo ending
tools/beat.mjs  tune.mjs  sfx.mjs                          finds the beat in a song; writes a free backing track; makes sound effects
tools/making.mjs         "how I made this" for any style: sentence, lines, flat or clay, finished, moving
```

## Workflow

1. **Pick the style.** If the person named one, find it in `references/styles.md`. If not, offer three that differ in material and mood, and show their `sheet.jpg`. Match the style to the story: folk art for legends, blueprint for how-it-works, data-story for numbers.
2. **Read `STYLE.md`, look at `sheet.jpg`, then read `style.mjs`.** The motion line is a rule, not a suggestion. A linocut that glides is no longer a linocut.
3. **Write the beats** with `references/film.md` open. One idea per scene, three to five scenes, a hook in the first two seconds. Write the on-screen words now; keep them under seven per scene.
4. **Make a new folder** `styles/<your-film>/style.mjs` starting from a copy. Replace the drawing, keep the palette, line quality, surface treatment and timing. For several scenes, switch on `t` inside `draw`.
5. **Check stills before you render.** One frame per scene, plus the first frame:
   `node engine/render.mjs <your-film> --w 1080 --h 1920 --still 0,2,6,11 --out frames/check`
   Look at every still. Fix clipped words, empty halves, overlaps and unreadable contrast.
6. **Render.** `node engine/render.mjs <your-film> --w 1080 --h 1920 --dur 20 --fps 30 --audio voice.mp3 --out film.mp4`
7. **Watch the result.** Run `node tools/check.mjs film.mp4`, then pull six evenly spaced frames and look at them. Say plainly what you did not check.

## Quick use without writing code

```sh
npm install
python3 -m pip install moderngl            # only for styles with a shader pass
node engine/render.mjs stained-glass --out film.mp4
node engine/render.mjs split-flap --w 1080 --h 1920 --text.rows "PUNE  07:10  ON TIME"
node engine/render.mjs linocut --subject peacock --pal.main "#0b5d4e"
```

Works on any style, clip or photo (details in `references/edit.md`):

```sh
node tools/camera.mjs gond --moves "push@0+3:0,-6,1.4" --out a.mp4
node tools/titles.mjs clip.mp4 --title "मेला आया" --kind stamp --out b.mp4
node tools/link.mjs examples/beat.json --beat song.mp3 --out film.mp4
node tools/page.mjs screenshot.png --sfx yes --out product.mp4
```

Subjects: temple, elephant, peacock, diya, lotus, fish, boat, tree, hut, woman, kite, chai, rocket, auto, bird, cow, horse, rider, deer, tiger, dancer. Scenes: ghat, village, jungle, sky.

## Rules that keep it good

- Draw at the real aspect ratio. Check `E.tall` and recompose for vertical; do not crop a wide frame.
- Time comes from `t` only. No `Math.random`, no `Date`. The same second must always give the same frame.
- One surface treatment per film. Do not stack grain, glow and paper because they are available.
- Hold still. Most styles want at least a third of the time without movement.
- Text needs the right script. Devanagari works in the bundled Hind, Rozha One, Baloo 2, Tiro, Yatra One, Modak and Kalam; pass the Latin family name and the engine picks the glyphs.
- Do not draw known characters, logos or a living artist's signature work. A style here is a material or a tradition, not a person's hand.

## Requirements

Node 20 or later, ffmpeg, and for shader styles Python 3 with `moderngl` and an OpenGL 3.3 driver (Mesa software rendering is enough: `apt install libegl1 libgl1-mesa-dri libgbm1`). No browser, no GPU, no account, no network after install.

Styles marked three.js also need the optional `gl` package (installed by `npm install`) and, on Linux, `apt install xvfb`. Styles marked anime.js and particles.js need nothing extra. The Sculta styles ship with their finished models; install Sculta only to change a model (see the `sculta-3d` skill beside this one). For narration and word timing, see `cutline-voices`.
