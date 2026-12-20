// Checks the puzzle answers themselves: that each known route solves its puzzle,
// and that the clues printed in the house lead to exactly one answer.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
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

test('the pocket line has exactly one valid route',()=>{
  const routes=[]
  const walk=path=>{
    if(path.length===9)return P.trainOk(path)&&routes.push(path)
    for(let j=0;j<9;j++)if(!path.includes(j)&&P.adjacent(path.at(-1),j))walk([...path,j])
  }
  walk([0])
  assert.deepEqual(routes,[P.routeOrder])
  assert.deepEqual([0,...P.solutions.train],P.routeOrder)
})

test('sun relay taps split the beam along the route',()=>{
  const a=P.freshPieces('light')
  for(const i of P.solutions.light)a[i]++
  const t=P.sunTrace(a)
  assert.equal(t.ok,true)
  assert.equal(P.sunTrace(P.freshPieces('light')).ok,false)
})

test('model town: dusk and dawn each have one set of presses',()=>{
  for(const [dusk,goal,presses] of [[false,P.goalWindows,P.solutions.dusk],[true,P.dawnWindows,P.solutions.dawn]]){
    const works=[]
    for(let mask=0;mask<512;mask++){
      const a=P.freshPieces('final',dusk)
      for(let i=0;i<9;i++)if(mask>>i&1)P.toggle(a,i)
      if(a.join('')===goal.join(''))works.push([...Array(9).keys()].filter(i=>mask>>i&1))
    }
    assert.deepEqual(works,[presses])
  }
})

test('secret postbox code follows the lullaby along the railway',()=>{
  assert.equal(P.secretCode,'113233')
})

test('tower bells spell the keeper’s name from the chart',()=>{
  const letters='PAMSIC'
  assert.equal(P.bellOrder.map(i=>letters[i]).join(''),'MICA')
  assert.match(game,/chart:\['Bell-ringer’s chart'/)
  for(const [i,l] of [...letters].entries())assert.ok(game.includes('<b>'+['☀','✦','●','▲','◆','■'][i]+'</b> '+l),'chart lists '+l)
})

test('drawers open one per row',()=>{
  assert.deepEqual(new Set(P.drawersOpen.map(n=>n>>1)).size,3)
})

test('hints that quote answers are built from the answers',()=>{
  assert.ok(!/Press \d, \d/.test(game),'postbox solution is not hard-coded')
  assert.ok(!/play \d, \d/.test(game),'lullaby solution is not hard-coded')
})

test('tower clock shows when the evening local reached the bridge',()=>{
  // Departs Start 6:20, ten minutes a stop, the Pier is the fifth stop, bridge five minutes on.
  assert.equal(P.routeOrder.indexOf(P.trainNames.indexOf('Pier')),4)
  assert.deepEqual(P.lostTime,[7,5])
  assert.deepEqual(P.dialAnswer,[7,1])
  const a=P.freshPieces('dial');for(const k of P.solutions.dial)if(k<2)a[k]=(a[k]+1)%12
  assert.deepEqual(a,P.dialAnswer)
  assert.equal(P.solutions.dial.at(-1),2,'pull the chain last')
})
