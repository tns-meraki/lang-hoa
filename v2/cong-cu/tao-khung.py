# Khung 9 mảnh cho giao diện (CSS border-image, slice 5). Chạy: python v2/cong-cu/tao-khung.py
from PIL import Image,ImageDraw
def khung(ten,vien,nen,sang,toi):
    im=Image.new('RGBA',(16,16));d=ImageDraw.Draw(im)
    d.rectangle((2,0,13,15),fill=vien);d.rectangle((0,2,15,13),fill=vien);d.rectangle((1,1,14,14),fill=vien)
    d.rectangle((2,2,13,12),fill=nen);d.rectangle((3,1,12,1),fill=sang);d.rectangle((2,2,13,2),fill=sang);d.rectangle((1,3,1,11),fill=nen);d.rectangle((14,3,14,11),fill=nen)
    d.rectangle((2,13,13,13),fill=toi);d.rectangle((3,14,12,14),fill=toi);d.rectangle((1,12,1,12),fill=toi);d.rectangle((14,12,14,12),fill=toi)
    im.save(f'v2/hinh/{ten}.png')
khung('khung','#6e4a5c','#f8efd9','#fffaf0','#dcc79c')
khung('nut','#6e4a5c','#efdfb8','#fff5d6','#cdb07c')
khung('nut-hong','#7d2c48','#cf5478','#ee8aa4','#a63a5c')
khung('o','#c9b185','#fff9ea','#fff9ea','#f1e4c2')
khung('o-chon','#c2456a','#fffdf6','#ffffff','#f6d3dc')
