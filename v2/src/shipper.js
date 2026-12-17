// Shipper hãng Grob và đơn online. Luật tiền ở luat-online.js.
// Pha trong ngày: 0 chưa tới, 1 ở làng (15h-18h nếu còn đơn online), 2 đã đi. Chạy theo giờ game ở mọi cảnh nên đổi cảnh không mất tiến độ.
import {S,gioGame} from './trang-thai.js';
import {PHAN,QUAY,CUOI_NGAY,SANG_NGAY} from './dau-noi.js';
import {NhanVat} from './canh.js';
import {am} from './am-thanh.js';
import {nganSach,moGoi} from './don-hang.js';
import * as UI from './giao-dien.js';
import {taoDonOnline,grobNhan,grobDi,DUONG_GROB} from './luat-online.js';

const TEN='Shipper hãng Grob',TOC=36,DICH=DUONG_GROB.at(-1);
const GROB={pha:0,i:1,x:0,y:0,huong:3,den:false};

function chay(dt){ // đi dọc đường tới chỗ đỗ
  if(GROB.den)return;
  const [tx,ty]=DUONG_GROB[GROB.i],dx=tx-GROB.x,dy=ty-GROB.y,r=Math.hypot(dx,dy),v=TOC*dt;
  if(r>v){GROB.x+=dx/r*v;GROB.y+=dy/r*v;GROB.huong=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);return}
  [GROB.x,GROB.y]=[tx,ty];if(GROB.i<DUONG_GROB.length-1)GROB.i++;else GROB.den=true;
}
function ngay(dt,dung){
  const h=gioGame();
  if(h<15){GROB.pha=0;return}
  if(h>=18){
    if(S.online.length){const t=grobDi();if(t){UI.baoNho(t);UI.hud()}}
    if(GROB.pha===1)GROB.pha=2;return;
  }
  if(GROB.pha===2)return;
  if(GROB.pha===0){if(!S.online.length)return;Object.assign(GROB,{pha:1,i:1,x:DUONG_GROB[0][0],y:DUONG_GROB[0][1],huong:3,den:false})}
  if(!dung)chay(dt);
}

function noiGrob(){
  const co=S.online.filter(o=>o.goi).length,mat='grob';
  if(!co)return UI.noi({ten:TEN,id:mat,cau:'Chưa có đơn nào gói xong hả? Tôi chờ tới 6 giờ chiều nha.'});
  UI.noi({ten:TEN,id:mat,cau:`Grob đây! Hàng nhẹ tay nha, khách đang chờ. Tiệm có ${co} đơn đã gói.`,chon:[
    ['Giao hàng',()=>{const [t,n]=grobNhan();if(!S.online.length)GROB.pha=2;am('xu');UI.hud();UI.noi({ten:TEN,id:mat,cau:`Nhận ${n} đơn, trả tiệm ${t}k. Chúc tiệm đắt khách nha!`})}],
    ['Để sau',UI.dong]]});
}

PHAN.push({
  dung(canh){
    if(canh.scene.key!=='lang')return;
    const v=new NhanVat(canh,GROB.x,GROB.y,'grob'),xe=canh.add.image(0,0,'xe-grob').setOrigin(.5,1),
      chan=[canh.themChan(DICH[0]-4,DICH[1]-4,8,4),canh.themChan(DICH[0]+16-7,DICH[1]+2-6,14,6)];
    const s=canh.grob={v,xe,chan,hien:null,chanDang:null};
    v.setVisible(false);v.bong.setVisible(false);xe.setVisible(false);
    canh.dich.push({o:v,r:24,cao:26,nhan:'Shipper Grob',lam:noiGrob,an:()=>!s.hien});
  },
  lam(canh,t,dt,dung){
    ngay(dt,dung);
    const s=canh.grob;if(!s||canh.scene.key!=='lang')return;
    const {v,xe}=s,hien=GROB.pha===1;
    if(hien!==s.hien){ // vừa tới hoặc vừa đi: đi thì mờ dần
      const dat=b=>{v.setVisible(b);v.bong.setVisible(b);xe.setVisible(b)};
      if(hien){canh.tweens.killTweensOf([v,xe,v.bong]);dat(true);[v,xe,v.bong].forEach(o=>o.setAlpha(1))}
      else if(s.hien){canh.tweens.add({targets:[v,xe,v.bong],alpha:0,duration:700,onComplete:()=>dat(false)})}
      s.hien=hien;
    }
    if(!hien)return;
    const dang=GROB.den,[px,py]=[GROB.x,GROB.y];
    v.setPosition(px,py);
    if(!dang){ // đang chạy xe: xe nằm dưới chân
      xe.setPosition(px,py+1).setDepth(py-1);
      if(dung){v.anims.stop();v.setFrame(GROB.huong)}else v.anims.play(`nv-grob-${GROB.huong}`,true);
    }else{ // đỗ xe bên cạnh
      xe.setPosition(DICH[0]+16,DICH[1]+2).setDepth(DICH[1]+2);v.anims.stop();
      Math.hypot(canh.nc.x-px,canh.nc.y-py)<56?v.nhin(canh.nc):v.setFrame(v.huong=0);
    }
    if(s.chanDang!==dang){s.chanDang=dang;s.chan.forEach(z=>{z.setActive(dang);z.body.enable=dang})}
  }
});
CUOI_NGAY.push(()=>{const t=grobDi();GROB.pha=2;return t});
SANG_NGAY.push(()=>{GROB.pha=0;return taoDonOnline(nganSach)});

// Quầy tiệm: liệt kê đơn online và gói từng đơn
QUAY.push(()=>{
  if(!S.online.length)return null;
  const mo=o=>`${o.ma} ${o.ten.replace('Khách online · ','')} ${o.goi?'đã gói':`chưa gói, ${o.n}+ bông, tối đa ${o.tien}k`}`;
  return {cau:`Đơn online (shipper Grob lấy lúc 15:00 - 18:00): ${S.online.map(mo).join('; ')}.`,
    chon:S.online.filter(o=>!o.goi).map(o=>[`Gói đơn online ${o.ma}`,()=>{
      UI.dong();moGoi({ten:o.ten,cau:o.v,don:o,khi:({bo,giay,tim,tien})=>{o.goi={bo,giay,tim,tien};UI.baoNho('Đã gói xong, chờ shipper Grob tới lấy.')}});
    }])};
});
