// Đơn hoa và gói hoa: hộp gói hoa dùng chung cho dân làng và đơn online.
import {HOA,GIAY} from './du-lieu.js';
import {S,hoaCo,layHoa} from './trang-thai.js';
import {nganSach,cham} from './luat-don.js';
import * as UI from './giao-dien.js';
import {am} from './am-thanh.js';

export {themTc,nganSach,cham,thuong,donNho,coNhiemVu,donCua,chuong,loiKhach,xong,taoDonNho,HAN} from './luat-don.js';

const T=16,TOI_DA=9;
const IMG=typeof Image==='undefined'?null:Object.assign(new Image(),{src:'hinh/hoa.png'});

// Vẽ bó hoa lên canvas.bo trong hộp đang mở: giấy gói hình tam giác, hoa xòe quạt, nơ ở cổ
function veBo(bo,giay){
  const cv=document.querySelector('#hop canvas.bo');if(!cv)return;
  if(!IMG.complete)return void(IMG.onload=()=>veBo(bo,giay));
  cv.width=64;cv.height=72;const g=cv.getContext('2d'),w=GIAY[giay];g.imageSmoothingEnabled=false;
  g.fillStyle=w.d;g.beginPath();g.moveTo(32,70);g.lineTo(6,26);g.lineTo(58,26);g.fill();
  const ds=Object.entries(bo).flatMap(([f,n])=>Array(n).fill(f)),n=ds.length;
  ds.forEach((f,i)=>{
    const a=(i-(n-1)/2)*Math.min(.32,1.3/Math.max(1,n-1)),d=26+(i%2)*9,x=32+Math.sin(a)*d,y=54-Math.cos(a)*d;
    g.strokeStyle='#5d8f4a';g.beginPath();g.moveTo(32,56);g.lineTo(x,y+4);g.stroke();
    g.drawImage(IMG,HOA[f].cot*T,T,T,T,Math.round(x-8),Math.round(y-8),T,T);
  });
  g.fillStyle=w.c;g.beginPath();g.moveTo(32,71);g.lineTo(12,40);g.lineTo(32,47);g.lineTo(52,40);g.fill();
  g.fillStyle='#6e4a5c';g.fillRect(26,52,12,3);g.fillStyle='#c2456a';g.fillRect(27,52,10,2);
}

// moGoi({ten, cau, don:{hop,ky,n,tien,giay,x?,tot,duoc,te}, id?, khi({bo,giay,tim,tien})})
// Bấm "Giao hoa": trừ hoa khỏi kho rồi gọi khi(); khi trả HTML để hiện ở màn kết quả (không trả gì thì đóng hộp).
export function moGoi({ten,cau,don,khi}){
  const G={bo:{},giay:'nau'},ns=nganSach(don);
  const dem=()=>Object.values(G.bo).reduce((a,b)=>a+b,0),tong=()=>Object.entries(G.bo).reduce((a,[f,n])=>a+n*HOA[f].gia,0);
  const ve=()=>{
    const n=dem(),t=tong(),thieu=n<don.n?`Cần thêm ${don.n-n} bông`:t>ns?`Vượt ${t-ns}k so với túi tiền của khách`:'',kho=hoaCo().filter(f=>S.stock[f].length);
    UI.hop(ten,`<div class="goi"><div class="goi-xem"><canvas class="bo" width="64" height="72"></canvas></div><div>
      <p class="goi-cau">${cau}</p><small class="goi-cau">Cần ít nhất ${don.n} bông, tối đa ${ns}k.</small>
      ${kho.length?kho.map(f=>{const h=HOA[f],k=G.bo[f]||0,co=S.stock[f].length,sap=S.stock[f].filter(d=>d<=1).length;
        return `<div class="goi-dong"><span style="--c:32px">${UI.hoa(f)}</span><div><b>${h.ten}, ${h.gia}k</b><small>${h.y}<br>còn ${co-k} bông${sap?` · <em>${sap} sắp héo</em>`:''}</small></div>
          <div class="goi-dem"><button class="nut" data-g="bot" data-f="${f}" aria-label="Bớt ${h.ten}" ${k?'':'disabled'}>−</button><b>${k}</b><button class="nut" data-g="them" data-f="${f}" aria-label="Thêm ${h.ten}" ${k<co&&n<TOI_DA?'':'disabled'}>+</button></div></div>`}).join(''):'<p>Kho chưa có bông nào. Vào vườn hái rồi quay lại nhé.</p>'}
      <div class="goi-giay">${Object.entries(GIAY).map(([g,x])=>`<button class="nut${g===G.giay?' chinh':''}" data-g="giay" data-v="${g}" aria-pressed="${g===G.giay}"><i style="display:inline-block;width:12px;height:12px;background:${x.c};border:1px solid #0004;margin-right:6px"></i>${x.ten}</button>`).join('')}</div>
      <div class="goi-cuoi"><div><b>${t}k</b> / ${ns}k<br><small>${thieu||'Sẵn sàng giao'}</small></div><button class="nut chinh" data-g="giao" ${thieu?'disabled':''}>Giao hoa</button></div></div></div>`,
      {bam});
    veBo(G.bo,G.giay);
  };
  const bam=(g,d)=>{
    if(g==='them'||g==='bot'){G.bo[d.f]=(G.bo[d.f]||0)+(g==='them'?1:-1);return ve()}
    if(g==='giay'){G.giay=d.v;return ve()}
    if(g!=='giao')return;
    const bo=Object.fromEntries(Object.entries(G.bo).filter(([,n])=>n>0)),tien=tong(),giay=G.giay;
    if(!Object.keys(bo).length||dem()<don.n||tien>ns)return;
    const tim=cham(don,bo,giay);
    for(const f in bo)layHoa(f,bo[f]);
    const h=khi({bo,giay,tim,tien});UI.hud();
    if(typeof h!=='string')return UI.dongHopLon();
    UI.hop('Bó hoa đã giao',`<div class="goi goi-kq"><div class="goi-xem"><canvas class="bo" width="64" height="72"></canvas></div><div>${h}<p><button class="nut chinh" data-g="dong">Xong</button></p></div></div>`,{});
    veBo(bo,giay);am('xu');
  };
  ve();
}
