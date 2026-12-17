// Tự kiểm luật đơn hoa: node v2/cong-cu/thu-don-hang.mjs
import assert from 'node:assert/strict';
import {S,ngayMoi,choiMoi} from '../src/trang-thai.js';
import {IDS,KHACH} from '../src/du-lieu.js';
import {cham,thuong,nganSach,xong,taoDonNho,themTc,donNho,coNhiemVu,donCua,chuong,loiKhach} from '../src/luat-don.js';

choiMoi();
const c={hop:['hong','hoami'],ky:['tulip'],n:3,tien:100,giay:'hong'};
assert.equal(cham(c,{hong:3,hoami:1},'hong'),3);
assert.equal(cham(c,{hong:3,hoami:1},'nau'),2);       // sai giấy
assert.equal(cham(c,{hong:2,huongduong:2},'hong'),2); // hợp đúng nửa
assert.equal(cham(c,{huongduong:3,hong:1},'hong'),1); // hợp dưới nửa
assert.equal(cham(c,{hong:3,tulip:1},'hong'),1);      // có hoa kỵ

assert.deepEqual(thuong(c,{hong:3,hoami:1},3),[['Khách rất vui',5],['Phối hoa khéo',10]]);
assert.deepEqual(thuong(c,{hong:4},3),[['Khách rất vui',5]]);
assert.deepEqual(thuong(c,{hong:3},2),[]);
assert.equal(thuong(c,{hong:2,hongxanh:1},2)[0][1],30);
assert.equal(thuong({...c,hop:['camtucau']},{camtucau:3},3).find(x=>x[1]===20)?.length,2);

S.day=1;assert.equal(nganSach(c),100);
S.day=26;assert.equal(nganSach(c),200);
S.day=500;assert.equal(nganSach(c),300);              // trần gấp 3
assert.equal(nganSach({...c,x:1}),100);               // đơn online giữ nguyên

themTc('bin',250);assert.equal(S.tc.bin,100);themTc('bin',-500);assert.equal(S.tc.bin,0);

choiMoi();
assert.equal(coNhiemVu('bin'),true);assert.equal(coNhiemVu('batu'),false); // batu mo=2
S.orders.push({id:'bin',han:5});assert.equal(coNhiemVu('bin'),false);assert.ok(donCua('bin'));
assert.equal(chuong('bin').n,3);assert.ok(loiKhach('bin'));
xong('bin',3);assert.equal(S.tc.bin,15);assert.deepEqual(S.kh.bin.res,[3]);assert.equal(S.kh.bin.next,3);assert.equal(donCua('bin'),undefined);
assert.equal(chuong('bin'),KHACH.bin.chuyen[1]);
xong('bin',2);assert.equal(chuong('bin'),undefined);assert.equal(loiKhach('bin'),'');

// tạo đơn nhỏ: không quá 3, không trùng người, không cho người đang có đơn truyện
choiMoi();S.day=20;S.orders.push({id:'bin',han:9});
for(let k=0;k<300;k++){S.donNho=[];for(let j=0;j<6;j++)taoDonNho();
  assert.ok(S.donNho.length<=3);
  const ids=S.donNho.map(o=>o.id);assert.equal(new Set(ids).size,ids.length);assert.ok(!ids.includes('bin'));
  assert.ok(S.donNho.every(o=>o.han===S.day+2&&!/\{ai\}/.test(o.v+o.tot+o.duoc+o.te)&&IDS.includes(o.id)));}
assert.ok(S.donNho.length<=3);
S.donNho=[1,2,3].map(i=>({id:IDS[i],han:99}));assert.equal(taoDonNho(),'');assert.equal(S.donNho.length,3);

// đơn quá hạn khi sang ngày: đơn truyện tính 0 tim, đơn nhỏ trừ 2 thiện cảm
choiMoi();S.thoi='nang';S.tc.batu=10;S.tc.hanh=10;
S.orders=[{id:'bin',han:1}];S.donNho=[{id:'batu',han:1,v:'x',tot:'',duoc:'',te:'',hop:[],n:3,tien:50},{id:'hanh',han:5,v:'x',tot:'',duoc:'',te:'',hop:[],n:3,tien:50}];
S.noiHom={bin:1};S.tangHom={bin:1};
ngayMoi();
assert.equal(S.day,2);assert.equal(donCua('bin'),undefined);assert.deepEqual(S.kh.bin.res,[0]);assert.equal(S.tc.bin,0);
assert.equal(donNho('batu'),undefined);assert.equal(S.tc.batu,8);assert.ok(donNho('hanh'));assert.equal(S.tc.hanh,10);
assert.match(S.tin,/Đạt đợi không được/);assert.match(S.tin,/Bà Tư đã tự mua hoa/);
assert.deepEqual(S.noiHom,{});assert.deepEqual(S.tangHom,{});
assert.ok(S.donNho.length<=3);
console.log('OK');
