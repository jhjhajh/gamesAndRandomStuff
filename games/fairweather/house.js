// The meadow, the Weather House and what is in it. This file holds the rooms, the words and how the puzzles move. The house itself stands in abode.js, the table
// in meadow.js, the hedge and the gate in gate.js. The answers live in house-rules.js.
import {abode} from './abode.js'
import {meadow} from './meadow.js'
import {mound,within,RING} from './gate.js'
import {gate,wheel,week,both} from './house-rules.js'
const {sin,PI:pi,round}=Math
const MEADOW=9,WHEEL=10,OFFICE=11,rules={gate,wheel,week,both}

export const ids=['gate','wheel','week','both']
export const after={gate:['fine'],wheel:['gate'],week:['wheel','bells','star','needle','wax'],both:['week','pumpkin','bench','bunting','van']}
export const rooms=[
 {name:'The meadow',needs:'fine',exits:[WHEEL],arrive:[
  ['The meadow','A table, laid for eleven. Nobody has sat down.<br><br>No rain has fallen on it, and no leaf. Nothing has happened here for seven years, not even dust.','Look around']
 ]},
 {name:'The wheel room',needs:'gate',exits:[MEADOW,OFFICE]},{name:'The forecast office',needs:'wheel',exits:[WHEEL]}
]
export const roads=[]
export const locations={gate:MEADOW,wheel:WHEEL,week:OFFICE,both:OFFICE}
export const quests={gate:'Open the gate',wheel:'Make the house turn',week:'Write the forecast for a week',both:'Send them both out'}
export const games={gate:['Four days','',null,null,null,''],wheel:['Four buckets','',null,null,null,''],week:['The forecast','',null,null,null,''],both:['Both','',null,null,null,'']}
export const fresh=Object.fromEntries(ids.map(id=>[id,()=>rules[id].start()]))

export function build(k){
 const {T,world,mesh,paint,fill,caption,batch}=k,[out]=k.zones,kept=new Map
 // A picture that takes the light like everything else, and a small sign of brass.
 k.lit=t=>{if(!kept.has(t))kept.set(t,new T.MeshLambertMaterial({map:t}));return kept.get(t)}
 k.plaque=(p,s,x,y,z,w,h,ink='#3a2413',bg='#e0a851')=>{const m=mesh(p,new T.PlaneGeometry(w,h),0,x,y,z);m.material=k.lit(paint(c=>{fill(c,bg);caption(c,s,ink,80)},w/h));return m}
 const home=abode(k),field=meadow(k,out),hill=mound(k,out,field)
 batch(T,[out,world.house],[])
 // Where something round is going, by the shorter way.
 const near=(to,now)=>to+2*pi*round((now-to)/2/pi)
 return {
  spots:[[hill.G,'gate',0,1.5,.4]],
  targets:{},
  machines:{gate:[hill.G,0,1.5,0,0,.05,2.9,3.72]},
  drags:{gate:{turn:i=>[hill.discs[i],0,0,0],steps:4}},
  gates:[],
  operate:(id,i,a,api)=>rules[id].tap(a,i,api),
  paint(ease,now,s){
   const {D,pieces,still}=s,at=k.pip.at,a=pieces.gate||gate.start(),t=still?0:now/1000
   hill.discs.forEach((d,i)=>{d.rotation.z=ease(d.rotation.z,near(a[i]*pi/2,d.rotation.z))})
   // It opens inwards. From the inside it was never locked.
   const wide=D.gate||within(at.x,at.z,RING-.3)&&Math.hypot(at.x+1.5,at.z+10.8)<4;hill.leaves.forEach((l,i)=>{l.rotation.y=ease(l.rotation.y,wide?i?-1.9:1.9:0)})
   hill.lift.on=!!D.gate;hill.hat.position.y=1.45+.09*sin(t*1.7)+.04*sin(t*4.1);hill.hat.rotation.y=.3*sin(t*.6);hill.hat.rotation.x=.08*sin(t*2.3)
   for(const [n,g] of Object.entries(field.stage))g.visible=!!D[n]
   field.down.visible=!D.bench;field.up.visible=!!D.bench
   home.cock.rotation.y||=0
  }
 }
}
