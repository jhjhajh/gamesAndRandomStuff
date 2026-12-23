// Proves the four puzzles of Chapter IV: every possible answer is tried, so "exactly one" means exactly one.
import test from 'node:test'
import assert from 'node:assert/strict'
import * as R from '../../games/bellweather/friday-rules.js'
import * as F from '../../games/bellweather/friday.js'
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

test('the last hint leads out of the oven from wherever the loaves are',()=>{
  const start=R.fresh.oven(),seen=new Set([start.join()])
  for(const key of seen){
    const a=key.split(',').map(Number)
    if(!R.ovenDone(a)){
      // Follow the hint one slide at a time. Every slide it names has to be possible.
      const b=a.slice();let n=0
      while(!R.ovenDone(b)){const [i,to]=R.nextSlide(b);assert.ok(R.canSlide(b,i,to));b[i]=to;assert.ok(++n<=30,key)}
      if(key===start.join())assert.equal(n,15)
    }
    R.loaves.forEach((_,i)=>R.placesFor(a,i).forEach(to=>{const b=a.slice();b[i]=to;seen.add(b.join())}))
  }
  assert.equal(seen.size,132)
})

test('a loaf goes where it is sent, and nowhere else',()=>{
  // From every position: the squares marked for a loaf are exactly the places it can slide to.
  const start=R.fresh.oven(),seen=new Set([start.join()])
  for(const key of seen){
    const a=key.split(',').map(Number)
    R.loaves.forEach((_,i)=>{
      const places=R.placesFor(a,i)
      assert.deepEqual([...new Set(R.reach(a,i).map(s=>R.slideTo(a,i,s)))].sort(),places)
      // Pushed along the tray it has the same places to stop, and a tap on the part named there agrees.
      assert.deepEqual(R.stops(a,i).map(([n,part])=>{assert.equal(R.slideTo(a,i,part-R.SQUARE),a[i]+n);return a[i]+n}),places)
      for(const to of places){const b=a.slice();b[i]=to;seen.add(b.join())}
    })
  }
  assert.equal(seen.size,132)
})

test('a letter can change its mind, its hole and its place with another',()=>{
  const {sorting}=R.press,a=[-1,-1,-1,-1]
  assert.equal(sorting(a,0,-1),0,'picked up');assert.equal(sorting(a,0,0),-1,'and put down')
  assert.equal(sorting(a,1,0),1,'another one instead');assert.deepEqual(a,[-1,-1,-1,-1])
  assert.equal(sorting(a,R.HOLE+3,-1),-1,'an empty hole has nothing to give')
  assert.equal(sorting(a,R.HOLE+3,1),-1);assert.deepEqual(a,[-1,3,-1,-1])
  assert.equal(sorting(a,R.HOLE+3,-1),1,'a full hole speaks for its letter')
  assert.equal(sorting(a,R.HOLE+5,1),-1);assert.deepEqual(a,[-1,5,-1,-1])
  assert.equal(sorting(a,R.HOLE+5,2),-1);assert.deepEqual(a,[-1,-1,5,-1],'one in, one out')
  sorting(a,R.HOLE,0);assert.equal(sorting(a,2,0),-1);assert.deepEqual(a,[5,-1,0,-1],'two letters trade holes')
})

test('a letter in hand takes the stamps that are tapped and gives them back',()=>{
  const {stamps}=R.press,a=R.fresh.stamps(),nils=R.LETTER+3
  assert.equal(R.LETTER,12)
  for(const want of [0,1,2,3,-1]){assert.equal(stamps(a,5,-1),-1);assert.equal(a[5],want)}
  assert.equal(stamps(a,nils,-1),nils);assert.equal(stamps(a,5,nils),nils);assert.equal(a[5],3)
  assert.equal(stamps(a,5,nils),nils);assert.equal(a[5],-1);assert.equal(stamps(a,nils,nils),-1)
  assert.equal(stamps(a,R.LETTER,nils),R.LETTER,'another letter instead')
})

test('the numbers on the beams and the sails can be tapped and move no gear',()=>{
  const a=R.fresh.gears()
  for(let i=R.gears.length;i<=R.gears.length+R.beams.length;i++)for(const hand of [-1,2])assert.equal(R.press.gears(a,i,hand),hand)
  assert.deepEqual(a,R.fresh.gears())
})

// ── Words ──
const stages=[{},...[0,1,2,3,4].map(n=>Object.fromEntries(['name',...F.ids.slice(0,n)].map(k=>[k,true])))]
const said=x=>typeof x==='function'?stages.flatMap(D=>said(x(D))):typeof x==='string'?[x]:Array.isArray(x)?x.flatMap(said):x&&typeof x==='object'?Object.values(x).flatMap(said):[]
const spoken=()=>[F.rooms.map(r=>[r.name,r.part,r.locked,r.arrive]),F.chapters.map(c=>[c.name,c.title]),F.clues,F.stories,F.games,F.tips,F.whys,F.objectives,F.quests,F.lookFor,F.useful,F.prizes,F.names,F.scenes].flatMap(said)

test('every puzzle has its words, and every hint has three steps',()=>{
  for(const id of F.ids){
    for(const table of ['games','tips','whys','objectives','quests','locations','prizes','names','motifs','scenes','fresh'])assert.ok(F[table][id],table+' '+id)
    assert.equal(F.tips[id].length,3,id)
    for(const step of [...F.tips[id],F.whys[id]])assert.match(step,/^[A-Z].*\.$/s,id)
  }
  for(const id of [...Object.keys(F.clues),...Object.keys(F.stories)])for(const table of ['names','motifs'])assert.ok(F[table][id],table+' '+id)
})

test('the clue for a puzzle is in the same room, and the hints say so in one place',()=>{
  // The oven is its own evidence. Every other puzzle has one clue to read first.
  for(const id of ['sorting','stamps','gears']){
    const clue=F.related[id]
    assert.ok(F.lookFor[clue],'where to look for '+clue);assert.ok(F.links[id].includes(clue),clue+' is on the card')
    assert.equal(F.solves[clue],id);assert.equal(F.foundAt[clue],F.locations[id],clue+' is in the room of '+id)
  }
  // The first line is how to read the clue. The game says where it is by itself.
  for(const id of F.ids)assert.doesNotMatch(F.tips[id][0],/hangs|on the wall|behind|clue book|[Ll]ook (in|at|for)/,id)
})

test('a story page is short enough to read beside the scene',()=>{
  const pages=[...F.rooms.flatMap(r=>r.arrive||[]),...Object.values(F.scenes).flat()]
  assert.ok(pages.length>8)
  for(const [title,body] of pages)for(const text of said(body))assert.ok(text.replace(/<[^>]+>/g,' ').trim().split(/\s+/).length<=70,title.replace(/<[^>]+>/g,' '))
})

test('the words are typeset like the rest of the game',()=>{
  const all=spoken();assert.ok(all.length>100)
  for(const s of all){
    const plain=s.replace(/<[^>]+>/g,' ')
    assert.doesNotMatch(plain,/[\u2013\u2014\u2026]/,'no dashes and no dots: '+s)
    assert.doesNotMatch(plain,/['"]/,'curly quotes only: '+s)
    assert.doesNotMatch(plain,/undefined|NaN|\bnull\b/,s)
  }
})

test('the last hint of each puzzle is built from its answer',()=>{
  R.homes.forEach((h,i)=>assert.ok(F.tips.sorting[2].includes(R.addressed[i].slice(4)+' in '+trainNames[h])))
  const rows=F.tips.stamps[2].match(/row: [^.]+/g).map(r=>r.slice(5).split(/, | and /))
  assert.deepEqual(rows.flat(),R.stampOwner.map(who=>trainNames[R.homes[who]]))
  assert.deepEqual(F.tips.gears[2].match(/\d+/g).map(Number),R.gearAnswer.map(i=>R.gears[i]))
  assert.match(F.tips.oven[2],/^Slide the /)
  // Nothing before the last step gives an answer away.
  for(const id of F.ids)assert.ok(!F.tips[id].slice(0,2).join(' ').includes(F.tips[id][2]))
})

test('the clues agree with the rules',()=>{
  assert.match(F.clues.rates[1],/Three stamps to a letter/);assert.equal(R.PIECE,3)
  assert.match(F.clues.chalk[1],/Sails quick, stone slow/)
  assert.ok(R.gears[R.gearAnswer[0]]<R.gears[R.gearAnswer[5]]&&R.gears[R.gearOther[0]]>R.gears[R.gearOther[5]])
})
