// Giao diện HTML phủ trên canvas: HUD, hộp thoại, cửa hàng, thanh hạt, màn hình chính.
import {HOA} from './du-lieu.js';
import {S,coLuu,chuGio,gioGame,muaNay,tenTroi,thanhHat,tenHat} from './trang-thai.js';
import {am,nhac} from './am-thanh.js';
const $=id=>document.getElementById(id);
const IC={xu:0,nang:1,may:2,mua:3,gat:4,tuyet:5,trang:6,loa:7,tat:8};
export const camUng=matchMedia('(pointer:coarse)').matches;
// Hình trong HTML: hoa (y=0 gói hạt, y=1 bông), hoặc cắt một khung w×h tại (x,y) của hinh/<ten>.png phóng to k lần
export const hoa=(f,y=1)=>`<i class="hoa" style="--x:${HOA[f].cot};--y:${y}"></i>`;
export const hinh=(ten,x,y,w,h,k=3)=>`<i class="cat" style="width:${w*k}px;height:${h*k}px"><img src="hinh/${ten}.png" alt="" style="zoom:${k};margin:${-y}px 0 0 ${-x}px"></i>`;

// ---------- HUD ----------
export function hud(){
  const toi=gioGame()>=18.5;
  $('hTroi').style.setProperty('--i',toi&&S.thoi!=='mua'?IC.trang:tenTroi()==='Tuyết'?IC.tuyet:IC[S.thoi]);
  $('hNgay').textContent='Ngày '+S.day;$('hMua').textContent=`${muaNay().ten} · ${tenTroi()}`;
  $('hTien').textContent=S.money+'k';$('hGio').textContent=chuGio();
  $('bLoa').firstElementChild.style.setProperty('--i',S.am.sfx?IC.loa:IC.tat);
  $('bNhac').style.opacity=S.am.nhac?1:.6;$('bNhac').setAttribute('aria-pressed',!!S.am.nhac);
}
$('bLoa').onclick=()=>{S.am.sfx=!S.am.sfx;am('noi');hud()};
$('bNhac').onclick=()=>{S.am.nhac=!S.am.nhac;nhac();hud();baoNho(S.am.nhac?'Đã bật nhạc nền.':'Đã tắt nhạc nền.')};

let hBao;
export function baoNho(t){const b=$('bao');b.textContent=t;b.classList.add('mo');clearTimeout(hBao);hBao=setTimeout(()=>b.classList.remove('mo'),2600)}

// ---------- hộp thoại ----------
let hChu=0,xongChu=null;
export const dangMo=()=>!$('loi').hidden||$('hop').open||document.body.classList.contains('tieude')||$('ngay').classList.contains('mo');
export function dong(){clearInterval(hChu);xongChu=null;$('loi').hidden=true;if($('hop').open)$('hop').close();nutChoi()}
// noi({ten, id?, mat?, tim?, cau, phu?, chon:[[nhãn,hàm,tắt?]]})
// id: mã nhân vật để vẽ chân dung (hinh/nv-<id>.png), hoặc mat: HTML chân dung riêng. tim: điểm thiện cảm 0-100. phu: dòng nhỏ bên dưới.
export function noi({ten,id,mat,tim,cau,phu='',chon=[['Được',dong]]}){
  if($('hop').open)$('hop').close();
  clearInterval(hChu);$('loi').hidden=false;$('lTen').textContent=ten;$('lPhu').textContent=phu;
  $('lMat').hidden=!id&&!mat;if(mat||id)$('lMat').innerHTML=mat||`<i style="background-image:url(hinh/nv-${id}.png)"></i>`;
  if(tim!=null){const t=document.createElement('span');t.className='tim';t.setAttribute('aria-label',`Thiện cảm ${tim} trên 100`);t.innerHTML=`<i style="width:${tim}%"></i>`;$('lTen').append(t)}
  // chữ hiện dần; chữ chưa hiện vẫn chiếm chỗ nên khung không giật
  const p=$('lCau'),chu=[...cau];let n=0;
  const ve=()=>{p.textContent=chu.slice(0,n).join('');if(n<chu.length){const s=document.createElement('span');s.textContent=chu.slice(n).join('');p.append(s)}};
  xongChu=()=>{n=chu.length;ve();clearInterval(hChu);xongChu=null};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)xongChu();
  else{ve();hChu=setInterval(()=>{n+=2;ve();if(n%6===0)am('chu');if(n>=chu.length)xongChu?.()},28)}
  $('lChon').replaceChildren(...chon.map(([t,f,tat],i)=>{const b=document.createElement('button');b.className='nut'+(i?'':' chinh');b.textContent=t;b.disabled=!!tat;b.onclick=()=>{am('noi');f()};return b}));
  if(!camUng)$('lChon').querySelector('button:not(:disabled)')?.focus({preventScroll:true});
  nutChoi();
}
$('loi').addEventListener('click',e=>{if(!e.target.closest('button'))xongChu?.()});
// Phím E / nút A khi đang mở hộp: lần đầu hiện hết chữ, lần sau bấm nút chính
export function tiep(){
  if($('loi').hidden)return;
  if(xongChu)return xongChu();
  $('lChon').querySelector('button:not(:disabled)')?.click();
}

// ---------- nút cảm ứng ----------
export let choi=false;
export function nutChoi(){const an=!camUng||!choi||dangMo();$('nutA').hidden=an;if(an)$('can').hidden=true;$('thanh').hidden=!vuon||dangMo()}
export const sangA=b=>$('nutA').classList.toggle('sang',b);
export const khiBamA=f=>{$('nutA').onclick=f};
export function can(x,y,dx,dy){const c=$('can');c.hidden=x==null;if(x==null)return;c.style.left=x+'px';c.style.top=y+'px';c.firstElementChild.style.transform=`translate(${dx}px,${dy}px)`}

// ---------- thanh hạt ----------
let vuon=false;
export function thanh(mo=vuon){
  vuon=mo;nutChoi();if(!mo)return;
  const cuon=$('thanh').firstElementChild?.scrollLeft||0,mua=muaNay().hoa;
  $('thanh').innerHTML='<div>'+thanhHat().map(f=>`<button data-f="${f}" aria-pressed="${f===S.seed}" class="${S.hat[f]>0?'':'het'} ${mua.includes(f)?'mua':''}" aria-label="${tenHat(f)}: ${S.hat[f]||0} hạt${mua.includes(f)?', đúng mùa':''}" title="${tenHat(f)}${mua.includes(f)?' (đúng mùa, lớn nhanh hơn)':''}">${f==='thanbi'?'<b style="font-size:26px">?</b>':hoa(f)}<span>${S.hat[f]||0}</span></button>`).join('')+'</div>';
  $('thanh').firstElementChild.scrollLeft=cuon;
}
$('thanh').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;S.seed=b.dataset.f;am('noi');thanh()});
export function chonHat(n){const f=thanhHat()[n];if(f){S.seed=f;am('noi');thanh()}}
export function viTriO(f){const r=$('thanh').querySelector(`[data-f="${f}"]`)?.getBoundingClientRect();return r&&[r.x+r.width/2,r.y+r.height/2]}

// ---------- hộp lớn ----------
// hop(tiêu đề, html, {bam(g,data,nút), tien, dong}): nút có data-g="..." khi bấm gọi bam. Gọi lại hop để vẽ lại, vẫn giữ chỗ cuộn.
let bamHop=null,dongHop=null;
export function hop(ten,html,{bam,tien=false,dong:khiDong}={}){
  const h=$('hop'),cuon=h.querySelector('.cuon')?.scrollTop||0,mo=h.open;bamHop=bam;dongHop=khiDong;
  $('loi').hidden=true;clearInterval(hChu);xongChu=null;
  h.innerHTML=`<header><h2>${ten}</h2>${tien?`<span class="tien"><i class="ic"></i>${S.money}k</span>`:''}<button class="nut" data-g="dong">Đóng</button></header><div class="cuon">${html}</div>`;
  if(!mo)h.showModal();else h.querySelector('.cuon').scrollTop=cuon;nutChoi();
}
export const dongHopLon=()=>{if($('hop').open)$('hop').close()};
$('hop').addEventListener('click',e=>{
  if(e.target===$('hop')){const r=$('hop').getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)$('hop').close();return}
  const b=e.target.closest('[data-g]');if(!b)return;if(b.dataset.g==='dong')return $('hop').close();
  const ds={...b.dataset};bamHop?.(b.dataset.g,b.dataset,b);
  if($('hop').open)[...$('hop').querySelectorAll('[data-g]')].find(x=>Object.entries(ds).every(([k,v])=>x.dataset[k]===v)&&!x.disabled)?.focus({preventScroll:true});
});
$('hop').addEventListener('close',()=>{if($('hop').open)return;am('noi');const f=dongHop;bamHop=dongHop=null;nutChoi();f?.()});

// ---------- cửa hàng ----------
// cuaHang(tên, ()=>[nhóm]): nhóm = {ten?, mon:[{hinh:HTML, ten, mo, co?:'Đang có 3', da?:true nếu đã mua, nut:[{t:nhãn, gia, lam, tat?}]}]}
// Giá tự trừ vào S.money khi bấm; lam() chỉ cần giao hàng. lam trả false thì không trừ tiền.
export function cuaHang(ten,layNhom){
  const ve=()=>{
    const nhom=layNhom().filter(n=>n&&n.mon.length),ds=[];
    hop(ten,nhom.map(n=>`${n.ten?`<h3>${n.ten}</h3>`:''}<div class="luoi">${n.mon.map(m=>`<div class="mon ${m.da?'da':''}"><span class="anh">${m.hinh||''}</span><div><b>${m.ten}</b><small>${m.mo||''}</small>${m.co?`<small class="co">${m.co}</small>`:''}</div><div class="hang">${m.da?'<span>Đã có</span>':m.nut.map(n=>`<button class="nut" data-g="mua" data-n="${ds.push(n)-1}" ${n.tat||S.money<n.gia?'disabled':''}>${n.t}</button>`).join('')}</div></div>`).join('')}</div>`).join(''),
      {tien:true,bam:(g,d)=>{const n=ds[d.n];if(S.money<n.gia||n.lam()===false)return am('loi');S.money-=n.gia;am('xu');hud();if($('hop').open)ve()}});
  };
  ve();
}

// ---------- sang ngày ----------
const cho=ms=>new Promise(r=>setTimeout(r,ms));
export async function chuyenNgay(lam){
  const n=$('ngay');n.innerHTML='';n.classList.add('mo');nutChoi();await cho(500);lam();
  n.innerHTML=`Ngày ${S.day}<small>${muaNay().ten} · ${tenTroi()}</small>`;am('ngay');hud();await cho(1400);n.classList.remove('mo');await cho(300);nutChoi();
}

// ---------- màn hình chính ----------
export function manHinhChinh(vao){
  $('dTai').textContent=coLuu?`Ngày ${S.day} · ${muaNay().ten} · ${S.money}k`:'Trồng hoa, nghe chuyện, gói những bó hoa thật đẹp';
  const bat=moi=>{document.body.classList.remove('tieude');$('hud').hidden=false;choi=true;am('cua');nhac();hud();nutChoi();vao(moi)};
  const nut=(t,f,chinh)=>{const b=document.createElement('button');b.className='nut'+(chinh?' chinh':'');b.textContent=t;b.onclick=f;return b};
  const menu=()=>$('dNut').replaceChildren(...(coLuu?[nut('Tiếp tục',()=>bat(false),1),nut('Chơi mới',()=>{$('dTai').textContent='Xóa tiến trình của bản thử và chơi từ ngày 1?';$('dNut').replaceChildren(nut('Chơi từ đầu',()=>bat(true),1),nut('Quay lại',()=>manHinhChinh(vao)))})]:[nut('Vào làng',()=>bat(true),1)]));
  menu();
}
$('dCong').onclick=()=>{$('dTai').textContent='Hình: Sprout Lands của Cup Nooble · Tiny Garden của kathychow · Ninja Adventure của pixel-boy'};
export const loiTai=t=>{$('dTai').textContent=t};
