// Khởi động: tải hình, tạo hoạt ảnh, mở màn hình chính.
import * as Phaser from 'phaser';
import {IDS,AO,DO,THU,THU_TRAI} from './du-lieu.js';
import {Lang} from './lang.js';
import {Vuon} from './vuon.js';
import {Trong} from './tiem.js';
import {Trai} from './trai.js';
// tính năng tự đăng ký vào dau-noi.js; thứ tự ở đây là thứ tự chạy
import './cua-hang.js';
import './don-hang.js';
import './dan-lang.js';
import './thu-cung.js';
import './cau-ca.js';
import './thuong-nhan.js';
import './shipper.js';
import * as UI from './giao-dien.js';

const BAN=['nam','nu'].flatMap(g=>Object.keys(AO).map(k=>`ao-${g}-${k}`)); // người chơi: khung 16×20
const NGUOI=[...IDS,'thuongnhan','grob'];
const BAN_DO=['lang','vuon','trong','trai'];

class Khoi extends Phaser.Scene{
  constructor(){super('khoi')}
  preload(){
    const l=this.load,da=new Set();
    l.on('loaderror',f=>UI.loiTai('Không tải được '+f.key+'. Bạn thử tải lại trang nhé.'));
    for(const b of BAN_DO)l.tilemapTiledJSON(b,`ban-do/${b}.tmj`);
    for(const n of ['g-co','g-duong','g-dat','g-rao','nuoc'])l.spritesheet(n,`hinh/${n}.png`,{frameWidth:16,frameHeight:16});
    for(const i of NGUOI)l.spritesheet('nv-'+i,`hinh/nv-${i}.png`,{frameWidth:16,frameHeight:16});
    for(const i of BAN)l.spritesheet('nv-'+i,`hinh/${i}.png`,{frameWidth:16,frameHeight:20});
    for(const k in THU)l.spritesheet('thu-'+k,`hinh/thu-${k}.png`,{frameWidth:32,frameHeight:24});
    for(const k in THU_TRAI)l.spritesheet('vat-'+k,`hinh/vat-${k}.png`,{frameWidth:48,frameHeight:40});
    for(const k in DO)if(DO[k].o)l.spritesheet('noi-'+k,`hinh/noi-${k}.png`,{frameWidth:48,frameHeight:40});
    for(const n of ['san-pham','ca'])l.spritesheet(n,`hinh/${n}.png`,{frameWidth:16,frameHeight:16});
    l.spritesheet('ngoai-meo','hinh/ngoai-meo.png',{frameWidth:16,frameHeight:24});
    for(const n of ['hoa','sang','cham','icon','leu','tham-hang','ruong','xe-grob','ngoai-bang','ngoai-chuong','ngoai-den'])l.image(n,`hinh/${n}.png`);
    // hình của vật trong Tiled: lấy danh sách từ chính file bản đồ
    for(const b of BAN_DO)l.once('filecomplete-tilemapJSON-'+b,()=>{
      for(const t of this.cache.tilemap.get(b).data.tilesets.find(t=>t.name==='vat').tiles){const n=t.image.match(/([^/]+)\.png$/)[1];if(!da.has(n)){da.add(n);l.image(n,`hinh/${n}.png`)}}
    });
  }
  async create(){
    this.textures.get('sang').setFilter(Phaser.Textures.FilterMode.LINEAR);
    const h=this.textures.get('hoa'); // khung "cột-giai đoạn" là cây, "cột-dau" là bông
    for(let c=0;c<15;c++){h.add(c+'-dau',0,c*16,16,16,16);[[32,16],[48,16],[72,24],[96,32]].forEach(([y,cao],g)=>h.add(`${c}-${g}`,0,c*16,y,16,cao))}
    for(const i of [...NGUOI,...BAN]){
      const k='nv-'+i,hang=this.textures.get(k).getSourceImage().height/(i.startsWith('ao-')?20:16); // có người chỉ có 2 khung đi
      for(let d=0;d<4;d++)this.anims.create({key:`${k}-${d}`,frames:this.anims.generateFrameNumbers(k,{frames:Array.from({length:hang},(_,r)=>r*4+d)}),frameRate:hang>2?8:5,repeat:-1});
    }
    // chờ phông chữ, nhưng không quá 3 giây
    await Promise.race([Promise.allSettled(['400 40px Agbalumo','700 40px "Be Vietnam Pro"'].map(f=>document.fonts.load(f,'Làng hoa ạếữ'))),new Promise(r=>setTimeout(r,3000))]);
    this.scene.start('lang',{dau:true});
    UI.manHinhChinh(moi=>game.scene.getScene('lang').vaoChoi(moi));
  }
}

const dpr=()=>Math.min(3,devicePixelRatio||1);
const game=new Phaser.Game({
  type:Phaser.AUTO,parent:'game',backgroundColor:'#9bd3c4',pixelArt:true,banner:false,
  scale:{mode:Phaser.Scale.NONE,width:innerWidth*dpr(),height:innerHeight*dpr(),zoom:1/dpr()},
  physics:{default:'arcade'},input:{activePointers:3},
  scene:[Khoi,Lang,Vuon,Trong,Trai]});
addEventListener('resize',()=>{game.scale.setZoom(1/dpr());game.scale.resize(innerWidth*dpr(),innerHeight*dpr())});
// iOS bỏ qua user-scalable=no nên phải chặn chụm và chạm đúp
for(const s of ['gesturestart','dblclick'])document.addEventListener(s,e=>e.preventDefault(),{passive:false});
if(['localhost','127.0.0.1'].includes(location.hostname))window.game=game; // để thử trong console
