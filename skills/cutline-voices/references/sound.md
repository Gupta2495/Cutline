# Sound effects and music

Nothing here is bundled. Each row says what you may do with the result.

| Source | What it gives | Cost | Rights | Tried here |
| --- | --- | --- | --- | --- |
| [Earshot](https://github.com/Leonxlnx/earshot) | sound effects rendered by code from a plain description, on your computer | free | MIT code; its authors say every sound is yours to use | no |
| [Openverse](https://openverse.org) through `scripts/sfx.py` | recorded sounds from Freesound and others | free, no key | shown per sound. The script asks for CC0 and public domain unless you add `--by` | written, not run: this network does not reach it |
| [Freesound](https://freesound.org) | the largest recorded library | free account | per sound. Filter to CC0 | no |
| [Mixkit](https://mixkit.co/free-sound-effects/) | tidy effects and music | free | its own licence, no credit needed. Read it for resale limits | no |
| [MOSS-SoundEffect v2](https://huggingface.co/OpenMOSS-Team/MOSS-SoundEffect-v2.0) | effects made from a description, up to 30 s | free, wants a graphics card | Apache 2.0 | no |
| Your phone | the exact room, bell or crowd in your story | free | yours | - |

Install Earshot from GitHub, as its page says. The package called `earshot` on PyPI is a different project.

To lift a voice out of a noisy clip, use [audio-separator](https://pypi.org/project/audio-separator/) (MIT, works without a graphics card).

## How to place sound

- One effect per visible event, at the moment of contact. Move it 1 to 2 frames early if it feels late.
- Three layers are enough: a quiet bed of place, the effects, the voice.
- Leave silence before the most important line.
- A repeated effect needs small changes in pitch and level, or it sounds like a machine.
- Keep a text file with every source, licence and link beside the video.
