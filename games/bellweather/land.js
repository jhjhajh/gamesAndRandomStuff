// The land the town stands on: hills, water, lanes, grass, sky and weather.
// It is laid out like the map in the clue book. North is -z, the sea lies at height 0, and one unit is about a metre.
const {sin,cos,abs,min,max,hypot,floor,PI:pi}=Math
const clamp=(v,a=0,b=1)=>min(b,max(a,v)),mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)}
// The square of land that is worked out, and how finely: heights twice a unit, paths and paving eight times.
export const X0=-64,Z0=-84,SIZE=128
const TALL=256,FINE=1024

// Where each open-air room stands. The rooms themselves are built round their own middle and moved here.
export const spots={garden:[-28,8],station:[-30,30],square:[0,2],bridge:[24,-21.9],mill:[-27,-32],harbour:[22,-48]}
// Water, as one shape: the bay in the north-east and the river that runs into it.
export const water=[26,-96,31,-76,37,-64,37,-55,31,-52.6,15,-52.2,9,-47,8,-38,9,-30,6.5,-24,8,-19.5,-6,-20.5,-20,-19,-36,-20.5,-52,-19.5,-72,-20,-72,-13,-52,-14.5,-34,-13.5,-18,-14.6,-4,-14.2,6,-14,14,-11.5,26,-12.5,36,-15,40.5,-20,41,-27,45,-32,53,-34,72,-32,72,-96]
// Hills: middle, reach, height. The last few stand along the coast and hide the open sea.
const hills=[[-10,-70,22,10.5],[-27,-33,12,2.1],[2,-1,20,.9],[-29,8,13,.7],[-62,-50,20,9],[-63,-2,12,7],[-62,30,20,8],[62,2,16,8],[58,30,20,9],[-36,-88,24,9],[14,-88,16,6],[-6,46,16,4],[-40,48,18,6],[30,46,18,5]]
// Level ground to build on: middle, half its width and depth, height, and how far it takes to run out into the land round it.
const pads=[[-28,8,5,5,1.55],[-30,30,5,5,1.3],[0,2,7.5,7.5,1.7],[-27,-32,5,5,3.2],[24,3,5,4,1.5],[-10,-70,5,5,10.5],[-3,-29,3.5,2.6,1.5],
 // The harbour: a bank of sand, the land behind the quay, the berth in front of it, and the channel.
 [17.5,-48,4.5,2,-.35],[15,-45.5,2,1.2,-.35],[19.8,-45.2,1.2,1.6,-.35],[22,-54.6,6,1.8,1.25],[20.1,-49.4,2,1.3,-.35,.9],[24.7,-49,2,1.8,-1.5,1],[24.5,-46,2.1,1.6,-1.5,1.2],[25.4,-44.2,3,.6,-1.5,1.8],
 [15.9,-52.6,1.7,.2,.6,.9],[15.9,-51.4,1.7,.2,.25,.9],[15.9,-50.2,1.7,.3,-.1,.9],
 [-46,-9,2.5,2.5,1.4],[5.2,-23.4,1.8,2.6,2.8],[42.6,-23.4,1.6,2.6,2.8]]
// The railway, once round. It is level where it stops, and crosses the bay on a viaduct.
export const DECK=2.86
export const line=[[-30,27],[-38,27],[-45,25],[-50,18],[-51.5,6],[-51.5,-8],[-51.5,-20],[-50,-36],[-45,-49],[-36,-56],[-25,-55.5],[-12,-51],[0,-52],[8,-50],[9,-44.5],[4,-39.5],[-5,-38.5],[-13,-36.5],[-16.5,-31.5],[-12.5,-26],[-4,-24],[7,-24],[24,-24],[41,-24],[48,-21],[51,-12],[51,0],[49,14],[44,23.5],[35,27],[10,27],[-12,27]]
// Lanes and footpaths: width, then the points.
export const paths=[
 [2.2,-28,12.6,-27,15,-23,16.6,-21.5,22,-21.5,28,-23,31,-27,32],[2,-23,16.6,-14,14,-6,10.5,1,8.4],[2.4,1,8.4,8,9,15,8.4,24,8.2],
 [2,24,8.2,33,6,40,-2,43,-12,44.2,-19.4,43.2,-22,40.8,-23],[1.5,-27,15,-35,12,-41,4,-45.5,-6.5],[1.3,-45.5,-6.5,-48.3,-8.7,-47.95,-12,-48.25,-17,-47.9,-21.8,-44,-25,-36,-25,-28,-25.6],
 [2,5,-24,1,-26.4,-4,-26.6,-14,-23,-22,-23.6,-27,-26.6],[1.8,1,-26,.8,-30,-1.2,-34,-5,-37,-8,-43,-6,-49,0,-54.6,5,-57,14,-55.6,26,-54.6],
 [1.5,5,-57,6,-63,1,-65,-5,-62.6,-9.2,-61.4,-10.6,-63,-10,-65.8],[1.4,5,9.3,6,15,8.4,20,12,23.4],
 [1.5,-21.9,-23.8,-22.3,-25.6,-22.8,-27.2],[1.4,-27,-26.6,-26.6,-28,-26.4,-29.4],[2.1,-23.6,-28.6,-26.2,-29.6,-29,-29.1],[1.3,-23.5,-28.8,-22.8,-30.6,-22.9,-32.6,-23.4,-33.8] // the mill's yard
]

const bump=(x,z)=>sin(x*.31+1)*cos(z*.27)+.5*sin(x*.73-z*.61+2)+.25*sin(x*1.7+z*1.3)
// Bellweather is an island. This is how far a point lies inside the coast.
export const inland=(x,z)=>26-hypot(max(0,abs(x)-38),max(0,abs(z-Z0-SIZE/2)-38))-max(.5,2.2+1.2*bump(x*.8,z*.8))

export function land(k){
 const {T,scene,renderer,group}=k,N=TALL,cell=SIZE/N
 // Shapes are drawn on a canvas in units of the world, and read back as numbers.
 const pen=n=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.scale(n/SIZE,n/SIZE);x.translate(-X0,-Z0);x.lineCap=x.lineJoin='round';return x}
 const round=(c,p)=>{const n=p.length;c.beginPath();c.moveTo((p[n-2]+p[0])/2,(p[n-1]+p[1])/2);for(let i=0;i<n;i+=2)c.quadraticCurveTo(p[i],p[i+1],(p[i]+p[(i+2)%n])/2,(p[i+1]+p[(i+3)%n])/2);c.closePath()}
 const curve=(list,closed)=>new T.CatmullRomCurve3(list.map(([x,z])=>new T.Vector3(x,0,z)),closed)
 const dots=(d,at=0)=>{const o=new Float32Array(d.length/4);for(let i=0;i<o.length;i++)o[i]=d[i*4+at]/255;return o},read=(c,n)=>c.getImageData(0,0,n,n).data
 // Three passes of a plain average come close to a soft blur.
 function blur(a,n,r){
  const b=new Float32Array(a.length),sums=new Float32Array(n),k=1/(2*r+1),row=j=>clamp(j,0,n-1)*n
  for(let t=0;t<3;t++){
   for(let j=0;j<n*n;j+=n){let s=0;for(let i=-r;i<=r;i++)s+=a[j+clamp(i,0,n-1)];for(let i=0;i<n;i++){b[j+i]=s*k;s+=a[j+min(n-1,i+r+1)]-a[j+max(0,i-r)]}}
   sums.fill(0);for(let j=-r;j<=r;j++)for(let i=0,q=row(j);i<n;i++)sums[i]+=b[q+i]
   for(let j=0;j<n;j++){const q=j*n,u=row(j+r+1),v=row(j-r);for(let i=0;i<n;i++){a[q+i]=sums[i]*k;sums[i]+=b[u+i]-b[v+i]}}
  }
  return a
 }
 const track=curve(line,true)

 // ── Heights ──
 const sea=pen(N);sea.fillStyle='#fff';round(sea,water);sea.fill()
 const wet=blur(dots(read(sea,N)),N,5),tall=new Float32Array(N*N)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const x=X0+(i+.5)*cell,z=Z0+(j+.5)*cell,w=wet[j*N+i];let h=1.15+.16*bump(x,z)
  for(const [a,b,r,t] of hills){const d=hypot(x-a,z-b)/r;if(d<1)h+=t*(1-smooth(.1,1,d))*(1+.06*bump(x*1.4,z*1.4))}
  h=mix(h,.55,smooth(.06,.4,w));h=mix(h,-2.7,smooth(.36,.86,w))
  // All round, the land ends in cliffs and beaches.
  tall[j*N+i]=mix(-2.7,h,smooth(0,5.5,inland(x,z)))
 }
 const level=(x,z,v,k)=>{const i=floor((x-X0)/cell),j=floor((z-Z0)/cell);if(i>=0&&j>=0&&i<N&&j<N){const n=j*N+i;tall[n]=mix(tall[n],v,k)}}
 const each=(x0,x1,z0,z1,f)=>{for(let j=floor((z0-Z0)/cell);j<=(z1-Z0)/cell;j++)for(let i=floor((x0-X0)/cell);i<=(x1-X0)/cell;i++)f(X0+(i+.5)*cell,Z0+(j+.5)*cell)}
 const ground=(x,z)=>{const u=clamp((x-X0)/cell-.5,0,N-1.001),v=clamp((z-Z0)/cell-.5,0,N-1.001),i=floor(u),j=floor(v),n=j*N+i,a=u-i,b=v-j;return mix(mix(tall[n],tall[n+1],a),mix(tall[n+N],tall[n+N+1],a),b)}
 for(const [x,z,w,d,h,s=4] of pads)each(x-w-s,x+w+s,z-d-s,z+d+s,(a,b)=>level(a,b,h,1-smooth(0,s,hypot(max(0,abs(a-x)-w),max(0,abs(b-z)-d)))))
 // A lane or a railway lies level from side to side, and climbs no faster than the ground round it does on average.
 function lay(p,n,wide,soft,least,k,closed){
  const at=i=>closed?(i%n+n)%n:clamp(i,0,n-1),bed=p.map(q=>max(least(q),ground(q.x,q.z)))
  const out=p.map((q,i)=>{let s=0;for(let k=-9;k<=9;k++)s+=bed[at(i+k)];return s/19})
  p.forEach((q,i)=>{const r=wide+soft;each(q.x-r,q.x+r,q.z-r,q.z+r,(a,b)=>{if(ground(a,b)>.45)level(a,b,out[i],(1-smooth(wide,r,hypot(a-q.x,b-q.z)))*k)})})
  return out
 }
 const RUN=520,rails=Array.from({length:RUN},(_,i)=>({p:track.getPointAt(i/RUN)}))
 const lanes=paths.map(([w,...p])=>{const c=curve(Array.from({length:p.length/2},(_,i)=>[p[i*2],p[i*2+1]])),n=floor(c.getLength()/.5)+1;return {w,p:Array.from({length:n},(_,i)=>c.getPointAt(i/(n-1)))}})
 for(const {w,p} of lanes)lay(p,p.length,w/2+.1,1.2,()=>.6,.5)
 lay(rails.map(r=>r.p),RUN,1.2,1.8,q=>abs(q.z+24)<2&&q.x>3&&q.x<45?DECK:1.42,.6,true).forEach((y,i)=>rails[i].y=y+.06)

 // ── Paths, paving and shade ──
 const top=pen(FINE);top.globalCompositeOperation='lighter'
 top.strokeStyle='#f00';for(const {w,p} of lanes){top.lineWidth=w;top.beginPath();for(const q of p)top.lineTo(q.x,q.z);top.stroke()}
 top.fillStyle='#0f0';for(const p of k.paved||[]){round(top,p);top.fill()}
 // Nothing grows where something is built.
 top.strokeStyle=top.fillStyle='#00f';top.lineWidth=2.6;top.beginPath();for(const {p} of rails)top.lineTo(p.x,p.z);top.closePath();top.stroke()
 for(const [x,z,w,d] of pads)if(x!==-28)top.fillRect(x-w,z-d,2*w,2*d)
 const drawn=read(top,FINE),red=blur(dots(drawn),FINE,3),green=blur(dots(drawn,1),FINE,1),paving=blur(dots(drawn,1),FINE,3),built=dots(drawn,2),cover=new Uint8Array(FINE*FINE*4)
 const free=(x,z)=>{const i=floor((x-X0)*8),j=floor((z-Z0)*8),n=j*FINE+i;return i>=0&&j>=0&&i<FINE&&j<FINE&&red[n]<.1&&green[n]<.1&&!built[n]}
 const dim=new Float32Array(N*N)   // how much of the sky is hidden
 const shade=(x,z,w,d,h=1)=>each(x-w/2,x+w/2-cell,z-d/2,z+d/2-cell,(a,b)=>{const i=floor((a-X0)/cell),j=floor((b-Z0)/cell);if(i>=0&&j>=0&&i<N&&j<N)dim[j*N+i]=max(dim[j*N+i],h)})
 function seal(){
  // Shade, and where the grass is darker, change slowly. They are worked out twice a unit, and in between for each finer dot.
  const d=blur(dim.slice(),N,1),dark=d.map((_,i)=>clamp(.5+.28*bump((X0+(i%N+.5)*cell)*.35,(Z0+(floor(i/N)+.5)*cell)*.35))),s=N/FINE
  for(let j=0;j<FINE;j++){
   const v=clamp((j+.5)*s-.5,0,N-1.001),b=floor(v)
   for(let i=0;i<FINE;i++){
    const n=j*FINE+i,k=n*4,u=clamp((i+.5)*s-.5,0,N-1.001),a=floor(u),q=b*N+a,x=u-a,y=v-b,D=(1-x)*(1-y),E=x*(1-y),F=(1-x)*y,G=x*y
    cover[k]=red[n]*255;cover[k+1]=paving[n]*255;cover[k+2]=255-183.6*(d[q]*D+d[q+1]*E+d[q+N]*F+d[q+N+1]*G);cover[k+3]=255*(dark[q]*D+dark[q+1]*E+dark[q+N]*F+dark[q+N+1]*G)
   }
  }
  renderer.sheets.cover.needsUpdate=true
 }
 let seed=77;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647}
 const speck=new Uint8Array(128*128*4);for(let i=0;i<speck.length;i++)speck[i]=rnd()*255
 // What clouds are made of: soft lumps, finer and finer, laid over one another. The sheet meets itself on every side.
 const PUFF=256,fluff=new Uint8Array(PUFF*PUFF*4),dice=Float32Array.from({length:4096},(_,i)=>abs(sin(i*127.1+3)*43758.5453)%1),heaps=new Float32Array(PUFF*PUFF),soft=new Float32Array(PUFF*PUFF)
 for(let o=0,n=5,s=.5;o<6;o++,n*=2,s/=2){
  const e=Array.from({length:PUFF},(_,i)=>{const x=i/PUFF*n,u=floor(x);return [u,(u+1)%n,smooth(u,u+1,x)]})
  for(let j=0,k=0;j<PUFF;j++){
   const [v,V,q]=e[j],r=v*n+o*617,R=V*n+o*617
   for(let i=0;i<PUFF;i++,k++){const [u,U,p]=e[i],a=dice[r+u&4095],b=dice[r+U&4095],c=dice[R+u&4095],d=dice[R+U&4095],w=a+(b-a)*p+(c-a+(a-b-c+d)*p)*q;heaps[k]+=s*(1-abs(2*w-1));soft[k]+=s*w}
  }
 }
 for(let k=0;k<PUFF*PUFF;k++){fluff[k*4]=heaps[k]*255;fluff[k*4+1]=soft[k]*255}
 renderer.sheets.fluff=new T.DataTexture(fluff,PUFF,PUFF,T.RepeatWrapping)
 renderer.sheets.land=new T.DataTexture(tall,N,N);renderer.sheets.cover=new T.DataTexture(cover,FINE,FINE);renderer.sheets.speck=new T.DataTexture(speck,128,128,T.RepeatWrapping)

 // ── How the ground looks ──
 // Paths, stones and sand are worked out for every dot of the screen, so they stay sharp however close you stand.
 const lib=`
uniform highp sampler2D land;uniform sampler2D cover,speck;uniform vec3 grassA,grassB;uniform vec2 tide;
vec2 sheet(vec2 p){return (p-vec2(${X0}.,${Z0}.))/${SIZE}.;}
float tall(vec2 p){return texture(land,sheet(p)).r;}
vec4 grain(vec2 p){return texture(speck,p/128.);}
// The same without asking the neighbours how far apart they are, for what jumps from stone to stone and for what only some dots need.
vec4 pick(vec2 p){return textureLod(speck,p/128.,0.);}
vec3 meadow(vec2 p,float dry){float big=grain(p*.7).r*.6+grain(p*2.1).g*.4;return mix(grassA,grassB,smoothstep(.2,.8,big*.6+dry*.5));}
`
 const soil=new T.MeshLambertMaterial();soil.look={name:'soil',firm:true,lib,skin:`
// What is painted on the ground leans with the height, so that it does not run down a steep side in streaks.
vec2 u=at.xz+at.y*vec2(.8,-.6);vec4 k=texture(cover,sheet(at.xz)),fine=grain(u*22.),mid=grain(u*5.);
vec3 a=dFdx(near),b=dFdy(near),wide=abs(a)+abs(b);vec2 ux=a.xz+a.y*vec2(.8,-.6),uy=b.xz+b.y*vec2(.8,-.6);
float edge=(mid.r-.5)*.34+(fine.g-.5)*.16;
vec3 c=meadow(at.xz,k.a)*(.9+.2*fine.r);
float way=smoothstep(.44,.52,k.r+edge*.7);
c=mix(c,c*vec3(.72,.7,.55),smoothstep(.26,.44,k.r+edge*.7));
c=mix(c,mix(vec3(.66,.45,.25),vec3(.78,.58,.35),mid.g)*(.9+.2*fine.b),way);
float beach=1.-smoothstep(.5,.78,at.y+edge*.6);
c=mix(c,mix(vec3(.84,.68,.42),vec3(.93,.79,.53),mid.b)*(.94+.12*fine.r),beach);
c=mix(c,c*vec3(.62,.6,.62),1.-smoothstep(tide.x+.02,tide.x+.3,at.y+edge*.4));
float bare=lean.y+edge*.26,rock=(1.-smoothstep(.63,.67,bare))*step(.4,at.y);
c*=1.-.3*smoothstep(.76,.68,bare)*step(.4,at.y);
// Rock lies in beds, and each bed is broken into blocks. A block has a face of its own, a worn upper edge, and moss where it can hold on.
if(rock>0.){vec4 big=pick(at.xz*.8);float s=at.y*1.45+(big.r-.5)*1.3+(mid.a-.5)*.14,l=floor(s),t=s-l,f=length(wide),near1=1.-smoothstep(.2,.9,f);
vec2 p=at.xz*.6+vec2(l*3.7,l*1.9)+(mid.rg-.5)*.1,o=floor(p-.5),id=o;float d1=9.,d2=9.;
for(int i=0;i<4;i++){vec2 q=o+vec2(i&1,i>>1);float d=length(q+.2+.6*pick(q*5.+.5).rg-p);if(d<d1){d2=d1;d1=d;id=q;}else d2=min(d2,d);}
vec4 one=pick(id*7.+l*3.+.5),tiny=textureGrad(speck,u*.55,ux*.55,uy*.55);float crack=smoothstep(.02,.08+f,d2-d1),under=smoothstep(.0,.16+f,t);
vec3 r=mix(vec3(.40,.35,.36),vec3(.69,.60,.51),one.r*.65+.35*pick(vec2(l*3.+.5,7.5)).g)*(.76+.18*fine.a+.14*mid.b+.18*tiny.r)*mix(.8,1.1,t);r*=1.-.3*step(.86,tiny.g)*near1;
r*=mix(1.,.45+.55*min(crack,under),near1);r+=r*.3*smoothstep(.8,.93,t)*under*near1;
r=mix(r,vec3(.33,.42,.17)*(.8+.4*fine.r),smoothstep(.45,.75,mid.g*.6+t*.5)*smoothstep(.12,.5,lean.y+.3*(big.g-.4))*.8);
c=mix(c,r,rock);n=normalize(n+rock*((one.gba-.5)*vec3(.9,.5,.9)+vec3(0.,.45*smoothstep(.75,1.,t)-.35*smoothstep(.25,0.,t),0.)*near1));}
if(k.g>.02){vec2 q=at.xz*vec2(1.5,1.85);float row=floor(q.y);q.x+=fract(row*.618)*3.;vec2 id=vec2(floor(q.x),row);vec4 one=pick(id*7.+3.5),tiny=textureGrad(speck,u*.62,ux*.62,uy*.62);
vec2 f=vec2(q.x-id.x,q.y-row),z=vec2(1./1.5,1./1.85);if(one.g>.62){id.x+=.5*floor(f.x*2.);f.x=fract(f.x*2.);z.x*=.5;one=pick(id*vec2(14.,7.)+9.5);}
vec2 m=(abs(f-.5)-.5)*z+.05;float soft=max(max(wide.x,wide.z)*.7,.008),far=1.-smoothstep(.12,.5,soft),out1=length(max(m,0.))+min(max(m.x,m.y),0.),gap=smoothstep(-soft,soft,out1-.03);
vec3 r=mix(mix(vec3(.62,.50,.43),vec3(.84,.71,.58),one.r),vec3(.70,.66,.64),step(.8,one.b)*.8)*(.9+.12*fine.r+.14*tiny.r*far);
r*=1.-.12*step(.82,tiny.g)*far;r*=1.+.16*smoothstep(-.05,.0,out1)*sign(.5-f.y)*far;
r=mix(r,vec3(.38,.31,.24)*(.8+.4*tiny.b),gap*(.35+.5*far));
// The kerb: one more row of stones, laid along the edge.
float rim=smoothstep(.74,.70,k.g),line=smoothstep(.05,.0,abs(k.g-.72));r=mix(r,vec3(.66,.60,.55)*(.88+.14*fine.g+.14*tiny.r*far),rim);r*=1.-.45*line*far;
float pave=smoothstep(.46,.52,k.g);c=mix(c*(1.-.35*smoothstep(.2,.46,k.g)),r,pave);n=normalize(n+pave*vec3(one.a-.5,0.,one.r-.5)*.16);}
base.rgb=c;dim=k.b;`}
 {
  // The land is drawn in 16 pieces, so what lies behind you costs nothing, and after everything that stands on it, so neither does what a house hides. Its corners lie on the points of the table
  // the feet go by, so nobody floats above the ground or sinks into it.
  const Q=4,n=SIZE/Q/cell,step=cell,shape=group(scene);shape.name='land'
  for(let a=0;a<Q;a++)for(let b=0;b<Q;b++){
   const p=[],q=[],index=[],x=i=>X0+a*SIZE/Q+(i+.5)*step,z=j=>Z0+b*SIZE/Q+(j+.5)*step
   for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=x(i),v=z(j),e=.6;p.push(u,ground(u,v),v);const N=new T.Vector3(ground(u-e,v)-ground(u+e,v),2*e,ground(u,v-e)-ground(u,v+e)).normalize();q.push(N.x,N.y,N.z)
    if(i<n&&j<n){const o=j*(n+1)+i;(i+j)%2?index.push(o,o+n+1,o+1,o+1,o+n+1,o+n+2):index.push(o,o+n+1,o+n+2,o,o+n+2,o+1)}}
   const g=new T.BufferGeometry(p,null,index);g.setAttribute('normal',new T.Float32BufferAttribute(q,3))
   const m=new T.Mesh(g,soil);m.castShadow=true;m.renderOrder=1;m.raycast=()=>{};shape.add(m)
  }
 }

 // ── Grass ──
 // One square of tufts is drawn again and again round the camera. Each tuft finds its own height, and stays away from paths.
 const PATCH=11,TUFTS=760,FAR=3
 const look={name:'grass',firm:true,lib:lib+'uniform vec4 feet;',bend:`
{vec2 o=(model*vec4(spot.xyz,1.)).xz;vec4 k=texture(cover,sheet(o));float y=tall(o),far=distance(o,eye.xz);
float up=tall(o+vec2(.5,0.))-tall(o-vec2(.5,0.)),side=tall(o+vec2(0.,.5))-tall(o-vec2(0.,.5));
float size=(1.-smoothstep(.12,.34,k.r))*(1.-smoothstep(.05,.2,k.g))*smoothstep(.62,.95,k.b)*smoothstep(.68,1.,y)*(1.-smoothstep(.7,.95,length(vec2(up,side))))*(1.-smoothstep(${PATCH*2}.,${PATCH*3-2}.,far));
size*=(.62+k.a*.75)*smoothstep(.8,2.4,far);
vec2 lift=(at.xz-o)*size;float h=p.y*size;
lift+=h*h*(vec2(.5,.3)*(sin(time*1.7+o.x*.35+o.y*.5)+.5*sin(time*3.1+o.x*1.3))+.25);
vec2 off=o-feet.xy;float d=length(off);if(d<.75&&abs(feet.z-y)<.6){lift+=off/max(d,.05)*(.75-d)*h*1.6;h*=.45+.55*d/.75;}
at=vec3(o.x+lift.x,y+h-.02,o.y+lift.y);
vec3 c=meadow(o,k.a);tint=mix(c*.62,mix(c*1.22,vec3(.95,.86,.42),grow.w*k.a*.4),color.r);if(color.g>.5)tint=mix(vec3(.98,.93,.86),mix(vec3(.96,.72,.22),vec3(.92,.42,.46),step(.5,fract(grow.w*7.))),step(.35,fract(grow.w*13.)));
lean=vec3(0.,1.,0.);}`,skin:'dim=texture(cover,sheet(at.xz)).b;'}
 const field=[]
 {
  // Five blades to a tuft. One tuft in fourteen is a flower.
  const make=(blades,bloom)=>{
   const p=[],c=[],q=[]
   const corner=(x,y,z,r,g)=>{p.push(x,y,z);c.push(r,g,0);q.push(0,1,0)}
   for(let i=0;i<blades;i++){const a=i*2.4+.4,r=.05+.05*(i%3),x=cos(a)*r,z=sin(a)*r,w=.028+.01*(i%2),h=bloom?.3:.62-.09*(i%4),b=a+1.9;corner(x-cos(b)*w,0,z-sin(b)*w,0,0);corner(x+cos(a)*h*.42,h,z+sin(a)*h*.42,1,0);corner(x+cos(b)*w,0,z+sin(b)*w,0,0)}
   if(bloom)for(let i=0;i<5;i++){const a=i*pi*.4,b=a+pi*.4;corner(0,.44,0,1,1);corner(cos(b)*.075,.47,sin(b)*.075,1,1);corner(cos(a)*.075,.47,sin(a)*.075,1,1)}
   return [p,c,q]
  }
  const seeds=n=>{const s=[],g=[];for(let i=0;i<n;i++){const v=.62+rnd()*.5;s.push((rnd()-.5)*PATCH,0,(rnd()-.5)*PATCH,rnd()*6.3);g.push(v,v*(.75+rnd()*.5),v,rnd())}return [s,g]}
  const kinds=[[make(5),seeds(TUFTS)],[make(2,true),seeds(TUFTS/14|0)]].map(([[p,c,q],[s,g]])=>()=>{const o=new T.BufferGeometry(p);for(const [name,list,n] of [['color',c,3],['normal',q,3],['spot',s,4],['grow',g,4]])o.setAttribute(name,new T.Float32BufferAttribute(list,n));o.boundingSphere={center:new T.Vector3,radius:PATCH*.72+1.5};return o})
  const stuff=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});stuff.look=look
  const shapes=kinds.map(f=>f())
  for(let i=-FAR;i<=FAR;i++)for(let j=-FAR;j<=FAR;j++)if(hypot(i,j)<FAR+.5)for(const g of shapes){
   const m=new T.Mesh(g,stuff);m.userData.at=[i,j];m.raycast=()=>{};m.visible=false;scene.add(m);field.push(m)
   m.onBeforeRender=()=>{g.many=m.userData.many}
  }
 }
 let lush=1
 // Move the squares along with the camera. Far ones have fewer tufts.
 function grow(eye,on=true){
  const a=Math.round(eye.x/PATCH),b=Math.round(eye.z/PATCH)
  for(const m of field){
   const [i,j]=m.userData.at,x=(a+i)*PATCH,z=(b+j)*PATCH,far=max(0,hypot(x-eye.x,z-eye.z)-PATCH*.7),many=floor(m.geometry.attributes.spot.count*lush*(far<6?1:far<14?.62:.34))
   m.visible=on&&many>0&&x>X0&&x<X0+SIZE&&z>Z0&&z<Z0+SIZE;if(!m.visible)continue
   m.position.set(x,ground(x,z),z);m.rotation.y=((a+i)*7+(b+j)*3)%4*pi/2;m.userData.many=many
  }
 }

 // ── The sea ──
 const blue=new T.MeshLambertMaterial({transparent:true,depthWrite:false});blue.look={name:'sea',firm:true,lib:lib+'uniform vec3 deep,shallow,skyLow;',skin:`
vec2 w=at.xz;float t=time*.55;float depth=at.y-tall(w);if(depth<0.)discard;
vec4 a=grain(w*1.1+vec2(t*.9,t*.5)),b=grain(w*.8-vec2(t*.6,t*.8));
vec2 r=(a.rg+b.gr-1.)*.13;n=normalize(vec3(r.x,1.,r.y));
vec3 look=normalize(-near);float f=pow(clamp(1.-dot(look,n),0.,1.),4.);
vec3 c=mix(shallow,deep,smoothstep(.15,2.3,depth+(a.b-.5)*.5));
float curl=depth*5.2-time*.8+(a.b+b.b)*1.8,band=smoothstep(.80,.92,sin(curl))*(1.-smoothstep(.15,1.,depth))*.6+1.-smoothstep(.02,.13,depth+(a.a-.5)*.08);
band+=smoothstep(.79,.84,a.r*.5+b.g*.5)*.35*smoothstep(.6,1.4,depth);
c=mix(c,vec3(.95,.98,.96),clamp(band,0.,1.)*.8);
base=vec4(c,mix(.55,1.,smoothstep(.0,1.5,depth)));base.a=max(base.a,band*.8);
extra+=skyLow*f*.5+sunInk*pow(max(dot(reflect(-sunWay,n),look),0.),220.)*1.6;`}
 const surface=new T.Mesh(new T.PlaneGeometry(1800,1800).rotateX(-pi/2),blue);surface.raycast=()=>{};surface.frustumCulled=false;surface.renderOrder=-1;scene.add(surface)

 // ── The sky ──
 // A sheet held up behind everything. Its corners are moved to where the corners of the picture look.
 const air=new T.MeshBasicMaterial();air.look={name:'sky',clear:true,firm:true,lib:lib+`uniform vec3 skyTop,skyLow,sunDisc,cloudInk;uniform float stars,cloudy;uniform sampler2D fluff;
// How thick the clouds are overhead, and in the banks that stand on the horizon.
float over(vec2 p){return textureLod(fluff,p*.052+time*.0005,0.).r*.62+textureLod(fluff,p*.21-time*.0007,0.).r*.3+textureLod(fluff,p*.83,0.).g*.1;}
float bank(vec2 q){return textureLod(fluff,vec2(q.x*2.+time*.0002,q.y*1.5),0.).r*.62+textureLod(fluff,vec2(q.x*7.,q.y*5.4+.3),0.).r*.27+textureLod(fluff,vec2(q.x*26.,q.y*21.),0.).g*.1;}`,skin:`
vec3 d=normalize(near);float h=max(d.y,0.),s=max(dot(d,sunWay),0.);
vec3 c=mix(skyLow,skyTop,pow(smoothstep(-.02,.75,h),.7));
c+=sunDisc*(pow(s,6.)*.10+pow(s,48.)*.16+pow(s,900.)*.5+smoothstep(.99945,.9998,s)*1.5);
if(h>0.){
vec2 to=normalize(sunWay.xz+1e-4),p=d.xz/(h+.17),q=vec2(atan(d.x,d.z)*.159155,h);float turn=clamp(dot(normalize(d.xz+1e-4),vec2(-to.y,to.x)),-1.,1.);
vec3 lit=cloudInk*(above*.9+sunInk*.34),dark=mix(cloudInk*above,skyTop,.45)*.92;
float m=over(p),k=smoothstep(.0,.09,m-.66+cloudy*.3)*smoothstep(.05,.3,h);
if(k>0.)c=mix(c,mix(dark,lit,smoothstep(-.02,.075,m-over(p+(to-p*.35)*.16)+.012))+sunDisc*pow(s,12.)*(1.-k)*.6,k*.94);
// The banks on the horizon end well below this height.
if(h<.47){m=bank(q)-h*1.75;k=smoothstep(.0,.035,m-.4+cloudy*.22);
if(k>0.)c=mix(c,mix(mix(dark,skyLow,.35),lit,smoothstep(-.05,.1,m-bank(q+vec2(turn*-.012,.03))+h*1.75+.02)),k*.92);}}
c=mix(mist.rgb,c,smoothstep(0.,.11,h));
if(stars>0.&&d.y>0.){vec2 p=d.xz/(d.y+.5)*46.;vec4 g=pick(floor(p)+.5);vec2 q=fract(p)-.5-(g.rg-.5)*.7;c+=step(.86,g.b)*stars*(1.-smoothstep(0.,.09,length(q)))*(.5+.5*sin(time*(1.+g.a*2.)+g.r*40.))*smoothstep(.0,.3,d.y);}
base.rgb=c+(grain(gl_FragCoord.xy).r-.5)*.006;`}
 const sheet=new T.Mesh(new T.PlaneGeometry(2,2),air);sheet.raycast=()=>{};sheet.frustumCulled=false;sheet.renderOrder=90;scene.add(sheet)
 const corners=[[-1,1],[1,1],[-1,-1],[1,-1]],v=new T.Vector3
 sheet.onBeforeRender=(r,_,cam)=>{const a=sheet.geometry.attributes.position;corners.forEach(([x,y],i)=>{v.set(x,y,.99995).unproject(cam);a.setXYZ(i,v.x,v.y,v.z)});a.needsUpdate=true}

 // ── Light and weather ──
 const tone=c=>{const q=new T.Color(c);return [q.r,q.g,q.b]},common=renderer.common
 Object.assign(common,{grassA:tone(0x5b9a45),grassB:tone(0x9cc65a),deep:tone(0x1a6f95),shallow:tone(0x54c4bd),skyTop:tone(0x4b9fe0),skyLow:tone(0xd8ecf2),sunDisc:tone(0xfff1c9),cloudInk:tone(0xffffff),stars:[0],cloudy:[.4],tide:[0,0],feet:[999,999,0,0],mist:[...tone(0xcfe6ee),.0075],hole:[0,0,0,0],aim:[0,0,1,0],veil:[0],home:Array(16).fill(0),yard:Array(16).fill(-9)})
 return {ground,tall,shade,seal,free,track,rails,lanes,surface,rnd,lib,grow,common,tone,set lush(n){lush=n}}
}
