"""Rebuild the EP06 ending background from the owner's magazine cover (2560x1440 upload).
Spreads the layout: cream panel x0~1010 (logo pushed to the left edge), lime divider, red panel with Leo shifted right.
Usage: python3 scripts/build_end_bg.py <cover_2560.jpg> public/assets/common/end-bg.png"""
import sys
import numpy as np
from PIL import Image, ImageFilter

src = Image.open(sys.argv[1]).convert('RGB')
S = 1440 / 1080  # source px per output px
W, H, BAR = 1920, 1080, 862
DIV = 1010
rng = np.random.default_rng(7)

def tex(w, h, top, bot, sd=3.2):
    g = np.linspace(0, 1, h)[:, None, None]
    base = np.array(top)[None, None] * (1 - g) + np.array(bot)[None, None] * g
    n = rng.normal(0, sd, (h, w, 1))
    return Image.fromarray(np.clip(base + n, 0, 255).astype('uint8'))

canvas = Image.new('RGB', (W, H), (26, 26, 26))
canvas.paste(tex(DIV, BAR, (250, 244, 231), (246, 240, 226)), (0, 0))
canvas.paste(tex(W - DIV, BAR, (224, 62, 39), (208, 52, 31)), (DIV, 0))

def feather(w, h, r):
    m = Image.new('L', (w, h), 0)
    m.paste(255, (r, r, w - r, h - r))
    return m.filter(ImageFilter.GaussianBlur(r / 2))

def put(box, dst_xy, scale, r=10):
    c = src.crop(box)
    w, h = round(c.width / S * scale), round(c.height / S * scale)
    c = c.resize((w, h), Image.LANCZOS)
    canvas.paste(c, dst_xy, feather(w, h, r))
    return w, h

# Leo on red: source x1205~2560, shifted so Leo centres in the red panel
leo_box = (1205, 0, 2560, round(BAR * S))
lw, lh = put(leo_box, (DIV + 140, 0), 1.0, r=40)
# logo block (VOL. 01 line + 레오빠 + LeoPpa), pushed to the left margin, slightly larger
put((515, 485, 1120, 866), (96, 372), 1.15, r=4)
# vertical POP MAGAZINE spine text
put((128, 270, 182, 1000), (34, 150), 1.0, r=6)
# lime divider
d = Image.new('RGB', (8, BAR), (198, 255, 48))
canvas.paste(d, (DIV, 0))
canvas.save(sys.argv[2])
print('saved', sys.argv[2], 'leo crop', lw, lh)
