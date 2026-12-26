// The puzzles of Fairweather: each has the answer it is said to have, no other one, and can always be brought to its end.
import test from 'node:test'
import assert from 'node:assert/strict'
import {RAIN,SNOW,WIND,SUN,slates,heaps,spots,runs,pads,LIFT,FAR} from '../../games/fairweather/valley.js'
import * as station from '../../games/fairweather/station-rules.js'
import * as garden from '../../games/fairweather/garden-rules.js'
import * as hill from '../../games/fairweather/hill-rules.js'
import * as ridge from '../../games/fairweather/ridge-rules.js'
import * as cove from '../../games/fairweather/cove-rules.js'
import * as house from '../../games/fairweather/house-rules.js'

const all={...station,...garden,...hill,...ridge,...cove,...house}
const puzzles=Object.fromEntries(Object.entries(all).filter(([,v])=>v&&typeof v.start==='function'&&typeof v.tap==='function'))
// Plays a list of steps the way the engine does. Returns what every step said.
function play(game,steps,a=game.start()){
 let held=-1;const pick=v=>v===undefined?held:(held=v)
 return {a,said:steps.map(s=>{const [jar,i]=Array.isArray(s)?s:[-1,s];return game.tap(a,i,{jar,pick,tell(){},tone(){}})})}
}
// Everything that can be reached from the start, as far as the moves go. Returns how many steps away each state is.
function reach(start,moves){
 const far=new Map([[start.join(),0]]),list=[start]
 for(const s of list)for(const t of moves(s)){const k=t.join();if(!far.has(k)){far.set(k,far.get(s.join())+1);list.push(t)}}
 return {far,list}
}
const choose=(n,options)=>{let out=[[]];for(let i=0;i<n;i++)out=out.flatMap(a=>options.map(o=>[...a,o]));return out}

test('every puzzle has a way to its end, and only the last step solves it',()=>{
 assert.deepEqual(Object.keys(puzzles).sort(),['bells','bench','boards','both','bunting','choir','evening','fine','gate','guest','late','lee','needle','pumpkin','reply','shade','signal','stand','star','tracks','van','wax','week','wheel'].sort())
 for(const [id,game] of Object.entries(puzzles)){
  const {said}=play(game,game.steps)
  assert.equal(said.at(-1),true,id+' is solved')
  assert.ok(!said.slice(0,-1).includes(true),id+' is not solved before its last step')
 }
})

test('a start is fresh every time, survives being saved and is not the answer',()=>{
 for(const [id,game] of Object.entries(puzzles)){
  assert.notEqual(game.start(),game.start(),id);assert.deepEqual(JSON.parse(JSON.stringify(game.start())),game.start(),id)
 }
})

test('the umbrellas: the platform opens the bar, the view through the glass only half',()=>{
 const said=row=>{const a=[...row.map(r=>r[0]),...row.map(r=>r[1])];a[5]=1-a[5];return station.stand.tap(a,5,{pick:()=>-1})}
 assert.equal(said(station.platform),true);assert.match(said(station.pane),/wrong way round/)
 assert.equal(station.platform.map(([u])=>station.umbrellas[u][1][0]).join(''),'NWPRE');assert.equal(station.pane.map(([u])=>station.umbrellas[u][1][0]).join(''),'ERPWN')
 assert.equal(station.placed([3,0,4,1,2,1,0,1,1,1]),4)
})

test('the waiting room can be dried from every state it can get into, and shows its drawing on the way',()=>{
 const {fine,reading,misted,boiling}=station,moves=s=>[0,1,2,3].flatMap(i=>[-1,RAIN,SNOW,WIND,SUN].map(jar=>{const t=s.slice();fine.tap(t,i,{jar});return t}))
 const {far,list}=reach(fine.start(),moves),good=new Set(list.filter(s=>reading(s)===4).map(s=>s.join()))
 assert.ok(list.length>60&&good.size)
 for(let more=true;more;){more=false;for(const s of list)if(!good.has(s.join())&&moves(s).some(t=>good.has(t.join()))){good.add(s.join());more=true}}
 assert.equal(good.size,list.length)
 // Fine means: a fire, nothing boiling, no steam, a dry floor, fresh air.
 for(const s of list)if(reading(s)===4)assert.ok(s[2]&&!boiling(s)&&!misted(s)&&!s[5]&&s[6])
 // Two jars are enough for the drawing.
 const s=fine.start();fine.tap(s,0,{jar:RAIN});assert.equal(misted(s),false);fine.tap(s,1,{jar:SUN});assert.ok(misted(s)&&boiling(s));assert.equal(reading(s),1)
 assert.equal(Math.min(...list.filter(s=>reading(s)===4).map(s=>far.get(s.join()))),4)
})

test('one choir of 256 sings what is written down',()=>{
 const fit=choose(8,[0,1]).filter(a=>garden.heard(a).every((n,b)=>n===garden.music[b]))
 assert.deepEqual(fit,[[0,1,0,1,0,1,0,0]])
 const {said}=play(garden.choir,[1,3,8]);assert.match(said[2],/beat/)
})

test('the word is the only one its upper half can mean',()=>{
 // What looks the same above and below in capitals. Half of them shows the rest.
 assert.equal([...garden.word].every(c=>garden.letters.includes(c)),true);assert.equal(garden.word,'BEECH')
 assert.equal(new Set(garden.letters).size,garden.letters.length)
 const a=garden.boards.start();assert.notEqual(garden.spelled(a),garden.word)
})

test('one bed of sunflowers of 576 fits what the stakes say',()=>{
 const rows=choose(4,[1,2,3,4]).filter(r=>new Set(r).size===4);let n=0,beds=0;const want=garden.stakes.map((_,k)=>garden.lit(k).length)
 assert.deepEqual(want,[2,2,3,2,3])
 for(const a of rows)for(const b of rows)if(a.every((v,i)=>v!==b[i]))for(const c of rows)if(c.every((v,i)=>v!==a[i]&&v!==b[i]))for(const d of rows)if(d.every((v,i)=>v!==a[i]&&v!==b[i]&&v!==c[i])){
  beds++;const f=[...a,...b,...c,...d];if(want.every((w,k)=>garden.lit(k,f).length===w)){n++;assert.deepEqual(f,garden.flowers)}}
 assert.equal(beds,576);assert.equal(n,1)
})

test('the pumpkin always gets to the table in the end, and only over ice',()=>{
 const {pumpkin}=garden,moves=s=>[0,1,2,3].flatMap(i=>[-1,RAIN,SNOW,WIND,SUN].map(jar=>{const t=s.slice();pumpkin.tap(t,i,{jar});return t}))
 const {list}=reach(pumpkin.start(),moves),good=new Set(list.filter(s=>pumpkin.tap(s.slice(),3,{jar:WIND})===true).map(s=>s.join()))
 assert.deepEqual([...good],['1,1,2'])
 for(let more=true;more;){more=false;for(const s of list)if(!good.has(s.join())&&moves(s).some(t=>good.has(t.join()))){good.add(s.join());more=true}}
 assert.equal(good.size,list.length)
})

test('the key goes from the post to the stile, the sledge and the stump',()=>{
 assert.deepEqual(hill.travels(),['stile','sledge','stump'])
 // On every night somebody else sets out from the same place, on top.
 let at='post';for(const [k,night] of hill.nights.entries()){assert.equal(night.filter(n=>n[1]===at).length,2,'night '+k);assert.equal(new Set(night.map(n=>n[0])).size,4);at=hill.travels()[k]}
 let n=0;for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++)if(a!==b&&b!==c&&a!==c){const s=[-1,-1,-1,0];if(play(hill.tracks,[a,b,c],s).said[2]===true)n++}
 assert.equal(n,1)
 // The wind takes off three inches and no more, the snow puts back one more than there was.
 const s=hill.tracks.start();play(hill.tracks,[[WIND,8],[WIND,8],[WIND,8],[WIND,8]],s);assert.equal(s[3],3);play(hill.tracks,Array(6).fill([SNOW,8]),s);assert.equal(s[3],-1)
})

test('the snowman takes fifteen pushes, and one can always start again',()=>{
 const {roll,built,after,guest}=hill,first=after([]),seen=new Map([[first.join(),0]]),list=[first];let best=0,ends=0
 for(const s of list){const n=seen.get(s.join());if(best&&n>=best)continue
  for(let p=0;p<25;p++)for(const d of [1,-1,5,-5]){const t=s[p]%1e4&&p+d>=0&&p+d<25&&roll(s,p,p+d);if(!t||seen.has(t.join()))continue;seen.set(t.join(),n+1);list.push(t);if(built(t)){best=n+1;ends++}}}
 assert.equal(best,15);assert.equal(ends,1)
 const {a}=play(guest,guest.steps);assert.equal(a.length,15);assert.ok(built(after(a)))
 const b=play(guest,guest.steps.slice(0,6)).a,n=b.length;play(guest,[25],b);assert.equal(b.length,n-1);play(guest,[[SNOW,3]],b);assert.deepEqual(b,[])
 // Nothing rolls through a fir, over the edge or without room behind it.
 for(const s of list.slice(0,400))for(let p=0;p<25;p++)if(s[p]%1e4)for(let t=0;t<25;t++){const r=roll(s,p,t);if(r){assert.ok(Math.abs(p%5-t%5)+Math.abs((p/5|0)-(t/5|0))===1);assert.ok(!hill.firs[t]);assert.equal(r.reduce((k,v)=>k+(v%1e4?String(v%1e4).length:0),0),3)}}
})

test('one star of 256 is the one in the frost',()=>{
 let n=0;for(const c of choose(8,[0,1])){const a=[...c,0];if(hill.star.tap(a,8)===true)n++}
 assert.equal(n,1);assert.deepEqual(hill.cuts.filter((_,i)=>hill.frost[i]),['a1','a3','b2','rim'])
 const a=[1,1,0,0,0,0,0,0,0];assert.match(hill.star.tap(a,8),/not that star/);assert.equal(hill.star.tap(a,2),false);assert.deepEqual(a,Array(9).fill(0))
})

test('only from the first heap does the painting come true',()=>{
 const ang=(h,p)=>Math.atan2(p[0]-h[0],p[1]-h[1])*180/Math.PI,at=heaps.map(h=>({cone:ang(h,spots.cone)-ang(h,spots.chimney),needle:ang(h,spots.fir)-ang(h,spots.needle)}))
 assert.ok(Math.abs(at[0].cone)<.6,'the cone stands on the chimney: '+at[0].cone)
 for(const a of at.slice(1))assert.ok(Math.abs(a.cone)>3,'elsewhere it does not: '+a.cone)
 assert.ok(at[0].needle>2&&at[0].needle<12,'the Needle is just right of the fir: '+at[0].needle)
 // Seen from there the cone is above the chimney, not behind the roof.
 const lift=p=>(p[2]-(heaps[0][2]+1.5))/Math.hypot(p[0]-heaps[0][0],p[1]-heaps[0][1]);assert.ok(lift([...spots.cone.slice(0,2),16])>lift(spots.chimney))
})

test('the flags: what the log teaches is enough, and only that is a request for tea without a sledge',()=>{
 const {signal,sense,asked,flags,kind,turned,log}=ridge
 for(const [line] of log)assert.ok(sense(line),'a sentence')
 // Every flag that is needed turns up in the log.
 const known=new Set(log.flatMap(([l])=>l.map(kind)));for(const l of [...asked,ridge.sent])for(const v of l)assert.ok(known.has(kind(v)),flags[kind(v)])
 // Of all lines up to five flags that make sense, two mean what Signe wants.
 const v=[...Array(16).keys()].map(i=>i+1);let n=0
 const go=line=>{const s=sense(line);if(s&&s.who===2&&s.acts.length===2&&s.acts.some(a=>a[0]===3&&!a[1]&&a[2]===5)&&s.acts.some(a=>a[0]===4&&a[1]&&a[2]===6)){n++;assert.ok(asked.some(m=>m.join()===line.join()))}if(line.length<5&&(!line.length||line.length>1||kind(line[0])===2&&!turned(line[0])))for(const f of v)go([...line,f])}
 go([]);assert.equal(n,2)
 assert.match(play(signal,[6,9,11,14]).said.at(-1),/Otis/);assert.match(play(signal,[9,14]).said.at(-1),/Nobody/);assert.match(play(signal,[8,9,11,14]).said.at(-1),/sledge/)
})

test('said back as it looks through the telescope it is wrong',()=>{
 const {reply,seen,sent,up,flags}=ridge,a=seen.concat();assert.match(reply.tap(a,14),/shakes his head/);assert.equal(reply.tap(sent.concat(),14),true)
 assert.equal(seen.indexOf(up(flags.indexOf('slash'))),sent.indexOf(up(flags.indexOf('backslash'))))
})

test('six windbreaks are enough in one way, and fewer are not',()=>{
 const {calm,terrace,lee,screens}=ridge,free=[...terrace].flatMap((c,i)=>c==='.'?[i]:[]);let ways=[]
 // Take a side that is still open and try each square that could close it.
 const near=(p,s)=>{const [x,y]=[[0,-1],[1,0],[0,1],[-1,0]][s];return [1,2].map(n=>[p%7+x*n,(p/7|0)+y*n]).filter(([a,b])=>a>=0&&b>=0&&a<7&&b<7).map(([a,b])=>b*7+a).filter(q=>free.includes(q))}
 const seen=new Set,go=put=>{const key=[...put].sort((a,b)=>a-b).join();if(seen.has(key))return;seen.add(key);const a=Array(49).fill(0);for(const p of put)a[p]=1
  const open=calm(a).flatMap((c,k)=>c.flatMap((ok,s)=>ok?[]:[[ridge.flames[k],s]]));if(!open.length){ways.push(key);return}if(put.length===screens)return
  for(const q of near(...open[0]))go([...put,q])}
 go([]);assert.deepEqual(ways,[lee.steps.slice().sort((a,b)=>a-b).join()])
 const a=lee.start();for(const p of [0,1,2,3,6,7])lee.tap(a,p);assert.match(lee.tap(a,8),/last one/);assert.equal(a.filter(Boolean).length,6)
})

test('exactly one pair of warm slates carries an umbrella to the Needle',()=>{
 const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),R=1.6,edge=[];for(let z=-64;z<=-44;z++)edge.push([43,z,13])
 const into=(from,s)=>from[2]-Math.max(0,d(from,s)-R)/FAR>s[2],land=from=>from[2]-(d(from,spots.needle)-2.4)/FAR>=13.6,top=slates.map(s=>[s[0],s[1],s[2]+LIFT])
 assert.ok(!edge.some(land),'not without warm air')
 const pairs=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++){const first=edge.some(e=>into(e,slates[i]));if(first&&land(top[i]))pairs.push(i+' alone');if(i!==j&&first&&into(top[i],slates[j])&&land(top[j]))pairs.push(i+' '+j)}
 assert.deepEqual(pairs,['0 1'])
 // Two stay warm, whichever they are. Rain cools one down.
 const a=ridge.needle.start();play(ridge.needle,[[SUN,2],[SUN,4],[SUN,1]],a);assert.deepEqual(a,[4,1]);play(ridge.needle,[[SUN,4]],a);assert.deepEqual(a,[1,4]);play(ridge.needle,[[RAIN,4]],a);assert.deepEqual(a,[-1,1])
})

test('the flags for the table come out of the salt and get dry, there or here',()=>{
 const {bunting}=ridge;assert.match(play(bunting,[[WIND,0]]).said[0],/cutlery/);assert.match(play(bunting,[0]).said[0],/salt/)
 const {said}=play(bunting,[[RAIN,0],0,[WIND,1]]);assert.match(said[1],/drips/);assert.equal(said[2],true)
})

test('eleven parasols stand in one way, and a person can reason it out',()=>{
 const {towels,beside,near,think,shade,beach,shaded,tangled}=cove;assert.equal(towels.length,11)
 const found=new Set,go=(i,put)=>{if(i===towels.length){found.add([...put].sort((a,b)=>a-b).join());return}for(const p of beside(towels[i]))if(beach[p]!=='T'&&!put.some(q=>q===p||near(p,q)))go(i+1,[...put,p])}
 go(0,[]);assert.deepEqual([...found],[shade.steps.join()])
 const t=think();assert.ok(t.done);assert.equal(t.sure.length,11)
 assert.deepEqual([0,1,2,3,4,5,6].map(r=>shade.steps.filter(p=>(p/7|0)===r).map(p=>p%7+1).join('')),['136','','146','','16','4','26'])
 const a=Array(49).fill(0);a[0]=a[1]=1;assert.deepEqual(tangled(a),[0,1]);assert.equal(shaded(a),false)
})

test('every shadow ends on a shell for one place of the sun only',()=>{
 const {evening,reached,shells}=cove,n=[];for(let p=0;p<16;p++)for(let h=0;h<3;h++)n.push([reached([p,h,1]),p,h]);n.sort((a,b)=>b[0]-a[0])
 assert.deepEqual(n[0],[5,12,2]);assert.ok(n[1][0]<=1);assert.equal(shells.length,5);assert.equal(reached(evening.start()),0)
 assert.match(evening.tap(evening.start(),17,{}),/hook/)
})

test('four flowers in four directions, and one field for whoever goes by the sun of today',()=>{
 const {plates,flight,flowers,fields,field,wax,spot}=cove;assert.equal(fields.length,37);assert.equal(new Set(flowers).size,4);assert.ok(flowers.every(f=>f>=0&&f!==field([0,0])))
 for(const now of [14,18])assert.ok(new Set(plates.map(p=>field(flight(p,now)))).size<=2,'at '+now)
 // On the map the bearing is what the dance says, with north at the top.
 const bearing=f=>{const [x,z]=spot(fields[f]);return (Math.round(Math.atan2(x,-z)*180/Math.PI)+360)%360}
 assert.deepEqual(flowers.map(bearing),[30,330,150,210])
 const {said}=play(wax,flowers.slice(0,3).flatMap((f,k)=>[37+k,f]).concat([40,0]));assert.match(said.at(-1),/Three of them/)
 // Without taking a pin first the next free one goes down, and a tap on a pin in the map takes it out again.
 const {a}=play(wax,[5,6,5]);assert.deepEqual(a,[-1,6,-1,-1])
})

test('the van needs firm sand, a sail and wind, and snow only at the table',()=>{
 const {van}=cove;assert.match(play(van,[[WIND,2]]).said[0],/practice/);assert.match(play(van,[[RAIN,0],[WIND,2]]).said[1],/menu/);assert.match(play(van,[[SNOW,3]]).said[0],/warm again/)
})

test('any two diaries tell how the house stood on all four days, one does not',()=>{
 const {diaries,gets,stood}=house,fit=(set,d)=>[0,1,2,3].filter(h=>set.every(p=>diaries[p][d]<0||gets(h*2,p)[0]===diaries[p][d]))
 for(let p=0;p<4;p++)for(let d=0;d<4;d++)if(diaries[p][d]>=0)assert.equal(gets(stood[d]*2,p)[0],diaries[p][d])
 for(let p=0;p<4;p++){assert.equal([0,1,2,3].filter(d=>fit([p],d).length===1).length,3);for(let q=0;q<p;q++)for(let d=0;d<4;d++)assert.deepEqual(fit([p,q],d),[stood[d]])}
})

test('the four buckets take twelve turns, and from everywhere it still works',()=>{
 const {wheel,brake,spin}=house,{far,list}=reach(wheel.start(),s=>[spin(s,1),spin(s,-1)]),end=s=>brake.every((b,k)=>s[k+1]===b),ends=list.filter(end)
 assert.equal(Math.min(...ends.map(s=>far.get(s.join()))),12)
 const good=new Set(ends.map(s=>s.join()));for(let more=true;more;){more=false;for(const s of list)if(!good.has(s.join())&&[1,-1].some(d=>good.has(spin(s,d).join()))){good.add(s.join());more=true}}
 assert.equal(good.size,list.length)
 const a=play(wheel,[0,0,1]).a;wheel.tap(a,2);assert.deepEqual(a,wheel.start())
})

test('one week gives everybody what they want, and it needs every wish',()=>{
 const {wishes,far,forecast,gets}=house,weeks=[],go=w=>{if(w.length===7){weeks.push(w);return}for(let h=0;h<8;h++)if(!w.length||!far([...w,h]).includes(w.length-1))go([...w,h])};go([])
 assert.equal(weeks.length,125000)
 const ok=weeks.map(w=>wishes.reduce((m,f,i)=>m|(f(w)?1<<i:0),0)),full=(1<<wishes.length)-1,fit=mask=>weeks.filter((_,i)=>(ok[i]&mask)===mask)
 assert.equal(wishes.length,10);assert.deepEqual(fit(full),[forecast]);for(let i=0;i<10;i++)assert.ok(fit(full&~(1<<i)).length>1,'wish '+i+' is needed')
 // In whole quarters the eight wishes leave three weeks. Each twin is happy with one of them, those two differ on Thursday only, and nobody asked for the third.
 const whole=mask=>fit(mask).filter(w=>w.every(h=>!(h%2))),eight=(1<<8)-1,blue=whole(eight|256),yellow=whole(eight|512)
 assert.equal(whole(eight).length,3);assert.equal(blue.length,1);assert.equal(yellow.length,1);assert.equal(whole(full).length,0)
 assert.deepEqual(blue[0].filter((h,d)=>h!==yellow[0][d]),[0]);assert.equal(blue[0][3],0);assert.deepEqual(forecast.filter((_,d)=>d!==3),blue[0].filter((_,d)=>d!==3))
 assert.deepEqual(forecast.map(h=>gets(h,0).join('')),['1','2','3','30','3','0','3'])
 const a=[0,2,6,6,6,0,6,0];assert.match(house.week.tap(a,7),/Tuesday and Wednesday/)
})

test('what goes to the table has a level place to begin and ends beside it',()=>{
 for(const [id,run] of Object.entries(runs))if(id!=='spill'){const [x,z]=run.at(-1);assert.ok(Math.hypot(x-spots.table[0],z-spots.table[1])<8,id);for(let i=1;i<run.length;i++)assert.ok(run[i][2]<=run[i-1][2]+1.3,id+' goes downhill')}
 for(const h of heaps)assert.equal(h.length,3)
 for(const p of pads)assert.equal(p.length,6)
})
