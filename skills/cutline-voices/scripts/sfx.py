#!/usr/bin/env python3
"""Find free recorded sounds on Openverse and save one with its credit line. No key.

  python sfx.py "temple bell"                 list matches, public domain and CC0 only
  python sfx.py "temple bell" --by            also allow CC BY, which needs a visible credit
  python sfx.py "temple bell" --get 1 --out bell.mp3
"""
import argparse, json, urllib.parse, urllib.request
from pathlib import Path

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument("query"); ap.add_argument("--by", action="store_true"); ap.add_argument("--max", type=float, default=15, help="longest clip in seconds")
ap.add_argument("--get", type=int, metavar="N"); ap.add_argument("--out")
a = ap.parse_args()
UA = {"User-Agent": "sfx-search/1.0"}
url = "https://api.openverse.org/v1/audio/?" + urllib.parse.urlencode({"q": a.query, "license": "cc0,pdm" + (",by" if a.by else ""), "page_size": 20})
try:
    f = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30)
except OSError as e:
    raise SystemExit(f"Openverse could not be reached: {e}")
with f:
    hits = [h for h in json.load(f)["results"] if (h.get("duration") or 0) <= a.max * 1000]
if not hits:
    raise SystemExit("Nothing short enough. Try other words, --max 60, or --by.")
if a.get is None:
    for i, h in enumerate(hits, 1):
        print(f"{i:2}  {(h.get('duration') or 0) / 1000:5.1f}s  {h['license']:4} {h['title'][:60]}  | {h['foreign_landing_url']}")
else:
    if not 1 <= a.get <= len(hits):
        raise SystemExit(f"Choose 1 to {len(hits)}.")
    h = hits[a.get - 1]; u = h["url"]
    if not u.startswith("https://"):
        raise SystemExit("This one has no safe download address. Open " + h["foreign_landing_url"])
    out = Path(a.out or f"sound-{a.get}.{h.get('filetype') or 'mp3'}")
    with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60) as f:
        out.write_bytes(f.read())
    line = h.get("attribution") or f"{h['title']} by {h.get('creator')}, {h['license']}"
    out.with_suffix(out.suffix + ".credit.txt").write_text(f"{line}\n{h['foreign_landing_url']}\n")
    print("wrote", out, "\n" + line)
