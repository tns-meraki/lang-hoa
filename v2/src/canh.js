// Cảnh nền chung: dựng bản đồ Tiled, người chơi, camera, ngày đêm, thời tiết, tương tác.
import * as Phaser from 'phaser';
import {T} from './du-lieu.js';
import {S,gioGame,muaNay,ngayMoi,PHUT_NGAY,GIAY_NGAY} from './trang-thai.js';
import * as UI from './giao-dien.js';
import {am} from './am-thanh.js';
import {PHAN} from './dau-noi.js';

export const LECH=[[0,1],[0,-1],[-1,0],[1,0]]; // hướng: 0 xuống, 1 lên, 2 trái, 3 phải
const BO=['g-co','g-duong','g-dat','g-rao'];
const giam=matchMedia('(prefers-reduced-motion:reduce)').matches;
const dpr=()=>Math.min(3,devicePixelRatio||1);
const {Clamp,Between}=Phaser.Math;
// Màu nhân lên cảnh theo giờ: [giờ, đỏ, lục, lam]
const MAU=[[6,255,236,216],[8,255,255,255],[16,255,255,255],[17.5,255,220,178],[19,214,160,178],[20.5,122,118,188],[24,84,86,158]];
const mauGio=h=>{let k=1;while(k<MAU.length-1&&h>MAU[k][0])k++;const a=MAU[k-1],b=MAU[k],t=Clamp((h-a[0])/(b[0]-a[0]),0,1);return [1,2,3].map(i=>a[i]+(b[i]-a[i])*t)};
// Hạt rơi: moi = số mili giây giữa hai hạt, vx/vy = vận tốc, cx/cy = cỡ
const TROI_ROI={
  mua:{moi:9,vx:[-30,-24],vy:[250,300],mau:[0xd8ecff],cx:.2,cy:1.7,mo:.55,nghieng:6},
  tuyet:{moi:55,vx:[-14,10],vy:[22,40],mau:[0xffffff],cx:.35,cy:.35,mo:.9},
  hoa:{moi:420,vx:[-22,-8],vy:[14,26],mau:[0xf7b6c8,0xffd7e2],cx:.65,cy:.45,mo:.95,xoay:1},
  la:{moi:480,vx:[-26,-8],vy:[16,30],mau:[0xd9803a,0xe8b04a,0xb5652e],cx:.7,cy:.5,mo:.95,xoay:1}};

export class NhanVat extends Phaser.Physics.Arcade.Sprite{
  constructor(canh,x,y,id){
    super(canh,x,y,'nv-'+id);canh.add.existing(this);canh.physics.add.existing(this);
    this.id=id;this.huong=0;this.setOrigin(.5,1);this.body.setSize(8,5).setOffset(4,this.height-5);
    this.bong=canh.add.ellipse(x,y,10,4,0x2a1f33,.22).setDepth(-3);
  }
  // dx,dy là vận tốc; 0,0 là đứng yên
  di(dx,dy){
    this.setVelocity(dx,dy);
    if(dx||dy){this.quay(dx,dy);this.anims.play(`${this.texture.key}-${this.huong}`,true)}
    else{this.anims.stop();this.setFrame(this.huong)}
  }
  quay(dx,dy){this.huong=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)}
  nhin(o){this.quay(o.x-this.x,o.y-this.y);this.setFrame(this.huong)}
  preUpdate(t,d){super.preUpdate(t,d);this.setDepth(this.y);this.bong.setPosition(this.x,this.y-.5)}
}

// Cho v (có .di(dx,dy), x, y) đi lang thang: đi tới điểm do chon() trả về, nghỉ vài giây, lặp lại.
// Trạng thái để trên v: v.toi (đích), v.nghi (giây còn nghỉ). Trả true nếu đang đi.
export function langThang(v,dt,toc,chon,nghi=[1.5,5.5]){
  if(v.nghi>0){v.nghi-=dt;v.di(0,0);return false}
  v.toi??=chon();const dx=v.toi[0]-v.x,dy=v.toi[1]-v.y,r=Math.hypot(dx,dy);
  if(r<2){v.toi=null;v.nghi=nghi[0]+Math.random()*(nghi[1]-nghi[0]);v.di(0,0);return false}
  v.di(dx/r*toc,dy/r*toc);return true;
}

export class Canh extends Phaser.Scene{
  dungCanh(ban,x,y,huong=0){
    const raw=this.cache.tilemap.get(ban).data,map=this.make.tilemap({key:ban});
    Object.assign(this,{rong:map.widthInPixels,cao:map.heightInPixels,dich:[],den:[],buom:[],lop:{},chuyen:false,gan:null,cam:null});
    this.chanNhom=this.physics.add.staticGroup();
    const ts=BO.map(n=>map.addTilesetImage(n,n));
    raw.layers.filter(l=>l.type==='tilelayer').forEach((l,i)=>{
      const lop=map.createLayer(l.name,ts,0,0).setDepth(-20+i);
      this.lop[l.name]=lop;
      if(l.name==='va'){lop.setVisible(false).setCollisionByExclusion([-1,0]);this.va=lop}
    });
    this.dungVat(raw);
    this.diem=Object.fromEntries(raw.layers.find(l=>l.name==='diem').objects.map(o=>[o.name,o]));
    this.physics.world.setBounds(0,0,this.rong,this.cao);
    this.nc=new NhanVat(this,x,y,this.tenNc());this.nc.huong=huong;this.nc.setFrame(huong).setCollideWorldBounds(true);
    this.physics.add.collider(this.nc,[this.va,this.chanNhom]);
    this.bui=this.add.particles(0,0,'cham',{emitting:false,lifespan:{min:260,max:420},speedX:{min:-9,max:9},speedY:{min:-12,max:-3},scale:{start:.5,end:0},alpha:{start:.6,end:0},tint:[0xf1dfb8,0xe0c48f]}).setDepth(-2);
    this.dungDieuKhien();this.dungAnhSang();this.dungNhan();if(!this.trongNha)this.dungTroi();
    this.coGian();this.scale.on('resize',this.coGian,this);
    this.events.once('shutdown',()=>this.scale.off('resize',this.coGian,this));
    this.cameras.main.fadeIn(350,61,42,60);
  }
  tenNc(){return `ao-${S.gioi}-${S.ao}`} // hình người chơi theo giới tính và trang phục
  doiAo(){this.nc.setTexture('nv-'+this.tenNc(),this.nc.huong)}

  // ---------- tiện ích cho các tính năng ----------
  // Ô (điểm ảnh) có bị chặn không: lớp "va" và các khối thêm lúc chạy
  cung(x,y){return this.va.getTileAtWorldXY(x,y,true)?.index>0||x<0||y<0||x>=this.rong||y>=this.cao||this.chanNhom.getChildren().some(c=>c.active&&c.body.hitTest(x,y))}
  // Thêm khối chắn đường hình chữ nhật (góc trên trái, điểm ảnh). Gọi .destroy() để bỏ.
  themChan(x,y,w,h){const z=this.add.zone(x+w/2,y+h/2,w,h);this.physics.add.existing(z,true);this.chanNhom.add(z);return z}
  // Người/thú tự đi: va vào tường thì đổi hướng
  themDi(v){this.physics.add.collider(v,[this.va,this.chanNhom],()=>{v.toi=null;v.nghi=.6});return v}
  // Điểm trống ngẫu nhiên quanh (x,y) trong bán kính r
  diemTrong(x,y,r){for(let k=0;k<12;k++){const a=x+Between(-r,r),b=y+Between(-r,r);if(!this.cung(a,b)&&!this.cung(a,b-5))return [a,b]}return [x,y]}
  // Thêm đèn sáng ban đêm ở (x,y), r = bán kính
  themDen(x,y,r=30,mau=0xffc46b){const s=this.vang(x,y,r/32,mau);this.sang.push(s);return s}
  // Bong bóng nổi trên đầu o. dat({chu:'!'}) hoặc dat({hinh,khung}) hoặc dat(null) để ẩn.
  bongBong(o,cao=27){
    const c=this.add.container(0,0).setDepth(4960).setVisible(false),n=this.add.graphics();let ten=null,ruot=null;
    n.fillStyle(0x6e4a5c).fillRect(-6,-7,12,14).fillRect(-7,-6,14,12).fillTriangle(-2.5,7,2.5,7,0,10).fillStyle(0xfff6e4).fillRect(-5,-6,10,12).fillRect(-6,-5,12,10);c.add(n);
    c.dat=d=>{const k=d?JSON.stringify(d):null;if(k===ten)return;ten=k;ruot?.destroy();ruot=null;c.setVisible(!!d);if(!d)return;
      ruot=d.chu?this.chu(0,0,d.chu,9,{font:'Agbalumo',dam:'400',mau:'#c2456a'}):this.add.image(0,0,d.hinh,d.khung);if(!d.chu)ruot.setScale(Math.min(1,10/Math.max(ruot.width,ruot.height)));c.add(ruot)};
    c.theo=t=>c.setPosition(o.x,o.y-cao+Math.sin(t/260+o.x)*1.2);return c;
  }

  // Vật đặt trong Tiled (lớp "vat"). Phần đầu tên hình quyết định cách vẽ.
  dungVat(raw){
    const ts=raw.tilesets.find(t=>t.name==='vat'),ten=new Map(ts.tiles.map(t=>[t.id+ts.firstgid,t.image.match(/([^/]+)\.png$/)[1]]));
    const lac=(v,d)=>giam||this.tweens.add({targets:v,yoyo:true,repeat:-1,ease:'Sine.inOut',...d});
    this.vat=raw.layers.find(l=>l.name==='vat').objects.map(o=>{
      const n=ten.get(o.gid),loai=n.split('-')[0].replace(/\d/,''),san=['san','nho','la','nen'].includes(loai);
      const v=this.add.image(o.x+o.width/2,o.y,n).setOrigin(.5,1).setDepth(loai==='nen'?-15:san?-5:o.y-(loai==='nha'?4:0));
      v.ten=n;
      if(loai==='cay'||loai==='hoa'){const g=loai==='cay'?.7:2.5;lac(v,{angle:{from:-g,to:g},duration:Between(1700,2700),delay:Math.random()*900})}
      if(loai==='la')lac(v,{y:v.y+1,duration:1500,delay:Math.random()*900});
      if(loai==='den')this.den.push([o.x+5,o.y-20,30]);
      return v;
    });
  }

  // ---------- ánh sáng và thời tiết ----------
  vang(x,y,s,m){return this.add.image(x,y,'sang').setScale(s).setTint(m).setDepth(5001).setBlendMode(Phaser.BlendModes.ADD)}
  dungAnhSang(){
    this.man=this.add.rectangle(0,0,this.rong,this.cao,0xffffff).setOrigin(0).setDepth(5000).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.sang=this.den.map(([x,y,r])=>this.vang(x,y,r/32,0xffc46b));this.sangNc=this.vang(0,0,1.1,0xffd9a0);
  }
  veAnhSang(t){
    const h=gioGame(),nha=this.trongNha?.55:0,[r,g,b]=mauGio(h).map(v=>v+(255-v)*nha),u=nha?1:S.thoi==='mua'?.86:S.thoi==='may'?.95:1,toi=Clamp((h-17.3)/2.4,0,1);
    this.man.setFillStyle(Phaser.Display.Color.GetColor(r*u|0,g*u|0,b*(1+u)/2|0));
    this.sang.forEach((s,i)=>s.setAlpha(toi*(.5+Math.sin(t/320+i*2)*.03)));
    this.sangNc.setPosition(this.nc.x,this.nc.y-8).setAlpha(toi*.2);
  }
  dungTroi(){
    const m=muaNay().ten,k=S.thoi==='mua'?(m==='Đông'?'tuyet':'mua'):{Xuân:'hoa',Thu:'la',Đông:'tuyet'}[m];
    this.roi=null;if(!k||giam)return;
    const c=TROI_ROI[k];this.vungRoi=new Phaser.Geom.Rectangle(0,0,10,4);
    this.roi=this.add.particles(0,0,'cham',{frequency:c.moi,lifespan:9000,speedX:{min:c.vx[0],max:c.vx[1]},speedY:{min:c.vy[0],max:c.vy[1]},scaleX:c.cx,scaleY:c.cy,alpha:c.mo,tint:c.mau,rotate:c.xoay?{start:0,end:540}:c.nghieng||0,
      emitZone:{type:'random',source:this.vungRoi},deathZone:{type:'onEnter',source:{contains:(x,y)=>y>this.khung.bottom+6}}}).setDepth(5002);
  }
  buomBay(n,x0,y0,w,h){
    if(giam)return;
    for(let k=0;k<n;k++){
      const c=this.add.container(x0+Math.random()*w,y0+Math.random()*h).setDepth(4000),mau=[0xffffff,0xf7c948,0xf29ab2,0xa9c8f5][k%4];
      const canh=[1,0].map(o=>this.add.rectangle(0,0,3,4,mau).setOrigin(o,.5));
      c.add([...canh,this.add.rectangle(0,0,.8,4,0x4a3548)]);this.tweens.add({targets:canh,scaleX:.15,duration:110,delay:k*37,yoyo:true,repeat:-1});
      const bay=()=>this.tweens.add({targets:c,x:Clamp(c.x+Between(-46,46),x0,x0+w),y:Clamp(c.y+Between(-30,30),y0,y0+h),duration:Between(1200,2300),ease:'Sine.inOut',onComplete:bay});
      bay();this.buom.push(c);
    }
  }

  // ---------- camera ----------
  coGian(){
    const {width:w,height:h}=this.scale;
    // khoảng 15 ô theo cạnh ngắn, và luôn đủ to để bản đồ phủ kín màn hình
    this.Z=this.trongNha?Math.max(2,Math.floor(h>w*1.3?w/(T*9):Math.min(w/this.rong,h/this.cao/1.2))) // thấy trọn phòng; màn hình dọc thì phóng to hơn và đi theo người
      :Math.max(2,Math.round(Math.min(w,h)/(T*15)),Math.ceil(w/this.rong),Math.ceil(h/this.cao));
    this.cameras.main.setSize(w,h).setZoom(this.Z);this.nhinTheo(1);
    if(this.roi){this.datVungRoi();this.roi.killAll();this.roi.fastForward(8000)}
  }
  nhinTheo(k){
    const c=this.cameras.main,w=c.width/this.Z,h=c.height/this.Z,giua=(v,max)=>max<0?max/2:Clamp(v,0,max),tx=giua(this.nc.x-w/2,this.rong-w),ty=giua(this.nc.y-8-h/2,this.cao-h);
    if(k===1||!this.cam)this.cam={x:tx,y:ty};else{this.cam.x+=(tx-this.cam.x)*k;this.cam.y+=(ty-this.cam.y)*k}
    // bám lưới điểm ảnh màn hình để gạch không hở và hình không rung
    const x=Math.round(this.cam.x*this.Z)/this.Z,y=Math.round(this.cam.y*this.Z)/this.Z;
    c.setScroll(x-c.width/2+w/2,y-c.height/2+h/2);(this.khung??=new Phaser.Geom.Rectangle()).setTo(x,y,w,h);
  }
  datVungRoi(){const k=this.khung;this.vungRoi.setTo(k.x-10,k.y-8,k.width+60,4)}

  // ---------- chữ nét trên bản đồ: vẽ to gấp 8 rồi thu nhỏ ----------
  chu(x,y,t,co,{mau='#3d2a3c',vien,font='"Be Vietnam Pro"',dam='700'}={}){
    const k=this.add.text(x,y,t,{fontFamily:font,fontStyle:dam,fontSize:co*8+'px',color:mau,stroke:vien||mau,strokeThickness:vien?13:0,padding:{x:4,y:6}}).setOrigin(.5).setScale(1/8);
    k.texture.setFilter(Phaser.Textures.FilterMode.LINEAR);return k;
  }

  // ---------- điều khiển ----------
  dungDieuKhien(){
    this.phim=this.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT',false);this.can=null;this.vec=[0,0];
    this.input.keyboard.on('keydown',e=>{
      if(e.key==='Escape'&&!document.getElementById('loi').hidden)return UI.dong();
      if(['e','E',' ','Enter'].includes(e.key)&&!e.repeat){
        if(e.key.toLowerCase()!=='e'&&document.activeElement?.closest('button'))return; // để trình duyệt tự bấm nút đang chọn
        e.preventDefault();this.bamA();
      }
      if(/^[1-9]$/.test(e.key)&&this.chonHat&&!UI.dangMo())UI.chonHat(e.key-1);
    });
    UI.khiBamA(()=>this.bamA());
    this.input.on('pointerdown',p=>{
      document.activeElement?.blur();
      if(UI.dangMo()||this.chuyen||this.chamXuong?.(p))return;
      if(!p.wasTouch)this.chamDich(p);
      else if(!this.can)this.can={id:p.id,x:p.x,y:p.y,luc:this.time.now,xa:0}; // cần điều khiển hiện ngay chỗ ngón tay
    });
    this.input.on('pointermove',p=>{
      this.chamDi?.(p);const c=this.can;if(!c||c.id!==p.id)return;
      const k=dpr(),dx=(p.x-c.x)/k,dy=(p.y-c.y)/k,r=Math.hypot(dx,dy),g=Math.min(1,44/(r||1));c.xa=Math.max(c.xa,r);
      this.vec=r>9?[dx/r,dy/r]:[0,0];if(c.xa>9)UI.can(c.x/k,c.y/k,dx*g,dy*g);
    });
    const tha=p=>{this.chamLen?.(p);const c=this.can;if(!c||c.id!==p.id)return;this.buongCan();if(c.xa<9&&this.time.now-c.luc<350)this.chamDich(p)};
    this.input.on('pointerup',tha);this.input.on('pointerupoutside',tha);
  }
  buongCan(){this.can=null;this.vec=[0,0];UI.can(null)}
  // Mỗi cảnh gọi ở cuối create(): để các tính năng thêm phần của mình
  noiPhan(){for(const p of PHAN)p.dung?.(this)}
  lam(){}
  toaDo(p){const c=this.cameras.main.getWorldPoint(p.x,p.y);return [c.x,c.y]}
  chamDich(p){ // bấm thẳng vào thứ đang ở gần thì tương tác luôn
    const [x,y]=this.toaDo(p),g=this.gan;if(g&&Math.hypot(x-g.o.x,y-(g.o.y-8))<20)this.bamA();
  }
  bamA(){
    if(this.chuyen)return;if(UI.dangMo())return UI.tiep();
    if(this.gan){am('noi');this.gan.lam()}else this.bamKhong?.();
  }
  huongDi(){
    const p=this.phim,x=(p.D.isDown||p.RIGHT.isDown)-(p.A.isDown||p.LEFT.isDown),y=(p.S.isDown||p.DOWN.isDown)-(p.W.isDown||p.UP.isDown);
    if(!x&&!y)return this.vec;const r=Math.hypot(x,y);return [x/r,y/r];
  }

  // ---------- nhãn nổi trên thứ có thể tương tác ----------
  dungNhan(){
    this.nhan=this.add.container(0,0).setDepth(5200).setVisible(false);
    this.nhanNen=this.add.graphics();this.nhanChu=this.chu(0,0,' ',5,{mau:'#fff5e2'});this.nhan.add([this.nhanNen,this.nhanChu]);
  }
  timGan(){
    const [lx,ly]=LECH[this.nc.huong];let g=null,b=1e9;
    for(const d of this.dich){if(d.an?.())continue;const dx=d.o.x-this.nc.x,dy=d.o.y-this.nc.y,r=Math.hypot(dx,dy),k=r-(dx*lx+dy*ly)/(r||1)*6;if(r<=d.r&&k<b){b=k;g=d}}
    const nhan=g&&(typeof g.nhan==='function'?g.nhan():g.nhan);
    if(g!==this.gan||nhan!==this.nhanCu){
      this.gan=g;this.nhanCu=nhan;UI.sangA(!!g);
      if(g){
        this.nhanChu.setText((UI.camUng?'':'E  ')+nhan);const w=this.nhanChu.displayWidth+6,h=10;
        this.nhanNen.clear().fillStyle(0x3d2a3c,.93).fillRect(-w/2+1,-h/2,w-2,h).fillRect(-w/2,-h/2+1,w,h-2).fillTriangle(-2.5,h/2-.2,2.5,h/2-.2,0,h/2+2.6);
      }
    }
    this.nhan.setVisible(!!g);if(g)this.nhan.setPosition(g.o.x,g.o.y-(g.cao??25)+Math.sin(this.time.now/280)*.8);
  }

  sangCanh(ten,d){
    if(this.chuyen)return;this.chuyen=true;am('cua');this.nc.di(0,0);this.buongCan();
    this.cameras.main.fadeOut(260,61,42,60);this.cameras.main.once('camerafadeoutcomplete',()=>this.scene.start(ten,d));
  }
  // Đi ngủ: sang ngày, lưu, thức dậy cạnh giường trong tiệm
  nguDi(cau=''){
    if(this.chuyen)return;this.chuyen=true;this.nc.di(0,0);this.buongCan();UI.dong();
    UI.chuyenNgay(()=>{ngayMoi();this.scene.start('trong',{o:'day',tin:cau+S.tin})});
  }

  update(t,ms){
    const dt=Math.min(.05,ms/1000),dung=this.chuyen||UI.dangMo();
    if(dung){this.nc.di(0,0);this.nhan.setVisible(false);if(this.can)this.buongCan()}
    else{
      const [x,y]=this.huongDi();this.nc.di(x*82,y*82);this.demBuoc=x||y?(this.demBuoc||0)+dt:0;
      if(this.demBuoc>.27){this.demBuoc=0;this.bui.emitParticleAt(this.nc.x,this.nc.y-1,2);am('buoc')}
      S.gio+=dt*PHUT_NGAY/GIAY_NGAY;const p=Math.floor(S.gio/10);if(p!==this.phutCu){this.phutCu=p;UI.hud()}
      if(gioGame()>=22&&!S.nhacNgu){S.nhacNgu=1;UI.baoNho('22 giờ rồi. Về tiệm hoa ngủ thôi!')}
      this.timGan();
            if(S.gio>=PHUT_NGAY)this.nguDi('Khuya quá, bạn ngủ gục lúc nào không hay.\n');
    }
    this.nhinTheo(giam?1:1-Math.exp(-dt*9));this.veAnhSang(t);if(this.roi)this.datVungRoi();
    const ngay=gioGame()<18.5&&S.thoi!=='mua';this.buom.forEach(b=>b.setVisible(ngay));
    this.lam(t,dt,dung);for(const p of PHAN)p.lam?.(this,t,dt,dung);
  }
}
