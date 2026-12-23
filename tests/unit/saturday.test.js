// Proof for Chapter V, Low Water: every possibility is searched, so each puzzle
// has the answers the design says and the clue as worded leads to them.
import test from 'node:test'
import assert from 'node:assert/strict'
import * as R from '../../games/bellweather/saturday-rules.js'
import * as S from '../../games/bellweather/saturday.js'

const permutations=a=>a.length<2?[a]:a.flatMap((x,i)=>permutations([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]))
const plain=html=>html.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ')
const squares=[...Array(25).keys()],open=squares.filter(i=>!(i in R.stakes))
const agrees=list=>Object.entries(R.stakes).every(([i,n])=>R.count(+i,list)===n)

test('channel: the stakes and seven rocks leave exactly one answer',()=>{
  const all=[]
  for(let m=0;m<1<<open.length;m++){const list=open.filter((_,k)=>m>>k&1);if(agrees(list))all.push(list)}
  assert.deepEqual(all.filter(l=>l.length===R.rocks.length),[R.rocks])
  assert.equal(R.rocks.length,7)
  assert.equal(all.length,4,'without the number of rocks there would be four answers')
  assert.match(plain(S.clues.soundings[1]),/seven rocks/i,'so the notes give the number')
  assert.match(plain(S.clues.soundings[1]),/corners/i,'and say that corners count')
})

test('channel: it can be worked out one square at a time, without a guess',()=>{
  const known={} // square to true for a rock, false for clear water
  for(const i in R.stakes)known[i]=false
  const facts=[...Object.entries(R.stakes).map(([i,n])=>[R.around(+i),n]),[squares,R.rocks.length]]
  const left=([list,n])=>[list.filter(i=>known[i]===undefined),n-list.filter(i=>known[i]).length]
  for(let again=true;again;){
    again=false
    const put=(i,v)=>{if(known[i]===undefined){known[i]=v;again=true}}
    for(const f of facts){
      const [a,n]=left(f)
      if(!n)a.forEach(i=>put(i,false))
      else if(n===a.length)a.forEach(i=>put(i,true))
      // Two stakes side by side. When the first needs every square that is only its own, they are
      // rocks, and all the rocks of the second stand on the squares they share.
      for(const g of facts){
        const [b,m]=left(g),[c,k]=left(f),mine=c.filter(i=>!b.includes(i))
        if(k-m===mine.length){mine.forEach(i=>put(i,true));b.filter(i=>!c.includes(i)).forEach(i=>put(i,false))}
      }
    }
  }
  assert.deepEqual(squares.filter(i=>known[i]),R.rocks)
  assert.ok(squares.every(i=>i in known))
})

test('channel: a square goes from blank to buoy to clear water and back, and Nils has seven buoys',()=>{
  const a=R.fresh.buoys(),i=open[0]
  for(const v of [1,2,0]){assert.ok(R.mark(a,i));assert.equal(a[i],v)}
  for(const s in R.stakes)assert.equal(R.mark(a,+s),false,'a stake keeps its square')
  open.slice(0,7).forEach(k=>R.mark(a,k));R.mark(a,open[8])
  assert.equal(R.buoys(a).length,7);assert.equal(a[open[8]],2,'with no buoys left a tap marks clear water')
})

test('moorings: the rule for a crossing matches ropes drawn between the rings',()=>{
  const side=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]))
  const meet=(a,b,c,d)=>side(a,b,c)!==side(a,b,d)&&side(c,d,a)!==side(c,d,b)
  for(const at of [R.ropeStart,[0,1,2,3,4,5,6],[3,0,5,1,6,2,4]]){
    const p=k=>R.rings[at.indexOf(k)],seen=[]
    R.ropes.forEach(([a,b],i)=>R.ropes.forEach(([c,d],j)=>{if(i<j&&new Set([a,b,c,d]).size===4&&meet(p(a),p(b),p(c),p(d)))seen.push([i,j].join())}))
    assert.deepEqual(R.crossings(at).map(r=>r.sort((x,y)=>x-y).join()).sort(),seen.sort())
  }
})

test('moorings: one ring of knots comes clear, and it starts as tangled as it can be',()=>{
  const all=permutations([0,1,2,3,4,5,6]),n=all.map(at=>R.crossings(at).length),clear=all.filter((_,i)=>!n[i])
  assert.equal(clear.length,14)
  const turns=a=>a.map((_,i)=>[...a.slice(i),...a.slice(0,i)].join()),first=clear[0]
  assert.deepEqual(clear.map(a=>a.join()).sort(),[...turns(first),...turns(first.slice().reverse())].sort(),'the same ring turned or read backwards')
  assert.equal(R.crossings(R.ropeStart).length,18);assert.equal(Math.max(...n),18)
  assert.ok(new Set(R.ropes.map(r=>r.slice().sort().join())).size===10&&permutations([0,1,2,3,4,5,6]).length===5040)
  // The fewest swaps that clear it.
  let edge=[R.ropeStart],seen=new Set(edge.map(String)),steps=0
  while(!edge.some(a=>!R.crossings(a).length)){
    steps++
    edge=edge.flatMap(a=>a.flatMap((_,i)=>a.slice(i+1).map((__,k)=>{const b=a.slice();R.swap(b,i,i+1+k);return b}))).filter(b=>!seen.has(String(b))&&seen.add(String(b)))
  }
  assert.equal(steps,4);assert.equal(R.solutions.ropes.length,8)
})

test('chart: one line covers the Finch, and the arrows stop a lucky wander',()=>{
  const walk=(path,arrows)=>{
    if(path.length===R.lines.length+1)return [path]
    return R.stars.flatMap((_,i)=>{
      const used=R.drawn(path),from=path.at(-1),n=R.lines.findIndex(([a,b],k)=>!used.includes(k)&&(a===from&&b===i||!(arrows&&R.arrows.includes(k))&&b===from&&a===i))
      return n<0?[]:walk([...path,i],arrows)
    })
  }
  assert.equal(walk([R.firstStar],false).length,240)
  const answers=walk([R.firstStar],true)
  assert.equal(answers.length,20)
  for(const a of answers)assert.equal(a.at(-1),4,'it always ends on the breast')
  // Somebody who taps any star that will take a line.
  const luck=path=>{const next=R.stars.map((_,i)=>i).filter(i=>R.lineFor(path,i)>=0);return R.chartOk(path)?1:next.reduce((s,i)=>s+luck([...path,i])/next.length,0)}
  assert.ok(luck([R.firstStar])<.05)
  const degree=R.stars.map((_,i)=>R.lines.filter(l=>l.includes(i)).length)
  assert.deepEqual(degree.flatMap((d,i)=>d%2?[i]:[]),[4,6],'a single line has to start at one of these and end at the other')
})

test('chart: only the brightest starts, only a free line is drawn, and the last star takes it back',()=>{
  const path=R.fresh.stars()
  for(const i of [0,4,10])assert.equal(R.trace(path,i),false)
  assert.ok(R.trace(path,R.firstStar)&&R.trace(path,7));assert.equal(R.trace(path,5),false,'no line from there')
  // Tapping the last star takes the line back, and so does going back along it.
  assert.ok(R.trace(path,7));assert.deepEqual(path,[6])
  R.trace(path,7);assert.ok(R.trace(path,6));assert.deepEqual(path,[6])
  for(const i of [7,8,9,7])R.trace(path,i)
  assert.deepEqual(path,[6,7,8,9,7]);assert.equal(R.trace(path,8),false,'never drawn twice')
  assert.equal(R.lineFor([6,5],4),-1,'against the arrow');assert.ok(R.lineFor([6,10,4],5)>=0,'with it')
  const cross=(a,b,c,d)=>{const s=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));return s(a,b,c)*s(a,b,d)<0&&s(c,d,a)*s(c,d,b)<0}
  for(const [a,b] of R.lines)for(const [c,d] of R.lines)assert.ok(!cross(...[a,b,c,d].map(i=>R.stars[i])),'no two lines cross')
})

test('light: only one way to hang the brass throws a wren',()=>{
  // Rasterise every piece at every turn, then lay the three on top of each other.
  const n=120,inside=(p,x,y)=>{let odd=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [ax,ay]=p[i],[bx,by]=p[j];if(ay>y!==by>y&&x<(bx-ax)*(y-ay)/(by-ay)+ax)odd=!odd}return odd}
  const cast=R.brass.map((_,k)=>Array.from({length:8},(_,t)=>{const p=R.shadow(k,t);return Uint8Array.from({length:n*n},(_,i)=>inside(p,i%n-10,Math.floor(i/n)-10))}))
  const wren=[0,0,0],alike=t=>{let both=0,either=0;for(let i=0;i<n*n;i++){const a=t.some((v,k)=>cast[k][v][i]),b=wren.some((v,k)=>cast[k][v][i]);both+=a&&b;either+=a||b}return both/either}
  const right=[],near=[[],[],[],[]]
  for(let m=0;m<512;m++){const t=[m>>6,m>>3&7,m&7];if(R.shadowOk(t))right.push(t);near[t.filter(v=>!v).length].push(alike(t))}
  assert.deepEqual(right,[wren])
  assert.ok(Math.max(...near[0],...near[1],...near[2])<.95,'nothing else could be taken for it')
  const mean=near.map(l=>l.reduce((a,b)=>a+b)/l.length)
  assert.ok(mean[0]<mean[1]&&mean[1]<mean[2]&&mean[2]<mean[3],'each piece put right brings it closer')
})

test('known answers solve all four, and none starts solved',()=>{
  const step={buoys:R.mark,stars:R.trace,shadow:(a,i)=>{a[i]=(a[i]+1)%8}},ok={buoys:R.channelOk,stars:R.chartOk,shadow:R.shadowOk}
  for(const id in step){
    const a=R.fresh[id]();assert.ok(!ok[id](a),id)
    for(const i of R.solutions[id]){assert.ok(!ok[id](a),id+' is not solved early');step[id](a,i)}
    assert.ok(ok[id](a),id)
  }
  const at=R.fresh.ropes();let left=R.crossings(at).length
  for(let k=0;k<R.solutions.ropes.length;k+=2){R.swap(at,...R.solutions.ropes.slice(k,k+2));const n=R.crossings(at).length;assert.ok(n<left,'every swap helps');left=n}
  assert.equal(left,0)
})

test('words: every puzzle has its hints, a reason and a clue in the same room',()=>{
  for(const id of S.ids){
    assert.equal(S.tips[id].length,3,id)
    for(const table of ['whys','objectives','quests','prizes'])assert(S[table][id],table+' '+id)
    // The moorings are their own clue. Every other puzzle has one to find.
    const clue=S.related[id];assert.equal(clue,S.links[id][0],id)
    if(clue)assert(S.lookFor[clue]&&S.solves[clue]===id&&S.foundAt[clue]===S.locations[id],id)
  }
  const pages=[...S.rooms.flatMap(r=>r.arrive),...Object.values(S.scenes).flat()]
  for(const [title,text] of pages)assert(plain(text).trim().split(' ').length<=60,title+' is too long')
})

test('words: the reasons given for the answers are true',()=>{
  // One stake is in a corner, with a rock in every open square it touches.
  const [corner,...others]=[0,4,20,24].filter(i=>i in R.stakes),near=R.around(corner).filter(i=>open.includes(i))
  assert.deepEqual(others,[]);assert.equal(near.length,R.stakes[corner]);assert.equal(near.length,2)
  // Five rocks touch a stake, and the squares that touch none hold the other two.
  const lonely=open.filter(i=>!R.around(i).some(j=>j in R.stakes))
  assert.equal(lonely.length,2);assert(lonely.every(i=>R.rocks.includes(i)));assert.equal(R.rocks.length,7)
  // Two stars have an odd number of lines: the first one and the one the Finch ends at.
  const odd=R.stars.map((_,i)=>R.lines.filter(l=>l.includes(i)).length).flatMap((n,i)=>n%2?[i]:[])
  assert.deepEqual(odd.sort((a,b)=>a-b),[R.firstStar,R.finchLine.at(-1)].sort((a,b)=>a-b))
})
