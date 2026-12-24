# Chat conversation

`chat-thread` · Screen

![Chat conversation](poster.jpg)

**Look.** Rounded bubbles in two colours, clean sans type, real spacing, small time stamps. The phone fills the frame.

**Motion.** Typing dots, a beat of doubt, then the bubble springs from its corner and pushes the others up. Timing is the comedy.

**Good for.** Relationship humour, support stories, product demos.

**Palette.** `#fefefe` `#e8d6e2` `#5b4bea` `#dfa880` `#c88e66` `#b2aecf` `#8a4a30`

## Render it

```sh
node engine/render.mjs chat-thread --out chat-thread.mp4                       # 1280x720
node engine/render.mjs chat-thread --w 1080 --h 1920 --out chat-thread_reel.mp4  # vertical
node engine/render.mjs chat-thread --still 1,2,3 --out frames/chat-thread        # check frames first
```

Change it without touching code: `--text.n "Dadi"`, `--text.m "them:Beta, how do I send a photo?|me:Tap the + button, Dadi|them:which plus|me:the one next to the camera 📷|them:[photo]|me:Dadi this is your thumb"`.

For a new scene, copy `style.mjs` to a new folder and rewrite its drawing code. Keep the palette, the line or surface treatment and the motion rule; those are the style.

## Prompt

```text
Use the Motion Style Atlas skill (https://github.com/Gupta2495/Cutline, folder skills/motion-style-atlas), style "chat-thread".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: Rounded bubbles in two colours, clean sans type, real spacing, small time stamps. The phone fills the frame.
Motion: Typing dots, a beat of doubt, then the bubble springs from its corner and pushes the others up. Timing is the comedy.

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.
```

## Where the idea comes from

- Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): Tabletop App Flythrough
- Cutline style library: #65 Chat conversation, #64 Social post pop-out, #30 FAQ cards

The code in this folder was written for this atlas. Nothing was copied from the sources above.
