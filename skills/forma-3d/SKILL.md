---
name: forma-3d
description: Model real 3D objects from a short script with Forma, a small Rust and WebAssembly modeller that needs no Blender, no GPU and no window, then bring them to life in video with three.js. Use for machine parts, products, props, gears, vessels, brackets, take-apart views, printable parts, and for GLB, STEP, STL, 3MF or OBJ files. Not for characters, sculpting, rigging, animation inside the modeller, or photoreal stills.
license: MIT (this guide). Forma itself is GPL-3.0-or-later and is installed separately.
---

# Forma: 3D objects from a script

Forma turns a few lines of text into closed solid meshes in well under a second. It is the modelling step. Movement, light and camera come afterwards, in three.js.

Home: https://github.com/wrong-nebula/forma. Tested here with version 0.4.6 from npm, on Linux with Node 22.

## Install

```sh
mkdir forma && cd forma && npm init -y
npm install --ignore-scripts --save-exact forma-3d@0.4.6
npx forma-3d --help
```

There is nothing to compile. The package has no dependencies and no install script. Forma is GPL: using it to make models puts no licence on your models, but do not copy its code or its wasm file into a project with another licence.

As tools for an assistant (MCP, runs on your own machine):

```json
{ "mcpServers": { "forma": { "command": "npx", "args": ["-y", "-p", "forma-3d@0.4.6", "forma-3d-mcp"] } } }
```

It offers four tools: `eval` runs a script, `inspect` reads the scene or a part, `tx` does checkpoint, undo and reset, `export` writes files.

## Make, look, fix

```sh
npx forma-3d eval --strict --scene --out diya.glb --render diya.png examples/diya.pipe
```

1. Write the whole object in one script. Name every part you will want to move later.
2. Keep `--strict` on (it is the default). A leaking or broken mesh is then an error, not a surprise.
3. Read the report. Each part must say `WT=ok NM=0` (closed, no bad edges). Check `size` against what you meant.
4. Open the PNG. It shows front, right, top and an angled view. Parts that should touch but do not are easiest to see here.
5. Export with `--scene`. Without it only the last part is written, with just a note in the output.

## The language in one screen

`name = shape | step | step`. Z is up, numbers are metres unless you write `units("mm")`, shapes sit on the origin unless you give `at=(x,y,z)` or `z0=height`. A name starting with `_` is a helper and stays out of the scene.

| Need | Write |
| --- | --- |
| Blocks and rounds | `box(x,y,z)` `cyl(r,h,segs=48)` `cone(r0,r1,h)` `sphere(r)` `torus(R,r)` `pipe(ro,ri,h)` |
| Turned shapes: pots, lids, bottles | `revolve([(r,z), ...], segs=64)` |
| Flat outlines with thickness | `extrude2d([(x,y), ...], z0, z1)` |
| Shapes that change along their height | `loft([(z, outline), ...], segs=72)` |
| Wires, spouts, handles | `tube([(x,y,z), ...], r=0.1)` `arc_tube(center=, rx=, rz=, start=, end=, r=)` |
| Machine parts | `gear(teeth, module=2, h=10, bore=5)` `thread(r0,r1,pitch,turns)` |
| Join, cut, keep the overlap | `add(b)` `cut(b, at=[...])` `intersect(b)` |
| Soften and hollow | `bevel(top_rim, 0.08, segs=3)` `shell(0.1, open_top=true)` |
| Repeat | `radial(6)` `pattern_linear(5, step=(1,0,0))` `mirror(x)` |
| Place | `move(x,y,z)` `rot(rx,ry,rz)` `scale(...)` `on(other)` |
| Twist and bend | `deform("twist", axis=z, angle=80, subdivs=2)` |
| Colour and surface | `mat("brass", color=(0.86,0.66,0.28), metallic=1, roughness=0.25)` |
| Lists and small functions | `[(r*cos(a), r*sin(a), 0) for i in range(8)]` `def ring(n, r) = ...` |

`npx forma-3d spec` prints the full reference; `spec --topic deform` (or `curves`, `uv`, `remesh`, `scene`) goes deeper.

## Things that go wrong

- **Handles and spouts that float.** Push them a little inside the body before `add`.
- **Holes that do not cut.** Make the cutter longer than the material is thick.
- **Facets on smooth metal.** Raise `segs` to 64 or 96 on anything round that the camera gets close to.
- **Wrong direction in three.js.** A GLB is turned so that Forma's Z becomes three.js Y. Forma `(x, y, z)` arrives as `(x, z, -y)`.
- **Tiny model.** With `units("mm")` a GLB is written in metres. Scale it up in the scene.
- **`inspect` on the command line.** The npm version 0.4.6 does not have it, although the readme shows it. Use `eval`, `lint`, or the MCP tool.

## Into motion

Load the GLB in three.js, find parts by name, and set their position and rotation from the time. Three worked examples are in the Motion Style Atlas beside this skill:

| Style | What it shows | Model |
| --- | --- | --- |
| `exploded-machine` | parts lift apart along one axis and close again, with labels | `examples/stove.pipe` |
| `gear-train` | planetary gears turning at their true ratio | `examples/gears.pipe` |
| `print-layers` | a vase growing layer by layer behind a clipping plane | `examples/vase.pipe` |

For gears that must mesh: centre distance is `module * (z1 + z2) / 2`, a planet needs `ring teeth = sun + 2 * planet`, and the angles follow from keeping a tooth opposite a gap. `gear-train/style.mjs` has the formula.

## Limits, said plainly

No animation, bones, sculpting, soft bodies or textures painted by hand. The built-in picture is a flat-shaded check, not a finished render. Fine organic shapes are better modelled elsewhere and loaded as GLB. Tested here: GLB loaded and animated in three.js, and the MCP `eval` tool. STEP, STL, 3MF, OBJ, SVG and PNG files were written without errors but not opened in other programs. Blender export was not tried.
