// The waiting room of Fairweather: what the two hooks on the door wait for.
// A puzzle is an object here. `start()` is what it begins with, and `tap(a,i,api)` one move on part i: true when that solves it, false when
// it does not, a text when the move has something to say for itself. `api.jar` is the weather in hand, or -1, and `api.pick` what is picked up.
// `steps` is a way to the end: a number is a tap, [jar,part] weather.
import {RAIN,SNOW,WIND,SUN} from './valley.js'

// ── Five umbrellas ─────────────────────────────────────────────────
// In the order of the ledger. The number of a colour is its place in this list.
export const umbrellas=[['blue','Wilf'],['red','Rosa'],['purple','Edda'],['green','Nils'],['yellow','Pip']]
const LEFT=0,RIGHT=1
// How they stood on the platform, from left to right: whose umbrella, and which way its handle pointed.
export const platform=[[3,RIGHT],[0,LEFT],[4,RIGHT],[1,RIGHT],[2,LEFT]]
// Through the glass one sees it from behind: the other way round, the handles as well.
export const pane=[...platform].reverse().map(([u,side])=>[u,1-side])
const like=(a,row)=>row.every(([u,side],i)=>a[i]===u&&a[i+5]===side)
// Five holes with an umbrella each, then the side each handle points to. Parts 0 to 4 are the umbrellas, 5 to 9 their handles.
export const stand={
 start:()=>[0,1,2,3,4,LEFT,LEFT,LEFT,LEFT,LEFT],
 tap(a,i,{pick}){
  if(i>4)a[i]=1-a[i]
  else if(pick()<0||pick()>4){pick(i);return false}
  else{const j=pick();pick(-1);if(i===j)return false;for(const k of [0,5])[a[i+k],a[j+k]]=[a[j+k],a[i+k]]}
  return like(a,platform)||(like(a,pane)?'The bar goes halfway and comes back. Somebody has it the wrong way round.':false)
 },
 steps:[0,3,1,3,2,4,5,7,8]
}
// How many stand where they should, for the hint of a voice that says "warmer".
export const placed=a=>platform.filter(([u,side],i)=>a[i]===u&&a[i+5]===side).length

// ── Unless it is fine ──────────────────────────────────────────────
// The room is a small machine made of air. Kettle: on the stove or beside it, and empty, water or ice. The stove is lit or not, the hatch iced,
// shut or open. Then steam in the air, water on the floor, and whether fresh air has come in since.
const ON=0,KETTLE=1,FIRE=2,HATCH=3,STEAM=4,WET=5,AIRED=6
export const airs=['WET','DAMP','CHANGE','FAIR','FINE']
export const boiling=a=>!!(a[ON]&&a[FIRE]&&a[KETTLE]===1)
// What the barometer says, 0 to 4.
export const reading=a=>Math.max(0,Math.min(4,2-2*a[STEAM]-a[WET]+a[FIRE]+a[AIRED]))
// The window shows its drawing for as long as there is steam in the room.
export const misted=a=>!!a[STEAM]
const settle=a=>{if(a[ON]&&a[FIRE]&&a[KETTLE]===2)a[KETTLE]=1;if(boiling(a)){a[STEAM]=1;a[AIRED]=0}}
const said={
 full:'It is full.',solid:'That is ice now. It does not get any fuller.',poured:'It comes out in one go, all over the floor.',dry:'It rings like a bell. It is empty.',
 lit:'It is lit already. Now it hums.',out:'Psst. The whole room goes white.',cold:'It is as cold as it was.',
 flake:'A spoonful of snow. It does not come to much.',frozen:'It is as frozen as it gets.',warm:'Lukewarm. It would take a fire.',bare:'It shines right to the bottom. There is nothing in there.',stuck:'Nothing comes out. That is ice.',
 sunny:'The two of them look up. It is not enough to go by.',
 fanned:'The flames lie down, and get up again.',ash:'A little ash gets up and lies down again.',wetter:'The ashes are wet now. Nobody minds.',
 iced:'It does not move. There is ice in the hinges.',free:'It has let go already.',more:'Ice on the ice. It holds even better.',shut:'With the hatch shut the wind goes round the room once and comes back to you.',boils:'It takes the steam along. The kettle makes more.',fresh:'It goes out by the hatch and takes the damp along.',gone:'There is nothing left in here for it to take.'
}
// Parts: 0 the kettle, 1 the stove, 2 the hatch, 3 the room itself.
export const fine={
 start:()=>[1,0,0,0,0,0,0],
 tap(a,i,{jar=-1}){
  let word=false
  if(jar<0){
   if(i===0)a[ON]=1-a[ON]
   if(i===1)word=a[FIRE]?said.lit:said.cold
   if(i===2)if(a[HATCH])a[HATCH]=3-a[HATCH];else word=said.iced
  }else if(i===0){
   if(jar===RAIN)a[KETTLE]?word=a[KETTLE]===2?said.solid:said.full:a[KETTLE]=1
   if(jar===SNOW)if(a[KETTLE]===1)a[KETTLE]=2;else word=a[KETTLE]?said.frozen:said.flake
   if(jar===SUN)if(a[KETTLE]===2)a[KETTLE]=1;else word=a[KETTLE]?said.warm:said.bare
   if(jar===WIND)if(a[KETTLE]===1){a[KETTLE]=0;a[WET]=1;word=said.poured}else word=a[KETTLE]?said.stuck:said.dry
  }else if(i===1){
   if(jar===SUN)if(a[FIRE])word=said.lit;else a[FIRE]=1
   if(jar===WIND)word=a[FIRE]?said.fanned:said.ash
   if(jar===RAIN||jar===SNOW)if(a[FIRE]){a[FIRE]=0;a[STEAM]=1;a[AIRED]=0;word=said.out}else word=said.wetter
  }else if(i===2&&jar===SUN)if(a[HATCH])word=said.free;else a[HATCH]=1
  else if(i===2&&jar===SNOW)if(a[HATCH])a[HATCH]=0;else word=said.more
  else if(jar===WIND){
   if(a[HATCH]<2)word=said.shut
   else if(boiling(a))word=said.boils
   else{word=a[STEAM]||!a[AIRED]?said.fresh:said.gone;a[STEAM]=0;a[AIRED]=1}
  }
  else if(jar===RAIN||jar===SNOW)a[WET]=1
  else if(jar===SUN){if(!a[WET])word=said.sunny;a[WET]=0}
  settle(a);return reading(a)===4||word
 },
 // From a room full of steam, the way somebody leaves it who has just seen the drawing: kettle off, fire on, hatch open, wind.
 steps:[[RAIN,0],[SUN,1],0,[SUN,2],2,[WIND,3]]
}

// The card goes into the machine, by hand or by a tap on either of them. There is nothing to work out.
export const late={start:()=>[0],tap(a){a[0]=1;return true},steps:[0]}
