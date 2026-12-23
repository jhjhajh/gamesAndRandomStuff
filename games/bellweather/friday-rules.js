// The rules and answers of Chapter IV, kept free of the scene so they can be
// checked on their own (see tests/unit/friday.test.js). friday.js draws them.
import {trainNames,routeOrder} from './puzzles.js'

// The four letters. Friends are in the order Wilf 0, Rosa 1, Edda 2, Nils 3 everywhere below.
export const friends=['Wilf','Rosa','Edda','Nils']
export const addressed=['The man who snores','The woman who is usually right','The one who counts things','The one with the boat']

// ── Pigeonholes ────────────────────────────────────────────────────
// Nine holes in the grid order of the railway map, so a hole is an index into trainNames.
export const homes=['Mill','Oak','Hill','Pier'].map(n=>trainNames.indexOf(n))
export const sortingDone=a=>a.join()===homes.join()
// Tap a letter to pick it up, then a hole. Letters are tiles 0 to 3, holes follow.
export const HOLE=4

// ── Postage ────────────────────────────────────────────────────────
// The post office is Home, so a letter costs a penny and a penny for each stop back down the line.
export const stopsAway=hole=>routeOrder.length-1-routeOrder.indexOf(hole)
export const postage=homes.map(h=>1+stopsAway(h))
export const COLS=4,PIECE=3                      // a sheet of three rows of four, three stamps to a letter
export const sheet=[1,1,1,3, 3,1,1,2, 1,3,1,1]
export const stampOwner=[0,0,3,3, 2,0,3,1, 2,2,1,1]
export const beside=(i,j)=>Math.abs(i%COLS-j%COLS)+Math.abs((i/COLS|0)-(j/COLS|0))===1
export const held=(a,who)=>a.flatMap((o,i)=>o===who?[i]:[])
export const worth=(a,who)=>held(a,who).reduce((n,i)=>n+sheet[i],0)
// One piece when every stamp can be reached from the first without crossing a tear.
export function joined(stamps){
 const seen=stamps.slice(0,1)
 for(const i of seen)for(const j of stamps)if(beside(i,j)&&!seen.includes(j))seen.push(j)
 return seen.length===stamps.length
}
export const stamped=(a,who)=>{const s=held(a,who);return s.length===PIECE&&worth(a,who)===postage[who]&&joined(s)}
export const stampsDone=a=>friends.every((_,who)=>stamped(a,who))
// The letters themselves are parts too, after the last stamp.
export const LETTER=sheet.length
// Nobody, then each letter in turn, then nobody again.
export const passOn=who=>who===friends.length-1?-1:who+1

// ── The mill gears ─────────────────────────────────────────────────
// order[peg] is the gear on that peg. Peg 0 carries the sails, peg 5 the stone.
export const gears=[4,6,7,8,9,11]                // sizes, painted on each gear
export const beams=[15,17,15,11,15]              // from each peg to the next, painted on the timber
export const pegs=[[0,0],[12,-9],[20,6],[32,-3],[43,-3],[52,-15]]
export const gearAnswer=[1,4,3,2,0,5]            // sizes 6 9 8 7 4 11
export const gearOther=[4,1,5,0,2,3]             // sizes 9 6 11 4 7 8: turns the stone, but too fast
// Two gears touch when their sizes add up to the beam between them.
export const touching=(order,i)=>gears[order[i]]+gears[order[i+1]]===beams[i]
export const gearsTouch=order=>beams.every((_,i)=>touching(order,i))
export const gearsDone=order=>gearsTouch(order)&&gears[order[5]]>gears[order[0]]
export function swapGears(order,g,h){const i=order.indexOf(g),j=order.indexOf(h);order[i]=h;order[j]=g}
// How far each gear is turned, in radians, when the sails have pushed `travel` past their gear.
// Neighbours turn opposite ways, and a tooth of one always meets a gap of the next.
export const TEETH=3                             // teeth for each unit of size
export function gearTurns(order,at,travel=0){
 const out=[]
 order.forEach((g,i)=>{
  if(!i||!touching(order,i-1)){out.push(i?0:travel/gears[g]);return}
  const way=Math.atan2(at[i][1]-at[i-1][1],at[i][0]-at[i-1][0]),step=n=>2*Math.PI/(TEETH*n)
  const phase=(way-out[i-1])/step(gears[order[i-1]])
  out.push(way+Math.PI-(.5-phase)*step(gears[g]))
 })
 return out
}
// How many gears the sails can turn: the train as far as the first pair that does not touch.
export const driven=order=>{const stop=beams.findIndex((_,i)=>!touching(order,i));return stop<0?order.length:stop+1}

// ── The oven ───────────────────────────────────────────────────────
// A tray of five by five. [row, column, length, lies across]. Loaf 0 is the long one.
// The door is below the last row, in the long loaf's column.
export const SIDE=5
export const loaves=[[0,1,3,0],[3,0,2,1],[2,2,2,1],[3,2,2,0],[0,3,2,1],[1,3,2,1],[4,3,2,1],[2,4,2,0]]
export const ovenMoves=[[4,2],[5,2],[7,0],[2,3],[3,2],[6,0],[3,3],[2,2],[7,3],[2,3],[5,3],[3,1],[1,2],[6,2],[0,2]]
// a[loaf] is the one coordinate that can change: its column if it lies across, otherwise its row.
export const cellsOf=(a,i)=>{const [r,c,l,across]=loaves[i];return Array.from({length:l},(_,k)=>across?r*SIDE+a[i]+k:(a[i]+k)*SIDE+c)}
export const ovenDone=a=>a[0]===SIDE-loaves[0][2]
// Along its own length, through empty squares only.
export function canSlide(a,i,to){
 if(to<0||to+loaves[i][2]>SIDE||to===a[i])return false
 const full=new Set(loaves.flatMap((_,j)=>j===i?[]:cellsOf(a,j))),b=a.slice(),step=Math.sign(to-a[i])
 while(b[i]!==to){b[i]+=step;if(cellsOf(b,i).some(c=>full.has(c)))return false}
 return true
}
export const placesFor=(a,i)=>[0,1,2,3].filter(to=>canSlide(a,i,to))
// The first slide of a shortest way out, from any position, as [loaf, place].
export function nextSlide(from){
 const seen={[from]:1},line=[[from]]
 for(const [a,first] of line){
  if(ovenDone(a))return first
  loaves.forEach((_,i)=>placesFor(a,i).forEach(to=>{const b=a.slice();b[i]=to;if(!seen[b]){seen[b]=1;line.push([b,first||[i,to]])}}))
 }
}
// Squares are tiles 8 to 32 and the door is 33. A square means "come this far".
export const SQUARE=loaves.length,DOOR=SQUARE+SIDE*SIDE
export function slideTo(a,i,square){
 const [r,c,l,across]=loaves[i],row=square/SIDE|0,col=square%SIDE
 if(square===SIDE*SIDE)return i===0&&canSlide(a,0,SIDE-l)?SIDE-l:-1
 if((across?row:col)!==(across?r:c))return -1
 const at=across?col:row,to=at<a[i]?at:at-l+1
 return at>=a[i]&&at<a[i]+l||!canSlide(a,i,to)?-1:to
}
// The squares a picked loaf can be sent to, for the marks on the tray.
export const reach=(a,i)=>Array.from({length:SIDE*SIDE},(_,s)=>s).filter(s=>slideTo(a,i,s)>=0)
// The same for a loaf that is pushed: [how many squares along, a part that sends it there].
export const stops=(a,i)=>placesFor(a,i).map(to=>{const [r,c,l,across]=loaves[i],end=to>a[i]?to+l-1:to;return [to-a[i],SQUARE+(across?r*SIDE+end:end*SIDE+c)]})

// ── One tap ────────────────────────────────────────────────────────
// Changes `a` in place. Takes the part already in hand, or -1, and returns the part in hand afterwards.
export const press={
 sorting(a,i,hand){
  if(i>=HOLE){
   const inside=a.indexOf(i-HOLE)
   if(inside<0){if(hand>=0)a[hand]=i-HOLE;return -1}
   i=inside                                       // a full hole speaks for its letter
  }
  if(hand<0||a[hand]===a[i])return hand===i?-1:i
  ;[a[hand],a[i]]=[a[i],a[hand]];return -1        // two letters trade places
 },
 // A stamp passes to the next letter. With a letter in hand it goes to that one, or comes off it.
 stamps(a,i,hand){
  if(i>=LETTER)return hand===i?-1:i
  const who=hand-LETTER
  a[i]=hand<0?passOn(a[i]):a[i]===who?-1:who
  return hand
 },
 // The beams and the sails are parts as well. They show what they are joined to and change nothing.
 gears(a,i,hand){
  if(i>=gears.length)return hand
  if(hand<0)return i
  if(hand!==i)swapGears(a,hand,i)
  return -1
 },
 oven(a,i,hand){
  if(i>=SQUARE){
   const to=hand<0?-1:slideTo(a,hand,i-SQUARE)
   if(to<0)return hand
   a[hand]=to;return -1
  }
  const places=placesFor(a,i)
  if(places.length===1){a[i]=places[0];return -1}
  return hand===i||!places.length?-1:i
 }
}
export const done={sorting:sortingDone,stamps:stampsDone,gears:gearsDone,oven:ovenDone}

// ── Starting positions and one known route through each, as taps ───
export const fresh={
 sorting:()=>[-1,-1,-1,-1],                      // -1 is still on the counter
 stamps:()=>Array(sheet.length).fill(-1),        // -1 is nobody's yet
 gears:()=>[0,2,4,5,3,1],                        // nothing touches
 oven:()=>loaves.map(([r,c,,across])=>across?c:r)
}
const gearTaps=()=>{const a=fresh.gears();return [[0,5],[1,2],[2,4],[3,4],[4,5]].flatMap(([p,q])=>{const pair=[a[p],a[q]];swapGears(a,...pair);return pair})}
const ovenTaps=()=>{
 const a=fresh.oven()
 return ovenMoves.flatMap(([i,to])=>{
  const ways=stops(a,i),[,square]=ways.find(([n])=>n===to-a[i])
  a[i]=to;return ways.length<2?[i]:[i,square]
 })
}
// Only the tests use these. The mark below lets the build leave them out of the page.
export const solutions=/* @__PURE__ */(()=>({
 sorting:homes.flatMap((h,i)=>[i,HOLE+h]),
 stamps:stampOwner.flatMap((who,i)=>Array(who+1).fill(i)),
 gears:gearTaps(),
 oven:ovenTaps()
}))()
