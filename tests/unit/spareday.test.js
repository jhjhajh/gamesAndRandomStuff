// Chapter VI. Every puzzle is tried every possible way, so there is one answer and the clue leads to it.
import test from 'node:test'
import assert from 'node:assert/strict'
import {melody} from '../../games/bellweather/puzzles.js'
import * as R from '../../games/bellweather/spareday-rules.js'
import * as C from '../../games/bellweather/spareday.js'

const orders=a=>a.length<2?[a]:a.flatMap((x,i)=>orders([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]))
const [Wilf,Rosa,Edda,Nils]=[0,1,2,3]

test('the drum plays the music box tune backwards, and only one of 15,625 settings does',()=>{
  // The plate: first note at the left, the way he hummed it, not the way the box plays it.
  const hummed=[...melody].reverse()
  const right=[]
  for(let n=0;n<5**6;n++){const a=Array.from({length:6},(_,i)=>Math.floor(n/5**i)%5);if(R.drumTap(a,R.LEVER))right.push(a)}
  assert.deepEqual(right,[hummed])
  assert.equal(R.drumNotes.length,5)
  assert.ok(R.drumStart.every((row,column)=>row!==R.drumAnswer[column]),'no pin starts in its place')
})

test('a tap on the drum moves one pin and only the lever can solve it',()=>{
  const a=R.drumStart.slice()
  R.solutions.drum.forEach((i,n)=>assert.equal(R.drumTap(a,i),n===R.solutions.drum.length-1))
  assert.deepEqual(a,R.drumAnswer)
  assert.equal(R.drumTap(R.drumStart.slice(),R.LEVER),false)
})

test('what the four friends say leaves one order of 24, and all four lines are needed',()=>{
  const said={
    [Wilf]:o=>o[0]!==Wilf,                                      // Somebody else start.
    [Rosa]:o=>o[3]===Rosa,                                      // I'll go last.
    [Edda]:o=>Math.abs(o.indexOf(Nils)-o.indexOf(Edda))===1,    // Nobody turns a key between Nils and me. (She does not say who is first.)
    [Nils]:o=>o[0]!==Nils                                       // Don't start with mine.
  }
  const fits=skip=>orders([Wilf,Rosa,Edda,Nils]).filter(o=>Object.entries(said).every(([who,rule])=>Number(who)===skip||rule(o)))
  assert.deepEqual(fits(-1),[R.keyOrder])
  assert.deepEqual([Wilf,Rosa,Edda,Nils].map(who=>fits(who).length),[3,6,2,2],'how many are left if one line is missed')
})

test('the keys open the cabinet in that order alone, and walking round it never gives the order away',()=>{
  const opens=orders([0,1,2,3]).filter(o=>{const a=[];return o.map(i=>R.keysTap(a,i)).at(-1)})
  assert.deepEqual(opens,[R.keyOrder])
  const a=[];R.solutions.keys.forEach((i,n)=>assert.equal(R.keysTap(a,i),n===R.solutions.keys.length-1))
  assert.deepEqual(a,R.keyOrder)
  for(const way of [1,-1])for(let from=0;from<4;from++){
    assert.notDeepEqual([0,1,2,3].map(n=>R.keySides[(from+way*n+8)%4]),R.keyOrder)
  }
  const b=[2,3];R.keysTap(b,2);assert.deepEqual(b,[3],'a key can be turned back')
  assert.equal(R.keysWrong([0,1,2]),false,'nothing springs back before the fourth')
  assert.equal(R.keysWrong([0,1,2,3]),true);assert.equal(R.keysWrong(R.keyOrder),false)
})

test('the lanterns hang one way out of 177,147',()=>{
  assert.equal(R.spans.length,11)
  const right=[],apart=[];let crossed=0
  for(let n=0;n<3**11;n++){
    const a=Array.from({length:11},(_,i)=>Math.floor(n/3**i)%3)
    if(R.lanternsDone(a))right.push(a)
    if(!R.posts.every((p,i)=>R.held(a,i)===p[2]))continue
    if(a.some((v,k)=>v&&R.inTheWay(a,k)>=0))crossed+=R.joined(a)?1:0
    else if(!R.joined(a))apart.push(a)
  }
  assert.deepEqual(right,[R.lanternAnswer])
  assert.deepEqual([apart.length,crossed],[1,2],'the numbers alone would allow three more')
  // Nils says that one would need two plugs. Follow the strings from every post and see how many separate lots there are.
  const lots=new Set(R.posts.map((_,i)=>{
    const lot=new Set([i]);for(const p of lot)R.spans.forEach((pair,k)=>{if(apart[0][k]&&pair.includes(p))pair.forEach(q=>lot.add(q))})
    return [...lot].sort().join()
  }))
  assert.equal(lots.size,2)
  // In that one the posts the power reaches are the ones that light up. The other three stay grey.
  assert.ok(R.full(apart[0]));assert.deepEqual([...R.powered(apart[0])].sort(),[0,1,2,3,4,8]);assert.equal(R.powered(R.lanternAnswer).size,9);assert.deepEqual([...R.powered(R.lanternStart)],[0])
  assert.equal(R.lanternsDone(R.lanternStart),false)
})

test('the first step on the lanterns can be reasoned out, not guessed',()=>{
  // Suppose nothing hangs along the table, between posts 3 and 4. Post 4 holds four, so it takes two strings from
  // each of its corners, 2 and 8, and fills them. Post 7 holds four as well, and now has only 5 and 6 left, two each.
  // That fills them too. Post 3 holds three and is left with post 0 alone, which can give it two at most.
  const table=R.spanOf(3,4),answers=[]
  for(let n=0;n<3**11;n++){const a=Array.from({length:11},(_,i)=>Math.floor(n/3**i)%3);if(a[table]===0&&R.posts.every((p,i)=>R.held(a,i)===p[2])&&a.every((v,k)=>!v||R.inTheWay(a,k)<0))answers.push(a)}
  assert.equal(answers.length,0)
  assert.equal(R.inTheWay(R.lanternAnswer,R.spanOf(1,5)),table,'the long string down the middle would cross the table')
})

test('two taps hang a string, a third takes it down, and nothing may cross',()=>{
  const a=R.lanternStart.slice()
  for(let n=0;n<R.solutions.lanterns.length;n+=2){
    assert.equal(R.lanternsDone(a),false)
    assert.ok(R.hang(a,R.solutions.lanterns[n],R.solutions.lanterns[n+1])>=0)
  }
  assert.deepEqual(a,R.lanternAnswer);assert.ok(R.lanternsDone(a))
  assert.equal(R.hang(a,1,5),-2,'the middle string is in the way')
  assert.equal(R.hang(a,0,4),-1,'not in line')
  assert.equal(R.hang(a,0,2),-1,'there is a post between them')
  const b=R.lanternStart.slice(),k=R.spanOf(0,1)
  assert.deepEqual([1,2,0].map(()=>{R.hang(b,1,0);return b[k]}),[1,2,0])
})

test('the calendar opens on three blanks and nothing else',()=>{
  assert.deepEqual(R.calendarStart.map((v,w)=>R.windows[w][v]),['Thursday','28','March'])
  const right=[]
  for(let d=0;d<8;d++)for(let n=0;n<32;n++)for(let m=0;m<13;m++)if(R.calendarTap([d,n,m],R.HANDLE))right.push([d,n,m])
  assert.deepEqual(right.map(a=>a.map((v,w)=>R.windows[w][v])),[['','','']])
  const a=R.calendarStart.slice()
  R.solutions.calendar.forEach((i,n)=>assert.equal(R.calendarTap(a,i),n===R.solutions.calendar.length-1))
  assert.deepEqual(a,R.calendarAnswer)
  // The handle has something to say about each day the town has had already, and about no other.
  const said=(day,number,month)=>R.dayOn([day,number,month].map((v,w)=>R.windows[w].indexOf(v)))
  assert.deepEqual([said('Thursday','28','March'),said('Friday','29','March'),said('Saturday','30','March')],['Thursday','Friday','Saturday'])
  assert.deepEqual([said('Friday','28','March'),said('Friday','29',''),R.dayOn(R.calendarAnswer)],['','',''])
  const b=[0,0,0];R.calendarTap(b,0);R.calendarTap(b,3);assert.deepEqual(b,[7,1,0],'both ways, round and round')
})

test('everybody has two lines for each stage, and says them in turn',()=>{
  const stages={idle:['drum','keys'],sq:['lanterns','calendar']}
  for(const [kind,who] of [['idle',R.friends],['sq',[...R.friends,'Ines','Otto','Mica']]])for(const name of who){
    const [first,second]=stages[kind],heard=[{},{[first]:true},{[first]:true,[second]:true}].flatMap(D=>[1,2].map(()=>C.clues[kind+name][1](D)))
    // Between the drum and the cabinet they take turns with what they know about the keys, which is not in this list.
    // Nils does the same with the one plug until the lamps are lit.
    assert.equal(new Set(heard).size,kind==='sq'&&name!=='Nils'?6:5,name+': '+heard.join(' / '))
    assert.ok(heard.every(line=>line&&!/undefined|\[object/.test(line)))
  }
})

test('every puzzle has a place to look, two clues, an answer and a reason, and no page is long',()=>{
  for(const id of C.ids){
    assert.ok(C.lookFor[C.related[id]],id+' says where to look')
    assert.equal(C.tips[id].length,3,id);assert.ok(C.whys[id],id+' says why')
  }
  const words=body=>(typeof body==='function'?body({state:{},pages:0,total:0}):body).replace(/<[^>]*>/g,' ').trim().split(/\s+/).length
  for(const [title,body] of [...C.rooms.flatMap(r=>r.arrive||[]),...Object.values(C.scenes).flat()])assert.ok(words(body)<=60,title+' has '+words(body)+' words')
})
