// Cảnh làng: hồ nước, nhà, dân làng.
import * as Phaser from 'phaser';
import {Canh,NhanVat} from './canh.js';
import {T,KHACH,IDS,THICH,HOA} from './du-lieu.js';
import {S,choiMoi} from './trang-thai.js';
import * as UI from './giao-dien.js';

const BIEN={'nha-tiem':['TIỆM HOA','#b0305a'],'nha-hat':['HẠT GIỐNG','#3c6b3a'],'nha-dung':['ĐỒ DÙNG','#3e5f8a'],'nha-tri':['TRANG TRÍ','#8a5a2e'],'nha-nha3':['THÚ CƯNG','#b35f25']};
const CHAO=['Chào nha. Trời hôm nay đẹp ghê.','Bạn đi đâu đó? Nhớ ghé hồ chơi, nước trong lắm.','Vườn nhà bạn dạo này lên hoa chưa?'];
const CHU_TIEM={olive:'Hạt của tôi hạt nào cũng nảy mầm, không nảy bạn cứ đem trả.',marco:'Làm vườn mà thiếu đồ tốt thì cực cái lưng lắm đó.',iris:'Nhà cửa có chút màu thì lòng cũng nhẹ hơn.',jade:'Tụi nhỏ bốn chân trong tiệm quý bạn lắm, hỏi thăm hoài.'};
const CHU_BIEN={font:'Agbalumo',dam:'400'};
const NUOC=[0,1,2,3];

export class Lang extends Canh{
  constructor(){super('lang')}
  create(d){
    const c=this.cache.tilemap.get('lang').data.layers.find(l=>l.name==='diem').objects.find(o=>o.name==='vao-'+(d.o||'tiem'));
    const nuoc=this.add.tileSprite(16*T,10*T,8*T,8*T,'nuoc',0).setOrigin(0).setDepth(-30);let k=0;
    this.time.addEvent({delay:380,loop:true,callback:()=>nuoc.setFrame(NUOC[k=(k+1)%4])});
    this.dungCanh('lang',c.x,c.y+(d.o==='vuon'?16:12));
    for(const v of this.vat){
      if(v.ten==='bang-vuon')this.chu(v.x,v.y-19,'Vườn hoa',9,{...CHU_BIEN,mau:'#3c6b3a'}).setDepth(v.depth+1);
      const b=BIEN[v.ten];if(b)this.chu(v.x-T/2,v.y-43,b[0],8,{...CHU_BIEN,mau:b[1]}).setDepth(v.depth+1);
    }
    this.dungDan();this.dungCua();this.buomBay(7,3*T,5*T,34*T,18*T);
    this.dau=!!d.dau;UI.thanh(false);UI.hud();
    if(d.tin)this.time.delayedCall(500,()=>UI.noi({ten:'Sáng rồi',cau:d.tin}));
  }
  dungCua(){
    const them=(n,nhan,lam,r=17,cao=29)=>this.dich.push({o:this.diem['vao-'+n],r,nhan,lam,cao});
    them('tiem','Tiệm hoa',()=>this.tiemHoa());them('hat','Tiệm hạt giống',()=>UI.tiemHat());
    for(const [n,t] of [['dung','Tiệm đồ dùng'],['tri','Tiệm trang trí'],['nha3','Tiệm thú cưng']])them(n,t,()=>UI.baoNho(t+' chưa mở trong bản thử.'));
    them('vuon','Vào vườn',()=>this.sangCanh('vuon'),15,20);
  }
  tiemHoa(){
    const kho=Object.keys(HOA).filter(f=>S.stock[f].length).map(f=>`${HOA[f].ten} ${S.stock[f].length}`).join(', ');
    UI.noi({ten:'Tiệm hoa của bạn',cau:kho?`Trong kho đang có: ${kho}.`:'Kho hoa đang trống. Ra vườn hái vài bông nhé.',chon:[['Ở lại',UI.dong],['Đi ngủ',()=>this.nguDi()]]});
  }
  dungDan(){
    this.dan=IDS.map(id=>{
      const [a,b]=this.oTrong(KHACH[id].o),n=new NhanVat(this,(a+.5)*T,(b+.9)*T,id);
      n.goc=[n.x,n.y];n.nghi=Math.random()*3;n.setImmovable(true);
      n.the=this.chu(n.x,n.y+5,KHACH[id].ten,5,{vien:'#fdf3dc'}).setDepth(4900);
      this.dich.push({o:n,r:23,nhan:KHACH[id].ten,lam:()=>this.troChuyen(n)});
      return n;
    });
    this.physics.add.collider(this.dan,this.va,n=>{n.toi=null;n.nghi=.8});this.physics.add.collider(this.nc,this.dan);
  }
  // ô trống gần nhất, phòng khi bản đồ được sửa đè lên chỗ đứng
  oTrong([a,b]){
    for(let r=0;r<6;r++)for(let j=b-r;j<=b+r;j++)for(let i=a-r;i<=a+r;i++)if(Math.max(Math.abs(i-a),Math.abs(j-b))===r&&this.va.getTileAt(i,j,true)?.index<1)return [i,j];
    return [a,b];
  }
  troChuyen(n){
    const id=n.id,chon=[['Tạm biệt',UI.dong]];n.nhin(this.nc);
    if(id==='olive')chon.unshift(['Xem hạt giống',()=>{UI.dong();UI.tiemHat()}]);
    UI.noi({ten:KHACH[id].ten,id,cau:(CHU_TIEM[id]||CHAO[(S.day+IDS.indexOf(id))%CHAO.length])+(S.tc[id]>=50?` Mà nói nhỏ nè, tôi mê ${HOA[THICH[id]].ten.toLowerCase()} lắm.`:''),chon});
  }
  lam(t,dt,dung){
    for(const n of this.dan){
      n.the.setPosition(n.x,n.y+5);const gan=!this.dau&&Math.hypot(n.x-this.nc.x,n.y-this.nc.y)<25;
      if(gan||dung&&!this.dau){n.di(0,0);if(gan)n.nhin(this.nc);continue}
      if(n.nghi>0){n.nghi-=dt;n.di(0,0);continue}
      if(!n.toi){const r=KHACH[n.id].tiem?22:46;n.toi=n.goc.map(v=>v+Phaser.Math.Between(-r,r))}
      const dx=n.toi[0]-n.x,dy=n.toi[1]-n.y,r=Math.hypot(dx,dy);
      if(r<2){n.toi=null;n.nghi=1.5+Math.random()*4;continue}
      n.di(dx/r*26,dy/r*26);
    }
  }
  // gọi từ màn hình chính
  vaoChoi(moi){
    this.dau=false;if(moi){choiMoi();UI.hud()}
    UI.noi({ten:'Làng hoa',cau:moi?'Chào mừng bạn về làng! Vườn ở ngay bên trái tiệm hoa. Hết hạt thì ghé Tiệm hạt giống, phía trên bên phải hồ.':S.tin||'Chào mừng bạn trở lại.',chon:[['Đi thôi',UI.dong]]});
  }
}
