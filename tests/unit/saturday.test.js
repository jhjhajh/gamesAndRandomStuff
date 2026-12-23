// Proof for Chapter V, Low Water: every possibility is searched, so each puzzle
// has the answers the design says and the clue as worded leads to them.
import test from 'node:test'
import assert from 'node:assert/strict'
import * as R from '../../games/bellweather/saturday-rules.js'
import * as S from '../../games/bellweather/saturday.js'
import {modules} from '../../games/bellweather/chapters.js'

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

test('moorings: a clear rope is drawn clear of the others, in every answer and in twenty random tangles',()=>{
  // Ropes that share a knot meet there, give or take a rounding error.
  const across=(a,b,c,d)=>{const s=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return s(a,b,c)*s(a,b,d)<-1e-14&&s(c,d,a)*s(c,d,b)<-1e-14}
  const answers=permutations([0,1,2,3,4,5,6]).filter(at=>!R.crossings(at).length)
  let n=2026;const luck=k=>(n=n*16807%2147483647)%k // the same twenty every time
  const random=Array.from({length:20},()=>{const at=[0,1,2,3,4,5,6];for(let i=6;i;i--)R.swap(at,i,luck(i+1));return at})
  assert.equal(new Set([...answers,...random].map(String)).size,34)
  for(const at of [...answers,...random]){
    const cross=R.crossings(at),red=new Set(cross.flat()),seen=[]
    const drawn=R.ropes.map((r,i)=>{const f=R.slack(...r.map(k=>R.rings[at.indexOf(k)]),red.has(i)?0:1);return Array.from({length:19},(_,k)=>f(k/18))})
    drawn.forEach((a,i)=>drawn.forEach((b,j)=>{
      if(j<=i)return
      if(a.some((_,k)=>k&&b.some((_,m)=>m&&across(a[k-1],a[k],b[m-1],b[m]))))seen.push([i,j].join())
      // Two finished ropes that are not tied to the same knot leave room for the rope itself, which is .094 thick.
      if(!cross.length&&new Set([...R.ropes[i],...R.ropes[j]]).size===4)assert.ok(Math.min(...a.flatMap(p=>b.map(q=>Math.hypot(p[0]-q[0],p[1]-q[1]))))>.094,at.join()+' ropes '+[i,j])
    }))
    assert.deepEqual(seen.sort(),cross.map(r=>r.sort((x,y)=>x-y).join()).sort(),at.join())
  }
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

test('chart: a star that is refused is refused for the reason given',()=>{
  assert.deepEqual([[[],0],[[6],3],[[6,7,8,9,7],8],[[6,5],4]].map(([path,to])=>R.refusal(path,to)),['first','none','drawn','arrow'])
  // Follow every way through the first nine stars and try every star at each step.
  const count={first:0,none:0,drawn:0,arrow:0}
  const walk=path=>R.stars.forEach((_,i)=>{
    const next=path.slice();if(R.trace(next,i)){if(next.length>path.length&&next.length<9)walk(next);return}
    const why=R.refusal(path,i),n=R.lines.findIndex(l=>l.includes(i)&&l.includes(path.at(-1)));count[why]++
    assert.equal(why,!path.length?'first':n<0?'none':R.drawn(path).includes(n)?'drawn':'arrow')
    if(why==='arrow')assert.ok(R.arrows.includes(n)&&R.lines[n][0]===i,'it does point the other way')
  })
  walk([]);assert.ok(Object.values(count).every(Boolean),JSON.stringify(count))
})

test('light: a piece turns the ones beyond it, so it can always be put right from the lamp outwards',()=>{
  // Every way the brass can hang, 512 in all. No piece needs more than seven turns, and one that is right stays right.
  for(let m=0;m<512;m++){
    const a=[m>>6,m>>3&7,m&7]
    R.shaft.forEach((i,k)=>{let n=0;while(a[i]){R.turnBrass(a,i);n++}assert.ok(n<8);R.shaft.slice(0,k).forEach(j=>assert.equal(a[j],0))})
    assert.ok(R.shadowOk(a))
  }
  const after=taps=>{const a=R.brassStart.slice();R.shaft.forEach((i,k)=>{for(let n=0;n<taps[k];n++)R.turnBrass(a,i)});return a}
  const answers=Array.from({length:512},(_,m)=>[m>>6,m>>3&7,m&7]).filter(t=>R.shadowOk(after(t)))
  assert.deepEqual(answers,[R.brassTurns],'one number of turns for each piece, whatever the order')
  // Somebody who does not notice, and puts them right one by one from the far end, undoes it again.
  const a=R.brassStart.slice();for(const i of R.shaft.slice().reverse())while(a[i])R.turnBrass(a,i)
  assert.ok(!R.shadowOk(a))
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
  // And it does so on the way the shaft asks for, from the brass as it hangs to begin with.
  const a=R.brassStart.slice(),seen=[alike(a)];R.shaft.forEach((i,k)=>{for(let n=0;n<R.brassTurns[k];n++)R.turnBrass(a,i);seen.push(alike(a))})
  assert.ok(seen.every((v,k)=>!k||v>seen[k-1]+.05),seen.map(v=>v.toFixed(2)).join())
})

test('known answers solve all four, and none starts solved',()=>{
  const step={buoys:R.mark,stars:R.trace,shadow:R.turnBrass},ok={buoys:R.channelOk,stars:R.chartOk,shadow:R.shadowOk}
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

test('words: the last hints say what the rules say',()=>{
  const and=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a.at(-1):a.join()
  const rows=['one','two','three','four','five'].map((n,r)=>[n,R.rocks.filter(i=>(i/5|0)===r).map(i=>i%5+1)]).filter(([,l])=>l.length)
  assert(S.tips.buoys[2].endsWith(rows.map(([n,l])=>'Row '+n+', square'+(l.length>1?'s ':' ')+and(l)+'.').join(' ')))
  assert(S.tips.ropes[2].endsWith('Swap '+[0,2,4,6].map(k=>R.untangle[k]+1+' and '+(R.untangle[k+1]+1)).join(', then ')+'.'))
  const times=['','once','twice','three times','four times','five times','six times','seven times']
  assert(S.tips.shadow[2].endsWith('Turn the '+R.shaft.map((i,k)=>['head ','tail ','legs '][i]+times[R.brassTurns[k]]).join(', then the ')+'.'))
})

test('words: no name here is taken by another chapter',()=>{
  // The chapters are laid on top of each other, so a second clue of the same name would hide the first.
  for(const other of modules.filter(m=>m!==S))for(const table of ['clues','stories','names','games','scenes'])
    assert.deepEqual(Object.keys(S[table]||{}).filter(id=>id in (other[table]||{})),[],table)
})

test('words: nobody says the same thing twice running, at any stage',()=>{
  const stages=[{},{buoys:true},{buoys:true,ropes:true},{buoys:true,ropes:true,stars:true},{buoys:true,ropes:true,stars:true,shadow:true}]
  for(const who of ['nilsPier','eddaLight','rosaQuay','inesQuay','ottoQuay'])for(const D of stages){
    const [a,b]=[0,1].map(()=>S.clues[who][1](D));assert.notEqual(a,b,who)
    for(const line of [a,b])assert.match(line,/^“.+”$/,who)
  }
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
