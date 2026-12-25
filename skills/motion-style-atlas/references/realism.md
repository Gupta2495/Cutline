# Making a three.js scene look real

"Make it more realistic" does very little. One graphics term tied to one exact place does a lot: not "better water", but "flow map on the river, mist where it lands".

## The method

1. Render the plain scene once and keep it. That is step 0.
2. Find the weakest spot. There is always one. Name it.
3. Add **one** term from the table, at that spot only.
4. Render the same frame again and put the two side by side. Keep the change only if the difference is plain at phone size.
5. Repeat. Stop when the next change needs explaining.

| Weak spot | Try this, and where |
| --- | --- |
| Smooth, lumpy rock | displacement or signed distance shapes on the cliff face |
| Flat wood, road or stone | a procedural texture with its own bumps; blend moss into stone by height |
| Paper leaves | alpha cut-outs for the slits, light passing through from behind |
| Sparse or gridded plants | instancing, with Poisson disk spacing so nothing lines up |
| Empty world | small signs of life: lamps, flags, washing, two tiny people |
| Water like a blue strip | flow map, foam at the edges, mist where it lands, a mirrored copy for still water |
| Flat light | one warm key, one cool fill, soft shadows, darkness in the corners |
| No air | fog in the colour of the sky, dust in the light, a soft beam through a gap |
| Plastic paint | clearcoat, small flakes, something in the room to reflect |
| No speed | blur what moves and keep the hero sharp |
| Too clean | worn edges, a little dirt where hands or feet go |
| Unfinished | grade, gentle bloom, grain, and a slow camera that ends still |

## What works in this renderer

It runs WebGL 1 without a screen, so there are no float textures, no environment maps from files and no post-processing chain. These do work, and each has a style to copy from:

| Need | How | See |
| --- | --- | --- |
| Reflections on metal, glass, varnish | `studio(top, side, low)` adds a drawn light room to every physical material | `gear-train`, `exploded-machine` |
| Polished floor | draw the room again upside down under a part-transparent floor | `gallery-walk` |
| Lens blur, bloom | blur copies of the finished frame in `layers`, masked by height | `pixel-diorama` |
| Real cut edges | a strip round the outline with its own texture, measured along the edge | `cardboard` |
| Glow, light trails | additive tubes and points, drawn over fog | `gold-path` |
| Land with height | points from real coordinates, height from noise and ridges | `gold-path` |

Render time grows with every light that casts a shadow and with `ss` (supersampling). Test at 640 wide first.

## Characters

Draw the side and the back before anything moves. Then head, body, hands and face, in that order, and only then a walk. Look at a render after every note, and keep the notes short: "four fingers", "eyes too high".
