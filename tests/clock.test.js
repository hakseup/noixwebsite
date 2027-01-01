// 核桃钟：计时、收获核桃、长短休轮换、按天统计。
import test from 'node:test';
import assert from 'node:assert/strict';
import {normalize,start,pause,resume,remaining,complete,taskToday,week,dayKey} from '../src/clock-core.js';

const T0=new Date(2027,0,4,9,0).getTime();
test('专注开始、暂停、继续，剩余时间正确',()=>{
 let s=normalize({settings:{focus:25}});
 s=start(s,'s0',T0);assert.equal(remaining(s,T0+60000),24*60000);
 s=pause(s,T0+60000);assert.equal(remaining(s,T0+999999),24*60000);
 s=resume(s,T0+120000);assert.equal(remaining(s,T0+180000),23*60000);
});
test('专注结束记一颗核桃，第 4 颗后长休，休息结束回到专注',()=>{
 let s=normalize({settings:{autoBreak:true}});
 for(let i=1;i<=4;i++){s=start(s,'s1',T0+i*3600000);s=complete(s);
  assert.equal(s.timer.mode,i===4?'long':'short');assert.equal(s.timer.status,'running');
  s=complete(s);assert.equal(s.timer.mode,'focus');assert.equal(s.timer.status,'idle');}
 assert.equal(s.log.length,4);assert.equal(taskToday(s.log,'s1',T0),4);
 assert.equal(taskToday(s.log,'s1',T0+86400000),0);
});
test('不自动休息时停在休息前；一周统计按天分组',()=>{
 let s=normalize({settings:{autoBreak:false}});
 s=complete(start(s,null,T0));assert.equal(s.timer.status,'idle');assert.equal(s.timer.mode,'short');
 s={...s,log:[...s.log,{at:T0-86400000,min:25,task:null}]};
 const w=week(s.log,T0);assert.equal(w.length,7);assert.equal(w[6].count,1);assert.equal(w[6].min,25);assert.equal(w[5].count,1);assert.equal(w[6].key,dayKey(T0));
});
