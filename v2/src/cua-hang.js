// Bốn cửa hàng trong làng. Tính năng khác thêm hàng qua HANG (dau-noi.js).
import {HOA,DO} from './du-lieu.js';
import {S,muaNay,hoaTrong} from './trang-thai.js';
import {HANG} from './dau-noi.js';
import * as UI from './giao-dien.js';

const TEN={hat:'Tiệm hạt giống',dung:'Tiệm đồ dùng',tri:'Tiệm trang trí',nha3:'Tiệm thú cưng'};
export const moTiem=id=>UI.cuaHang(TEN[id],()=>HANG[id].map(f=>f()));

// Món mua một lần trong DO
export const monDo=k=>({hinh:hinhDo(k),ten:DO[k].ten,mo:DO[k].mo,da:!!S.mua[k],nut:[{t:`Mua ${DO[k].gia}k`,gia:DO[k].gia,lam:()=>{S.mua[k]=1}}]});
// Hình món đồ: nội thất có hình riêng (cắt giữa khung 48×40), còn lại dùng hình trong HINH
const HINH={binh:()=>UI.hinh('noi-binhDong',0,20,16,16),can:()=>UI.hinh('nv-finn',0,0,16,16),mai:()=>UI.hinh('g-rao',16,48,16,16),phan:()=>UI.hinh('nho-70',0,0,16,16),tu:()=>UI.hinh('noi-ke',0,20,16,16),
  bang:()=>UI.hinh('ngoai-bang',0,0,20,14,2.4),cay:()=>UI.hinh('noi-chauSenDa',0,20,16,16),den:()=>UI.hinh('ngoai-den',4,8,12,18,2.6),chuong:()=>UI.hinh('ngoai-chuong',40,6,16,16),meo:()=>UI.hinh('ngoai-meo',0,4,16,18,2.6)};
const RONG={tham:32,thamBaTu:32,banTra:48};
export const hinhDo=k=>{if(!DO[k].o)return HINH[k]?.()||'';const w=RONG[k]||16;return w>16?UI.hinh('noi-'+k,0,18,w,20,48/w):UI.hinh('noi-'+k,0,4,16,32,1.5)};
const loc=(loai,ten)=>()=>({ten,mon:Object.keys(DO).filter(k=>DO[k].loai===loai&&!DO[k].tn).map(monDo)});

HANG.hat.push(
  ()=>({mon:hoaTrong().map(f=>{const h=HOA[f],nut=n=>({t:`${n} hạt ${h.hat*n}k`,gia:h.hat*n,lam:()=>{S.hat[f]=(S.hat[f]||0)+n}});
    return {hinh:UI.hoa(f,0),ten:h.ten,mo:`Nở sau ${h.ngay} ngày${muaNay().hoa.includes(f)?' · đúng mùa':''}`,co:`Đang có ${S.hat[f]||0} hạt`,nut:[nut(1),nut(5)]}})}),
  ()=>({ten:'Giống hiếm, mua một lần để mở',mon:Object.keys(HOA).filter(f=>HOA[f].hiem&&!S.mua[f]).map(f=>({hinh:UI.hoa(f),ten:HOA[f].ten,mo:HOA[f].y.split(' · ')[1],nut:[{t:`Mở ${HOA[f].hiem}k`,gia:HOA[f].hiem,lam:()=>{S.mua[f]=1}}]}))}));
HANG.dung.push(loc('dung'));
HANG.tri.push(loc('tri','Trước cửa tiệm'),loc('nha','Trong tiệm hoa'));
HANG.nha3.push(loc('thu','Đồ chơi, đặt trong tiệm hoa'));
