// Luật đơn hoa của dân làng, không dính tới Phaser hay DOM (để thử bằng node).
import {HOA,KHACH,IDS,THICH,DON_NHO} from './du-lieu.js';
import {S,gieo,tuoiLau} from './trang-thai.js';
import {SANG_NGAY} from './dau-noi.js';

export const HAN=4; // số ngày khách đợi sau khi nhận lời
export const chuong=id=>KHACH[id].chuyen[S.kh[id].res.length];
export const loiKhach=id=>{const c=chuong(id);if(!c)return '';return c.b&&S.kh[id].res[0]<2?c.b:c.v};
export const coNhiemVu=id=>KHACH[id].chuyen.length>0&&S.kh[id].res.length<2&&S.kh[id].next<=S.day&&!S.orders.some(o=>o.id===id);
export const donCua=id=>S.orders.find(o=>o.id===id);
export const donNho=id=>S.donNho.find(o=>o.id===id);
export const themTc=(id,d)=>{S.tc[id]=Math.max(0,Math.min(100,(S.tc[id]||0)+d))};
// Túi tiền của khách: đơn online (x) giữ nguyên, còn lại tăng dần theo ngày, tối đa gấp 3
export const nganSach=c=>c.x?c.tien:Math.round(c.tien*Math.min(3,1+(S.day-1)*.04)/5)*5;
export function xong(id,tim){themTc(id,tim*5);S.kh[id].res.push(tim);S.kh[id].next=S.day+2;S.orders=S.orders.filter(o=>o.id!==id)}
// Chấm bó hoa bo={loài:số bông}: 3 tim = hợp hẳn, 2 tim = tạm được, 1 tim = lệch ý
export function cham(c,bo,giay){
  const n=Object.values(bo).reduce((a,b)=>a+b,0),hop=c.hop.reduce((a,f)=>a+(bo[f]||0),0)/n;
  if(hop<.5||c.ky?.some(f=>bo[f]))return 1;
  return hop>=.8&&(!c.giay||c.giay===giay)?3:2;
}
// Thưởng thêm: [[lý do, tiền]]
export function thuong(c,bo,tim){
  const loai=Object.keys(bo).filter(f=>bo[f]),sieu=loai.find(f=>HOA[f].sieu&&tim>=2);
  if(tim<3)return sieu?[[`Có ${HOA[sieu].ten.toLowerCase()}, hoa siêu hiếm!`,30]]:[];
  const hiem=loai.find(f=>HOA[f].hiem&&c.hop.includes(f)),t=[['Khách rất vui',5]];
  if(loai.length>1&&loai.every(f=>c.hop.includes(f)))t.push(['Phối hoa khéo',10]);
  if(hiem)t.push([`Có ${HOA[hiem].ten.toLowerCase()}, loại hoa hiếm`,20]);
  if(sieu)t.push([`Có ${HOA[sieu].ten.toLowerCase()}, hoa siêu hiếm!`,30]);
  return t;
}

// 80%, tối đa 3 đơn mở; ai chưa có đơn nào và chưa có nhiệm vụ truyện mới đều có thể nhờ
function taoDonNho1(){
  if(S.donNho.length>=3||Math.random()<.2)return '';
  const ds=IDS.filter(i=>!donCua(i)&&!coNhiemVu(i)&&!donNho(i));if(!ds.length)return '';
  const id=gieo(ds),co=DON_NHO.filter(m=>m.hop.includes(THICH[id])),m=co.length&&Math.random()<.6?gieo(co):gieo(DON_NHO),ai=KHACH[gieo(IDS.filter(i=>i!==id))].ten,t=s=>s?.replaceAll('{ai}',ai);
  S.donNho.push({id,...m,v:t(m.v),tot:t(m.tot),duoc:t(m.duoc),te:t(m.te),han:S.day+2});
  return KHACH[id].ten;
}
export function taoDonNho(){
  const ten=[];for(let k=S.day>10&&Math.random()<.5?2:1;k>0;k--){const t=taoDonNho1();if(t)ten.push(t)}
  return ten.length?`${ten.join(' và ')} nhờ bạn gói một bó nhỏ.`:'';
}

// Chạy sau khi sang ngày (S.day đã tăng)
SANG_NGAY.push(()=>{
  S.noiHom={};S.tangHom={};const tin=[];
  const tre=S.orders.filter(o=>o.han<S.day).map(o=>o.id);tre.forEach(id=>xong(id,0));
  if(tre.length)tin.push(tre.map(i=>KHACH[i].ten).join(', ')+' đợi không được, đành tự đi mua chỗ khác.');
  const treN=S.donNho.filter(o=>o.han<S.day);
  if(treN.length){S.donNho=S.donNho.filter(o=>o.han>=S.day);treN.forEach(o=>themTc(o.id,-2));tin.push(treN.map(o=>KHACH[o.id].ten).join(', ')+' đã tự mua hoa chỗ khác.')}
  tin.push(taoDonNho());
  if(IDS.some(coNhiemVu))tin.push('Có người trong làng đang cần bạn (dấu ! trên đầu).');
  if(S.vo&&Math.random()<.5){
    const f=THICH[S.vo],t=KHACH[S.vo].ten;
    if(Math.random()<.5){S.stock[f].push(tuoiLau());tin.push(`${t} dậy sớm, cắm sẵn một bông ${HOA[f].ten.toLowerCase()} tươi ở quầy cho bạn.`)}
    else{S.money+=15;tin.push(`${t} dậy sớm bán giúp vài món lặt vặt, để lại 15k trên quầy.`)}
  }
  return tin.filter(Boolean).join('\n');
});
