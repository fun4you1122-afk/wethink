"""Every clip of the hero side by side in one small film, so a phone decodes one video.

usage: python3 film.py <wide|slim>     (after cut.sh; needs ffmpeg, Pillow and numpy)
Each clip swings gently from one end to the other and back, slowing down at both
ends, so the loop has no visible join. The speaker inside the W has a second,
closer crop that follows the movement; it is stored with its rows and columns
swapped, because a lying strip fits the free space of the film.
"""
import glob, math, os, subprocess, sys
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get('OUT') or os.path.join(HERE, '../../public/hero')
os.makedirs(OUT, exist_ok=True)
KIND = sys.argv[1]
FPS, N = 25, 216
SETS = {
    'wide': (1920, 1088, [(0, 0, 608, 1080), (608, 0, 432, 636), (1040, 0, 432, 636), (1472, 0, 432, 636), (608, 640, 708, 444)], 27),
    'slim': (1136, 736, [(0, 0, 368, 656), (368, 0, 256, 376), (624, 0, 256, 376), (880, 0, 256, 376), (368, 376, 572, 360)], 28),
}
W, H, BOX, CRF = SETS[KIND]
# clip, light, starts at the end, the part of the picture to use at the first and the last moment (x, y, w, h), swapped
CLIPS = [
    ('speaker', 1.16, 0, None, None, 0),
    ('face', 1.22, 0, None, None, 0),
    ('vehicle', 1.34, 0, (188, 16, 360, 530), (100, 16, 360, 530), 0),
    ('panel', 1.08, 0, (0, 8, 432, 636), (0, 8, 432, 636), 0),
    ('speaker-close', 1.16, 1, (41, 25, 475, 755), (18, 25, 475, 755), 1),
]


def grade(a, k):
    """the same look as the approved film: a little more colour, a little more light"""
    f = a.astype(np.float32)
    luma = f @ np.array([.2126, .7152, .0722], np.float32)
    f = luma[..., None] + (f - luma[..., None]) * 1.12
    return np.clip(f * k, 0, 255).astype(np.uint8)


def swing(n, count, back):
    k = (1 - math.cos(2 * math.pi * n / N)) / 2
    return round((count - 1) * (1 - k if back else k))


reel = []
for (name, k, back, p0, p1, turned), (x, y, w, h) in zip(CLIPS, BOX):
    files = sorted(glob.glob(os.path.join(HERE, 'work', name, '*.png')))[:-1]
    pics = {}
    for i in sorted({swing(n, len(files), back) for n in range(N)}):
        im = Image.open(files[i]).convert('RGB')
        box = None
        if p0:
            t = i / (len(files) - 1)
            a, b, c, d = [u + (v - u) * t for u, v in zip(p0, p1)]
            box = (a, b, a + c, b + d)
        im = im.resize((h, w) if turned else (w, h), Image.LANCZOS, box=box)
        a = grade(np.asarray(im), k)
        pics[i] = a.transpose(1, 0, 2) if turned else a
    reel.append((len(files), back, pics))

base = np.zeros((H, W, 3), np.uint8)
base[:] = (70, 62, 120)
enc = subprocess.Popen(
    ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
     '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(CRF),
     '-profile:v', 'high', '-g', '54', '-bf', '2', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
     '-color_range', 'tv', '-movflags', '+faststart', '-an', f'{OUT}/film-{KIND}.mp4'], stdin=subprocess.PIPE)
first = None
for n in range(N):
    f = base.copy()
    for (count, back, pics), (x, y, w, h) in zip(reel, BOX):
        f[y:y + h, x:x + w] = pics[swing(n, count, back)]
    if n == 0:
        first = Image.fromarray(f)
    enc.stdin.write(f.tobytes())
enc.stdin.close()
enc.wait()
first.save(f'{OUT}/film-{KIND}.webp', quality=74 if KIND == 'wide' else 72, method=6)
print(KIND, os.path.getsize(f'{OUT}/film-{KIND}.mp4') // 1024, 'KB film,', os.path.getsize(f'{OUT}/film-{KIND}.webp') // 1024, 'KB picture')
