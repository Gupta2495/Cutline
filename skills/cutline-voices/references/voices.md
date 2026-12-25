# Voice table

Checked on 24 and 25 December 2026. "Run here" means the adapter in `scripts/say.py` was run on a plain Linux computer with no graphics card. "Not run here" means the adapter follows the service's own documents, but no key or no network path was available to try it.

## On your own computer

| Voice | Run here | Languages | Word times | Speed on 4 busy cores | Size | Cost | Licence and paid work |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Supertonic 3** | yes | 31, with Hindi | no, use `--words` | 1 to 3 s a sentence | about 390 MB | free | Code MIT, model OpenRAIL-M. Paid work is allowed within its list of banned uses |
| **Laghu** (7M) | yes | Hindi, two voices | no, use `--words` | 6 to 11 times faster than speech, first sound in 0.02 to 0.06 s | about 31 MB, 9 MB in the small version | free | Weights CC BY 4.0, code MIT. Paid work is fine with credit |
| **Piper**, voice `rohan` | yes | Hindi here, about 50 in all | no, use `--words` | 10 to 22 times faster than speech | about 60 MB a voice | free | Program GPL-3.0. Voice data from IIT Madras IndicTTS under its own licence: read it first |
| **Piper**, voices `pratham`, `priyamvada` | yes | Hindi | no, use `--words` | as above | about 60 MB a voice | free | Voice data CC BY-NC-SA 4.0. **Not for paid or promotional work** |
| Chatterbox | no | 23, with Hindi | no | wants a graphics card | several GB | free | MIT. Adds an inaudible watermark |
| Indic Parler-TTS | no | 21 Indian and English | no | wants a graphics card | several GB | free | Apache 2.0 |
| **Maya 2 Native** | no, needs a graphics card | 11 Indian and English, 20 voices | no, use `--words` | made for live use on a graphics card | about 5 GB, wants a 12 GB NVIDIA card on Linux | free | Model and code Apache 2.0, its audio codec CC BY 4.0. Paid work is fine with the notices kept |
| indic-tiny-tts-hindi | no | Hindi | no | small model | small | free | CC BY 4.0. Worth trying next |

## Online, with your own account

| Voice | Run here | Languages | Word times | Free use | Paid use | Licence clarity |
| --- | --- | --- | --- | --- | --- | --- |
| **edge-tts** | no, blocked by this network | about 100, with Hindi | yes, built in | no key, no stated limit | none | Unofficial. Microsoft publishes nothing that allows commercial use through it. Use Azure when it matters |
| **Azure Speech** | no key | same voices, with Hindi | yes in its SDK, not in the plain web call used here | 0.5 million characters a month | see its price page | Clear, commercial |
| **Sarvam** Bulbul v4 Flash, v3 | no key | 10 Indian and Indian English | not documented, use `--words` | ₹100 credit at sign-up | ₹2 per 1,000 characters for v4 Flash, ₹3 for v3, tax extra | Clear, commercial |
| **ElevenLabs** | no key | many, with Hindi | yes, by character, joined to words here | small monthly allowance | by plan | Free plan asks for credit and is not for paid work. Check your plan |
| **Google Cloud** | no key | many, with Hindi | marks only, use `--words` | 4 million characters a month on Standard, 1 million on WaveNet | see its price page | Clear, commercial |
| **Gradium** | no, blocked by this network | has a Hindi page, not confirmed by test | yes, in its SDK | not checked | not checked | Read its terms |

Environment names: `SARVAM_API_KEY`, `ELEVENLABS_API_KEY`, `GOOGLE_TTS_API_KEY`, `AZURE_SPEECH_KEY` with `AZURE_SPEECH_REGION`, `GRADIUM_API_KEY`.

## Maya 2 Native

On VoiceArena, where people compare Hindi voices by ear, its makers report second place among live voices on 3 November 2026, ahead of Sarvam Bulbul v3, and seventh when every model is counted. That makes it the strongest open Hindi voice in this table on paper.

It could not be run here: the engine asks for Linux and an NVIDIA card, and this test computer has none. The adapter in `scripts/say.py` follows its documents and was checked against a stand-in server. Our speech checker also listened to the makers' own Hindi, Marathi and English samples. Numbers and dates came through, but those are samples they picked, so it is not part of the test below.

Hear it free in your browser first: https://huggingface.co/spaces/maya-research/maya2-native-studio

On a Linux computer with a 12 GB or larger NVIDIA card and Python 3.10 to 3.12:

```sh
pip install "maya3[server] @ git+https://github.com/MayaResearch/maya2-native" --extra-index-url https://download.pytorch.org/whl/cu128
python -m maya3.server --ckpt maya-research/maya2-native --host 127.0.0.1 --port 8080 --max-seats 1
python scripts/say.py --engine maya --voice Ritvik --text "मेला सुबह 10 बजे शुरू होगा।" --out line.wav --words
```

- Hindi storytelling voices to try first: `Malini` or `Vasant` (mature narrators), `Anirban` (steady), `Ritvik`, `Vrinda` and `Ishwari` (trained on Hindi alone).
- It reads numbers, dates and prices by itself. Give it whole phrases: one or two words alone are less steady.
- Its server has no password. Keep it on 127.0.0.1.
- It can copy a voice from a short clip. Only do that with the speaker's permission.
- Malvi is not one of its languages. Malvi lines written in Devanagari would be read as Hindi, so listen closely.

## The Hindi test

Thirteen lines per voice: five longer ones with a number, a price, a date, a story line and a question, and eight short ones made to test the first word. A speech recogniser (Whisper small) wrote down what it heard. It makes mistakes of its own, so read this as a comparison and not as a score. Nobody has judged how natural the voices sound; listen before you choose.

| Voice | Words the checker heard wrong | What went wrong | Number and price | Verdict |
| --- | --- | --- | --- | --- |
| Supertonic M1 (male) | 1 | कुएँ | right | Fewest mistakes of all. First choice for a male voice |
| Supertonic F1 (female) | 2 | कुएँ, बारिश | right | First choice for a female voice |
| Piper rohan (male) | 3 | टोकरी, बारिश, राजा ने मंत्री ran together | right | Best small voice. Check its data licence |
| Piper priyamvada (female) | about 7 | ढलते, गोपू तेरी पतंग | right | Good on long lines, weak on names. Not for paid work |
| Piper pratham (male, 5 lines only) | about 4 | नर्मदा के किनारे सूरज निकलते | right | Fine for drafts. Not for paid work |
| Laghu male | about 9 | सूरज, पहले, तुरंत बुलाया, नर्मदा | right | Fastest start. Slurs a word in most lines |
| Laghu female | about 10 | बारिश शुरू, बुलाया, नर्मदा के किनारे, पी लो | right, ₹35 unclear | Fast and tiny. Good for tests and phones, not yet for a finished reel |

First words: Laghu missed 1 of 13 with the female voice (बारिश) and 2 of 13 with the male voice (सूरज, and a soft ब in बेटा). Supertonic and Piper missed it once each, on बारिश or a name. So the known first-word problem of Laghu is real but small; slurring in the middle of a line is the bigger one.

Lines all or most voices missed (पैंतीस as "35", सात as "साथ", प्याज as "प्यास") are the recogniser's habit and are not counted.

**Supertonic is no longer maintained.** Its GitHub project was archived by its owner on 9 September 2026, so expect no more fixes. The voice still installs and runs. The model's OpenRAIL-M licence allows paid work but lists uses it forbids, such as passing a voice off as a real person; read it once.

## Credits to carry

- Laghu: "Voice: Laghu TTS by Abhay2310, CC BY 4.0, trained on Rasa and IndicVoices-R, built on Pocket TTS by Kyutai."
- Supertonic: "Voice: Supertonic 3 by Supertone."
- Maya: "Voice: Maya 2 Native by Maya Research (Apache 2.0). Audio codec: Mimi by Kyutai, CC BY 4.0."
- Piper: name the voice and its data set from the voice's MODEL_CARD.
