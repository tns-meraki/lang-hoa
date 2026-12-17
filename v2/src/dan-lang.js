// Dân làng: đi lại, về nhà buổi tối, trò chuyện, tặng hoa, quà, ngỏ lời, đám cưới; bạn đời ở trong tiệm.
import * as Phaser from 'phaser';
import {T,HOA,DO,THU,KHACH,IDS,THICH,MOC,LOI_QUA,DONG_Y,CHUC,CAU_VO,CAU_CHU,KHONG_CUOI} from './du-lieu.js';
import {S,gioGame,hoaCo,layHoa,tuoiLau,gieo,soBong} from './trang-thai.js';
import {PHAN,QUAY} from './dau-noi.js';
import {NhanVat,langThang} from './canh.js';
import {moTiem} from './cua-hang.js';
import {moGoi} from './don-hang.js';
import {chuong,loiKhach,coNhiemVu,donCua,donNho,nganSach,themTc,xong,thuong,HAN} from './luat-don.js';
import * as UI from './giao-dien.js';
import {am} from './am-thanh.js';

const voTrong=()=>!!S.vo&&(gioGame()>=18||gioGame()<8); // bạn đời ở trong tiệm, không ở làng
const TOC=26,TOC_VO=20,KHUYA=20;
let C=null,DS={}; // cảnh hiện tại và dân làng trong cảnh đó

// ---------- dựng ----------
const trong=(c,x,y)=>!c.cung(x,y)&&!c.cung(x-4,y-3)&&!c.cung(x+4,y-3);
function oTrong(c,[x,y]){ // ô trống gần nhất quanh (x,y)
  if(trong(c,x,y))return [x,y];
  for(let r=1;r<=6;r++){let t=null,m=1e9;
    for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)if(Math.max(Math.abs(i),Math.abs(j))===r&&trong(c,x+i*T,y+j*T)&&Math.hypot(i,j)<m){m=Math.hypot(i,j);t=[x+i*T,y+j*T]}
    if(t)return t}
  return [x,y];
}
// Cửa các nhà trong làng: điểm đứng ngay dưới cửa. dan = nhà không biển (nha1, nha2)
function cuaNha(c){
  const ds=Object.entries(c.diem).filter(([n])=>/^vao-/.test(n)&&!['vao-tiem','vao-vuon'].includes(n)).map(([n,o])=>({k:n.slice(4),x:o.x,y:o.y+6}));
  return [...ds,{k:'nha1',x:15.5*T,y:6*T+6,dan:1},{k:'nha2',x:24.5*T,y:6*T+6,dan:1}];
}
const dauHieu=id=>donCua(id)?{hinh:'hoa',khung:'0-dau'}:coNhiemVu(id)?{chu:'!'}:donNho(id)?{hinh:'hoa',khung:'2-dau'}:null;

function taoNguoi(c,id,g,coAn){
  const v=new NhanVat(c,g[0],g[1],id);
  v.setImmovable(true);c.themDi(v);c.physics.add.collider(c.nc,v);
  const t=c.textures.get('icon');if(!t.has('tim'))t.add('tim',0,160,0,16,16);
  Object.assign(v,{goc:g,coAn,R:KHACH[id].tiem?22:46,trong:false,ket:0,dTruoc:null,
    ten:c.chu(g[0],g[1]+5,KHACH[id].ten,5,{mau:'#3b2a3f',vien:'#fdf3dc'}).setDepth(4900),
    tim:c.add.image(0,0,'icon','tim').setScale(.5).setDepth(4900),bb:c.bongBong(v)});
  c.dich.push({o:v,r:22,cao:44,nhan:()=>'Nói chuyện với '+KHACH[id].ten,lam:()=>noiKhach(id),an:()=>v.coAn()});
  return DS[id]=v;
}
function dungLang(c){
  const cua=cuaNha(c);c.cuaNha=cua;
  for(const k of cua)k.den=c.themDen(k.x,k.y-20,22).setVisible(false);
  for(const id of IDS){
    const [a,b]=KHACH[id].o,g=oTrong(c,[(a+.5)*T,(b+.9)*T]),kt=KHACH[id].tiem;
    const v=taoNguoi(c,id,g,()=>id===S.vo?voTrong():v.trong);
    v.nha=kt?cua.find(k=>k.k===kt):cua.reduce((m,k)=>Math.hypot(k.x-g[0],k.y-g[1])<Math.hypot(m.x-g[0],m.y-g[1])?k:m);
    if(gioGame()>=KHUYA)v.trong=true; // vào game khuya: ở nhà sẵn
  }
  for(const k of cua.filter(k=>k.dan))c.dich.push({o:k,r:14,cao:22,nhan:'Gõ cửa',an:()=>!trongNha(k).length,
    lam:()=>UI.noi({ten:'Nhà dân',cau:`Đèn trong nhà còn sáng. ${trongNha(k).map(i=>KHACH[i].ten).join(' và ')} nói vọng ra: "Khuya rồi, mai ghé nha!"`})});
}
const trongNha=k=>IDS.filter(i=>i!==S.vo&&DS[i]?.trong&&DS[i].nha===k);
function dungVo(c){ // bạn đời đi lang thang trong phòng
  if(!S.vo)return;
  const lay=()=>{for(let k=0;k<30;k++){const a=(2+Math.random()*8)*T,b=(3.2+Math.random()*4.3)*T;if(trong(c,a,b))return [a,b]}return [6*T,5.5*T]};
  let g=lay();for(let k=0;k<20&&Math.hypot(c.nc.x-g[0],c.nc.y-g[1])<24;k++)g=lay();
  const v=taoNguoi(c,S.vo,g,()=>!voTrong());v.lay=lay;
}

// ---------- mỗi khung hình ----------
function capNhat(c,v,t,dt,dung){
  const an=v.coAn();
  if(an!==v.anCu){
    v.setVisible(!an);v.body.enable=!an;v.bong.setVisible(!an);v.ten.setVisible(!an);
    if(v.anCu&&!an){v.body.reset(v.goc[0],v.goc[1]);v.toi=null} // ra khỏi nhà: về chỗ gốc
    v.anCu=an;
  }
  v.tim.setVisible(!an&&v.id===S.vo);
  if(an){v.bb.dat(null);return}
  v.ten.setPosition(v.x,v.y+5);v.tim.setPosition(v.x-v.ten.displayWidth/2-4,v.y+5);
  v.bb.dat(dauHieu(v.id));v.bb.theo(t);
  if(dung)return v.di(0,0);
  const d=Math.hypot(c.nc.x-v.x,c.nc.y-v.y);
  if(v.id!==S.vo&&gioGame()>=KHUYA&&c.scene.key==='lang'){ // về cửa nhà; kẹt quá 3 giây thì coi như đã vào
    const dx=v.nha.x-v.x,dy=v.nha.y-v.y,r=Math.hypot(dx,dy);
    if(r<6)return vao(v);
    v.di(dx/r*TOC,dy/r*TOC);
    v.ket=r>=(v.dTruoc??1e9)-.05?v.ket+dt:0;v.dTruoc=r;if(v.ket>3)vao(v);
  }else if(!c.dau&&d<25){v.di(0,0);v.nhin(c.nc)}
  else langThang(v,dt,v.lay?TOC_VO:TOC,v.lay||(()=>c.diemTrong(v.goc[0],v.goc[1],v.R)));
}
const vao=v=>{v.trong=true;v.di(0,0)};

PHAN.push({
  dung(c){C=c;DS={};if(c.scene.key==='lang')dungLang(c);else if(c.scene.key==='trong')dungVo(c)},
  lam(c,t,dt,dung){
    if(c!==C)return;
    for(const v of Object.values(DS))capNhat(c,v,t,dt,dung);
    for(const k of c.cuaNha||[])k.den.setVisible(trongNha(k).length>0);
  }});

// Quầy tiệm: đơn đang nhận
QUAY.push(()=>{
  const ds=[...S.orders.map(o=>`${KHACH[o.id].ten} (còn ${o.han-S.day} ngày)`),...S.donNho.map(o=>`${KHACH[o.id].ten} (đơn nhỏ, còn ${o.han-S.day} ngày)`)];
  return ds.length?{cau:`Đơn đang nhận: ${ds.join(', ')}.`,chon:[]}:null;
});

// ---------- trò chuyện ----------
const ten=id=>KHACH[id].ten+(id===S.vo?' · bạn đời':'');
const noi=(id,cau,phu,chon)=>UI.noi({ten:ten(id),id,tim:S.tc[id]||0,cau,phu,chon});
const tuQua=id=>{const m=S.qua[id]??0,tc=S.tc[id]||0;return m<3?(tc<MOC[m]?`Thiện cảm ${tc}/${MOC[m]} · quà tiếp theo`:'Có quà đang chờ, ghé lại nhé'):''};
const quaDo=id=>Object.keys(DO).find(k=>DO[k].tu===id);
const hanCon=o=>{const d=o.han-S.day;return d?`Còn ${d} ngày.`:'Hôm nay là hạn cuối.'};
const caoNho=id=>HOA[THICH[id]].ten.toLowerCase();
// Lời chào thường ngày và dòng nhỏ kèm theo, chung cho chủ tiệm và dân thường
function chao(id,cau){
  const tc=S.tc[id]||0,vo=id===S.vo,coThe=tc>=100&&(S.qua[id]??0)>=3&&!S.vo&&!KHONG_CUOI.includes(id),coHong=S.stock.hong.length>0;
  return {
    cau:(vo?gieo(CAU_VO).replace('{ten}',KHACH[id].ten):cau)+(!vo&&tc>=50?` Mà nói nhỏ nè, tôi mê ${caoNho(id)} lắm.`:''),
    phu:[tuQua(id),coThe&&!coHong?`Hình như ${KHACH[id].ten} đang chờ một bông hồng…`:''].filter(Boolean).join(' · '),
    ngo:coThe&&coHong?[['Ngỏ lời',()=>ngoLoi(id)]]:[]};
}
function noiChuTiem(id){
  const t=KHACH[id].tiem,thu=t==='nha3'&&S.nuoi.length?` ${S.nuoi.map(i=>THU[i].ten).join(' và ')} nhà bạn dạo này sao rồi? Nhìn là biết được thương lắm.`:'';
  const {cau,phu,ngo}=chao(id,gieo(CAU_CHU[t])+thu);
  noi(id,cau,phu,[['Xem hàng',()=>{UI.dong();moTiem(t)}],['Tặng hoa',()=>tangHoa(id)],...ngo,['Tạm biệt',UI.dong]]);
}
function noiKhach(id,sauQua){
  if(!S.noiHom[id]){S.noiHom[id]=1;themTc(id,2)}
  const m=S.qua[id]??0;
  if(!sauQua&&m<3&&(S.tc[id]||0)>=MOC[m])return quaTang(id);
  const co=soBong(),dn=donNho(id),don=donCua(id);
  if(dn)return noi(id,dn.v,`Cần ít nhất ${dn.n} bông, tối đa ${nganSach(dn)}k. ${hanCon(dn)}${co<dn.n?` Bạn đang có ${co} bông, vào vườn trồng thêm nhé.`:''}`,
    [...(co>=dn.n?[['Gói hoa',()=>goi(id,dn)]]:[]),...(KHACH[id].tiem?[['Xem hàng',()=>{UI.dong();moTiem(KHACH[id].tiem)}]]:[]),['Để sau',UI.dong]]);
  if(KHACH[id].tiem)return noiChuTiem(id);
  if(don){
    const c=chuong(id),phu=`Cần ít nhất ${c.n} bông, tối đa ${nganSach(c)}k. ${hanCon(don)}`;
    return co<c.n?noi(id,loiKhach(id),`${phu} Bạn đang có ${co} bông, vào vườn trồng thêm nhé.`):noi(id,loiKhach(id),phu,[['Gói hoa',()=>goi(id)],['Để sau',UI.dong]]);
  }
  if(coNhiemVu(id)){
    const c=chuong(id);
    return noi(id,loiKhach(id),`Ít nhất ${c.n} bông, tối đa ${nganSach(c)}k, đợi được ${HAN} ngày.`,[['Nhận lời',()=>{S.orders.push({id,han:S.day+HAN});am('xu');noi(id,'Cảm ơn nhiều nha. Có hoa rồi thì ghé tôi.')}],['Để sau',UI.dong]]);
  }
  const r=S.kh[id].res,{cau,phu,ngo}=chao(id,r.length===2?(r[1]>=3?'Nhờ tiệm mà năm nay tôi có nhiều chuyện để nhớ.':'Hôm nào rảnh ghé tôi uống miếng nước nghen.'):r.length?'Mấy bữa nữa chắc tôi còn phải nhờ tiệm đó.':'Chào nha. Trời hôm nay đẹp ghê.');
  noi(id,cau,phu,[['Tặng hoa',()=>tangHoa(id)],...ngo,['Tạm biệt',UI.dong]]);
}

// ---------- gói hoa cho dân làng ----------
function goi(id,nho){
  const c=nho||chuong(id);
  moGoi({ten:KHACH[id].ten,cau:nho?c.v:loiKhach(id),don:c,id,khi:({tim,tien,bo})=>{
    const th=thuong(c,bo,tim),them=th.reduce((a,x)=>a+x[1],0);
    S.money+=tien+them;
    if(nho){themTc(id,tim*3);S.donNho=S.donNho.filter(o=>o.id!==id)}else xong(id,tim);
    am('tim');UI.hud();
    return `<div class="goi-mat"><div class="mat khung"><i style="background-image:url(hinh/nv-${id}.png)"></i></div><div><h3>${KHACH[id].ten}</h3>
      <div class="goi-tim" role="img" aria-label="${tim} trên 3 tim">${[1,2,3].map(k=>`<i class="ic${k>tim?' tat':''}" style="--i:10"></i>`).join('')}</div></div></div>
      <p>${tim===3?c.tot:tim===2?c.duoc:c.te}</p><p><b>+${tien+them}k</b></p>${th.map(([l,g])=>`<small>${l}: +${g}k</small>`).join('')}`;
  }});
}

// ---------- tặng hoa, quà, ngỏ lời ----------
function tangHoa(id){
  if(S.tangHom[id])return noi(id,'Hôm nay bạn tặng tôi rồi mà. Mai ghé nghen.');
  const co=hoaCo().filter(f=>S.stock[f].length);
  if(!co.length)return noi(id,'Bạn chưa có bông nào trong kho. Vào vườn hái rồi ghé tôi nha.');
  UI.hop('Tặng hoa cho '+KHACH[id].ten,`<div class="luoi">${co.map(f=>`<div class="mon"><span class="anh">${UI.hoa(f)}</span><div><b>${HOA[f].ten}</b><small>Còn ${S.stock[f].length} bông</small></div><div class="hang"><button class="nut chinh" data-g="tang" data-f="${f}">Tặng</button></div></div>`).join('')}</div>`,
    {bam:(g,d)=>{
      if(g!=='tang'||!S.stock[d.f]?.length)return;
      const f=d.f,yeu=THICH[id]===f,hop=!yeu&&KHACH[id].chuyen.some(c=>c.hop.includes(f)),diem=HOA[f].sieu?12:yeu?10:hop?7:5;
      layHoa(f);S.tangHom[id]=1;themTc(id,diem);am('tim');
      noi(id,yeu?`Trời ơi, ${HOA[f].ten.toLowerCase()}! Đây là loài tôi thích nhất đó.`:hop?'Đẹp quá, cảm ơn bạn nhiều nha.':'Ồ, cảm ơn nha.',`Thiện cảm +${diem}`);
    }});
}
function quaTang(id){
  const m=S.qua[id]??0,f=THICH[id],dk=quaDo(id),hiemMoi=HOA[f].hiem&&!S.mua[f],
    nhan=['30k',`3 bông ${HOA[f].ten}${hiemMoi?', tặng kèm gói hạt':''}`,DO[dk].ten][m];
  noi(id,LOI_QUA[id][m],`Nhận: ${nhan}`,[['Cảm ơn',()=>{
    if(m===0)S.money+=30;
    if(m===1){for(let i=0;i<3;i++)S.stock[f].push(tuoiLau());if(hiemMoi)S.mua[f]=1}
    if(m===2)S.mua[dk]=1;
    S.qua[id]=m+1;am('tim');UI.hud();noiKhach(id,1);
  }]]);
}
function ngoLoi(id){
  if(!S.stock.hong.length||S.vo)return UI.dong();
  layHoa('hong');S.vo=id;S.ngayCuoi=S.day;am('tim');
  noi(id,DONG_Y[id],'',[['Làm đám cưới thôi!',()=>dongCuoi(id)]]);
}

// ---------- đám cưới ----------
function dongCuoi(id){
  UI.dong();const c=C,cam=c.cameras.main;c.chuyen=true;am('chuong');
  cam.fadeOut(700,61,42,60);
  cam.once('camerafadeoutcomplete',()=>{
    const hoRong=new Phaser.Geom.Rectangle(16*T,8*T,8*T,2*T);
    const canh=c.add.particles(0,0,'cham',{frequency:70,lifespan:3500,speedX:{min:-14,max:14},speedY:{min:14,max:32},scale:{start:.7,end:.35},rotate:{start:0,end:360},tint:[0xf7b6c8,0xffd7e2,0xffffff],emitZone:{type:'random',source:hoRong}}).setDepth(5002);
    c.time.delayedCall(6000,()=>canh.destroy());
    cam.fadeIn(700,61,42,60);
    c.time.delayedCall(1800,()=>{
      S.coAo.cuoi=1;am('tim');c.chuyen=false;
      UI.hop('Đám cưới bên hồ',`<p>Chiều ấy, cả làng kéo ra hồ. Chuông ngân, hoa rải đầy đường, ${KHACH[id].ten} đứng cạnh bạn, tay vẫn còn run.</p>
        ${IDS.filter(i=>i!==id).map(i=>`<div class="chuc">${UI.hinh('nv-'+i,0,0,16,16,3)}<small><b>${KHACH[i].ten}:</b> ${CHUC[i]}</small></div>`).join('')}
        <p>Từ hôm nay ${KHACH[id].ten} về sống ở tiệm hoa với bạn.</p><p><button class="nut chinh" data-g="dong">Cảm ơn mọi người</button></p>`,{});
    });
  });
}
