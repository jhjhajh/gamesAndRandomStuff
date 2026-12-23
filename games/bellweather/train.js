// The evening local. It is a row of cars that follow the rails wherever those lead.
const {atan2,asin,hypot,floor,PI:pi}=Math
const GAP=4.15   // from the middle of one car to the next
// Where it waits: a point on the line, which car stands there, and the side its door is on.
const berths={start:[-30,27,1,-1],barn:[-3.6,-24,1,-1],bridge:[17.9,-24,0,1],home:[12,27,1,1]}

// One car, lit from inside. The first of a train has a lamp in front.
export const carriage=({group,box,disk,ball,c:C})=>(p,x,j)=>{
 const car=group(p,x,0,0)
 box(car,C.navy,0,.42,0,4,.24,1.54)
 box(car,j===0?C.teal:0xa64034,0,1.25,0,3.86,1.55,1.45)
 for(const s of [-1,1]){
  for(const k of [-1.36,-.46,.46,1.36]){
   box(car,C.wood,k,1.45,s*.74,.8,.85,.05)
   box(car,C.light,k,1.45,s*.78,.68,.73,.045)
   box(car,C.oak,k,1.56,s*.81,.7,.04,.03)
  }
  box(car,C.gold,0,.83,s*.74,3.89,.07,.07)
  for(const k of [-1.3,1.3]){disk(car,C.navy,k,.21,s*.62,.38,.2);disk(car,C.gold,k,.21,s*.74,.17,.06)}
 }
 box(car,C.navy,0,2.1,0,4.09,.21,1.76)
 box(car,C.blue,0,2.24,0,3.94,.16,1.45)
 if(!j){box(car,C.gold,1.96,1.25,0,.09,1.36,1.3);ball(car,C.cream,2.1,1.39,0,.22)}
 return car
}

export function train(k,{rails,track}){
 const {group,box,ball,batch,T,c:C}=k,n=rails.length,long=track.getLength(),root=group(),car=carriage(k)
 root.name='train';root.visible=false
 const cars=[0,1,2].map(j=>{const g=group(root);car(g,0,j);if(j)g.name='to10';return g});batch(T,cars,[])
 // The way in, on whichever side the platform is.
 const hatch=group(cars[1]);box(hatch,C.navy,.46,1.3,.77,1.04,1.64,.1);box(hatch,C.gold,.46,2.14,.82,1.1,.07,.14);box(hatch,C.navy,.46,.4,.96,1.1,.1,.4)
 const leaf=group(hatch,.02,.52,.86);box(leaf,C.teal,.44,.76,0,.88,1.5,.05);box(leaf,C.light,.44,1.08,.03,.56,.6,.02);box(leaf,C.gold,.44,.76,.03,.6,.04,.03);ball(leaf,C.gold,.76,.62,.06,.045);leaf.userData.own=true
 // Where the line is, so many metres on from the station.
 const at=s=>{const u=((s/long*n)%n+n)%n,i=floor(u),t=u-i,a=rails[i],b=rails[(i+1)%n];return [a.p.x+(b.p.x-a.p.x)*t,a.y+(b.y-a.y)*t,a.p.z+(b.p.z-a.p.z)*t]}
 // The place on the line that is closest to a point.
 const near=(x,z)=>{let best=0,least=1e9;for(let s=0;s<long;s+=.05){const [a,,b]=at(s),d=hypot(a-x,b-z);if(d<least){least=d;best=s}}return best}
 const stops=Object.fromEntries(Object.entries(berths).map(([name,[x,z,j]])=>[name,near(x,z)+j*GAP]))
 const set=(g,s,half,up)=>{const [a,b,c]=at(s+half),[d,e,f]=at(s-half);g.position.set((a+d)/2,(b+e)/2+up,(c+f)/2);g.rotation.set(0,atan2(f-c,a-d),asin((b-e)/(2*half)))}
 const me={
  root,cars,leaf,long,stops,at,s:0,berth:null,lead:null,
  // The front car goes to a place on the line, and the others follow.
  put(s){
   me.s=s;root.visible=true;cars.forEach((g,j)=>set(g,s-j*GAP,1.3,.02))
   if(me.lead)set(me.lead,s+4.55,1,.1)
  },
  // Stand where the timetable says, with the door on the side of the platform. `null` is away.
  park(name){
   me.berth=name;root.visible=!!name;if(!name)return
   const side=berths[name][3];hatch.rotation.y=side>0?0:pi;me.put(stops[name])
  },
  // Everybody keeps clear of it while it stands somewhere.
  block(floor){
   for(const name in berths){const s=stops[name],[x0,y,z]=at(s+2.2),[x1]=at(s-2*GAP-2.1);floor.solid([[x0,z-.95],[x1,z-.95],[x1,z+.95],[x0,z+.95]],y-.3,y+2.4,()=>root.visible&&me.berth===name)}
  }
 }
 return me
}
