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
