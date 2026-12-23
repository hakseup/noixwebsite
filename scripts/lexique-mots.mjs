// 列出站内词典里的所有单词（不含短语），供 scripts/phonetique.py 生成音标。
import {mkdtempSync,readdirSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {buildLexique} from './build-lexique.mjs';

const dir=mkdtempSync(join(tmpdir(),'mots-')),words=new Set();
buildLexique('apps/c1/public/dictionary',dir);
for(const f of readdirSync(dir).filter(f=>f.endsWith('.json')))for(const list of Object.values(JSON.parse(readFileSync(join(dir,f),'utf8'))))for(const e of list)if(e.g&&!/\s/.test(e.w))words.add(e.w);
rmSync(dir,{recursive:true});
process.stdout.write(JSON.stringify([...words].sort()));
