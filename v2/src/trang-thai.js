// Trạng thái và luật chơi, không dính tới Phaser hay DOM.
import {HOA,KHACH,IDS,MUA,NGAY_MOI_MUA,MANH,MANH_GIA,TROI} from './du-lieu.js';

// Bản thử lưu riêng ở 'langhoa-v2'; lần đầu chép tiến trình từ 'langhoa' và không bao giờ ghi vào khóa cũ.
const KHOA='langhoa-v2';
const doc=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const gieo=a=>a[Math.random()*a.length|0];
const troi=()=>gieo(['nang','nang','may','may','mua','gat']);
const moi=()=>({day:1,money:30,seed:'huongduong',hat:{hoami:4,huongduong:4},mo:1,o:{},stock:{huongduong:[3,3,3]},thoi:'nang',mai:troi(),mua:{},am:{sfx:true,nhac:false},gio:0,tin:'Chào buổi sáng! Làng mới tinh đang chờ bạn ghé thăm.'});

export const S={};
function nap(d){
  for(const k in S)delete S[k];
  Object.assign(S,d);
  S.gio??=0;S.hat??={hoami:4,huongduong:4};S.thay??={};S.bst??={};S.tc??={};S.gioi??='nam';S.kh??={};S.stock??={};S.am??={sfx:true,nhac:false};S.mua??={};S.mai??=troi();
  for(const f in HOA)S.stock[f]??=[];
  for(const i of IDS)S.kh[i]??={next:KHACH[i].mo,res:[]};
}
const cu=doc(KHOA)??doc('langhoa');
export const coLuu=!!cu;
nap(cu??moi());
export const choiMoi=()=>{nap(moi());luu()};
export const luu=()=>{try{localStorage.setItem(KHOA,JSON.stringify(S))}catch{}};

export const PHUT_NGAY=18*60,GIAY_NGAY=6*60; // 18 giờ trong game trôi trong 6 phút ngoài đời
export const gioGame=()=>6+S.gio/60;
export const chuGio=()=>{const h=Math.floor(gioGame())%24,m=Math.floor(S.gio%60/10)*10;return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`};
export const muaNay=()=>MUA[Math.floor((S.day-1)/NGAY_MOI_MUA)%4];
export const tenTroi=()=>S.thoi==='mua'&&muaNay().ten==='Đông'?'Tuyết':TROI[S.thoi];
export const daNo=p=>p.age>=HOA[p.f].ngay;
export const giaiDoan=p=>{const t=p.age/HOA[p.f].ngay;return p.age<=0?0:t<.5?1:t<1?2:3};
export const hoaTrong=()=>Object.keys(HOA).filter(f=>!HOA[f].sieu&&(!HOA[f].hiem||S.mua[f]));
export const thanhHat=()=>[...hoaTrong(),...(S.hat.thanbi>0||S.seed==='thanbi'?['thanbi']:[])];
export const tenHat=f=>f==='thanbi'?'Hạt thần bí':HOA[f].ten;
export const manhCua=(i,j)=>MANH.findIndex(([x,y])=>i>=x&&i<x+4&&j>=y&&j<y+4);
const tuoiLau=()=>S.mua.tu?6:3;

const TI_LE=[['hongxanh',.0875],['senvang',.0875],['hdbac',.0875],['oaihh',.0875],['lanlua',.05],['cauvong',.05]];
function gieoThanBi(r=Math.random()){
  for(const [f,t] of TI_LE){if(r<t)return f;r-=t}
  return gieo(Object.keys(HOA).filter(f=>!HOA[f].sieu));
}

// Việc sẽ làm ở ô (i,j): 'trong' | 'tuoi' | 'hai' | 'mo' (mở mảnh) | null
export function viecO(i,j){
  const m=manhCua(i,j);if(m<0)return null;if(m>=S.mo)return 'mo';
  const p=S.o[i+','+j];return !p?'trong':daNo(p)?'hai':p.wet?null:'tuoi';
}
// Làm việc đó. Trả {viec,o:[khóa ô đổi],f} hoặc {loi}.
export function lamO(i,j){
  const viec=viecO(i,j),k=i+','+j,p=S.o[k];
  if(viec==='trong'){
    if(!(S.hat[S.seed]>0))return {loi:S.seed==='thanbi'?'Hết hạt thần bí.':`Hết hạt ${HOA[S.seed].ten.toLowerCase()}. Ra Tiệm hạt giống mua nhé.`};
    S.hat[S.seed]--;const wet=S.thoi==='mua';
    S.o[k]=S.seed==='thanbi'?{f:gieoThanBi(),age:0,wet,an:1}:{f:S.seed,age:0,wet};
    return {viec,o:[k]};
  }
  if(viec==='hai'){S.stock[p.f].push(tuoiLau());delete S.o[k];return {viec,o:[k],f:p.f}}
  if(viec==='tuoi'){
    const m=manhCua(i,j),ks=S.mua.binh?Object.keys(S.o).filter(x=>manhCua(...x.split(',').map(Number))===m&&!daNo(S.o[x])):[k];
    for(const x of ks)S.o[x].wet=true;
    return {viec,o:ks};
  }
  return {};
}
export const giaManh=()=>MANH_GIA[S.mo];
export function moManh(){const g=giaManh();if(!(S.money>=g))return false;S.money-=g;S.mo++;return true}
export function muaHat(f,n){const g=HOA[f].hat*n;if(HOA[f].sieu||S.money<g)return false;S.money-=g;S.hat[f]=(S.hat[f]||0)+n;return true}
export function moGiong(f){const g=HOA[f].hiem;if(!g||S.mua[f]||S.money<g)return false;S.money-=g;S.mua[f]=1;return true}

export function ngayMoi(){
  const nhanh=S.thoi==='gat'?2:1,muaQua=muaNay();let heo=0;const tin=[];
  S.day++;S.gio=0;S.nhacNgu=0;
  for(const f in S.stock){const t=S.stock[f].length;S.stock[f]=S.stock[f].map(d=>d-nhanh).filter(d=>d>0);heo+=t-S.stock[f].length}
  for(const p of Object.values(S.o)){
    if(daNo(p))continue;
    p.age+=(p.wet?(S.mua.phan?1.5:1):S.mua.mai?.5:0)+(p.wet&&muaQua.hoa.includes(p.f)?.5:0);p.wet=false;
    if(daNo(p)&&p.an){delete p.an;S.thay[p.f]=1;S.bst[p.f]=(S.bst[p.f]||0)+1;tin.push(`Hạt thần bí nở ra ${HOA[p.f].ten}!`)}
  }
  S.thoi=S.mai;S.mai=troi();
  if(S.thoi==='mua')for(const p of Object.values(S.o))if(!daNo(p))p.wet=true;
  const m=muaNay();
  tin.unshift({nang:'Trời nắng đẹp.',may:'Trời nhiều mây, mát mẻ.',mua:m.ten==='Đông'?'Tuyết rơi, vườn được tưới sẵn rồi.':'Trời mưa, vườn được tưới sẵn rồi.',gat:'Nắng gắt: hoa đã hái hôm nay héo nhanh gấp đôi.'}[S.thoi]);
  if(m!==muaQua)tin.push(`Sang mùa ${m.ten} rồi! Hoa đúng mùa: ${m.hoa.map(f=>HOA[f].ten).join(', ')}.`);
  if(heo)tin.push(`${heo} bông trong kho đã héo.`);
  const no=Object.values(S.o).filter(daNo).length;if(no)tin.push(`Vườn có ${no} bông nở, hái được rồi.`);
  S.tin=tin.join(' ');
  luu();
}
