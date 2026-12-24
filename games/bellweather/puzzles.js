// The rules and answers of every puzzle, kept free of the scene so they can be
// checked on their own (see tests/unit). game.js draws them and feeds in taps.

// Chapter I is one chain: each answer below is printed somewhere in the house.
export const delivery=[1,2,0,3]              // postbox catches, from the house number
export const album=[1,3,0,2]                 // family album frames
export const pressure=[2,4]                  // cistern valves: Wing and Nest frame numbers
export const melody=[pressure[0]-1,...delivery,pressure[1]-1].reverse()
export const trainNames=['Start','Oak','Mill','Well','Pier','Barn','Hill','Pine','Home']
export const routeOrder=[0,3,6,7,4,1,2,5,8]  // the pocket line, stop indexes in the 3×3 grid
// Short cuts between stations. With them eight routes reach Home, so the ticket
// and the lullaby have to be read before the right one can be picked.
export const switches=[[1,3],[2,4],[4,6],[5,7]]
export const drawersOpen=[1,2,5]             // pulled in this order: sun, star, moon
export const weave=[3,0,1,4,5,2]             // projector rollers
export const framesShown=[2,3,5,7]
const exposure=route=>route.map((_,i)=>Number(framesShown.includes(route.indexOf(i)+1)))
export const goalWindows=exposure(routeOrder)
export const dawnWindows=exposure(routeOrder.slice().reverse())
export const bellFaces=['sun','star','circle','up','diamond','square'],bellLetters='PAMSIC'
export const bellOrder=[2,4,5,1]             // M I C A on the tower bells
// The evening local's timetable. The tower clock must show the moment it
// reached the bridge, just past the Barn, which is the eighth stop of the route.
export const timetable={start:[5,50],gap:10,bridge:5}
const barnStop=routeOrder.indexOf(trainNames.indexOf('Barn'))
const lost=timetable.start[0]*60+timetable.start[1]+barnStop*timetable.gap+timetable.bridge
export const lostTime=[Math.floor(lost/60)%12,lost%60]   // [hour, minute] on a 12-hour dial
export const dialAnswer=[lostTime[0],lostTime[1]/5]       // hour knob turns, five-minute turns

// The secret postbox code: each note of the lullaby picks a move on the railway,
// and the compass direction of that move is the key to press.
export const secretCode=melody.map(i=>[-1,-3,1,3].indexOf(routeOrder[i+1]-routeOrder[i])).join('')

export const waterPath=[0,5,10,11,6,1,2,7,12,13,8,3,4,9,14]

// Light a roof and its four neighbours.
export function toggle(a,i){for(let j=0;j<9;j++)if(Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))<=1)a[j]^=1}

// A letter wheel shows nothing until it is turned. 8 more than a letter is that letter with its face still blank.
export const blank=v=>v+8,shown=v=>v>7?-1:v

export function freshPieces(id){
 if(id==='photos')return [0,1,2,3]
 if(id==='pipes')return [0,0,0,3,3,1,3,0,0,0,0,0,3,0,3]
 if(id==='light')return [0,1,2,0,2,0,1,1,0]
 if(id==='final')return Array(9).fill(0)
 if(id==='train')return [0]
 if(id==='dial')return [0,0]
 if(id==='ticket')return Array(9).fill(0)
 if(id==='seats')return [3,4,0,1,2]
 if(id==='lamp')return [1,7,5,2].map(blank)
 if(id==='levers'||id==='weights')return [0,0,0,0,0]
 if(id==='rings')return [4,3,2]
 if(id==='name')return [5,3,6,1].map(blank)
 return []
}

export function ports(i,a){
 let n=waterPath.indexOf(i),d=j=>[-5,1,5,-1].indexOf(j-i)
 return [n?d(waterPath[n-1]):3,n===14?1:d(waterPath[n+1])].map(k=>(k+a[i])%4)
}

// One tap on a facet. The diamond only turns the light down or splits it: upwards there is nothing.
export function tilt(a,i){a[i]+=!i&&a[i]%3===0?2:1}
export function sunTrace(a){
 const path=[],lines=[],entry=[],ends=[]
 function walk(i,d){
  while(i>=0&&i<9&&!path.includes(i)){
   entry.push(d);path.push(i)
   if(a[i]%3!==2)d=(a[i]%3===0?3-d:5-d)%4
   lines.push(d)
   if((i%3===2&&d===1)||(i%3===0&&d===3)){if(d===1)ends.push(i);break}
   i+=[-3,1,3,-1][d]
  }
 }
 walk(0,1)
 const split=a[0]%3===2
 const branchStart=path.length
 if(split)walk(3,2)
 const follows=routeOrder.slice(1,5).every((v,i)=>path[branchStart+i]===v)
 return {path,lines,entry,split,ends,follows,low:path.slice(branchStart),ok:follows&&split&&path.length===9&&ends.includes(2)&&ends.includes(8)}
}

export function trace(id,a){
 if(id==='light')return sunTrace(a)
 const w=5
 let path=[],lines=[],i=0,d=1
 while(i>=0&&i<w*3&&!path.includes(i)){
  {
   let pair=ports(i,a),from=(d+2)%4
   if(!pair.includes(from))break
   d=pair.find(k=>k!==from)
  }
  path.push(i);lines.push(d)
  if((i%w===w-1&&d===1)||(i%w===0&&d===3))return {path,lines,ok:path.length===w*3&&i===14&&d===1}
  i+=[-w,1,w,-1][d]
 }
 return {path,lines,ok:false}
}

// The railway accepts a route when the lullaby's second and fourth notes land on
// Pine and Hill, the Pier is fifth, and Home is last.
export const trainOk=a=>a.length===9&&a[melody[1]]===7&&a[melody[3]]===6&&a[4]===4&&a[8]===8
const beside=(i,j)=>Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))===1
export const adjacent=(i,j)=>beside(i,j)||switches.some(([a,b])=>a===i&&b===j||a===j&&b===i)

// ── Chapter II · The Evening Local ─────────────────────────────────
// Punch where you board, where you leave, and at each stamped station between.
export const stamped=[2,4,6]
export const ticketHoles=[routeOrder[0],...stamped,routeOrder[8]].sort((a,b)=>a-b)
// Passengers by seat. Their initials spell the name nobody has written down.
export const passengers=['Wilf','Rosa','Edda','Nils','Pip']
export const seating=[0,1,2,3,4]
export const keeperName=seating.slice(0,4).map(i=>passengers[i][0]).join('').toUpperCase()
export const letters='EINPRSTW'
export const morse={E:'.',I:'..',N:'-.',P:'.--.',R:'.-.',S:'...',T:'-',W:'.--'}
export const signalWord='PIER'
export const spell=word=>[...word].map(c=>letters.indexOf(c))
// Each lever moves only while the listed levers stand as shown: [lever, pulled].
export const leverLocks=[[[1,1]],[[3,0]],[[4,1]],[[0,1]],[[1,0],[0,1]]]
export const leverStops=[3,6,4,2,5]           // Well Hill Pier Mill Barn
export const leverGoal=leverStops.map(i=>Number(stamped.includes(i)))
export const leverFree=(a,i)=>leverLocks[i].every(([j,v])=>a[j]===v)

// ── Chapter III · Tomorrow ─────────────────────────────────────────
export const span=9
export const cases=[3,4,6,9,11]               // Wilf Rosa Edda Nils Pip
// Tray 1 hangs with the span, tray 2 pulls against it, 0 is still on the deck.
export const lean=a=>a.reduce((n,t,i)=>n+(t===2?cases[i]:t===1?-cases[i]:0),-span)
export const weightsOk=a=>a.every(t=>t>0)&&lean(a)===0
// Turning a ring carries the next ring in with it.
export function turnRing(a,i){a[i]=(a[i]+1)%6;if(i<2)a[i+1]=(a[i+1]+1)%6}

export function journeyOk(id,a){
 if(id==='ticket')return a.every((v,i)=>v===Number(ticketHoles.includes(i)))
 if(id==='seats')return a.join()===seating.join()
 if(id==='lamp')return a.join()===spell(signalWord).join()
 if(id==='levers')return a.join()===leverGoal.join()
 if(id==='weights')return weightsOk(a)
 if(id==='rings')return a.every(v=>v===0)
 if(id==='name')return a.join()===spell(keeperName).join()
}
const wheelTaps=(id,word)=>spell(word).flatMap((n,i)=>Array((n-freshPieces(id)[i]+16)%8).fill(i))

// One known route through every puzzle, as taps. Shared by the unit tests and
// the browser playthrough so neither can drift from the rules above.
// Only the tests read these, so the build leaves them out.
export const solutions=/* @__PURE__ */(()=>({
 mail:delivery,
 photos:[0,1,1,3,2,3],                       // swap pairs of frames
 pipeTurns:[0,0,0,1,1,3,1,0,0,0,0,0,1,0,1],  // quarter turns per joint
 valves:[0,0,1,1,1,1],                       // taps on valve 15+n
 music:melody,
 train:routeOrder.slice(1),
 light:[0,1,3,3,4,4,6,6],
 drawers:drawersOpen,
 film:weave,
 dusk:[5,6,8],
 dawn:[0,2,3],
 secret:secretCode.split('').map(Number),
 register:bellOrder,
 dial:[...Array(dialAnswer[0]).fill(0),...Array(dialAnswer[1]).fill(1),2],
 ticket:ticketHoles,
 seats:[0,2,1,3,2,4,3,4],                         // swap pairs of seats
 lamp:wheelTaps('lamp',signalWord),
 levers:[1,0,1,4,2,4,1,3,0],
 weights:[0,1,1,2,2,3,4,4],                   // deck → span tray → far tray
 rings:[0,0,1,2,2,2],
 name:wheelTaps('name',keeperName)
}))()
