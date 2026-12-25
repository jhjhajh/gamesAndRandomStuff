// The land of Fairweather: its shape, and how ground, grass and water look in every weather.
import {plot,noise,field,sea,heaven,dice,clamp,mix,smooth,lib as reading} from '../common/land.js'
import {weave,crag} from './weave.js'
import {VAULT} from './clouds.js'
import {waters,RINGS} from './water.js'
import {X0,Z0,SIZE,lie,mesas,coast,rocks,pads,paths,river,spots,heaps,runs,stairs,shores,ramps,pools} from './valley.js'
import {climate} from './climate.js'
import {mountains} from './far.js'
const {abs,sin,cos,min,max,hypot,log,sqrt,floor}=Math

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
// The same ones are asked for again and again while the page opens, so each is worked out once.
const known=new Float32Array(512*512).fill(9),held=(i,j)=>{if(i<-256||j<-256||i>255||j>255)return lump(i,j);const n=(i+256)*512+j+256,v=known[n];return v<9?v:known[n]=lump(i,j)}
const lumps=(x,z)=>{const i=floor(x),j=floor(z);let a=x-i,b=z-j;a*=a*(3-2*a);b*=b*(3-2*b);const p=held(i,j),q=held(i,j+1);return (p+(held(i+1,j)-p)*a)*(2-2*b)+(q+(held(i+1,j+1)-q)*a)*2*b-1}
const rough=(x,z,size)=>.68*lumps(x/size,z/size)+.32*lumps((x*.8-z*.6)*2.3/size+9,(x*.6+z*.8)*2.3/size)
// How far a point lies inside the coast, and how steeply the land comes down there.
// This is asked for every dot of the land and of the mountains, so the line lies ready as plain numbers.
const shore=Float64Array.from([...shores[0],...coast,...shores[1]].flat())
export function inland(x,z){
 let best=1e9,side=1,steep=0
 for(let i=3;i<shore.length;i+=3){
  const a=shore[i-3],b=shore[i-2],s=shore[i-1],u=shore[i]-a,v=shore[i+1]-b,k=((x-a)*u+(z-b)*v)/(u*u+v*v),t=k<0?0:k>1?1:k,X=x-a-u*t,Z=z-b-v*t,l=X*X+Z*Z
  if(l<best){best=l;side=u*Z-v*X<0?1:-1;steep=s+(shore[i+2]-s)*t}
 }
 return [side*sqrt(best),steep]
}
// The third channel of the soft noise: round heads that press against each other, big ones made of small ones. The clouds are made of it.
function billow({data}){
 const N=256,put=(cells,k,seed)=>{
  const at=Array.from({length:cells*cells},(_,i)=>[lump(i,seed),lump(seed,i+.5)]),s=cells/N
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){
   const x=i*s,y=j*s,u=floor(x),v=floor(y);let best=9
   for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const p=at[(v+b+cells)%cells*cells+(u+a+cells)%cells],X=u+a+p[0]-x,Y=v+b+p[1]-y,d=X*X+Y*Y;if(d<best)best=d}
   data[(j*N+i)*4+2]+=k*max(0,1-best*1.25)
  }
 }
 put(6,130,3);put(13,75,7);put(29,50,11)
}
// How near a point lies to a line of points, and what the line is like there: [distance, x, z, and the rest mixed].
function along(line,x,z){
 let best=1e9,at=1,far=0
 for(let i=1;i<line.length;i++){
  const p=line[i-1],q=line[i],u=q[0]-p[0],v=q[1]-p[1],t=clamp(((x-p[0])*u+(z-p[1])*v)/(u*u+v*v)),X=x-p[0]-u*t,Z=z-p[1]-v*t,d=X*X+Z*Z
  if(d<best){best=d;at=i;far=t}
 }
 return [sqrt(best),...line[at-1].map((n,k)=>mix(n,line[at][k],far))]
}

export function land(k){
 const {T,scene,group}=k,here={X0,Z0,SIZE},p=plot(k,here),{N,cell,ground,tall}=p,rnd=dice(77)

 // ── Its shape ──
 const pairs=Array.from({length:lie.length/3},(_,i)=>lie.slice(i*3,i*3+3)),plain=rubber([...pairs,...runs.bench.slice(1,-1)]),C=66,broad=new Float32Array(C*C)
 for(let j=0;j<C;j++)for(let i=0;i<C;i++)broad[j*C+i]=plain(X0-1+i*2,Z0-1+j*2)
 p.raise((x,z)=>{const u=(x-X0+1)/2,v=(z-Z0+1)/2,i=floor(u),j=floor(v),a=u-i,b=v-j,n=j*C+i;return mix(mix(broad[n],broad[n+1],a),mix(broad[n+C],broad[n+C+1],a),b)})
 p.blur(tall,N,2)
 const tables=mesas.map(([h,r,...o])=>[h,p.inside(o,r)])
 // Along what slides, rolls or falls the ground is smooth. How far a point lies from all of that, if it is less than five metres:
 const tracks=[runs.bench,runs.van,runs.ditch,runs.spill,stairs].map(l=>[l,...[0,1].flatMap(k=>[min(...l.map(p=>p[k]))-5,max(...l.map(p=>p[k]))+5])])
 const calm=(x,z)=>{let d=5;for(const [l,a,b,c,e] of tracks)if(x>a&&x<b&&z>c&&z<e)d=min(d,along(l,x,z)[0]);return d}
 p.raise((x,z,n)=>{
  let h=tall[n]
  // Small rises and hollows, more of them the higher one gets.
  h+=((.5+.06*max(0,h-4))*rough(x,z,9)+.16*rough(x+40,z,3.1))*smooth(.5,5,calm(x,z))
  // Raised ground breaks off along a ragged edge.
  for(const [top,m] of tables)if(m[n]>.02)h=mix(h,max(h,top),smooth(.3,.62,m[n]+.16*rough(x+9,z,4.4)+.07*rough(x,z+30,1.7)))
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
 // Water that stands lies in a bowl.
 for(const [x,z,w,d,h,deep] of pools)p.each(x-w-1,x+w+1,z-d-1,z+d+1,(a,b)=>p.level(a,b,min(ground(a,b),h+.1-(deep+.1)*smooth(1.04,.62,hypot((a-x)/w,(b-z)/d))),1))
 line(runs.bench,3,(x,z,off,h)=>p.level(x,z,h,1-smooth(.8,3,off)));line(runs.van,3,(x,z,off,h)=>p.level(x,z,h,1-smooth(1,3,off)))
 // What slides to the table, and what runs into the pond, does so in a ditch between two low banks.
 for(const l of [runs.ditch,runs.spill])line(l,2.6,(x,z,off,h)=>p.level(x,z,h+.42*smooth(.45,1,off),1-smooth(1.2,2.6,off)))
 const lanes=p.lanes(paths)
 for(const {w,p:q} of lanes)p.lay(q,w/2+.1,1.2,()=>.6,.4)
 for(const l of ramps)line(l,2.4,(x,z,off,h)=>p.level(x,z,h,1-smooth(.95,2.4,off)))
 // Under the stairs there is room for them, and at their upper end the grass is as high as the last step.
 {const [[x,z,h]]=stairs;p.flat([[x,z+2,2.6,1.9,h,.8]])}
 line(stairs,1.5,(x,z,off,h)=>z<stairs[0][1]+.3&&p.level(x,z,min(ground(x,z),h-.4),off<1.2?1:0))
 // Every place that has a height has just that one.
 p.flat([...Object.entries(spots).filter(([n])=>!/chimney|bridge|needle|buffers|tunnel|pond|stairs/.test(n)).map(([,s])=>s),...heaps].map(([x,z,h])=>[x,z,.5,.5,h,1.8]))
 // Rocks that stand alone. Their sides are nearly upright, and no two are quite round.
 for(const [x,z,h,r] of rocks)p.each(x-r-3,x+r+3,z-r-3,z+r+3,(a,b)=>{const t=Math.atan2(a-x,b-z),d=hypot(a-x,b-z)-r*(1+.12*sin(t*3+x)+.07*sin(t*5+z));p.level(a,b,h,1-smooth(.1,1.3,d))})
 // Nothing grows in a ditch either.
 const {free,shade,seal}=p.cover([...lanes,...p.lanes([runs.ditch,runs.spill].map(l=>[.9,...l.flatMap(([x,z])=>[x,z])]))],[],top=>{
  for(const [x,z,w,d] of pads.slice(0,2))top.fillRect(x-w,z-d,2*w,2*d)
  // The bed of the river is gravel and stones.
  top.strokeStyle='#b00';top.lineCap='butt';for(let i=1;i<river.length;i++){const [a,b]=river[i-1],[c,d,,w]=river[i];top.lineWidth=w*1.9;top.beginPath();top.moveTo(a,b);top.lineTo(c,d);top.stroke()}
  // Two ruts along every path that is wide enough for a cart.
  top.strokeStyle='#0c0';top.lineWidth=.17;for(const {w,p:q} of lanes)if(w>1.55)for(const s of [-1,1]){top.beginPath();q.forEach((a,i)=>{const b=q[min(i+1,q.length-1)],c=q[max(0,i-1)],l=hypot(b.x-c.x,b.z-c.z)||1,o=s*(.4+.05*sin(i*.7));top.lineTo(a.x+(b.z-c.z)/l*o,a.z-(b.x-c.x)/l*o)});top.stroke()}
 })
 noise(k,rnd);billow(k.renderer.sheets.fluff);const sky=climate(k,p);k.renderer.weave=weave;Object.assign(k.renderer.sheets,{grit:k.renderer.sheets.speck,wool:k.renderer.sheets.fluff})

 // ── How the ground looks ──
 const lib=reading(here)+crag.lib+RINGS
 // Grass has another green in every weather. Where there is none it is short and pale. It has not grown for seven years.
 const green=`vec3 turf(vec2 p,float dry,vec4 w){vec3 c=meadow(p,dry),g=c;float still=(1.-min(1.,w.x+w.y+w.z+w.w))*(1.-woke);
c=mix(c,mix(vec3(.30,.42,.33),vec3(.62,.75,.57),smoothstep(.15,.5,g.r)),still);c=mix(c,g*vec3(.30,.66,.36),w.x);c=mix(c,g*vec3(.8,.94,.9),w.y);c=mix(c,g*vec3(.92,1.06,.52),w.z);return mix(c,g*vec3(1.13,1.,.42),w.w);}
// Short blades, painted on the ground between those that stand on it.
float blades(vec2 p,float f){if(f>.05)return .5;vec2 q=vec2(p.x*.8+p.y*.6,p.y*.8-p.x*.6),w=(textureLod(wool,p*.12,0.).rg-.5)*.7;return mix(max(grain((p+w)*vec2(30.,6.)).r*.95,max(grain((q+w)*vec2(27.,5.5)).g,grain((p.yx-w)*vec2(33.,7.)).b*.9)),.62,smoothstep(.012,.05,f));}
// Stones that lie on a path: where a dot is on one of them, whether it is on one at all, and which one it is.
vec4 stones(vec2 p,float size,float many,float f){vec2 q=p/size,o=floor(q);vec4 a=pick(o*3.+.5+size*90.),b=pick(o*5.+7.5+size*50.);vec2 d=q-o-.3-.4*a.rg;float t=b.r*6.3,r=.13+.2*a.b*a.b;d=vec2(cos(t)*d.x+sin(t)*d.y,(cos(t)*d.y-sin(t)*d.x)*(1.15+.7*b.g));r*=1.+.12*sin(atan(d.y,d.x)*3.+t);return vec4(d/r,smoothstep(r,r-.05-f/size*.7,length(d))*step(1.-many,a.a),b.b);}
`
 // Bleached where the sun is, green where it rains.
 const stone=crag.skin('mix(mix(vec3(.37,.34,.37),vec3(.56,.46,.36),L4.w),vec3(.25,.28,.36),L4.y)','mix(mix(vec3(.70,.64,.58),vec3(.95,.83,.66),L4.w),vec3(.52,.55,.62),L4.y)','mix(mix(mix(vec3(.42,.45,.27),vec3(.66,.54,.36),L4.w*.8),vec3(.16,.35,.12),L4.x),vec3(.36,.38,.40),L4.y)')
 const soil=new T.MeshLambertMaterial();soil.look={name:'soil',firm:true,lib:lib+green,skin:`
vec4 k=texture(cover,sheet(at.xz)),fine=grain(at.xz*22.),mid=grain(at.xz*5.);
vec3 a=dFdx(near),b=dFdy(near),wide=abs(a)+abs(b);float foot=sqrt(length(a)*length(b)),flat1=smoothstep(.72,.95,lean.y),steep=smoothstep(.86,.72,lean.y);
// A steep side is painted from the side, so that nothing runs down it in streaks.
if(steep>0.){vec2 s=vec2(abs(lean.x)>abs(lean.z)?at.z:at.x,at.y);fine=mix(fine,rub(s*22.,foot*22.),steep);mid=mix(mid,rub(s*5.,foot*5.),steep);}
vec2 lawn=at.xz;
if(steep>.5)lawn=vec2(abs(lean.x)>abs(lean.z)?at.z:at.x,at.y);
float edge=(mid.r-.5)*.34+(fine.g-.5)*.16,wander=(texture(wool,at.xz*.11).g-.5)*.9+edge;
vec3 c=turf(lawn,k.a,L4)*(.52+.12*fine.r+.62*mix(blades(lawn,foot),.3+.5*fine.g,steep));
// Grass comes in from both sides of a path, in tongues, and nobody walks on it quite so often in the middle.
float path=smoothstep(.44,.54,k.r+wander*.62*smoothstep(1.,.55,k.r)),rim=smoothstep(.95,.5,k.r);
c=mix(c,c*vec3(.7,.68,.52),smoothstep(.22,.44,k.r+edge*.7)*(1.-path));
if(path>0.){
vec3 earth=mix(vec3(.50,.35,.21),vec3(.74,.57,.36),smoothstep(.2,.8,mid.g*.5+texture(wool,at.xz*.05).g*.6));earth=mix(earth,vec3(.66,.61,.53),none*.6);earth=mix(earth,vec3(.93,.76,.48),L4.w*.7);
float rut=k.g*smoothstep(.2,.6,texture(wool,at.xz*.07+.5).g+edge*.4);earth*=1.-.34*rut;n=normalize(n+vec3(mid.r-.5,0.,mid.b-.5)*.35);
earth=mix(earth,turf(at.xz,k.a,L4)*.85,smoothstep(.93,1.,k.r+edge*.3)*smoothstep(.5,.62,texture(wool,at.xz*.09+.2).g+edge*.5)*(1.-rut)*.8);
float f=foot*2.;vec2 tilt=vec2(0.);
if(foot<.03){vec4 k=grain(at.xz*71.);float o=smoothstep(.03,.006,foot);earth*=1.+o*(.42*(k.r-.5)-.25*step(.9,k.g));n=normalize(n+o*vec3(k.b-.5,0.,k.a-.5)*.4);}
for(int i=0;i<3;i++){float s=i==0?.52:i==1?.27:.13;vec4 o=stones(at.xz+float(i)*3.7,s,i==0?.03+.2*rim:i==1?.07+.33*rim:.12+.3*rim,f);
earth=mix(earth,mix(mix(vec3(.34,.33,.34),vec3(.60,.52,.43),o.w),vec3(.76,.72,.66),step(.8,o.w))*(.75+.4*fine.b)*mix(.55,1.,smoothstep(1.,.75,length(o.xy))),o.z*(1.-smoothstep(.0,s*.4,foot)));tilt=mix(tilt,o.xy*.55,o.z);}
n=normalize(n+vec3(tilt.x,0.,tilt.y));c=mix(c,earth*(.86+.28*fine.b),path);}
float sand=(1.-smoothstep(1.05,1.6,at.y+edge*.8+(mid.a-.5)*.5))*smoothstep(-4.,6.,at.x);
// Sand lies in small waves, as the wind has left it, and here and there a shell looks out of it.
if(sand>0.){vec2 q=at.xz+(textureLod(wool,at.xz*.041,0.).rg-.5)*5.,e=vec2(.006,0.);float s=dot(q,vec2(.86,-.5)),here1=smoothstep(.40,.62,textureLod(wool,at.xz*.031+.6,0.).g),fold=s*24.+4.*sin(dot(q,vec2(.5,.86))*1.7),fade=here1*smoothstep(.05,.012,foot)*sand;
vec4 o=stones(at.xz+5.,.31,.10,foot*2.);vec3 z=mix(vec3(.84,.69,.44),vec3(.97,.86,.62),smoothstep(.25,.75,mid.b*.5+texture(wool,at.xz*.07).g*.5))*(.90+.2*fine.r);
z*=1.-.10*fade*(1.-cos(fold));n=normalize(n+vec3(.86,0.,-.5)*sin(fold)*.15*fade+(vec3(1.,0.,0.)*(texture(wool,at.xz*.045).r-texture(wool,at.xz*.045+e).r)+vec3(0.,0.,1.)*(texture(wool,at.xz*.045).r-texture(wool,at.xz*.045+e.yx).r))*5.*sand);
z=mix(z,mix(vec3(.98,.93,.86),mix(vec3(.93,.66,.54),vec3(.55,.50,.48),step(.72,o.w)),step(.4,o.w))*(.8+.3*fine.b),o.z*smoothstep(.12,.02,foot));n=normalize(n+vec3(o.x,0.,o.y)*.5*o.z*sand);c=mix(c,z,sand);}
c=mix(c,c*vec3(.62,.6,.62),(1.-smoothstep(.05,.42,at.y+edge*.4)));
float bare=lean.y+edge*.26,rock=1.-smoothstep(.76,.81,bare);hold=.72-.1*rock+.32*S4.y*(1.-steep)*smoothstep(.60,.72,texture(wool,at.xz*.045+.3).g+(texture(wool,at.xz*.29).g-.5)*.22+(fine.g-.5)*.05);nag=(mid.r-.5)*.22+(texture(wool,at.xz*.05+at.y*.03).r-.5)*.5+(texture(wool,at.xz*.17+at.y*.11).g-.5)*.4;c*=mix(vec3(1.),vec3(.62,.60,.62),L4.y*(1.-flat1));
c*=1.-.3*smoothstep(.90,.82,bare);
${stone}
// Snow lies in long low drifts. Each has a soft back towards the sea, and a sharp edge with blue shade behind it, as something has combed it that has gone since.
if(L4.y>0.&&rock<1.){vec2 q=vec2(at.x*.93+at.z*.37,at.z*.93-at.x*.37),e=vec2(.0072,0.);float d=smoothstep(60.,20.,length(near)),slope=0.;q.x+=(textureLod(wool,at.xz*.016,0.).g-.5)*10.+(textureLod(wool,at.xz*.06,0.).g-.5)*1.2;
for(int i=0;i<2;i++){float l=i==0?3.9:1.2,w=.014+2.*foot/l,t=fract(.4*float(i)-q.x/l),much=smoothstep(.43,.60,textureLod(wool,q*vec2(.13,.05)/l+.3*float(i),0.).b)*(i==0?smoothstep(150.,60.,length(near)):.4*smoothstep(.035,.012,foot)),lee=smoothstep(0.,w,t)*smoothstep(.30,.05,t);
slope+=(.30*smoothstep(.45,.94,t)*smoothstep(1.,1.-w,t)-.62*lee)*much;dim*=1.-.2*lee*much*L4.y*(1.-rock);}
vec2 s=q*vec2(.174,.05)+.4;slope+=2.4*d*(texture(wool,s).r-texture(wool,s+e).r);
// What is only light and shade must not decide where snow lies.
float up0=n.y;n=normalize(n+(vec3(.93,0.,.37)*slope+vec3(fine.r-.5,0.,fine.b-.5)*.12*d)*L4.y*(1.-rock)*(1.-.6*path));hold-=max(0.,up0-n.y);}
// Where it rains, water stands in every hollow, and each drop makes a ring.
float pool=W4.x*flat1*(1.-rock)*smoothstep(.56,.60,textureLod(wool,at.xz*.045,0.).g+(k.r-.4)*.13+(mid.r-.5)*.05);
if(pool>0.){c=mix(c,c*vec3(.45,.47,.5),pool);vec2 r=ripples(at.xz,smoothstep(26.,12.,length(near)));
n=normalize(mix(n,vec3(0.,1.,0.),pool)+vec3(r.x,0.,r.y)*.35*pool);vec3 v=normalize(near);float f=1.-max(-dot(v,n),0.);extra+=above*pool*(.08+.5*f*f*f);}
base.rgb=c;dim*=k.b;`}
 {
  // Drawn in 16 pieces, so what lies behind you costs nothing. Its corners lie on the points of the table the feet go by.
  // From afar every second point is enough, and further away every fourth. A skirt hides the seams.
  const Q=4,n=SIZE/Q/cell,shape=group(scene);shape.name='land'
  const lists=[1,2,4].map(s=>{const o=[],at=(i,j)=>j*(n+1)+i;for(let j=0;j<n;j+=s)for(let i=0;i<n;i+=s){const a=at(i,j),b=at(i+s,j),c=at(i,j+s),d=at(i+s,j+s);(i/s+j/s)%2?o.push(a,c,b,b,c,d):o.push(a,c,d,a,d,b)}
   const rim=(n+1)**2;for(let e=0;e<4;e++)for(let i=0;i<n;i+=s){const p=j=>e<2?at(j,e?n:0):at(e>2?n:0,j),q=j=>rim+e*(n+1)+j,[a,b]=e===0||e===3?[i+s,i]:[i,i+s];o.push(p(a),q(a),p(b),p(b),q(a),q(b))}return o})
  for(let a=0;a<Q;a++)for(let b=0;b<Q;b++){
   const v=[],q=[],x=i=>X0+a*SIZE/Q+(i+.5)*cell,z=j=>Z0+b*SIZE/Q+(j+.5)*cell,near=rocks.filter(([u,w,,r])=>u>x(0)-r-2&&u<x(n)+r+2&&w>z(0)-r-2&&w<z(n)+r+2)
   const put=(i,j,down)=>{const u=x(i),w=z(j),e=.6,X=ground(u-e,w)-ground(u+e,w),Z=ground(u,w-e)-ground(u,w+e),l=sqrt(X*X+4*e*e+Z*Z);v.push(u,near.some(([a,b,,r])=>hypot(a-u,b-w)<r+2)?-3:ground(u,w)-down,w);q.push(X/l,2*e/l,Z/l)}
   for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)put(i,j,0)
   for(let e=0;e<4;e++)for(let i=0;i<=n;i++)e<2?put(i,e?n:0,.8):put(e>2?n:0,i,.8)
   const g=new T.BufferGeometry(v,null,lists[0]),norm=new T.Float32BufferAttribute(q,3);g.setAttribute('normal',norm)
   const far=lists.slice(1).map(l=>{const f=new T.BufferGeometry;Object.assign(f.attributes,g.attributes);f.setIndex(l);f.boundingSphere=g.boundingSphere;return f})
   // Level ground throws no shadow. Only what is steep does, and it is seen from both sides, because the ground behind an edge is left out.
   // Sixteen parts of it have a shadow of their own, and for the wide one every second point will do.
   const m=new T.Mesh(g,soil),mid=new T.Vector3(x(n/2),6,z(n/2)),up=norm.array,steep=(l,i)=>min(up[l[i]*3+1],up[l[i+1]*3+1],up[l[i+2]*3+1])<.93,F=[],starts=[0],balls=[],S=n/4
   for(let c=0;c<16;c++){
    let low=1e9,high=-1e9;for(let j=(c>>2)*S;j<((c>>2)+1)*S;j++)for(let i=(j*n+c%4*S)*6;i<(j*n+(c%4+1)*S)*6;i+=3)if(steep(lists[0],i))for(let k=0;k<3;k++){const o=lists[0][i+k];F.push(o);low=min(low,v[o*3+1]);high=max(high,v[o*3+1])}
    if(F.length>starts.at(-1)){starts.push(F.length);balls.push(x((c%4+.5)*S),(low+high)/2,z(((c>>2)+.5)*S),hypot(S*cell*.71,(high-low)/2))}
   }
   m.castShadow=F.length>0;k.merged.shadow(m,F,starts,balls)
   {const l=lists[1].slice(0,n*n*1.5),w=m.wide=new T.BufferGeometry;w.attributes.position=g.attributes.position;w.setIndex(l.filter((_,i)=>steep(l,i-i%3)));w.boundingSphere=g.boundingSphere;w.open=true;if(!w.index.count)w.many=0}
   m.renderOrder=1;m.raycast=()=>{};shape.add(m)
   m.onBeforeRender=(r,_,cam)=>{const d=mid.distanceTo(cam.position);m.geometry=d<42?g:far[d<78?0:1]}
  }
 }

 // ── Grass ──
 const PATCH=11,FAR=3
 const grow=field(k,here,ground,rnd,{name:'grass',firm:true,lib:lib+green+'uniform vec4 feet;',bend:`
{vec2 o=(model*vec4(spot.xyz,1.)).xz;vec4 k=texture(cover,sheet(o)),raw=skies(o),w=smoothstep(.2,.8,raw);float y=tall(o),far=distance(o,eye.xz),none=(1.-min(1.,w.x+w.y+w.z+w.w))*(1.-woke);
float up=tall(o+vec2(.5,0.))-tall(o-vec2(.5,0.)),side=tall(o+vec2(0.,.5))-tall(o-vec2(0.,.5));
float size=(1.-smoothstep(.12,.34,k.r))*smoothstep(.62,.95,k.b)*smoothstep(1.25,1.8,y+.3*step(o.x,0.))*(1.-smoothstep(.6,.85,length(vec2(up,side))))*(1.-smoothstep(${PATCH*2}.,${PATCH*3-2}.,far));
size*=(.45+k.a*1.1)*smoothstep(.8,2.4,far)*min(1.22,.74+.2*woke+dot(smoothstep(.2,.8,textureLod(weather,lay(o),3.)),vec4(.63,0.,.38,.43)))*(raw.y<.5?1.:.62*smoothstep(.58,.70,textureLod(wool,o*.045+.3,0.).g+.35*length(vec2(up,side))+.1*fract(grow.w*5.)));
vec2 lift=(at.xz-o)*size;float h=p.y*size,g=gust(o);
lift+=h*h*(vec2(.5,.3)*(sin(time*1.7+o.x*.35+o.y*.5)+.5*sin(time*3.1+o.x*1.3))*(.25+w.w*.4+w.x*.4)*(1.-none)+gale.xy*w.z*(.5+1.7*g));h*=1.-.35*w.z*g;
vec2 off=o-feet.xy;float d=length(off);if(d<.75&&abs(feet.z-y)<.6){lift+=off/max(d,.05)*(.75-d)*h*1.6;h*=.45+.55*d/.75;}
at=vec3(o.x+lift.x,y+h-.02,o.y+lift.y);
vec3 c=turf(o,k.a,w);
tint=mix(c*.6,mix(c*1.24,vec3(.95,.86,.42),grow.w*k.a*.4+.25*w.w),color.r)*(1.+.35*w.z*g*color.r);tint=mix(tint,vec3(.86,.88,.92),step(.5,raw.y)*color.r*.6);tint=mix(tint,vec3(.80,.92,.82),none*color.r*(.25+.35*fract(grow.w*3.)));
if(color.g>.5)tint=mix(vec3(.62,.36,.08),mix(vec3(.96,.92,.86),mix(vec3(.95,.66,.14),vec3(.86,.26,.34),step(.5,fract(grow.w*7.))),step(.35,fract(grow.w*13.))),color.r);
lean=vec3(0.,1.,0.);}`,skin:'dim*=texture(cover,sheet(at.xz)).b;',bare:true},{size:PATCH,tufts:900,far:FAR,blooms:2.3,petals:corner=>{for(let i=0;i<5;i++){const a=i*1.2566,put=(b,r,y,c)=>corner(cos(b)*r,y,sin(b)*r,c,1);put(a,.012,.455,0);put(a+.42,.062,.475,1);put(a,.105,.49,1);put(a,.012,.455,0);put(a,.105,.49,1);put(a-.42,.062,.475,1)}}})

 // ── The sea ──
 const surface=sea(k,{name:'sea',firm:true,bare:true,lib:lib+'uniform vec3 deep,shallow,skyLow;',skin:`
vec2 w=at.xz;float t=time*.55;vec2 out1=abs(sheet(w)-.5);float depth=max(out1.x,out1.y)>.498?2.6:at.y-tall(w);if(depth<0.)discard;
vec4 a=grain(w*1.1+vec2(t*.9,t*.5)),b=grain(w*.8-vec2(t*.6,t*.8));
vec2 r=(a.rg+b.gr-1.)*.13;n=normalize(vec3(r.x,1.,r.y));
vec3 look=normalize(-near);float f=pow(clamp(1.-dot(look,n),0.,1.),4.);
vec3 c=mix(shallow,deep,smoothstep(.15,2.3,depth+(a.b-.5)*.5));
float curl=depth*5.2-time*.8+(a.b+b.b)*1.8,band=smoothstep(.80,.92,sin(curl))*(1.-smoothstep(.15,1.,depth))*.6+1.-smoothstep(.02,.13,depth+(a.a-.5)*.08);
band+=smoothstep(.79,.84,a.r*.5+b.g*.5)*.35*smoothstep(.6,1.4,depth);
c=mix(c,vec3(.95,.98,.96),clamp(band,0.,1.)*.8);
base=vec4(c,mix(.55,1.,smoothstep(.0,1.5,depth)));base.a=max(base.a,band*.8);
// The sun glitters on it, in many small sparks.
extra+=skyLow*f*.5+sunInk*pow(max(dot(reflect(-sunWay,n),look),0.),110.)*(.22+2.8*smoothstep(.58,.76,grain(w*3.1+vec2(t*1.3,-t)).b*.6+grain(w*5.3-t).r*.4));`})

 // ── The sky ──
 heaven(k,{name:'sky',clear:true,firm:true,bare:true,lib:lib+`uniform vec3 skyTop,skyLow,sunDisc,cloudInk;uniform float stars,cloudy;`,far:VAULT,skin:`
vec3 d=normalize(near);float h=max(d.y,0.),s=max(dot(d,sunWay),0.);
vec3 c=mix(skyLow,skyTop,pow(smoothstep(-.02,.75,h),.6));
c+=sunDisc*(pow(s,6.)*.14+pow(s,48.)*.2+pow(s,900.)*.5+smoothstep(.99945,.9998,s)*1.5);
// Fair clouds a long way off, over the mountains and the sea.
if(h>0.){vec2 p=d.xz/(h+.12)*.6;float m=textureLod(wool,p*.09+time*.0004,0.).r*.6+textureLod(wool,p*.33-time*.0006,0.).r*.3+textureLod(wool,p*1.1,0.).g*.1,k=smoothstep(.0,.13,m-.66+cloudy*.3)*smoothstep(.03,.16,h);
if(k>0.)c=mix(c,mix(cloudInk*above*.95,cloudInk*(above*.8+sunInk*.4),smoothstep(-.03,.1,m-textureLod(wool,(p+sunWay.xz*.5)*.09+time*.0004,1.).r*.62-.24)),k*.85);}
c=mix(mist.rgb,c,smoothstep(-.01,.13,h));
vec4 k=clouds();c=c*k.a+k.rgb;
vec4 v=between(d,900.);c=c*v.a+v.rgb;
base.rgb=c+(grain(gl_FragCoord.xy).r-.5)*.008;`})

 const round=mountains(k,{ground,inland,rough,lib,green,rnd})
 const water=waters(k,{lib})
 return {...p,outer:round,water,free,sandy:(x,z)=>ground(x,z)<1.25&&x>0,shade,seal,lanes,surface,rnd,grow,sky,lib,stone,green,along}
}
