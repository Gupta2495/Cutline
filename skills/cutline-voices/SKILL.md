---
name: cutline-voices
description: Pick and run a narration voice for a video, get the time of every word for captions and cuts, and find sound effects that are free to use. Covers free voices on your own computer (Laghu, Piper, Supertonic, Maya) and online services (edge-tts, Azure, Sarvam, ElevenLabs, Google, Gradium). Use for voiceover, Hindi or multi-language narration, text to speech, word timings, captions timing, sound effects and music sourcing.
license: MIT
---

# Voices and sound

## Pick a voice

1. **Hindi, on your computer, for a public or paid video.** Start with Supertonic 3. It made the fewest mistakes in our test and its licence allows commercial work.
2. **Hindi, on your computer, when speed or size matters.** Laghu. It is tiny and starts speaking almost at once, but it slurs some words, so check every line.
3. **Private or unpaid Hindi work.** Piper with the `rohan` or `priyamvada` voice. Read the licence row in `references/voices.md` before anything public.
4. **English or many languages on your computer.** Supertonic 3 or Piper.
5. **You have a 12 GB NVIDIA card.** Maya 2 Native. Highly rated for Hindi, covers 11 Indian languages, and is free for paid work. It was not run in our test, so compare a few lines first.
6. **The most natural result, with your own paid account.** Sarvam for Indian languages, ElevenLabs or Azure for the rest.

`references/voices.md` has the full table: languages, word times, speed, price, licence, and which ones were really run.

## Make a line

```sh
python -m venv voices-env && . voices-env/bin/activate
pip install numpy soundfile supertonic            # or: onnxruntime sentencepiece  /  piper-tts  /  edge-tts
python scripts/say.py --list
python scripts/say.py --engine supertonic --voice F1 --lang hi-IN --text "मेला सुबह 10 बजे शुरू होगा।" --out line.wav --words
```

`--words` writes `line.words.json`, a list of `{w, s, e}` in seconds. Voices that do not report word times are listened to with Whisper (`pip install faster-whisper`), with your own text as the guide.

Online voices read your own key from an environment variable. Nothing is stored. Never write a key into a script, a prompt or a commit.

## Build the video on the voice

1. Write the script and read it aloud once. About 2.2 words a second in Hindi and 2.5 in English is comfortable.
2. Make the narration one sentence at a time. It is easy to redo one line, and pauses become yours to set.
3. Get the word times. Cut and reveal things on the word that names them, about 0.1 s early.
4. Put each word on screen from `s` to the next word's `s`. Group 2 to 5 words, never split a number from its unit.
5. Mix: voice near -16 LUFS, music 16 to 20 dB under it, effects peaking no louder than the voice.
6. Listen to the whole file, and check the transcript against the script. Numbers, names and first words are where voices slip.

## Hindi, in particular

- Write in Devanagari. Latin-letter Hindi is read as English by most voices.
- Laghu and the `piper` option here read digits correctly because the text is spelled out first. When you call Piper directly, write numbers as words.
- Rare names go wrong in small models. Respell by sound, or move the name off the first word.
- Test one line with a number, a price, a date and a place name before you make the full narration.

## Sound effects and music

`references/sound.md` lists sources that are safe to use and how. `scripts/sfx.py "temple bell"` searches Openverse for public domain recordings and saves the credit line beside the file.

## Rules

- Do not clone a real person's voice without their clear consent.
- Do not present a generated voice as a real person speaking.
- Keep the credit lines the licences ask for. They are written out in `references/voices.md`.
