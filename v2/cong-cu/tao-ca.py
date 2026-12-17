# Vẽ v2/hinh/ca.png: 5 ô 16x16 (ro, chep, tre, vang, haituong), cá quay phải. Chạy: python v2/cong-cu/tao-ca.py
from PIL import Image
VIEN=(0x5e,0x3f,0x4f,255)
def hex(c):return tuple(int(c[i:i+2],16) for i in (1,3,5))+(255,)
def ca(ve):
    im=Image.new('RGBA',(16,16),(0,0,0,0));p=im.load()
    def o(x,y,c):
        if 0<=x<16 and 0<=y<16:p[x,y]=hex(c)
    def elip(cx,cy,rx,ry,c):
        for y in range(16):
            for x in range(16):
                if ((x-cx)/rx)**2+((y-cy)/ry)**2<=1:o(x,y,c)
    ve(o,elip)
    # viền: ô trống kề ô có màu
    kq=im.copy();q=kq.load()
    for y in range(16):
        for x in range(16):
            if p[x,y][3]==0 and any(0<=x+a<16 and 0<=y+b<16 and p[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))):q[x,y]=VIEN
    return kq
def duoi(o,x,cy,c,d=3):
    for i in range(d):
        for j in range(-i-1,i+2):o(x-i,cy+j,c)
def ro(o,e):
    e(8,8,5.2,3.6,'#8fa86a');e(8,10,4.6,1.6,'#d9dca4');duoi(o,3,8,'#6f8a52')
    for x in(6,8,10):
        for y in range(6,9):o(x,y,'#5f7a48')
    for x in range(6,11):o(x,4,'#e07a3a')
    o(12,7,'#2a1f33')
def chep(o,e):
    e(8,8,5.6,4.2,'#c99a4b');e(8,10,5,2,'#ecd8a6');duoi(o,2,8,'#a87a32')
    for x,y in((6,6),(8,6),(10,6),(7,8),(9,8),(11,8)):o(x,y,'#e6bd6a')
    for x in range(5,11):o(x,3,'#a87a32')
    o(12,7,'#2a1f33');o(14,9,'#e6d6b0');o(14,10,'#e6d6b0')
def tre(o,e):
    e(8,8,6.4,2.8,'#6c6a78');e(8,9,5.6,1.4,'#aaa7b4');duoi(o,1,8,'#555364',2)
    for x in range(4,10):o(x,5,'#555364')
    o(13,7,'#e8e4f0');o(13,7,'#2a1f33');
    for y,x in((9,14),(10,14),(11,13)):o(x,y,'#8e8c9a')
    o(14,8,'#8e8c9a')
def vang(o,e):
    e(8,8,4.2,3.6,'#f08a2a');e(9,9,3,1.6,'#f8c06a')
    for i in range(4):
        for j in range(-3-i//2,4+i//2):o(4-i,8+j,'#f9b04a' if (i+j)%2==0 else '#f08a2a')
    o(11,7,'#2a1f33');
    for x in(7,8):o(x,4,'#f9b04a')
def haituong(o,e):
    e(8,8,6.2,3.8,'#4f7fbf');e(8,10,5.4,1.8,'#e9f1fa');duoi(o,2,8,'#3f66a0',4)
    for x in range(5,11):
        for y in range(1,5):
            if x-5>=y-1:o(x,y,'#7fb0e6')
    o(14,8,'#4f7fbf');o(15,8,'#d9e6f2');o(12,7,'#ffffff');o(12,7,'#2a1f33')
sheet=Image.new('RGBA',(80,16))
for i,f in enumerate((ro,chep,tre,vang,haituong)):sheet.paste(ca(f),(i*16,0))
sheet.save('v2/hinh/ca.png')
im=sheet.resize((640,128),Image.NEAREST);bg=Image.new('RGBA',im.size,(110,170,200,255));bg.alpha_composite(im)
import sys
if len(sys.argv)>1:bg.save(sys.argv[1])
