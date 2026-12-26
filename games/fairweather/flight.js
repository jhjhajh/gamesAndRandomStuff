// Gliding as a sum: which way through the air leads from one point to another. Nothing in here draws or moves anything.
import {FAR} from './valley.js'
const {hypot,max}=Math

// From `a` straight on to over `b`, sinking no faster than one has to: whether there is room for Pip all the way. The first bit is still the edge
// that one steps off, and with `near` it ends that far before `b`. `free(x,y,z)` tells whether there is room at a point.
export function clear(a,b,free,near=0,far=FAR){
 const u=b[0]-a[0],v=b[2]-a[2],d=hypot(u,v)
 for(let t=.6;t<d-near;t+=.5)if(!free(a[0]+u/d*t,a[1]-t/far,a[2]+v/d*t))return false
 return true
}
// A way through the air: the points between which Pip glides straight, without the first, or null where there is none. Points are [x,y,z].
// `lifts` are the columns of warm air, and one that is on carries whoever comes in at its rim, higher than `low`, up to its `top`.
// So all points but the last are the tops of columns. `to` can be a point on the ground or one of the columns itself.
// It is the shortest of all the ways there are. Nobody gains any height except in a column.
export function flight(from,to,lifts=[],{free=()=>true,far=FAR}={}){
 const warm=lifts.filter(l=>l.on&&l!==to),top=l=>[l.x,l.top,l.z],flat=(a,b)=>hypot(b[0]-a[0],b[2]-a[2])
 const high=(a,l)=>a[1]-max(0,flat(a,top(l))-l.r)/far,into=(a,l)=>high(a,l)>l.low&&clear(a,top(l),free,l.r,far)
 const ends=a=>to.top===undefined?a[1]-flat(a,to)/far>=to[1]&&clear(a,to,free,0,far):into(a,to)
 const goal=to.top===undefined?to:top(to),ways=[{at:from,long:0,path:[]}],been=new Set;let best=null
 while(ways.length){
  const {at,long,path}=ways.splice(ways.reduce((m,w,i)=>w.long<ways[m].long?i:m,0),1)[0]
  if(best&&long>=best.long)break
  const all=long+flat(at,goal);if((!best||all<best.long)&&ends(at))best={long:all,path:[...path,goal]}
  for(const l of warm)if(!been.has(l)&&l.top>high(at,l)&&into(at,l))ways.push({at:top(l),long:long+flat(at,top(l)),path:[...path,top(l)],l})
  if(path.length)been.add(warm.find(l=>l.x===at[0]&&l.z===at[2]))
 }
 return best?.path||null
}
