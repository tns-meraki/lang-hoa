// Hướng dẫn theo từng cảnh, nút ? và nút Menu trên HUD (màn hình hẹp gom sổ, hướng dẫn, nhạc, loa vào Menu).
import {S} from './trang-thai.js';
import {PHAN} from './dau-noi.js';
import * as UI from './giao-dien.js';
import {moSo} from './so-hoa.js';

const dk=()=>UI.camUng?'Chạm và kéo ở bất kỳ đâu để đi, bấm nút A để tương tác.':'Đi bằng phím mũi tên hoặc WASD, tương tác bằng phím E hoặc phím cách.';
const HD={
  lang:{ten:'Làng hoa',muc:()=>[['Di chuyển',dk()],
    ['Dân làng','Dấu ! trên đầu là người cần giúp. Trò chuyện với họ, mỗi ngày tặng hoa để tăng thiện cảm.'],
    ['Cửa hàng','Hạt giống, đồ dùng, trang trí và thú cưng đều có tiệm riêng quanh hồ. Cần câu mua ở Tiệm đồ dùng, ra hồ để câu cá.'],
    ['Thương nhân','Ghé gần hồ mỗi 3 ngày, bán đồ hiếm và trang phục.'],
    ['Shipper','Đơn online gói ở quầy trong tiệm hoa. Shipper hãng Grob tới lấy hàng lúc 15:00 đến 18:00.'],
    ['Nghỉ ngơi','Về tiệm hoa, lên giường để ngủ. Game chỉ được lưu mỗi khi bạn ngủ.']]},
  vuon:{ten:'Vườn sau nhà',muc:()=>[['Di chuyển',dk()],
    ['Trồng hoa','Chọn hạt ở thanh phía trên'+(UI.camUng?'':' (hoặc phím 1 đến 9)')+'. Chạm vào ô đất để trồng, tưới và hái; kéo để làm nhiều ô liền nhau.'],
    ['Đất sau vườn','Cổng rào bên phải dẫn sang đất sau vườn (mua 250k) để nuôi gà, bò...'],
    ['Về làng','Đi ra cổng phía dưới.']]},
  trong:{ten:'Tiệm hoa',muc:()=>[['Di chuyển',dk()],
    ['Giường','Ngủ để sang ngày mới và lưu game.'],
    ['Quầy','Xem kho hoa, gói đơn online, bán cá và sản phẩm trại.'],
    ['Tủ đồ','Thay trang phục cho nhân vật.'],
    ['Sổ hoa thần bí','Ghi lại các loài hoa đã nở từ hạt thần bí, có thưởng khi tìm đủ.'],
    ['Thú cưng','Thú nuôi có thể ở lại tiệm thay vì đi theo bạn.']]},
  trai:{ten:'Trại sau vườn',muc:()=>[['Di chuyển',dk()],
    ['Cho ăn','Mua cỏ khô ở Tiệm đồ dùng, cho con vật ăn mỗi ngày.'],
    ['Thu hoạch','Hôm sau sẽ có sản phẩm để nhặt, rồi bán ở quầy tiệm hoa.']]}};
const GHI_CONG='Hình: Sprout Lands của Cup Nooble · Tiny Garden của kathychow · Ninja Adventure của pixel-boy';

let hien='lang'; // cảnh đang chơi, để nút ? biết hiện trang nào
export function moHuongDan(k=hien){
  const h=HD[k]||HD.lang;
  UI.hop('Hướng dẫn: '+h.ten,h.muc().map(([t,c])=>`<h3>${t}</h3><p>${c}</p>`).join('')+`<button class="nut chinh hd-ok" data-g="dong">Đã hiểu</button><small class="hd-cong">${GHI_CONG}</small>`);
}

function moMenu(){
  const nhac=S.am.nhac,loa=S.am.sfx;
  UI.hop('Menu',`<div class="menu-ds">
    <button class="nut" data-g="so">Sổ hoa thần bí</button>
    <button class="nut" data-g="hd">Hướng dẫn</button>
    <button class="nut" data-g="nhac" aria-pressed="${!!nhac}">Nhạc nền: ${nhac?'bật':'tắt'}</button>
    <button class="nut" data-g="loa" aria-pressed="${!!loa}">Âm thanh: ${loa?'bật':'tắt'}</button></div>`,
  {bam:g=>{
    if(g==='so')moSo();else if(g==='hd')moHuongDan();
    else if(g==='nhac'||g==='loa'){document.getElementById(g==='nhac'?'bNhac':'bLoa').click();moMenu()}
  }});
}

const them=(id,cl,nhan,nd,f)=>{const b=document.createElement('button');b.className='nut vuong '+cl;b.id=id;b.setAttribute('aria-label',nhan);b.innerHTML=nd;b.onclick=()=>{if(!UI.dangMo())f()};document.getElementById('hud').insertBefore(b,document.getElementById('bNhac'))};
them('bHd','chi-rong','Hướng dẫn','?',()=>moHuongDan());
them('bMenu','chi-hep','Menu','<i class="ham"></i>',moMenu);

// Tự hiện lần đầu vào tiệm hoa và trại; vườn tự xử lý, làng thì không hiện
PHAN.push({dung(c){
  const k=c.scene.key;hien=k;
  if(!['trong','trai'].includes(k)||S.daXem[k])return;
  const ev=c.time.addEvent({delay:700,loop:true,callback:()=>{
    if(c.chuyen)return ev.remove();if(UI.dangMo())return;
    ev.remove();S.daXem[k]=1;moHuongDan(k);
  }});
}});
