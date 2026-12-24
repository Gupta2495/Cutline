# Single-sheet papercut (sanjhi)

`papercut-red` · Paper

![Single-sheet papercut (sanjhi)](poster.jpg)

**Look.** One coloured sheet cut into lace: figure, border and filigree all connected, lit from behind the page by plain white.

**Motion.** Unfold: cut one wedge, then open it around the centre in mirrored halves. After that, only a gentle flutter.

**Good for.** Festivals, sanjhi craft, new-year and wedding motifs.

**Palette.** `#f2eadd` `#eae2d6` `#b5202b` `#c84c53` `#dfc5bc` `#dba39f` `#cf7173`

## Render it

```sh
node engine/render.mjs papercut-red --out papercut-red.mp4                       # 1280x720
node engine/render.mjs papercut-red --w 1080 --h 1920 --out papercut-red_reel.mp4  # vertical
node engine/render.mjs papercut-red --still 1,2,3 --out frames/papercut-red        # check frames first
```

Change it without touching code: `--subject elephant` (any name from `engine/subjects.js`).

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "papercut-red".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: One coloured sheet cut into lace: figure, border and filigree all connected, lit from behind the page by plain white.
Motion: Unfold: cut one wedge, then open it around the centre in mirrored halves. After that, only a gentle flutter.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- cpp-3d-styles (MIT): #286 Mexican papel picado, #291 Bridged stencil print, #514 Pierced modernist sculpture
- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Red Paper-cut

The code in this folder was written for this atlas. Nothing was copied from the sources above.
