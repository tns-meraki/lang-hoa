// Cảnh vườn: trồng, tưới, hái, mở thêm đất.
import * as Phaser from 'phaser';
import {Canh,LECH} from './canh.js';
import {T,MANH,HOA} from './du-lieu.js';
import {S,lamO,viecO,manhCua,giaiDoan,daNo,giaManh,moManh} from './trang-thai.js';
import * as UI from './giao-dien.js';
import {am} from './am-thanh.js';

const X=9,Y=10; // góc khu vườn 18×14 trong bản đồ vuon.tmj
const oSo=k=>k.split(',').map(Number);
const CHU_BIEN={font:'Agbalumo',dam:'400'},CHU_NOI={mau:'#fff5e2',vien:'#3d2a3c'};

export class Vuon extends Canh{
  constructor(){super('vuon');this.chonHat=true}
  create(d){
    Object.assign(this,{keo:null,tro:null,cay:{},che:[]});
    const v=this.cache.tilemap.get('vuon').data.layers.find(l=>l.name==='diem').objects.find(o=>o.name==='vao');
    if(d.o==='trai')this.dungCanh('vuon',(X+16)*T,(Y+7.8)*T,2);else this.dungCanh('vuon',v.x,v.y,1);
    this.oVien=this.add.graphics().setDepth(4950);
    this.giot=this.add.particles(0,0,'cham',{emitting:false,lifespan:420,speedX:{min:-16,max:16},speedY:{min:-34,max:-8},gravityY:150,scale:{start:.45,end:.15},tint:[0x8fd0f2,0xc4e9fb,0x5fb0e0]}).setDepth(4500);
    this.lap=this.add.particles(0,0,'cham',{emitting:false,lifespan:650,speed:{min:14,max:38},scale:{start:.5,end:0},rotate:{start:0,end:180},tint:[0xffe08a,0xffffff,0xf7b6c8]}).setDepth(4500);
    this.luoi=this.add.graphics().setDepth(-5);for(const k in S.o)this.veCay(k);
    MANH.forEach((_,m)=>{if(m>=S.mo)this.cheManh(m);else this.keLuoi(m)});
    this.buomBay(6,X*T,Y*T,18*T,13*T);UI.thanh(true);UI.hud();this.noiPhan();
    if(!S.daXem.vuon){S.daXem.vuon=1;this.time.delayedCall(450,()=>UI.noi({ten:'Vườn sau nhà',cau:'Chọn hạt ở thanh phía trên, rồi chạm vào ô đất để trồng, tưới và hái. Giữ và kéo để làm nhiều ô liền nhau.',chon:[['Đã hiểu',UI.dong]]}))}
  }
  tam(i,j){return [(X+i+.5)*T,(Y+j+1)*T]} // điểm giữa đáy ô

  // ---------- cây ----------
  veCay(k){
    const [x,y]=this.tam(...oSo(k)),p=S.o[k];let c=this.cay[k];
    if(!p){if(c){this.tweens.killTweensOf([c.hinh,c.am]);c.am.destroy();c.hoi?.destroy();c.hinh.destroy();delete this.cay[k]}return}
    c??=this.cay[k]={am:this.add.image(x,y-8,'g-dat',36).setDepth(-4).setTint(0x8a6a66),hinh:this.add.image(x,y-1,'hoa').setOrigin(.5,1).setDepth(y-1)};
    c.hinh.setFrame(`${p.an?2:HOA[p.f].cot}-${giaiDoan(p)}`);c.am.setAlpha(p.wet?.75:0); // hạt thần bí (an) mượn hình cúc họa mi để không lộ
    if(p.an)c.hoi??=this.chu(x+5,y-4,'?',6,CHU_NOI).setDepth(y);
    if(daNo(p))this.tweens.add({targets:c.hinh,angle:{from:-2.5,to:2.5},duration:1800+Math.random()*700,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    return c;
  }

  // ---------- mảnh chưa mở: cỏ dại phủ, mảnh kế tiếp có biển giá ----------
  hienDat(m,b){const [x,y]=MANH[m];this.lop.dat.forEachTile(t=>t.setVisible(b),this,X+x,Y+y,4,4)}
  keLuoi(m){ // kẻ mờ ranh từng ô
    const [a,b]=MANH[m].map((v,i)=>(v+(i?Y:X))*T);this.luoi.lineStyle(1,0x5a3a2e,.16);
    for(let k=1;k<4;k++)this.luoi.lineBetween(a+k*T,b+2,a+k*T,b+4*T-2).lineBetween(a+2,b+k*T,a+4*T-2,b+k*T);
  }
  cheManh(m){
    this.hienDat(m,false);
    const [a,b]=MANH[m].map((v,i)=>(v+(i?Y:X))*T),rd=new Phaser.Math.RandomDataGenerator(['manh'+m]);
    const ds=[];
    for(let k=0;k<15;k++){const x=a+rd.between(7,57),y=b+rd.between(12,63);ds.push(this.add.image(x,y,rd.pick(['bui0','bui1','nho-70','nho-80','nho-81','nho-61','nho-42'])).setOrigin(.5,1).setDepth(y))}
    if(m===S.mo){
      const x=a+2*T,y=b+3*T;
      ds.push(this.add.image(x,y,'bang-vuon').setOrigin(.5,1).setDepth(y+40),this.chu(x,y-23.5,'Đất trống',7,{...CHU_BIEN,mau:'#6e4a5c'}).setDepth(y+41),this.chu(x,y-14.5,giaManh()+'k',8,{...CHU_BIEN,mau:'#b93d63'}).setDepth(y+41));
    }
    this.che[m]=ds;
  }
  hoiMo(m){
    if(m!==S.mo)return UI.baoNho('Mở lần lượt từng mảnh nhé, mảnh có biển giá trước.');
    const g=giaManh(),du=S.money>=g;
    UI.noi({ten:'Mở rộng vườn',cau:du?`Dọn cỏ và mở mảnh đất này với giá ${g}k?`:`Mảnh này giá ${g}k, bạn còn thiếu ${g-S.money}k.`,chon:du?[[`Mở (${g}k)`,()=>{UI.dong();if(moManh())this.donManh(m)}],['Để sau',UI.dong]]:[['Được',UI.dong]]});
  }
  donManh(m){
    am('xu');UI.hud();const [a,b]=MANH[m];this.hienDat(m,true);this.keLuoi(m);
    this.che[m].forEach((v,k)=>this.tweens.add({targets:v,alpha:0,scaleY:0,delay:k*28,duration:240,onComplete:()=>v.destroy()}));
    this.lap.emitParticleAt((X+a+2)*T,(Y+b+2)*T,36);
    if(S.mo<MANH.length){this.che[S.mo].forEach(v=>v.destroy());this.cheManh(S.mo)}
  }

  // ---------- làm vườn. chi: chỉ làm đúng việc này (khi đang kéo) ----------
  lamViec(i,j,chi){
    const v=viecO(i,j);if(!v||chi&&v!==chi)return null;
    if(v==='mo'){this.hoiMo(manhCua(i,j));return v}
    const r=lamO(i,j);if(r.loi){am('loi');UI.baoNho(r.loi);return null}
    for(const k of r.o){
      const [x,y]=this.tam(...oSo(k)),c=this.veCay(k);
      if(v==='hai')this.haiHoa(r.f,x,y);
      if(v==='trong'){c.hinh.setScale(1,.1);this.tweens.add({targets:c.hinh,scaleY:1,duration:340,ease:'Back.out'});this.bui.emitParticleAt(x,y-5,7)}
      if(v==='tuoi'){this.giot.emitParticleAt(x,y-10,9);this.tweens.add({targets:c.am,alpha:{from:0,to:.75},duration:260});this.tweens.add({targets:c.hinh,scaleX:{from:1.15,to:1},scaleY:{from:.85,to:1},duration:280,ease:'Back.out'})}
    }
    am({trong:'trong',tuoi:'nuoc',hai:'hai'}[v]);UI.thanh();return v;
  }
  haiHoa(f,x,y){
    const b=this.add.image(x,y-12,'hoa',HOA[f].cot+'-dau').setDepth(5100),t=this.chu(x,y-22,'+1',7,CHU_NOI).setDepth(5101);
    this.lap.emitParticleAt(x,y-14,10);
    this.tweens.chain({targets:b,tweens:[{y:y-34,scale:1.35,duration:260,ease:'Back.out'},{y:y-46,alpha:0,scale:.6,duration:260,ease:'Quad.in'}],onComplete:()=>b.destroy()});
    this.tweens.add({targets:t,y:y-38,alpha:0,duration:850,ease:'Quad.in',onComplete:()=>t.destroy()});
  }

  // ---------- chạm, kéo ----------
  oCua(p){const [x,y]=this.toaDo(p);return [Math.floor(x/T)-X,Math.floor(y/T)-Y]}
  chamXuong(p){
    const o=this.oCua(p);if(manhCua(...o)<0)return false;
    const v=this.lamViec(...o);this.keo=v&&v!=='mo'?{id:p.id,v}:null;return true;
  }
  chamDi(p){
    if(!p.wasTouch)this.tro=this.oCua(p);
    if(this.keo?.id===p.id&&p.isDown&&!UI.dangMo())this.lamViec(...this.oCua(p),this.keo.v);
  }
  chamLen(p){if(this.keo?.id===p.id)this.keo=null}
  truoc(){const [lx,ly]=LECH[this.nc.huong];return [Math.floor((this.nc.x+lx*11)/T)-X,Math.floor((this.nc.y-3+ly*11)/T)-Y]}
  bamKhong(){this.lamViec(...this.truoc())}

  lam(t,dt,dung){
    const g=this.oVien.clear();if(dung)return;
    if(this.nc.y>this.diem['ve-lang'].y)return this.sangCanh('lang',{o:'vuon'});
    // khung chọn ô: theo chuột nếu đang trỏ vào đất, nếu không thì ô trước mặt
    if(this.nc.body.velocity.length())this.tro=null;
    const truoc=this.truoc(),o=this.tro&&manhCua(...this.tro)>=0?this.tro:truoc,v=viecO(...o);
    UI.sangA(!!viecO(...truoc));if(manhCua(...o)<0||v==='mo')return;
    const n=1+(Math.sin(t/240)+1)*.4,a=(X+o[0])*T+n-.5,b=(Y+o[1])*T+n-.5,w=T-n*2+1,k=4;
    g.lineStyle(1,0xfff5e2,v?.95:.4);
    for(const [x,y,sx,sy] of [[a,b,1,1],[a+w,b,-1,1],[a,b+w,1,-1],[a+w,b+w,-1,-1]])g.beginPath().moveTo(x+sx*k,y).lineTo(x,y).lineTo(x,y+sy*k).strokePath();
  }
}
