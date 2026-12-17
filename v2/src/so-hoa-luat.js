// Luật sổ hoa thần bí, không dính DOM: S.bst={loài:số lần nở}, S.bstQua=số mốc đã nhận (theo thứ tự).
import {BST,THUONG} from './du-lieu.js';
import {S} from './trang-thai.js';

export const daTim=()=>BST.filter(f=>S.bst[f]).length;
export const MOC_SO=[
  {t:'Tìm đủ một nửa số loài: 100k',ok:()=>daTim()>=Math.ceil(BST.length/2),qua:()=>{S.money+=100}},
  {t:'Tìm đủ mọi loài thường và hiếm: 5 hạt thần bí',ok:()=>THUONG.every(f=>S.bst[f]),qua:()=>{S.hat.thanbi=(S.hat.thanbi||0)+5}},
  {t:'Tìm đủ toàn bộ: Bình hoa pha lê và danh hiệu Nhà sưu tập hoa',ok:()=>daTim()===BST.length,qua:()=>{S.mua.binhPhaLe=1}}];
export const xongSo=()=>S.bstQua>=MOC_SO.length;
// Nhận mốc kế tiếp nếu đủ điều kiện: trả mốc đó hoặc null
export function nhanQuaSo(){const m=MOC_SO[S.bstQua];if(!m?.ok())return null;m.qua();S.bstQua++;return m}
