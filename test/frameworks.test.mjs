// The plain things a game breaks on: each framework says yes to a good file and no to planted faults, one by one.
import test from 'node:test';import assert from 'node:assert/strict';
import {existsSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';import {spawnSync} from 'node:child_process';
import {check as fits,faults,guess,names,page as schemaPage,schema} from '../frameworks/schema-check/check.mjs';
import {Controls,check as controls,help} from '../frameworks/controls/controls.mjs';
import {prove,Saves,memory} from '../frameworks/saves/saves.mjs';
import {Talk,check as talk,map} from '../frameworks/talk/talk.mjs';
import {check as economy,play} from '../frameworks/economy/economy.mjs';
import {check as wordsCheck,pretend,words} from '../frameworks/words/words.mjs';
import {check as credits,page as thanks} from '../frameworks/credits/credits.mjs';
import {board,check as shots,plan,subtitles} from '../frameworks/shots/shots.mjs';
import {better,join as joined,ask} from '../frameworks/grading/grading.mjs';
const R=join(dirname(fileURLToPath(import.meta.url)),'..'),read=f=>readFileSync(join(R,f),'utf8'),ex=n=>JSON.parse(read(`schemas/examples/${n}.json`)),cli=(f,...a)=>{const r=spawnSync(process.execPath,[join(R,'frameworks',f),...a],{cwd:R,encoding:'utf8',timeout:60000});return{code:r.status,out:r.stdout}},tmp=()=>mkdtempSync(join(tmpdir(),'fw-'));
// change a copy of an example, and one fault with these words has to be found
const plant=(n,check,change,want)=>{const x=ex(n);change(x);const F=check(x).faults;assert.ok(F.some(f=>want.test(f)),`${want} not in ${JSON.stringify(F)}`)};

test('every data file fits its schema, every schema has an example, and the page is up to date',()=>{
  assert.equal(cli('schema-check/check.mjs','all').code,0);const I=JSON.parse(read('schemas/index.json'));assert.deepEqual(Object.keys(I).sort(),names());
  for(const n of names()){assert.ok(I[n].by.every(f=>existsSync(join(R,f))),n);if(n!=='skill')assert.equal(guess(join(R,`schemas/examples/${n}.json`))[0].n,n)}
  assert.equal(read('schemas/README.md'),schemaPage(),'run: node frameworks/schema-check/check.mjs pages')});
test('every skill fits the schema of skills',()=>{for(const n of readdirSync(join(R,'skills')))assert.deepEqual(fits(join(R,`skills/${n}/SKILL.md`),'skill').faults,[],n)});
test('the checker says what is wrong in words, and does not skip what it does not know',()=>{
  const S=schema('world'),w=ex('world');delete w.motto;w.colors.night='blue';w.goods[1].price='12';const F=faults(w,S).join('\n');
  assert.match(F,/"motto" is missing/);assert.match(F,/colors\.night: "blue" does not look right\. Like this/);assert.match(F,/goods\[2\]\.price: has to be a number, not "12"/);
  assert.match(faults({actions:{a:{say:'x',keys:[],tuch:'tap'}}},schema('controls'))[0],/nobody reads "tuch"\. Did you mean "touch"/);
  const g=ex('talk'),q=g.lines.hello.answers[0];q.goto=q.to;delete q.to;assert.ok(faults(g,schema('talk')).includes('lines.hello.answers[1]: nobody reads "goto". Did you mean "to"?'));
  assert.throws(()=>faults(1,{maximun:3}),/does not know the word "maximun"/);assert.throws(()=>faults(1,{$ref:'#/$defs/no'}),/leads nowhere/);
  assert.deepEqual(faults({a:1,b:2},{const:{b:2,a:1}}),[]);
  const d=tmp();writeFileSync(join(d,'a.json'),'{');writeFileSync(join(d,'v.jsonl'),'{"choice":{"a":"b"},"good":true}\n{"choice":{},"good":1}\n');
  assert.equal(cli('schema-check/check.mjs',join(d,'a.json')).code,2);const r=cli('schema-check/check.mjs',join(d,'v.jsonl'),'vote');assert.equal(r.code,1);assert.match(r.out,/line 2/)});

test('controls: planted faults are found',()=>{
  assert.deepEqual(controls(ex('controls')).faults,[]);assert.match(help(ex('controls')),/Jump \| space or up arrow \| tap \| a/);
  plant('controls',controls,x=>x.actions.duck.keys.push('Space'),/"jump" and "duck" both use space/);
  plant('controls',controls,x=>delete x.actions.jump.touch,/"jump" cannot be done with a finger/);
  plant('controls',controls,x=>x.actions.jump.keys=['Tab'],/moves the focus/);
  plant('controls',controls,x=>{x.actions.duck.touch='tap-left'},/both use a tap/);
  const x=ex('controls');x.actions.jump.keys=['KeyF'];x.actions.left.keys=['ArrowLeft'];assert.match(controls(x).soft.join(),/one hand/)});
test('controls: a press counts once, holding lasts, a lost window lets go, keys can be changed',()=>{
  const win=new EventTarget(),el=Object.assign(new EventTarget(),{getBoundingClientRect:()=>({left:0,width:100})}),ev=(t,type,o)=>t.dispatchEvent(Object.assign(new Event(type,{cancelable:true}),o)),C=new Controls(ex('controls')).listen(el,win);C.mode='road';
  ev(win,'keydown',{code:'Space'});ev(win,'keydown',{code:'Space'});ev(win,'keyup',{code:'Space'});C.step();assert.ok(C.now('jump'),'a press between two steps is not lost');assert.ok(!C.now('yes'),'not in this part of the game');C.step();assert.ok(!C.now('jump'));
  ev(win,'keydown',{code:'KeyS'});C.step();C.step();assert.ok(C.held('duck'));ev(win,'blur',{});assert.ok(!C.held('duck'));
  ev(el,'pointerdown',{pointerId:1,clientX:50,clientY:50});ev(el,'pointermove',{pointerId:1,clientX:5,clientY:48});ev(el,'pointerup',{pointerId:1});C.step();assert.ok(C.now('left')&&!C.now('jump')&&!C.now('right'));
  ev(el,'pointerdown',{pointerId:2,clientX:50,clientY:50});ev(el,'pointerup',{pointerId:2});C.step();assert.ok(C.now('jump'));
  assert.deepEqual(C.remap('jump',['KeyS']),['duck']);assert.deepEqual(C.remap('jump',['KeyW']),[]);assert.deepEqual(C.own(),{jump:['KeyW']});assert.deepEqual(new Controls(ex('controls'),C.own()).keys.jump,['KeyW']);
  C.readPads([{axes:[-1,0],buttons:[]}]);C.step();C.stop();assert.ok(!C.held('left'))});

test('saves: everything we know how to break is survived',()=>{for(const r of prove())assert.ok(r.ok,r.name+' '+r.why)});
test('saves: a missing step is said at once',()=>assert.throws(()=>new Saves({name:'a',version:3,steps:{1:d=>d},store:memory()}),/from version 2 to 3/));

test('talk: planted faults are found, and good talks are walked whole',()=>{
  const g=talk(ex('talk'));assert.deepEqual(g.faults,[]);assert.equal(Object.keys(g.ends).length,3);assert.match(map(ex('talk')),/^flowchart TD/);
  plant('talk',talk,x=>x.lines.pier.gives=[],/asks for "truth", which nobody ever gives/);
  plant('talk',talk,x=>x.lines.lantern.to='beach',/"beach", which does not exist/);
  plant('talk',talk,x=>x.lines.extra={who:'A',say:'Hm.',end:'x'},/nobody ever gets to "extra"/);
  plant('talk',talk,x=>x.lines.hello.answers=[x.lines.hello.answers[0]],/nothing to answer if one has truth/);
  plant('talk',talk,x=>{x.lines.lit={who:'A',say:'Again.',to:'round'};x.lines.round={who:'A',say:'And again.',to:'lit'}},/circle without an ending/);
  assert.equal(talk(ex('talk'),{most:3}).full,false);
  const t=new Talk(ex('talk'));t.go(0).go().go();assert.equal(t.id,'hello');assert.equal(t.answers().length,2);assert.throws(()=>t.go(7))});

test('economy: planted faults are found, and it comes out the same every time',()=>{
  assert.deepEqual(economy(ex('economy')).faults,[]);assert.deepEqual(play(ex('economy'),'busy'),play(ex('economy'),'busy'));
  plant('economy',economy,x=>x.buy[1].cost={pearls:3},/costs pearls, which nobody can earn/);
  plant('economy',economy,x=>x.buy[0].cost.coins=900,/the first thing after/);
  plant('economy',economy,x=>x.buy[4].cost.coins=90000,/nobody ever buys "bench"/);
  plant('economy',economy,x=>x.buy[2].needs=['wings'],/needs "wings", which nobody sells/);
  plant('economy',economy,x=>x.minutes=300,/then money is useless/)});

test('words: planted faults are found, plurals follow the language, and the pretend one keeps its holes',()=>{
  const en=ex('words'),pl={language:'pl',words:{start:'Wypłyń',hello:'Dzień dobry, {name}.',fish:{one:'{n} ryba',few:'{n} ryby',many:'{n} ryb',other:'{n} ryby'},late:'Łódź się spóźnia.'}},F=c=>{const b=structuredClone(pl);c(b.words);return wordsCheck(en,b).faults.join()};
  assert.deepEqual(wordsCheck(en,pl).faults,[]);const t=words(pl,en);assert.deepEqual([1,3,5].map(n=>t('fish',{n})),['1 ryba','3 ryby','5 ryb']);
  assert.match(F(w=>delete w.late),/"late" is missing/);assert.match(F(w=>w.hello='Dzień dobry.'),/lost \{name\}/);assert.match(F(w=>w.hello='{nme}'),/asks for \{nme\}/);assert.match(F(w=>delete w.fish.few),/no form for "few"/);assert.match(F(w=>w.start='Wypływamy w morze'),/17 letters, 12 fit/);assert.match(F(w=>w.start='<b>Go</b>'),/code of its own/);
  delete pl.words.late;assert.equal(words(pl,en)('late'),'The boat is late.');const p=pretend(en);assert.match(p.words.hello,/\{name\}/);assert.ok(p.words.late.length>en.words.late.length*1.3)});

test('credits: planted faults are found, files without an owner too',()=>{
  assert.deepEqual(credits(ex('credits')).faults,[]);assert.match(thanks(ex('credits')),/\[Watercraft Kit\]\(https/);
  plant('credits',credits,x=>x.things[0].licence='CC-BY-NC-4.0',/must not be used to earn money/);plant('credits',credits,x=>delete x.things[1].by,/has to name its maker/);plant('credits',credits,x=>{x.things[0].licence='CC-BY-ND-4.0';x.things[0].changed='smaller'},/must not be changed/);
  const x=ex('credits');x.things[0].licence='Free for you';assert.match(credits(x).ask[0],/read the terms/);
  const d=tmp();mkdirSync(join(d,'models/boats'),{recursive:true});for(const f of['models/boats/a.glb','models/who.png'])writeFileSync(join(d,f),'x');const r=cli('credits/credits.mjs','check','schemas/examples/credits.json',d);assert.equal(r.code,1);assert.match(r.out,/models\/who\.png stands nowhere/);assert.doesNotMatch(r.out,/a\.glb/)});

test('shots: planted faults are found, and it becomes a board, subtitles and a plan',()=>{
  assert.deepEqual(shots(ex('shots')).faults,[]);
  plant('shots',shots,x=>x.shots[1].say='He says a great many things here that nobody could ever say in four seconds',/words need/);plant('shots',shots,x=>delete x.shots[4].pays,/"matches" is planted and never matters/);plant('shots',shots,x=>x.shots[1].pays=['horse'],/was never shown before/);plant('shots',shots,x=>x.shots[2].secs=30,/too long/);
  assert.match(subtitles(ex('shots')),/^1\n00:00:02,500 --> 00:00:06,500\n/);assert.equal(board(ex('shots')).match(/clipPath id/g).length,5);assert.throws(()=>plan(ex('shots')),/shows no game/);
  const d=tmp();writeFileSync(join(d,'p.json'),JSON.stringify(plan({...ex('shots'),player:'ride.js'})));assert.deepEqual(fits(join(d,'p.json'),'walkthrough').faults,[])});

test('grading: one family is not enough, who cannot hear does not judge sound, and sides have to be changed',()=>{
  const T=ex('rubric'),a=ex('review'),b=structuredClone(a);b.by={name:'Model',family:'other',senses:['see','read']};
  assert.equal(joined(T,[a]).ready,null);assert.equal(joined(T,[a,b]).ready,true);assert.equal(joined(T,[a,b]).total,76);
  const s=structuredClone(b);s.stops=['A secret inside'];assert.equal(joined(T,[a,s]).ready,false);const h=structuredClone(b);h.faults=[{at:'x',what:'y',fix:'z',weight:3}];assert.match(joined(T,[a,h]).no.join(),/repaired first/);const n=structuredClone(b);n.scores.first.at='';assert.match(joined(T,[a,n]).left[0],/no place/);const v=structuredClone(b);v.version=9;assert.equal(joined(T,[a,v]).ready,null);
  const film=JSON.parse(read('frameworks/grading/rubrics/film-short.json')),d={...b,rubric:'film-short',scores:{sound:{score:5,at:'0:01',why:'nice'}}};assert.match(joined(film,[d]).left[0],/cannot hear/);assert.match(ask(film),/score is null/);
  const q=better(ex('comparison'));assert.equal(q.wins,'new');assert.equal(q.unsure.length,1);assert.equal(better({votes:[{by:'x',family:'y',first:'old',chose:'second'}]}).wins,null)});

test('from the command line: 0 is yes, 1 is no, 2 is cannot tell',()=>{for(const[f,e]of[['controls/controls','controls'],['saves/saves','save'],['talk/talk','talk'],['economy/economy','economy'],['words/words','words'],['credits/credits','credits'],['shots/shots','shots']]){assert.equal(cli(f+'.mjs','check',`schemas/examples/${e}.json`).code,0,f);assert.equal(cli(f+'.mjs','check','nowhere.json').code,2,f)}});
