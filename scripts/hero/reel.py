"""Our reel from Reem Mall as the clip of the first stroke of the W: work/reel/001.png to 216.png.

usage: python3 reel.py <reel.mp4> [part] [parts]      (needs ffmpeg, Python with OpenCV and numpy)

The reel was filmed by hand. Here the giant screen stands still in a calm picture
of its place, seen through the leaning stroke, and the view glides from our logo
to the five services and back, so the last picture runs into the first.

  reel/place.webp   the ceiling, the wall and the floor around the screen, without the signs of other shops
  reel/logo.webp    the scene with our logo, put together from several pictures of the reel
  reel/places.json  slide > picture of the reel > how it lies on the giant screen
                    (first eight numbers of a 3 x 3 matrix, the ninth is 1)

All places are measured in pixels of picture 208 of the reel, 720 x 1280. With
parts, several of these can run side by side: `reel.py reel.mp4 0 4` to `3 4`.
"""
import json, os, subprocess, sys
import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
FROM, TO = os.path.join(HERE, 'work', 'reel-all'), os.path.join(HERE, 'work', 'reel')
N = 216                                         # 8.64 seconds at 25 pictures a second, as in film.py
WIDE, TALL, FINE = 448, 1728, 2                 # one picture, straight along the stroke, drawn twice as fine
TILT = np.arctan2(200.8 - 68.7, 466 - 193.6)    # how far the stroke leans

# the view: where it stands along its lean, its width, the height of its middle
START = np.array([168., 486, 930])
MOVES = [                                       # first picture, length, how far
    (0, 58, (2, -20, -4)),                      # slowly closer to the logo
    (48, 24, (-280, 124, 84)),                  # over to the first service, which has the longest name
    (84, 18, (-99, -46, -28)),                  # to the other four
    (100, 96, (-21, -68, -32)),                 # slowly closer
    (194, 22, (398, 10, -20)),                  # and back to the logo
]
# slide, first and last moment on the screen, its first picture in the reel, the picture where its words are complete
SLIDES = [('s1', 61, 94, 247, 265), ('s2', 90, 121, 321, 344), ('s3', 117, 148, 399, 419), ('s4', 144, 175, 477, 497), ('s5', 171, 212, 557, 574)]
LOGO_OUT, LOGO_IN = 61, 198
SKIP = {('s4', 488), ('s4', 542)}               # pictures of the reel that are not sharp

cv2.setNumThreads(1)
place = cv2.imread(os.path.join(HERE, 'reel', 'place.webp'))      # its left upper corner is (-420, -100)
logo = cv2.imread(os.path.join(HERE, 'reel', 'logo.webp'))        # its left upper corner is (0, 440)
places = {(s, int(i)): np.array([*m, 1]).reshape(3, 3) for s, p in json.load(open(os.path.join(HERE, 'reel', 'places.json'))).items() for i, m in p.items()}


def ease(u):
    u = min(1., max(0., u))
    return u * u * u * (u * (6 * u - 15) + 10)


def view(n):
    return START + sum(np.array(far, float) * ease((n - at) / length) for at, length, far in MOVES)


def picture_of(slide, n):
    """the words of the promo rise a little faster than in the reel, then it plays at almost its own pace"""
    name, first, _, i0, i1 = slide
    j = i0 + 1.7 * (n - first)
    if j > i1:
        j = i1 + 1.2 * (n - first - (i1 - i0) / 1.7)
    for d in (0, 1, -1, 2, -2, 3, -3):
        if (name, int(round(j)) + d) in places and (name, int(round(j)) + d) not in SKIP:
            return name, int(round(j)) + d
    raise SystemExit(f'no picture for {name} {j}')


def shown(n):
    """what the giant screen shows, from the back to the front: (picture or None for the logo, strength)"""
    out = [(None, 1.)] if n < LOGO_OUT + 9 else []
    for s in SLIDES:
        if s[1] <= n < s[2]:
            f = ease((n - LOGO_OUT) / 9) if s[0] == 's1' else min(1., (n - s[1] + 1) / 5)
            if f > 0:
                out.append((picture_of(s, n), f))
    if n >= LOGO_IN:
        out.append((None, ease((n - LOGO_IN) / 12)))
    while len(out) > 1 and out[1][1] >= 1:
        out.pop(0)
    return out


# small side notes in the lower left corner of two slides, which the leaning stroke would cut through:
# left and right end, upper and lower end above the lower edge of the screen
NOTES = {'s3': (58, 262, 130, 66), 's4': (40, 178, 200, 76)}
kept = {}


def reel(src):
    """one picture of the reel, without those notes: their background is dark and soft, so a median takes its colour"""
    if src not in kept:
        if len(kept) > 4:
            kept.pop(next(iter(kept)))
        a = cv2.imread(os.path.join(FROM, f'{src[1]:04d}.png'))
        if src[0] in NOTES:
            x0, x1, up, down = NOTES[src[0]]
            box = np.array([[[x0, lower(x0) - up], [x1, lower(x1) - up], [x1, lower(x1) - down], [x0, lower(x0) - down]]])
            area = np.zeros(a.shape[:2], np.float32)
            cv2.fillConvexPoly(area, np.rint(cv2.perspectiveTransform(box, places[src])[0]).astype(int), 1)
            area = cv2.GaussianBlur(area, (0, 0), 3)[..., None]
            a = np.rint(a * (1 - area) + cv2.medianBlur(a, 25) * area).astype(np.uint8)
        kept[src] = a
    return kept[src]


def seen(src, x, y):
    """the colours of one picture of the reel at these places of the giant screen"""
    m = places[src]
    q = m[2, 0] * x + m[2, 1] * y + m[2, 2]
    u, v = (m[0, 0] * x + m[0, 1] * y + m[0, 2]) / q, (m[1, 0] * x + m[1, 1] * y + m[1, 2]) / q
    v = np.where(v > 1275, 2550 - v, v)
    return cv2.remap(reel(src), u.astype(np.float32), v.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)


# the edges of the giant screen: upper and lower. Right of x = 700 the reel shows no more of it, there the picture is mirrored
upper, lower = (lambda x: 460.5 + .1018 * x), (lambda x: 1330 - .15 * x)
slope = lambda y: np.interp(y, [462, 1330], [.1018, -.15]).astype(np.float32)
w, h = WIDE * FINE, TALL * FINE
VV, UU = np.mgrid[0:h, 0:w].astype(np.float32)
C, S = np.cos(TILT), np.sin(TILT)


def draw(n):
    along, width, cy = view(n)
    cx, k = along + .485 * cy, width / w
    du, dv = (UU - (w - 1) / 2) * k, (VV - (h - 1) / 2) * k
    x, y = (cx + C * du + S * dv).astype(np.float32), (cy - S * du + C * dv).astype(np.float32)
    out = cv2.remap(place, x + 420, y + 100, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype(np.float32)
    rows = np.s_[np.where(y.max(1) > 440)[0][0]:np.where(y.min(1) < 1345)[0][-1] + 1]
    x, y = x[rows], y[rows]
    screen = None
    for src, f in shown(n):
        if src is None:
            a = cv2.remap(logo, x, y - 440, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
        else:
            d, y0 = np.maximum(x - 700, 0), y
            for _ in range(3):
                y0 = y - slope(y0) * d
            p = np.where(x > 700, 1400 - x, x)
            q = np.where(x > 700, np.clip(y - 2 * slope(y0) * d, 472 + .1018 * p, 1330 - .15 * p - 13), y)
            a, below = seen(src, p, q), q - upper(p)
            # close to its upper edge the glass mirrors its frame and a shop sign: take the picture just below them
            for g, lifts in ((np.clip((7.6 - below) / 2, 0, 1), (8., 8.8, 9.6)), (np.clip((19 - below) / 2.2, 0, 1) * np.clip((206 - p) / 14, 0, 1), (19.2, 20.1, 21.))):
                r = np.where(g.max(1) > 0)[0]
                if len(r):
                    r = np.s_[r[0]:r[-1] + 1]
                    clean = sum(seen(src, p[r], upper(p[r]) + up) for up in lifts) / 3
                    a[r] = a[r] * (1 - g[r][..., None]) + clean * g[r][..., None]
        screen = a if screen is None else screen * (1 - f) + a * f
    m = (np.clip((y - upper(x) + 3) / k, 0, 1) * np.clip((lower(x) - y + 3) / k, 0, 1) * np.clip((x - 15) / k, 0, 1))[..., None]
    out[rows] = out[rows] * (1 - m) + screen * m
    return cv2.resize(out, (WIDE, TALL), interpolation=cv2.INTER_AREA).clip(0, 255).astype(np.uint8)


if __name__ == '__main__':
    part, parts = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (0, 1)
    assert np.allclose(view(N), START), 'the view does not come back to where it started'
    os.makedirs(TO, exist_ok=True)
    if not os.path.isdir(FROM):
        os.makedirs(FROM)
        subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], os.path.join(FROM, '%04d.png')], check=True)
    for n in range(part, N, parts):
        cv2.imwrite(os.path.join(TO, f'{n + 1:03d}.png'), draw(n))
