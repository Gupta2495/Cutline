# LiDAR point cloud

`lidar` · Science

![LiDAR point cloud](poster.jpg)

**Look.** Thousands of coloured points on black, height mapped to hue, gaps where the laser could not see.

**Motion.** Sweep the laser first so points arrive in arcs. Then orbit slowly; parallax makes the shape.

**Good for.** Archaeology, mapping, surveys, memory of places.

**Palette.** `#050a15` `#0f3e67` `#1b80c5` `#2fa183` `#4e583f` `#b9894b` `#dffa62`

## Render it

```sh
node engine/render.mjs lidar --out lidar.mp4                       # 1280x720
node engine/render.mjs lidar --w 1080 --h 1920 --out lidar_reel.mp4  # vertical
node engine/render.mjs lidar --still 1,2,3 --out frames/lidar        # check frames first
```

Change it without touching code: `--scene ghat|village|jungle|sky`, `--subject elephant` (any name from `engine/subjects.js`), `--text.t "scan 041 · 38,400 pts"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "lidar".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Thousands of coloured points on black, height mapped to hue, gaps where the laser could not see.
Motion: Sweep the laser first so points arrive in arcs. Then orbit slowly; parallax makes the shape.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #558 Split-screen match cut
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): LiDAR Survey
- Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): Terrain contour visual

The code in this folder was written for this atlas. Nothing was copied from the sources above.
