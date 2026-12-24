// Where Pip can stand, how to get from one place to another, and what Pip looks like on the way.
const {sin,cos,abs,min,max,hypot,floor,ceil,PI:pi}=Math
const STEP=.46,HEAD=1.15,WIDE=.19
// The eight squares round a square: the four sides, then the corners.
const ACROSS=[1,-1,0,0,1,1,-1,-1],ALONG=[0,0,1,-1,1,-1,1,-1],gap=(u,v)=>Math.sqrt(u*u+v*v)
const wrap=a=>Math.atan2(sin(a),cos(a))
// A floor is a sheet of small squares. Each one lists what is solid above it, from how low to how high.
// `base` gives the height of the bare ground, or something far below where there is only water. `head` is how much room somebody needs above the feet.
export class Floor{
 constructor({x,z,w,d,cell,base,head=HEAD}){Object.assign(this,{x,z,cell,base,head,nx:ceil(w/cell),nz:ceil(d/cell),cells:new Map})}
 at(x,z){const i=floor((x-this.x)/this.cell),j=floor((z-this.z)/this.cell);return i<0||j<0||i>=this.nx||j>=this.nz?-1:j*this.nx+i}
 // `shape` is a round-cornered outline seen from above. `when` can switch the thing off for as long as it is away.
 // Something `thin` stops the feet but not the view.
 solid(shape,lo,hi,when,thin){
  const {x,z,cell}=this,hull=around(shape);let a=Infinity,b=-a,c=a,d=-a
  for(const [u,v] of hull){a=min(a,u);b=max(b,u);c=min(c,v);d=max(d,v)}
  if(b-a<.2&&d-c<.2&&hi-lo<.45)return
  // A post hides nobody, so the camera does not come closer for it.
  if(b-a<.3&&d-c<.3)thin=true
  const edges=hull.map((p,i)=>{const q=hull[(i+1)%hull.length],l=hypot(q[0]-p[0],q[1]-p[1])||1;return [(q[1]-p[1])/l,(p[0]-q[0])/l,p]})
  for(let j=max(0,floor((c-WIDE-z)/cell));j<=min(this.nz-1,(d+WIDE-z)/cell);j++)for(let i=max(0,floor((a-WIDE-x)/cell));i<=min(this.nx-1,(b+WIDE-x)/cell);i++){
   const X=x+(i+.5)*cell,Z=z+(j+.5)*cell;if(edges.some(([m,n,p])=>(X-p[0])*m+(Z-p[1])*n>WIDE))continue
   const k=j*this.nx+i,list=this.cells.get(k)
   if(list)list.push([lo,hi,when,thin]);else this.cells.set(k,[[lo,hi,when,thin]])
  }
 }
 // The space a mesh takes up. Boxes, balls and tins count as a whole, anything else triangle by triangle.
 mesh(m,when){
  const {position:p}=m.geometry.attributes,{index}=m.geometry,v=this.v??=m.position.clone(),all=[]
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);all.push([v.x,v.z,v.y])}
  const put=list=>{let lo=Infinity,hi=-lo;for(const q of list){lo=min(lo,q[2]);hi=max(hi,q[2])}this.solid(list,lo,hi,when)}
  if(m.geometry.whole)return put(all)
  const at=i=>all[index?index.array[i]:i];for(let i=0;i<(index||p).count;i+=3)put([at(i),at(i+1),at(i+2)])
 }
 // Everything solid that belongs to a room. What can go away stops nobody while it is gone, and `skip` leaves things out.
 furnish(root,skip){
  root.updateWorldMatrix(true,true)
  root.traverse(m=>{
   // Glass and light stop nobody. Neither do the unseen boxes that catch taps, nor the merged copy of what is counted already.
   if(!m.isMesh||m.material.transparent||m.layers.mask&2&&!m.userData.baked||!m.userData.baked&&m.geometry.attributes.color||!m.geometry.attributes.position)return
   let loose;for(let o=m;o&&o!==root;o=o.parent){if(skip?.(o))return;if(o.userData.own)loose=o}
   this.mesh(m,loose&&(()=>shown(loose)))
  })
 }
 // How high the feet are here for somebody who comes from height `y`, or null where there is no room.
 // Nobody steps down further than they could climb back up, so there is no place that lets Pip in but not out.
 stand(x,z,y,drop=STEP){const k=this.at(x,z);return k<0?null:this.on(k,this.base(x,z),y,drop)}
 on(k,b,y,drop=STEP){
  // Something exactly one step high counts both ways, however the numbers are rounded.
  const list=this.cells.get(k),top=y+STEP+1e-4,low=y-drop-1e-4;if(!list)return b<=top&&b>=low?b:null
  let best=null
  for(let i=-1;i<list.length;i++){
   // The bare ground first, then the top of each thing that is there.
   const own=i<0?null:list[i],h=own?own[1]:b;if(h>top||h<low||best!==null&&h<=best||own?.[2]&&!own[2]())continue
   let free=true;for(const s of list)if(s[0]<h+this.head&&s[1]>h+.05&&(!s[2]||s[2]())){free=false;break}
   if(free)best=h
  }
  return best
 }
 // The same for one step of somebody on their way from [u,v]. A plan judges every square by the ground in its middle.
 // Right here it can lie a little higher or lower, and a step that the plan counts on has to work all the same.
 tread(u,v,x,z,y){
  const h=this.stand(x,z,y),k=this.at(x,z);if(h!==null||k<0)return h
  const {cell}=this,mid=(x,z)=>this.base(this.x+(floor((x-this.x)/cell)+.5)*cell,this.z+(floor((z-this.z)/cell)+.5)*cell),b=this.base(x,z),m=mid(x,z);if(abs(b-m)>.15)return null
  const to=this.on(k,m,abs(y-this.base(u,v))<.01?mid(u,v):y);return to===m?b:to
 }
 // The closest place to stand, searched for in rings.
 nearest(x,z,y,drop=2.5,far=5){
  for(let r=0;r<far;r+=this.cell)for(let i=0,n=r?ceil(6*r/this.cell):1;i<n;i++){const a=i/n*2*pi,X=x+sin(a)*r,Z=z+cos(a)*r,h=this.stand(X,Z,y,drop);if(h!==null)return [X,Z,h]}
  return [x,z,y]
 }
 // Whether one can walk straight from a to b. Nobody keeps to a line exactly, so it has to be free a little to the left and to the right of it.
 straight(a,b,y){
  const u=b[0]-a[0],v=b[1]-a[1],l=gap(u,v)||1,p=v/l*.06,q=-u/l*.06
  return this.line([a[0]+p,a[1]+q],[b[0]+p,b[1]+q],y)!==null&&this.line([a[0]-p,a[1]-q],[b[0]-p,b[1]-q],y)!==null
 }
 // Looks at every square on a line and returns the height at its end, or null.
 line(a,b,y){
  const {cell}=this,u=b[0]-a[0],v=b[1]-a[1],side=(p,o,d)=>{const at=(p-o)/cell,i=floor(at);return [abs(floor((p+d-o)/cell)-i),d?abs(((d>0?i+1:i)-at)*cell/d):9,d?abs(cell/d):9]}
  let [m,s,p]=side(a[0],this.x,u),[n,t,q]=side(a[1],this.z,v)
  for(m+=n;m-->0&&y!==null;){let w;if(s<t){w=s;s+=p}else{w=t;t+=q}const mid=(w+min(s,t,1))/2;y=this.stand(a[0]+u*mid,a[1]+v*mid,y)}
  return y===null?null:this.stand(b[0],b[1],y)
 }
 // How far above the feet the head can be here, `top` at most. Under a branch or a shelf one ducks.
 over(x,z,y,top){let best=top;for(const [lo,,when] of this.cells.get(this.at(x,z))||[])if(lo>y+this.head-.01&&lo-y-.16<best&&(!when||when()))best=max(1,lo-y-.16);return best}
 // How far one can see along a line before something solid is in the way.
 sight(from,way,far){
  for(let t=.3;t<far;t+=.18){const x=from.x+way.x*t,y=from.y+way.y*t,z=from.z+way.z*t,list=this.cells.get(this.at(x,z));if(this.base(x,z)>y-.12||list?.some(([lo,hi,when,thin])=>!thin&&y>lo-.1&&y<hi+.1&&hi-lo>.5&&(!when||when())))return max(.6,t-.3)}
  return far
 }
 // The way to within `near` of a point: a list of corners, or null. Lanes are easier walking than grass.
 // It looks at tens of thousands of squares, so nothing in here makes a list for each of them.
 // The middle of the right square can be this far from the point itself. Asked to come closer, it would look at the whole island in vain.
 route(a,b,y,near=.3,ease){
  const {nx,cell}=this;near=max(near,cell*.71)
  const n=nx*this.nz,start=this.at(...a),mid=k=>[this.x+(k%nx+.5)*cell,this.z+(floor(k/nx)+.5)*cell],{cost,from,tall,done}=this.maze??={cost:new Float32Array(n),from:new Int32Array(n),tall:new Float32Array(n),done:new Uint8Array(n)}
  cost.fill(Infinity);done.fill(0);cost[start]=0;from[start]=-1;tall[start]=y
  // The bare ground in the middle of a square, and how easy it is to walk on, are worked out once.
  const low=this.low??=new Float32Array(n).fill(NaN);if(this.ease!==ease){this.ease=ease;this.easy=new Float32Array(n)}
  const {easy}=this
  // What is still to be looked at waits in rows, by how long the whole way would be through there.
  const rows=[[start]];let row=0,best=start,least=Infinity
  while(row<rows.length){
   const k=rows[row]?.pop();if(k===undefined){row++;continue}
   if(done[k])continue;done[k]=1
   const i=k%nx,px=this.x+(i+.5)*cell,pz=this.z+((k-i)/nx+.5)*cell,left=gap(px-b[0],pz-b[1]);if(left<least){least=left;best=k}
   if(left<=near)break
   // A slanting step needs both sides free, and no higher or lower than one could step from there. Where they are not, one can still squeeze through, but would sooner walk a little further.
   const side=[NaN,NaN,NaN,NaN]
   for(let d=0;d<8;d++){
    const u=ACROSS[d],v=ALONG[d],m=k+u+v*nx;if(i+u<0||i+u>=nx||m<0||m>=n)continue
    const x=px+u*cell,z=pz+v*cell;if(low[m]!==low[m])low[m]=this.base(x,z)
    const h=this.on(m,low[m],tall[k]);if(h===null)continue
    if(d<4)side[d]=h
    if(done[m])continue
    const c=cost[k]+gap(u,v)*cell*(ease?easy[m]||=ease(x,z):1)+(d<4||abs(side[u>0?0:1]-h)<=STEP&&abs(side[v>0?2:3]-h)<=STEP?0:1.5)
    if(c<cost[m]-1e-4){cost[m]=c;from[m]=k;tall[m]=h;const f=floor((c+gap(x-b[0],z-b[1]))*8);(rows[f]??=[]).push(m);row=min(row,f)}
   }
  }
  // Cut the corners that do not need turning.
  const path=[];for(let k=best;k>=0;k=from[k])path.push([...mid(k),tall[k]]);path.reverse()
  const out=[];let i=0
  while(i<path.length-1){let j=min(path.length-1,i+40);while(j>i+1&&!this.straight(path[i],path[j],path[i][2]))j--;out.push(path[j]);i=j}
  // It starts in the middle of the cell the feet are in: only from there is the first line known to be free.
  return {path:out.length?[path[0],...out]:out,left:least}
 }
}
const shown=o=>!o||o.visible&&shown(o.parent)
// The outline round a handful of points, seen from above.
function around(points){
 const p=points.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),turn=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),half=list=>{const h=[];for(const q of list){while(h.length>1&&turn(h.at(-2),h.at(-1),q)<=1e-9)h.pop();h.push(q)}h.pop();return h}
 const hull=[...half(p),...half(p.reverse())];return hull.length?hull:[points[0]]
}

// ── Pip ────────────────────────────────────────────────────────────
// An orange coat, boots, a satchel and a scarf that is slightly too long.
export function traveller({group,cyl,ball,box,c:C}){
 const COAT=0xe8742c,SKIN=0xe9b48c,HAIR=0x3b2a26
 const pip=group(),body=group(pip),legs=[-1,1].map(s=>{const g=group(pip,s*.1,.3,0);cyl(g,0x3a4a63,0,-.1,0,.065,.26,.07,8);ball(g,C.navy,0,-.235,.035,.085,.07,.13);return g})
 cyl(body,COAT,0,.53,0,.17,.56,.3,12);cyl(body,0xc85a1c,0,.262,0,.3,.05,.31,12);ball(body,COAT,0,.8,0,.175,.08,.165)
 for(const y of [.68,.54,.4])ball(body,C.gold,0,y,.205+(.68-y)*.24,.024)
 const arms=[-1,1].map(s=>{const g=group(body,s*.2,.76,0);const a=cyl(g,COAT,s*.045,-.15,0,.06,.34,.085,8);a.rotation.z=s*.26;ball(g,SKIN,s*.1,-.335,.01,.062);return g})
 const bag=group(body,-.27,.42,-.03);box(bag,C.wood,0,0,0,.13,.24,.3);box(bag,C.oak,-.012,.06,0,.13,.13,.32);ball(bag,C.gold,-.08,.02,0,.022)
 {const s=box(body,C.wood,.0,.62,.155,.05,.52,.035);s.rotation.z=.86;s.rotation.x=-.18;const t=box(body,C.wood,.0,.62,-.165,.05,.52,.035);t.rotation.z=-.86;t.rotation.x=.16}
 const head=group(body,0,.86,0)
 ball(head,SKIN,0,.2,0,.205,.21,.2);ball(head,HAIR,0,.27,-.035,.222,.185,.215);for(const [x,y,z,r] of [[-.12,.33,.12,.085],[0,.365,.135,.09],[.12,.34,.11,.08],[.02,.46,-.02,.07]])ball(head,HAIR,x,y,z,r)
 for(const s of [-1,1])ball(head,SKIN,s*.2,.18,0,.045);ball(head,0xe0a27c,0,.165,.2,.03)
 const eyes=[-1,1].map(s=>ball(head,C.navy,s*.08,.205,.182,.026,.034,.02))
 const scarf=group(body,0,.85,0);cyl(scarf,C.cream,0,.0,0,.15,.1,.18,12);ball(scarf,C.cream,.09,-.02,.13,.06)
 const tail=[0,1,2].map(i=>{const g=group(scarf,0,0,0);box(g,i%2?C.red:C.cream,0,0,-.095,.12,.035,.2);return g});tail[0].position.set(.1,.0,-.12);tail[1].position.set(0,0,-.19);tail[2].position.set(0,0,-.19);tail[0].add(tail[1]);tail[1].add(tail[2])
 let phase=0,speed=0,blink=0,lean=0
 // `v` is how fast Pip is going, `look` which way the head turns, both this frame.
 function move(dt,now,v,look=0,still){
  speed+=(v-speed)*min(1,dt*10);phase+=speed*dt*3.1
  const k=min(1,speed/3.4),run=max(0,min(1,(speed-3.8)/2.4)),s=sin(phase),c=cos(phase)
  legs.forEach((g,i)=>{const t=i?-1:1;g.rotation.x=-t*s*(.62+.3*run)*k;g.position.y=.3+max(0,t*c)*(.07+.05*run)*k})
  arms.forEach((g,i)=>{const t=i?1:-1;g.rotation.x=-t*s*(.5+.45*run)*k-.55*run;g.rotation.z=(i?1:-1)*(.02+.14*run)})
  body.position.y=abs(c)*(.035+.035*run)*k+(still?0:.008*sin(now*.0021)*(1-k));lean+=((.05+.17*run)*k-lean)*min(1,dt*8);body.rotation.x=lean;body.rotation.y=s*.09*k;body.rotation.z=c*.025*k
  head.rotation.y+=(look-head.rotation.y)*min(1,dt*7);head.rotation.x=-lean*.8
  tail.forEach((g,i)=>{const hang=still?-1.25:-1.3+min(1.15,speed*.24)+sin(now*(.0016+.004*k)-i*.8)*(.06+.1*k);g.rotation.x=i?(hang+.4)*-.12+sin(now*.006*k-i)*.12*k:-hang*-1;if(!i)g.rotation.y=sin(now*.003)*.12*k})
  if(!still){const t=now%4300;blink=t<130?.12:1;for(const e of eyes)e.scale.y=.034*blink}
  return {step:floor(phase/pi),speed}
 }
 return {pip,move,body,crown:head}
}

// ── On foot ────────────────────────────────────────────────────────
// Pip goes where the keys, the stick or a tap point, slides along walls, and the camera comes along behind.
// `az` is the side the camera stands on, as everywhere in the game: at 0 it looks towards -z.
// `eyes` is how high Pip's own eyes are while the game is seen through them, and 0 while it is not. Then `head` is where
// they are, and `az` and `pitch` say which way they look: as if the camera stood just behind them.
export function stroll(k){
 const {T,reduce,sound}=k,V=T.Vector3,{pip,move,body,crown}=traveller(k),keys=new Set,stick=[0,0],head=new V,back=new V
 pip.traverse(o=>{o.keep=true})
 const me={figure:pip,crown,keys,stick,at:new V,yaw:0,foot:0,floor:null,az:0,pitch:.3,far:6.4,near:6.4,tight:0,head,pace:0,run:false,fast:4.6,glance:null,seat:null,quiet:false,waits:()=>false,landed:null,eyes:0,aim:null}
 let speed=0,path=[],then=null,later=null,again=null,stuck=0,least=99,steps=0,near=me.far,looked=-1e9,turned=null,sweep=0,nod=0,since=0,tall=0,rush=0
 // Put Pip somewhere at once. `y` is about how high the ground is there.
 me.put=(floor,x,z,yaw=me.yaw,y=max(-1,floor.base(x,z))+.4)=>{
  const [X,Z,h]=floor.nearest(x,z,y);Object.assign(me,{floor,yaw,foot:h});me.at.set(X,h,Z);speed=0;path=[];then=later=null;me.quiet=false;me.seat=null;near=me.far;tall=0;pip.position.copy(me.at);pip.rotation.y=yaw
 }
 // What comes at the end of a walk waits for as long as somebody is talking. If that has led somewhere else, it is forgotten.
 const finish=()=>{const f=then;then=null;if(f&&me.waits())later=f;else f?.()}
 // Walk to within `close` of a point, then do something. `after.at` is what there is to see. False when there is no way there, and 'part' when it ends short of it. A `quiet` walk goes through no doors, not even with the last of its swing.
 me.walk=(x,z,after,close=.3,ease,quiet,tries=2)=>{
  const {path:p,left}=me.floor.route([me.at.x,me.at.z],[x,z],me.foot,close,ease)
  // Where there is no way all through, nobody goes far round to be only a little nearer.
  if(left>close+.7){let [a,b]=[me.at.x,me.at.z],long=0;for(const [u,v] of p){long+=hypot(u-a,v-b);[a,b]=[u,v]}const off=hypot(x-me.at.x,z-me.at.z);if(left>.8*off||off-left<long*.35)return false}
  path=p;then=after||null;later=null;me.quiet=!!quiet;stuck=0;least=99;since=looked;again=tries&&(()=>me.walk(x,z,after,close,ease,quiet,tries-1))
  if(reduce){
   const q=p.at(-1),[a,b]=p.at(-2)||[me.at.x,me.at.z],long=q&&hypot(q[0]-me.at.x,q[1]-me.at.z)>5
   // After a long way the camera would have come round behind Pip.
   if(q){me.seat=null;if(hypot(q[0]-a,q[1]-b)>.05)me.yaw=Math.atan2(q[0]-a,q[1]-b);me.at.set(q[0],q[2],q[1]);me.foot=q[2];if(long||me.eyes)me.az=me.yaw+pi}
   path=[];if(q)me.landed?.();finish()
  }
  return left>close+.7?'part':true
 }
 me.halt=()=>{path=[];then=later=null;me.quiet=false;stick[0]=stick[1]=0;keys.clear()}
 // Whether somebody has looked about since that walk began.
 me.looked=()=>looked!==since
 // Whether Pip is on the way somewhere by themself.
 me.led=()=>path.length>0
 me.busy=()=>path.length>0||keys.size>0||hypot(...stick)>.12||speed>.05
 me.look=(x,y,now)=>{me.az-=x;me.pitch=max(me.eyes?-1.15:-.12,min(1.15,me.pitch+y));looked=now;if(me.eyes)sweep=nod=0}
 // The camera goes behind Pip, or round to the front of somebody who has just come out of a door.
 me.behind=(turn=pi)=>{me.az=me.yaw+(me.eyes?pi:turn);looked=-1e9;sweep=nod=0;me.tight=0;if(me.eyes)me.pitch=.05}
 // With a wall at Pip's back the camera stands on the nearest side that has room for it.
 me.clear=()=>{const {x,y,z}=me.at,from=me.az;head.set(x,y+1.25,z);for(let i=0;i<13;i++){me.az=from+(i%2?.5:-.5)*ceil(i/2);if(room(me.az)>=min(5.4,me.far))return}me.az=from}
 const room=a=>{back.set(sin(a)*cos(me.pitch),sin(me.pitch),cos(a)*cos(me.pitch));return me.floor.sight(head,back,me.far)}
 // Bring the camera round by an angle.
 me.swing=a=>{if(reduce)me.az+=a;else sweep+=a}
 // Pip turns to a point. Through Pip's own eyes that is a look at it. `y` says how high it is, and `off` how far above or below the middle of the picture it may stay.
 me.face=(x,z,y,off=0)=>{
  const to=Math.atan2(x-me.at.x,z-me.at.z)
  if(me.eyes){me.aim=[x,z];sweep=wrap(to+pi-me.az);const by=y===undefined?.05:Math.atan2(me.at.y+me.eyes-y,hypot(x-me.at.x,z-me.at.z));nod=(by<0?max(-.42,min(0,by+off)):min(.55,max(0,by-off)))-me.pitch}
  else if(reduce)me.yaw=to
  else turned=to
 }
 // One moment of walking. `held` keeps the feet still while something is being looked at. Returns whether anything moved.
 me.step=(dt,now,az,held,follow)=>{
  if(later&&!me.waits()){const f=later;later=null;if(!held)f()}
  const {at,floor}=me;let x=0,y=0,dx=0,dz=0,want=0,left=9
  if(!held){x=stick[0]+keys.has('right')-keys.has('left');y=stick[1]+keys.has('down')-keys.has('up')}
  const amount=min(1,hypot(x,y))
  if(amount>.12){path=[];then=later=null;me.quiet=false;dx=cos(az)*x+sin(az)*y;dz=cos(az)*y-sin(az)*x;const l=hypot(dx,dz);dx/=l;dz/=l;want=amount*me.fast*(me.run?1.6:1)}
  else if(path.length||then){
   // A corner may be cut only where the next one can be walked to in a straight line.
   while(path.length&&(left=hypot(path[0][0]-at.x,path[0][1]-at.z))<(path[1]?.3:.03)&&(!path[1]||left<.06||floor.straight([at.x,at.z],path[1],me.foot))){path.shift();least=99}
   if(left<least-.02){least=left;stuck=0}
   if(path.length){dx=(path[0][0]-at.x)/left;dz=(path[0][1]-at.z)/left;const all=path.length>1?9:left;want=min(me.fast*(path.length>3?1.35:1.1),all*5+.7)}
   else finish()
  }
  speed+=(want-speed)*min(1,dt*(want>speed?9:14));if(speed<.03&&!want)speed=0
  let way=min(speed*dt,path.length?left:9),gone=0
  // Somebody may have come to stand just where Pip is. The first step then leads to the nearest free place.
  if(want>.05&&floor.stand(at.x,at.z,me.foot)===null){const [x,z,h]=floor.nearest(at.x,at.z,me.foot,STEP,2);at.x=x;at.z=z;me.foot=h}
  if(want>.05){turned=null;me.yaw+=wrap(Math.atan2(dx,dz)-me.yaw)*min(1,dt*12)}
  else if(turned!==null){const by=wrap(turned-me.yaw);me.yaw+=by*min(1,dt*11);if(abs(by)<.02)turned=null}
  for(const n=ceil(way/.11),part=way/n;gone<n&&want;gone++){
   // Where the way is blocked, the feet find the nearest direction that is free.
   const a=[0,.35,-.35,.7,-.7,1.05,-1.05,1.35,-1.35].find(a=>{const c=cos(a),s=sin(a),X=at.x+(dx*c+dz*s)*part*c,Z=at.z+(dz*c-dx*s)*part*c,h=floor.tread(at.x,at.z,X,Z,me.foot);if(h===null)return false;at.x=X;at.z=Z;me.foot=h;return true})
   if(a===undefined){speed*=.4;break}
  }
  // Whoever has not come any closer for a while is stuck, however fast the legs go. Then the way is looked for again from here.
  if(path.length&&(stuck+=dt)>.6&&!(again&&again())){path=[];finish()}
  const drop=me.foot-at.y;at.y=abs(drop)<.004?me.foot:at.y+drop*min(1,dt*13)
  pip.position.copy(at);pip.rotation.y=me.yaw
  const g=me.glance,turn=g?max(-1.1,min(1.1,wrap(Math.atan2(g.x-at.x,g.z-at.z)-me.yaw))):0,{step}=move(dt,now,speed,abs(turn)<1.1?turn:0,reduce)
  // Sitting down is only a pose. `seat` says where: x, the top of the seat, z, which way to look and how far to lean. The first step gets Pip up.
  if(me.seat&&want>.05)me.seat=null
  if(me.seat){const [x,y,z,turn,tip]=me.seat();pip.position.set(x,y-.24,z);pip.rotation.y=turn;body.rotation.x=tip;for(const leg of pip.children.slice(1,3))leg.rotation.x=-1.45}
  if(step!==steps){steps=step;if(speed>1)sound?.(step,at)}
  let still=!speed&&abs(drop)<.004&&turned===null;me.pace=speed
  if(me.eyes){
   // The view turns the way the feet are led, unless somebody has looked about meanwhile. By itself it gathers speed gently and never whirls round, or it would make people dizzy.
   // Not far from what the walk is for it stays on that, also on the way round to its front.
   const goal=then?.at,to=goal&&[goal.x-at.x,goal.z-at.z],led=path.length&&want&&looked===since&&(to&&hypot(...to)<6?to:left>.3?[dx,dz]:path[1]&&[path[1][0]-at.x,path[1][1]-at.z])
   const turn=led?wrap(Math.atan2(...led)+pi-me.az)*3.2:0,all=hypot(sweep,nod);rush=turn||all?min(4,rush+dt*26):0
   if(led){sweep=0;me.az+=max(-rush,min(rush,turn))*dt;me.pitch+=(.06-me.pitch)*min(1,dt*2)}
   else if(want&&now-looked>700)me.pitch+=(.06-me.pitch)*min(1,dt*1.2)
   if(sweep||nod){const by=reduce||!follow||all<.003?1:min(1,dt*min(7,rush/all));me.az+=sweep*by;sweep*=1-by;me.pitch+=nod*by;nod*=1-by;still=false}
   // Whoever stands still faces what they see.
   if(want<.05)me.yaw=wrap(me.az+pi)
   const {x,y,z}=me.seat?pip.position:at,up=me.seat?1:min(floor.over(x,z,me.foot,me.eyes),floor.over(x+dx*.4,z+dz*.4,me.foot,me.eyes)),by=tall&&follow&&abs(up-tall)>.004?min(1,dt*9):1
   if(by<1)still=false
   tall+=(up-tall)*by;head.set(x,y+tall,z);return !still
  }
  if(follow){
   if(sweep){const by=abs(sweep)<.004?sweep:sweep*min(1,dt*9);me.az+=by;sweep-=by;looked=now;still=false}
   const {x,y,z}=me.seat?pip.position:at,least=min(3.7,me.far);head.set(x,y+1.25,z)
   // The camera swings round behind by itself, but never while somebody is using it to look around, and not into a wall.
   if(speed>.4&&now-looked>800){const by=sin(wrap(me.yaw+pi-me.az))*dt*min(1.5,speed*.32);if(room(me.az+by+(by<0?-.1:.1))>=least||room(me.az)<least)me.az+=by;me.pitch+=(.27-me.pitch)*min(1,dt*.7)}
   // Otherwise a wall in the way brings it closer, but never so close that Pip fills the picture. The rest of the wall is seen through.
   const seen=room(me.az),free=max(least,seen),gap=free-near,tight=(seen<least?1:0)-me.tight;me.tight+=abs(tight)<.01?tight:tight*min(1,reduce?1:dt*7);if(tight)still=false
   near+=gap*min(1,reduce?1:dt*(gap<0?16:2.4));if(abs(gap)>.02)still=false
   me.near=near
  }
  return !still
 }
 return me
}
