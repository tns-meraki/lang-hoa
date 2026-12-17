// Thương nhân Zara: dựng trại gần hồ ngày S.day%3===0 từ 8h đến 20h. Luật bán hàng ở luat-thuong-nhan.js.
import {CAU_TN} from './du-lieu.js';
import {S,gieo} from './trang-thai.js';
import {PHAN,SANG_NGAY} from './dau-noi.js';
import {NhanVat} from './canh.js';
import {hinhDo} from './cua-hang.js';
import {nuoiNgay} from './thu-cung.js';
import {themVat} from './trai.js';
import * as UI from './giao-dien.js';
import {coThuongNhan,hangTn,infoTn,giaoTn,CHO} from './luat-thuong-nhan.js';

const NGOAI={themVat,nuoiNgay};
const hat=`<i style="position:relative;display:inline-block;width:48px;height:48px">${UI.hoa('hoami',0)}<b style="position:absolute;inset:0;display:grid;place-items:center;font-size:24px;color:#fff;text-shadow:0 2px 0 #3d2a3c,0 0 3px #3d2a3c">?</b></i>`;
const hinh=f=>f.loai==='thanbi'?hat:f.loai==='ao'?UI.hinh(`ao-${S.gioi}-${f.id}`,0,0,16,20,2.4):f.loai==='nha'?hinhDo(f.id):f.loai==='thu'?UI.hinh('thu-'+f.id,0,0,32,24,1.5):UI.hinh('vat-'+f.id,0,0,48,40,1);

function moHang(){
  UI.cuaHang('Hàng của Zara',()=>{
    const da=S.tn.day===S.day?S.tn.mua:{};
    return [{mon:hangTn().map(k=>{
      const f=infoTn(k),n=da[k]||0,het=n>=f.max;
      return {hinh:hinh(f),ten:f.ten,mo:f.mo,co:f.max>1?`Lượt này đã mua ${n}/${f.max}`:'',da:het&&f.max===1,
        nut:[{t:het?'Hết lượt':`Mua ${f.gia}k`,gia:f.gia,tat:het,lam:()=>{
          const r=giaoTn(k,NGOAI);if(r.loi){UI.baoNho(r.loi);return false}UI.baoNho(`Đã mua ${r.ten}!`);
        }}]};
    })}];
  });
}
const noi=()=>UI.noi({ten:'Zara',id:'thuongnhan',cau:gieo(CAU_TN),phu:'Ba ngày ta mới ghé một lần, mỗi lượt chỉ bán 3 món thôi nhé.',chon:[['Xem hàng',moHang],['Tạm biệt',UI.dong]]});

// Đèn lồng nhỏ cắm cọc
function denLong(canh,x,y){
  const d=canh.add.graphics({x,y}).setDepth(y);
  d.fillStyle(0x6e4a5c).fillRect(-.5,-12,1,12).fillRect(-3,-13,6,1).fillRect(-3,-7,6,1).fillStyle(0xd9453d).fillRect(-2.5,-12,5,5).fillStyle(0xffd27a).fillRect(-1,-11,2,3);
  return d;
}

PHAN.push({
  dung(canh){
    if(canh.scene.key!=='lang')return;
    const [lx,ly]=CHO.leu,[tx,ty]=CHO.tham,[rx,ry]=CHO.ruong,[zx,zy]=CHO.zara,[vx,vy,vw,vh]=CHO.vung;
    const zara=new NhanVat(canh,zx,zy,'thuongnhan'),
      chan=[canh.themChan(...CHO.chan),canh.themChan(zx-4,zy-4,8,4)],
      trai=[canh.add.image(lx,ly,'leu').setOrigin(.5,1).setDepth(ly),canh.add.image(tx,ty,'tham-hang').setDepth(-4),canh.add.image(rx,ry,'ruong').setOrigin(.5,1).setDepth(ry),
        zara,zara.bong,...CHO.den.flatMap(([x,y])=>[denLong(canh,x,y),canh.themDen(x,y-9,26)])];
    // hoa, nấm nhỏ nằm dưới trại thì ẩn khi trại có mặt
    const duoi=canh.vat.filter(v=>/^(nho|hoa|bui|la)/.test(v.ten)&&v.x+v.width/2>vx&&v.x-v.width/2<vx+vw&&v.y>vy&&v.y-v.height<vy+vh);
    const st=canh.tn={co:null,zara};
    const ap=co=>{
      st.co=co;trai.forEach(v=>v.setVisible(co));duoi.forEach(v=>v.setVisible(!co));
      chan.forEach(z=>{z.setActive(co);z.body.enable=co});
    };
    st.ap=ap;ap(coThuongNhan());
    canh.dich.push({o:zara,r:26,cao:26,nhan:'Zara',lam:noi,an:()=>!st.co});
  },
  lam(canh,t,dt,dung){
    const st=canh.tn;if(!st||canh.scene.key!=='lang')return;
    const co=coThuongNhan();
    if(co!==st.co){
      st.ap(co);
      if(co)UI.baoNho('Thương nhân Zara vừa dựng trại gần hồ!');
    }
    const z=st.zara;if(co&&!dung)Math.hypot(canh.nc.x-z.x,canh.nc.y-z.y)<56?z.nhin(canh.nc):z.nhin({x:z.x,y:z.y+1});
  }
});
SANG_NGAY.push(()=>S.day%3===0?'Thương nhân đã dựng trại gần hồ!':'');
