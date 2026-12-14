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

hoa = diu(Image.open(os.path.join(G, 'tinygarden', 'objects.png')).convert('RGBA'))

def doiMau(cot, hue):  # cắt cột hoa, đổi màu cánh (pixel không phải xanh lá, đủ sắc); hue là số hoặc hàm theo x trong cột (0-255)
    c = hoa.crop((cot * 16, 0, cot * 16 + 16, hoa.height))
    px = c.load()
    for y in range(c.height):
        for x in range(c.width):
            r, g, b, a = px[x, y]
            if not a: continue
            h, s, v = Image.new('RGB', (1, 1), (r, g, b)).convert('HSV').getpixel((0, 0))
            if s < 40 or 50 <= h <= 125: continue  # trắng/xám/nhụy nhạt và lá, thân xanh giữ nguyên
            H = hue(x) if callable(hue) else hue
            r, g, b = Image.new('HSV', (1, 1), (int(H) % 256, min(255, s + 25), v)).convert('RGB').getpixel((0, 0))
            px[x, y] = (r, g, b, a)
    return c

# 3 loài siêu hiếm: cột 9 hồng xanh (từ hồng), 10 sen vàng (từ sen), 11 hoa cầu vồng (từ hoa ly, hue đổi theo ngang)
# cột 12 hướng dương bạc (từ hướng dương), 13 oải hương hoàng hôn (từ oải hương), 14 lan lửa (từ lan tím)
moRong = Image.new('RGBA', (hoa.width + 96, hoa.height))
moRong.paste(hoa, (0, 0))
for i, (cot, hue) in enumerate([(0, 150), (8, 33), (1, lambda x: x * 17), (3, 133), (5, 235), (6, 6)]):
    moRong.paste(doiMau(cot, hue), (hoa.width + i * 16, 0))
moRong.save(os.path.join(OUT, 'hoa.png'))

# Dân làng và người chơi: nhân vật Ninja Adventure (CC0), lấy 4 khung đi bộ × 4 hướng, chỉnh màu cho dịu
NV = {'bin': 'Child', 'batu': 'OldWoman', 'khoa': 'Villager4', 'hanh': 'Woman', 'lam': 'Master',
      'mai': 'Princess', 'chuba': 'Villager5', 'diem': 'Noble', 'ban': 'Boy'}
for ten, goc in NV.items():
    im = Image.open(os.path.join(G, 'ninja', goc + '.png')).convert('RGBA').crop((0, 0, 64, 64))
    diu(im).save(os.path.join(OUT, f'nv-{ten}.png'))
# 7 người mới: dùng lại hình Ninja có sẵn, đổi màu tóc/áo theo bảng (màu gốc -> màu mới); vung = chỉ đổi từ hàng thứ y trong khung 16 trở xuống (thân, không đụng đầu)
def hex3(h): return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
MOI = {
    'olive': ('Woman', {'f1c471': '6b4a32', 'd78b4a': '4a3322', 'cf736d': '5f9e4a', '79b8ce': 'b8dc8c', '548789': '3f7a3a'}, {}),
    # jade: đã vẽ tay riêng ở assets/game/nv-jade.png (không ghi đè)
    # 'jade': ('Princess', {'3b3643': '1f5f58', '4e484a': '2f8a7a', 'e0394c': '2fb5a0', 'f1c471': '9be0c8', 'a3754e': '1f6f66'}, {}),
    'iris': ('Villager4', {'f1c471': '8a5aa8', 'd78b4a': '6a3f86', '8f3e56': 'c0507a', 'e0394c': 'f08aa8'}, {}),
    'marco': ('Noble', {'4e484a': '7a5a3a', '3b3643': '5a3f28', '965340': '3c6fa0', 'f2ad7d': 'e0b070'}, {}),
    'rosie': ('Child', {'4e484a': 'f2eaf1', '5f7160': 'e8a0b0', 'f1c471': '7a4a2e', 'd14b34': 'f06a8a', '2b212a': 'b86a8a'}, {}),
    'theo': ('Villager5', {'56864c': '7a4fa0', 'a8a129': 'f0c040', '8f3e56': '3f2f6a', 'c8966b': 'a8704a'}, {}),
    'finn': ('Master', {}, {'f2eaf1': (9, 'f0c040'), '8f3e56': (9, '3f6f8f')}),
    # thương nhân: khăn quấn đầu xanh ngọc, áo choàng cam, viền vàng (khác hẳn mọi dân làng)
    'thuongnhan': ('Villager4', {'f1c471': '1c8a8a', 'd78b4a': '106060', '8f3e56': 'e07b1f', 'e0394c': 'f2c94c', '8d977f': 'c9a24a', 'abc2bc': 'f6ecd4'}, {}),
    # shipper hãng Grob: mũ bảo hiểm và áo xanh lá rõ
    'grob': ('Villager4', {'f1c471': '1fb53a', 'd78b4a': '12802a', '8f3e56': '2fcf4a', 'e0394c': 'a6f08a', '8d977f': '0f6a22', 'abc2bc': 'f6ecd4'}, {}),
}
for ten, (goc, bang, vung) in MOI.items():
    im = Image.open(os.path.join(G, 'ninja', goc + '.png')).convert('RGBA').crop((0, 0, 64, 64))
    px = im.load()
    for y in range(64):
        for x in range(64):
            r, g, b, a = px[x, y]
            if not a: continue
            k = '%02x%02x%02x' % (r, g, b)
            if k in vung and y % 16 >= vung[k][0]: px[x, y] = hex3(vung[k][1]) + (a,)
            elif k in bang: px[x, y] = hex3(bang[k]) + (a,)
    diu(im).save(os.path.join(OUT, f'nv-{ten}.png'))
# Người chơi nữ: lấy Woman (dân làng Hannah), đổi tóc sang tím, nơ/cổ áo sang hồng để khác hẳn
nu = Image.open(os.path.join(G, 'ninja', 'Woman.png')).convert('RGBA').crop((0, 0, 64, 64))
px = nu.load()
DOI = {(0xf1, 0xc4, 0x71): (0x8a, 0x5a, 0x9e), (0xd7, 0x8b, 0x4a): (0x6a, 0x3f, 0x7e), (0x79, 0xb8, 0xce): (0xe8, 0x8f, 0xa8)}
for y in range(64):
    for x in range(64):
        r, g, b, a = px[x, y]
        if a and (r, g, b) in DOI: px[x, y] = DOI[(r, g, b)] + (a,)
diu(nu).save(os.path.join(OUT, 'nv-ban-nu.png'))
print('xong', sorted(os.listdir(OUT)))
