// The snow hill. How a puzzle is written down stands in station-rules.js.
import {SNOW,WIND,SUN} from './valley.js'

// ── Three nights of snow ───────────────────────────────────────────
export const places=['post','stile','well','sledge','stump','woodpile','trough','signpost']
const at=name=>places.indexOf(name)
// Who came by, night by night, the oldest first. Within a night whoever came first left the lower prints.
export const nights=[
 [['magpie','post','stile'],['goat','post','trough'],['hare','well','stump'],['badger','sledge','woodpile']],
 [['goat','stile','sledge'],['hare','stile','well'],['magpie','signpost','trough'],['badger','woodpile','post']],
 [['badger','sledge','stump'],['magpie','sledge','signpost'],['goat','trough','well'],['hare','post','stile']]
]
// The first who comes to where the key lies takes it along as far as they go.
export const travels=(from='post')=>nights.map(list=>from=list.find(([,a])=>a===from)?.[2]||from)
export const lay=travels().map(at)
// How many inches the wind has taken off: 0 shows last night, 2 the oldest night, 3 the grass. One inch too many on top is -1.
// Parts 0 to 7 are the places, where a peg can be put, and 8 the snow itself. The array has the three pegs and then the inches.
export const tracks={
 start:()=>[-1,-1,-1,0],
 tap(a,i,{jar=-1,peg=-1}){
  if(jar>=0){
   if(jar===WIND){if(a[3]===3)return 'That is grass. It has not been looked at for seven years.';a[3]++}
   if(jar===SNOW){if(a[3]<0)return 'There is enough on it.';a[3]--}
   return false
  }
  if(i>7)return false
  // A tap puts down the next peg, or takes back the one that stands there. A `peg` that has been picked up changes places with it.
  const own=a.slice(0,3).indexOf(i);if(own>=0&&(peg<0||peg===own)){a[own]=-1;return false}
  if(own>=0)a[own]=a[peg];a[peg<0?a.indexOf(-1):peg]=i
  if(a.slice(0,3).includes(-1))return false
  if(lay.every((p,k)=>a[k]===p))return true
  a.fill(-1,0,3);return 'Bruno digs. It is a boot. “That’s mine,” he says, pleased, and hands you back the pegs.'
 },
 steps:[[WIND,8],[WIND,8],...lay]
}

// ── Somebody for tea ───────────────────────────────────────────────
// Five squares by five beside the hut: `o` a small ball, `*` a patch of good snow, `#` a fir.
export const lawn=['.....','o..##','..o*.','*.#o.','..*..'].join('')
export const firs=[...lawn].map(c=>c==='#')
const W=5,beside=(p,q)=>{const x=p%W;return [x<W-1&&p+1,x>0&&p-1,p+W<25&&p+W,p-W>=0&&p-W].some(n=>n===q)}
// A lawn has a number for each square: a stack of balls from below, as digits, and 10000 more for a patch of snow.
const PATCH=10000,stack=v=>[...String(v%PATCH)].map(Number).filter(Boolean),pile=s=>+(s.join('')||0)
// Rolls the top ball of one square on to the next. Null when there is no room for it, or none to stand behind it.
export function roll(a,from,to){
 const back=2*from-to,ball=stack(a[from]).at(-1)
 if(!ball||!beside(from,to)||!beside(from,back)||firs[to]||firs[back]||a[back]%PATCH)return null
 const on=stack(a[to]);if(on.length&&on.at(-1)<=ball)return null
 const b=a.slice(),grown=!on.length&&b[to]>=PATCH;b[from]=(b[from]>=PATCH?PATCH:0)+pile(stack(b[from]).slice(0,-1))
 b[to]=pile([...on,grown?Math.min(3,ball+1):ball]);return b
}
export const built=lawn=>lawn.some(v=>v%PATCH===321)
const fresh=[...lawn].map(c=>c==='o'?1:c==='*'?PATCH:0)
// What is kept is the list of pushes, 25 times the square a ball came from plus the one it went to. This is how the lawn looks after them.
export const after=a=>a.reduce((now,m)=>roll(now,m/25|0,m%25)||now,fresh)
// Tap a ball, then the square it should go to. Snow on the lawn, and all is as it was. Part 25 takes the last push back.
export const guest={
 start:()=>[],
 tap(a,i,{jar=-1,pick}){
  if(jar>=0){if(jar===SNOW){a.length=0;pick(-1)}return false}
  if(i===25){pick(-1);return a.length?(a.pop(),false):'There is nothing to take back.'}
  const from=pick(),now=after(a),ball=now[i]%PATCH
  if(from<0||from>24||from===i){pick(from!==i&&ball?i:-1);return false}
  const next=roll(now,from,i)
  if(next){a.push(from*25+i);const done=built(next);pick(done?-1:i);return done}
  // Whoever taps another ball further off means that one.
  if(ball&&!beside(from,i)){pick(i);return false}
  pick(-1);return firs[i]?'The fir does not want one.':ball?'It is not going up there. The lower one has to be bigger.':beside(from,i)?'Somebody has to stand behind it, and there is no room there.':'It only rolls to the next square.'
 },
 // First the one in the middle, then the left one, then the last: from square to square.
 steps:[12,13,12,11,16,21,22,21,20, 5,10,15,20, 18,23,22,21,20]
}

// ── The star in the window ─────────────────────────────────────────
// Where scissors can go in the folded paper: its point, three places along the fold that opens into an arm, three along the one between two arms, and the rim.
export const cuts=['point','a1','a2','a3','b1','b2','b3','rim']
export const frost=[0,1,0,1,0,1,0,1]
// Parts 0 to 7 are the places. 8 unfolds it, and once it is open the same takes a new sheet.
export const star={
 start:()=>Array(9).fill(0),
 tap(a,i){
  if(a[8]){a.fill(0);return false}
  if(i<8){a[i]=1-a[i];return false}
  a[8]=1;const wrong=frost.filter((v,k)=>v!==a[k]).length
  return !wrong||(a.slice(0,8).some(Boolean)?'It is a star. It is not that star.':'It is a sheet of paper with eight folds in it.')
 },
 steps:[1,3,5,7,8]
}

// ── It is under there somewhere ────────────────────────────────────
// Five heaps, see `heaps` in valley.js. The bench is under the first.
export const under=['','A sheep. It was asleep.','A smaller bench, for a smaller person.','Bruno’s wheelbarrow, with a scarf on.','More snow.']
export const bench={
 start:()=>[0,0,0,0,0],
 tap(a,i,{jar=-1}){
  if(jar===SUN){if(a[i])return i?false:'It is quite dry. What it would like is a push.';a[i]=1;return i?under[i]:'A bench, on two runners. It points straight down the hill.'}
  if(jar===SNOW){a[i]=0;return false}
  if(i||!a[0])return jar<0&&!a[i]?'A heap of snow. It has something in it. Everything up here has something in it.':false
  return jar===WIND||'You sit down. It has runners. It would like a push.'
 },
 steps:[[SUN,0],[WIND,0]]
}
