# Dựng hình gạch và bản đồ. Chạy từ thư mục gốc: python v2/cong-cu/tao-ban-do.py lang vuon trong trai (chỉ ghi những bản đồ được nêu tên)
# CẢNH BÁO: bản đồ được nêu tên sẽ bị ghi đè, mất những gì đã sửa bằng tay trong Tiled.
import json,math,os,random,sys
from PIL import Image,ImageDraw
T=16;SL='assets/sproutlands/Sprout Lands - Sprites - Basic pack/';H='v2/hinh/';B='v2/ban-do/'
mo=lambda p:Image.open(p).convert('RGBA')

# ---------- hình ----------
co=mo(SL+'Tilesets/Grass.png');duong=mo(SL+'Tilesets/Tilled_Dirt_Wide_v2.png')
co.save(H+'g-co.png');duong.save(H+'g-duong.png');mo(SL+'Tilesets/Fences.png').save(H+'g-rao.png');mo(SL+'Tilesets/Water.png').save(H+'nuoc.png')
dat=duong.copy();px=dat.load() # đất xới: cùng bộ gạch, nhuộm nâu
for y in range(dat.height):
    for x in range(dat.width):
        r,g,b,a=px[x,y]
        if a:px[x,y]=(int(r*.70),int(g*.60),int(b*.58),a)
dat.save(H+'g-dat.png')
vat=mo(SL+'Objects/Basic_Grass_Biom_things.png')
cat=lambda ten,x,y,w=1,h=1:vat.crop((x*T,y*T,(x+w)*T,(y+h)*T)).save(H+ten+'.png')
cat('cay0',1,0,2,2);cat('cay1',3,0,2,2);cat('cay2',0,0,1,2);cat('bui0',0,3);cat('bui1',1,3);cat('la0',7,4);cat('la1',8,4)
NHO=[[6,2],[7,2],[5,3],[6,3],[7,3],[5,0],[6,0],[7,0],[8,0],[7,1],[8,1],[4,2],[5,1],[6,1]]
for x,y in NHO:cat(f'nho-{x}{y}',x,y)
hoa=mo('assets/game/hoa.png');hoa.save(H+'hoa.png')
HOA={'hong':0,'huongduong':3,'oaihuong':5,'hoami':2,'camchuong':7,'tulip':1}
for k,c in HOA.items():hoa.crop((c*T,96,(c+1)*T,128)).save(H+f'hoa-{k}.png')
# biểu tượng 16×16: xu, nắng, mây, mưa, gắt, tuyết, trăng, loa, loa tắt, giọt nước, tim
VI='#6e4a5c';ic=Image.new('RGBA',(T*11,T));d=ImageDraw.Draw(ic)
def o(i,hinh,box,f,v=None):getattr(d,hinh)([(box[0]+i*T,box[1]),(box[2]+i*T,box[3])],fill=f,outline=v)
o(0,'ellipse',(2,2,13,13),'#f3c74e',VI);o(0,'ellipse',(4,4,11,11),'#ffe08a');o(0,'rectangle',(7,5,8,10),'#d99a2b')
def mat(i,f,g):
    for a,b in[(7,0),(7,14),(0,7),(14,7),(2,2),(12,2),(2,12),(12,12)]:o(i,'rectangle',(a,b,a+1,b+1),g)
    o(i,'ellipse',(3,3,12,12),f,VI)
def may(i,f,dy=0):
    o(i,'ellipse',(1,6+dy,8,12+dy),f,VI);o(i,'ellipse',(7,5+dy,14,12+dy),f,VI);o(i,'ellipse',(4,3+dy,11,11+dy),f,VI);o(i,'rectangle',(4,7+dy,11,11+dy),f);o(i,'rectangle',(4,12+dy,11,12+dy),VI)
mat(1,'#ffd95e','#f3a73c');may(2,'#f4f1ea');may(3,'#c9d6df',-2);mat(4,'#f2793e','#d6463e');may(5,'#e6eef4',-2)
for a,b in[(4,12),(8,13),(11,12)]:o(3,'rectangle',(a,b,a,b+2),'#4f9fd6');o(5,'rectangle',(a,b,a+1,b+1),'#ffffff',None)
o(6,'ellipse',(2,2,13,13),'#ffe9a8',VI);o(6,'ellipse',(6,1,15,10),(0,0,0,0))
for i in(7,8):
    o(i,'rectangle',(2,6,5,9),VI);d.polygon([(i*T+5,6),(i*T+9,2),(i*T+9,13),(i*T+5,9)],fill=VI)
    if i==7:o(i,'rectangle',(11,6,11,9),VI);o(i,'rectangle',(13,4,13,11),VI)
    else:d.line([(i*T+11,5),(i*T+14,10)],fill='#c2456a');d.line([(i*T+14,5),(i*T+11,10)],fill='#c2456a')
d.polygon([(9*T+7,1),(9*T+12,9),(9*T+7,14),(9*T+3,9)],fill='#4f9fd6',outline='#2f6fa0')
TIM=['.XX...XX.','XXXX.XXXX','XXXXXXXXX','XXXXXXXXX','.XXXXXXX.','..XXXXX..','...XXX...','....X....']
for b,h in enumerate(TIM):
    for a,c in enumerate(h):
        if c=='X':ic.putpixel((10*T+3+a,4+b),(194,69,106,255))
ic.save(H+'icon.png')
s=Image.new('RGBA',(64,64));g=s.load() # vầng sáng tròn cho đèn
for y in range(64):
    for x in range(64):
        k=max(0,1-math.hypot(x-31.5,y-31.5)/32);g[x,y]=(255,255,255,int(255*k*k))
s.save(H+'sang.png')
Image.new('RGBA',(4,4),(255,255,255,255)).save(H+'cham.png')

# ---------- ghép gạch tự động: đọc mặt nạ 8 hướng (N,E,S,W,NE,SE,SW,NW) từ chính hình ----------
def mat_na(im):
    r={}
    for y in range(5):
        for x in range(11):
            a=lambda p,q:im.getpixel((x*T+p,y*T+q))[3]>128
            if not a(8,8):continue
            m=tuple(int(a(*c)) for c in[(8,0),(15,8),(8,15),(0,8),(15,0),(15,15),(0,15),(0,0)])
            if sum(m)==0 and (x,y)!=(3,3):continue
            r.setdefault(m,y*11+x)
    return r
MN={'co':mat_na(co),'duong':mat_na(duong)}
def ghep(W,HH,trong,bo,goc,rd=None):
    f=lambda i,j:trong(min(max(i,0),W-1),min(max(j,0),HH-1))
    out=[];thieu=set()
    for j in range(HH):
        for i in range(W):
            if not trong(i,j):out.append(0);continue
            n,e,s_,w=f(i,j-1),f(i+1,j),f(i,j+1),f(i-1,j)
            m=(n,e,s_,w,n and e and f(i+1,j-1),s_ and e and f(i+1,j+1),s_ and w and f(i-1,j+1),n and w and f(i-1,j-1));m=tuple(int(bool(v)) for v in m)
            if m not in MN[bo]:thieu.add(m);k=min(MN[bo],key=lambda q:sum(a!=b for a,b in zip(q,m)));t=MN[bo][k]
            else:t=MN[bo][m]
            if sum(m)==8 and rd:t=rd(t)
            out.append(goc+t)
    if thieu:print(' ',bo,'missing masks:',len(thieu))
    return out
R=random.Random(7)
co_rai=lambda t:t if R.random()>.16 else R.choice([55,56,57,60,55,56,57,66,67,68,71,58,69]) # rải cỏ dại, hoa li ti
RAO={(0,1,1,0):1,(0,1,1,1):2,(0,0,1,1):3,(1,1,1,0):5,(1,1,1,1):6,(1,0,1,1):7,(1,1,0,0):9,(1,1,0,1):10,(1,0,0,1):11,(0,1,0,0):13,(0,1,0,1):14,(0,0,0,1):15,(0,0,1,0):0,(1,0,1,0):4,(1,0,0,0):8,(0,0,0,0):12}
def rao(W,HH,tap,goc):return[goc+RAO[tuple(int(p in tap) for p in[(i,j-1),(i+1,j),(i,j+1),(i-1,j)])] if (i,j) in tap else 0 for j in range(HH) for i in range(W)]

# ---------- file Tiled ----------
BO=[('g-co',11,7),('g-duong',11,7),('g-dat',11,7),('g-rao',4,4)]
VAT=[]
def ban_do(ten,W,HH,lop,vatt,diem):
    if ten not in sys.argv[1:]:return
    ts=[];gid=1;goc={}
    for n,c,r in BO:ts.append(dict(firstgid=gid,name=n,image=f'../hinh/{n}.png',imagewidth=c*T,imageheight=r*T,tilewidth=T,tileheight=T,columns=c,tilecount=c*r,margin=0,spacing=0));goc[n]=gid;gid+=c*r
    ds=sorted(f[:-4] for f in os.listdir(H) if f[:-4].split('-')[0].rstrip('012') in('cay','bui','la','nho','nha','san','den','ghe','bang','hoa','nen','chuong','mang') and f!='hoa.png')
    goc_vat=gid;ti=[]
    for k,n in enumerate(ds):w,h=Image.open(H+n+'.png').size;ti.append(dict(id=k,image=f'../hinh/{n}.png',imagewidth=w,imageheight=h))
    ts.append(dict(firstgid=gid,name='vat',columns=0,tilecount=len(ti),tilewidth=192,tileheight=83,margin=0,spacing=0,tiles=ti,grid=dict(orientation='orthogonal',width=1,height=1)))
    L=lop(goc);lid=1;layers=[]
    for n,dt in L:layers.append(dict(id=lid,name=n,type='tilelayer',width=W,height=HH,x=0,y=0,opacity=.35 if n=='va' else 1,visible=n!='va',data=dt));lid+=1
    ob=[];oid=1
    for n,x,y in vatt:t=ti[ds.index(n)];ob.append(dict(id=oid,gid=goc_vat+t['id'],name='',type='',x=x,y=y+t['imageheight'],width=t['imagewidth'],height=t['imageheight'],rotation=0,visible=True));oid+=1
    layers.append(dict(id=lid,name='vat',type='objectgroup',draworder='topdown',x=0,y=0,opacity=1,visible=True,objects=ob));lid+=1
    ob=[]
    for n,x,y in diem:ob.append(dict(id=oid,name=n,type='',x=x,y=y,width=0,height=0,point=True,rotation=0,visible=True));oid+=1
    layers.append(dict(id=lid,name='diem',type='objectgroup',draworder='topdown',x=0,y=0,opacity=1,visible=True,objects=ob))
    json.dump(dict(type='map',version='1.10',tiledversion='1.11.0',orientation='orthogonal',renderorder='right-down',width=W,height=HH,tilewidth=T,tileheight=T,infinite=False,nextlayerid=lid+1,nextobjectid=oid,layers=layers,tilesets=ts),open(B+ten+'.tmj','w',encoding='utf-8'),ensure_ascii=False)
    print(ten,W,'x',HH,len(vatt),'objects')

# ---------- làng 40×28 ----------
W,HH=40,28
NHA=[('tiem',4,3,7,1),('hat',28,3,5,1),('dung',28,21,5,1),('tri',4,21,5,1),('nha1',13,2,4,0),('nha2',22,2,4,0),('nha3',35,16,4,1)]
CAY=[[1,1,0],[36,1,0],[1,8,1],[37,9,0],[2,24,0],[37,25,1],[24,24,0],[10,10,2],[31,10,2],[11,26,0],[33,18,1],[6,16,0],[27,1,2],[9,1,1],[12,18,0],[33,10,0],[1,19,2],[37,3,1],[1,5,2],[1,21,2]]
BUI=[(17,22,1),(13,15,0),(4,15,0),(2,3,0),(35,9,0),(39,24,1),(7,19,1),(24,22,0),(16,24,0),(36,4,0),(3,1,1),(8,1,0),(12,17,0),(2,20,0)]
KC=[(2,2),(2,2),(1,2)]
tam=lambda i,j:math.hypot(i+.5-20,j+.5-14)
ho={(i,j) for i in range(W) for j in range(HH) if tam(i,j)<3.9}
bo_co={(i+a,j+b) for i,j in ho for a in(-1,0,1) for b in(-1,0,1)} # một ô cỏ quanh hồ
D={(i,j) for i in range(W) for j in range(HH) if i in(19,20) or j in(13,14) or tam(i,j)<6.9}
cua=lambda n:(n[1]+n[3]//2,n[2]+3)
for n in NHA:
    a,b=cua(n)
    if b<13:D|={(a,j) for j in range(b+1,13)}
    else:D|={(i,b+1) for i in range(min(a,19),max(a,20)+1)}
D-=bo_co
rl={(1,10),(1,11),(1,12),(6,10),(6,11),(6,12)}|{(i,10) for i in range(1,7)}
va=set(ho)|rl|{(i,11) for i in range(2,6)}|{(i,9) for i in range(3,7)}|{(33,7),(34,7),(27,23),(33,23),(39,18)}
for _,x,y,w,_2 in NHA:va|={(i,j) for i in range(x,x+w) for j in range(y,y+4)}
for x,y,k in CAY:w,h=KC[k];va|={(i,y+h-1) for i in range(x,x+w)}
va|={(x,y) for x,y,_ in BUI}
vat_l=[]
for n,x,y,w,shop in NHA:
    vat_l.append((f'nha-{n}',(x-2)*T,(y-1)*T))
    if shop:vat_l.append((f'san-{n}',(x-2)*T,(y+4)*T+3))
vat_l+=[(f'cay{k}',x*T,y*T) for x,y,k in CAY]+[(f'bui{k}',x*T,y*T) for x,y,k in BUI]
for a,n in[((-30,-14),'la0'),((14,12),'la1'),((18,-26),'la0'),((-22,20),'la1')]:vat_l.append((n,20*T+a[0],14*T+a[1]))
VONG=['hong','huongduong','oaihuong','hoami','camchuong','tulip']
for k in range(52):
    trong_=k<24;a=(k/24 if trong_ else (k-24)/28)*math.tau+.07;r_=79 if trong_ else 121 # vòng trong sát hồ, vòng ngoài quanh sân
    if trong_ and min(abs(math.cos(a)),abs(math.sin(a)))<.3:continue # chừa lối xuống nước
    x=20*T+math.cos(a)*r_;y=14*T+math.sin(a)*r_+6;i,j=int(x//T),int(y//T)
    if {(int((x+p)//T),int((y+q)//T)) for p in(-5,5) for q in(-4,1)}&(D|ho|va):continue
    vat_l.append((f'hoa-{VONG[k%6]}',round(x-8),round(y-26)))
for i,n in enumerate(['hong','huongduong','oaihuong','hoami']):vat_l.append((f'hoa-{n}',(2+i)*T,11*T-16))
vat_l.append(('bang-vuon',3*T+3,8*T+5))
for a in(.75,2.35,3.95,5.5):vat_l.append(('ghe',round(20*T+math.cos(a)*97-10),round(14*T+math.sin(a)*97-5)))
for i in(11,27,31,37):vat_l.append(('den',i*T+3,12*T-10))
for j in(3,8,19,24):vat_l.append(('den',18*T+3,j*T-10))
ban=set(D)|va
for _,x,y,w,_2 in NHA:ban|={(i,j) for i in range(x-2,x+w+2) for j in range(y-1,y+6)}
for x,y,k in CAY:ban|={(x+a,y+b) for a in range(2) for b in range(2)}
n=0
while n<80:
    i,j=R.randrange(W),R.randrange(HH)
    if (i,j) in ban or tam(i,j)<8.4:continue
    x,y=R.choice(NHO);vat_l.append((f'nho-{x}{y}',i*T+R.randint(-3,3),j*T+R.randint(-3,3)));ban.add((i,j));n+=1
lop=lambda g:[('co',ghep(W,HH,lambda i,j:(i,j) not in ho,'co',g['g-co'],co_rai)),('duong',ghep(W,HH,lambda i,j:(i,j) in D,'duong',g['g-duong'],lambda t:t if R.random()>.1 else R.choice([55,56,66,67]))),('rao',rao(W,HH,rl,g['g-rao'])),('va',[g['g-co']+12 if (i,j) in va else 0 for j in range(HH) for i in range(W)])]
ban_do('lang',W,HH,lop,vat_l,[('vao-'+n[0],(cua(n)[0]+.5)*T,(cua(n)[1]+1)*T) for n in NHA if n[4]]+[('vao-vuon',3.5*T,12.4*T)])

# ---------- vườn: khu 18×14 ô như bản cũ, đặt giữa bãi cỏ 36×34 (lệch 9,10) ----------
W,HH,X,Y=36,34,9,10
MANH=[[3,3],[11,3],[3,8],[11,8]]
D={(X+i,Y+j) for i in(8,9) for j in range(2,24)}|{(X+i,Y+7) for i in range(1,17)}
dt={(X+a+i,Y+b+j) for a,b in MANH for i in range(4) for j in range(4)}
rv={(X+i,Y+j) for i in range(18) for j in(0,13) if not(j==13 and i in(8,9))}|{(X+i,Y+j) for i in(0,17) for j in range(14)}
va=set(rv);vat_v=[];ban=set(rv)|D|dt
def cay(x,y,k):
    w,h=KC[k];o_={(x+a,y+b) for a in range(w) for b in range(h)}
    if o_&ban or x<0 or y<0 or x+w>W or y+h>HH:return
    vat_v.append((f'cay{k}',x*T,y*T));ban.update(o_);va.update((x+a,y+h-1) for a in range(w))
cay(X+15,Y+1,2);cay(X+1,Y+11,2);cay(X+1,Y+1,2)
trong_rao=lambda i,j:X<=i<X+18 and Y<=j<Y+14
n=0
while n<110:
    i,j=R.randrange(W),R.randrange(HH);n+=1
    if trong_rao(i,j) or X+6<=i<=X+11 and j>Y+13:continue
    cay(i,j,R.choice([0,0,1,2]))
n=0
while n<60:
    i,j=R.randrange(W),R.randrange(HH)
    if (i,j) in ban:continue
    x,y=R.choice(NHO);vat_v.append((f'nho-{x}{y}',i*T+R.randint(-2,2),j*T+R.randint(-2,2)));ban.add((i,j));n+=1
va|={(i,Y+16) for i in range(W)}
lop=lambda g:[('co',ghep(W,HH,lambda i,j:True,'co',g['g-co'],co_rai)),('duong',ghep(W,HH,lambda i,j:(i,j) in D,'duong',g['g-duong'])),('dat',ghep(W,HH,lambda i,j:(i,j) in dt,'duong',g['g-dat'])),('rao',rao(W,HH,rv,g['g-rao'])),('va',[g['g-co']+12 if (i,j) in va else 0 for j in range(HH) for i in range(W)])]
ban_do('vuon',W,HH,lop,vat_v,[('ve-lang',(X+9)*T,(Y+14.6)*T),('vao',(X+9)*T,(Y+12.6)*T)])

# ---------- trong tiệm hoa 12×9: nền là một hình, chỉ cần lớp chặn đường ----------
W,HH=12,9
va={(i,j) for i in range(W) for j in range(HH) if j<2 or i in(0,11) or (j==8 and i not in(5,6))}|{(1,2),(1,3),(3,2),(5,2),(7,2),(8,2),(9,2)}
ban_do('trong',W,HH,lambda g:[('va',[g['g-co']+12 if (i,j) in va else 0 for j in range(HH) for i in range(W)])],[('nen-trong',0,0)],
 [('ve-lang',6*T,8.7*T),('vao',6*T,7.6*T),('day',2.5*T,3.8*T),('giuong',1.5*T,3.6*T),('so',3.5*T,3*T),('tu',5.5*T,3*T),('quay',8.5*T,3*T)])

# ---------- trại: khu 16×12 ô như bản cũ, lệch 9,10 ----------
W,HH,X,Y=34,32,9,10
D={(i,Y+j) for i in range(0,X+3) for j in(5,6)}
rt={(X+i,Y+j) for i in range(16) for j in(0,11)}|{(X+i,Y+j) for i in(0,15) for j in range(12) if not(i==0 and j in(5,6))}
va=set(rt)|{(X+i,Y+j) for j in(1,2,3) for i in(3,4,5,6,7,11,12,13)}|{(X+i,Y+5) for i in(6,7,11,12)}
vat_v=[('chuong-go',X*T+41,Y*T+14),('chuong-ga',(X+11)*T,(Y+1)*T),('mang-co',(X+6)*T,(Y+5)*T),('mang-nuoc',(X+11)*T,(Y+5)*T)]
trong_rao=lambda i,j:X-1<=i<X+17 and Y-1<=j<Y+13
ban=set(rt)|D|va|{(i,j) for i in range(X-1,X+17) for j in range(Y-1,Y+13)}
n=0
while n<130:
    cay(R.randrange(W),R.randrange(HH),R.choice([0,0,1,2]));n+=1
ban-={(i,j) for i in range(X+1,X+15) for j in range(Y+4,Y+11)}-va-D
n=0
while n<55:
    i,j=R.randrange(W),R.randrange(HH);n+=1
    if (i,j) in ban:continue
    x,y=R.choice(NHO);vat_v.append((f'nho-{x}{y}',i*T+R.randint(-2,2),j*T+R.randint(-2,2)));ban.add((i,j))
va|={(X-3,j) for j in range(HH)}
lop=lambda g:[('co',ghep(W,HH,lambda i,j:True,'co',g['g-co'],co_rai)),('duong',ghep(W,HH,lambda i,j:(i,j) in D,'duong',g['g-duong'])),('rao',rao(W,HH,rt,g['g-rao'])),('va',[g['g-co']+12 if (i,j) in va else 0 for j in range(HH) for i in range(W)])]
ban_do('trai',W,HH,lop,vat_v,[('ve-vuon',(X-.6)*T,(Y+6.4)*T),('vao',(X+1.5)*T,(Y+6.4)*T)])
