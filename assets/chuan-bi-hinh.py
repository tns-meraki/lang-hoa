# Tạo sẵn hình đã chỉnh màu cho game (chạy lại khi đổi màu): python -I assets/chuan-bi-hinh.py
from PIL import Image
import os
G = os.path.dirname(os.path.abspath(__file__))
SL = os.path.join(G, 'sproutlands', 'Sprout Lands - Sprites - Basic pack')
OUT = os.path.join(G, 'game')

def diu(im):  # viền đen -> nâu tím, giảm độ gắt cho hợp Sprout Lands
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if not a: continue
            l = (r + g + b) / 3
            if l < 55: px[x, y] = (110, 74, 92, a); continue
            f = lambda c, k=8: int(min(255, (l + (c - l) * .72) * 1.08 + k))
            px[x, y] = (f(r), f(g), f(b, 12), a)
    return im

diu(Image.open(os.path.join(G, 'tinygarden', 'objects.png')).convert('RGBA')).save(os.path.join(OUT, 'hoa.png'))

# Dân làng và người chơi: nhân vật Ninja Adventure (CC0), lấy 4 khung đi bộ × 4 hướng, chỉnh màu cho dịu
NV = {'bin': 'Child', 'batu': 'OldWoman', 'khoa': 'Villager4', 'hanh': 'Woman', 'lam': 'Master',
      'mai': 'Princess', 'chuba': 'Villager5', 'diem': 'Noble', 'ban': 'Boy'}
for ten, goc in NV.items():
    im = Image.open(os.path.join(G, 'ninja', goc + '.png')).convert('RGBA').crop((0, 0, 64, 64))
    diu(im).save(os.path.join(OUT, f'nv-{ten}.png'))
print('xong', sorted(os.listdir(OUT)))
