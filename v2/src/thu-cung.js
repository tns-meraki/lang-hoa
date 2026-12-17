// Thú cưng: lớp Thu (dùng chung với vật nuôi trại), thú hoang lang thang, thú nuôi đi theo, vuốt ve, cho ăn, nhận nuôi.
import * as Phaser from 'phaser';
import {T,THU,DO_AN,CA,CAU_THU} from './du-lieu.js';
import {S,gioGame,gieo} from './trang-thai.js';
import {PHAN,HANG,SANG_NGAY} from './dau-noi.js';
import {langThang,LECH} from './canh.js';
import * as UI from './giao-dien.js';
import {am} from './am-thanh.js';

const {Between}=Phaser.Math;

// Hình quay phải: khung 0-1 đứng, 2-5 đi, 6-7 ngồi, 8 ngủ (chỉ thú). Chân ở origin, thân va chạm nhỏ 8×5 ở chân.
export class Thu extends Phaser.Physics.Arcade.Sprite{
  constructor(canh,x,y,tex){
    super(canh,x,y,tex,0);canh.add.existing(this);canh.physics.add.existing(this);
    const vat=tex.startsWith('vat-'),[w,h,ox,oy]=vat?[48,40,24,36]:[32,24,16,22],a=canh.anims,f=(s,e)=>a.generateFrameNumbers(tex,{start:s,end:e});
    if(!a.exists(tex+'-di')){a.create({key:tex+'-di',frames:f(2,5),frameRate:8,repeat:-1});a.create({key:tex+'-dung',frames:f(0,1),frameRate:2,repeat:-1});if(!vat)a.create({key:tex+'-ngoi',frames:f(6,7),frameRate:2,repeat:-1})}
    this.setOrigin(ox/w,oy/h).setCollideWorldBounds(true);
    this.body.setSize(8,5).setOffset((w-8)/2,oy-5); // đối xứng quanh chân nên lật hình vẫn đúng chỗ
    this.anims.timeScale=.85+Math.random()*.3;this.nga=0;
  }
  hoat(k){const a=this.anims,key=`${this.texture.key}-${k}`;this.nga=0;if(a.currentAnim?.key!==key||!a.isPlaying)a.play({key,startFrame:Between(0,k==='di'?3:1)})}
  // vận tốc dx,dy; 0,0 là đứng
  di(dx,dy){this.setVelocity(dx,dy);if(dx)this.setFlipX(dx<0);this.hoat(dx||dy?'di':'dung')}
  ngoi(){this.setVelocity(0,0);this.hoat(this.scene.anims.exists(this.texture.key+'-ngoi')?'ngoi':'dung')}
  ngu(){this.setVelocity(0,0);if(!this.nga){this.nga=1;this.anims.stop();this.setFrame(this.texture.has(8)?8:0)}}
  preUpdate(t,d){super.preUpdate(t,d);this.setDepth(this.y)}
}

// Một điểm trống ngẫu nhiên trong hình chữ nhật (điểm ảnh)
export function diemRong(canh,x0,y0,x1,y1){
  for(let k=0;k<14;k++){const x=Between(x0,x1),y=Between(y0,y1);if(!canh.cung(x,y)&&!canh.cung(x,y-5))return [x,y]}
  return [(x0+x1)/2,(y0+y1)/2];
}
// Trái tim bay lên từ (x,y)
export function timBay(canh,x,y){
  const t=canh.textures.get('icon');t.has('tim')||t.add('tim',0,160,0,16,16);
  for(let k=0;k<3;k++){
    const h=canh.add.image(x+(k-1)*7,y,'icon','tim').setDepth(5100).setScale(.7).setAlpha(0);
    canh.tweens.add({targets:h,y:y-24-k*5,alpha:{from:1,to:0},delay:k*150,duration:950,ease:'Quad.out',onStart:()=>h.setAlpha(1),onComplete:()=>h.destroy()});
  }
}

// ---------- thú trong cảnh ----------
const NEM=[152,109],BONG=[120,118]; // chỗ nằm ổ nệm, chỗ chơi bóng trong tiệm
const memo={}; // chỗ thú hoang đang đứng ở làng, giữ giữa các lần vào cảnh
let E={}; // theo cảnh hiện tại: mã thú → {v,ten,z,hien,kep,yen}
const xa=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const co=(id,key)=>S.nuoi.includes(id)?!S.oNha[id]||key==='trong':key==='lang'&&!THU[id].la; // có mặt ở cảnh này không

function tao(canh,id,x,y){
  const t=THU[id],v=canh.themDi(new Thu(canh,x,y,'thu-'+id)),
    e=E[id]={v,hien:true,kep:0,yen:0,ten:canh.chu(0,0,t.ten,4,{mau:'#3b2a3f',vien:'#f6ecd4'}).setDepth(4899),z:canh.chu(0,0,'z',5,{mau:'#6e4a5c',vien:'#fff5e2'}).setVisible(false)};
  const kia=()=>canh.dich.some(d=>!d.thu&&!d.an?.()&&Math.hypot(d.o.x-canh.nc.x,d.o.y-canh.nc.y)<=d.r);
  canh.dich.push({thu:true,o:v,get r(){return S.nuoi.includes(id)?16:20},nhan:()=>'Vuốt ve '+t.ten,cao:22,lam:()=>noiThu(id),
    an:()=>!e.hien||S.nuoi.includes(id)&&(canh.scene.key==='vuon'||canh.nc.body.speed>1||kia())}); // thú nuôi chỉ hiện nút khi bạn đứng yên, không có nút khác, và không phải đang làm vườn
  return e;
}
// Chỗ đứng sau lưng người chơi khi vừa vào cảnh, con thứ k đứng xa hơn
function sauLung(canh,id){
  const {nc}=canh,[lx,ly]=LECH[nc.huong],k=S.nuoi.filter(i=>!S.oNha[i]).indexOf(id)+1;
  for(const [x,y] of [[nc.x-lx*14*k,nc.y-ly*14*k],[nc.x+14*k,nc.y+1],[nc.x-14*k,nc.y+1]])if(!canh.cung(x,y)&&!canh.cung(x,y-4))return [x,y];
  return [nc.x,nc.y-1];
}
function hien(e,b){e.hien=b;e.v.setVisible(b);e.v.body.enable=b;e.ten.setVisible(b);if(!b)e.z.setVisible(false)}

function veThu(canh,t,dt,tinh){
  const key=canh.scene.key,nc=canh.nc,h=gioGame(),dem=h>=21,theo=[];
  Object.keys(THU).forEach((id,k)=>{
    let e=E[id];
    if(!co(id,key)){if(e?.hien)hien(e,false);return}
    const nu=S.nuoi.includes(id),[a,b]=THU[id].o;
    if(!e){
      const p=!nu?memo[id]||[(a+.5)*T,(b+.9)*T]:key==='trong'?diemRong(canh,30,56,160,122):sauLung(canh,id);
      e=tao(canh,id,...p);
    }else if(!e.hien){hien(e,true);const p=nu&&key==='trong'?diemRong(canh,30,56,160,122):nu?sauLung(canh,id):memo[id];if(p)e.v.setPosition(...p)}
    const v=e.v;
    if(tinh){if(!v.nga)v.di(0,0)}
    else if(!nu){ // thú hoang
      if(dem&&(h>=22||k%2))v.ngu();
      else if(xa(nc,v)<22){v.di(0,0);v.setFlipX(nc.x<v.x)}
      else langThang(v,dt,dem?14:30,()=>canh.diemTrong((a+.5)*T,(b+.9)*T,4*T));
      memo[id]=[v.x,v.y];
    }else if(key==='trong'){ // thú nuôi ở tiệm: lang thang, nằm ổ nệm, chơi quanh bóng
      if(v.nghi>0&&xa(v,{x:NEM[0],y:NEM[1]})<6){v.nghi-=dt;v.ngu()}
      else langThang(v,dt,30,()=>S.mua.oNem&&Math.random()<.4?NEM:S.mua.bong&&Math.random()<.3?BONG:diemRong(canh,30,56,160,122),xa(v,{x:NEM[0],y:NEM[1]})<6?[8,13]:[1.5,5.5]);
    }else theo.push(e);
    if(v.nga){const f=(t/1200+k*.3)%1;e.z.setVisible(true).setPosition(v.x+7+f*3,v.y-16-f*8).setAlpha(1-f).setDepth(5100)}else e.z.setVisible(false);
    e.ten.setPosition(v.x,v.y+4);
  });
  // thú đi theo nối đuôi: con đầu bám người chơi, con sau bám con trước
  S.nuoi.map(i=>E[i]).filter(e=>theo.includes(e)).forEach((e,j,ds)=>{
    if(tinh)return;
    const v=e.v,L=j?ds[j-1].v:nc,dx=L.x-v.x,dy=L.y-v.y,d=Math.hypot(dx,dy),sp=d>40?96:76;
    if(d>90||e.kep>1.2){v.setPosition(...sauLung(canh,v.texture.key.slice(4)));e.kep=0;return}
    if(d<=14){e.kep=0;e.yen+=dt;if(e.yen>3&&nc.body.speed<1)v.ngoi();else v.di(0,0);return}
    e.yen=0;v.di(dx/d*sp,dy/d*sp);e.kep=v.body.speed<sp*.25?e.kep+dt:0;
  });
}
PHAN.push({dung(){E={}},lam:veThu});

// ---------- hộp thoại ----------
const mat=id=>UI.hinh('thu-'+id,4,0,24,24,2.4);
const tang=(id,d)=>{S.tcThu[id]=Math.max(0,Math.min(100,(S.tcThu[id]||0)+d))};
const noiThu=(id,cau,d=0)=>{ // d: thiện cảm vừa được cộng (hiện ở dòng phụ)
  const t=THU[id],nu=S.nuoi.includes(id);
  if(!S.vuotHom[id]){S.vuotHom[id]=1;tang(id,1);d++}
  const tc=S.tcThu[id]||0;
  UI.noi({ten:t.ten,mat:mat(id),tim:tc,cau:cau??gieo(CAU_THU[t.loai]).replace('{ten}',t.ten),
    phu:(d?`Thiện cảm +${d}. `:'')+(nu?S.oNha[id]?'Đang ở nhà, chờ bạn ghé tiệm.':'Đã theo bạn về tiệm hoa.':tc>=80?'Thân lắm rồi, nhận nuôi được đó!':`Thiện cảm ${tc}/80 để nhận nuôi`),
    chon:[['Cho ăn',()=>choAn(id)],...!nu&&tc>=80?[['Nhận nuôi',()=>nhanNuoi(id)]]:[],...nu?[[S.oNha[id]?'Đi theo mình':'Ở nhà nhé',()=>doiONha(id)]]:[],['Thôi',UI.dong]]});
};
function doiONha(id){
  const t=THU[id];
  if(S.oNha[id]){delete S.oNha[id];return noiThu(id,`${t.ten} vẫy đuôi, lon ton theo bạn.`)}
  S.oNha[id]=1;noiThu(id,`${t.ten} chạy về tiệm hoa, nằm chờ bạn.`);
}
function choAn(id){
  const t=THU[id],tim=S.tcThu[id]||0,xong=cau=>UI.noi({ten:t.ten,mat:mat(id),tim,cau,chon:[['Được',()=>noiThu(id)]]});
  if(S.anHom[id])return xong('No rồi, mai cho ăn tiếp nha.');
  const mon=[...Object.entries(DO_AN).filter(([k])=>S.doAn[k]>0).map(([k,a])=>({k,ca:0,n:S.doAn[k],ten:a.ten,d:a[t.loai]??a.cho,hinh:UI.hinh('do-an',Object.keys(DO_AN).indexOf(k)*16,0,16,16,3)})),
    ...Object.keys(CA).filter(l=>S.ca[l]>0).map(l=>({k:l,ca:1,n:S.ca[l],ten:CA[l].ten,d:l==='vang'?20:t.loai==='meo'?12:5,hinh:UI.hinh('ca',Object.keys(CA).indexOf(l)*16,0,16,16,3)}))];
  if(!mon.length)return xong('Bạn chưa có gì cho ăn. Mua đồ ăn ở tiệm thú cưng, hoặc câu cá giữ lại nhé.');
  UI.hop('Cho '+t.ten+' ăn',`<div class="luoi">${mon.map((m,i)=>`<div class="mon"><span class="anh">${m.hinh}</span><div><b>${m.ten}</b><small>Thiện cảm +${m.d}</small><small class="co">Đang có ${m.n}</small></div><div class="hang"><button class="nut" data-g="an" data-i="${i}">Cho ăn</button></div></div>`).join('')}</div>`,
    {bam:(g,d)=>{
      const m=mon[d.i];if(m.ca)S.ca[m.k]--;else S.doAn[m.k]--;
      tang(id,m.d);S.anHom[id]=1;am('tim');const v=E[id]?.v;if(v)timBay(v.scene,v.x,v.y-14);
      noiThu(id,`${t.ten} ăn ngon lành, mắt sáng rỡ.`,m.d);
    }});
}
function nhanNuoi(id){
  const t=THU[id];
  UI.noi({ten:t.ten,mat:mat(id),tim:S.tcThu[id]||0,cau:`Nhận nuôi ${t.ten} nhé? ${t.ten} sẽ đi theo bạn khắp làng, ra vườn và ở lại tiệm hoa.`,
    chon:[['Nhận nuôi',()=>{
      if(!S.nuoi.includes(id))S.nuoi.push(id);am('tim');
      UI.noi({ten:t.ten,mat:mat(id),tim:S.tcThu[id]||0,cau:`${t.ten} dụi đầu vào chân bạn, như muốn nói "về nhà thôi". Từ giờ ${t.ten} là của tiệm hoa rồi!`,chon:[['Tuyệt quá!',UI.dong]]});
    }],['Để sau',()=>noiThu(id)]]});
}

// Thương nhân bán thú lạ thì gọi hàm này
export function nuoiNgay(id){if(THU[id]&&!S.nuoi.includes(id)){S.nuoi.push(id);S.tcThu[id]=60}}

HANG.nha3.unshift(()=>({ten:'Đồ ăn',mon:Object.entries(DO_AN).map(([k,a],i)=>({hinh:UI.hinh('do-an',i*16,0,16,16,3),ten:a.ten,mo:`Chó +${a.cho} · Mèo +${a.meo} thiện cảm`,co:`Đang có ${S.doAn[k]||0}`,nut:[{t:`Mua ${a.gia}k`,gia:a.gia,lam:()=>{S.doAn[k]=(S.doAn[k]||0)+1}}]}))}));
SANG_NGAY.push(()=>{S.anHom={};S.vuotHom={};for(const k in memo)delete memo[k];return ''});
