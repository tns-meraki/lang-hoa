// Luật trại nuôi, không dính Phaser hay DOM. Vật nuôi: S.vat=[{loai,ten,tc,anHom,sp,vv}].
import {THU_TRAI,MAX_VAT,GIA_DAT} from './du-lieu.js';
import {S} from './trang-thai.js';

export const tang=(v,d)=>{v.tc=Math.max(0,Math.min(100,(v.tc||0)+d))};
export const themVat=loai=>{if(!S.trai||!THU_TRAI[loai]||S.vat.length>=MAX_VAT)return false;S.vat.push({loai,ten:THU_TRAI[loai].ten,tc:0,anHom:0,sp:0});return true};
export const muaDat=()=>{if(S.trai||S.money<GIA_DAT)return false;S.money-=GIA_DAT;S.trai=true;return true};
export const choAn=v=>{const a=THU_TRAI[v.loai].an;if(v.anHom||S.thucAnTrai<a)return false;S.thucAnTrai-=a;v.anHom=1;tang(v,8);return true};
export const vuotVe=v=>{if(v.vv)return false;v.vv=1;tang(v,3);return true};
// Nhặt sản phẩm của v: trả số cái nhặt được (sp 2 = loại tốt, gấp đôi)
export const nhatSP=v=>{const n=v.sp||0;if(n){S.sp[v.loai]=(S.sp[v.loai]||0)+n;v.sp=0}return n};
// Sang ngày (S.day đã tăng): hôm qua được cho ăn thì ra sản phẩm theo chu kỳ, thiện cảm từ 60 thì loại tốt
export const sangNgay=()=>{for(const v of S.vat){if(v.anHom&&(THU_TRAI[v.loai].ck===1||S.day%2===0))v.sp=Math.max(v.sp||0,v.tc>=60?2:1);v.anHom=0;v.vv=0}};
export const dsSP=()=>Object.keys(THU_TRAI).filter(k=>S.sp[k]>0);
export const tienSP=()=>dsSP().reduce((a,k)=>a+S.sp[k]*THU_TRAI[k].gia,0);
export const banSP=()=>{const t=tienSP();S.money+=t;S.sp={};return t};
