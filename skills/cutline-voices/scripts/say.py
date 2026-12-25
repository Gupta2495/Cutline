#!/usr/bin/env python3
"""One command for several voices. Writes a wav (or mp3) and, with --words, the time of every word.

  python say.py --engine laghu --voice female --text "मेला सुबह 10 बजे शुरू होगा।" --out line.wav --words
  python say.py --list

Local engines need no key. Online engines read your own key from the environment; nothing is stored or printed.
"""
import argparse, base64, json, os, sys, urllib.request, wave
from pathlib import Path

HOME = Path(os.environ.get("CUTLINE_VOICES", Path.home() / ".cache/cutline-voices"))
LAGHU, LAGHU_REV = "Abhay2310/laghu-tts-7m-hindi", "c9e4514c59f7051a61da289135a21b661f98c73a"


def fetch(repo, rev, files, dest):
    for f in files:
        p = dest / f
        if not p.exists():
            p.parent.mkdir(parents=True, exist_ok=True)
            print("downloading", f, file=sys.stderr)
            tmp = p.with_suffix(p.suffix + ".part")
            urllib.request.urlretrieve(f"https://huggingface.co/{repo}/resolve/{rev}/{f}", tmp); tmp.rename(p)
    return dest


def save(path, audio, sr):
    import soundfile as sf
    sf.write(path, audio, sr)


def post(url, headers, body, raw=False):
    data = body if isinstance(body, bytes) else json.dumps(body).encode()
    r = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json", **headers})
    with urllib.request.urlopen(r, timeout=120) as f:
        b = f.read()
    return b if raw else json.loads(b)


def key(name):
    v = os.environ.get(name)
    if not v:
        sys.exit(f"Set {name} in your environment first. This engine is a paid online service and uses your own account.")
    return v


# ---------------------------------------------------------------- local, tested
def laghu(a):
    """Hindi, 2 voices (female, male), CPU. pip install numpy onnxruntime sentencepiece soundfile"""
    code = ["runtime_onnx.py", "text_chunking.py", "devanagari_text.py", "hindi_numbers.py", "spelling_map.py"]
    model = ["decoder.onnx", "head.onnx", "lm_step.onnx", "meta.json", "tables.npz", "tokenizer.model", "voices/female.npy", "voices/male.npy"]
    d = fetch(LAGHU, LAGHU_REV, code + [f"model/{f}" for f in model], HOME / "laghu")
    sys.path.insert(0, str(d))
    import numpy as np
    from runtime_onnx import OnnxTTS
    m = OnnxTTS(d / "model")
    save(a.out, np.concatenate(list(m.generate_audio_stream(m.voice_state(a.voice or "female"), a.text, seed=a.seed, trim=True))), 24000)


def piper(a):
    """Hindi voices rohan, pratham, priyamvada, and many other languages, CPU. pip install piper-tts"""
    from piper import PiperVoice
    v = a.voice or "rohan"
    f = [f"hi/hi_IN/{v}/medium/hi_IN-{v}-medium.onnx", f"hi/hi_IN/{v}/medium/hi_IN-{v}-medium.onnx.json"] if "/" not in v else [v + ".onnx", v + ".onnx.json"]
    d = fetch("rhasspy/piper-voices", "main", f, HOME / "piper")
    with wave.open(a.out, "wb") as w:
        PiperVoice.load(str(d / f[0])).synthesize_wav(a.text, w)


def supertonic(a):
    """31 languages with Hindi, voices F1 to F5 and M1 to M5, CPU. pip install supertonic"""
    from supertonic import TTS
    m = TTS(auto_download=True)
    m.save_audio(m.synthesize(a.text, voice_style=m.get_voice_style(voice_name=a.voice or "F1"), lang=a.lang[:2])[0], a.out)


# ---------------------------------------------------------------- online, written from the vendors' documentation, not run here
def edge(a):
    """Microsoft neural voices through the Edge service, no key. pip install edge-tts. Gives word times itself."""
    import edge_tts
    c = edge_tts.Communicate(a.text, a.voice or "hi-IN-SwaraNeural", rate=a.rate, boundary="WordBoundary")
    words = []
    with open(a.out, "wb") as f:  # mp3
        for x in c.stream_sync():
            if x["type"] == "audio": f.write(x["data"])
            elif x["type"] == "WordBoundary": words.append({"w": x["text"], "s": x["offset"] / 1e7, "e": (x["offset"] + x["duration"]) / 1e7})
    return words


def maya(a):
    """Maya 2 Native, 11 Indian languages and English, 20 voices. Runs on your own NVIDIA card (12 GB or more). Start its server first, see references/voices.md. MAYA_URL if it is not at 127.0.0.1:8080."""
    base = os.environ.get("MAYA_URL", "http://127.0.0.1:8080").rstrip("/")
    try: pcm = post(base + "/v1/audio/speech", {}, {"model": "maya3", "input": a.text, "language": a.lang[:2], "voice": a.voice or "Ritvik", "response_format": "pcm", "normalize": True}, raw=True)
    except OSError as e: sys.exit(f"No Maya server answered at {base} ({getattr(e, 'reason', e)}). Start it with: python -m maya3.server --ckpt maya-research/maya2-native --host 127.0.0.1 --port 8080 --max-seats 1")
    import wave  # raw 24 kHz mono 16-bit; the wav the server streams may carry no length, so the header is written here
    with wave.open(a.out, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm[:len(pcm) // 2 * 2])


def sarvam(a):
    """Sarvam Bulbul, 10 Indian languages and Indian English. Needs SARVAM_API_KEY."""
    r = post("https://api.sarvam.ai/text-to-speech", {"api-subscription-key": key("SARVAM_API_KEY")},
             {"text": a.text, "language_code": a.lang, "speaker": a.voice or "shubh_enhi_ads", "model": a.model or "bulbul:v4-flash", "enable_preprocessing": True})
    Path(a.out).write_bytes(base64.b64decode(r["audios"][0]))


def elevenlabs(a):
    """ElevenLabs. Needs ELEVENLABS_API_KEY and --voice with a voice id. Gives character times, joined to words here. Writes mp3."""
    if not a.voice: sys.exit("Pass --voice with a voice id from your ElevenLabs account.")
    r = post(f"https://api.elevenlabs.io/v1/text-to-speech/{a.voice}/with-timestamps", {"xi-api-key": key("ELEVENLABS_API_KEY")},
             {"text": a.text, "model_id": a.model or "eleven_multilingual_v2"})
    Path(a.out).write_bytes(base64.b64decode(r["audio_base64"]))
    al, words, cur = r["alignment"], [], None
    for ch, s, e in zip(al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]):
        if ch.isspace(): cur = None; continue
        if cur is None: cur = {"w": "", "s": s, "e": e}; words.append(cur)
        cur["w"] += ch; cur["e"] = e
    return words


def google(a):
    """Google Cloud Text-to-Speech. Needs GOOGLE_TTS_API_KEY."""
    r = post("https://texttospeech.googleapis.com/v1/text:synthesize", {"X-Goog-Api-Key": key("GOOGLE_TTS_API_KEY")},
             {"input": {"text": a.text}, "voice": {"languageCode": a.lang, **({"name": a.voice} if a.voice else {})}, "audioConfig": {"audioEncoding": "LINEAR16"}})
    Path(a.out).write_bytes(base64.b64decode(r["audioContent"]))


def azure(a):
    """Azure Speech. Needs AZURE_SPEECH_KEY and AZURE_SPEECH_REGION. The licensed way to use the voices edge-tts reaches."""
    from xml.sax.saxutils import escape
    v = a.voice or "hi-IN-SwaraNeural"
    ssml = f'<speak version="1.0" xml:lang="{a.lang}"><voice name="{v}"><prosody rate="{a.rate}">{escape(a.text)}</prosody></voice></speak>'
    Path(a.out).write_bytes(post(f"https://{key('AZURE_SPEECH_REGION')}.tts.speech.microsoft.com/cognitiveservices/v1", {"Ocp-Apim-Subscription-Key": key("AZURE_SPEECH_KEY"),
        "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "riff-24khz-16bit-mono-pcm", "User-Agent": "cutline-voices"}, ssml.encode(), raw=True))


def gradium(a):
    """Gradium. Needs GRADIUM_API_KEY and --voice with a voice id. pip install gradium. Check that your language is offered."""
    import asyncio
    from gradium import GradiumClient, TTSSetup
    from gradium.types import AudioFormat, VoiceId
    if not a.voice: sys.exit("Pass --voice with a voice id from your Gradium account.")
    key("GRADIUM_API_KEY")
    async def go(): return await GradiumClient().tts(TTSSetup(voice_id=VoiceId(a.voice), output_format=AudioFormat("wav")), a.text)
    r = asyncio.run(go()); Path(a.out).write_bytes(r.raw_data)
    return [{"w": t.text, "s": t.start_s, "e": t.stop_s} for t in r.text_with_timestamps]


ENGINES = {f.__name__: f for f in (laghu, piper, supertonic, maya, edge, sarvam, elevenlabs, google, azure, gradium)}


def word_times(path, text, lang):
    """Word times for any engine: listen to the finished file. pip install faster-whisper"""
    import numpy as np, soundfile as sf
    from faster_whisper import WhisperModel
    x, sr = sf.read(path, dtype="float32", always_2d=True); x = x.mean(1)
    x = np.interp(np.arange(0, len(x), sr / 16000), np.arange(len(x)), x).astype("float32")
    segs, _ = WhisperModel(os.environ.get("WHISPER_MODEL", "small"), device="cpu", compute_type="int8").transcribe(x, language=lang[:2], word_timestamps=True, initial_prompt=text)
    heard = [(w.start, w.end) for s in segs for w in s.words]; script = text.split()
    if not heard: return []
    if len(heard) == len(script): return [{"w": w, "s": round(s, 3), "e": round(e, 3)} for w, (s, e) in zip(script, heard)]
    # different word counts (numbers, joined words): keep the script's words and share out the spoken span by length
    a, b, tot, at, out = heard[0][0], heard[-1][1], sum(len(w) + 1 for w in script), 0, []
    edges = sorted({round(t, 3) for p in heard for t in p})
    snap = lambda t: min(edges, key=lambda e: abs(e - t)) if edges and min(abs(e - t) for e in edges) < .18 else round(t, 3)
    for w in script:
        s = a + (b - a) * at / tot; at += len(w) + 1; out.append({"w": w, "s": snap(s), "e": snap(a + (b - a) * at / tot), "approx": True})
    return out


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--engine", choices=ENGINES); p.add_argument("--list", action="store_true"); p.add_argument("--text"); p.add_argument("--file")
    p.add_argument("--voice"); p.add_argument("--model"); p.add_argument("--lang", default="hi-IN"); p.add_argument("--rate", default="+0%"); p.add_argument("--seed", type=int, default=0)
    p.add_argument("--out", default="line.wav"); p.add_argument("--words", action="store_true", help="also write <out>.words.json")
    a = p.parse_args()
    if a.list or not a.engine:
        for n, f in ENGINES.items(): print(f"{n:11} {f.__doc__.strip()}")
        return
    a.text = Path(a.file).read_text("utf-8").strip() if a.file else a.text
    if not a.text: p.error("give --text or --file")
    words = ENGINES[a.engine](a); print("wrote", a.out)
    if a.words:
        words = words or word_times(a.out, a.text, a.lang); o = Path(a.out).with_suffix(".words.json"); o.write_text(json.dumps(words, ensure_ascii=False, indent=1), "utf-8"); print("wrote", o)


if __name__ == "__main__":
    main()
