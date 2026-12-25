// The land of Fairweather: its shape, and how ground, grass and water look in every weather.
import {plot,noise,field,sea,heaven,dice,clamp,mix,smooth,lib as reading} from '../common/land.js'
import {X0,Z0,SIZE,lie,mesas,coast,rocks,pads,paths,river,spots,heaps,runs,stairs} from './valley.js'
import {climate} from './climate.js'
const {abs,sin,min,max,hypot,log,sqrt,floor}=Math

// The smoothest land there is that goes through every one of the points: a sheet of rubber, stretched. Returns its height at x, z.
function rubber(points){
 const n=points.length,m=n+3,a=points.map(([x,z,h],i)=>[...points.map(([u,v],j)=>i===j?.02:bend(hypot(u-x,v-z))),1,x/64,z/64,h])
 a.push([...points.map(()=>1),0,0,0,0],[...points.map(p=>p[0]/64),0,0,0,0],[...points.map(p=>p[1]/64),0,0,0,0])
 for(let c=0;c<m;c++){
  let p=c;for(let r=c+1;r<m;r++)if(abs(a[r][c])>abs(a[p][c]))p=r
  ;[a[c],a[p]]=[a[p],a[c]]
  for(let r=c+1;r<m;r++){const f=a[r][c]/a[c][c];if(f)for(let i=c;i<=m;i++)a[r][i]-=f*a[c][i]}
 }
 const w=Array(m).fill(0);for(let r=m;r--;){let s=a[r][m];for(let i=r+1;i<m;i++)s-=a[r][i]*w[i];w[r]=s/a[r][r]}
 return (x,z)=>{let h=w[n]+w[n+1]*x/64+w[n+2]*z/64;for(let i=0;i<n;i++)h+=w[i]*bend(hypot(points[i][0]-x,points[i][1]-z));return h}
}
const bend=d=>d?(d/64)**2*log(d/64):0
// Small shape for the ground: soft lumps of no regular kind, `size` across, from -1 to 1. Two layers, and the finer one is turned.
const lump=(x,z)=>{const n=sin(x*127.1+z*311.7)*43758.5453;return n-floor(n)}
const lumps=(x,z)=>{const i=floor(x),j=floor(z),a=smooth(0,1,x-i),b=smooth(0,1,z-j);return mix(mix(lump(i,j),lump(i+1,j),a),mix(lump(i,j+1),lump(i+1,j+1),a),b)*2-1}
const rough=(x,z,size)=>.68*lumps(x/size,z/size)+.32*lumps((x*.8-z*.6)*2.3/size+9,(x*.6+z*.8)*2.3/size)
// How far a point lies inside the coast, and how steeply the land comes down there.
export function inland(x,z){
 let best=1e9,side=1,steep=0
 for(let i=1;i<coast.length;i++){
  const [a,b,s]=coast[i-1],[c,d,e]=coast[i],u=c-a,v=d-b,t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v)),X=x-a-u*t,Z=z-b-v*t,l=X*X+Z*Z
  if(l<best){best=l;side=u*Z-v*X<0?1:-1;steep=mix(s,e,t)}
 }
 return [side*sqrt(best),steep]
}
// How near a point lies to a line of points, and what the line is like there: [distance, x, z, and the rest mixed].
function along(line,x,z){
 let best=1e9,out
 for(let i=1;i<line.length;i++){
  const p=line[i-1],q=line[i],u=q[0]-p[0],v=q[1]-p[1],t=clamp(((x-p[0])*u+(z-p[1])*v)/(u*u+v*v)),d=hypot(x-p[0]-u*t,z-p[1]-v*t)
  if(d<best){best=d;out=p.map((n,k)=>mix(n,q[k],t))}
 }
 return [best,...out]
}

export function land(k){
 const {T,scene,group}=k,here={X0,Z0,SIZE},p=plot(k,here),{N,cell,ground,tall}=p,rnd=dice(77)

 // ── Its shape ──
 const pairs=Array.from({length:lie.length/3},(_,i)=>lie.slice(i*3,i*3+3)),plain=rubber([...pairs,...runs.bench.slice(1,-1)]),C=66,broad=new Float32Array(C*C)
 for(let j=0;j<C;j++)for(let i=0;i<C;i++)broad[j*C+i]=plain(X0-1+i*2,Z0-1+j*2)
 p.raise((x,z)=>{const u=(x-X0+1)/2,v=(z-Z0+1)/2,i=floor(u),j=floor(v),a=u-i,b=v-j,n=j*C+i;return mix(mix(broad[n],broad[n+1],a),mix(broad[n+C],broad[n+C+1],a),b)})
 p.blur(tall,N,2)
 const tables=mesas.map(([h,r,...o])=>[h,p.inside(o,r)])
 // Along what slides, rolls or falls the ground is smooth. How far a point lies from all of that:
 const tracks=[runs.bench,runs.van,runs.ditch,runs.spill,stairs],calm=(x,z)=>min(...tracks.map(l=>along(l,x,z)[0]))
 p.raise((x,z,n)=>{
  let h=tall[n]
  // Small rises and hollows, more of them the higher one gets.
  h+=((.5+.06*max(0,h-4))*rough(x,z,9)+.16*rough(x+40,z,3.1))*smooth(.5,5,calm(x,z))
  for(const [top,m] of tables)if(m[n]>.002)h=mix(h,max(h,top),m[n])
  // Down to the sea: a beach, or a cliff.
  const [d,s]=inland(x,z)
  h=min(h,mix(-2.7,mix(.16*d+.1,9+d,s),smooth(-9,1,d)));if(d<0)h=mix(h,-2.7,smooth(0,mix(12,2,s),-d))
  return h
 })
 // Something long that is laid into the land: for each point near a line, `f` gets its distance, the height of the line there and how wide it is.
 const line=(l,r,f)=>{for(let i=1;i<l.length;i++){const [a,b]=l[i-1],[c,d]=l[i];p.each(min(a,c)-r,max(a,c)+r,min(b,d)-r,max(b,d)+r,(x,z)=>{const [off,,,h,w]=along(l,x,z);if(off<r)f(x,z,off,h,w)})}}
 // The dry river, with banks that get steeper the deeper it lies.
 line(river,14,(x,z,off,h,w)=>p.level(x,z,min(ground(x,z),h+.12*(off/w)**2+max(0,off-w)*.95),1))
 p.flat([[-8,-66,6,4.6,8,3]])
 p.flat(pads);p.flat(pads.map(([x,z,w,d,h])=>[x,z,w-.4,d-.4,h,.4]))
 line(runs.bench,3,(x,z,off,h)=>p.level(x,z,h,1-smooth(.8,3,off)));line(runs.van,3,(x,z,off,h)=>p.level(x,z,h,1-smooth(1,3,off)))
 // What slides to the table, and what runs into the pond, does so in a ditch between two low banks.
 for(const l of [runs.ditch,runs.spill])line(l,2.6,(x,z,off,h)=>p.level(x,z,h+.42*smooth(.45,1,off),1-smooth(1.2,2.6,off)))
 const lanes=p.lanes(paths)
 for(const {w,p:q} of lanes)p.lay(q,w/2+.1,1.2,()=>.6,.4)
 // Under the stairs there is room for them.
 line(stairs,1.5,(x,z,off,h)=>p.level(x,z,min(ground(x,z),h-.4),off<1.2?1:0))
 // Every place that has a height has just that one.
 p.flat([...Object.entries(spots).filter(([n])=>!/chimney|bridge|needle|buffers|tunnel|pond|stairs/.test(n)).map(([,s])=>s),...heaps].map(([x,z,h])=>[x,z,.5,.5,h,1.8]))
 // Rocks that stand alone. Their sides are nearly upright, and no two are quite round.
 for(const [x,z,h,r] of rocks)p.each(x-r-3,x+r+3,z-r-3,z+r+3,(a,b)=>{const t=Math.atan2(a-x,b-z),d=hypot(a-x,b-z)-r*(1+.12*sin(t*3+x)+.07*sin(t*5+z));p.level(a,b,h,1-smooth(.1,1.3,d))})
 const {free,shade,seal}=p.cover(lanes,[],top=>{for(const [x,z,w,d] of pads.slice(0,2))top.fillRect(x-w,z-d,2*w,2*d)})
 noise(k,rnd);const sky=climate(k,p)

 // ── How the ground looks ──
 const lib=reading(here)+`uniform sampler2D weather;
vec4 above4(vec2 p){return texture(weather,sheet(p));}
`
 const soil=new T.MeshLambertMaterial();soil.look={name:'soil',firm:true,lib,skin:`
vec2 u=at.xz+at.y*vec2(.8,-.6);vec4 k=texture(cover,sheet(at.xz)),fine=grain(u*22.),mid=grain(u*5.),w=smoothstep(.46,.54,above4(at.xz));
float edge=(mid.r-.5)*.34+(fine.g-.5)*.16;
vec3 c=meadow(at.xz,k.a)*(.9+.2*fine.r);
c=mix(c,c*vec3(.55,.8,.6),w.x);c=mix(c,c*vec3(1.15,1.,.6),w.w);c=mix(c,c*vec3(1.1,1.,.7),w.z);
c=mix(c,mix(vec3(.66,.45,.25),vec3(.78,.58,.35),mid.g)*(.9+.2*fine.b),smoothstep(.44,.52,k.r+edge*.7));
float beach=1.-smoothstep(.9,1.5,at.y+edge*.6);
c=mix(c,mix(vec3(.84,.68,.42),vec3(.93,.79,.53),mid.b)*(.94+.12*fine.r),beach);
float bare=lean.y+edge*.26,rock=1.-smoothstep(.63,.67,bare);
c=mix(c,mix(vec3(.40,.35,.36),vec3(.69,.60,.51),grain(vec2(at.y*9.,3.)).r*.6+.4*mid.r)*(.8+.3*fine.a),rock);
c=mix(c,vec3(.93,.95,1.),w.y*smoothstep(.35,.6,lean.y+edge*.3));
base.rgb=c;dim=k.b;`}
 {
  // Drawn in 16 pieces, so what lies behind you costs nothing. Its corners lie on the points of the table the feet go by.
  const Q=4,n=SIZE/Q/cell,step=cell,shape=group(scene);shape.name='land'
  for(let a=0;a<Q;a++)for(let b=0;b<Q;b++){
   const v=[],q=[],index=[],x=i=>X0+a*SIZE/Q+(i+.5)*step,z=j=>Z0+b*SIZE/Q+(j+.5)*step
   for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=x(i),w=z(j),e=.6;v.push(u,ground(u,w),w);const M=new T.Vector3(ground(u-e,w)-ground(u+e,w),2*e,ground(u,w-e)-ground(u,w+e)).normalize();q.push(M.x,M.y,M.z)
    if(i<n&&j<n){const o=j*(n+1)+i;(i+j)%2?index.push(o,o+n+1,o+1,o+1,o+n+1,o+n+2):index.push(o,o+n+1,o+n+2,o,o+n+2,o+1)}}
   const g=new T.BufferGeometry(v,null,index);g.setAttribute('normal',new T.Float32BufferAttribute(q,3))
   const m=new T.Mesh(g,soil);m.castShadow=true;m.renderOrder=1;m.raycast=()=>{};shape.add(m)
  }
 }

 // ── Grass ──
 const PATCH=11,FAR=3
 const grow=field(k,here,ground,rnd,{name:'grass',firm:true,lib:lib+'uniform vec4 feet;',bend:`
{vec2 o=(model*vec4(spot.xyz,1.)).xz;vec4 k=texture(cover,sheet(o)),w=smoothstep(.46,.54,above4(o));float y=tall(o),far=distance(o,eye.xz);
float up=tall(o+vec2(.5,0.))-tall(o-vec2(.5,0.)),side=tall(o+vec2(0.,.5))-tall(o-vec2(0.,.5));
float size=(1.-smoothstep(.12,.34,k.r))*(1.-smoothstep(.05,.2,k.g))*smoothstep(.62,.95,k.b)*smoothstep(1.,1.5,y)*(1.-smoothstep(.7,.95,length(vec2(up,side))))*(1.-smoothstep(${PATCH*2}.,${PATCH*3-2}.,far));
size*=(.62+k.a*.75)*smoothstep(.8,2.4,far)*(.55+.6*w.x+.3*w.w)*(1.-.7*w.y);
vec2 lift=(at.xz-o)*size;float h=p.y*size;
lift+=h*h*(vec2(.5,.3)*(sin(time*1.7+o.x*.35+o.y*.5)+.5*sin(time*3.1+o.x*1.3))+.25)*(.2+2.*w.z);
vec2 off=o-feet.xy;float d=length(off);if(d<.75&&abs(feet.z-y)<.6){lift+=off/max(d,.05)*(.75-d)*h*1.6;h*=.45+.55*d/.75;}
at=vec3(o.x+lift.x,y+h-.02,o.y+lift.y);
vec3 c=meadow(o,k.a);c=mix(c,c*vec3(.55,.8,.6),w.x);c=mix(c,c*vec3(1.15,1.,.6),w.w);c=mix(c,c*vec3(1.1,1.,.7),w.z);c=mix(c,vec3(.9),w.y);
tint=mix(c*.62,mix(c*1.22,vec3(.95,.86,.42),grow.w*k.a*.4),color.r);if(color.g>.5)tint=mix(vec3(.98,.93,.86),mix(vec3(.96,.72,.22),vec3(.92,.42,.46),step(.5,fract(grow.w*7.))),step(.35,fract(grow.w*13.)));
lean=vec3(0.,1.,0.);}`,skin:'dim=texture(cover,sheet(at.xz)).b;'},{size:PATCH,tufts:760,far:FAR})

 // ── The sea ──
 const surface=sea(k,{name:'sea',firm:true,lib:lib+'uniform vec3 deep,shallow,skyLow;',skin:`
vec2 w=at.xz;float t=time*.55;float depth=at.y-tall(w);if(depth<0.)discard;
vec4 a=grain(w*1.1+vec2(t*.9,t*.5)),b=grain(w*.8-vec2(t*.6,t*.8));
vec2 r=(a.rg+b.gr-1.)*.13;n=normalize(vec3(r.x,1.,r.y));
vec3 look=normalize(-near);float f=pow(clamp(1.-dot(look,n),0.,1.),4.);
vec3 c=mix(shallow,deep,smoothstep(.15,2.3,depth+(a.b-.5)*.5));
float curl=depth*5.2-time*.8+(a.b+b.b)*1.8,band=smoothstep(.80,.92,sin(curl))*(1.-smoothstep(.15,1.,depth))*.6+1.-smoothstep(.02,.13,depth+(a.a-.5)*.08);
band+=smoothstep(.79,.84,a.r*.5+b.g*.5)*.35*smoothstep(.6,1.4,depth);
c=mix(c,vec3(.95,.98,.96),clamp(band,0.,1.)*.8);
base=vec4(c,mix(.55,1.,smoothstep(.0,1.5,depth)));base.a=max(base.a,band*.8);
extra+=skyLow*f*.5+sunInk*pow(max(dot(reflect(-sunWay,n),look),0.),220.)*1.6;`})

 // ── The sky ──
 heaven(k,{name:'sky',clear:true,firm:true,lib:lib+`uniform vec3 skyTop,skyLow,sunDisc,cloudInk;uniform float stars,cloudy;uniform sampler2D fluff;
float over(vec2 p){return textureLod(fluff,p*.052+time*.0005,0.).r*.62+textureLod(fluff,p*.21-time*.0007,0.).r*.3+textureLod(fluff,p*.83,0.).g*.1;}`,skin:`
vec3 d=normalize(near);float h=max(d.y,0.),s=max(dot(d,sunWay),0.);
vec3 c=mix(skyLow,skyTop,pow(smoothstep(-.02,.75,h),.7));
c+=sunDisc*(pow(s,6.)*.10+pow(s,48.)*.16+pow(s,900.)*.5+smoothstep(.99945,.9998,s)*1.5);
if(h>0.){
vec2 to=normalize(sunWay.xz+1e-4),p=d.xz/(h+.17);
vec3 lit=cloudInk*(above*.9+sunInk*.34),dark=mix(cloudInk*above,skyTop,.45)*.92;
float m=over(p),k=smoothstep(.0,.09,m-.66+cloudy*.3)*smoothstep(.05,.3,h);
if(k>0.)c=mix(c,mix(dark,lit,smoothstep(-.02,.075,m-over(p+(to-p*.35)*.16)+.012))+sunDisc*pow(s,12.)*(1.-k)*.6,k*.94);}
c=mix(mist.rgb,c,smoothstep(0.,.11,h));
base.rgb=c+(grain(gl_FragCoord.xy).r-.5)*.006;`})

 return {...p,free,shade,seal,lanes,surface,rnd,grow,sky,lib}
}
