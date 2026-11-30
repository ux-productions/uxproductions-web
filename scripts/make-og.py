"""Write the 1200x630 share images in public/og/ from the site's art.

Run from the repo root after adding a game or a news post:  python scripts/make-og.py
"""
import re
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / 'src' / 'assets'
OUT = ROOT / 'public' / 'og'
W, H = 1200, 630
GROUND = (23, 18, 13)


def cover(src, focus_x=0.5, focus_y=0.5):
    im = Image.open(src).convert('RGB')
    scale = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    x = round((im.width - W) * focus_x)
    y = round((im.height - H) * focus_y)
    return im.crop((x, y, x + W, y + H))


def save(im, name):
    OUT.mkdir(parents=True, exist_ok=True)
    im.save(OUT / name, 'JPEG', quality=86, optimize=True, progressive=True)
    print('og/' + name)


def studio():
    """The five games that are out on the studio ground, with the logo: three over two.
    Each card shows its game's name (Part and Quest from their key art, which carries it)."""
    canvas = Image.new('RGB', (W, H), GROUND)
    cards = [ASSETS / 'robot' / 'capsule.jpg', ASSETS / 'murder' / 'card.jpg', ASSETS / 'race' / 'card.jpg',
             ASSETS / 'part' / 'key-art.jpg', ASSETS / 'quest' / 'key-art.jpg']
    cw, ch, gap = 300, 169, 18
    rows = [cards[:3], cards[3:]]
    for r, row in enumerate(rows):
        x0 = (W - len(row) * cw - (len(row) - 1) * gap) // 2
        for i, c in enumerate(row):
            im = Image.open(c).convert('RGB')
            scale = max(cw / im.width, ch / im.height)
            im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
            im = im.crop(((im.width - cw) // 2, (im.height - ch) // 2, (im.width - cw) // 2 + cw, (im.height - ch) // 2 + ch))
            canvas.paste(im, (x0 + i * (cw + gap), 222 + r * (ch + gap)))
    logo = Image.open(ASSETS / 'logo.png').convert('RGBA').resize((150, 150), Image.LANCZOS)
    canvas.paste(logo, ((W - 150) // 2, 44), logo)
    return canvas


save(studio(), 'studio.jpg')
save(cover(ASSETS / 'robot' / 'capsule.jpg', 0.5, 0.35), 'the-perfect-robot.jpg')
save(cover(ASSETS / 'murder' / 'card.jpg'), 'the-perfect-murder.jpg')
save(cover(ASSETS / 'race' / 'card.jpg'), 'the-perfect-race.jpg')
# The Part's key art: its logo beside the machine, as the game's menu shows them.
save(cover(ASSETS / 'part' / 'key-art.jpg'), 'the-perfect-part.jpg')
# The Quest's key art: its pixel logo over the ship in rough sea, as on its Steam trailer.
save(cover(ASSETS / 'quest' / 'key-art.jpg'), 'the-perfect-quest.jpg')
# The Fight's key art: its logo beside the fighters on the sunburst, as on its Steam capsule.
save(cover(ASSETS / 'fight' / 'key-art.jpg'), 'the-perfect-fight.jpg')

for post in sorted((ROOT / 'src' / 'content' / 'news').glob('*.md')):
    m = re.search(r'^image:\s*(.+)$', post.read_text(encoding='utf-8'), re.M)
    if m:
        save(cover((post.parent / m.group(1).strip()).resolve()), f'news-{post.stem}.jpg')
