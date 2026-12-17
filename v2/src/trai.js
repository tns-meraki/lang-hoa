// Cảnh trại nuôi sau vườn, cổng mua đất ở vườn, hàng cỏ khô và quầy bán sản phẩm.
export {themVat} from './luat-trai.js';
import {Canh,langThang} from './canh.js';
import {T,THU_TRAI,GIA_DAT,GIA_CO} from './du-lieu.js';
import {S} from './trang-thai.js';
import {PHAN,HANG,QUAY,SANG_NGAY} from './dau-noi.js';
import * as UI from './giao-dien.js';
import * as L from './luat-trai.js';
import {am} from './am-thanh.js';
import {Thu,diemRong,timBay} from './thu-cung.js';

const KHUNG=[165,186,379,330]; // vùng đi lại trong rào (điểm ảnh)
const SP=Object.keys(THU_TRAI); // thứ tự khung trong hinh/san-pham.png
const CHU_BIEN={font:'Agbalumo',dam:'400'},CHU_TEN={mau:'#3b2a3f',vien:'#f6ecd4'};
// chân dung: cắt vùng có con vật trong khung 48×40
const mat=loai=>{const c=THU_TRAI[loai].cao,y=Math.max(0,36-c-2),h=Math.min(40-y,c+6);return UI.hinh('vat-'+loai,8,y,32,h,60/Math.max(32,h))};

export class Trai extends Canh{
  constructor(){super('trai')}
  create(){
    const p=this.cache.tilemap.get('trai').data.layers.find(l=>l.name==='diem').objects.find(o=>o.name==='vao');
    this.dungCanh('trai',p.x,p.y,3);this.vatThu=[];this.themThu();
    this.dich.push({o:{x:272,y:300},r:36,nhan:'Trại còn trống',cao:20,an:()=>S.vat.length>0,
      lam:()=>UI.noi({ten:'Trại nuôi',cau:'Trại còn trống. Con giống gà, vịt, bò, heo, cừu do thương nhân bán khi ông ghé làng. Có con rồi thì mua cỏ khô ở Tiệm đồ dùng để cho ăn.',chon:[['Được',UI.dong]]})});
    UI.thanh(false);UI.hud();this.noiPhan();
    if(!S.daXem.trai){S.daXem.trai=1;this.time.delayedCall(450,()=>UI.noi({ten:'Trại nuôi',cau:'Cho vật nuôi ăn cỏ khô mỗi ngày, hôm sau sẽ có sản phẩm để nhặt. Mang về quầy tiệm hoa để bán.',chon:[['Đã hiểu',UI.dong]]}))}
  }
  themThu(){
    for(let i=this.vatThu.length;i<S.vat.length;i++){
      const v=S.vat[i],t=THU_TRAI[v.loai],s=this.themDi(new Thu(this,...diemRong(this,...KHUNG),'vat-'+v.loai));
      this.dich.push({o:s,r:24,nhan:()=>v.sp?`Nhặt ${t.sp.toLowerCase()}`:'Chăm '+v.ten,cao:t.cao+6,lam:()=>this.noiVat(i)});
      this.vatThu.push({s,ten:this.chu(0,0,v.ten,4,CHU_TEN),bb:this.bongBong(s,t.cao+14)});
    }
  }
  noiVat(i,cau,phu){
    const v=S.vat[i],t=THU_TRAI[v.loai],co=S.thucAnTrai,sp=t.sp.toLowerCase(),{s}=this.vatThu[i],tim=()=>timBay(this,s.x,s.y-t.cao);
    UI.noi({ten:v.ten,mat:mat(v.loai),tim:v.tc||0,cau:cau??(v.anHom?'Đã ăn no hôm nay.':'Đang đói bụng.'),
      phu:phu??`Cỏ khô trong kho: ${co} bao${v.sp?` · có ${sp} chờ nhặt`:''}${co<t.an&&!v.anHom?' · mua ở Tiệm đồ dùng':''}`,
      chon:[...v.sp?[[`Nhặt ${sp}${v.sp>1?' (loại tốt ×2)':''}`,()=>{const n=L.nhatSP(v);am('xu');this.noiVat(i,`Nhặt được ${n} ${sp}!`)}]]:[],
        [`Cho ăn (${t.an} bao cỏ)`,()=>{L.choAn(v);am('tim');tim();this.noiVat(i,`${v.ten} nhai cỏ ngon lành.`,'Thiện cảm +8')},v.anHom||co<t.an],
        ['Vuốt ve',()=>{L.vuotVe(v);am('tim');tim();this.noiVat(i,`${v.ten} dụi vào tay bạn.`,'Thiện cảm +3')},!!v.vv],['Thôi',UI.dong]]});
  }
  lam(t,dt,dung){
    if(!dung&&this.nc.x<this.diem['ve-vuon'].x)return this.sangCanh('vuon',{o:'trai'});
    this.themThu();
    this.vatThu.forEach(({s,ten,bb},i)=>{
      const v=S.vat[i];
      if(dung)s.di(0,0);else langThang(s,dt,THU_TRAI[v.loai].vt,()=>diemRong(this,...KHUNG));
      ten.setPosition(s.x,s.y+4).setDepth(4899);
      bb.dat(v.sp?this.textures.exists('san-pham')?{hinh:'san-pham',khung:SP.indexOf(v.loai)}:{chu:'!'}:null);bb.theo(t);
    });
  }
}

// ---------- cổng trại trong vườn: khu vườn đặt ở ô (9,10), cổng là 2 ô rào (26,16) và (26,17) ----------
const CX=26,CY=[16,17];
function moCong(canh,khoi){
  const {rao,va,duong}=canh.lop;
  for(const y of CY){rao.removeTileAt(CX,y);va.removeTileAt(CX,y)}
  rao.putTileAt(240,CX,CY[0]-1);rao.putTileAt(232,CX,CY[1]+1); // đầu mút rào hai bên cổng
  [[25,112],[26,112],[27,112],[28,113]].forEach(([x,g])=>duong.putTileAt(g,x,CY[1])); // kéo lối đá ra ngoài
  if(khoi)canh.bui.emitParticleAt((CX+.5)*T,(CY[1]+.5)*T,14);
}
function hoiMua(canh,bien){
  const du=S.money>=GIA_DAT;
  UI.noi({ten:'Đất sau vườn',cau:du?`Một mảnh đất trống sau vườn, đủ rộng dựng trại nuôi gà, vịt, bò, heo, cừu (con giống do thương nhân bán). Mua với giá ${GIA_DAT}k nhé?`:`Mảnh đất sau vườn giá ${GIA_DAT}k, bạn còn thiếu ${GIA_DAT-S.money}k.`,
    chon:du?[[`Mua đất (${GIA_DAT}k)`,()=>{
      if(!L.muaDat())return UI.dong();
      am('xu');UI.hud();bien.forEach(b=>b.destroy());moCong(canh,true);
      UI.noi({ten:'Đất sau vườn',cau:'Mảnh đất là của bạn rồi! Cổng bên phải vườn đã mở sang trại. Mua cỏ khô ở Tiệm đồ dùng để chăm vật nuôi nhé.',chon:[['Tuyệt quá!',UI.dong]]});
    }],['Để sau',UI.dong]]:[['Được',UI.dong]]});
}
PHAN.push({
  dung(canh){
    if(canh.scene.key!=='vuon')return;
    if(S.trai)return moCong(canh);
    const x=(CX-.5)*T,y=CY[0]*T-1,bien=[canh.add.image(x,y,'bang-vuon').setOrigin(.5,1).setDepth(y),
      canh.chu(x,y-23.5,'Đất bán',7,{...CHU_BIEN,mau:'#6e4a5c'}).setDepth(y+1),canh.chu(x,y-14.5,GIA_DAT+'k',8,{...CHU_BIEN,mau:'#b93d63'}).setDepth(y+1)];
    canh.dich.push({o:{x:CX*T-6,y:CY[1]*T+10},r:26,nhan:'Mua đất sau vườn',cao:26,an:()=>S.trai,lam:()=>hoiMua(canh,bien)});
  },
  lam(canh,t,dt,tinh){if(canh.scene.key==='vuon'&&S.trai&&!tinh&&canh.nc.x>(CX+1)*T)canh.sangCanh('trai')}
});

HANG.dung.push(()=>S.trai?{ten:'Cho trại nuôi',mon:[{hinh:UI.hinh('mang-co',0,0,32,16,1.5),ten:'Cỏ khô',mo:'Cho vật nuôi ở trại sau vườn, 1 bao mỗi lần',co:`Đang có ${S.thucAnTrai} bao`,
  nut:[1,5].map(n=>({t:`${n} bao ${n*GIA_CO}k`,gia:n*GIA_CO,lam:()=>{S.thucAnTrai+=n}}))}]}:null);
QUAY.push(()=>{
  const ds=L.dsSP();if(!ds.length)return null;const tien=L.tienSP();
  return {cau:'Sản phẩm trại: '+ds.map(k=>`${THU_TRAI[k].sp} ${S.sp[k]}`).join(' · ')+'.',
    chon:[[`Bán sản phẩm trại (${tien}k)`,()=>{L.banSP();am('xu');UI.hud();UI.dong();UI.baoNho(`Đã bán sản phẩm trại được ${tien}k.`)}]]};
});
SANG_NGAY.push(()=>{L.sangNgay();return ''});
