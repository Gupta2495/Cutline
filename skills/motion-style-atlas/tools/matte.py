#!/usr/bin/env python3
"""Cut a person out of a video on your own computer: white person on black, same size and speed as the clip.
   pip install "rembg[cpu]"      python tools/matte.py talk.mp4 matte.mp4 [--model u2net_human_seg] [--fps 30] [--smooth 0.5]
The first run downloads the model (about 170 MB). Expect about 2 pictures a second without a graphics card."""
import argparse, json, subprocess as sp, sys
import numpy as np
a = argparse.ArgumentParser(); a.add_argument('src'); a.add_argument('out'); a.add_argument('--model', default='u2net_human_seg'); a.add_argument('--fps', type=float, default=0); a.add_argument('--smooth', type=float, default=.5, help='0 = none, 0.8 = heavy; hides flicker at the edge'); a.add_argument('--tight', type=float, default=.25, help='0 = soft edge as found, 0.4 = pulled in'); a.add_argument('--start', type=float, default=0); a.add_argument('--len', type=float, default=0); o = a.parse_args()
from PIL import Image
from rembg import new_session, remove
i = json.loads(sp.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate:stream_side_data=rotation', '-of', 'json', o.src]))['streams'][0]
w, h = i['width'], i['height']; n, d = map(int, i['r_frame_rate'].split('/')); fps = o.fps or min(30, n / d)
if any(abs(int(q.get('rotation', 0))) % 180 == 90 for q in i.get('side_data_list', [])): w, h = h, w
w -= w % 2; h -= h % 2; cut = ['-ss', str(o.start)] + (['-t', str(o.len)] if o.len else [])
r = sp.Popen(['ffmpeg', '-v', 'error', *cut, '-i', o.src, '-vf', f'fps={fps},scale={w}:{h}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=sp.PIPE)
p = sp.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'gray', '-s', f'{w}x{h}', '-r', str(fps), '-i', '-', '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', o.out], stdin=sp.PIPE)
from scipy import ndimage
def clean(m):
    # keep the person, drop loose bits such as a door knob or a chair, and pull the edge in a little so no wall shows round the hair
    lab, n = ndimage.label(m > 100)
    if n > 1:
        size = ndimage.sum_labels(np.ones_like(m), lab, range(1, n + 1)); keep = 1 + int(np.argmax(size))
        m = np.where(ndimage.binary_dilation(lab == keep, iterations=6), m, 0)
    return np.clip((m - 255 * o.tight) / (255 * (1 - o.tight * 1.25)), 0, 1) * 255
s = new_session(o.model); last = None; k = 0
while len(b := r.stdout.read(w * h * 3)) == w * h * 3:
    m = np.asarray(remove(Image.fromarray(np.frombuffer(b, np.uint8).reshape(h, w, 3)), session=s, only_mask=True), np.float32); m = clean(m)
    # smooth over time only where the edge flickers, so quick hands do not smear
    if last is not None: m = np.where(np.abs(m - last) < 90, o.smooth * last + (1 - o.smooth) * m, m)
    last = m; p.stdin.write(m.astype(np.uint8).tobytes()); k += 1
    if k % 10 == 0: print(f'\r{k} pictures', end='', file=sys.stderr)
p.stdin.close(); sys.exit(p.wait())
