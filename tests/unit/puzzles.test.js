// Checks the puzzle answers themselves: that each known route solves its puzzle,
// and that the clues printed in the house lead to exactly one answer.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {shapes} from '../../games/bellweather/props.js'
import * as P from '../../games/bellweather/puzzles.js'

const permutations=a=>a.length<2?[a]:a.flatMap((x,i)=>permutations([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]))
const game=readFileSync(new URL('../../games/bellweather/game.js',import.meta.url),'utf8')

test('postbox answer comes from the house number',()=>{
  // Plaque: start on tile 1 (first digit of 17); 7 is odd, so step left and wrap.
  const tiles=[2,4,1,3],order=[]
  for(let k=0,i=0;k<4;k++,i=(i+3)%4)order.push(tiles[i])
  assert.deepEqual(order.map(n=>n-1),P.delivery)
})

test('family album has exactly one arrangement that fits the slipped photo',()=>{
  const [Kite,Egg,Nest,Wing]=[0,1,2,3]
  const fits=a=>a.indexOf(Wing)===P.delivery[0]          // Wing sits at the first postbox number
    &&a.indexOf(Kite)-a.indexOf(Egg)===2                 // egg two places before kite
    &&a.indexOf(Nest)>a.indexOf(Kite)                    // nest after kite
  const answers=permutations([0,1,2,3]).filter(fits)
  assert.deepEqual(answers,[P.album])
})

test('cistern pressures are the frame numbers of Wing and Nest',()=>{
  assert.deepEqual(P.pressure,[P.album.indexOf(3)+1,P.album.indexOf(2)+1])
})

test('photo swaps reach the album answer',()=>{
  const a=P.freshPieces('photos')
  for(let k=0;k<P.solutions.photos.length;k+=2){const [i,j]=P.solutions.photos.slice(k,k+2);[a[i],a[j]]=[a[j],a[i]]}
  assert.deepEqual(a,P.album)
})

test('cistern turns connect every joint',()=>{
  const a=P.freshPieces('pipes')
  P.solutions.pipeTurns.forEach((n,i)=>{a[i]+=n})
  assert.equal(P.trace('pipes',a).ok,true)
  assert.equal(P.trace('pipes',P.freshPieces('pipes')).ok,false,'the puzzle does not start solved')
  const v=[0,0];for(const n of P.solutions.valves)v[n]=(v[n]+1)%5
  assert.deepEqual(v,P.pressure)
})

test('lullaby is the postbox code between inlet and outlet, reversed',()=>{
  assert.deepEqual(P.melody,[P.pressure[0]-1,...P.delivery,P.pressure[1]-1].reverse())
})

test('the pocket line offers eight ways home and accepts exactly one',()=>{
  const routes=[];let all=0
  const walk=path=>{
    if(path.length===9){if(path[8]===8){all++;if(P.trainOk(path))routes.push(path)}return}
    for(let j=0;j<9;j++)if(!path.includes(j)&&(j!==8||path.length===8)&&P.adjacent(path.at(-1),j))walk([...path,j])
  }
  walk([0])
  assert.equal(all,8,'a guess is one in eight')
  assert.deepEqual(routes,[P.routeOrder])
  assert.deepEqual([0,...P.solutions.train],P.routeOrder)
})

test('sun relay taps split the beam along the route',()=>{
  const a=P.freshPieces('light')
  for(const i of P.solutions.light)P.tilt(a,i)
  const t=P.sunTrace(a)
  assert.equal(t.ok,true)
  assert.equal(P.sunTrace(P.freshPieces('light')).ok,false)
  // The diamond never sends the light up and out, where there is nothing to see.
  const d=P.freshPieces('light');for(let n=0;n<6;n++){P.tilt(d,0);assert.notEqual(d[0]%3,1)}
})

test('model town: dusk and dawn each have one set of presses',()=>{
  for(const [goal,presses] of [[P.goalWindows,P.solutions.dusk],[P.dawnWindows,P.solutions.dawn]]){
    const works=[]
    for(let mask=0;mask<512;mask++){
      const a=P.freshPieces('final')
      for(let i=0;i<9;i++)if(mask>>i&1)P.toggle(a,i)
      if(a.join('')===goal.join(''))works.push([...Array(9).keys()].filter(i=>mask>>i&1))
    }
    assert.deepEqual(works,[presses])
  }
  // The last hint names the roofs by the numbers painted on them, counted from Start and then from Home.
  const n=i=>P.routeOrder.indexOf(i)
  assert.deepEqual(P.solutions.dusk.map(i=>n(i)+1).sort(),[3,8,9]);assert.deepEqual(P.solutions.dawn.map(i=>9-n(i)).sort(),[3,8,9])
})

test('secret postbox code follows the lullaby along the railway',()=>{
  assert.equal(P.secretCode,'113233')
})

test('tower bells spell the keeper’s name from the chart',()=>{
  assert.equal(P.bellOrder.map(i=>P.bellLetters[i]).join(''),'MICA')
  assert.equal(new Set(P.bellFaces).size,P.bellLetters.length,'every bell has its own face and letter')
  for(const f of P.bellFaces)assert.ok(shapes[f],'there is a shape for '+f)
})

test('drawers open one per row',()=>{
  assert.deepEqual(new Set(P.drawersOpen.map(n=>n>>1)).size,3)
})

test('hints that quote answers are built from the answers',()=>{
  assert.ok(!/Press \d, \d/.test(game),'postbox solution is not hard-coded')
  assert.ok(!/play \d, \d/.test(game),'lullaby solution is not hard-coded')
})

test('tower clock shows when the evening local reached the bridge',()=>{
  // Departs Start 5:50, ten minutes a stop, the Barn is the eighth stop, bridge five minutes on.
  assert.equal(P.routeOrder.indexOf(P.trainNames.indexOf('Barn')),7)
  assert.deepEqual(P.lostTime,[7,5])
  assert.deepEqual(P.dialAnswer,[7,1])
  const a=P.freshPieces('dial');for(const k of P.solutions.dial)if(k<2)a[k]=(a[k]+1)%12
  assert.deepEqual(a,P.dialAnswer)
  assert.equal(P.solutions.dial.at(-1),2,'pull the chain last')
})

// ── Chapters II and III ──
const every=(n,k)=>Array.from({length:k**n},(_,m)=>Array.from({length:n},(_,i)=>Math.floor(m/k**i)%k))

test('evening ticket: the stamped stations are Mill, Pier and Hill, between Start and Home',()=>{
  assert.deepEqual(P.ticketHoles.map(i=>P.trainNames[i]),['Start','Mill','Pier','Hill','Home'])
  assert.equal(every(9,2).filter(a=>P.journeyOk('ticket',a)).length,1)
})

test('passengers: the clipboard allows one seating, and it spells the lane',()=>{
  const [Wilf,Rosa,Edda,Nils,Pip]=[0,1,2,3,4]
  const fits=a=>{const at=who=>a.indexOf(who);return at(Nils)-at(Rosa)===2&&at(Edda)===at(Rosa)+1&&at(Pip)===4&&Math.abs(at(Wilf)-at(Pip))>1}
  assert.deepEqual(permutations([0,1,2,3,4]).filter(fits),[P.seating])
  assert.equal(P.keeperName,'WREN')
  assert.ok(game.includes("'17 • WREN'"),'the name is on the front of the house')
})

test('signal lamp: every letter on the wheels has its own code',()=>{
  assert.equal(new Set([...P.letters].map(c=>P.morse[c])).size,8)
  for(const c of P.signalWord+P.keeperName)assert.ok(P.letters.includes(c))
})

test('levers: the road can be set, but never without a detour',()=>{
  const seen=new Map([['00000',0]]),queue=[[0,0,0,0,0]]
  while(queue.length){const a=queue.shift();for(let i=0;i<5;i++)if(P.leverFree(a,i)){const b=a.slice();b[i]^=1;if(!seen.has(b.join(''))){seen.set(b.join(''),seen.get(a.join(''))+1);queue.push(b)}}}
  assert.equal(seen.get(P.leverGoal.join('')),9)
  const a=P.freshPieces('levers');for(const i of P.solutions.levers){assert.ok(P.leverFree(a,i),'lever '+(i+1));a[i]^=1}
  assert.deepEqual(a,P.leverGoal)
})

test('bridge scale: one way to hang every case',()=>assert.equal(every(5,3).filter(P.weightsOk).length,1))

test('letter wheels start blank and only count once they are turned',()=>{
  for(const id of ['lamp','name']){
    const a=P.freshPieces(id)
    assert.ok(a.every(v=>P.shown(v)===-1),id+' shows nothing at first')
    // Left alone, a wheel is blank even where the letter under it would be right.
    const word=P.solutions[id].reduce((b,i)=>{b[i]=(b[i]+1)%8;return b},a.slice())
    for(let i=0;i<4;i++){const b=word.slice();b[i]=P.blank(b[i]);assert.ok(!P.journeyOk(id,b),id+' with wheel '+i+' blank')}
  }
})

test('known routes solve the new machines and none starts solved',()=>{
  const move={ticket:(a,i)=>{a[i]^=1},lamp:(a,i)=>{a[i]=(a[i]+1)%8},name:(a,i)=>{a[i]=(a[i]+1)%8},weights:(a,i)=>{a[i]=(a[i]+1)%3},rings:P.turnRing}
  for(const [id,step] of Object.entries(move)){
    const a=P.freshPieces(id);assert.ok(!P.journeyOk(id,a),id)
    for(const i of P.solutions[id])step(a,i)
    assert.ok(P.journeyOk(id,a),id)
  }
  const s=P.freshPieces('seats');for(let k=0;k<P.solutions.seats.length;k+=2){const [i,j]=P.solutions.seats.slice(k);[s[i],s[j]]=[s[j],s[i]]}
  assert.ok(P.journeyOk('seats',s))
})
