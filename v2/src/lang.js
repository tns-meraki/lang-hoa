// Cảnh làng: hồ nước, nhà, dân làng.
import {Canh} from './canh.js';
import {T} from './du-lieu.js';
import {S,choiMoi} from './trang-thai.js';
import {moTiem} from './cua-hang.js';
import * as UI from './giao-dien.js';

const BIEN={'nha-tiem':['TIỆM HOA','#b0305a'],'nha-hat':['HẠT GIỐNG','#3c6b3a'],'nha-dung':['ĐỒ DÙNG','#3e5f8a'],'nha-tri':['TRANG TRÍ','#8a5a2e'],'nha-nha3':['THÚ CƯNG','#b35f25']};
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
    this.dungCua();this.buomBay(7,3*T,5*T,34*T,18*T);
    this.dau=!!d.dau;UI.thanh(false);UI.hud();this.noiPhan();
  }
  dungCua(){
    const them=(n,nhan,lam,r=17,cao=29)=>this.dich.push({o:this.diem['vao-'+n],r,nhan,lam,cao});
    them('tiem','Vào tiệm hoa',()=>this.sangCanh('trong'));
    for(const [n,t] of [['hat','Tiệm hạt giống'],['dung','Tiệm đồ dùng'],['tri','Tiệm trang trí'],['nha3','Tiệm thú cưng']])them(n,t,()=>moTiem(n));
    them('vuon','Vào vườn',()=>this.sangCanh('vuon'),15,20);
  }
  // gọi từ màn hình chính
  vaoChoi(moi){
    this.dau=false;if(moi){choiMoi();UI.hud()}
    UI.noi({ten:'Làng hoa',cau:moi?'Chào mừng bạn về làng! Vườn ở ngay bên trái tiệm hoa. Hết hạt thì ghé Tiệm hạt giống, phía trên bên phải hồ.':S.tin||'Chào mừng bạn trở lại.',chon:[['Đi thôi',UI.dong]]});
  }
}
