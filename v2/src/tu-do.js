// Tủ đồ: xem trước nhân vật, chọn Nam/Nữ và trang phục.
import {AO} from './du-lieu.js';
import {S} from './trang-thai.js';
import * as UI from './giao-dien.js';

const hinhAo=(g,k,z)=>UI.hinh(`ao-${g}-${k}`,0,0,16,20,z);

export function moTu(canh){
  const gioi=[['nam','Nam'],['nu','Nữ']];
  UI.hop('Tủ đồ',`<div class="tu-xem"><div class="tu-hinh khung">${hinhAo(S.gioi,S.ao,6)}</div>
    <div><p class="tu-ten">${AO[S.ao].ten}</p><div class="tu-gioi">${gioi.map(([k,t])=>`<button class="nut" data-g="gioi" data-v="${k}" aria-pressed="${S.gioi===k}">${t}</button>`).join('')}</div></div></div>
   <div class="tu-luoi">${Object.entries(AO).map(([k,a])=>{
     const co=S.coAo[k];
     return `<button class="mon ao" data-g="ao" data-v="${k}" aria-pressed="${S.ao===k}" ${co?'':'disabled'}>${hinhAo(S.gioi,k,3)}<b>${a.ten}</b>${co?'':`<small>${k==='cuoi'?'Nhận trong ngày cưới':'Thương nhân có bán'}</small>`}</button>`}).join('')}</div>`,
  {bam:(g,d)=>{
    if(g==='gioi')S.gioi=d.v;else if(g==='ao'&&S.coAo[d.v])S.ao=d.v;else return;
    canh.doiAo();moTu(canh);
  }});
}
