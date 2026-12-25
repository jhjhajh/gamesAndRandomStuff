// Rocks that are too steep for a table of heights: the Needle, the five that carry slates, and the crags on the ridge and in the snow.
import {rocks,crags,eye} from './valley.js'
import {dice,mix,clamp} from '../common/land.js'
const {sin,cos,floor,min,max,PI:pi}=Math

// A rock is a pile of beds, and each lies a little differently on the one below. `line` goes up through its middle: x, y, z, how wide.
// `flat` gives it a level top, otherwise it ends in a point.
function pile(line,{seed=1,sides=15,beds=1.05,rough=.15,flat}={}){
 const rnd=dice(seed*7919+3),low=line[0][1],high=line.at(-1)[1],n=max(3,Math.round((high-low)/beds)),p=[],index=[],shape=Array.from({length:sides},()=>1+(rnd()-.5)*.34)
 const at=y=>{let i=1;while(i<line.length-1&&line[i][1]<y)i++;const a=line[i-1],b=line[i],t=clamp((y-a[1])/(b[1]-a[1]||1));return [0,2,3].map(k=>mix(a[k],b[k],t))}
 // How far up each bed ends. No two are equally thick.
 const ends=[low];for(let i=1;i<n;i++)ends.push(low+(high-low)*(i+(rnd()-.5)*.7)/n);ends.push(high)
 const ring=(y,x,z,r,own)=>{for(let j=0;j<sides;j++){const a=j/sides*2*pi;p.push(x+sin(a)*r*shape[j]*own[j],y,z+cos(a)*r*shape[j]*own[j])}}
 for(let i=0;i<n;i++){
  const last=flat&&i===n-1,own=Array.from({length:sides},()=>last?1:1+(rnd()-.5)*rough),dx=last?0:(rnd()-.5)*.22,dz=last?0:(rnd()-.5)*.22,k=last?1:1+(rnd()-.5)*rough*1.3
  for(const y of [ends[i],ends[i+1]]){const [x,z,r]=at(y);ring(y===ends[i+1]&&!last?y-.02:y,x+dx*r,z+dz*r,r*k*(y===ends[i]?1.02:.98),own)}
 }
 const rings=p.length/3/sides;for(let i=1;i<rings;i++)for(let j=0;j<sides;j++){const a=(i-1)*sides+j,b=(i-1)*sides+(j+1)%sides;index.push(a,b,a+sides,b,b+sides,a+sides)}
 const [x,z]=at(high),mid=p.length/3,top=(rings-1)*sides;p.push(x,high+(flat?0:.3*line.at(-1)[3]),z);for(let j=0;j<sides;j++)index.push(mid,top+j,top+(j+1)%sides)
 return [p,index]
}
// A slab that stands on its edge, and has broken off at a slant: `w` half as long as it is, `d` half as thick, `turn` the way its long side runs.
// `lean` is how far its top hangs over, `slant` how much lower its far end is. Weather has knocked steps into that end.
function slab(x,y,z,{h,w,d,turn,lean=.2,slant=.4,seed=1}){
 const rnd=dice(seed*6151+7),p=[],index=[],N=9,L=5,s=sin(turn),c=cos(turn),pow=(v,e)=>Math.sign(v)*Math.abs(v)**e
 const edge=Array.from({length:N},(_,i)=>{const a=(i+(rnd()-.5)*.55)/N*2*pi;return [pow(cos(a),.62)*(1+(rnd()-.5)*.16),pow(sin(a),.62)*(1+(rnd()-.5)*.3)]})
 const top=u=>h*(1-slant*clamp(u*.5+.5)),steps=[.15+.3*rnd(),.5+.3*rnd()]
 for(let j=0;j<=L;j++){
  const t=j/L,thin=1-.3*t+(rnd()-.5)*.08,shift=(rnd()-.5)*.14
  for(const [a,b] of edge){
   // Where a step is broken out, the far end stands further back from there on up.
   let u=a*(1-.1*t);if(j&&j<L&&u>.2)for(const e of steps)if(t>e)u-=.17
   const Y=t<1?min(top(u)*t*(1+(rnd()-.5)*.12),top(u)*.93):top(u)*(1+(rnd()-.5)*.07),X=u*w,Z=(b*thin+shift)*d+lean*h*t*t
   p.push(x+X*s+Z*c,y+Y,z+X*c-Z*s)
  }
 }
 for(let j=0;j<L;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;index.push(a,a+N,b,b,a+N,b+N)}
 const m=p.length/3;let X=0,Y=0,Z=0;for(let i=0;i<N;i++){X+=p[(L*N+i)*3]/N;Y+=p[(L*N+i)*3+1]/N;Z+=p[(L*N+i)*3+2]/N}p.push(X,Y+.06*h,Z);for(let i=0;i<N;i++)index.push(m,L*N+(i+1)%N,L*N+i)
 return [p,index]
}
export function stacks(k,land,{trunks},look){
 const {T,scene}=k,{ground}=land,all=[]
 // Several piles that belong together become one shape. It has no normals, so every face keeps its edge.
 const make=piles=>{const p=[],index=[];for(const [q,i] of piles){const o=p.length/3;for(const v of q)p.push(v);for(const v of i)index.push(v+o)}const m=new T.Mesh(new T.BufferGeometry(p,null,index),look);m.castShadow=true;m.raycast=()=>{};scene.add(m);all.push(m)}
 // The rocks in the sea: wide at the foot, thin in the middle where the waves have been at them, and wide again under the level top.
 const near={},put1=(x,z,piles)=>(near[floor(x/30)+'/'+floor(z/30)]??=[]).push(...piles)
 rocks.forEach(([x,z,h,r],i)=>{
  const w=r+.45,thin=h>8?.5:.72,foot=-3.4,put=[[x+.5,foot,z-.3,w*1.25],[x+.3,.6,z-.2,w*1.02],[x+.35*sin(i*2),h*.42,z+.35*cos(i*2),w*thin],[x+.2*sin(i*2),h*.72,z,w*(thin+.1)],[x,h-.9,z,w*.93],[x,h,z,w]],piles=[pile(put,{seed:i+2,flat:true,beds:h>8?1.15:.8,sides:17})]
  if(!i){
   // The Needle has an eye, and one can see it from the station: a thin crooked rock on the far side of its top, and the sky looks through it.
   const [ex,ez,ey]=eye,[u,v]=[.79,.61],leg=s=>[[ex+u*s*.25,ey-3.4,ez+v*s*.25,.72],[ex+u*s*.86,ey-1.9,ez+v*s*.86,.47],[ex+u*s*1.12,ey,ez+v*s*1.12,.4],[ex+u*s*.98,ey+1.7,ez+v*s*.98,.42],[ex+u*s*.42+.1,ey+3,ez+v*s*.42,.56]]
   piles.push(pile([[ex-.5,h-1.6,ez+.4,1.75],[ex-.25,h+1.2,ez+.2,1.25],[ex,ey-3.8,ez,.92],[ex,ey-2.7,ez,.72]],{seed:31,sides:12,beds:.8}),pile(leg(-1),{seed:33,sides:9,beds:.62,rough:.22}),pile(leg(1),{seed:35,sides:9,beds:.62,rough:.22}),pile([[ex+.1,ey+2.5,ez,.74],[ex+.28,ey+3.6,ez-.1,.62],[ex+.62,ey+5.2,ez-.3,.34],[ex+1.05,ey+7,ez-.5,.06]],{seed:37,sides:9,beds:.7}))
  }
  i?put1(x+9,z+1,piles):make(piles)
 })
 // Crags stand on the land: x, z, how high, how wide, which way their long side runs and how far they hang over.
 // Each is a few slabs that have come apart, the tallest in the middle. Around them lies what has fallen off.
 // Those that stand near each other are drawn as one.
 for(const [x,z,h,r,turn=0,lean=.15] of crags){
  const s=Math.abs(floor(x*7+z*3))+1,piles=[],rnd=dice(s*31+5),put=(o,e,H,W)=>{
   const X=x+cos(turn)*o+sin(turn)*e,Z=z-sin(turn)*o+cos(turn)*e,y=ground(X,Z)-1.1
   piles.push(slab(X,y,Z,{h:H+1.1,w:W,d:r*(.36+.12*rnd()),turn:turn+(rnd()-.5)*.3,lean:lean*(.8+.4*rnd()),slant:.25+.35*rnd(),seed:s+piles.length}))
   for(const i of [-.6,0,.6])trunks.push([X+sin(turn)*W*i,Z+cos(turn)*W*i,r*.42])
  }
  put(0,0,h,r*1.05);put(r*.8,r*.35,h*(.62+.1*rnd()),r*.9);put(-r*.78,-r*.2,h*(.44+.16*rnd()),r*.8);if(h>5)put(r*1.5,-r*.5,h*.34,r*.62);if(h>6)put(-r*.1,r*1.5,h*.4,r*.5)
  put1(x,z,piles)
 }
 Object.values(near).forEach(make)
 return {all,make,pile,slab}
}
