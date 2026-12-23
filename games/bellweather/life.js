// What goes on in the town when nobody is solving anything: smoke over the roofs, gulls over the bay, sheep, a swing.
// Smoke and gulls are moved by the graphics card, so there can be many of them for the price of one drawing.
import {can} from './rooms.js'
import {tints as C} from './kit.js'
const {sin,cos,abs,hypot,atan2,PI:pi}=Math

export function life(k,land,{form,strew,open,trunks,taken,decks,plots,flues,built,shapes}){
 const {T,scene,group,box,cyl,ball,rod}=k,{ground,rails,lanes}=land,pets=[]

 // ── Where a lane meets the line ──
 // Boards between the rails and beside them, as wide as the lane.
 for(const {w,p} of lanes)for(let i=1;i<p.length;i++){
  const a=p[i-1],b=p[i]
  for(let j=0;j<rails.length;j++){
   const c=rails[j].p,d=rails[(j+1)%rails.length].p;if(hypot(a.x-c.x,a.z-c.z)>1.6)continue
   const ux=b.x-a.x,uz=b.z-a.z,vx=d.x-c.x,vz=d.z-c.z,cross=ux*vz-uz*vx,s=((c.x-a.x)*vz-(c.z-a.z)*vx)/cross,t=((c.x-a.x)*uz-(c.z-a.z)*ux)/cross
   if(!(s>=0&&s<1&&t>=0&&t<1))continue
   const slant=abs(cross)/hypot(ux,uz)/hypot(vx,vz),long=w/slant+.5,y=rails[j].y+.02,turn=atan2(vx,vz),g=group(scene,a.x+ux*s,y,a.z+uz*s,turn);built.push(g)
   for(const [at,wide] of [[-.85,.42],[-.29,.25],[0,.25],[.29,.25],[.85,.42]])box(g,[0x7a4a35,0x8a553c,0x6f4231][Math.round(at*9+30)%3],at,0,0,wide,.1,long)
   decks.push([[[-1.08,-1],[1.08,-1],[1.08,1],[-1.08,1]].map(([m,n])=>[g.position.x+m*cos(turn)+n*long/2*sin(turn),g.position.z-m*sin(turn)+n*long/2*cos(turn)]),y+.05])
  }
 }

 // ── Smoke ──
 // A puff swells as it climbs and is gone before it gets anywhere.
 const smoke=new T.MeshLambertMaterial({vertexColors:true});smoke.look={name:'smoke',lib:'uniform vec3 cloudInk;uniform float stars;',
  bend:'{float t=fract(time*.05+spot.w*.159155);at=spot.xyz+(at-spot.xyz)*(.45+1.7*t)*smoothstep(0.,.08,t)*(1.-smoothstep(.6,1.,t))*(1.-stars)+vec3(t*t*2.4+.2*sin(t*7.+spot.w),t*3.2,t*t);}',
  skin:'base.rgb=mix(base.rgb*.75,cloudInk,.6);'}
 const puffs=flues.flatMap(({x,y,z},i)=>Array.from({length:9},(_,j)=>[x,y,z,(j/9+i*.37+.04*sin(j*4+i))*2*pi,.27+.07*sin(i*3+j*5)]))
 const fumes=strew(form(g=>{const m=k.mesh(g,new T.SphereGeometry(1,7,5),0xffffff,0,0,0);m.scale.y=.86}),puffs,{cell:400,cast:false,look:smoke,reach:5})
 // Nobody lights a fire in an empty house. `lit` says who has one going.
 let fires='';const smokes=lit=>{
  const on=flues.map((_,i)=>lit(i)),now=on.map(Number).join('');if(now===fires)return;fires=now
  for(const {geometry:{attributes:{spot,grow}}} of fumes){for(let n=0;n<spot.count;n++){const i=flues.findIndex(v=>hypot(v.x-spot.array[n*4],v.z-spot.array[n*4+2])<.1),size=on[i]?.27+.05*sin(n*2.4+i):0;for(const j of [0,1,2])grow.array[n*4+j]=size}grow.version++}
 }

 // ── Gulls ──
 // Each flies a ring of its own: how wide, how fast, how big a bird. It beats its wings for a while and then lets itself be carried.
 const feather=new T.MeshLambertMaterial({vertexColors:true});feather.look={name:'gull',
  bend:'{float w=spot.w,a=time*grow.y+w,f=abs(position.x);vec3 q=position*grow.w,o=vec3(cos(a),0.,sin(a));q.y+=f*(.12+.6*sin(time*7.+w*9.)*smoothstep(-.2,.5,sin(time*.45+w*5.)));at=spot.xyz+o*(grow.x+q.x)+vec3(-o.z,0.,o.x)*q.z+vec3(0.,q.y+q.x*.4+sin(time*.3+w*4.)*.8,0.);}'}
 const gull=form(g=>{
  ball(g,0xfbf8f0,0,0,0,.12,.1,.3);ball(g,0xfbf8f0,0,.06,.28,.09);cyl(g,C.gold,0,.05,.4,0,.13,.035,4).rotation.x=pi/2;box(g,0xe8e8e4,0,.01,-.33,.16,.02,.2)
  for(const s of [-1,1]){box(g,0xe4e9ec,s*.36,.04,.02,.56,.025,.22);box(g,0xcfd8de,s*.74,.04,-.02,.28,.022,.17);box(g,0x39424c,s*.93,.04,-.04,.14,.02,.12)}
 })
 strew(gull,[[24,8.5,-40,0,8],[26,11,-44,2.1,12],[18,7.4,-37,4,6.5],[31,12.5,-41,1.2,15],[22,9.6,-50,5.2,10],[-41,8.4,42,.6,9],[-44,10.5,40,3.4,13],[-54,8.6,-12,2.7,9],[4,15,-62,4.6,18]].map(([x,y,z,a,r])=>[x,y,z,a,r,3.3/r,1.25]),{cell:400,cast:false,look:feather,reach:20})

 // ── Sheep ──
 // They graze, and look up when somebody comes close.
 const wool=new T.MeshLambertMaterial({vertexColors:true});wool.look={name:'sheep',lib:'uniform vec4 feet;',
  bend:'{float u=smoothstep(.44,.6,position.z),down=smoothstep(2.6,4.6,distance(feet.xy,model[3].xz))*smoothstep(-.75,-.45,sin(time*.23+model[3].z*3.));at+=mat3(model)*vec3(0.,-.4+.05*sin(time*2.4+model[3].x*5.),.12)*u*down;}'}
 const sheep=form(g=>{
  for(const [x,y,z,r] of [[0,.62,0,.38],[.13,.7,-.24,.31],[-.13,.7,-.22,.31],[.12,.7,.2,.3],[-.12,.71,.22,.3],[0,.82,0,.3],[0,.72,-.4,.22]])k.mesh(g,new T.SphereGeometry(r,7,5),0xf1e9d8,x,y,z)
  for(const a of [-1,1])for(const b of [-1,1])cyl(g,0x3a3438,a*.17,.2,b*.24,.05,.42,.045,6)
  const head=group(g,0,.88,.62);k.mesh(head,new T.SphereGeometry(.17,7,5),0x3a3438,0,0,0).scale.set(.85,.9,1.25);k.mesh(head,new T.SphereGeometry(.14,6,4),0xf1e9d8,0,.14,-.06)
  for(const s of [-1,1]){box(head,0x3a3438,s*.2,.03,-.05,.16,.05,.08).rotation.z=s*-.4;ball(head,0xffffff,s*.1,.05,.13,.035);ball(head,0x14181c,s*.105,.05,.155,.02)}
 })
 const places=[
  [-31,-5.4,'It has eaten the same patch of grass every Thursday for seven years. It has no complaints.','Friday’s grass. It is taking its time.'],
  [-27.4,-7.8,'It looks at you the way it looked at you yesterday.','It looks at you as if you were new here.'],
  [-34.2,-3.2,'Edda counts them every evening. She has never got past four.'],[-24.6,-4.4,'This is number five.'],
  [33.6,20.4,'It has seen the train go by every evening. It never saw one come back.','Two trains today. It has stopped chewing to think about it.'],[36.4,18,'It has found the best view in town and is facing the other way.'],
  [-21,-60,'The highest sheep in Bellweather. It does not make a fuss about it.'],[-24.6,-57.6,'It would like to know where the path goes. It is standing on it.']
 ]
 const herd=[],clear=(x,z)=>{for(let r=0;r<7;r+=.6)for(let a=0;a<6.2;a+=.8){const X=x+r*cos(a),Z=z+r*sin(a);if(open(X,Z,1))return [X,Z]}}
 places.forEach(([x,z,before,after],i)=>{
  const at=clear(x,z);if(!at)return
  const g=can(group(scene,at[0],ground(...at),at[1],i*2.3+.6),'baa',.05,after?D=>D.name?after:before:before),m=new T.Mesh(sheep,wool);m.castShadow=true;g.add(m);g.scale.setScalar(.92+.13*sin(i*2.1))
  g.userData.poke.name='Sheep';trunks.push([...at,.5]);taken.push([...at,1.2]);pets.push(g);herd[i]=g
 })

 // ── Rosa's oak ──
 let swing
 {
  const [x,z]=clear(-18.6,-45.6)||[-18.6,-45.6],y=ground(x,z)-.1,turn=2.4,bark=new T.MeshLambertMaterial({vertexColors:true}),root=group(scene,x,y,z,turn),tree=new T.Mesh(shapes.oak,bark)
  tree.scale.set(1.9,1.8,1.9);tree.castShadow=true;tree.raycast=()=>{};root.add(tree);built.push(group(root));const limb=built.at(-1)
  rod(limb,C.wood,[0,2.7,0],[0,3.35,2.5],.13);rod(limb,C.wood,[0,3.3,2.3],[0,3.5,3],.09)
  swing=can(group(root,0,3.28,2.15),'wood',.5,D=>D.ropes?'Otto says it goes higher than the dome. Rosa says it does not.':'Rosa’s swing. She is usually right about how high it goes.');
  // It goes on for as long as Pip sits on it.
  Object.assign(swing.userData.poke,{name:'Swing',slow:20,close:1.6,sit:()=>{const p=swing.localToWorld(new T.Vector3(0,-2.485,0));return [p.x,p.y,p.z,turn+pi/2,-swing.rotation.z]}})
  for(const s of [-.3,.3])rod(swing,C.cream,[0,.05,s],[0,-2.5,s],.022);box(swing,C.oak,0,-2.52,0,.34,.07,.86)
  trunks.push([x,z,.55]);taken.push([x,z,3]);pets.push(swing)
 }
 // ── Benches ──
 // Each stands where there is something to look at.
 const benches=[]
 {
  const seat=form(g=>{for(let i=0;i<3;i++){box(g,C.oak,0,.44,i*.17-.17,1.7,.06,.14);box(g,C.oak,0,.66+i*.17,-.3,1.7,.13,.05)}for(const s of [-1,1]){box(g,C.navy,s*.72,.21,0,.08,.42,.5);box(g,C.navy,s*.72,.74,-.27,.06,.62,.05)}}),oiled=new T.MeshLambertMaterial({vertexColors:true})
  for(const [x,z,turn,...words] of [
   [51.6,28,-pi/2-.3,'All of Bellweather. It fits in one look.'],
   [-15.4,37.2,.15,'There is nothing out there but sea. It does it very well.','There is nothing out there but sea. The boat came from there.'],
   [-14.5,-65.4,.3,'Edda sits here when it is cloudy.']
  ]){
   const y=ground(x,z)-.03,g=can(group(scene,x,y,z,turn),'wood',.004,D=>D.ropes&&words[1]||words[0]),m=new T.Mesh(seat,oiled);m.castShadow=true;g.add(m)
   Object.assign(g.userData.poke,{name:'Bench',close:1.6,sit:()=>[x-.36*cos(turn),y+.47,z+.36*sin(turn),turn,-.06,.8]});plots.push([x,z,.9,.34,turn,false,.9]);taken.push([x,z,1.3]);pets.push(g);benches.push(g)
  }
 }
 return {pets,herd,wool,swing,benches,smokes}
}
