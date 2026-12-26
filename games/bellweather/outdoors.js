// The open air: the town all in one piece, what stops Pip's feet out there, and the weather.
// The rooms without a roof stand in it. Rooms with a roof are built somewhere else and entered through a door.
import {land,X0,Z0,SIZE,DECK} from './land.js'
import {town} from './town.js'
import {Floor} from '../common/walk.js'
const {sin,cos,abs,max,hypot,floor,exp,PI:pi}=Math
// Where each of them stands: x, height, z, and how far it reaches to every side.
export const places={
 0:[-28,1.325,8,6.4],    // the garden
 9:[-30,1.22,30,6.4],    // the station
 12:[24,2.76,-21.9,6.4], // the bridge
 14:[-27,2.98,-32,6.4],  // the mill
 15:[22,.15,-48,10.5],   // the harbour
 18:[0,1.7,2,9]          // the square
}
export const wild=i=>i in places
// Where Pip stands on coming to one of them from far away, which way Pip looks, and about how high that is.
const stops={
 0:[-28.4,12.4,pi,1.6],
 9:[-26.6,33.6,-2.5,1.4],
 12:[21.6,-19.4,2.4,2.9],
 14:[-27,-26.4,pi,3],
 15:[24.9,-51.3,-1,1.3],
 18:[1.2,9.4,pi,1.7]
}
// What is seen from far away and has a name: the room it stands for, its middle, from how low to how high it goes, and how wide it is.
const sights=[
 [0,-28.5,6,1,8.5,3.2],[9,-30,30,1,5,4.6],[11,-3,-29.2,1,7,2.7],[12,24,-22,-1,6.5,5],[13,24,2.6,1,7.5,3.6],
 [14,-28.7,-34,3,13,3.4],[15,22.5,-50,-.6,5.5,6.5],[16,-10,-70,10,19,4],[18,-2,-4,1.5,18,2.6]
]
// Nothing grows, and no sky light falls, where these stand: x, z, width, depth, how dark.
const covered=[
 [-28.5,6.3,5.4,4.6,.95],[-28.5,10,1.7,3.6,.4],                                // the house and its path
 [-30,30.5,8.2,5,.7],                                                          // the platform
 [-28.75,-33.95,3.6,3.2,.95],[-25.8,-33.75,3.4,3.2,.95],[-29,-31.2,2.2,2.6,.95],[-27,-30.2,9,4.8,.33], // the mill and its yard
 [22,-51.8,8.5,2.3,.8],[15.9,-51.3,3.9,5.1,.6],                                // the quay and the slipway
 [0,-4.5,12.2,3,.95],[-6.2,2,3,9.8,.95],[6.2,-1.75,3,2.3,.95],[6.2,4,3,5.6,.95] // the houses round the square
]
// The buildings that belong to one of the places above, as the town lists its own: middle, half width, half depth, turn, whether it is round, height.
// Each of them hides what is behind it, and steps aside when the camera backs into it. Two with the same name go together.
const buildings=[
 [-28.5,6.34,2.42,1.94,0,false,6,'home'],
 [-25.8,-33.75,2,2,0,true,6.4,'mill'],[-28.75,-33.95,1.85,1.15,0,false,4.4,'mill'],
 [0,-4.48,5.96,1.35,0,false,4.9,'north'],[-1.96,-4.03,1.82,1.4,0,false,9.4,'north'], // the houses round the square, and the tower
 [-6.18,2.035,1.35,4.835,0,false,4.9],[6.18,-1.75,1.35,1.05,0,false,4.9],[6.18,3.925,1.35,2.775,0,false,4.9]
]
// What stands close to one of them goes when it goes: the trees, which also step aside by themselves, and the yard of the mill. The chimney there only goes by itself.
// One can see and tap past all of these.
const company=[[-24.88,5.52,1.25,1.25,0,true,4.2,'home'],[-31.29,9,1.25,1.25,0,true,4.2,'home'],[-23.66,-35.2,.95,.95,0,true,3.6,'mill'],[-27.15,-31.6,3.35,1.3,0,false,1.6,'mill'],[-30.3,-32.42,.28,.28,0,false,4.8]]
const NOWHERE=-99

// ── Weather ────────────────────────────────────────────────────────
// The sun: where it stands, its colour and strength. Then the light from above and below, the sky overhead and at
// the edge, the haze, the sea, the clouds, how many lamps are lit and how many stars are out, and how much of the sky is `over`cast.
const moods={
 '':{way:[-.55,.72,.42],sun:[0xffedc8,2.9],air:[0xdfeeff,0xb9b48a,1.7],sky:[0x4b9fe0,0xd8ecf2,0xfff1c9],haze:[0xcfe6ee,.0075],sea:[0x1a6f95,0x54c4bd],cloud:0xffffff,lamps:0,stars:0},
 dusk:{way:[-.74,.34,.42],sun:[0xffb274,2.5],air:[0xa9b2de,0xa88374,1.35],sky:[0x46568c,0xeab98f,0xffc78f],haze:[0xcfa694,.0095],sea:[0x274f78,0x5f93a0],cloud:0xf3bda2,lamps:.9,stars:.2},
 storm:{way:[.3,.8,.35],sun:[0xc0cbde,1.05],air:[0x9fadc8,0x707884,1.85],sky:[0x2c3950,0x77849a,0x9fb0c8],haze:[0x74819a,.017],sea:[0x1f4258,0x4d7785],cloud:0x5b677c,lamps:.8,stars:0,over:1.1},
 morning:{way:[.66,.5,.4],sun:[0xffe2ae,2.8],air:[0xd7ecff,0xc7b98e,1.65],sky:[0x68b2e4,0xfbeccd,0xfff0c4],haze:[0xf1e6d0,.0085],sea:[0x247d9c,0x6accc0],cloud:0xfff6e8,lamps:.12,stars:0},
 low:{way:[-.5,.6,.55],sun:[0xfff0d2,2.3],air:[0xd3e2e6,0xb7ae90,1.85],sky:[0x8db2c0,0xe6dcc3,0xfff4d6],haze:[0xd6dcd2,.0125],sea:[0x3f7f90,0x86c0b4],cloud:0xf2efe4,lamps:0,stars:0},
 evening:{way:[-.8,.26,.4],sun:[0xff9d68,1.7],air:[0x8790cc,0x806878,1.25],sky:[0x2a3868,0xbf8f86,0xffb080],haze:[0x94788a,.0105],sea:[0x203c66,0x56809a],cloud:0xa98795,lamps:1,stars:.55},
 spare:{way:[-.35,.8,.45],sun:[0xfff6e8,2.3],air:[0xf0ecf4,0xd0c6b6,1.95],sky:[0xcbc6dc,0xf6ead6,0xffffff],haze:[0xf0e9e2,.013],sea:[0x8fa7b8,0xc3d5d3],cloud:0xffffff,lamps:.3,stars:0},
 night:{way:[.42,.72,.45],sun:[0xa9bcff,.8],air:[0x6474b4,0x474a60,.95],sky:[0x131d3a,0x55557a,0x8fa3da],haze:[0x3a4568,.0095],sea:[0x12264a,0x35597e],cloud:0x59628a,lamps:1,stars:1}
}

export function outdoors(k){
 const {T,scene,renderer,group,hemi,sun}=k,wilds=group(scene),kit={...k,scene:wilds}
 const l=land({...kit,paved:[[-7,-4,-2,-6,7,-4,8,4,8,9,2,11,-7,9.4],[-29.5,8,-27.5,8,-27.5,12,-29.5,12],[-27.6,8.9,-25.9,8.9,-25.9,2.9,-29.3,2.9,-29.3,2,-25,2,-25,9.7,-27.6,9.7]]}),{ground,common,tone}=l
 for(const c of covered)l.shade(...c)
 // The station and the bridge bring their own piece of the line.
 const t=town({...kit,gap:p=>abs(p.z-27)<.7&&abs(p.x+30)<4.3||abs(p.z+24)<.7&&p.x>19.8&&p.x<28.2},l);l.seal()

 // ── Rain ──
 // It falls for as long as the storm hangs over the bridge.
 const wet=new T.MeshLambertMaterial({vertexColors:true});wet.look={name:'rain',firm:true,bend:'at.y+=mod(spot.y-time*13.,12.)-spot.y;at.x+=at.y*.13;',skin:'thin(smoothstep(.4,2.4,length(near))*.7);'}
 const rain=t.strew(t.form(g=>k.mesh(g,new T.ConeGeometry(.012,.7,3),0xd4e2f4,0,0,0)),Array.from({length:2600},()=>[7+34*l.rnd(),12*l.rnd(),-39+34*l.rnd()]),{cell:400,cast:false,look:wet,reach:12})

 // ── What one can walk on ──
 const cell=.25,n=SIZE/cell,known=new Int8Array(n*n);let tide=0
 const base=(x,z)=>{
  const i=floor((x-X0)/cell),j=floor((z-Z0)/cell);if(i<20||j<20||i>=n-20||j>=n-20)return NOWHERE
  if(!known[j*n+i]){const X=X0+(i+.5)*cell,Z=Z0+(j+.5)*cell;known[j*n+i]=ground(X,Z)<tide-.2||hypot(ground(X+.3,Z)-ground(X-.3,Z),ground(X,Z+.3)-ground(X,Z-.3))>.62?2:1}
  return known[j*n+i]>1?NOWHERE:ground(x,z)
 }
 // Nobody walks where a signboard or a bough hangs right in front of the eyes.
 const feet=new Floor({x:X0,z:Z0,w:SIZE,d:SIZE,cell,base,head:1.62})
 const turned=(x,z,w,d,a)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+u*w*cos(a)+v*d*sin(a),z-u*w*sin(a)+v*d*cos(a)]),ring=(x,z,r)=>Array.from({length:8},(_,i)=>[x+r*sin(i*pi/4),z+r*cos(i*pi/4)])
 // From where to where a line runs inside a house. It is measured along the walls, and it can also come in or go out through the roof.
 const through=([x,z,w,d,a,round,high],from,way,far)=>{
  const c=cos(a),s=sin(a),u=from.x-x,v=from.z-z;let lo=0,hi=far
  for(const [o,k,a,b] of [[u*c-v*s,way.x*c-way.z*s,.1-w,w-.1],[u*s+v*c,way.x*s+way.z*c,.1-(round?w:d),(round?w:d)-.1],[from.y,way.y,-99,ground(x,z)+high]]){
   if(abs(k)<1e-6){if(o<a||o>b)hi=-1;continue}
   const i=(a-o)/k,j=(b-o)/k;lo=max(lo,Math.min(i,j));hi=Math.min(hi,max(i,j))
  }
  return [lo,hi]
 }
 for(const [x,z,w,d,a,round] of t.plots)feet.solid(round?ring(x,z,w):turned(x,z,w,d,a),NOWHERE,ground(x,z)+(max(w,d)<1.3?1.4:6))
 t.plots.push(...buildings)
 for(const [x,z,r] of t.trunks){const y=ground(x,z);feet.solid(ring(x,z,r),y-1,y+2.6,undefined,true)}
 for(const [a,b,y] of t.walls)feet.solid([a,b],y-.6,y+.9,undefined,true)
 for(const [shape,y] of t.decks)feet.solid(shape,y-.4,y,undefined,true)

 // ── The weather, and how it changes ──
 const list=m=>[...m.way,...tone(m.sun[0]),m.sun[1],...tone(m.air[0]),...tone(m.air[1]),m.air[2],...m.sky.flatMap(tone),...tone(m.haze[0]),m.haze[1],...m.sea.flatMap(tone),...tone(m.cloud),m.lamps,m.stars,m.over??.4]
 const indoors={way:sun.way.clone(),sun:[sun.color.getHex(),sun.intensity],air:[hemi.color.getHex(),hemi.groundColor.getHex(),hemi.intensity]}
 let have=null,want=list(moods['']),name='',since=0,seen=null,haze=0
 function set(v){
  let i=0;const next=n=>v.slice(i,i+=n),ink=(c,[r,g,b])=>c.setRGB(r,g,b)
  sun.way.set(...next(3)).normalize();ink(sun.color,next(3));[sun.intensity]=next(1);ink(hemi.color,next(3));ink(hemi.groundColor,next(3));[hemi.intensity]=next(1)
  common.skyTop=next(3);common.skyLow=next(3);common.sunDisc=next(3);common.mist=next(4);common.deep=next(3);common.shallow=next(3);common.cloudInk=next(3);common.lights=next(1);common.stars=next(1);common.cloudy=next(1);haze=common.mist[3]
 }
 // The lamps along the lanes. Only the nearest few give light.
 const bulbs=Array.from({length:6},()=>{const p=new T.PointLight(0xffc06a,0,9);wilds.add(p);return p});let lit=null
 const near=new T.Vector3

 const me={
  floor:feet,land:l,town:t,wilds,ground,stops,DECK,common,
  // Which of the open-air rooms this is, if any. The one Pip is in already reaches a little further, so nobody flickers between two.
  room(x,z,now){for(const i of [now,...Object.keys(places)])if(i in places){const [a,,b,r]=places[i],s=r+(i===now?1:0);if(abs(x-a)<s&&abs(z-b)<s)return +i}},
  // Where a line of sight meets the ground.
  spot(from,way,far=90){
   const p=from.clone();for(let i=.5;i<far;i+=.45){p.copy(from).addScaledVector(way,i);if(p.y<ground(p.x,p.z)){for(let s=.22;s>.01;s/=2)p.addScaledVector(way,p.y<ground(p.x,p.z)?-s:s);return p}}
   return null
  },
  // Lanes are easier walking than grass.
  pull:(x,z)=>l.free(x,z)?1:.7,
  // How far one can see from a point before a house or a hill is in the way.
  clear(from,way,far){
   for(const plot of t.plots)if(!this.beside.some(([p,l])=>p===plot&&l>.12)){const [lo,hi]=through(plot,from,way,far);if(lo<hi)far=lo}
   for(let i=1;i<far;i+=.7)if(from.y+way.y*i<ground(from.x+way.x*i,from.z+way.z*i)-.25)return i
   return far
  },
  // The houses and trees round the camera, with how much of the way to Pip leads through each of them, and from what height up signs hang out of it. One in the way steps aside, as if it were not there.
  beside:[],
  houses(from,way,far){
   const all=[]
   for(const list of [t.plots,company])for(const plot of list){
    const [x,z,w,d,,round,high,row]=plot,off=hypot(from.x-x,from.z-z)-hypot(w,round?w:d);if(off>(row?6:2.6)||high<2.4&&!row)continue
    const [lo,hi]=high<2?[0,0]:through(plot,from,way,far);all.push([plot,max(0,hi-lo),list===company?round?1e4:1e3:ground(x,z)+1.9,off])
   }
   for(const row of new Set(all.map(a=>a[0][7])))if(row){const those=all.filter(a=>a[0][7]===row),most=max(...those.map(a=>company.includes(a[0])?0:a[1]));for(const a of those)a[1]=max(a[1],most)}
   return all.sort((a,b)=>b[1]-a[1]||a[3]-b[3]).slice(0,4)
  },
  far(i,x,z){const [a,,b]=places[i];return hypot(a-x,b-z)},
  // Which of the things with a name is in this line of sight, more than a few steps off and before `far`.
  landmark(from,way,far){
   const flat=hypot(way.x,way.z);let best=far,at
   for(const [i,x,z,low,high,r] of sights){const t=((x-from.x)*way.x+(z-from.z)*way.z)/flat**2,y=from.y+way.y*t;if(t*flat>16&&t-r<best&&y>low&&y<high&&hypot(from.x+way.x*t-x,from.z+way.z*t-z)<r){best=t-r;at=i}}
   return at
  },
  // The two banks of the river. They meet at the bridge.
  north:(x,z)=>z<-16.5&&x<26.4,
  get tide(){return tide},set tide(y){if(abs(y-tide)>.001){tide=y;known.fill(0);feet.low=null;l.surface.position.y=y;common.tide=[y,0];for(const b of t.boats)b.position.y=y}},
  weather(to,at_once){if(to===name&&have)return;name=to;for(const m of rain)m.visible=to==='storm';want=list(moods[to]||moods['']);if(at_once||!have)have=want.slice();since=0},
  // Out of the door, or back in.
  show(on){
   if(seen===on)return;seen=wilds.visible=on;this.beside=[];const [a,b]=sun.shades
   if(on){a.reach=17;b.reach=66;b.at.set(0,0,-24);b.stale=true;have=want.slice();set(have)}
   else{a.reach=8;a.at.set(0,0,0);b.reach=0;sun.way.copy(indoors.way);sun.color.set(indoors.sun[0]);sun.intensity=indoors.sun[1];hemi.color.set(indoors.air[0]);hemi.groundColor.set(indoors.air[1]);hemi.intensity=indoors.air[2];common.mist=[0,0,0,0];common.hole=[0,0,0,0];common.stars=[0];common.lights=[0]}
   a.stale=true
  },
  // One frame out of doors. `at` is Pip, `eye` the camera. Returns whether the weather is still changing.
  // `look` is what the camera looks at, which is where the light has to be right.
  tick(t10,dt,at,eye,moved,look=at){
   const s=t10*.001;let still=true
   if(have.some((v,i)=>abs(v-want[i])>.0015)){
    const q=1-exp(-dt*1.7);have=have.map((v,i)=>v+(want[i]-v)*q);still=false;set(have);if((since+=dt)>.25){since=0;sun.shades[1].stale=true}
   }else if(have!==want){have=want;set(have);sun.shades[1].stale=sun.shades[0].stale=true}
   if(moved||!still){sun.shades[0].at.copy(near.set(look.x-eye.x,0,look.z-eye.z).setLength(5).add(look));sun.shades[0].stale=true}
   // From high up the air is clearer.
   common.mist[3]=haze/(1+max(0,eye.y-14)/16)
   common.feet=[at.x,at.z,at.y,0];l.grow(eye);renderer.focus=look
   if(!k.reduce){t.boats.forEach((g,i)=>{g.position.y=tide+.03*sin(s*1.1+i*2);g.rotation.z=.03*sin(s*.8+i)})}
   if(!lit||hypot(lit[0]-look.x,lit[1]-look.z)>2){lit=[look.x,look.z];t.lamps.map(([x,y,z])=>[hypot(x-look.x,z-look.z),x,y,z]).sort((a,b)=>a[0]-b[0]).slice(0,6).forEach(([,x,y,z],i)=>bulbs[i].position.set(x,y+2.75,z))}
   for(const b of bulbs)b.intensity=common.lights[0]>.4?12.4*common.lights[0]:0
   return !still
  }
 }
 wilds.visible=false
 return me
}
