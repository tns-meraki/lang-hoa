// Tự kiểm thương nhân và đơn online: node v2/cong-cu/thu-thuong-nhan.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {S} from '../src/trang-thai.js';
import {hangTn,infoTn,giaoTn,coThuongNhan,CHO} from '../src/luat-thuong-nhan.js';
import {taoDonOnline,grobNhan,grobDi,DUONG_GROB} from '../src/luat-online.js';

// --- thương nhân
S.day=3;S.gio=180;S.money=1000;
assert.equal(coThuongNhan(),true);
const h=hangTn();assert.equal(h.length,3);assert.equal(h[0],'thanbi');assert.deepEqual(hangTn(),h);assert.deepEqual(hangTn(6),hangTn(6));
for(let d=3;d<60;d+=3){const x=hangTn(d);assert.equal(x.length,3);assert.equal(new Set(x).size,3);x.forEach(k=>assert.ok(infoTn(k).gia>=0))}
S.gio=0;assert.equal(coThuongNhan(),false);S.gio=180;S.day=4;assert.equal(coThuongNhan(),false);S.day=3;
const ngoai={themVat:()=>true,nuoiNgay:id=>S.nuoi.push(id)};
for(let i=0;i<5;i++)assert.ok(giaoTn('thanbi',ngoai).ok);
assert.equal(giaoTn('thanbi',ngoai).loi,'Hết lượt mua món này.');assert.equal(S.hat.thanbi,5);assert.deepEqual(hangTn(),h);
const k2=h.find(k=>k!=='thanbi'),f=infoTn(k2);
if(f.loai==='trai'){assert.equal(giaoTn(k2,ngoai).loi,'Cần mua đất sau vườn trước.');S.trai=true;assert.equal(giaoTn(k2,{themVat:()=>false}).loi,'Trại đầy rồi.')}
assert.ok(giaoTn(k2,ngoai).ok);assert.equal(S.tn.day,3);
assert.equal(giaoTn('ao:nope',ngoai).loi,'Thương nhân không bán món này.');
S.money=1;assert.equal(giaoTn('thanbi',ngoai).loi,'Hết lượt mua món này.');S.tn={day:0,mua:{}};assert.equal(giaoTn('thanbi',ngoai).loi,'Không đủ tiền.');

// --- đơn online
S.day=2;S.online=[];assert.equal(taoDonOnline(m=>m.tien),'');assert.equal(S.online.length,0);
S.day=5;assert.match(taoDonOnline(m=>m.tien*2),/đơn online mới/);assert.ok(S.online.length>=1&&S.online.length<=3);
const o=S.online[0];assert.equal(o.x,1);assert.equal(o.goi,null);assert.ok(o.tien%2===0);
S.online=[{tien:100,goi:{tim:3,tien:100}},{tien:100,goi:{tim:2,tien:100}},{tien:100,goi:{tim:1,tien:100}},{tien:50,goi:null}];S.money=0;
assert.deepEqual(grobNhan(),[110+100+80,3]);assert.equal(S.money,290);assert.equal(S.online.length,1);
S.online.push({tien:60,goi:{tim:2,tien:60}});
assert.match(grobDi(),/Lấy 1 đơn online, \+60k\. 1 đơn chưa gói bị hủy/);assert.equal(S.online.length,0);assert.equal(S.money,350);assert.equal(grobDi(),'');

// --- vị trí trong bản đồ làng không đè vật chắn
const d=JSON.parse(readFileSync(new URL('../ban-do/lang.tmj',import.meta.url)));
const va=d.layers.find(l=>l.name==='va').data,cung=(x,y)=>va[Math.floor(y/16)*d.width+Math.floor(x/16)]>0;
const [cx,cy,cw,ch]=CHO.chan;for(let x=cx;x<=cx+cw;x+=4)for(let y=cy;y<=cy+ch;y+=4)assert.ok(!cung(x,y),`chan ${x},${y}`);
for(const [x,y] of [CHO.leu,CHO.tham,CHO.ruong,CHO.zara,...CHO.den])assert.ok(!cung(x,y),`vat ${x},${y}`);
for(let i=1;i<DUONG_GROB.length;i++){const [a,b]=DUONG_GROB[i-1],[c,e]=DUONG_GROB[i],n=Math.ceil(Math.hypot(c-a,e-b)/4);
  for(let k=0;k<=n;k++)assert.ok(!cung(a+(c-a)*k/n,b+(e-b)*k/n),`duong ${i} ${k}`)}
console.log('OK');
