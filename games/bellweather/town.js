// What stands on the land between the rooms: houses, trees, the railway and the things along the lanes.
import {DECK} from './land.js'
import {tints as C} from './kit.js'
import {life} from './life.js'
import {can} from './rooms.js'
import {joinery,tone} from './joinery.js'
const {sin,cos,tan,abs,max,hypot,floor,atan2,PI:pi}=Math
// Who lives where: x, z, which way the front looks, and what the house is like.
export const homes=[
 [-15.5,19.6,pi,{wall:0xe3a13f,tiles:'blue',door:C.red}],[-13.2,9.4,.25,{wall:0xe2ab93,tiles:'red',shut:C.navy,n:2}],[-6.5,16.8,pi,{wall:0x7fb3ab,tiles:'brown',w:3.8}],
 [9.5,14.2,-pi/2,{wall:C.cream,tiles:'red',shut:C.teal}],[17,13.2,pi,{wall:0x4a7aa0,tiles:'brown',n:2,door:C.red}],[31.5,11,pi+.2,{wall:0xd07a58,tiles:'blue'}],
 [-9.5,-6.5,2.6,{wall:0x7fb3ab,tiles:'red',n:2,door:C.wood}],[0,-8.6,pi,{wall:C.cream,tiles:'blue',shut:C.red}],[10.5,-6.4,-2.7,{wall:0xdda550,tiles:'red',door:C.navy}],
 [45.5,2,-pi/2,{wall:0xe2ab93,tiles:'brown',shut:C.teal}],[36.4,-7.6,.9,{wall:C.cream,tiles:'blue',door:C.red,w:3.8}],
 [-13.5,-30.8,.2,{wall:C.cream,tiles:'straw',door:C.navy}],[-12.4,-43.4,1.3,{wall:0xb0483a,tiles:'straw',door:C.gold}]
]

export function town(k,land){
 const {T,scene,group,box,cyl,ball,rod,mesh,batch,art,fill,dot,caption}=k,{panel}=joinery(k),{ground,free,rnd,rails,shade}=land,V=T.Vector3
 const pick=list=>list[floor(rnd()*list.length)],between=(a,b)=>a+rnd()*(b-a)
 const trunks=[]   // round things to walk round: [x, z, half its width]

 // ── Things there are many of ──
 // One shape is built once and drawn wherever it stands, in squares, so that what lies behind you costs nothing.
 // Of what grows, far trees show only their first leaves, and those are enough for a shadow too.
 const form=f=>{const g=new T.Group;f(g);const late=max(0,...g.children.map(o=>o.geometry?.late||0));batch(T,[g],[]);const s=g.children.at(-1).geometry;s.core=s.index.count-late;return s}
 // Leaves right in front of the camera thin out, so nobody ends up looking at the inside of a tree. Pip's own eyes may come much closer.
 const sway=new T.MeshLambertMaterial({vertexColors:true});sway.look={name:'sway',lib:'uniform float own;',skin:'{float d=length(near)*(1.+5.*own);if(d<4.4)thin(smoothstep(2.2,4.4,d));}',bend:'tint*=grow.w;{float h=p.y-spot.y;at.xz+=h*h*.0045*vec2(sin(time*1.2+spot.x*.4),cos(time*.9+spot.z*.5));}\n#ifdef PAINT\nif(part.z==0.)at+=.022*vec3(sin(time*2.3+p.x*7.+p.y*5.),sin(time*2.9+p.z*8.+p.x*3.),cos(time*2.1+p.z*6.+p.y*4.));\n#endif\n'}
 // `list` holds [x, y, z, turn, size, height, brightness].
 // `reach` is how far a moving thing gets from its spot.
 function strew(shape,list,{cell=34,cast=true,look=sway,reach=0}={}){
  const squares={},out=[];for(const v of list)(squares[floor(v[0]/cell)+'/'+floor(v[2]/cell)]??=[]).push(v)
  shape.computeBoundingSphere();const {center,radius}=shape.boundingSphere
  for(const some of Object.values(squares)){
   const g=new T.BufferGeometry;Object.assign(g.attributes,shape.attributes);g.index=shape.index
   g.setAttribute('spot',new T.Float32BufferAttribute(some.flatMap(([x,y,z,a=0])=>[x,y,z,a]),4))
   g.setAttribute('grow',new T.Float32BufferAttribute(some.flatMap(([,,,,s=1,h=s,b=1])=>[s,h,s,b]),4))
   const mid=new V,most=max(...some.map(v=>max(v[4]??1,v[5]??1)));for(const v of some)mid.add(new V(v[0],v[1],v[2]));mid.multiplyScalar(1/some.length)
   g.boundingSphere={center:mid,radius:max(...some.map(v=>hypot(v[0]-mid.x,v[1]-mid.y,v[2]-mid.z)))+(reach||(radius+center.length())*most)}
   g.core=shape.core;const m=new T.Mesh(g,look);m.castShadow=cast;m.raycast=()=>{};scene.add(m);out.push(m)
   if(shape.core<shape.index?.count)m.onBeforeRender=(r,_,cam)=>{g.part=mid.distanceTo(cam.position)>38?g.core:0}
  }
  return out
 }
 const {plants}=k,[oak,pine,poplar,bush]=['oak','pine','poplar','bush'].map(n=>form(plants[n]))
 const rock=form(g=>{for(let i=0;i<3;i++){const m=mesh(g,new T.DodecahedronGeometry(.42-i*.09),[0x6d6f7c,0x858694,0x787a88][i],i*.34-.2,.12,sin(i*2)*.24);m.scale.y=.75;m.rotation.y=i}})
 const steep=(x,z)=>hypot(ground(x+.7,z)-ground(x-.7,z),ground(x,z+.7)-ground(x,z-.7))/1.4
 const taken=[],open=(x,z,r)=>free(x,z)&&free(x+r,z)&&free(x-r,z)&&free(x,z+r)&&free(x,z-r)&&ground(x,z)>1&&steep(x,z)<.7&&!taken.some(([a,b,w])=>hypot(a-x,b-z)<w+r)
 const flues=[],plots=[],walls=[]    // the tops of the chimneys; where a building stands: middle, half width, half depth, turn, whether it is round. A wall is two points and a height

 const decks=[]   // boards and steps to walk on: outline and height
 const porches=[]   // the front doors of the homes, each on a hinge of its own

 // Everything built from loose pieces becomes one shape per building.
 const built=[],keep=o=>{built.push(o.g||o);return o}
 // ── Houses ──
 const glass=[],roofs={red:[0xa64037,0xc44d35,0xdf6442,0xe47e46],blue:[0x2f4a66,0x35536f,0x294158,0x3b5a77],brown:[0x7a4a35,0x8a553c,0x6b4030,0x80503a],straw:[0xc9963f,0xd8a94c,0xb98634,0xe0b65c]}
 // A pane is a flat piece facing +z of its wall. The lit ones burn at night.
 function pane(g,x,y,z,w,h,lit){g.updateMatrixWorld();for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){const v=g.localToWorld(new V(x+a*w/2,y+b*h/2,z));glass.push([v.x,v.y,v.z,lit?1:0,(b+1)/2])}}
 function windows(g,list,trim,{shut,sill}={}){
  for(const [x,y,w=.74,h=.96] of list){
   pane(g,x,y,.05,w,h,rnd()<.55)
   for(const s of [-1,1]){box(g,trim,x,y+s*h/2,.05,w+.16,.09,.12);box(g,trim,x+s*w/2,y,.05,.09,h,.12);if(shut){box(g,shut,x+s*(w/2+.2),y,.04,.28,h+.1,.07);for(const v of [-1,1])box(g,tone(shut,1.25),x+s*(w/2+.2),y+v*h*.255,.05,.17,h*.42,.07)}}
   box(g,trim,x,y,.06,.045,h,.04);box(g,trim,x,y+.05,.06,w,.045,.04)
   box(g,trim,x,y-h/2-.065,.1,w+.26,.05,.2)
   if(sill&&rnd()<.6){box(g,C.wood,x,y-h/2-.13,.16,w+.16,.2,.24);for(let i=0;i<6;i++)i%2?plants.tuft(g,x+(i-2.5)*w/6,y-h/2-.06,.2,.17):plants.bloom(g,pick([0xf6776b,0xffdc61,C.cream]),x+(i-2.5)*w/6,y-h/2+.04,.23,.1,.7,0)}
  }
 }
 // Two slopes of tiles over a body `w` wide and `d` deep. The ridge runs along x.
 function roof(g,y,w,d,rise,tiles,wall){
  const run=d/2+.28,tilt=atan2(rise,d/2),L=run/cos(tilt),rows=max(3,Math.round(L/.62)),cols=max(3,Math.round(w/.95)),top=y+rise
  const prism=new T.ExtrudeGeometry(new T.Shape([[-d/2,0],[d/2,0],[0,rise-.06]].map(q=>new T.Vector2(...q))),{depth:w});const m=mesh(g,prism,wall,-w/2,y,0);m.rotation.y=pi/2
  for(const s of [-1,1])for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
   const u=(i+.5)/rows*L,o=.1-i*.012,b=box(g,pick(tiles),(j+.5-cols/2)*(w+.5)/cols,top-u*sin(tilt)+o*cos(tilt),s*(u*cos(tilt)+o*sin(tilt)),(w+.5)/cols+.01,.1,L/rows+.07);b.rotation.set(s*(tilt-.04),s>0?0:pi,0);if(tiles!==roofs.straw)b.userData.laid=1
  }
  box(g,tiles[0],0,top+.12,0,w+.56,.14,.26)
  // The ends of the rafters, and a knob on each gable.
  const many=Math.round(w/.62);for(const s of [-1,1]){for(let i=0;i<many;i++)box(g,C.wood,((i+.5)/many-.5)*(w-.2),top-run*.93*tan(tilt)-.03,s*run*.93,.1,.13,.42).rotation.x=s*tilt
   cyl(g,C.wood,s*(w/2+.16),top+.2,0,.045,.36,.07,8);ball(g,C.wood,s*(w/2+.16),top+.44,0,.085);box(g,C.wood,s*(w/2+.16),top-.34,0,.09,.7,.1)}
  for(const s of [-1,1])for(const e of [-1,1]){const b=box(g,C.wood,s*(w/2+.16),top-L/2*sin(tilt)+.02,e*L/2*cos(tilt),.1,.2,L);b.rotation.x=e*tilt}
 }
 // A door one can go through is hung by the game. The town only builds the frame round it.
 const frame=(g,c,w,h,d)=>{for(const s of [-1,1])box(g,c,s*(w/2-.055),h/2,.03,.11,h,d);box(g,c,0,h-.055,.03,w,.11,d)}
 function house(x,z,turn,{w=4.6,d=3.8,n=1,wall=C.cream,tiles='red',trim=C.wood,door=C.teal,rise=d*.52,shut,porch,sign,hung}={}){
  const y=ground(x,z),g=group(scene,x,y,z,turn),h=.3+n*2.3
  plots.push([x,z,w/2+.1,d/2+.1,turn,false,h+rise*.8]);taken.push([x,z,max(w,d)*.6+.6]);shade(x,z,abs(cos(turn))>.7?w+.8:d+.8,abs(cos(turn))>.7?d+.8:w+.8,.95)
  box(g,0x8d8791,0,.05,0,w+.16,.7,d+.16).userData.laid=3;box(g,wall,0,h/2+.1,0,w,h,d).userData.laid=2
  for(const a of [-1,1])for(const b of [-1,1])box(g,trim,a*w/2,h/2+.1,b*d/2,.2,h,.2)
  for(let i=1;i<=n;i++)box(g,trim,0,i*2.3+.3,0,w+.12,.13,d+.12)
  const face=(turn,out,list,o)=>windows(group(g,sin(turn)*out,0,cos(turn)*out,turn),list,trim,{shut,...o}),X=w>4?w*.3:w*.27
  const front=group(g,0,0,d/2),at=porch||w<4?0:-X
  if(hung)frame(front,trim,1.16,2.33,.12);else{
   // The door sits in a deep frame and opens inwards. The light in the hall shows through its window, and past it.
   for(const s of [-1,1])box(front,trim,at+s*.525,1.28,.17,.11,2.1,.38);box(front,trim,at,2.28,.17,1.16,.11,.38);pane(front,at,1.28,.012,.94,1.9,true)
   const leaf=group(front,at-.47,.34,.29);porches.push({leaf});leaf.userData.own=true
   for(const x of [.11,.83])box(leaf,door,x,.93,0,.22,1.86,.08);box(leaf,door,.47,.6,0,.5,1.2,.08);box(leaf,door,.47,1.74,0,.5,.24,.08)
   for(const x of [.29,.65])panel(leaf,door,x,.4,.035,.3,.6);box(leaf,trim,.47,1.41,.02,.03,.42,.06);box(leaf,trim,.47,1.46,.02,.5,.03,.06);for(const y of [.3,1.6])box(leaf,C.gold,.06,y,.045,.16,.05,.02)
   box(leaf,C.gold,.47,.84,.045,.28,.07,.02);box(leaf,C.dark,.47,.84,.057,.21,.022,.01);ball(leaf,C.gold,.8,.84,.08,.055)
  }
  // A small roof over the step on two brackets, and a lamp beside the door.
  if(!porch){const [c]=roofs[tiles];box(front,c,at,2.56,.42,1.6,.07,.86).rotation.x=.4;box(front,trim,at,2.4,.79,1.62,.07,.06);for(const s of [-1,1])rod(front,trim,[at+s*.66,2.05,.08],[at+s*.66,2.42,.68],.035)
   const x=at+(at>-.1?1:.86);box(front,C.navy,x,1.98,.05,.1,.3,.04);rod(front,C.navy,[x,2.06,.06],[x,2.06,.22],.018);box(front,C.navy,x,2.02,.22,.17,.03,.17);box(front,C.navy,x,1.72,.22,.14,.03,.14);for(const a of [-1,1]){for(const b of [-1,1])box(front,C.navy,x+a*.06,1.87,.22+b*.06,.018,.28,.018);pane(group(front,x,0,.22,a*pi/4),0,1.87,.03,.11,.26,true)}}
  box(front,0xa59fa6,at,.24,.45,1.5,.2,.96);box(front,0xb9b2ae,at,.12,.9,1.7,.2,.7)
  for(const [h,out,wide] of [[.34,.58,1.5],[.22,.9,1.7]])decks.push([[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const v=g.localToWorld(new V(at+a*wide/2,0,d/2+out+b*.35));return [v.x,v.z]}),y+h])
  {const s=g.localToWorld(new V(at,0,d/2+.7)),flat=abs(cos(turn))>.7;shade(s.x,s.z,flat?2:1.3,flat?1.3:2)}
  if(porch){box(front,trim,at,2.5,.45,1.7,.12,1.1);for(const s of [-1,1])box(front,trim,at+s*.75,1.35,.88,.12,2.3,.12)}
  windows(front,[...(porch||w<4?(w<4?[]:[[-X,1.55],[X,1.55]]):[[X*.62,1.55,1.05]]),...Array.from({length:n-1},(_,i)=>[-X,0,X].filter(v=>v||w>4.4).map(v=>[v,(i+1)*2.3+1.55])).flat()],trim,{shut,sill:true})
  face(pi,d/2,Array.from({length:n},(_,i)=>[[-X,i*2.3+1.55],[X,i*2.3+1.55]]).flat())
  for(const a of [pi/2,-pi/2])face(a,w/2,[...Array.from({length:n},(_,i)=>[-d*.2,d*.2].map(v=>[v,i*2.3+1.55])).flat(),[0,h+rise*.36,.5,.6]])
  roof(g,h+.1,w,d,rise,roofs[tiles],wall)
  const c=group(g,w*.27,h+rise*.55,-d*.16);box(c,0x9a5a44,0,.6,0,.5,1.7,.5).userData.laid=4;box(c,0x9a5a44,0,1.36,0,.58,.1,.58);box(c,C.dark,0,1.46,0,.66,.1,.66);cyl(c,0xc0623f,0,1.68,0,.12,.34,.15,12);cyl(c,0xc0623f,0,1.84,0,.155,.06,.155,12);flues.push(c.localToWorld(new V(0,1.85,0)))
  if(sign){box(front,C.gold,porch?0:X*.62,h-.12,.1,2.5,.52,.1);art(front,porch?0:X*.62,h-.12,.16,2.4,.44,c=>{fill(c,'#193b46');caption(c,sign,'#ffdf92')})}
  return keep({g,front,h})
 }

 // ── The railway ──
 const wide=[],steel=[],timber=[],n=rails.length,side=rails.map(({p},i)=>{const a=rails[(i+n-1)%n].p,b=rails[(i+1)%n].p,l=hypot(b.x-a.x,b.z-a.z);return [(a.z-b.z)/l,(b.x-a.x)/l]})
 // Over the water, and where the ground beside the line falls away, it lies on timber instead of gravel.
 const over=({p,y},i)=>[0,1.35,-1.35].some(k=>ground(p.x+side[i][0]*k,p.z+side[i][1]*k)<(k?y-.75:.7)),ribbon=(out,i,line)=>{const j=(i+1)%n,at=(q,[u,v])=>[rails[q].p.x+side[q][0]*u,rails[q].y+v,rails[q].p.z+side[q][1]*u];for(let m=1;m<line.length;m++){const a=at(i,line[m-1]),b=at(i,line[m]),c=at(j,line[m-1]),d=at(j,line[m]);out.push(...a,...c,...b,...b,...c,...d)}}
 const ties=[]
 rails.forEach((r,i)=>{
  if(k.gap?.(r.p))return
  for(const s of [-.5,.5])ribbon(steel,i,[[s+.05,0],[s+.05,.1],[s-.05,.1],[s-.05,0]])
  over(r,i)?ribbon(timber,i,[[.95,-.42],[.95,-.1],[-.95,-.1],[-.95,-.42],[.95,-.42]]):ribbon(wide,i,[[1.5,-.42],[.95,-.08],[-.95,-.08],[-1.5,-.42]])
  ties.push([r.p.x,r.y-.06,r.p.z,atan2(side[i][0],side[i][1])])
 })
 for(const [list,c] of [[wide,0x9a8b80],[steel,0x6f7a86],[timber,C.wood]])mesh(scene,new T.BufferGeometry(list),c,0,0,0).raycast=()=>{}
 strew(form(g=>box(g,C.dark,0,0,0,.2,.12,1.6)),ties.map(([x,y,z,a])=>[x,y,z,a]),{cast:false})
 // Stone arches carry it over the bay. In the west a timber trestle does.
 const arches=group(scene)
 function viaduct(x0,x1){
  const count=Math.round((x1-x0)/4.3),w=(x1-x0)/count,s=new T.Shape([[x0,-3],[x0,DECK-.12],[x1,DECK-.12],[x1,-3]].map(q=>new T.Vector2(...q)))
  for(let i=0;i<count;i++){const m=x0+(i+.5)*w,r=w/2-.55,h=new T.Path;h.moveTo(m-r,-2.95);h.lineTo(m-r,.55);h.absarc(m,.55,r,pi,0,true);h.lineTo(m+r,-2.95);s.holes.push(h)}
  mesh(arches,new T.ExtrudeGeometry(s,{depth:2.1,curveSegments:9}),0xa8988c,0,0,-25.05).userData.laid=3
  for(const z of [-25.1,-22.9]){box(arches,0x8f8079,(x0+x1)/2,DECK-.3,z,x1-x0,.2,.16);for(let i=0;i<=count;i++){box(arches,0x988880,x0+i*w,.2,z,.7,2.4,.2)}}
 }
 viaduct(6.6,19.8);viaduct(28.2,41.6)
 for(let i=0;i<n;i+=5)if(over(rails[i],i)&&rails[i].p.x<0){const {p,y}=rails[i],[a,b]=side[i];for(const s of [-1,1])rod(arches,C.dark,[p.x+a*s*.75,y-.3,p.z+b*s*.75],[p.x+a*s*1.25,-2.6,p.z+b*s*1.25],.12);rod(arches,C.dark,[p.x-a*1.05,-.1,p.z-b*1.05],[p.x+a*1.05,-.1,p.z+b*1.05],.08)}
 batch(T,[arches],[])

 // ── Who lives where ──
 for(const [x,z,a,o] of homes)house(x,z,a,o)

 // ── Landmarks ──
 const stand=(x,z,turn,w,d,high,round)=>{const g=group(scene,x,ground(x,z),z,turn),flat=abs(cos(turn))>.7;plots.push([x,z,w/2,d/2,turn,round,high]);taken.push([x,z,max(w,d)*.6]);shade(x,z,flat?w:d,flat?d:w,.95);return keep(g)}
 // The post office. Its umbrella has been up for seven years.
 const post=(()=>{
  const {g,front,h}=house(24,2.6,0,{w:6.4,d:4.4,n:1,wall:0x2f7f7a,trim:C.cream,tiles:'red',door:C.red,rise:2.7,porch:true,hung:true})
  box(front,C.gold,0,2.86,.62,3.6,.62,.1);art(front,0,2.86,.68,3.5,.54,c=>{fill(c,'#193b46');caption(c,'POST OFFICE','#ffdf92')})
  const box2=can(group(g,2.3,ground(26.3,5.7)-g.position.y-.02,3.1),'metal',.012,D=>D.name?'“Next collection: Thursday.” Somebody has crossed out Thursday and written Friday.':'“Next collection: Thursday.” It is Thursday. Nobody has come.');box2.userData.poke.name='Letter box';cyl(box2,C.navy,0,.08,0,.33,.18,.36,20);cyl(box2,C.red,0,.66,0,.3,1.16,.32,20);cyl(box2,0xa6321f,0,.2,0,.335,.05,.335,20);cyl(box2,0xa6321f,0,1.21,0,.325,.04,.325,20);cyl(box2,C.red,0,1.3,0,.36,.12,.34,20);ball(box2,C.red,0,1.36,0,.34,.13,.34);ball(box2,0xa6321f,0,1.49,0,.07,.03,.07)
  box(box2,C.red,0,1.02,.29,.4,.13,.09);box(box2,C.dark,0,1.015,.325,.3,.04,.04);box(box2,C.gold,0,.72,.302,.32,.26,.02);box(box2,C.cream,0,.72,.311,.28,.22,.02);for(const y of [.77,.72,.67])box(box2,C.navy,0,y,.322,.2,.012,.004)
  const vane=group(g,-1.7,h+2.75,0);rod(vane,C.navy,[0,0,0],[0,1,0],.03);rod(vane,C.gold,[-.4,.7,0],[.4,.7,0],.025);ball(vane,C.teal,0,1.1,0,.2,.15,.12);ball(vane,C.teal,.2,1.25,0,.1);cyl(vane,C.gold,.34,1.25,0,.01,.14,.05,5).rotation.z=-pi/2
  return {g,front,box:box2,at:group(front),y:.26,z:.08,w:.94,h:1.96}
 })()
 // The signal box stands over the line at Barn, with the barn behind it.
 const cabin=stand(-3,-29.2,0,4.6,3.6,4.8)
 box(cabin,0x9a5a44,0,.55,0,4.2,1.9,3.2).userData.laid=4;box(cabin,C.navy,0,1.56,0,4.4,.14,3.4);box(cabin,0x9c3f35,0,2.05,0,4.1,.9,3.1);for(let x=-1.95;x<2;x+=.3)for(const z of [-1.56,1.56])box(cabin,0x863329,x,2.05,z,.05,.9,.04)
 box(cabin,C.cream,0,2.52,0,4.3,.1,3.3);box(cabin,C.cream,0,3.72,0,4.3,.14,3.3);for(const x of [-2.02,2.02])for(const z of [-1.52,1.52])box(cabin,C.cream,x,3.1,z,.16,1.2,.16)
 for(const [turn,out,w] of [[0,1.5,3.9],[pi,1.5,3.9],[pi/2,2,2.9],[-pi/2,2,2.9]]){const f=group(cabin,sin(turn)*out,0,cos(turn)*out,turn),n=w>3?4:3;for(let i=0;i<n;i++)pane(f,(i+.5-n/2)*w/n,3.12,0,w/n-.06,1.1,true);for(let i=1;i<n;i++)box(f,C.cream,(i-n/2)*w/n,3.12,0,.08,1.14,.06);box(f,C.cream,0,3.2,.01,w,.05,.04)}
 roof(cabin,3.78,4.5,3.4,1.2,roofs.blue,C.cream)
 const cabinDoor=group(cabin,-1.1,0,1.6)
 {frame(cabinDoor,C.cream,1.12,1.91,.12);box(cabinDoor,0xb9b2ae,0,.05,.4,1.3,.16,.8)
 box(cabin,C.gold,1.05,1.2,1.64,1.7,.5,.08);art(cabin,1.05,1.2,1.69,1.6,.42,c=>{fill(c,'#193b46');caption(c,'BARN','#ffdf92')})}
 const barn=stand(4.3,-33.2,-pi/2,5.4,4.4,4.6)
 box(barn,0xa5402f,0,1.5,0,5,3,4);for(let i=0;i<12;i++)for(const z of [-2.02,2.02])box(barn,0x8f3527,i*.42-2.3,1.5,z,.05,3,.04);for(const x of [-2.5,2.5])for(const z of [-2,2])box(barn,C.cream,x,1.5,z,.2,3,.2)
 {const f=group(barn,0,0,2.02);box(f,C.cream,0,1.15,.02,2.3,2.4,.08);box(f,0x8f3527,0,1.12,.05,2.1,2.2,.08);for(const s of [-1,1]){const b=box(f,C.cream,s*.52,1.12,.11,.12,2.36,.04);b.rotation.z=s*.43}box(f,C.cream,0,1.12,.11,.12,2.2,.04)}
 roof(barn,3,5,4,1.9,roofs.brown,0xa5402f)
 for(const [x,z] of [[1.6,-35.2],[2.5,-35.8],[1.2,-36.2]]){const b=stand(x,z,rnd()*3,1.2,1.2,1.1,true);cyl(b,0xd9b35c,0,.5,0,.55,1,.55,12).rotation.z=pi/2}
 // The light: a green dome on the highest hill, with a lamp that can be seen from every street.
 const dome=stand(-10,-70,0,7.8,7.8,6.6,true)
 cyl(dome,0x9b929a,0,.2,0,3.7,.7,3.9,20).userData.laid=3;cyl(dome,C.cream,0,1.5,0,3.3,2.3,3.4,20);cyl(dome,C.gold,0,2.68,0,3.5,.14,3.5,20)
 const green=0x5fa38f;for(let i=0;i<5;i++){const a=i*pi/10,b=a+pi/10;cyl(dome,i%2?green:0x529484,0,2.75+3.3*(sin(a)+sin(b))/2,0,3.35*cos(b),3.3*(sin(b)-sin(a))+.02,3.35*cos(a),20)}
 for(let i=0;i<5;i++){const a=i*pi*.4+.63,f=group(dome,sin(a)*3.32,0,cos(a)*3.32,a);if(i){box(f,C.navy,0,1.6,0,.9,1.2,.14);pane(f,0,1.6,.08,.74,1.04,true);box(f,C.navy,0,1.6,.09,.05,1.04,.03)}}
 box(dome,C.navy,0,4.7,2.2,.9,2.9,.3).rotation.x=-.72
 cyl(dome,C.navy,0,6.1,0,.7,.2,.8,12);cyl(dome,C.navy,0,7.3,0,.12,.5,.8,12);for(let i=0;i<8;i++)box(dome,C.gold,.5*sin(i*pi/4),6.65,.5*cos(i*pi/4),.06,1,.06);for(let i=0;i<4;i++)pane(group(dome,0,6.65,0,i*pi/2),0,0,.42,.8,.86,true)
 const domeDoor=group(dome,0,0,3.42)
 {const f=domeDoor;frame(f,C.navy,1.5,2.5,.3);box(f,0xb9b2ae,0,.1,.5,1.8,.4,1);box(f,0xa59fa6,0,-.05,1.1,2.1,.3,1)}
 // The well.
 const deep=D=>D.name?'Only the penny now. Somebody has come back for the hat.':'There is a penny at the bottom, and somebody’s hat.',well=can(stand(-46,-9,.3,2.2,2.2,3,true),'splash',0,deep),bucket=can(group(well,0,1.9,0),'splash',.16,deep)
 Object.assign(well.userData.poke,{name:'Well',mates:[bucket]})
 // One can look down into it: round walls, dark water, and what lies in it.
 mesh(well,new T.CylinderGeometry(.95,1.02,.9,16,1,true),0x8d8791,0,.42,0).userData.laid=3;mesh(well,new T.CylinderGeometry(1.06,1.06,.14,16,1,true),0xa9a3a8,0,.9,0);mesh(well,new T.RingGeometry(.74,1.06,16),0xb3adb1,0,.97,0).rotation.x=-pi/2
 {const shaft=mesh(well,new T.CylinderGeometry(.74,.74,.8,16,1,true),0x6f6a76,0,.57,0);shaft.scale.x=-1;shaft.userData.laid=3
 art(well,0,.3,0,1.48,1.48,c=>{const g=c.createRadialGradient(50,50,4,50,50,50);g.addColorStop(0,'#2f6f7c');g.addColorStop(.6,'#1a4656');g.addColorStop(1,'#0b2029');fill(c,g);c.lineWidth=.7;for(const [r,a] of [[14,'66'],[25,'44'],[37,'2a']]){c.strokeStyle='#a9dce0'+a;c.beginPath();c.arc(57,44,r,.3,2.6);c.stroke()}c.fillStyle='#bfe6ea55';c.beginPath();c.ellipse(34,32,13,5,-.6,0,7);c.fill();dot(c,60,64,4.200,'#7a3f22');dot(c,59.500,63.400,3.700,'#d98a4e');dot(c,58.600,62.200,1.100,'#ffe2b8')},true,true)}
 const hat=group(well,-.24,.33,-.2,.6);hat.userData.own=true;hat.rotation.z=.12;cyl(hat,0xd9b36a,0,0,0,.27,.02,.28,16);cyl(hat,0xe3c07a,0,.07,0,.13,.13,.16,16);cyl(hat,C.red,0,.035,0,.163,.04,.166,16)
 for(const s of [-1,1]){rod(well,C.wood,[s*.86,.8,0],[s*.86,3,0],.08);for(const q of [-1,1])rod(well,C.wood,[s*.86,2.3,0],[s*.86,2.56,q*.62],.045)}cyl(well,C.gold,1.06,1.9,0,.03,.1,.03,8).rotation.z=pi/2;rod(well,C.dark,[1.1,1.9,0],[1.1,1.62,.12],.028);rod(well,C.oak,[1.08,1.62,.12],[1.26,1.62,.12],.034)
 rod(well,C.oak,[-.95,1.9,0],[.95,1.9,0],.07);rod(bucket,C.cream,[0,0,0],[0,-.55,0],.02);cyl(bucket,C.oak,0,-.7,0,.2,.32,.16,10)
 for(const s of [-1,1]){const b=box(well,s>0?0xa64037:0xc44d35,0,2.72,s*.42,2.3,.1,1.05);b.rotation.set(s*.62,s>0?0:pi,0);b.userData.laid=1}rod(well,C.wood,[-1.2,3.04,0],[1.2,3.04,0],.06)

 // ── Ways over the water, and the halt at Home ──
 const ways=keep(group(scene)),plank=(x,z,w,d,y,a=0)=>{box(ways,pick([0x7a4a35,0x8a553c,0x6f4231]),x,y-.06,z,w-.02,.12,d).rotation.y=a;decks.push([[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+u*w/2*cos(a)+v*d/2*sin(a),z-u*w/2*sin(a)+v*d/2*cos(a)]),y])}
 // A handrail goes from post to post.
 const rail=(list,h=.86)=>list.forEach(([x,y,z],i)=>{box(ways,C.wood,x,y+h/2-.1,z,.1,h+.2,.1);const n=list[i+1];if(n){for(const u of [h,h*.52])rod(ways,C.oak,[x,y+u,z],[n[0],n[1]+u,n[2]],.035);walls.push([[x,z],[n[0],n[2]],y])}})
 // The footway beside the railway bridge.
 for(const [a,b] of [[5,20.1],[28,42.8]]){for(let x=a+.25;x<b;x+=.5)plank(x,-22.35,.5,1.25,DECK+.02);rail(Array.from({length:9},(_,i)=>[a+.1+i*(b-a-.2)/8,DECK,-21.76]));for(let i=0;i<9;i++)rod(ways,C.dark,[a+.1+i*(b-a-.2)/8,DECK-.1,-21.9],[a+.1+i*(b-a-.2)/8,DECK-1.2,-22.95],.06)}
 // Something to keep people off the line.
 for(const [a,b] of [[5,19.6],[28.6,42.8]])rail(Array.from({length:7},(_,i)=>[a+i*(b-a)/6,DECK,-23.02]),.5);walls.push([[19.6,-23.02],[28.6,-23.02],DECK])
 // The footbridge in the west. It rises a little in the middle, and there is a gate at its far end.
 const arch=z=>.98+.022*(z+21.6)+.85*sin(pi*(z+21.6)/9.4),west=x=>-48.25+.02*(x+17)**2*.6
 for(let z=-21.4;z<-12.1;z+=.42)plank(west(z),z,1.7,.42,arch(z))
 for(const s of [-1,1]){rail(Array.from({length:8},(_,i)=>{const z=-21.5+i*1.33;return [west(z)+s*.86,arch(z),z]}));for(const z of [-18.4,-15.2])cyl(ways,C.dark,west(z)+s*.7,arch(z)-1.7,z,.12,3.2,.14,7)}
 // The gate at the far end of it can only be opened from over there.
 const wicket=(()=>{
  const x=west(-21.7),y=arch(-21.6),g=group(scene,x,y,-21.75);for(const s of [-1,1]){box(g,C.wood,s*.86,.62,0,.16,1.3,.16);ball(g,C.gold,s*.86,1.32,0,.1)}
  const leaf=group(g,-.78,.1,0);for(let i=0;i<6;i++)box(leaf,C.oak,.13+i*.26,.42,0,.2,.84+.1*sin(i*pi/5),.06);for(const u of [.16,.66])box(leaf,C.wood,.78,u,-.05,1.52,.09,.05);const bolt=group(leaf,1.2,.44,-.1);box(bolt,C.navy,0,0,0,.5,.07,.05);ball(bolt,C.gold,-.18,0,-.05,.05)
  return {g,leaf,bolt,x,z:-21.75,y}
 })()
 // The platform the evening local comes home to.
 {const y=ground(12,24.6)+.26,g=can(keep(group(scene,12,y,24.55)),'wood',0,D=>D.name?'The end of the line, and the start of supper.':'The last stop on the ticket. Nothing has called here since the storm.');shade(12,24.6,6.6,2.2,.6);box(g,0xd8c7a8,0,-.2,0,6.4,.4,2);box(g,0xefe0c2,0,.01,.88,6.4,.04,.24);decks.push([[[8.8,23.55],[15.2,23.55],[15.2,25.55],[8.8,25.55]],y])
 for(const s of [-1,1])box(g,C.wood,s*.95-1.6,.85,-.72,.1,1.7,.1);box(g,C.gold,-1.6,1.5,-.72,2.1,.54,.09);for(const s of [0,1])art(group(g,-1.6,1.5,-.72,s*pi),0,0,.05,2,.45,c=>{fill(c,'#193b46');caption(c,'HOME','#ffdf92')});k.bench(group(g,1.5,0,-.55),1.7,.48)}

 // ── Along the lanes ──
 // Lamps, close enough together that each one is in sight of the next.
 const lamps=[],post1=form(g=>k.mast(g))
 const lamp=(x,z,y=ground(x,z))=>{lamps.push([x,y,z]);trunks.push([x,z,.14]);taken.push([x,z,.6]);for(let i=0;i<4;i++)pane(group(scene,x,y,z,i*pi/2),0,2.8,.13,.26,.32,true)}
 land.lanes.forEach(({w,p},n)=>{if([4,5,8,9].includes(n))return;for(let i=n===1?14:9;i<p.length-3;i+=17){const q=p[i],r=p[i+1],l=hypot(r.x-q.x,r.z-q.z),s=i%2?1:-1,beside=d=>[q.x-(r.z-q.z)/l*s*(w/2+d),q.z+(r.x-q.x)/l*s*(w/2+d)];if(open(...beside(1.1),.2))lamp(...beside(.5))}})
 strew(post1,lamps.map(([x,y,z])=>[x,y,z]))
 // A fence follows the ground from point to point.
 function fence(...points){
  const g=keep(group(scene));let last
  for(let i=1;i<points.length;i++){const [a,b]=points[i-1],[c,d]=points[i],n=Math.round(hypot(c-a,d-b)/1.3);for(let j=i>1?1:0;j<=n;j++){const x=a+(c-a)*j/n,z=b+(d-b)*j/n,y=ground(x,z);box(g,C.cream,x,y+.4,z,.12,1,.12);if(last){for(const h of [.36,.7])rod(g,C.cream,[last[0],last[1]+h,last[2]],[x,y+h,z],.04);walls.push([[last[0],last[2]],[x,z],y])}last=[x,y,z]}}
 }
 fence([-19.4,30.5],[-19.4,28.3],[-14,28.6]);fence([-43.2,-7.2],[-42,-13]);fence([32,8.2],[38.6,3.6],[41.7,-2]);fence([-34,-38.6],[-41,-37],[-42,-27],[-36.6,-26.6])
 // Telegraph poles run beside the line, and the wires hang between them.
 const poles=[];{const wires=[];for(let i=6;i<n;i+=22){const {p}=rails[i],[a,b]=side[i],x=p.x-a*2.1,z=p.z-b*2.1;if(ground(x,z)>.8&&!(z>20&&z<32&&(abs(x+29)<11||abs(x-12)<5))&&!plots.some(([u,v,w,d])=>abs(x-u)<w+1.4&&abs(z-v)<d+1.4))poles.push([x,ground(x,z),z,atan2(a,b)+pi/2,1,1,i])}
 strew(form(g=>{cyl(g,C.wood,0,2.3,0,.07,4.6,.1,6);for(const y of [3.9,4.3]){box(g,C.wood,0,y,0,1.2,.08,.08);for(const x of [-.5,.5])cyl(g,C.cream,x,y+.1,0,.04,.12,.05,6)}}),poles.map(v=>v.slice(0,6)));for(const [x,,z] of poles)trunks.push([x,z,.15])
 poles.forEach((a,i)=>{const b=poles[(i+1)%poles.length];if((b[6]-a[6]+n)%n>23)return;for(const [h,o] of [[4.42,-.5],[4.42,.5],[4.02,-.5],[4.02,.5]])for(let j=0;j<7;j++){const at=t=>[a[0]+(b[0]-a[0])*t+cos(a[3])*o,a[1]+(b[1]-a[1])*t+h-.55*4*t*(1-t),a[2]+(b[2]-a[2])*t-sin(a[3])*o],p=at(j/7),q=at((j+1)/7);wires.push(...p,...q,p[0],p[1]+.025,p[2],...q,q[0],q[1]+.025,q[2],p[0],p[1]+.025,p[2])}})
 const m=mesh(scene,new T.BufferGeometry(wires),0x2a3340,0,0,0);m.material=new T.MeshBasicMaterial({color:0x2a3340,side:T.DoubleSide});m.raycast=()=>{};m.castShadow=false}
 // ── Trees ──
 const list={oak:[],pine:[],poplar:[],bush:[],rock:[]},plant=(kind,x,z,s,r=.5)=>{list[kind].push([x,ground(x,z)-.06,z,rnd()*6.3,s,s*between(.88,1.12),between(.86,1.1)]);taken.push([x,z,r]);if(kind!=='bush')trunks.push([x,z,({rock:.55,pine:.85,poplar:.7}[kind]||.3)*s])}
 // A wood grows denser towards its middle.
 const wood=(kinds,x,z,r,many,s=1)=>{for(let i=0;i<many;i++){const a=rnd()*2*pi,d=r*rnd()**.7,X=x+cos(a)*d,Z=z+sin(a)*d;if(open(X,Z,.9))plant(pick(kinds),X,Z,s*between(.8,1.3),1.1)}}
 for(let x=-19;x<-7;x+=3.6)for(const s of [-1,1]){const z=15.9-(x+19)*.42+s*2.7;if(open(x,z,.5))plant('poplar',x,z,between(.9,1.15),.8)}
 wood(['pine'],-38,-68,13,46);wood(['pine','pine','oak'],-22,-80,9,16);wood(['pine'],-58,-40,9,22);wood(['oak','oak','poplar'],-56,4,8,16);wood(['oak','bush'],-36,-16.5,5,4)
 wood(['oak','pine'],-55,30,9,20);wood(['oak'],-12,34,9,12);wood(['oak','poplar'],22,32,12,16);wood(['pine','oak'],55,18,8,20);wood(['pine'],57,-6,6,14);wood(['oak','bush'],14,-70,10,14,.9);wood(['oak','bush'],2,-44,5,6)
 wood(['oak','bush'],-38,8,6,7);wood(['oak','bush'],30,17,8,8);wood(['bush'],-6,24,12,12);wood(['bush','rock'],-20,-46,12,14);wood(['rock','bush'],-10,-66,16,18);wood(['rock'],0,-14,40,20,.8);wood(['bush'],15,-2,10,8)
 for(const k in list)strew(({oak,pine,poplar,bush,rock})[k],list[k])

 // A field of wheat beside the mill, and hay for the winter.
 {const stalks=[];for(let i=0;i<520;i++){const x=between(-41,-35.4),z=between(-36.6,-27.6);if(open(x,z,.2))stalks.push([x,ground(x,z)-.03,z,rnd()*6.3,between(.85,1.15),between(.8,1.15),between(.88,1.12)])}
 strew(form(g=>{for(let i=0;i<5;i++){const a=i*1.26,x=.13*cos(a),z=.13*sin(a);mesh(g,new T.ConeGeometry(.016,.8,3),0xc99a3c,x,.4,z).rotation.z=-.12*cos(a);const e=mesh(g,new T.ConeGeometry(.05,.24,4),0xe8bf5a,x*1.4,.84,z);e.rotation.z=-.2*cos(a)}}),stalks,{cast:false})}
 // Reeds along the river.
 {const list=[];for(let i=0;i<900&&list.length<150;i++){const x=between(-62,30),z=between(-22,-11),y=ground(x,z);if(y>.1&&y<.62&&!plots.some(([u,v,w,d])=>abs(x-u)<w+1.4&&abs(z-v)<d+1.4)&&abs(x+48)>3)list.push([x,y-.05,z,rnd()*6.3,between(.8,1.3)])}
 strew(form(g=>{for(let i=0;i<6;i++){const a=i*1.05,x=.16*cos(a),z=.16*sin(a);mesh(g,new T.ConeGeometry(.022,1.1,3),i%2?0x5d8f4a:0x7ba65a,x,.55,z).rotation.z=-.07*cos(a);if(i%2)cyl(g,0x7a4a2c,x*1.2,1,z,.035,.22,.035,5)}}),list,{cast:false})}
 // Small boats at anchor.
 const boats=[[17,-34,.6,C.red],[28,-39,2.2,C.blue],[33,-31,-.5,C.teal]].map(([x,z,a,c])=>{const g=keep(can(group(scene,x,0,z,a),'splash',.07,D=>D.name?'The paint is dry at last.':'Freshly painted on Thursday. It has not had the time to dry.'));g.userData.boat=true
  const h=group(g,0,-.18,0,-pi/2);k.hull(h,2.7,1.1,.74,[c,c,C.cream,c,C.oak,C.oak,0xd9a463]);for(const x of [-.75,-.1])box(h,C.oak,x,.62,0,.24,.05,.92);rod(h,C.wood,[.35,.5,0],[.35,3.1,0],.045);rod(h,C.wood,[.35,1.02,0],[-1.05,1.1,0],.032)
  k.sail(h,C.cream,.3,1.08,-1.3,1.85);k.sail(h,0xf6ecd6,.42,.98,.86,1.4,.1);rod(h,C.navy,[.35,3.02,0],[1.46,.84,0],.008);rod(h,C.navy,[.35,3.02,0],[-1.28,.8,0],.008);ball(h,C.gold,.35,3.14,0,.06);k.facets(h,C.red,[[[.33,3.06,0],[.33,2.9,0],[-.1,2.98,.03]],[[.33,2.9,0],[.33,3.06,0],[-.1,2.98,.03]]]);return g})
 const alive=life(k,land,{form,strew,open,trunks,taken,decks,plots,flues,built,shapes:{oak}})

 // ── Glass ──
 // It mirrors the sky by day. In the evening somebody turns on the light behind some of it.
 const shine=new T.MeshBasicMaterial();shine.look={name:'glass',lib:'uniform vec3 skyTop,skyLow;uniform float lights;',skin:`vec3 to=normalize(near),d=reflect(to,n);
base.rgb=mix(vec3(.05,.10,.15),mix(skyLow,skyTop,clamp(d.y*1.6+.3,0.,1.))*.8,.3+.5*pow(max(1.-abs(dot(to,n)),0.),2.));base.rgb=mix(base.rgb,vec3(1.,.66,.26)*(1.05+.4*st.y),lights*st.x);`}
 {const g=new T.BufferGeometry(glass.flatMap(v=>v.slice(0,3)),glass.flatMap(v=>v.slice(3,5))),m=new T.Mesh(g,shine);m.raycast=()=>{};scene.add(m)}
 land.common.lights=[0]
 for(const g of built)batch(T,[g],[])

 alive.pets.push(well,post.box,...boats)
 return {...alive,hat,porches,poles,strew,form,house,shapes:{oak,pine,poplar,bush,rock},open,taken,trunks,plots,walls,decks,wicket,glass,rails,side,over,pick,between,steep,windows,roof,pane,lamps,boats,post,cabin:{g:cabin,at:cabinDoor,y:.13,z:.06,w:.92,h:1.68},dome:{g:dome,at:domeDoor,y:.3,z:.1,w:1.28,h:2.1},built}
}
