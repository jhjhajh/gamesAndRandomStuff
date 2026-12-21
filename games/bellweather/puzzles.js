// The rules and answers of every puzzle, kept free of the scene so they can be
// checked on their own (see tests/unit). game.js draws them and feeds in taps.

// Chapter I is one chain: each answer below is printed somewhere in the house.
export const delivery=[1,2,0,3]              // postbox catches, from the house number
export const album=[1,3,0,2]                 // family album frames
export const pressure=[2,4]                  // cistern valves: Wing and Nest frame numbers
export const melody=[pressure[0]-1,...delivery,pressure[1]-1].reverse()
export const trainNames=['Start','Oak','Mill','Well','Pier','Barn','Hill','Pine','Home']
export const routeOrder=[0,3,6,7,4,1,2,5,8]  // the pocket line, stop indexes in the 3×3 grid
export const drawersOpen=[1,2,5]
export const weave=[3,0,1,4,5,2]             // projector rollers
export const framesShown=[2,3,5,7]
const exposure=route=>route.map((_,i)=>Number(framesShown.includes(route.indexOf(i)+1)))
export const goalWindows=exposure(routeOrder)
export const dawnWindows=exposure(routeOrder.slice().reverse())
export const bellOrder=[2,4,5,1]             // M I C A on the tower bells
// The evening local's timetable. The tower clock must show the moment it
// reached the bridge, just past the Pier, which is the fifth stop of the route.
export const timetable={start:[6,20],gap:10,bridge:5}
const pierStop=routeOrder.indexOf(trainNames.indexOf('Pier'))
const lost=timetable.start[0]*60+timetable.start[1]+pierStop*timetable.gap+timetable.bridge
export const lostTime=[Math.floor(lost/60)%12,lost%60]   // [hour, minute] on a 12-hour dial
export const dialAnswer=[lostTime[0],lostTime[1]/5]       // hour knob turns, five-minute turns

// The secret postbox code: each note of the lullaby picks a move on the railway,
// and the compass direction of that move is the key to press.
export const secretCode=melody.map(i=>[-1,-3,1,3].indexOf(routeOrder[i+1]-routeOrder[i])).join('')

export const waterPath=[0,5,10,11,6,1,2,7,12,13,8,3,4,9,14]

// Light a roof and its four neighbours.
export function toggle(a,i){for(let j=0;j<9;j++)if(Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))<=1)a[j]^=1}

export function freshPieces(id,dusk){
 if(id==='photos')return [0,1,2,3]
 if(id==='pipes')return [3,1,2,1,2,1,3,1,1,1,1,3,2,3,1]
 if(id==='light')return [0,1,2,0,2,0,1,1,0]
 if(id==='final'){if(dusk)return goalWindows.slice();let a=goalWindows.slice();for(let i of [0,1,3,5,6,8])toggle(a,i);return a}
 if(id==='train')return [0]
 if(id==='dial')return [0,0]
 return []
}

export function ports(i,a){
 let n=waterPath.indexOf(i),d=j=>[-5,1,5,-1].indexOf(j-i)
 return [n?d(waterPath[n-1]):3,n===14?1:d(waterPath[n+1])].map(k=>(k+a[i])%4)
}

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
 return {path,lines,entry,split,ends,follows,ok:follows&&split&&path.length===9&&ends.includes(2)&&ends.includes(8)}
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
export const adjacent=(i,j)=>Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))===1

// One known route through every puzzle, as taps. Shared by the unit tests and
// the browser playthrough so neither can drift from the rules above.
export const solutions={
 mail:delivery,
 photos:[0,1,1,3,2,3],                       // swap pairs of frames
 pipeTurns:[1,3,2,3,2,3,1,3,3,3,3,1,2,1,3],  // quarter turns per joint
 valves:[0,0,1,1,1,1],                       // taps on valve 15+n
 music:melody,
 train:routeOrder.slice(1),
 light:[0,0,1,3,3,4,4,6,6],
 drawers:drawersOpen,
 film:weave,
 dusk:[0,1,3,5,6,8],
 dawn:[0,2,3,5,6,8],
 secret:secretCode.split('').map(Number),
 register:bellOrder,
 dial:[...Array(dialAnswer[0]).fill(0),...Array(dialAnswer[1]).fill(1),2]
}
