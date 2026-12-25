// The open air: the valley all in one piece, what stops Pip's feet out there, and the weather that stands in it.
// Four weathers stand next to each other, and in between there is none. `climate.js` knows which is where.
import {land} from './land.js'
import {places,stops,spots,pools,stairs,X0,Z0,SIZE} from './valley.js'
import {dice} from '../common/land.js'
import {Floor} from '../common/walk.js'
import {wild as nature} from './wild.js'
import {pieces,unseen} from './coarse.js'
import {vault} from './clouds.js'
import {odd} from './climate.js'
import {air as flying} from './air.js'
import {pours} from './pour.js'
import {posts} from './posts.js'
const {sin,cos,abs,min,max,hypot,floor,exp,PI:pi}=Math
export {places}
export const wild=i=>i in places
const NOWHERE=-99

// What is seen from far away and has a name: the place it stands for, its middle, from how low to how high it goes, and how wide it is.
// From less than 16 away it is no landmark any more, but the Needle still is from the last rock before it.
const sights=[
 [0,0,31,7,12,8],[2,-47,-4,2,6.5,4.6],[4,-31,-47,11,17,4.5],[6,37,-61,13,21,3],[7,58,-46,0,17,4,8],[7,60.8,-48,14,30,2.4,8],[8,38,-1.5,1.8,6,3.4],[8,33.6,4,11.5,19,1.6],[9,0,-20,6,16,6]
]
// The same for the rocks, flags and trees on top of a place. They stand against the sky or the sea, so they are asked for where a line of sight meets nothing else.
const crests=[[2,-37,3,3,9,14],[4,-31,-53,11,19,12],[6,29,-56,13,18.5,13],[8,38,8,6.2,11.5,13]]
// ── Moods ──────────────────────────────────────────────────────────
// How much light a place gets is worked out for every dot, by the weather it lies in. What is here changes with where Pip stands:
// how wide open the eyes are, and the air. The sun: where it stands, its colour and strength. Then the light from above and below, the sky overhead and at
// the edge, the haze, the sea, the clouds, how many lamps are lit and how many stars are out, and how much of the sky is clouded far away.
// The first four belong to the weathers, in the usual order. `none` is what lies between.
const EAST=[.84,.54,.1]
// When the house stands in between, the sun has gone round and is low over the station. A rainbow stands opposite the sun, so then it stands over the house and the hill.
const LOW=[.38,.35,.855]
const moods={
 0:{way:EAST,sun:[0xffeed2,3.3],air:[0xc4d4e6,0x8f9a86,2.5],sky:[0x5b86ae,0xc3d2d8,0xffeccc],haze:[0xaebfc8,.0042],sea:[0x2b6484,0x6fa9aa],cloud:0xe6e9ea,over:.5},
 1:{way:EAST,sun:[0xfff1dc,2.7],air:[0xcfe0f8,0xc6cfdc,1.75],sky:[0x5c94c8,0xd9e6ee,0xfff0d8],haze:[0xcbdae6,.0040],sea:[0x2b6c8c,0x7fb6bd],cloud:0xffffff,over:.42},
 2:{way:EAST,sun:[0xffeccb,3.1],air:[0xcfe4ff,0xb4b08c,1.7],sky:[0x3480cc,0xc6e0ee,0xffefc6],haze:[0xbcd6e6,.0036],sea:[0x17648f,0x4dbcb8],cloud:0xffffff,over:.4},
 3:{way:EAST,sun:[0xffe0ae,3.4],air:[0xd2e6fa,0xcab488,1.75],sky:[0x1279d6,0xcfe9ee,0xffdc94],haze:[0xcfe2e2,.0032],sea:[0x0a78ac,0x46dcd0],cloud:0xfff6e4,over:.26},
 none:{way:EAST,sun:[0xfff3e2,2.8],air:[0xdce9f4,0xb2bcaa,1.95],sky:[0x5b9aca,0xdde9ec,0xfff2da],haze:[0xbfd3dd,.0050],sea:[0x256f90,0x64b6b4],cloud:0xfbfaf6,over:.42},
 evening:{way:[-.92,.24,.12],sun:[0xff9a58,2.9],air:[0xb4a6cc,0x9a7a6a,1.45],sky:[0x4a5c98,0xf2ac78,0xffb56e],haze:[0xdca488,.0046],sea:[0x2c4f7c,0x9a8f9c],cloud:0xf6b893,lamps:1,stars:.15,over:.4}
}

export function outdoors(k){
 const {T,scene,group,hemi,sun,renderer}=k,wilds=group(scene),merged=pieces(k),kit={...k,scene:wilds,whole:scene,merged},{common}=renderer;k.batch.done=merged.add;renderer.fine=unseen
 const tone=c=>{const q=new T.Color(c);return [q.r,q.g,q.b]}
 Object.assign(common,{grassA:tone(0x7d9a62),grassB:tone(0xb4bf80),deep:[0,0,0],shallow:[0,0,0],skyTop:[0,0,0],skyLow:[0,0,0],sunDisc:[0,0,0],cloudInk:[1,1,1],stars:[0],cloudy:[.4],gale:[-.86,.5,1,0],bow:[0],dusk:[0],woke:[0],lights:[0],tide:[0,0],feet:[999,999,0,0],mist:[0,0,0,0],hole:[0,0,0,0],aim:[0,0,1,0],veil:[0],own:[0],home:Array(16).fill(0),yard:Array(16).fill(-9)})
 vault(k,()=>wilds.visible);const l=land(kit),{ground,sky}=l,plots=[],trunks=[],decks=[],walls=[],n0=nature(kit,l,{trunks}),specks=flying(kit,l,n0);l.seal()
 // The Weather House turns on its mound. Whatever belongs to it goes in here.
 const house=group(wilds,...[0,2,1].map(i=>spots.house[i]));house.userData.own=true

 // ── The stairs and the footbridge ──
 const built=group(wilds)
 // A flight of stone steps from `a` to `b`, each a point with its height. Every step is two or three stones that reach down into the ground.
 function flight(a,b,w,...c){
  const [x,z,h]=a,[u,v,l]=b,long=hypot(u-x,v-z),turn=Math.atan2(u-x,v-z),n=Math.round((h-l)/.23),up=(h-l)/n,g=group(built,x,h,z,turn),r=long/n,odd=dice(8)
  for(let i=0;i<n;i++){for(let a=-w/2-.1*odd(),end=w/2+.1*odd();a<end;){const b=end-a<1.1?end:a+.55+.6*odd(),o=k.box(g,c[floor(odd()*c.length)],(a+b)/2,-up*(i+1)-.9-.014*odd(),r*(i+.5)-.02+.05*odd(),b-a-.014,1.8,r+.06);o.rotation.set((odd()-.5)*.012,(odd()-.5)*.03,(odd()-.5)*.012);a=b}const [m,o]=[r*i,r*(i+1)],at=(s,t)=>[x+cos(turn)*s*w/2+sin(turn)*t,z-sin(turn)*s*w/2+cos(turn)*t];decks.push([[at(-1,m),at(1,m),at(1,o),at(-1,o)],h-up*(i+1)])}
  return g
 }
 flight(...stairs,2.2,0xa59a86,0xb3a892,0x978f80)
 {const [[x,z,h]]=stairs;for(const [a,b,w,d,c] of [[-.72,.3,1.1,.66,0xa59a86],[.55,.24,1.36,.6,0x978f80],[-.5,.92,1.5,.6,0xb3a892],[.8,.88,1,.64,0xa59a86]])k.box(built,c,x+a,h-.3+.02*Math.abs(a),z+b,w,.62,d).rotation.y=.02*a;decks.push([[[x-1.25,z-.05],[x+1.25,z-.05],[x+1.25,z+1.15],[x-1.25,z+1.15]],h])}
 {
  const [x,z,h]=spots.bridge,a=-.19,g=group(built,x,h,z,a);for(let i=-11;i<=11;i++)k.box(g,k.c.oak,0,-.06-.012*i*i*.12,i*.34,1.7,.09,.3)
  for(const s of [-1,1]){k.box(g,k.c.wood,s*.7,-.24,0,.14,.26,7.8);for(let i=-2;i<=2;i++)k.box(g,k.c.wood,s*.84,.38,i*1.75,.1,1.1,.1);k.box(g,k.c.wood,s*.84,.9,0,.09,.09,7.4)}
  const at=(s,t)=>[x+cos(a)*s+sin(a)*t,z-sin(a)*s+cos(a)*t];decks.push([[at(-.9,-4),at(.9,-4),at(.9,4),at(-.9,4)],h]);for(const s of [-1,1])walls.push([at(s*.84,-3.7),at(s*.84,3.7),h])
 }
 k.batch(T,[built],[])

 // What people have put up between the places. The engine lets it be tapped, as it does the house.
 const works=posts(kit,{wilds,ground,W:{trunks,walls},nature:n0,rnd:l.rnd,along:l.along})
 // The street lamps that burn give light, the nearest three of them.
 const bulbs=[0,1,2].map(()=>{const b=new T.PointLight(0xffb45a,0,8);wilds.add(b);return b});let lit=null

 // ── What one can walk on ──
 const cell=.25,n=SIZE/cell,known=new Int8Array(n*n);
 // How high the water stands over a point, or null where there is none.
 function water(x,z){
  for(const [a,b,w,d,h] of pools)if(hypot((x-a)/w,(z-b)/d)<1.06)return h
  return ground(x,z)<0?0:null
 }
 let flow=false
 // One can walk on the lake as long as it is frozen.
 const [,lake]=pools,base=(x,z)=>{
  if(!flow&&hypot((x-lake[0])/lake[2],(z-lake[1])/lake[3])<1.02)return lake[4]
  const i=floor((x-X0)/cell),j=floor((z-Z0)/cell);if(i<16||j<16||i>=n-16||j>=n-16)return NOWHERE
  if(!known[j*n+i]){const X=X0+(i+.5)*cell,Z=Z0+(j+.5)*cell;known[j*n+i]=ground(X,Z)<(water(X,Z)??-9)-.2||hypot(ground(X+.3,Z)-ground(X-.3,Z),ground(X,Z+.3)-ground(X,Z-.3))>.62?2:1}
  return known[j*n+i]>1?NOWHERE:ground(x,z)
 }
 // Nobody walks where a signboard or a bough hangs right in front of the eyes.
 const feet=new Floor({x:X0,z:Z0,w:SIZE,d:SIZE,cell,base,head:1.62})
 const ring=(x,z,r)=>[0,1,2,3,4,5,6,7].map(i=>[x+r*sin(i*pi/4),z+r*cos(i*pi/4)])
 for(const [x,z,r] of trunks){const y=ground(x,z);feet.solid(ring(x,z,r),y-1,y+2.6,undefined,true)}
 for(const [shape,y] of decks)feet.solid(shape,y-.4,y,undefined,true)
 for(const [a,b,y] of walls)feet.solid([a,b],y-.6,y+.9,undefined,true)
 // From where to where a line runs inside a house. It is measured along the walls, and it can also come in or go out through the roof.
 const through=([x,z,w,d,a,round,high],from,way,far)=>{
  const c=cos(a),s=sin(a),u=from.x-x,v=from.z-z;let lo=0,hi=far
  for(const [o,k,a,b] of [[u*c-v*s,way.x*c-way.z*s,.1-w,w-.1],[u*s+v*c,way.x*s+way.z*c,.1-(round?w:d),(round?w:d)-.1],[from.y,way.y,-99,ground(x,z)+high]]){
   if(abs(k)<1e-6){if(o<a||o>b)hi=-1;continue}
   const i=(a-o)/k,j=(b-o)/k;lo=max(lo,min(i,j));hi=min(hi,max(i,j))
  }
  return [lo,hi]
 }

 // ── The light, and how it changes ──
 const list=m=>[...m.way,...tone(m.sun[0]),m.sun[1],...tone(m.air[0]),...tone(m.air[1]),m.air[2],...m.sky.flatMap(tone),...tone(m.haze[0]),m.haze[1],...m.sea.flatMap(tone),...tone(m.cloud),m.lamps||0,m.stars||0,m.over]
 const looks=Object.fromEntries(Object.entries(moods).map(([n,m])=>[n,list(m)])),blend=w=>{const none=max(0,1-w[0]-w[1]-w[2]-w[3]),all=none+w[0]+w[1]+w[2]+w[3];return looks.none.map((v,i)=>(v*none+looks[0][i]*w[0]+looks[1][i]*w[1]+looks[2][i]*w[2]+looks[3][i]*w[3])/all)}
 const indoors={way:sun.way.clone(),sun:[sun.color.getHex(),sun.intensity],air:[hemi.color.getHex(),hemi.groundColor.getHex(),hemi.intensity]}
 // `told` is a mood that a story asks for. Without one it is the weather that Pip stands in.
 let told='',have=null,want=looks.none,since=0,stood=0,seen=null,haze=0,evening=false
 // Where the sun stood when the wide shadow was drawn. It changes with nothing else, so it is drawn again when the sun has gone on by half a degree.
 const shone=new T.Vector3
 function set(v){
  let i=0;const next=n=>v.slice(i,i+=n),ink=(c,[r,g,b])=>c.setRGB(r,g,b)
  sun.way.set(...next(3)).normalize();ink(sun.color,next(3));[sun.intensity]=next(1);ink(hemi.color,next(3));ink(hemi.groundColor,next(3));[hemi.intensity]=next(1)
  common.skyTop=next(3);common.skyLow=next(3);common.sunDisc=next(3);common.mist=next(4);common.deep=next(3);common.shallow=next(3);common.cloudInk=next(3);common.lights=next(1);common.stars=next(1);common.cloudy=next(1);haze=common.mist[3]
 }
 const moodAt=(x,z)=>told?looks[told]:evening&&hypot(x-places[8][0],z-places[8][2])<20?looks.evening:blend(sky.at(x,z))

 // ── What the jars do ──
 // What is on the ground at a point, in the words of `jars.js`.
 function soil(x,z){
  const h=water(x,z),cold=sky.at(x,z)[1]>.5;if(h!==null&&ground(x,z)<h-.04)return cold?'ice':'water'
  return cold?'snow':l.sandy(x,z)?'sand':hypot(ground(x+.3,z)-ground(x-.3,z),ground(x,z+.3)-ground(x,z-.3))>.5||!l.free(x,z)?'stone':n0.petals(x,z)?'flowers':'grass'
 }
 const jars=pours(k,{wilds,ground,water,rnd:l.rnd,soil,out:()=>wilds.visible}),{lifts}=jars

 const me={
  floor:feet,land:l,wild:n0,posts:works.group,town:{plots,trunks,decks,walls},wilds,ground,water,stops,common,house,lifts,soil,shower:jars.shower,puff:jars.puff,
  climate:sky.at,mark:sky.mark,
  turn(h){sky.turn(h,k.reduce)},
  get river(){return flow},set river(on){if(on!==flow){flow=on;known.fill(0);feet.low=null}},
  get evening(){return evening},set evening(on){evening=on},
  // A group in the zone of an area, on the ground at a point of the valley, or on the water if there is any.
  put(zone,x,z,angle=0,id=''){const {x:a,y:b,z:c}=zone.position;return group(zone,x-a,max(ground(x,z),water(x,z)??-9)-b,z-c,angle,id)},
  // Which of the open-air rooms this is, if any. The one Pip is in already reaches a little further, so nobody flickers between two.
  room(x,z,now){for(const i of [now,...Object.keys(places)])if(i in places){const [a,,b,r]=places[i],s=r+(i===now?1:0);if(abs(x-a)<s&&abs(z-b)<s)return +i}},
  // Where a line of sight meets the ground.
  spot(from,way,far=90){
   const p=from.clone();for(let i=.5;i<far;i+=.45){p.copy(from).addScaledVector(way,i);if(p.y<ground(p.x,p.z)){for(let s=.22;s>.01;s/=2)p.addScaledVector(way,p.y<ground(p.x,p.z)?-s:s);return p}}
   return null
  },
  // Lanes are easier walking than grass.
  pull:(x,z)=>l.free(x,z)?1:.7,
  // How far one can see from a point before a hill is in the way, or a house of glass. Every other house is made of parts that a finger finds by itself.
  clear(from,way,far){
   for(const plot of plots)if(plot.glass&&!this.beside.some(([p,l])=>p===plot&&l>.12)){const [lo,hi]=through(plot,from,way,far);if(lo<hi)far=lo}
   for(let i=1;i<far;i+=.7)if(from.y+way.y*i<ground(from.x+way.x*i,from.z+way.z*i)-.25)return i
   return far
  },
  // The houses and trees round the camera, with how much of the way to Pip leads through each of them, and from what height up signs hang out of it. One in the way steps aside, as if it were not there.
  beside:[],
  houses(from,way,far){
   const all=[]
   for(const plot of plots){
    const [x,z,w,d,,round,high,row]=plot,off=hypot(from.x-x,from.z-z)-hypot(w,round?w:d);if(off>(row?6:2.6)||high<2.4&&!row)continue
    const [lo,hi]=high<2?[0,0]:through(plot,from,way,far);all.push([plot,max(0,hi-lo),ground(x,z)+1.9,off])
   }
   for(const row of new Set(all.map(a=>a[0][7])))if(row){const those=all.filter(a=>a[0][7]===row),most=max(...those.map(a=>a[1]));for(const a of those)a[1]=max(a[1],most)}
   return all.sort((a,b)=>b[1]-a[1]||a[3]-b[3]).slice(0,4)
  },
  far(i,x,z){const [a,,b]=places[i];return hypot(a-x,b-z)},
  // Which of the things with a name is in this line of sight, more than a few steps off and before `far`.
  landmark(from,way,far,crest){
   const flat=hypot(way.x,way.z);let best=far,at
   for(const [i,x,z,low,high,r,near=16] of crest?crests:sights){const t=((x-from.x)*way.x+(z-from.z)*way.z)/flat**2,y=from.y+way.y*t;if(t*flat>near&&t-r<best&&y>low&&y<high&&hypot(from.x+way.x*t-x,from.z+way.z*t-z)<r){best=t-r;at=i}}
   return at
  },
  tide:0,
  // A mood for a story, by its name. '' goes back to the weather Pip stands in.
  weather(to='',at_once){told=to in looks&&to!=='none'?to:'';if(at_once)have=null},
  // Out of the door, or back in.
  show(on){
   if(seen===on)return;seen=wilds.visible=on;this.beside=[];const [a,b]=sun.shades
   if(on){a.reach=17;a.deep=80/17;a.least=.2;b.reach=70;b.least=1.3;b.at.set(2,0,-22);b.stale=true;have=null}
   else{a.reach=8;a.least=a.deep=0;a.at.set(0,0,0);b.reach=0;sun.way.copy(indoors.way);sun.color.set(indoors.sun[0]);sun.intensity=indoors.sun[1];hemi.color.set(indoors.air[0]);hemi.groundColor.set(indoors.air[1]);hemi.intensity=indoors.air[2];common.mist=[0,0,0,0];common.hole=[0,0,0,0];common.stars=[0];common.lights=[0]}
   a.stale=true
  },
  // One frame out of doors. `at` is Pip, `eye` the camera. Returns whether the weather is still changing.
  // `look` is what the camera looks at, which is where the light has to be right.
  tick(t10,dt,at,eye,moved,look=at){
   let still=!sky.tick(dt);if(l.water.tick(dt,flow,k.reduce))still=false
   const both=odd(sky.h);want=moodAt(look.x,look.z);if(both&&!told){want=want.slice();LOW.forEach((v,i)=>want[i]+=(v-want[i])*both);want[6]*=1+.12*both}
   // The rainbow, the land in between, and evening in the cove as it is seen from somewhere else.
   const inside=hypot(look.x-places[8][0],look.z-places[8][2])<20;for(const [n,to,quick] of [['bow',both,1],['woke',flow?1:both,.4],['dusk',evening&&!inside?1:0,1.2]]){const v=common[n][0],d=to-v;if(abs(d)>.002){common[n]=[k.reduce?to:v+d*(1-exp(-dt*quick*2))];still=false}else if(d)common[n]=[to]}if(!have){have=want.slice();set(have);shone.copy(sun.way);sun.shades[1].stale=true}
    // The long shadows lie over the whole valley, so they are drawn again only when the sun has turned by half a degree, and once more when it has come to rest.
    const turns=have.some((v,i)=>abs(v-want[i])>.0015);since+=dt
    if(turns){const q=k.reduce?1:1-exp(-dt*1.7);have=have.map((v,i)=>v+(want[i]-v)*q);still=false;set(have)}
    if((!turns||since>.25)&&shone.dot(sun.way)<.99996||still&&stood!==sky.h){since=0;shone.copy(sun.way);stood=sky.h;sun.shades[1].stale=true;still=false}
   house.rotation.y=sky.h*pi/4
   if(moved||!still){const u=look.x-eye.x,v=look.z-eye.z,s=5/(hypot(u,v)||1);sun.shades[0].at.set(look.x+u*s,look.y,look.z+v*s);sun.shades[0].stale=true}
   // From high up the air is clearer.
   common.mist[3]=haze/(1+max(0,eye.y-14)/16)
   common.feet=[at.x,at.z,at.y,0];l.grow(eye);specks.tick(eye,look,at,k.reduce?0:abs(at.y-ground(at.x,at.z))<.12&&water(at.x,at.z)===null&&hypot(at.x-spots.clearing[0],at.z-spots.clearing[1])>7.5&&(sky.at(at.x,at.z)[1]>.5||l.sandy(at.x,at.z)));renderer.focus=look
   if(jars.warm(dt))still=false
   if(!lit||hypot(lit[0]-look.x,lit[1]-look.z)>2||!still){lit=[look.x,look.z];works.lamps.map(([x,y,z])=>[hypot(x-look.x,z-look.z),x,y,z,max(common.lights[0],sky.at(x,z)[0])]).filter(a=>a[4]>.05&&a[0]<30).sort((a,b)=>a[0]-b[0]).concat([[],[],[]]).slice(0,3).forEach(([d,x,y,z,on],i)=>{bulbs[i].intensity=d===undefined?0:9*on;if(d!==undefined)bulbs[i].position.set(x,y,z)})}
   works.tick(common.flow?.[0]||0,renderer.time,k.reduce)
   return !still
  },
  // The same for what works indoors as well: what comes out of a jar. Returns whether there is any.
  drift:jars.drift
 }

 wilds.visible=false
 return me
}
