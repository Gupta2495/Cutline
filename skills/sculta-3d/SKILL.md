---
name: sculta-3d
description: Model real 3D objects from a short script with Sculta (called Forma until December 2026), a small Rust and WebAssembly modeller that needs no Blender, no GPU and no window, then bring them to life in video with three.js. Use for machine parts, products, props, gears, vessels, brackets, take-apart views, printable parts, and for GLB, STEP, STL, 3MF or OBJ files. Not for characters, sculpting, rigging, animation inside the modeller, or photoreal stills.
license: MIT (this guide). Sculta itself is GPL-3.0-or-later and is installed separately.
---

# Sculta: 3D objects from a script

Sculta turns a few lines of text into closed solid meshes in well under a second. It is the modelling step. Movement, light and camera come afterwards, in three.js.

Home: https://github.com/wrong-nebula/sculta. Tested here with version 0.5.0 from npm, on Linux with Node 22.

## Coming from Forma

Same tool, same maker, new name. The npm package `forma-3d` stopped at 0.4.6 and now points to `sculta-3d`.

| Before | Now |
| --- | --- |
| `npm install forma-3d` | `npm install sculta-3d` |
| `npx forma-3d eval …` | `npx sculta-3d eval …` |
| `forma-3d-mcp` | `sculta-mcp` |
| `model.pipe` | `model.sculta` (a `.pipe` file still runs, the ending is only a name) |

The script language carried over. The four models written here for Forma 0.4.6 ran on Sculta 0.5.0 without a change: same sizes, all still closed. Volumes matched too, except the twisted vase, which is now cut a little finer and measures 0.5% more. GLB files come out larger, by 12% to 71% on these four.

New and worth using: `assert` checks, soft joins (`smooth_add`, `smooth_cut`), flat sketches (`rect2d`, `fillet2d`, `cut2d`), `inst()` for many copies, and `inspect` on the command line.

## Install

```sh
mkdir sculta && cd sculta && npm init -y
npm install --ignore-scripts --save-exact sculta-3d@0.5.0
npx sculta-3d --help
```

There is nothing to compile. The package has no dependencies and no install script. Get it only from npm or the project's own GitHub page: its readme warns that lookalike download sites are not theirs. Sculta is GPL: using it to make models puts no licence on your models, but do not copy its code or its wasm file into a project with another licence.

As tools for an assistant (MCP, runs on your own machine). `--root` keeps every file it reads or writes inside one folder:

```json
{ "mcpServers": { "sculta": { "command": "npx", "args": ["-y", "-p", "sculta-3d@0.5.0", "sculta-mcp", "--root", "/path/to/models"] } } }
```

It offers four tools: `eval` runs a script and can write files in the same call, `inspect` reads the scene or a part, `tx` does checkpoint, undo and reset, `export` writes files. `eval` with `mode: "section"` draws a cutaway picture.

## Make, look, fix

```sh
npx sculta-3d eval --strict --scene --critique --out diya.glb --render diya.png examples/diya.sculta
```

1. Write the whole object in one script. Name every part you will want to move later.
2. Keep `--strict` on (it is the default). A leaking or broken mesh is then an error with exit code 3, and nothing is written.
3. Read the report. Each part must say `WT=ok NM=0` (closed, no bad edges). Check `size` against what you meant.
4. State what must be true with `assert`, so a later edit cannot quietly break it.
5. Open the PNG. It shows front, right, top and an angled view. Parts that should touch but do not are easiest to see here.
6. Export with `--scene`. Without it only the last part is written, with just a note in the output.

`--critique` adds warnings. `PART_INTERSECTION` is right to ignore where parts are meant to sit inside each other, like oil in a lamp or teeth in mesh.

## The language in one screen

`name = shape | step | step`. Z is up, numbers are metres unless you write `units("mm")`, shapes sit on the origin unless you give `at=(x,y,z)` or `z0=height`. A name starting with `_` is a helper and stays out of the scene. `#` starts a comment.

| Need | Write |
| --- | --- |
| Blocks and rounds | `box(x,y,z)` `cyl(r,h,segs=48)` `cone(r0,r1,h)` `sphere(r)` `torus(R,r)` `pipe(ro,ri,h)` |
| Turned shapes: pots, lids, bottles | `revolve([(r,z), ...], segs=64)` |
| Flat sketch, then thickness | `rect2d(40,90) \| fillet2d(8) \| cut2d(circle2d(5)) \| extrude2d(0,6)` |
| Your own outline | `extrude2d([(x,y), ...], z0, z1)` |
| Shapes that change along their height | `loft([(z, outline), ...], segs=72)` |
| Wires, spouts, handles | `tube([(x,y,z), ...], r=0.1)` `arc_tube(center=, rx=, rz=, start=, end=, r=)` |
| A shape swept along a curve | `sweep(circle2d(6), bezier([...], segs=28), cap="round")` |
| Machine parts | `gear(teeth, module=2, h=10, bore=5)` `thread(r0,r1,pitch,turns)` |
| Join, cut, keep the overlap | `add(b)` `cut(b, at=[...])` `intersect(b)` |
| Join with a soft fillet | `smooth_add(b, 5, voxel_size=0.8)` |
| Soften and hollow | `bevel(top_rim, 0.08, segs=3)` `shell(0.1, open_top=true)` |
| Repeat | `radial(6)` `array(5, (1,0,0))` `mirror(x)`; for hundreds, `inst(part, at=[...])` |
| Place | `move(x,y,z)` `rot(rx,ry,rz)` `scale(...)` `on(other)` |
| Twist and bend | `deform("twist", axis=z, angle=80, subdivs=2)` |
| Colour and surface | `mat("brass", color=(0.86,0.66,0.28), metallic=1, roughness=0.25)` |
| Lists and small functions | `[(r*cos(a), r*sin(a), 0) for i in range(8)]` `def ring(n, r) = ...` |
| Checks | `assert size_x(hook) <= 41, "too wide"` `assert clearance(a, b) > 0.1` |

`npx sculta-3d spec` prints the full reference; `spec --topic stdlib` (or `deform`, `curves`, `uv`, `remesh`, `scene`, `limits`) goes deeper. `stdlib` holds ready recipes for counterbored holes, snap hooks, hinges and O-ring grooves.

## Things that go wrong

- **Handles and spouts that float.** Push them a little inside the body before `add`, or use `smooth_add`.
- **Holes that do not cut.** Make the cutter longer than the material is thick.
- **`SCULTA_BOOLEAN_APPROXIMATE`.** The cut only worked by nudging the tool. Strict mode refuses it. Move the tool slightly so faces do not lie exactly on each other.
- **Heavy soft joins.** `smooth_add` rebuilds the surface from small cells. The hook example has 12,000 faces, and its STEP file is 19 MB. Sharp corners elsewhere on the part come out slightly ragged, so soften them first or join a smaller piece. Raise `voxel_size`, or use a plain `add` when you need STEP.
- **Facets on smooth metal.** Raise `segs` to 64 or 96 on anything round that the camera gets close to.
- **Wrong direction in three.js.** A GLB is turned so that Sculta's Z becomes three.js Y. Sculta `(x, y, z)` arrives as `(x, z, -y)`.
- **Tiny model.** With `units("mm")` a GLB is written in metres. Scale it up in the scene.
- **`inspect` says `WT=BAD` on a good scene.** It reads all parts of a file as one mesh, so touching parts look like an error. Trust the `eval` report, or inspect one part at a time.
- **`convert`, `doctor` and `--mode` are missing.** The readme shows them, but the npm version 0.5.0 does not have them. They belong to the native download, which was not tried here.

## Into motion

Load the GLB in three.js, find parts by name, and set their position and rotation from the time. Three worked examples are in the Motion Style Atlas beside this skill:

| Style | What it shows | Model |
| --- | --- | --- |
| `exploded-machine` | parts lift apart along one axis and close again, with labels | `examples/stove.sculta` |
| `gear-train` | planetary gears turning at their true ratio | `examples/gears.sculta` |
| `print-layers` | a vase growing layer by layer behind a clipping plane | `examples/vase.sculta` |

Two more are here to read: `examples/diya.sculta`, an oil lamp, and `examples/hook.sculta`, a wall hook that uses the newer parts of the language.

For gears that must mesh: centre distance is `module * (z1 + z2) / 2`, a planet needs `ring teeth = sun + 2 * planet`, and the angles follow from keeping a tooth opposite a gap. `gear-train/style.mjs` has the formula.

## Limits, said plainly

No animation, bones, sculpting, soft bodies or textures painted by hand. One part can have at most 200,000 faces. The built-in picture is a flat-shaded check, not a finished render. Fine organic shapes are better modelled elsewhere and loaded as GLB.

Tested here: all five examples, GLB loaded and animated in three.js, and the MCP tools `eval`, `inspect` and `export`, including the `--root` fence. STEP, STL, 3MF, OBJ, SVG and PNG files were written without errors but not opened in other programs. Blender export was not tried.
