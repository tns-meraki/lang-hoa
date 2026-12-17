# Vẽ hình đồ ăn thú (do-an.png: hạt khô, xương, pate, bánh) và sản phẩm trại (san-pham.png: trứng, trứng vịt, sữa, nấm, len), mỗi ô 16×16.
# Chạy từ thư mục gốc: python v2/cong-cu/tao-vat-pham.py
from PIL import Image,ImageDraw
VIEN=(94,63,79,255)
def hinh(ds):
    im=Image.new('RGBA',(16*len(ds),16));
    for k,ve in enumerate(ds):
        o=Image.new('RGBA',(16,16));d=ImageDraw.Draw(o);ve(d)
        a=o.load();vien=[(x,y) for x in range(16) for y in range(16) if a[x,y][3]==0 and any(0<=x+i<16 and 0<=y+j<16 and a[x+i,y+j][3] for i,j in((1,0),(-1,0),(0,1),(0,-1)))]
        for p in vien:a[p]=VIEN
        im.paste(o,(16*k,0))
    return im
R=lambda d,a,b,c,e,m:d.rectangle((a,b,c,e),fill=m)
P=lambda d,x,y,m:d.point((x,y),fill=m)
def hat(d):
    R(d,3,8,12,9,'#f2c46b');R(d,4,6,11,7,'#b9763a');R(d,5,5,10,5,'#b9763a')
    for x,y in((5,6),(8,5),(10,6),(7,7)):P(d,x,y,'#8a5226')
    R(d,3,10,12,12,'#d9647e');R(d,5,13,10,13,'#d9647e');R(d,4,10,11,10,'#ee8aa4')
def xuong(d):
    for i in range(8):R(d,4+i,10-i,5+i,11-i,'#fff1d4')
    for x,y in((3,9),(3,12),(5,12),(2,11),(10,3),(12,3),(13,4),(11,2)):P(d,x,y,'#fff1d4')
    R(d,2,10,4,12,'#fff1d4');R(d,11,2,13,4,'#fff1d4');P(d,6,9,'#e3c9a0');P(d,9,6,'#e3c9a0')
def pate(d):
    R(d,3,4,12,13,'#c9d3dc');R(d,3,6,12,11,'#4f8fc4');R(d,4,3,11,3,'#e1e7ec')
    R(d,6,7,9,9,'#ffd27a');P(d,10,8,'#ffd27a');P(d,5,8,'#ffd27a');P(d,7,7,'#fff1c9');P(d,8,6,'#e8a63b')
def banh(d):
    R(d,3,5,12,11,'#e5a95a');R(d,5,3,10,13,'#e5a95a');R(d,4,4,11,12,'#e5a95a');R(d,5,5,8,5,'#f3c984')
    for x,y in((6,7),(10,6),(8,10),(5,10),(10,10)):R(d,x,y,x+1,y+1,'#7a4a2e')
def trung(d):
    R(d,5,4,10,12,'#fff3df');R(d,6,3,9,13,'#fff3df');R(d,4,6,11,10,'#fff3df');R(d,6,5,7,7,'#ffffff');R(d,5,11,10,12,'#ecd3b0')
def vit(d):
    R(d,5,4,10,12,'#d6efe2');R(d,6,3,9,13,'#d6efe2');R(d,4,6,11,10,'#d6efe2');R(d,6,5,7,7,'#f4fffa');R(d,5,11,10,12,'#a9d4c0')
def sua(d):
    R(d,6,2,9,3,'#d9647e');R(d,5,4,10,14,'#f6fbff');R(d,4,7,11,13,'#f6fbff');R(d,5,8,10,12,'#dbeaf6');R(d,6,5,6,6,'#ffffff');R(d,5,13,10,13,'#bcd4e8')
def nam(d):
    R(d,5,3,10,4,'#a8683c');R(d,3,5,12,7,'#a8683c');R(d,4,4,11,4,'#a8683c');R(d,6,8,9,13,'#f0dcc0');R(d,5,12,10,13,'#f0dcc0')
    for x,y in((5,5),(9,4),(10,6),(7,6)):P(d,x,y,'#d9a06a')
    R(d,3,7,12,7,'#7e4a28')
def len_(d):
    R(d,4,5,11,12,'#f08ca8');R(d,5,4,10,13,'#f08ca8');R(d,3,7,12,10,'#f08ca8')
    for x,y,w in((5,5,3),(4,8,5),(6,11,4)):R(d,x,y,x+w,y,'#ffc0d2')
    R(d,4,9,10,9,'#c4587a');R(d,9,12,11,12,'#c4587a');P(d,12,13,'#f08ca8');P(d,13,14,'#f08ca8')
hinh([hat,xuong,pate,banh]).save('v2/hinh/do-an.png')
hinh([trung,vit,sua,nam,len_]).save('v2/hinh/san-pham.png')
