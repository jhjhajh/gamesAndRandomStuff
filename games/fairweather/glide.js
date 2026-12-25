// The small yellow umbrella: how Pip steps off an edge and glides, how warm air carries them up, and how they come down again.
// `stroll` only knows about feet. What it gives back is wrapped in here, so for everybody else there is still one Pip who can `walk` to a place,
// and whether that goes over a path or through the air is Pip's business.
import {flight,clear} from './flight.js'
import {glider,umbrella} from './folk.js'
import {FAR,slates} from './valley.js'
const {sin,cos,abs,min,max,hypot,atan2,ceil,PI:pi}=Math,wrap=a=>atan2(sin(a),cos(a)),clamp=(v,a,b)=>max(a,min(b,v))
// Forward and down in a second. What can be reached depends on nothing but their ratio, which is `FAR`. `EASY` is for whoever just hangs there.
const FAST=7,SINK=FAST/FAR,EASY=4.2,RISE=4.8,STEEP=3.3
// How far from the edge of the world the wind turns people round.
const RIM=6

// `world` is the open air, `can()` tells the colour of Pip's umbrella, if there is one, and `heard` is told what there is to hear: `open`, `shut`, `down`, `sea`, `ice`, `held` for whoever hangs in warm air, and `there` for whoever was put somewhere at once.
export function glide(k,me,{world,can,heard}){
 const {T,scene,reduce}=k,V=T.Vector3,{walk,step,halt,busy,led,put,look,at}=me,{floor}=world,figure=k.folk.all.find(f=>f.group===me.figure),brolly=glider(figure,k);figure.still=!!reduce
 // Through Pip's own eyes another one is held over the camera, so that its rim comes into the picture and leans with Pip.
 const over=k.group(scene);over.rotation.order='YXZ';over.visible=false
 // In the air it is a little larger than on Pip's back. From where the camera is, one of its own size would hardly be seen.
 let cloth='';const own=.62,dress=colour=>{cloth=colour;for(const [g,open,size,turn] of [[brolly.closed,false,own,2.1],[brolly.open,true,own*1.35,-1.2],[over,true,1,.4]]){g.remove(...g.children);umbrella(k,g,{colour,open,size}).group.rotation.y=turn}}
 // `trail` has the places where Pip last left the ground, and the warm slates they hung over, the latest first.
 // `calm` is false for as long as somebody still pushes who has been put somewhere else meanwhile. That push has had its answer.
 let wing=null,trip=null,looked=-1e9,push=0,trail=[],calm=true
 const set=w=>{wing=me.wing=w;me.pace=0}
 set(null);me.air=0

 // ── The room there is ──
 const real=s=>!s[2]||s[2](),things=(x,z)=>floor.cells.get(floor.at(x,z))||[],bare=(x,z)=>max(world.ground(x,z),world.water(x,z)??-99)
 // What one comes down on from height `y`: the ground, the water, or the top of something that stands there.
 const under=(x,z,y)=>{let best=bare(x,z);for(const s of things(x,z))if(s[1]<=y&&s[1]>best&&real(s))best=s[1];return best}
 const free=(x,y,z)=>bare(x,z)<y+.04&&!things(x,z).some(s=>s[0]<y+1.2&&s[1]>y+.2&&real(s))
 // Plans keep a little more distance.
 const roomy=(x,y,z)=>free(x,y-.2,z),air={free:roomy},warm=()=>world.lifts.filter(l=>l.on),gone=l=>hypot(at.x-l.x,at.z-l.z)
 const inside=(l,r=l.r)=>gone(l)<r&&at.y>l.low-1.2&&at.y<l.top+.3
 // The place to stand that is closest to a point. Where one could stand at several heights it is the one nearest to `y`, or the lowest.
 function perch(x,z,y=-99,far=4){
  for(let r=0;r<=far;r+=.5)for(let i=0,n=r?ceil(r*9):1;i<n;i++){
   const X=x+sin(i/n*2*pi)*r,Z=z+cos(i/n*2*pi)*r,all=[bare(X,Z),...things(X,Z).filter(real).map(s=>s[1])].map(h=>floor.stand(X,Z,h+.05,.3)).filter(h=>h!==null)
   if(all.length)return [X,all.sort((a,b)=>abs(a-y)-abs(b-y))[0],Z]
  }
 }

 // ── Ways through the air ──
 // From where on foot, and then which way through the air. The last search for a way has been everywhere one can walk to, so it only takes
 // the places where the ground ends, and of those the ones that make the shortest way of it. `to` is a point or a column.
 function leap(to){
  const {maze:{cost,tall,done},low,nx,nz,cell}=floor,lifts=warm(),list=[],top=l=>[l.x,l.top,l.z]
  const long=(a,legs)=>{let sum=0;for(const b of legs){sum+=hypot(b[0]-a[0],b[2]-a[2]);a=b}return sum}
  const aims=[{to,legs:[to.top===undefined?to:top(to)]},...lifts.filter(l=>l!==to).map(l=>{const rest=flight(top(l),to,lifts,air);return rest&&{to:l,legs:[top(l),...rest]}}).filter(Boolean)]
  for(const a of aims){a.at=a.legs[0];a.more=long(a.at,a.legs);a.wide=a.to.top===undefined?0:a.to.r;a.low=a.wide?a.to.low:a.at[1]-.2}
  for(let j=1;j<nz;j+=2)for(let i=1;i<nx;i+=2){
   const n=j*nx+i;if(!done[n])continue
   const x=floor.x+(i+.5)*cell,z=floor.z+(j+.5)*cell,y=tall[n]
   for(const a of aims){
    const X=a.at[0]-x,Z=a.at[2]-z,d=hypot(X,Z),far=cost[n]/me.fast+(d+a.more)/FAST
    // Whoever can walk into warm air needs no edge.
    if(a.wide&&d<a.wide*.6&&y>a.low-1&&y<a.at[1]-1){list.push([far,x,y,z,a.legs,0]);continue}
    if(y-max(0,d-a.wide)/FAR<=a.low||d<1.6)continue
    const u=X/d,v=Z/d,m=floor.at(x+u*1.5,z+v*1.5);if(m<0||low[m]>y-.8)continue
    list.push([far,x,y,z,a.legs,a.wide,u,v])
   }
  }
  let tries=0;const missed=[]
  for(const [far,x,y,z,legs,wide,u,v] of list.sort((a,b)=>a[0]-b[0])){
   if(u===undefined)return {x,z,legs,far}
   if(missed.some(([a,b,l])=>l===legs&&hypot(a-x,b-z)<.8))continue
   if([.3,.6,.9].every(t=>free(x+u*t,y+.1,z+v*t))&&clear([x,y,z],legs[0],roomy,wide))return {x,z,legs,far}
   if(++tries>260)return
   missed.push([x,z,legs])
  }
 }
 // Where somebody comes to stand who steps off at a point and glides straight on: the place, how far that is through the air, and whether it goes through water.
 function off(x,y,z,u,v){
  let t=.3;while(t<200&&free(x+u*t,y+.1-max(0,t-1)/FAR,z+v*t)&&!outside(x+u*t,z+v*t))t+=.4
  if(t<1.6)return
  const X=x+u*t,Z=z+v*t,Y=y-t/FAR,wet=afloat(X,Z,Y+.6),[a,b,h]=wet?shore(X,Z):[X,Z,floor.stand(X,Z,Y+.4,.8)];return h===null?undefined:{a,b,h,t,wet,end:[X,Y,Z]}
 }
 // Whether the last search for a way that went everywhere had more to walk on than a rock.
 const large=()=>floor.maze.done.reduce((sum,d)=>sum+d,0)>=600
 // The top of a rock, with hardly anything to walk on round it. Afterwards `floor.maze` has the ways from there.
 const lone=([x,y,z])=>{if(floor.stand(x,z,y+.6,1.6)===null)return false;floor.route([x,z],[1e4,1e4],y,.3);return !large()}
 // Where nothing leads straight to a place, one glides down to somewhere that it can be walked to from. From every edge one looks round in all directions.
 function hop(to){
  const {maze:{cost,tall,done},low,nx,nz,cell}=floor,edges=[],mid=n=>[floor.x+(n%nx+.5)*cell,floor.z+((n/nx|0)+.5)*cell];let best=null
  for(let j=1;j<nz;j++)for(let i=1;i<nx;i++){
   const n=j*nx+i;if(!done[n])continue
   const [x,z]=mid(n),y=tall[n]
   for(let a=0;a<16;a++){const u=sin(a*pi/8),v=cos(a*pi/8),m=floor.at(x+u*1.5,z+v*1.5);if(m>=0&&!(low[m]>y-.8))edges.push([cost[n]/me.fast,x,y,z,u,v])}
  }
  // Now from the goal to everywhere, which is just as far as the other way round. Round a goal on a rock there is nothing to walk on, and the straight ways have been tried.
  if(lone(to))return
  const every=ceil(edges.length/2400)
  for(const [near,x,y,z,u,v] of edges.sort((a,b)=>a[0]-b[0]).filter((_,i)=>i%every===0)){
   if(best&&near>best.far)break
   const o=off(x,y,z,u,v),n=o?floor.at(o.a,o.b):-1;if(n<0||!done[n]||abs(tall[n]-o.h)>.5)continue
   // Nobody goes into the water where there is another way.
   const far=near+o.t/FAST+cost[n]/me.fast+(o.wet?9+hypot(o.a-o.end[0],o.b-o.end[2])/4:0);if(!best||far<best.far)best={x,z,legs:[o.end],far,wet:o.wet}
  }
  return best
 }
 // A hollow that one can neither walk nor glide out of. Then this is the nearest place that is better.
 function trap(x,z,y,own=1){
  const {nx,cell}=floor,been=new Map([[floor.at(x,z),y]]),rim=[]
  for(const [n,y] of been){
   const X=floor.x+(n%nx+.5)*cell,Z=floor.z+((n/nx|0)+.5)*cell;if(been.size>180)return
   for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){
    const a=X+u*cell,b=Z+v*cell,m=floor.at(a,b),h=floor.stand(a,b,y)
    if(h===null)rim.push([X,y,Z,u,v],[X,y,Z,(u-v)*.7,(v+u)*.7]);else if(!been.has(m))been.set(m,h)
   }
  }
  if(rim.some(r=>{const o=off(...r);return o&&!been.has(floor.at(o.a,o.b))&&(o.wet||!own||!trap(o.a,o.b,o.h,0))}))return
  if(own)for(let r=1;r<14;r+=.5)for(let i=0,n=ceil(r*6);i<n;i++){
   const X=x+sin(i/n*2*pi)*r,Z=z+cos(i/n*2*pi)*r,h=been.has(floor.at(X,Z))?null:floor.stand(X,Z,y+.4,3);if(h!==null&&!trap(X,Z,h,0))return [X,Z,h]
  }
  return own?null:true
 }
 // `walk` as before, with two things more: `y` is about how high up the goal is, where that is known, and with `whole` nobody sets off who would not get there.
 // Is `whole` a number, nobody goes a long way round for nothing: to the foot of a rock with the goal on top of it, or down from a cliff by that many times the straight line.
 me.walk=(x,z,after,close=.3,ease,quiet,tries=2,y,whole)=>{
  if(!can()||me.floor!==floor)return walk(x,z,after,close,ease,quiet,tries)
  const to={x,z,after,close,ease,quiet,tries,y};trip=null
  if(wing)return aim(perch(x,z,y)||[x,bare(x,z),z],to)
  const r=floor.route([at.x,at.z],[x,z],me.foot,close,ease),none=r.left>close+.7
  let long=0,[a,b]=[at.x,at.z];for(const [u,v] of r.path){long+=hypot(u-a,v-b);[a,b]=[u,v]}
  const end=r.path.at(-1),off=hypot(x-at.x,z-at.z),dull=()=>hypot(off,y-at.y)-hypot(x-end[0],z-end[1],y-end[2])<long*.5
  // Nobody climbs or flies down for something close by that is still high above them down there.
  const under=h=>whole!==true&&min(y,me.foot)-h>(whole>1?3:5)&&(whole>1||off<8)
  const vain=long>4&&under(end[2])&&dull()||whole>1&&long>15&&(abs(end[2]-y)>3&&dull()||me.foot-end[2]>3&&long>whole*off)
  if(vain&&!none)return false
  const goal=none?perch(x,z,y):r.path.length?[r.path.at(-1)[0],r.path.at(-1)[2],r.path.at(-1)[1]]:null
  // Where there is a way on foot, if only to right beside it, the air has to be a good deal quicker, and downhill.
  const n=goal?floor.at(goal[0],goal[2]):-1,apart=none&&!(floor.maze.done[n]&&abs(floor.maze.tall[n]-goal[1])<.5)
  // Only somebody on a rock of their own takes what they get.
  if(none&&goal&&under(goal[1])&&large())return false
  if(goal&&(apart||long>12&&me.foot-goal[1]>1.5)){const way=leap(goal)||apart&&hop(goal);if(way&&(apart||way.far<long/me.fast*.7&&long/me.fast-way.far>2.5))return set_off(way,to)}
  if(vain||none&&whole===true)return false
  floor.route=()=>r;try{return walk(x,z,after,close,ease,quiet,tries)}finally{delete floor.route}
 }
 // Into a column of warm air, and up. False when there is no way there.
 me.ride=l=>{
  if(wing)return aim(l,{})
  // Whoever stands in it already only has to open the umbrella.
  if(inside(l)&&at.y<l.top-1)return set_off({x:at.x,z:at.z,legs:[[l.x,l.top,l.z]]},{})
  floor.route([at.x,at.z],[l.x,l.z],me.foot,.2);const way=leap(l);return !!way&&set_off(way,{})
 }
 // Somebody in the air just goes that way, and comes down wherever that is. For the sea, and for a tap on the sky.
 me.toward=(x,y,z)=>{const u=x-at.x,v=z-at.z,l=hypot(u,v)||1;if(reduce)cast(u/l,v/l);else Object.assign(wing,{legs:[[x,y,z]],to:null,since:looked,open:false,look:0,least:99,stuck:0})}
 function set_off(way,to){
  if(reduce){at.set(way.x,at.y,way.z);trail=[];sail(way.legs,to);return true}
  const go=Object.assign(()=>{trip=null;take_off(atan2(way.legs[0][0]-at.x,way.legs[0][2]-at.z),way.legs,to,way.wet)},{at:to.after?.at})
  trip=to;if(hypot(way.x-at.x,way.z-at.z)<.3)go();else walk(way.x,way.z,go,.2,to.ease,true)
  return true
 }
 // Somebody in the air is sent somewhere. Without a way they go as near as they get, and the rest on foot. For a rock in the sea that is no good, and they stay where they are.
 function aim(goal,to){
  const column=goal.top!==undefined,way=flight([at.x,at.y,at.z],goal,warm(),air),legs=way||[column?[goal.x,goal.top,goal.z]:goal]
  if(!way&&lone(column?[goal.x,goal.low,goal.z]:goal))return false
  if(reduce)return sail(legs,to),true
  Object.assign(wing,{legs,to,since:looked,open:false,look:0,least:99,stuck:0});if(wing.lift&&legs[0][0]===wing.lift.x&&legs[0][2]===wing.lift.z)legs.shift()
  return true
 }
 // With reduced motion nobody is seen on the way.
 function sail(legs,to){
  const [x,y,z]=legs.at(-1),l=warm().find(l=>l.x===x&&l.z===z&&l.top===y),yaw=atan2(x-at.x,z-at.z)
  if(l)return hang(l,yaw)
  settle(x,y,z,yaw);if(to?.after||to?.x!==undefined)rest(to)
 }
 // Whoever rises where they stand goes on looking the way they looked.
 function hang(l,yaw){if(gone(l)<3)yaw=ahead();if(!wing){set({v:0,vy:0,rate:0,age:0});heard('open')}Object.assign(wing,{lift:l,course:yaw,age:0,legs:null,to:null});keep(l);calm=!reduce;at.set(l.x,l.top,l.z);me.foot=l.top;me.yaw=yaw;me.az=yaw+pi;heard('there');heard('held')}
 function settle(x,y,z,yaw){
  const wet=afloat(x,z,y),spot=wet?rescue(x,z):floor.nearest(x,z,under(x,z,y+.4)+.1,3,9),[X,Z,h]=trap(...spot)||spot;if(wing){set(null);heard('shut')}
  calm=false;at.set(X,h,Z);me.foot=h;me.yaw=yaw;me.az=yaw+pi;heard(wet||'there');me.landed?.();me.down?.()
 }
 // Straight on from here until something is in the way or warm air takes hold.
 function cast(u,v){
  const from=at.clone();let x=from.x,y=from.y,z=from.z;if(!wing)been([x,z,me.foot])
  for(let t=.5;t<180;t+=.25){
   const X=from.x+u*t,Z=from.z+v*t,Y=from.y-t/FAR,l=warm().find(l=>l!==wing?.lift&&hypot(X-l.x,Z-l.z)<l.r&&Y>l.low&&Y<l.top)
   if(l)return hang(l,atan2(u,v))
   if(t>1&&!free(X,Y,Z)||outside(X,Z))break
   x=X;y=Y;z=Z
  }
  settle(x,y,z,atan2(u,v))
 }

 // ── In the air ──
 const outside=(x,z)=>x<floor.x+RIM||z<floor.z+RIM||x>floor.x+floor.nx*floor.cell-RIM||z>floor.z+floor.nz*floor.cell-RIM
 // Which way keys and stick point, in the world, and how far they are pushed.
 function steer(az){
  const {keys,stick}=me,x=stick[0]+keys.has('right')-keys.has('left'),y=stick[1]+keys.has('down')-keys.has('up'),l=hypot(x,y)
  return l>.12?[(cos(az)*x+sin(az)*y)/l,(cos(az)*y-sin(az)*x)/l,min(1,l)]:[0,0,0]
 }
 // Whether the ground ends right there, with nothing to stop anybody, and it goes down from there by more than a few steps. Whoever only walks along an edge keeps to it.
 function brink(u,v){
  return [0,.55,-.55].every(a=>{const c=cos(a),s=sin(a),x=at.x+(u*c+v*s)*.34,z=at.z+(v*c-u*s)*.34;return floor.tread(at.x,at.z,x,z,me.foot)===null&&free(x,me.foot+.1,z)})
   &&[.7,1.1].every(t=>free(at.x+u*t,me.foot+.05,at.z+v*t))&&me.foot-under(at.x+u*1.9,at.z+v*1.9,me.foot)>.9
 }
 function take_off(course,legs=null,to=null,wet){
  if(legs&&warm().some(l=>l.x===legs[0][0]&&l.z===legs[0][2]&&gone(l)<3))course=ahead();if(wet)trail=[];else been([at.x,at.z,me.foot])
  const v=max(3.4,me.pace);set({course,v,vy:2,rate:0,age:0,legs,to,since:looked,lift:null,left:null,open:false,look:0,least:99,stuck:0});me.yaw=course;heard('open')
 }
 // Water one can fall into, or ice. Nothing where the feet find something.
 const afloat=(x,z,y)=>{const h=world.water(x,z);return h!==null&&h>world.ground(x,z)+.2&&under(x,z,y+.3)<=h+.01&&(h>4&&world.climate(x,z)[1]>.4?'ice':'sea')}
 const shore=(x,z)=>floor.nearest(x,z,(world.water(x,z)??0)+.5,1.6,48)
 // Where Mica takes whoever has fallen in. From a warm rock it is back onto that, to try again. Otherwise close to the land that is where one wanted to go,
 // and further out it is back to where one last left the land. A cold rock in the sea is no land, and neither is the shallow water at its foot.
 const been=p=>{trail=[p,...trail.slice(0,7)]}
 function rescue(x,z){
  if(trail[0]&&warm().some(l=>hypot(l.x-trail[0][0],l.z-trail[0][1])<l.r))return trail[0]
  const [a,b,,h]=world.stops[9],level=world.water(x,z)??0,{nx,cell}=floor;floor.route([a,b],[1e4,1e4],h,.3)
  const {done,tall}=floor.maze,back=trail.find(([x,z,h])=>{const n=floor.at(x,z);return n>=0&&done[n]&&abs(tall[n]-h)<.6});let best=null,least=back?9:60
  done.forEach((d,n)=>{if(!d||tall[n]<level+.12||tall[n]>level+2.1)return;const X=floor.x+(n%nx+.5)*cell,Z=floor.z+((n/nx|0)+.5)*cell,l=hypot(X-x,Z-z);if(l<least&&!slates.some(([a,b])=>hypot(X-a,Z-b)<6)){least=l;best=[X,Z,tall[n]]}})
  return best||back||shore(x,z)
 }
 const keep=l=>{const h=floor.stand(l.x,l.z,l.low+.6,1.6);if(h!==null)been([l.x,l.z,h])},ahead=()=>wrap(me.az+pi)
 function fly(dt,now,az){
  const w=wing,[u,v,amount]=steer(az),goal=()=>w.legs?.[0];w.age+=dt
  if(w.swim)return swim(w,dt)
  if(amount){w.legs=w.to=null}
  // Warm air takes hold of whoever comes in. Somebody on the way to a place only gets into what is on that way.
  if(w.left&&gone(w.left)>w.left.r+.2)w.left=null
  if(!w.lift){w.lift=warm().find(l=>l!==w.left&&inside(l)&&(!w.legs||goal()[0]===l.x&&goal()[2]===l.z))||null;if(w.lift){keep(w.lift);if(w.legs){w.legs.shift();w.least=99;w.stuck=0}}}
  else if(!w.lift.on||!inside(w.lift,w.lift.r+.6))w.lift=null
  let course=w.course,fast=EASY,sink=SINK
  if(amount){course=atan2(u,v);fast=EASY+(FAST-EASY)*amount}
  else if(goal()){
   const [x,y,z]=goal(),X=x-at.x,Z=z-at.z,d=hypot(X,Z),last=w.legs.length===1&&!warm().some(l=>l.x===x&&l.z===z);if(d>.12)course=atan2(X,Z)
   fast=last?min(FAST,.5+d*1.9):FAST
   // One goes down just as steeply as it takes, as soon as nothing is in between. Until then as little as one can.
   if(last&&(w.look-=dt)<0){w.look=.25;w.open=sees(goal())}
   const time=d/max(2.4,min(w.v+1,fast)),need=(at.y-y-(last?0:.4))/max(.15,time);sink=clamp(need,.15,w.open?STEEP:SINK)
   // Whoever gets no nearer has something in the way, and then it goes on without a goal.
   if(d<w.least-.1){w.least=d;w.stuck=0}else if(!w.lift&&(w.stuck+=dt)>2.6)w.legs=w.to=null
  }else if(me.eyes)course=wrap(az+pi)
  if(outside(at.x,at.z)){course=atan2(-at.x,-20-at.z);fast=FAST;w.legs=w.to=null}
  const by=wrap(course-w.course),most=w.lift?2.8:1.9;w.rate+=(clamp(by*2.8,-most,most)-w.rate)*min(1,dt*7);w.course=wrap(w.course+w.rate*dt)
  const l=w.lift,left=l&&l.top-at.y
  // At the top one hangs there until there is somewhere to go.
  if(l&&left<.5&&(amount||w.legs?.length)&&abs(by)<.7){w.left=l;w.lift=null}
  if(l&&left<.5&&!w.legs?.length&&w.held!==l){w.held=l;heard('held')}
  if(w.lift){
   w.v+=(0-w.v)*min(1,dt*3.4);at.x+=(l.x-at.x)*min(1,dt*1.7);at.z+=(l.z-at.z)*min(1,dt*1.7)
   w.vy+=((left>.2?min(RISE,left*2.4):(left-.1+.1*sin(now*.0021))*2.2)-w.vy)*min(1,dt*4)
  }else{
   fast*=max(goal()?.2:.45,(1+cos(by))/2);w.v+=(fast-w.v)*min(1,dt*(fast<w.v?3:2.2))
   const h=at.y-under(at.x,at.z,at.y+.3);if(h<1.6)sink=min(sink,.9+h)
   if(w.age<.15)w.vy-=9.5*dt
   else w.vy+=(-sink-w.vy)*min(1,dt*3.6)
  }
  // Where something is in the way, it slides along it. A bank no higher than a step is as good as ground.
  const far=w.v*dt
  if(far>1e-4&&![0,.4,-.4,.8,-.8,1.2,-1.2].some(a=>{
   const c=cos(a),x=at.x+sin(w.course+a)*far*c,z=at.z+cos(w.course+a)*far*c;if(!free(x,at.y,z)&&(a||w.age<.3||floor.stand(x,z,at.y,.1)===null))return false
   at.x=x;at.z=z;return true
  }))w.v*=max(0,1-dt*9)
  at.y+=w.vy*dt
  const y=under(at.x,at.z,at.y+.5);if(at.y>y||w.vy>0){w.slides=0;return}
  at.y=y;if(w.age>.3)touch(w,y,dt)
 }
 // Whether one could go to a point in a straight line, however steep it is.
 const sees=([x,y,z])=>{const d=hypot(x-at.x,z-at.z),n=ceil(max(d,at.y-y)/.6);for(let i=1;i<n;i++){const t=i/n;if(!free(at.x+(x-at.x)*t,at.y+(y-at.y)*t+.1*(1-t),at.z+(z-at.z)*t))return false}return true}
 function touch(w,y,dt){
  const h=floor.stand(at.x,at.z,y+.1,.5);if(h!==null)return trap(at.x,at.z,h)?lead([at.x,at.z,h]):land(h)
  const wet=afloat(at.x,at.z,y);if(wet){lead(rescue(at.x,at.z),wet);heard(wet);return puff(y+.1,wet==='ice'?.6:1.3)}
  // Too steep to stand: down it goes on the heels until the feet find something.
  const X=world.ground(at.x+.3,at.z)-world.ground(at.x-.3,at.z),Z=world.ground(at.x,at.z+.3)-world.ground(at.x,at.z-.3)
  if((w.slides=(w.slides||0)+dt)>3||y>bare(at.x,at.z)+.05)return lead(floor.nearest(at.x,at.z,y,3,12))
  w.course=atan2(-X,-Z);w.v=max(w.v,3.6);w.vy=-1
 }
 // Mica has got hold of a sleeve, and pulls Pip out of the water, or on from where nobody can stand.
 // Back to a height that is through the air, backwards, so that one keeps an eye on where one was going.
 const lead=(to,wet)=>{const [x,z,h]=trap(...to)||to,long=hypot(x-at.x,z-at.z);wing.swim={x,z,h,wet,y:at.y,long,high:h>at.y+2.5,fast:max(4.4,long/(h>at.y+2.5?3.4:2.6))};wing.legs=null}
 function swim(w,dt){
  const {x,z,h,wet,y,fast,long,high}=w.swim,X=x-at.x,Z=z-at.z,d=hypot(X,Z),far=min(d,fast*dt);if(!high)w.course=atan2(X,Z);w.v=fast;w.rate=0
  if(d<.12){at.x=x;at.z=z;at.y=h;return land(h)}
  at.x+=X/d*far;at.z+=Z/d*far;if(high){const t=min(1,1.25*(1-d/long)),q=t*t*(3-2*t);at.y=y-.5+(h+.5-y)*q+.9*sin(pi*q);return}
  const to=d<.9?h:!wet?bare(at.x,at.z)+.2:wet==='ice'?y:y-.7+.05*sin(w.age*5);at.y+=(to-at.y)*min(1,dt*(d<.9||!wet?9:5))
 }
 function land(h){
  const {to,v,swim:wet}=wing;if(wet)calm=false;at.y=me.foot=h;set(null);me.pace=v;heard('shut');if(!wet)heard('down');puff(h);me.landed?.();me.down?.()
  if(to?.x!==undefined)rest(to)
 }
 // What is left of a way is done on foot. It is not flown again and again.
 function rest(to){const {x,z,after,close,ease,quiet,tries,y}=to;if(!(tries>=0?me.walk(x,z,after,close,ease,quiet,tries-1,y):walk(x,z,after,close,ease,quiet,0)))me.short?.()}

 // ── What it looks like ──
 // A soft shadow right below shows where Pip is.
 const spot=k.mesh(scene,new T.PlaneGeometry(1,1),k.paint(c=>{const g=c.createRadialGradient(50,50,4,50,50,50);g.addColorStop(0,'#10202cff');g.addColorStop(.45,'#10202cb0');g.addColorStop(1,'#10202c00');c.fillStyle=g;c.fillRect(0,0,100,100)}),0,0,0);spot.material.transparent=true;spot.material.depthWrite=false;spot.raycast=()=>{};spot.visible=false
 const up=new V(0,0,1),lie=new V,clouds=k.group(scene);clouds.visible=false;for(let i=0;i<7;i++)k.wisp(clouds,0xf6f2e6,0,0,0,.2,.7).raycast=()=>{}
 let age=9,big=1
 function puff(y,size=1){if(reduce)return;clouds.position.set(at.x,y,at.z);clouds.visible=true;age=0;big=size}
 function paint(dt,now){
  const w=wing,has=can();if(has&&has!==cloth)dress(has);brolly.closed.visible=!!has&&!w;brolly.open.visible=!!w;over.visible=!!w&&!!me.eyes&&!w.swim?.wet
  if(over.visible){const {x,y,z}=me.head,e=min(1,w.age*5);over.position.set(x,y-.15+.5*(1-e),z);over.rotation.set(.1+.02*sin(now*.0029),me.az+pi,-.045*w.rate+.02*sin(now*.0021));over.scale.setScalar(.6+.4*e)}
  if(w)brolly.pose(clamp(-w.rate/1.9,-1,1),now);else if(has)brolly.land(now)
  me.air+=((w&&!w.swim?1:0)-me.air)*(reduce?1:min(1,dt*(w?2:2.6)));if(me.air<.01&&!w)me.air=0
  spot.visible=!!w&&!w.swim
  if(spot.visible){
   const {x,z}=at,y=under(x,z,at.y+.1),h=at.y-y,g=(a,b)=>y>bare(x,z)+.02||world.water(x,z)!==null?0:(world.ground(x-a,z-b)-world.ground(x+a,z+b))/.8
   lie.set(g(.4,0),1,g(0,.4)).normalize();spot.position.set(x,y,z).addScaledVector(lie,.05);spot.quaternion.setFromUnitVectors(up,lie);spot.scale.setScalar(1+.05*h);spot.material.opacity=max(.2,.55-.02*h)
  }
  if(clouds.visible){age+=dt*1.7;clouds.visible=age<1;clouds.children.forEach((m,i)=>{const a=i*.9+.3,r=big*(.18+.62*(1-(1-age)**2));m.position.set(sin(a)*r,.05+.22*age*big,cos(a)*r);m.scale.setScalar(max(.01,big*(.13+.12*(i%3)/2)*sin(pi*min(1,age*.86+.14))))})}
 }

 // ── What is asked of Pip ──
 me.step=(dt,now,az,held,follow)=>{
  calm||=!steer(az)[2];held||=!calm
  if(!wing&&!held&&can()&&me.floor===floor&&!me.seat){
   const [u,v,amount]=steer(az),l=amount&&warm().find(l=>inside(l,l.r*.7)&&at.y<l.top-1)
   push=amount&&brink(u,v)?push+dt:0
   if(reduce&&(l||push>.1)){push=0;if(l)hang(l,atan2(u,v));else cast(u,v)}
   else if(l||push>.1){push=0;take_off(atan2(u,v))}
  }
  if(!wing){const moved=step(dt,now,az,held,follow);paint(dt,now);return moved||me.air>0||clouds.visible}
  const w=wing
  if(!held){
   // The camera comes round behind Pip by itself, unless somebody is using it to look about. Through Pip's own eyes it looks ahead on the way to a place, and otherwise looking is steering.
   if(!me.eyes){if(now-looked>900&&!reduce){me.az+=sin(wrap(w.course+pi-me.az))*dt*(w.lift?.7:1.6);me.pitch+=((w.lift?.24:.34)-me.pitch)*min(1,dt*.8)}}
   else if((w.legs||w.swim)&&looked<=w.since){me.az+=clamp(wrap(w.course+pi-me.az)*3.2,-2.2,2.2)*dt;me.pitch+=(.16-me.pitch)*min(1,dt)}
   if(reduce){w.age+=dt;const [u,v,amount]=steer(az);if(amount&&calm)cast(u,v)}
   else for(let left=dt;left>1e-5&&wing;left-=.03)fly(min(.03,left),now,me.az)
  }
  if(wing){if(!me.eyes)me.yaw=w.course;me.foot=at.y;me.quiet=false}
  const moved=step(dt,now,az,true,follow);if(wing)me.pace=w.v;paint(dt,now);return !reduce||moved||w.age<.1
 }
 me.halt=()=>{trip=null;if(wing)wing.legs=wing.to=null;halt()}
 me.put=(...a)=>{trip=null;trail=[];set(null);put(...a);paint(9,0)}
 me.look=(x,y,now)=>{looked=now;look(x,y,now)}
 // Hanging at the top of a column is as good as standing.
 me.busy=()=>wing?!(wing.lift&&!wing.legs?.length&&abs(wing.lift.top-at.y)<.4):busy()
 me.led=()=>wing?!!(wing.legs||wing.swim):!!trip||led()
 return me
}
