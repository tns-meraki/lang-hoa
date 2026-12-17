// Tự kiểm luật chơi: node v2/cong-cu/thu.mjs
import assert from 'node:assert/strict';
import {S,lamO,ngayMoi,muaHat,moManh,viecO,choiMoi} from '../src/trang-thai.js';
S.seed='huongduong';
assert.equal(lamO(3,3).viec,'trong');assert.equal(S.hat.huongduong,3);
assert.equal(lamO(3,3).viec,'tuoi');assert.equal(viecO(3,3),null);
S.thoi='nang';for(let d=0;d<2;d++){S.o['3,3'].wet=true;ngayMoi()}
assert.equal(viecO(3,3),'hai');const n=S.stock.huongduong.length;
assert.equal(lamO(3,3).f,'huongduong');assert.equal(S.stock.huongduong.length,n+1);assert.equal(S.o['3,3'],undefined);
assert.equal(viecO(11,3),'mo');assert.equal(viecO(0,0),null);
S.money=10;assert.equal(moManh(),false);assert.equal(S.mo,1);
assert.equal(muaHat('hoami',5),true);assert.equal(S.money,5);assert.equal(muaHat('hoami',6),false);assert.equal(muaHat('cauvong',1),false);
S.hat.hong=0;S.seed='hong';assert.match(lamO(4,4).loi,/Hết hạt/);
choiMoi();assert.equal(S.day,1);assert.deepEqual(S.o,{});
console.log('OK');
