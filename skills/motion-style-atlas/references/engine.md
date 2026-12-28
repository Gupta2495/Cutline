# Engine notes

A style is a module that exports one object.

```js
export default {
  id: 'my-style', name: 'My style', family: 'Print',
  look: '…', motion: '…', use: '…',
  dur: 4,               // seconds of the sample
  step: 12,             // optional: hold frames to 12 a second (stop-motion, print)
  aa: false,            // optional: skip supersampling in the shader
  text: { title: 'x' }, // change with --text.title "…"
  pal: { main: '#…' },  // change with --pal.main "#…"
  subject: 'elephant',  // change with --subject
  draw(c, t, E) { … },  // a Canvas 2D context, seconds, helpers
  glsl: `vec3 shade(vec2 uv, vec2 p){ return tx(p).rgb; }`  // optional
}
```

`layers: [fnA, fnB]` replaces `draw` when the shader needs several pictures; they arrive as `U0`, `U1`…

## Space

The short side of the frame is always 100 units. The origin is the centre, y points down. `E.hw` and `E.hh` are the half width and half height, so the visible area is `-E.hw…E.hw` by `-E.hh…E.hh`. `E.tall` is true for vertical frames. `E.u` is pixels per unit.

`E.P` reads the SVG commands M L H V C S Q T Z, capital (absolute) or small (relative). It has no arc command: use `E.ell` for circles and arcs.

## Drawing helpers on `E`

| Group | Helpers |
| --- | --- |
| Shapes (return point lists) | `P(svgPath)`, `ell`, `rect`, `rrect`, `poly`, `xf(p,x,y,s,rot)` |
| Paint | `fill`, `stroke`, `brush` (tapered, rough), `hatch`, `text`, `wrap`, `measure`, `linear`, `radial`, `bg` |
| Paths | `partial(p,k)` draws on, `at(p,k)` gives x, y, angle, `resample`, `plen`, `wob` (hand wobble), `bbox` |
| Time | `seg(t,a,b)` 0 to 1, `ease.io/in/out/expo`, `spring(t,freq,damp)`, `lerp`, `clamp` |
| Chance (repeatable) | `hash`, `rng(seed)`, `noise`, `fbm` |
| Colour | `mixc`, `rgba` |
| Pictures | `subjects[name](t)`, `scene(t)`, `place`, `paint`, `cam`, `temp`, `once(key, fn)` |

`once` caches heavy work for the whole render. `temp(fn)` draws to an off-screen canvas.

## Shader helpers

Coordinates `p` match the canvas units. `T` is time, `RES` the pixel size. `tx(p)` samples the drawing, `toUV(p)` converts. Noise: `h11 h21 h22 h31 vn fbm vn3 fbm3`. Finish: `lum aces vig grain`. With `sdf: true`, `edge(p)` gives the distance to the nearest drawn edge, useful for bevels, stitches and outlines. With `march: true`, write `vec2 mapM(vec3 p)` returning distance and material and use `march`, `nrm`, `ao`, `shadow`, `camera` and the `sd…` shapes (`uni` joins two materials, `smin` melts them together).

## Adding a style

1. Write `styles/<id>/style.mjs`.
2. `node engine/render.mjs <id> --still 0.5,2,3.5 --out frames/<id>` and look. Repeat with `--w 1080 --h 1920`.
3. `node tools/build.mjs <id>` writes the clip, poster, sheet and `STYLE.md`.
4. `node tools/site.mjs` rebuilds the gallery in `dist/`.

## three.js styles

Export `engine: 'three.js'` and `stage({ THREE, E, tex, glb, studio, renderer })` instead of `draw`. Return `{ scene, camera, update(t) }`. The runner renders at twice the size and scales down, so edges are smooth.

- `studio(top, side, low, strength)` adds soft studio light to every standard and physical material. Headless WebGL has no float textures, so `scene.environment` stays empty; call `studio` instead.
- `tex(w, h, (c, a, b) => {...})` draws a texture with the normal 2D helpers in a 100-wide space.
- `glb('model.glb')` loads a model from the style's own folder.
- Everything must be a function of `t`. Do not add up time between frames.
- `layers: [...]` is still allowed and is drawn on top, for labels and captions.
- three.js stays at r162, the last release that runs on WebGL 1.

## anime.js styles

Build one `createTimeline({ autoplay: false })` inside `E.once`, animate plain objects, and call `tl.seek(t * 1000)` in `draw`. Its springs and staggers then follow the renderer's clock. See `stagger-grid`.

## particles.js styles

`openParticles(E, params, seed)` from `engine/particles.mjs` runs the library with a seeded random and 60 steps per second. `seek(t, mouse)` returns its canvas; `mouse(t)` moves a virtual pointer. See `particle-net`.

## Setting maths

`engine/maths.js` sets a line of algebra without LaTeX: `eq(E, c, 'a^2 + \\frac{1}{2} b', size)`, then `drawEq` to draw or write it and `morphEq` to move matching symbols into the next line. `\\c1{…}` to `\\c4{…}` colour a part. `styles/maths-lesson/style.mjs` shows all of it in use.
