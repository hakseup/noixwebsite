// 法国新闻实时接口：RSS 解析、源切换，以及每日一词/一句的轮换。
import test from 'node:test';
import assert from 'node:assert/strict';
import {parseFeed,actualites,FEEDS} from '../cloud/actualites.mjs';
import {dailyWord,dailySentence,parisDay,COUNTS} from '../src/daily.js';

const RSS=`<?xml version="1.0"?><rss xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"><channel><title>x</title>
<item><title><![CDATA[Neige : l&#039;Alsace en vigilance orange]]></title><link>https://www.francetvinfo.fr/meteo/neige.html</link><pubDate>Fri, 18 Dec 2026 14:05:00 +0100</pubDate><description><![CDATA[<p>Les flocons sont attendus &amp; le froid aussi.</p>]]></description></item>
<item><title>Journal en français facile du 17/12/2026</title><link>https://francaisfacile.rfi.fr/fr/podcasts/journal-en-fran%C3%A7ais-facile/20261217</link><pubDate>Thu, 17 Dec 2026 20:00:00 GMT</pubDate><enclosure url="https://aod.rfi.fr/jff-20261217.mp3" type="audio/mpeg" length="1"/><itunes:duration>00:10:02</itunes:duration></item>
<item><title>Sans lien</title><link>javascript:alert(1)</link></item>
</channel></rss>`;

test('parseFeed lit les titres, dates, liens et audios',()=>{
 const items=parseFeed(RSS,'franceinfo');
 assert.equal(items.length,2,'les liens non http sont écartés');
 assert.equal(items[0].title,"Neige : l'Alsace en vigilance orange");
 assert.equal(items[0].summary,'Les flocons sont attendus & le froid aussi.');
 assert.equal(items[0].date,Date.parse('2026-12-18T13:05:00Z'));
 assert.equal(items[1].audio,'https://aod.rfi.fr/jff-20261217.mp3');
 assert.equal(items[1].minutes,10);
});

test('actualites passe au flux suivant quand le premier échoue',async()=>{
 const seen=[];
 const fetcher=async url=>{seen.push(url);if(url===FEEDS.breves[0].url)return new Response('down',{status:503});return new Response(RSS,{status:200});};
 const data=await actualites({fetcher});
 assert.ok(seen.includes(FEEDS.breves[1].url));
 assert.equal(data.breves[0].source,FEEDS.breves[1].source);
 assert.equal(data.audios.length,1);
 assert.equal(data.breves[0].audio,undefined);
});

test('actualites renvoie des listes vides si tout est hors ligne',async()=>{
 const data=await actualites({fetcher:async()=>{throw new Error('offline');}});
 assert.deepEqual([data.breves,data.audios],[[],[]]);
});

test('le mot et la phrase changent chaque jour (heure de Paris)',()=>{
 assert.ok(COUNTS.words>=60&&COUNTS.sentences>=60);
 // 23 h 30 à Paris le 18 = encore le 18 ; 23 h 30 UTC le 18 = déjà le 19 à Paris.
 assert.equal(parisDay(new Date('2026-12-18T22:30:00Z')),parisDay(new Date('2026-12-18T08:00:00Z')));
 assert.equal(parisDay(new Date('2026-12-18T23:30:00Z')),parisDay(new Date('2026-12-18T08:00:00Z'))+1);
 const words=new Set(),sentences=new Set();
 for(let i=0;i<COUNTS.sentences;i++){const d=new Date(Date.UTC(2027,0,1+i,12));words.add(dailyWord(d).fr);sentences.add(dailySentence(d).fr);}
 assert.equal(sentences.size,COUNTS.sentences,'toutes les phrases passent avant de se répéter');
 assert.ok(words.size>=Math.min(COUNTS.words,COUNTS.sentences));
 for(const w of words)assert.ok(w);
});
