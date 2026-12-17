// Tự kiểm luật trại: node v2/cong-cu/thu-trai.mjs
import assert from 'node:assert/strict';
import {S} from '../src/trang-thai.js';
import {themVat,muaDat,choAn,vuotVe,nhatSP,sangNgay,tienSP,banSP,dsSP} from '../src/luat-trai.js';
Object.assign(S,{trai:false,vat:[],sp:{},thucAnTrai:0,money:300,day:1});
assert.equal(themVat('ga'),false);                       // chưa có đất
assert.equal(muaDat(),true);assert.equal(S.money,50);assert.equal(muaDat(),false);
assert.equal(themVat('xyz'),false);assert.equal(themVat('ga'),true);assert.equal(themVat('bo'),true);
for(let i=0;i<6;i++)themVat('vit');assert.equal(S.vat.length,8);assert.equal(themVat('heo'),false); // tối đa 8
S.vat.length=2;const [ga,bo]=S.vat;
S.thucAnTrai=10;S.money=0;
assert.equal(choAn(ga),true);assert.equal(ga.tc,8);assert.equal(S.thucAnTrai,9);assert.equal(choAn(ga),false); // một lần/ngày
assert.equal(vuotVe(ga),true);assert.equal(ga.tc,11);assert.equal(vuotVe(ga),false);
S.thucAnTrai=0;assert.equal(choAn(bo),false);          // hết cỏ
S.day=2;sangNgay();assert.equal(ga.sp,1);assert.equal(ga.anHom,0);assert.equal(ga.vv,0);assert.equal(bo.sp,0);
bo.anHom=1;S.day=3;sangNgay();assert.equal(bo.sp||0,0);  // bò 2 ngày một lần, ngày lẻ chưa ra
bo.anHom=1;bo.tc=60;S.day=4;sangNgay();assert.equal(bo.sp,2);
assert.equal(nhatSP(ga),1);assert.equal(nhatSP(ga),0);assert.equal(S.sp.ga,1);nhatSP(bo);
assert.deepEqual(dsSP(),['ga','bo']);assert.equal(tienSP(),6+2*20);
assert.equal(banSP(),46);assert.equal(S.money,46);assert.deepEqual(S.sp,{});
console.log('luat-trai ok');
