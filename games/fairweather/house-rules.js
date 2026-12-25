// The Weather House and its gate. How a puzzle is written down stands in station-rules.js.
// The house turns in half quarters, 0 to 7, and stands at 0 now. Places in the order garden, hill, ridge, cove, weathers as in valley.js.
import {RAIN,SNOW,WIND,SUN} from './valley.js'

// What a place gets when the house stands at `h`: one weather, or both of its neighbours between two quarters.
export const gets=(h,place)=>h%2?[(place+(h-1)/2)%4,(place+(h+1)/2)%4]:[(place+h/2)%4]

// ── Four days ──────────────────────────────────────────────────────
// Each disc counts quarters, Sunday to Wednesday. The diaries say what everybody got, and -1 is where a page is spoilt.
export const diaries=[[WIND,-1,SUN,RAIN],[SUN,RAIN,-1,SNOW],[RAIN,SNOW,SNOW,-1],[-1,WIND,WIND,SUN]]
export const stood=[2,3,3,0]
export const gate={
 start:()=>[0,0,0,0],
 // The house turns against the clock, the way it does in the sky. A finger turns a disc with it, so every tap counts one back.
 tap(a,i){a[i]=(a[i]+3)%4;return a.every((v,k)=>v===stood[k])},
 steps:stood.flatMap((n,i)=>Array((4-n)%4).fill(i))
}

// ── Four buckets ───────────────────────────────────────────────────
// How often the crank went round, then the four buckets: halves of water, and ten more when it is ice. The first bucket starts under the rain.
const ICE=10,fall=[
 b=>b>=ICE?b:Math.min(2,b+1),
 b=>b&&b<ICE?b+ICE:b,
 b=>b>=ICE?b:0,
 b=>b>=ICE?b-ICE:Math.max(0,b-1)
]
export const brake=[2,ICE+1,ICE+2,0]
// Which pipe hangs over bucket i.
export const pipe=(a,i)=>(i+a[0])%4
export const spin=(a,by)=>{const r=(a[0]+by+4)%4;return [r,...a.slice(1).map((b,i)=>fall[(i+r)%4](b))]}
// Parts: 0 turns the crank to the right, 1 to the left, 2 tips all four out and lets the ring run back.
export const wheel={
 start:()=>[0,0,0,0,0],
 tap(a,i){a.splice(0,5,...i===2?wheel.start():spin(a,i?-1:1));return brake.every((b,k)=>a[k+1]===b)},
 steps:[0,0,0,0,0,0,1,0,0,0,1,0]
}

// ── The forecast ───────────────────────────────────────────────────
export const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
const has=(week,day,place,w)=>gets(week[day],place).includes(w),count=(week,place,w)=>week.filter(h=>gets(h,place).includes(w)).length
// Who wants what: two for each neighbour, in the order of the places, then the blue door and the yellow one.
export const wishes=[
 week=>!has(week,0,0,WIND),week=>count(week,0,SNOW)===1,
 week=>has(week,5,1,SNOW),week=>count(week,1,SUN)===1,
 week=>!week.some((h,d)=>d&&has(week,d,2,WIND)&&has(week,d-1,2,WIND)),week=>!has(week,0,2,SNOW),
 week=>!has(week,0,3,SUN),week=>!has(week,5,3,WIND),
 week=>has(week,3,0,RAIN),week=>has(week,3,0,SUN)
]
// Nights on which the house would have to turn more than a quarter: the number of the day before.
export const far=week=>[0,1,2,3,4,5].filter(d=>{const n=(week[d+1]-week[d]+8)%8;return Math.min(n,8-n)>2})
export const forecast=[2,4,6,7,6,0,6]
// Parts 0 to 6 are the discs, 7 the bell. The array has the seven discs and whether the twins have spoken yet.
// A drag stops wherever it is let go, also between two quarters. A tap goes a whole quarter, until the twins have spoken: from then on it stops halfway too.
export const week={
 // What the twins have said stays said.
 start:(was=[])=>[0,0,0,0,0,0,0,was[7]||0],
 tap(a,i,{drag=false}={}){
  if(i<7){a[i]=(a[i]+(drag||a[7]?7:6))%8;return false}
  const w=a.slice(0,7),wide=far(w);if(wide.length)return 'The ratchet between '+days[wide[0]]+' and '+days[wide[0]+1]+' holds the bell. That would be more than a quarter in one night.'
  a[7]=1;return wishes.every(f=>f(w))
 },
 steps:[0,0,0,1,1,2,4,6,7,3,7]
}

// ── The beam ───────────────────────────────────────────────────────
// Which end is out: 0 neither, 1 the blue one, 2 the yellow one. Parts: 0 the gap in the beam, 1 the blue door, 2 the yellow one.
export const both={
 start:()=>[0],
 tap(a,i){
  if(!i)return true
  if(a[0]===i){a[0]=0;return false}
  a[0]=i;return i===1?'The blue door opens by a hand. On the other side something shuts. “Now I’m in the cupboard,” says the yellow one.':'The yellow door opens by a hand. On the other side something shuts. “Thank you very much,” says the blue one.'
 },
 steps:[0]
}
