// 发音组件：录音地址稳定、没有录音时选对设备音色、顺序播放和中途停止。
import test from 'node:test';
import assert from 'node:assert/strict';
import {clipPath,pickVoice,playVoice,stopVoice} from '../apps/shared/voice.js';

test('the same words always map to the same recording',()=>{
 assert.equal(clipPath('« L’été »'),clipPath("L'été"));
 assert.equal(clipPath('e\u0301te\u0301'),clipPath('été'));
 assert.notEqual(clipPath('ou'),clipPath('où'));
 assert.match(clipPath('bonjour'),/^\/voix\/[0-9a-f]{2}\/[0-9a-f]{14}\.mp3$/);
});
test('device fallback avoids novelty voices',()=>{
 const v=(name,lang)=>({name,lang});
 assert.equal(pickVoice([v('Eddy (French (France))','fr-FR'),v('Thomas','fr-FR'),v('Amélie','fr-CA')]).name,'Thomas');
 assert.equal(pickVoice([v('Hortense','fr-FR'),v('Google français','fr-FR')]).name,'Google français');
 assert.equal(pickVoice([v('Samantha','en-US')]),null);
});
test('plays items in order, reports missing sound, and stops',()=>{
 let audio;globalThis.Audio=class{constructor(){audio=this;}play(){return Promise.resolve();}pause(){}};
 const seen=[];let done;
 playVoice(['un','','deux'],{onItem:i=>seen.push(i),onDone:ok=>{done=ok;}});
 assert.equal(audio.src,clipPath('un'));audio.onended();
 assert.equal(audio.src,clipPath('deux'));audio.onerror();
 assert.deepEqual(seen,[0,2]);assert.equal(done,false);
 done=undefined;playVoice(['un']);const end=audio.onended;stopVoice();end();
 assert.equal(done,undefined);delete globalThis.Audio;
});
