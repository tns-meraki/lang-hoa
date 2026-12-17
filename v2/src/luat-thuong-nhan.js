// Luật thương nhân Zara, không dính tới Phaser hay DOM.
import {AO,DO,THU,THU_TRAI,GIA_THANBI} from './du-lieu.js';
import {S,gioGame} from './trang-thai.js';

// Có mặt ngày S.day%3===0 từ 8h đến 20h. S.tn={day,mua:{khóa:số đã mua trong lượt}}, khóa = 'thanbi' | 'ao:id' | 'nha:id' | 'thu:id' | 'trai:id'
export const coThuongNhan=()=>S.day%3===0&&gioGame()>=8&&gioGame()<20;
// 3 món của lượt: hạt thần bí + 2 món từ các nhóm còn hàng (cố gắng khác nhóm), chọn bằng bộ sinh số theo ngày nên mở lại game vẫn y như cũ. Món đã mua trong lượt vẫn tính là còn hàng để danh sách không đổi.
export function hangTn(day=S.day,tn=S.tn){
  let s=(day*48271+99991)%2147483646+1;const r=()=>(s=(s*16807)%2147483647)/2147483647;r();r();r();
  const da=tn.day===day?tn.mua:{},
    nhom=[['ao',Object.keys(AO).filter(k=>AO[k].gia>0&&(!S.coAo[k]||da['ao:'+k]))],['nha',Object.keys(DO).filter(k=>DO[k].tn&&(!S.mua[k]||da['nha:'+k]))],
      ['thu',Object.keys(THU).filter(k=>THU[k].la&&(!S.nuoi.includes(k)||da['thu:'+k]))],['trai',Object.keys(THU_TRAI)]].filter(g=>g[1].length),ra=['thanbi'];
  for(let n=0;n<2&&nhom.length;n++){const g=nhom[r()*nhom.length|0];ra.push(g[0]+':'+g[1].splice(r()*g[1].length|0,1)[0]);if(nhom.length>1||!g[1].length)nhom.splice(nhom.indexOf(g),1)}
  return ra;
}
export function infoTn(k){
  const [loai,id]=k.split(':'),i={loai,id};
  if(loai==='thanbi')return {...i,ten:'Hạt thần bí',mo:'Gieo ra loài hoa bất ngờ, có khi là loài siêu hiếm. Tối đa 5 hạt mỗi lượt.',gia:GIA_THANBI,max:5};
  if(loai==='ao')return {...i,ten:AO[id].ten,mo:'Trang phục mới, thay trong Tủ đồ ở tiệm hoa.',gia:AO[id].gia,max:1};
  if(loai==='nha')return {...i,ten:DO[id].ten,mo:DO[id].mo+' Tự đặt vào tiệm hoa.',gia:DO[id].gia,max:1};
  if(loai==='thu')return {...i,ten:THU[id].ten+' (thú lạ)',mo:THU[id].mo+' Mua xong là nhận nuôi ngay.',gia:THU[id].gia,max:1};
  const t=THU_TRAI[id];return {...i,ten:t.ten+' (con giống)',mo:`Nuôi ở trại sau vườn, cho ${t.sp.toLowerCase()}. Tối đa 2 con mỗi lượt.`,gia:t.giaMua,max:2};
}
// Giao món k (chưa trừ tiền: UI.cuaHang tự trừ khi hàm này không báo lỗi).
// ngoai = {themVat(loai)→bool, nuoiNgay(id)}. Trả {ok,ten} hoặc {loi}.
export function giaoTn(k,ngoai){
  if(!coThuongNhan()||!hangTn().includes(k))return {loi:'Thương nhân không bán món này.'};
  if(S.tn.day!==S.day)S.tn={day:S.day,mua:{}};
  const f=infoTn(k),n=S.tn.mua[k]||0;
  if(n>=f.max)return {loi:'Hết lượt mua món này.'};
  if(S.money<f.gia)return {loi:'Không đủ tiền.'};
  if(f.loai==='trai'){if(!S.trai)return {loi:'Cần mua đất sau vườn trước.'};if(!ngoai.themVat(f.id))return {loi:'Trại đầy rồi.'}}
  else if(f.loai==='thanbi')S.hat.thanbi=(S.hat.thanbi||0)+1;
  else if(f.loai==='ao')S.coAo[f.id]=1;
  else if(f.loai==='nha')S.mua[f.id]=1;
  else ngoai.nuoiNgay(f.id);
  S.tn.mua[k]=n+1;return {ok:true,ten:f.ten};
}

// Chỗ dựng trại (điểm ảnh, bản đồ làng), đã kiểm trên lớp "va": cỏ trống phía tây sân hồ.
// leu/tham/ruong/zara = chân vật; chan = [x,y,w,h] chặn đường của lều; vung = vùng bị ẩn hoa nhỏ, nấm.
export const CHO={leu:[146,184],chan:[131,172,28,12],tham:[146,198],ruong:[160,202],zara:[146,196],den:[[126,190],[168,206]],vung:[124,144,46,68]};
