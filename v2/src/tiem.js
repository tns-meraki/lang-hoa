// Cảnh trong tiệm hoa: giường, quầy, tủ đồ, sổ hoa, nội thất; và đồ trang trí trước cửa tiệm trong làng.
import {Canh} from './canh.js';
import {S,hoaCo} from './trang-thai.js';
import {QUAY,PHAN} from './dau-noi.js';
import {DO,HOA,TROI,MUA,NGAY_MOI_MUA} from './du-lieu.js';
import {am} from './am-thanh.js';
import * as UI from './giao-dien.js';
import {moTu} from './tu-do.js';
import {moSo} from './so-hoa.js';
import './huong-dan.js';

const giam=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------- quầy tiệm ----------
export function moQuay(){
  const kho=hoaCo().filter(f=>S.stock[f].length),them=QUAY.map(f=>f()).filter(Boolean),chon=them.flatMap(m=>m.chon||[]);
  UI.hop('Quầy tiệm',`<h3>Kho hoa</h3>${kho.length?`<div class="kho">${kho.map(f=>{const n=S.stock[f].length,h=S.stock[f].filter(d=>d<=1).length;return `<div class="mon kho-o" title="${HOA[f].ten}">${UI.hoa(f)}<b>${n}</b><small>${HOA[f].ten}</small>${h?`<small class="co">${h} sắp héo</small>`:''}</div>`}).join('')}</div>`:'<p>Kho đang trống. Ra vườn hái vài bông nhé.</p>'}`
    +(S.mua.bang?`<h3>Bảng phấn</h3><p>Ngày mai: ${TROI[S.mai]}</p>`:'')
    +(them.length?'<h3>Việc ở tiệm</h3>'+them.filter(m=>m.cau).map(m=>`<p>${esc(m.cau)}</p>`).join(''):'')
    +`<div class="quay-nut">${chon.map(([t,,tat],i)=>`<button class="nut" data-g="q" data-n="${i}" ${tat?'disabled':''}>${esc(t)}</button>`).join('')}</div>`,
  {bam:(g,d)=>chon[+d.n][1]()});
}

// ---------- nội thất ----------
// Vẽ các món nội thất đã mua mà chưa vẽ; gọi lại được bất cứ lúc nào.
export function veNoiThat(c){
  const da=c.daVe??=new Set();
  for(const k in DO){
    const d=DO[k];if(!d.o||!S.mua[k]||da.has(k))continue;da.add(k);
    const [i,j]=d.o,n='noi-'+k,s=c.add.sprite(i*16,j*16-20,n,0).setOrigin(0).setDepth(d.san?-4:d.by!=null?Math.max(-3,j*16+d.by):j*16+16);
    if(d.khung>1&&!giam){
      const a=n+'-a';if(!c.anims.exists(a))c.anims.create({key:a,frames:c.anims.generateFrameNumbers(n,{start:0,end:d.khung-1}),frameRate:5,repeat:-1});
      s.play(a);
    }
    for(const [dx,dy] of d.c||[])c.themChan((i+dx)*16,(j+dy)*16,16,16);
    if(d.sang)c.themDen(i*16+d.sang[0],j*16+d.sang[1],46);
  }
}

export class Trong extends Canh{
  constructor(){super('trong');this.trongNha=true}
  create(d){
    const p=this.cache.tilemap.get('trong').data.layers.find(l=>l.name==='diem').objects.find(o=>o.name===(d.o||'vao'));
    this.dungCanh('trong',p.x,p.y,d.o?0:1);this.cameras.main.setBackgroundColor('#2b2633');
    const them=(n,nhan,lam,cao=26)=>this.dich.push({o:this.diem[n],r:16,nhan,lam,cao});
    them('giuong','Đi ngủ',()=>UI.noi({ten:'Giường ngủ',cau:'Ngủ một giấc tới sáng mai? Game sẽ được lưu lại.',chon:[['Đi ngủ',()=>this.nguDi()],['Thức thêm',UI.dong]]}));
    them('quay','Quầy tiệm',moQuay);
    them('tu','Tủ đồ',()=>moTu(this));
    them('so','Sổ hoa thần bí',moSo);
    UI.thanh(false);UI.hud();veNoiThat(this);this.noiPhan();
    if(S.mua.chuong&&!d.o)this.time.delayedCall(200,()=>am('chuong'));
    if(d.tin)this.time.delayedCall(500,()=>UI.noi({ten:'Sáng rồi',cau:d.tin}));
  }
  lam(t,dt,dung){if(!dung&&this.nc.y>this.diem['ve-lang'].y)this.sangCanh('lang',{o:'tiem'})}
}

// ---------- trang trí trước cửa tiệm (cảnh làng) ----------
const ICON={nang:1,may:2,mua:3,gat:4};
function trangTri(c){
  const m=S.mua,add=(x,y,k,dep,f)=>c.add.image(x,y,k,f).setOrigin(0).setDepth(dep);
  if(m.bang){
    const mai=MUA[Math.floor(S.day/NGAY_MOI_MUA)%4].ten==='Đông'&&S.mai==='mua'?5:ICON[S.mai],ten='tc'+mai,tx=c.textures.get('icon');
    if(!tx.has(ten))tx.add(ten,0,mai*16,0,16,16);
    add(147,114,'ngoai-bang',128);c.add.image(157,121,'icon',ten).setScale(.5).setDepth(129);
  }
  if(m.cay)for(const x of [98,126]){
    c.add.image(x,108,'noi-chauSenDa',0).setOrigin(0).setDepth(144);c.themChan(x+2,136,12,6);
  }
  if(m.den){add(72,72,'ngoai-den',120);for(const x of [84,161])c.themDen(x,91,24,0xff9a8a)}
  if(m.chuong)add(72,72,'ngoai-chuong',120);
  if(m.meo){
    if(!c.anims.exists('ngoai-meo-a'))c.anims.create({key:'ngoai-meo-a',frames:c.anims.generateFrameNumbers('ngoai-meo',{start:0,end:1}),frameRate:2.5,repeat:-1});
    const s=c.add.sprite(72,134,'ngoai-meo',0).setOrigin(0,1).setDepth(134);if(!giam)s.play('ngoai-meo-a');
  }
}
PHAN.push({dung(c){if(c.scene.key==='lang')trangTri(c)}});
