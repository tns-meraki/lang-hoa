// Tự kiểm mốc thưởng sổ hoa: node v2/cong-cu/thu-so-hoa.mjs
import assert from 'node:assert/strict';
import {BST,THUONG} from '../src/du-lieu.js';
import {S,choiMoi} from '../src/trang-thai.js';
import {daTim,nhanQuaSo,xongSo,MOC_SO} from '../src/so-hoa-luat.js';
choiMoi();S.bst={};S.bstQua=0;S.money=0;S.hat={};S.mua={};
assert.equal(daTim(),0);assert.equal(nhanQuaSo(),null);
const nua=Math.ceil(BST.length/2);
BST.slice(0,nua-1).forEach(f=>S.bst[f]=1);assert.equal(nhanQuaSo(),null);
S.bst[BST[nua-1]]=2;assert.equal(daTim(),nua);
assert.equal(nhanQuaSo(),MOC_SO[0]);assert.equal(S.money,100);assert.equal(S.bstQua,1);
assert.equal(nhanQuaSo(),null); // mốc 2 chưa đủ, không nhận lại mốc 1
THUONG.forEach(f=>S.bst[f]=1);assert.equal(nhanQuaSo(),MOC_SO[1]);assert.equal(S.hat.thanbi,5);
assert.equal(nhanQuaSo(),null);assert.equal(xongSo(),false);
BST.forEach(f=>S.bst[f]=1);assert.equal(nhanQuaSo(),MOC_SO[2]);assert.equal(S.mua.binhPhaLe,1);
assert.equal(xongSo(),true);assert.equal(nhanQuaSo(),null);assert.equal(S.bstQua,3);
// nhảy cóc: đủ hết nhưng mới nhận mốc 1 thì vẫn phải nhận lần lượt
S.bstQua=0;S.money=0;assert.equal(nhanQuaSo(),MOC_SO[0]);assert.equal(S.bstQua,1);assert.equal(S.money,100);
console.log('OK');
