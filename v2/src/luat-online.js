// Luật đơn online và shipper Grob, không dính tới Phaser hay DOM.
import {MAU_ONL,HO_ONL,TEN_ONL} from './du-lieu.js';
import {S} from './trang-thai.js';

// Đơn online hôm nay (gọi sau khi sang ngày). nganSach(mẫu) trả ngân sách đã nhân theo ngày.
export function taoDonOnline(nganSach,r=Math.random){
  if(S.day<3)return '';
  const n=Math.min(3,1+(r()<Math.min(.7,S.day*.03)?1:0)+(r()<Math.min(.5,(S.day-8)*.03)?1:0));
  for(let k=0;k<n;k++){const m=MAU_ONL[r()*MAU_ONL.length|0];
    S.online.push({ma:'G'+String(S.day%10)+(k+1)+(r()*90+10|0),ten:`Khách online · ${HO_ONL[r()*HO_ONL.length|0]} ${TEN_ONL[r()*TEN_ONL.length|0]}`,...m,tien:nganSach(m),x:1,goi:null})}
  return `Có ${n} đơn online mới (xem ở quầy tiệm).`;
}
// Tiền trả cho một đơn đã gói: 3 tim +10k, 1 tim còn 80%
export const tienDon=o=>o.goi.tim===3?o.goi.tien+10:o.goi.tim===1?Math.round(o.goi.tien*.8):o.goi.tien;
// Giao mọi đơn đã gói: trả [tiền, số đơn]
export function grobNhan(){
  const ds=S.online.filter(o=>o.goi),t=ds.reduce((a,o)=>a+tienDon(o),0);
  S.money+=t;S.online=S.online.filter(o=>!o.goi);return [t,ds.length];
}
// Hết giờ: lấy đơn đã gói, hủy đơn chưa gói. Trả câu báo tin ('' nếu không có đơn)
export function grobDi(){
  const huy=S.online.filter(o=>!o.goi).length,[t,n]=grobNhan();S.online=[];
  return n||huy?`Shipper Grob đã đi.${n?` Lấy ${n} đơn online, +${t}k.`:''}${huy?` ${huy} đơn chưa gói bị hủy.`:''}`:'';
}
// Đường shipper đi (điểm ảnh, bản đồ làng): đầu trái đường ngang, dọc theo hàng 14 rồi lên cạnh cửa tiệm hoa. Điểm cuối là chỗ đỗ.
export const DUONG_GROB=[[8,222],[120,222],[120,138],[136,132]];
