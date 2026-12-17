// Giao diện HTML phủ trên canvas: HUD, hộp thoại, cửa hàng, thanh hạt, màn hình chính.
import {HOA,KHACH} from './du-lieu.js';
import {S,coLuu,chuGio,gioGame,muaNay,tenTroi,hoaTrong,thanhHat,tenHat,muaHat,moGiong} from './trang-thai.js';
import {am,nhac} from './am-thanh.js';
const $=id=>document.getElementById(id);
const IC={xu:0,nang:1,may:2,mua:3,gat:4,tuyet:5,trang:6,loa:7,tat:8};
export const camUng=matchMedia('(pointer:coarse)').matches;
const hoa=(f,y=1)=>`<i class="hoa" style="--x:${HOA[f].cot};--y:${y}"></i>`;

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
// noi({ten,id,cau,chon:[[nhãn,hàm,tắt?]]}): id là mã nhân vật để vẽ chân dung
export function noi({ten,id,cau,chon=[['Được',dong]]}){
  clearInterval(hChu);$('loi').hidden=false;$('lTen').textContent=ten;
  $('lMat').hidden=!id;if(id)$('lMat').innerHTML=`<i style="background-image:url(hinh/nv-${id}.png)"></i>`;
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

// ---------- tiệm hạt giống ----------
export function tiemHat(){
  const cuon=$('hop').querySelector('.cuon')?.scrollTop||0,mua=muaNay().hoa;
  const mon=(f,n,nut)=>`<div class="mon">${hoa(f,n)}<div><b>${HOA[f].ten}</b><small>${n?HOA[f].y.split(' · ')[1]:`Nở sau ${HOA[f].ngay} ngày${mua.includes(f)?' · đúng mùa':''}<br>Đang có ${S.hat[f]||0} hạt`}</small></div><div class="hang">${nut}</div></div>`;
  const nut=(g,f,n,gia,t)=>`<button class="nut" data-g="${g}" data-f="${f}" data-n="${n}" ${S.money<gia?'disabled':''}>${t}</button>`;
  const khoa=Object.keys(HOA).filter(f=>HOA[f].hiem&&!S.mua[f]);
  $('hop').innerHTML=`<header><h2>Tiệm hạt giống</h2><span class="tien"><i class="ic"></i>${S.money}k</span><button class="nut" data-g="dong">Đóng</button></header>
   <div class="cuon"><div class="luoi">${hoaTrong().map(f=>mon(f,0,nut('hat',f,1,HOA[f].hat,`1 hạt ${HOA[f].hat}k`)+nut('hat',f,5,HOA[f].hat*5,`5 hạt ${HOA[f].hat*5}k`))).join('')}</div>
   ${khoa.length?`<h3>Giống hiếm, mua một lần để mở</h3><div class="luoi">${khoa.map(f=>mon(f,1,nut('giong',f,1,HOA[f].hiem,`Mở ${HOA[f].hiem}k`))).join('')}</div>`:''}</div>`;
  if(!$('hop').open)$('hop').showModal();
  $('hop').querySelector('.cuon').scrollTop=cuon;nutChoi();
}
$('hop').addEventListener('click',e=>{
  if(e.target===$('hop')){const r=$('hop').getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)$('hop').close();return}
  const b=e.target.closest('[data-g]');if(!b)return;const {g,f,n}=b.dataset;
  if(g==='dong')return $('hop').close();
  if(g==='hat'?muaHat(f,+n):moGiong(f)){am('xu');hud();tiemHat();$('hop').querySelector(`[data-g="${g}"][data-f="${f}"][data-n="${n}"]`)?.focus()}
});
$('hop').addEventListener('close',()=>{am('noi');nutChoi()});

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
