// Proves the four puzzles of Chapter IV: every possible answer is tried, so "exactly one" means exactly one.
import test from 'node:test'
import assert from 'node:assert/strict'
import * as R from '../../games/bellweather/friday-rules.js'
import {trainNames,routeOrder} from '../../games/bellweather/puzzles.js'

const permutations=a=>a.length<2?[a]:a.flatMap((x,i)=>permutations([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]))
const play=(id,taps)=>{
  const a=R.fresh[id]();let hand=-1
  taps.forEach((i,n)=>{assert.equal(R.done[id](a),false,`${id} is solved before tap ${n+1} of ${taps.length}`);hand=R.press[id](a,i,hand)})
  return a
}

test('each known solution solves its puzzle with its last tap and no sooner',()=>{
  for(const id of ['sorting','stamps','gears','oven'])assert.equal(R.done[id](play(id,R.solutions[id])),true,id)
})

test('the route book leads to one address for each letter',()=>{
  // Every way to put four letters in nine holes. `line` is the order the stops are read in.
  const answers=(line,without)=>{
    const found=[],[wilf,rosa,edda,nils]=[0,1,2,3]
    const notes=[
      p=>p[nils]===4,                                                                    // halfway, both ends in sight
      p=>Math.abs(p[wilf]-p[rosa])===1&&Math.abs(p[rosa]-p[nils])<Math.abs(p[wilf]-p[nils]), // next door, she is nearer the boat
      p=>p[edda]<p[nils]&&p[nils]-p[edda]===p[wilf]-p[nils],                              // as many before as he is after
      p=>!p.some(at=>['Well','Start','Home'].includes(trainNames[line[at]]))              // spoken for
    ].filter((_,i)=>i!==without)
    let tried=0
    for(let a=0;a<9;a++)for(let b=0;b<9;b++)for(let c=0;c<9;c++)for(let d=0;d<9;d++){
      const p=[a,b,c,d];if(new Set(p).size<4)continue
      tried++;if(notes.every(n=>n(p)))found.push(p.map(at=>line[at]))
    }
    assert.equal(tried,3024)
    return found
  }
  assert.deepEqual(answers(routeOrder),[R.homes])
  assert.deepEqual(R.homes.map(h=>trainNames[h]),['Mill','Oak','Hill','Pier'])
  assert.deepEqual([0,1,2,3].map(n=>answers(routeOrder,n).length),[2,6,9,3],'no note can be left out')
  const grid=answers([0,1,2,3,4,5,6,7,8])
  assert.equal(grid.length,2,'reading the pigeonholes in the order they were nailed up does not settle it')
  assert.ok(!grid.some(R.sortingDone))
})

test('postage is a penny and a penny for each stop back from Home',()=>{
  assert.deepEqual(R.postage,[3,4,7,5])
  assert.equal(R.postage.reduce((a,b)=>a+b),R.sheet.reduce((a,b)=>a+b),'the sheet is used up')
  assert.equal(R.sheet.length,R.friends.length*R.PIECE)
})

test('the sheet of stamps tears one way',()=>{
  // Give the first loose stamp to each letter in every connected piece that adds up, and count the sheets that come out even.
  const count=three=>{
    const left=Array(12).fill(-1),found=[]
    const pieces=(who,start)=>{
      const out=new Set(),grow=stamps=>{
        const key=stamps.slice().sort((a,b)=>a-b).join();if(out.has(key))return
        const pence=stamps.reduce((n,i)=>n+R.sheet[i],0);if(pence>R.postage[who]||three&&stamps.length>3)return
        out.add(key)
        for(let j=0;j<12;j++)if(left[j]<0&&!stamps.includes(j)&&stamps.some(i=>R.beside(i,j)))grow([...stamps,j])
      }
      grow([start])
      return [...out].map(k=>k.split(',').map(Number)).filter(p=>p.reduce((n,i)=>n+R.sheet[i],0)===R.postage[who]&&(!three||p.length===3))
    }
    const share=used=>{
      const next=left.indexOf(-1);if(next<0){if(used.length===4)found.push(left.slice());return}
      for(let who=0;who<4;who++)if(!used.includes(who))for(const p of pieces(who,next)){
        for(const i of p)left[i]=who
        share([...used,who])
        for(const i of p)left[i]=-1
      }
    }
    share([]);return found
  }
  assert.deepEqual(count(true),[R.stampOwner])
  assert.equal(count(false).length,129,'without three stamps to a letter there would be no puzzle')
  assert.equal(R.stampsDone(R.stampOwner),true)
  assert.equal(R.joined([0,1,6]),false,'corner to corner is not joined')
  assert.equal(R.joined([3,4,5]),false,'the end of one row is not next to the start of the row below')
})

test('the gears fit two ways and only one turns the stone slowly',()=>{
  const all=permutations([0,1,2,3,4,5]),fit=all.filter(R.gearsTouch)
  assert.equal(all.length,720)
  assert.deepEqual(fit.map(String).sort(),[R.gearAnswer,R.gearOther].map(String).sort())
  assert.deepEqual(all.filter(R.gearsDone),[R.gearAnswer])
  assert.equal(R.driven(R.fresh.gears()),1,'nothing touches at the start')
  // The way in: only one pair of gears adds up to the shortest beam.
  const pairs=R.beams.map(b=>R.gears.flatMap((g,i)=>R.gears.slice(i+1).filter(h=>g+h===b).map(h=>[g,h])))
  assert.deepEqual(pairs[3],[[4,7]])
  assert.ok(pairs.every((p,i)=>i===3||p.length>1),'every other beam leaves a choice')
})

test('the pegs stand as far apart as the beams say, and only neighbours can touch',()=>{
  const apart=(i,j)=>Math.hypot(...R.pegs[i].map((v,k)=>v-R.pegs[j][k]))
  R.beams.forEach((b,i)=>assert.ok(Math.abs(apart(i,i+1)-b)<1e-9))
  for(let i=0;i<6;i++)for(let j=i+2;j<6;j++)assert.ok(apart(i,j)>11+9,`pegs ${i} and ${j}`)
})

test('every pair of touching gears meets tooth to gap, however far they have turned',()=>{
  for(const order of [R.gearAnswer,R.gearOther])for(const travel of [0,.37,2,-5.1]){
    const turns=R.gearTurns(order,R.pegs,travel)
    R.beams.forEach((_,i)=>{
      const [a,b]=[R.pegs[i],R.pegs[i+1]],way=Math.atan2(b[1]-a[1],b[0]-a[0]),step=n=>2*Math.PI/(R.TEETH*n)
      const part=(angle,g)=>{const x=angle/step(g);return x-Math.floor(x)}
      const one=part(way-turns[i],R.gears[order[i]]),two=part(way+Math.PI-turns[i+1],R.gears[order[i+1]])
      assert.ok(Math.abs((one+two)%1-.5)<1e-6||Math.abs(one+two-.5)<1e-6,`${order} at ${travel}: ${one} and ${two}`)
    })
    // The same length of rim passes every contact, and each gear turns against the last.
    const still=R.gearTurns(order,R.pegs)
    turns.forEach((t,i)=>assert.ok(Math.abs((t-still[i])*R.gears[order[i]]-(i%2?-travel:travel))<1e-6))
  }
})

test('the oven needs fifteen slides and every loaf has to move',()=>{
  const search=stuck=>{
    const start=R.fresh.oven(),far=new Map([[start.join(),0]]);let best=null
    for(const key of far.keys()){
      const a=key.split(',').map(Number)
      if(best===null&&R.ovenDone(a))best=far.get(key)
      for(let i=0;i<R.loaves.length;i++)if(i!==stuck)for(const to of R.placesFor(a,i)){
        const b=a.slice();b[i]=to;if(!far.has(b.join()))far.set(b.join(),far.get(key)+1)
      }
    }
    return [best,far.size]
  }
  assert.deepEqual(search(),[15,132])
  assert.equal(R.ovenMoves.length,15)
  R.loaves.forEach((_,i)=>assert.equal(search(i)[0],null,`loaf ${i} never has to move`))
  const cells=R.loaves.flatMap((_,i)=>R.cellsOf(R.fresh.oven(),i))
  assert.equal(new Set(cells).size,cells.length,'no two loaves share a square')
})

test('a loaf goes where it is sent, and nowhere else',()=>{
  // From every position: the squares marked for a loaf are exactly the places it can slide to.
  const start=R.fresh.oven(),seen=new Set([start.join()])
  for(const key of seen){
    const a=key.split(',').map(Number)
    R.loaves.forEach((_,i)=>{
      const places=R.placesFor(a,i)
      assert.deepEqual([...new Set(R.reach(a,i).map(s=>R.slideTo(a,i,s)))].sort(),places)
      for(const to of places){const b=a.slice();b[i]=to;seen.add(b.join())}
    })
  }
  assert.equal(seen.size,132)
})
