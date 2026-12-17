// Sổ hoa thần bí: hộp xem các loài đã nở từ hạt thần bí, mốc thưởng, và nút mở sổ trên HUD.
import {HOA,BST} from './du-lieu.js';
import {S} from './trang-thai.js';
import {am} from './am-thanh.js';
import * as UI from './giao-dien.js';
import {daTim,MOC_SO,xongSo,nhanQuaSo} from './so-hoa-luat.js';

const hinhHoa=f=>`<span style="--c:40px">${UI.hoa(f)}</span>`;
const o=f=>{
  const h=HOA[f],c=S.bst[f],sieu=h.sieu?' sieu':'';
  return c?`<div class="so-o${sieu}">${h.sieu?'<em class="the-sieu">Siêu hiếm</em>':''}${hinhHoa(f)}<b>${h.ten}</b><span>${h.y.split(' · ')[1]||h.y}</span><em>nở ×${c}</em></div>`
    :`<div class="so-o chua${sieu}">${h.sieu?'<em class="the-sieu">Siêu hiếm</em>':''}<span class="bong">${hinhHoa(f)}</span><b>???</b><span>${h.sieu?h.goi:'Chưa nở lần nào'}</span></div>`;
};

export function moSo(){
  const n=daTim(),m=MOC_SO[S.bstQua];
  UI.hop('Sổ hoa thần bí',`<p class="so-tien">Đã tìm ${n} / ${BST.length} loài${xongSo()?' · <b class="danh">Nhà sưu tập hoa</b>':''}</p>
   <ul class="so-moc">${MOC_SO.map((x,i)=>`<li class="${i<S.bstQua?'da':i===S.bstQua&&x.ok()?'duoc':''}">${x.t}${i<S.bstQua?' · Đã nhận':''}</li>`).join('')}</ul>
   ${m?`<button class="nut chinh so-nhan" data-g="qua" ${m.ok()?'':'disabled'}>Nhận thưởng</button>`:''}
   <div class="so-luoi">${BST.map(o).join('')}</div>`,
  {bam:g=>{if(g==='qua'&&nhanQuaSo()){am('xu');UI.hud();moSo()}}});
}

// nút mở sổ trên HUD (màn hình hẹp thì ẩn, vào Menu: xem huong-dan.js)
const nut=document.createElement('button');
nut.className='nut vuong chi-rong';nut.id='bSo';nut.setAttribute('aria-label','Sổ hoa thần bí');
nut.innerHTML=UI.hinh('nen-trong',48,28,16,19,1);
nut.onclick=()=>{if(!UI.dangMo())moSo()};
document.getElementById('hud').insertBefore(nut,document.getElementById('bNhac'));
