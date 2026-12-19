"""Generates the raster icons and social share image in public/. Run: python3 scripts/make-icons.py"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent.parent / 'public'
TEAL = (8, 116, 122)
INK = (16, 36, 45)
MUTED = (96, 112, 120)
SOFT = (238, 248, 247)
WHITE = (255, 255, 255)
FONTS = Path('/System/Library/Fonts/Supplemental')


def compass(draw, cx, cy, r, colour, width):
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], outline=colour, width=width)
    s = r / 10  # the 24-unit lucide icon has a radius of 10
    pts = [(16.24, 7.76), (14.12, 14.12), (7.76, 16.24), (9.88, 9.88)]
    draw.polygon([(cx + (x - 12) * s, cy + (y - 12) * s) for x, y in pts], outline=colour, width=width)


def icon(size, bg=WHITE):
    scale = 4  # draw large, then downsample for smooth edges
    big = size * scale
    img = Image.new('RGB', (big, big), bg)
    compass(ImageDraw.Draw(img), big / 2, big / 2, big * 0.40, TEAL, max(2, round(big * 0.075)))
    return img.resize((size, size), Image.LANCZOS)


icon(180).save(OUT / 'apple-touch-icon.png')
icon(512).save(OUT / 'icon-512.png')
icon(64).save(OUT / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])

# Open Graph / social card, 1200 x 630
W, H, S = 1200, 630, 2
img = Image.new('RGB', (W * S, H * S), WHITE)
d = ImageDraw.Draw(img)
d.rectangle([0, 0, W * S, H * S], fill=SOFT)
d.rectangle([0, H * S - 14 * S, W * S, H * S], fill=TEAL)
serif = ImageFont.truetype(str(FONTS / 'Georgia.ttf'), 88 * S)
brand = ImageFont.truetype(str(FONTS / 'Georgia.ttf'), 44 * S)
sans = ImageFont.truetype(str(FONTS / 'Arial.ttf'), 34 * S)
small = ImageFont.truetype(str(FONTS / 'Arial Bold.ttf'), 26 * S)

compass(d, 120 * S, 120 * S, 38 * S, TEAL, 6 * S)
d.text((180 * S, 120 * S), 'Niche Compass', font=brand, fill=INK, anchor='lm')
d.text((80 * S, 255 * S), 'Find a creator niche', font=serif, fill=INK, anchor='ls')
d.text((80 * S, 360 * S), 'you can credibly sustain', font=serif, fill=TEAL, anchor='ls')
d.text(
    (80 * S, 440 * S),
    '36 niches in health, wealth and relationships,',
    font=sans, fill=MUTED, anchor='ls'
)
d.text(
    (80 * S, 488 * S),
    'scored on fit, demand, competition, monetisation and safety.',
    font=sans, fill=MUTED, anchor='ls'
)
d.text((80 * S, 562 * S), 'NO ACCOUNT  ·  5 QUESTIONS  ·  TRANSPARENT SCORING', font=small, fill=TEAL, anchor='ls')
img.resize((W, H), Image.LANCZOS).save(OUT / 'og-image.png', optimize=True)
print('icons and og-image written to', OUT)
