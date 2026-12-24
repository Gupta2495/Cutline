# Node graph

`node-graph` · Data

![Node graph](poster.jpg)

**Look.** Dots and thin links on deep ink, sized by importance, with one lit path running through the crowd.

**Motion.** Let forces settle the layout on screen. Then send light along one path and dim everything that is not on it.

**Good for.** Ideas, decisions, social ties, AI and knowledge.

**Palette.** `#11141d` `#fbd365` `#5a453c` `#534b75` `#376768` `#e4e5e6` `#608ca1`

## Render it

```sh
node engine/render.mjs node-graph --out node-graph.mp4                       # 1280x720
node engine/render.mjs node-graph --w 1080 --h 1920 --out node-graph_reel.mp4  # vertical
node engine/render.mjs node-graph --still 1,2,3 --out frames/node-graph        # check frames first
```

Change it without touching code: `--text.t "idea|test|ship|fix|learn|wait|ask|sell|grow|rest|hire|stop"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "node-graph".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Dots and thin links on deep ink, sized by importance, with one lit path running through the crowd.
Motion: Let forces settle the layout on screen. Then send light along one path and dim everything that is not on it.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #563 Force-directed network, #58 Transonic telephoto, #399 Braided sorting machine
- Cinetic (MIT): Abstract AI: ink on white
- Cutline style library: #17 Flowchart, #76 Mind map
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Branching infographic, Decision-tree animation

The code in this folder was written for this atlas. Nothing was copied from the sources above.
