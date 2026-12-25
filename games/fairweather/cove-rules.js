// The sunny cove. How a puzzle is written down stands in station-rules.js.
import {RAIN,SNOW,WIND,SUN} from './valley.js'

// ── Eleven towels ──────────────────────────────────────────────────
export const beach=['...T...','T..T.T.','......T','T......','......T','T....T.','..TT...'].join('')
const N=7,FREE=0,PARASOL=1,SHELL=2,xy=p=>[p%N,p/N|0]
export const towels=[...beach].flatMap((c,i)=>c==='T'?[i]:[])
export const near=(p,q)=>{const [a,b]=xy(p),[c,d]=xy(q);return p!==q&&Math.abs(a-c)<2&&Math.abs(b-d)<2}
export const beside=p=>{const [x,y]=xy(p);return [[x+1,y],[x-1,y],[x,y+1],[x,y-1]].filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N).map(([a,b])=>b*N+a)}
// Parasols that touch another one. They tangle and shake.
export const tangled=a=>[...a.keys()].filter(p=>a[p]===PARASOL&&[...a.keys()].some(q=>a[q]===PARASOL&&near(p,q)))
// Which towel each parasol gives its shade to, as far as that goes. It can only serve one of those beside it.
export function pairs(a){
 const of=new Map,give=(t,seen)=>beside(t).some(p=>a[p]===PARASOL&&!seen.has(p)&&(seen.add(p),!of.has(p)||give(of.get(p),seen))&&(of.set(p,t),true))
 for(const t of towels)give(t,new Set)
 return of
}
// Does every towel have a parasol of its own?
export const shaded=a=>pairs(a).size===towels.length
// A tap on free sand: a parasol, then a shell for "nothing here", then free again. A finger that is drawn over the sand lays shells.
export const shade={
 start:()=>Array(49).fill(FREE),
 tap(a,i,{drag}={}){
  if(beach[i]==='T')return 'The crab lifts one claw a little. It has booked.'
  if(drag&&a[i]===FREE){a[i]=SHELL;return false}
  if(a[i]===FREE&&a.filter(v=>v===PARASOL).length===towels.length){a[i]=SHELL;return 'The barrel is empty. A shell, then.'}
  a[i]=(a[i]+1)%3;return a.filter(v=>v===PARASOL).length===towels.length&&!tangled(a).length&&shaded(a)
 },
  steps:[]
}
// The way a person reasons it out: a square goes when a parasol there would leave some other towel without any place. Returns the places in the order they become sure.
export function think(){
 const can=towels.map(t=>beside(t).filter(p=>beach[p]!=='T')),sure=[],cuts=[]
 for(let more=true;more;){more=false
  for(let i=0;i<can.length;i++)for(const p of can[i])if(can.some((c,j)=>j!==i&&!c.some(q=>q!==p&&!near(p,q)))){can[i]=can[i].filter(q=>q!==p);cuts.push(p);more=true}
  can.forEach((c,i)=>{if(c.length===1&&!sure.includes(c[0]))sure.push(c[0])})}
 return {done:can.every(c=>c.length===1),sure,cuts}
}
shade.steps=think().sure.slice().sort((a,b)=>a-b)

// ── Closing time ───────────────────────────────────────────────────
// Poles: x, z, height. A shadow is `long` times as long as its pole, for a sun on the highest, the middle and the lowest hook.
export const poles=[[0,0,2.4],[2.2,-1,1.2],[-2,-1.4,1.8],[-1.6,1.8,.9],[1.8,2,1.5]],long=[.7,1.25,2]
export const shells=[[4.8,0],[4.6,-1],[1.6,-1.4],[.2,1.8],[4.8,2]]
// Sixteen places on the rail, 0 in the north, 4 in the east, 8 in the south, 12 in the west. Shadows fall the other way.
const PLACE=0,HOOK=1,LIT=2
export const tips=([place,hook])=>poles.map(([x,z,h])=>[x-Math.sin(place*Math.PI/8)*h*long[hook],z+Math.cos(place*Math.PI/8)*h*long[hook]])
export const reached=a=>a[LIT]?shells.filter(([x,z])=>tips(a).some(([u,v])=>Math.hypot(u-x,v-z)<.35)).length:0
// Parts 0 to 15 are the places the stand can be pushed to, 16 to 18 its hooks for the jar, from the top.
export const evening={
 start:()=>[2,0,0],
 tap(a,i,{jar=-1}){
  if(i<16){if(jar<0)a[PLACE]=i;else if(jar===SUN)a[LIT]=1}
  else if(jar===SUN||jar<0&&a[LIT]){a[HOOK]=i-16;a[LIT]=1}
  else return jar<0?'A hook, about the size of a jar.':false
  return reached(a)===shells.length
 },
 steps:[[SUN,18],12]
}

// ── What the bees wrote ────────────────────────────────────────────
// Fields with six sides, a corner at the top, up to three steps from the hive: [q, r], where q goes east and r to the south-east.
const way={30:[1,-1],90:[1,0],150:[0,1],210:[-1,1],270:[-1,0],330:[0,-1]}
export const fields=[];for(let r=-3;r<4;r++)for(let q=-3;q<4;q++)if(Math.abs(q+r)<4)fields.push([q,r])
export const field=([q,r])=>fields.findIndex(f=>f[0]===q&&f[1]===r)
// Where a field lies on the map, in steps: x to the east, z to the south.
export const spot=([q,r])=>[q+r/2,r*Math.sqrt(3)/2]
// Hour, dance against straight up (left is less), shakes.
export const plates=[[6,-60,3],[10,180,2],[14,-60,3],[18,-60,3]]
// Where the sun stands, in degrees from north: due south at noon, fifteen on for each hour.
export const sun=hour=>(hour-12)*15+180
export const flight=([hour,dance,shakes],now=hour)=>way[(sun(now)+dance+360)%360].map(v=>v*shakes)
export const flowers=plates.map(p=>field(flight(p)))
const come=['Nobody comes','One of them comes','Two of them come','Three of them come']
// Parts 0 to 36 are the fields, 37 to 40 the pins. Take a pin, then a field. A tap on a field takes the next free pin.
export const wax={
 start:()=>[-1,-1,-1,-1],
 tap(a,i,{pick}){
  if(i>36){pick(pick()===i?-1:i);return false}
  let pin=pick()-37;pick(-1)
  if(pin<0||pin>3){pin=a.indexOf(-1);const here=a.lastIndexOf(i);if(here>=0){a[here]=-1;return false}if(pin<0)return false}
  a[pin]=i;if(a.includes(-1))return false
  const n=flowers.filter((f,k)=>a[k]===f).length;return n===4||'A bee goes out to every pin. '+come[n]+' back with something.'
 },
 steps:flowers.flatMap((f,k)=>[37+k,f])
}

// ── It was going to be free ────────────────────────────────────────
// Whether the sand is firm, whether the awning is up, and whether the van stands at the table.
const FIRM=0,AWNING=1,THERE=2
// Parts: 0 the sand, 1 the awning, 2 the van, 3 the tubs.
export const van={
 start:()=>[0,0,0],
 tap(a,i,{jar=-1}){
  if(i===3&&jar===SNOW)return !!a[THERE]||'It sets, and for a moment there are three sorts of ice cream. Then it is warm again.'
  if(a[THERE])return jar<0?i===3?'Soup. It has travelled well.':'It stands where it should. Only the soup does not know yet.':jar===SUN&&i===3?'It gets a bit more like soup.':false
  if(jar<0){
   if(i===1)a[AWNING]=1-a[AWNING]
   return i===2?a[FIRM]?a[AWNING]?'You push. It rocks. It would go, if something stronger than you pushed.':'You push. It rolls a hand’s breadth, and rolls back again.':'You push. The sand pushes back.':i?false:a[FIRM]?'Firm. It keeps the shape of your hand.':'Dry. It runs out of your hand again.'
  }
  if(i===0){if(jar===RAIN)a[FIRM]=1;if(jar===SUN)a[FIRM]=0;return false}
  if(jar===WIND&&(i===1||i===2)){
   if(!a[FIRM])return 'It digs itself in a bit further. It has had practice.'
   if(!a[AWNING])return 'The menu turns over.'
   a[THERE]=1
  }
  return false
 },
 steps:[[RAIN,0],1,[WIND,2],[SNOW,3]]
}
