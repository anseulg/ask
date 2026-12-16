"""Outro assets: Leo cutout from the approved original photo (background removed only;
face/pixels of the person are kept 1:1, no retouching), plus a thumbnail reference copy."""
import sys
from PIL import Image, ImageOps
from rembg import remove, new_session

SRC = sys.argv[1]           # approved original photo (IMG_2734)
OUT = 'public/assets/outro/leo-photo-cutout.png'

im = ImageOps.exif_transpose(Image.open(SRC)).convert('RGB')
print('photo', im.size)
sess = new_session('birefnet-general-lite')
cut = remove(im, session=sess, post_process_mask=True)
bbox = cut.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox()
cut = cut.crop(bbox)
# keep a 1400px-high master (rendered at <= ~900px tall) to stay crisp but small
s = 1400 / cut.height
if s < 1:
    cut = cut.resize((round(cut.width * s), 1400), Image.LANCZOS)
cut.save(OUT, optimize=True)
print('cutout', cut.size, 'bbox', bbox)
