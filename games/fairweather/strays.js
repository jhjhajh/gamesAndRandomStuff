// The small clouds that got lost in seven years. Each one sits somewhere and wants one small thing done. Then it goes home over the roofs
// and sits on the chimney of the Weather House, one on top of the other, where they can be counted.
import {J} from './places.js'
import {spots} from './valley.js'
const {sin,cos,min,max,exp,atan2,PI:pi}=Math,soft=t=>{t=max(0,min(1,t));return t*t*(3-2*t)},HOP=1.1,INK=0x24364f,ids=Object.keys(J.strays)
export const LOST=ids.length

// The chimney as a drawing, with as many of them on it. When all are home Mica sits on top and gets counted too.
const small='<path d="M-10 5.500a5 5 0 0 1 .5-10 7 7 0 0 1 12.500-2.500 5.500 5.500 0 0 1 7.500 5 4 4 0 0 1-.5 7.500Z" fill="#fff" stroke="#93abbf" stroke-width="1.200"/><path d="M-2 0v1.200M3 0v1.200" stroke="#24364f" stroke-width="1.800" stroke-linecap="round"/>'
const finch='<path d="M-11-3l6 5-1 4Z" fill="#23595a"/><ellipse cy="1.500" rx="7.600" ry="7.200" fill="#2f7a76"/><path d="M-4 2q5 6 10 1-1 6-6 5.600T-4 2Z" fill="#f3d9a4"/><path d="M6.600-1.400l4.600 1.800-4.800 1.700Z" fill="#d6983f"/><circle cx="3.400" cy="-1.200" r="1.200" fill="#fff6e2"/><path d="M-4.600-4.400q4.600-5.600 9.800-1l-.4 1.600q-5-1.400-9.200.8Z" fill="#1e3350"/>'
export const chimney=n=>{
 const all=n===LOST,high=n*11+(all?52:36),y=i=>high-27-i*11
 return `<svg class="stack" viewBox="0 0 120 ${high}" style="height:${high*1.25}px" role="img" aria-label="The chimney of the Weather House with ${n} small cloud${n>1?'s':''} on it"><path d="M48 ${high}v-16h24v16Z" fill="#a4756a"/><path d="M45 ${high-15}v-6h30v6Z" fill="#87594f"/>${Array.from({length:n},(_,i)=>`<g transform="translate(${(60+3.4*sin(i*2.3)).toFixed(1)} ${y(i)})">${small}</g>`).join('')}${all?`<g transform="translate(60 ${y(n)-3})">${finch}</g>`:''}</svg>`
}

// `bodyOf(id)` is the thing that has the name of a stray. An empty group is where one sits, and it is drawn here. Out of anything else it comes when it goes.
export function flock({T,group,ball,box},{world,pal,pip,scene,state,reduce,bodyOf,middleOf,again}){
 const V=T.Vector3,seated=new Map,flying=[],stack=group(world.house,0,spots.chimney[2]-spots.house[2]+.2,0),up=[]
 // A thing can answer to the name of a stray without being called that, `userData.as`.
 const seats={},seat=id=>seats[id]??=bodyOf(id)||(()=>{let o;scene.traverse(m=>{if(!o&&m.userData.as?.()===id)o=m});return o})()
 let turn=0
 const home=()=>Object.keys(state.strays).filter(id=>ids.includes(id)),hollow=o=>{let n=0;o.traverse(m=>{if(m.isMesh)n++});return !n}
 // As large as a cushion, with a face that looks at whoever looks at it.
 function cloud(p,s,x=0,y=0,z=0){
  const g=group(p,x,y,z),eyes=[-.02,.16].map(u=>ball(g,INK,u*s,.02*s,.43*s,.034*s));g.userData.own=true;world.puff(g,0,0,0,s)
  for(const e of eyes){e.castShadow=false;e.raycast=()=>{}}
  return {g,eyes,s}
 }
 const touch=(p,s)=>box(p,INK,0,0,0,1.2*s,.9*s,.9*s).layers.set(1),lane=group(world.posts,15.2,2.3,-36.6,0,'bridge'),bag=group(pal,-.37,.6,.38,0,'bag'),tail=cloud(scene,.24)
 lane.userData.poke={sound:'cloth',turn:0,words:'It lies in the dry river and waits.'}
 // Once the scenery stands, every stray that is still out gets its place.
 function settle(){
  for(const id of ids){
   const o=!seated.has(id)&&seat(id);if(!o)continue
   const gone=state.strays[id],bare=hollow(o),hand=J.strays[id][1]==='tap';seated.set(id,bare&&!gone&&cloud(o,id==='bag'?.26:.5))
   if(bare){touch(o,.5);o.userData.own=true;o.userData.poke??=!hand&&{sound:'cloth',turn:0,words:'It will not come out by hand.'};if(o.userData.poke)o.userData.poke.name='Small cloud'}
   if(gone&&(hand||bare))o.visible=false
  }
  while(up.length<home().length)up.push(cloud(stack,.62))
 }
 const others=()=>ids.every(id=>id==='bag'||state.strays[id])
 return {
  settle,home,seat,
  // The last one is in Mica's bag.
  packed:()=>others()&&!state.strays.bag,
  // Which of them has been waiting for just this, right here.
  wants:(jar,key,at)=>ids.find(id=>!state.strays[id]&&J.strays[id][1]===jar&&(key===id||seated.has(id)&&middleOf(seat(id)).distanceTo(at)<1.2)),
  // It gets up, goes over the roofs and finds its place on the chimney.
  leave(id){
   const o=seat(id),from=middleOf(o),c=cloud(scene,.5),whole=!!seated.get(id);if(whole||J.strays[id][1]==='tap')o.visible=false
   const to=stack.localToWorld(new V(0,up.length*.38,0)),long=min(9,3+from.distanceTo(to)*.09),way=new V(pip.at.x-from.x,0,pip.at.z-from.z)
   // Many of them sit right in front of a wall. So it first comes to where it can be seen: beside Pip, or in first person a little way towards Pip.
   const near=way.length(),[x,z]=[cos(turn),-sin(turn)],side=way.x*x+way.z*z>0?-1:1
   const by=pip.figure.visible&&near<2.6?new V(pip.at.x+x*side,pip.at.y+1.2,pip.at.z+z*side):from.clone().add(way.setLength(min(.9,max(0,near-1.1)))).add(new V(0,.6,0))
   flying.push({c,from,by,to,whole,long,t:reduce?long+HOP:0});c.g.position.copy(from);again()
  },
  // Whether one of them is still on its way.
  aloft:()=>flying.length>0,
  paint(now,dt,az){
   turn=az
   const look=g=>{const e=g.parent.matrixWorld.elements;g.rotation.y=az-atan2(e[8],e[10])},blink=(c,n)=>{const shut=!reduce&&(now+n*977)%4300<130;for(const e of c.eyes)e.scale.y=c.s*(shut?.005:.034)}
   bag.visible=others()&&!state.strays.bag;let n=0
   for(const [id,c] of seated)if(c&&seat(id).visible){look(c.g);blink(c,++n);if(id!=='bag')c.g.position.y=reduce?0:.03*sin(now*.0019+n*2)}
   up.forEach((c,i)=>{const sway=reduce?0:sin(now*.0011-i*.28)*.016*i;c.g.position.set(.09*sin(i*2.3)+sway,i*.38,.07*cos(i*1.7));look(c.g);blink(c,i+20)})
   for(let i=flying.length;i--;){
    // Then it goes up before it goes away, over eaves and trees.
    const f=flying[i],{c,from,by,to,long}=f;f.t+=dt;const t=max(0,min(1,(f.t-HOP)/long)),hop=soft(f.t/HOP),off=soft((t-.12)/.88),p=c.g.position;again()
    p.copy(from).lerp(by,hop);const y=p.y+(to.y-p.y)*(1-(1-t)**3)+sin(soft(t)*pi)*(2.5+long*.5);p.lerp(to,off);p.y=y;c.g.scale.setScalar(f.whole?1:.45+.55*hop);look(c.g);blink(c,i+40)
    if(t===1){flying.splice(i,1);c.g.parent.remove(c.g);up.push(cloud(stack,.62))}
   }
   // From then on a very small one goes with Pip.
   const goes=home().length===LOST&&!flying.length&&pip.figure.visible;tail.g.visible=goes
   if(goes){const a=pip.yaw,to=new V(pip.at.x+.62*cos(a)-.3*sin(a),pip.at.y+1.5+(reduce?0:.05*sin(now*.0021)),pip.at.z-.62*sin(a)-.3*cos(a)),off=tail.g.position.distanceTo(to);tail.g.position.lerp(to,reduce||off>7?1:1-exp(-dt*2.6));look(tail.g);blink(tail,60);if(off>.03&&!reduce)again()}
  }
 }
}
