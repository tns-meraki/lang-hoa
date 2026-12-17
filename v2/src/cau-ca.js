// Câu cá ngay trên bản đồ làng: dây câu, phao, gợn sóng, thanh canh cá. Luật như game cũ: 6 lượt mỗi ngày.
import {CA} from './du-lieu.js';
import {S} from './trang-thai.js';
import {PHAN,QUAY,SANG_NGAY} from './dau-noi.js';
import {am} from './am-thanh.js';
import * as UI from './giao-dien.js';

const HO={x:320,y:224,r:62},LUOT=6,VUNG=.22,TEN='Hồ giữa làng';
if(!document.querySelector('link[href="cau-ca.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='cau-ca.css';document.head.append(l)}

// Điểm trên mép nước gần người chơi nhất (lùi sâu vào nước 3px), hoặc null nếu không đứng sát hồ
function diemBo(canh){
  const {nc}=canh,y=nc.y-2,dx=HO.x-nc.x,dy=HO.y-y,d=Math.hypot(dx,dy);
  if(d>HO.r+30||d<8)return null;
  const ux=dx/d,uy=dy/d;
  for(let g=0;g<=12;g+=2){const x=nc.x+ux*g,z=y+uy*g;if(canh.cung(x,z)&&Math.hypot(x-HO.x,z-HO.y)<HO.r+14)return [x+ux*3,z+uy*3]}
  return null;
}
const napCa=canh=>{if(canh.textures.exists('ca'))return;canh.load.spritesheet('ca','hinh/ca.png',{frameWidth:16,frameHeight:16});canh.load.start()};
const chonCa=()=>{let r=Math.random()*100,l='ro';for(const k in CA){l=k;if((r-=CA[k].ty)<0)break}return l};
const vach=()=>Math.abs((performance.now()/650)%2-1); // 0..1..0 mỗi 1,3 giây

let cau=null; // phiên câu đang chạy: {don}
function hoCau(canh,nhan='Thả câu',msg=''){
  const con=LUOT-S.cauHom,tin=msg?msg+' ':'';
  if(con<=0)return UI.noi({ten:TEN,cau:tin+'Cá trốn hết rồi, mai câu tiếp nha.'});
  UI.noi({ten:TEN,cau:`${tin}Hôm nay còn ${con} lượt câu.`,chon:[[nhan,()=>batDau(canh)],['Thôi',UI.dong]]});
}
const ngam=()=>UI.noi({ten:TEN,cau:'Mặt hồ phẳng lặng. Mấy con cá nhỏ đớp bóng mây.',phu:'Có cần câu thì câu được đó (Tiệm đồ dùng).'});

function batDau(canh){
  const o=diemBo(canh);if(!o)return UI.dong();
  UI.dong();S.cauHom++;am('nuoc');napCa(canh);cau?.don();
  canh.chuyen=true;canh.nc.di(0,0);canh.nc.nhin({x:o[0],y:o[1]});
  const {nc}=canh,dx=HO.x-o[0],dy=HO.y-o[1],r=Math.hypot(dx,dy)||1,B={x:o[0]+dx/r*14,y:o[1]+dy/r*14};
  const ux=(B.x-nc.x)/Math.hypot(B.x-nc.x,B.y-nc.y),tay=[nc.x+ux*3,nc.y-6],ngon=[tay[0]+ux*11,tay[1]-9];
  const g=canh.add.graphics().setDepth(4900),phao=canh.add.container(B.x,B.y).setDepth(4901),
    song=[0,1].map(i=>{const s=canh.add.graphics({x:B.x,y:B.y+1}).setDepth(4899);s.lineStyle(.5,0xffffff,.9).strokeEllipse(0,0,10,4);
      canh.tweens.add({targets:s,scale:{from:.3,to:1.4},alpha:{from:.9,to:0},duration:1400,repeat:-1,delay:i*700});return s});
  phao.add(canh.add.graphics().fillStyle(0xfff6e4).fillRect(-2,0,4,1.5).fillStyle(0xd9453d).fillCircle(0,-.5,2));
  let nhap=canh.tweens.add({targets:phao,y:B.y+.8,duration:700,yoyo:true,repeat:-1,ease:'Sine.inOut'});
  const ve=()=>{
    g.clear().lineStyle(1,0x8a5a2e).beginPath().moveTo(tay[0],tay[1]).lineTo(ngon[0],ngon[1]).strokePath()
      .lineStyle(.5,0xfff6e4,.95).beginPath().moveTo(ngon[0],ngon[1]);
    for(let i=1;i<=10;i++){const t=i/10;g.lineTo(ngon[0]+(phao.x-ngon[0])*t,ngon[1]+(phao.y-1.5-ngon[1])*t+Math.sin(Math.PI*t)*5)}
    g.strokePath();
  };

  const bang=document.createElement('div');bang.className='cau-bang khung';
  bang.innerHTML='<p class="cau-tin" role="status">Đang chờ cá cắn…</p><div class="cau-thanh" hidden><i class="cau-xanh"></i><i class="cau-vach"></i></div><div class="cau-nut"><button class="nut chinh cau-keo">Kéo!</button><button class="nut cau-thoi">Thôi</button></div>';
  document.body.append(bang);
  const tin=bang.querySelector('.cau-tin'),thanh=bang.querySelector('.cau-thanh'),dau=bang.querySelector('.cau-vach'),z=Math.random()*(1-VUNG);
  bang.querySelector('.cau-xanh').style.left=z*100+'%';
  let pha=0,het=false,hen=null;const rac=[g,phao,...song]; // vật vẽ trên bản đồ, dọn khi xong
  const cap=()=>{ve();if(pha===1)dau.style.left=`calc(${vach()*100}% - 2px)`};
  canh.events.on('update',cap);

  const phim=e=>{
    if(e.repeat||!['e','E',' ','Enter'].includes(e.key))return;
    if(e.key.toLowerCase()!=='e'&&document.activeElement?.closest('button'))return; // để trình duyệt tự bấm nút đang chọn
    e.preventDefault();e.stopImmediatePropagation();keo();
  };
  const nutA=document.getElementById('nutA'),bamA=e=>{e.preventDefault();e.stopImmediatePropagation();keo()};
  addEventListener('keydown',phim,true);nutA.addEventListener('click',bamA,true);
  bang.querySelector('.cau-keo').onclick=()=>keo();
  bang.querySelector('.cau-thoi').onclick=()=>don();

  function don(){ // dọn sạch, trả lại điều khiển
    if(het)return;het=true;cau=null;hen?.remove();nhap?.stop();canh.events.off('update',cap);canh.events.off('shutdown',don);
    removeEventListener('keydown',phim,true);nutA.removeEventListener('click',bamA,true);bang.remove();
    rac.forEach(x=>x.destroy());
    setTimeout(()=>{canh.chuyen=false},0); // sau khi phím vừa bấm đã xử lý xong
  }
  function ket(nhan,msg){don();hoCau(canh,nhan,msg)}
  function keo(){
    if(het||pha===2)return;
    if(pha===0)return ket('Câu tiếp','Kéo sớm quá, cá chạy mất rồi.');
    const v=vach();if(v<z||v>z+VUNG)return ket('Câu tiếp','Hụt rồi!');
    duoc();
  }
  function duoc(){
    const l=chonCa(),c=CA[l],i=Object.keys(CA).indexOf(l);
    const hien=()=>{
      don();am('xu');
      const tiep=()=>{UI.hud();hoCau(canh,'Câu tiếp')};
      UI.noi({ten:'Câu cá',mat:UI.hinh('ca',i*16,0,16,16,3),cau:`Được ${c.ten}! Giá ${c.gia}k.`,
        chon:[[`Bán (${c.gia}k)`,()=>{S.money+=c.gia;am('xu');tiep()}],['Giữ lại',()=>{S.ca[l]=(S.ca[l]||0)+1;tiep()}]]});
    };
    bang.hidden=true;hen?.remove();pha=2;
    if(!canh.textures.exists('ca'))return hien();
    am('nuoc');nhap.stop();
    const ca=canh.add.image(B.x,B.y,'ca',i).setDepth(4905);rac.push(ca);
    canh.tweens.add({targets:ca,y:B.y-24,angle:{from:-20,to:20},scale:{from:.6,to:1.1},duration:380,yoyo:true,ease:'Sine.out',onComplete:()=>{ca.setVisible(false);hien()}});
  }
  hen=canh.time.delayedCall(1000+Math.random()*2000,()=>{ // cá cắn: phao giật, hiện dấu !
    if(het)return;pha=1;tin.textContent='Cá cắn câu! Bấm Kéo!';thanh.hidden=false;am('hai');nhap.stop();
    nhap=canh.tweens.add({targets:phao,y:B.y+2.5,duration:90,yoyo:true,repeat:-1});
    const cham=canh.chu(B.x,B.y-12,'!',12,{font:'Agbalumo',dam:'400',mau:'#d9453d',vien:'#fff6e4'}).setDepth(4950).setScale(.01);
    canh.tweens.add({targets:cham,scale:1/8,duration:180,ease:'Back.out'});
    rac.push(cham);
  });
  cau={don};canh.events.once('shutdown',don);
}

PHAN.push({
  dung(canh){
    if(canh.scene.key!=='lang')return;
    const st=canh.cauCa={ok:false,o:{x:0,y:0}};
    canh.dich.push({o:st.o,r:15,cao:20,nhan:()=>S.mua.can?'Câu cá':'Ngắm hồ',lam:()=>S.mua.can?hoCau(canh):ngam(),an:()=>!st.ok});
  },
  lam(canh,t,dt,dung){
    const st=canh.cauCa;if(!st||canh.scene.key!=='lang'||dung)return;
    const p=diemBo(canh);st.ok=!!p;if(p){st.o.x=p[0];st.o.y=p[1]}
  }
});
SANG_NGAY.push(()=>{S.cauHom=0;return ''});
QUAY.push(()=>{
  const ds=Object.keys(CA).filter(l=>S.ca[l]>0);if(!ds.length)return null;
  const tien=ds.reduce((a,l)=>a+S.ca[l]*CA[l].gia,0);
  return {cau:`Cá: ${ds.map(l=>`${CA[l].ten} ${S.ca[l]}`).join(' · ')}.`,chon:[[`Bán hết cá (${tien}k)`,()=>{S.money+=tien;S.ca={};am('xu');UI.hud();UI.dong();UI.baoNho(`Đã bán cá, được ${tien}k.`)}]]};
});
