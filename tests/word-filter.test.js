// 题库词书去噪与题库 → 生词本。
import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanBook,isNoiseWord} from '../apps/shared/word-filter.js';

test('去掉虚词、缩合、命令式和词形还原出错的假词', ()=>{
 for(const w of ['a','a-t-il','dans','dan','lea','pleuvoir',"qu'il",'écrivez','n.-é.'])assert.equal(isNoiseWord(w),true,w);
 for(const w of ['abeille','justifier','entreprise','assez'])assert.equal(isNoiseWord(w),false,w);
 assert.equal(isNoiseWord('achats',new Set(['achat'])),true);
 assert.equal(isNoiseWord('acheté',new Set(['acheter'])),true);
});
test('按出现次数排序，常考词在前', ()=>{
 assert.deepEqual(cleanBook(['a','abeille','travail','avoir','projet'],{travail:['x','y'],projet:['x'],abeille:[]}),['travail','projet','abeille']);
});
