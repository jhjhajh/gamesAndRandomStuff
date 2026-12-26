// What stands round the valley: mountains, one behind the other, each paler than the one before it.
import {X0,Z0,SIZE,peaks} from './valley.js'
import {clamp,mix,smooth} from '../common/land.js'
import {VAULT} from './clouds.js'
const {sin,cos,abs,min,max,hypot,floor,sqrt,PI:pi}=Math

// The nearer mountains are a table of heights, `N` dots each way with `CELL` between them, and its first dot lies at AX, AZ.
const N=256,CELL=1.3,AX=-222,AZ=-214
// Rain has run down them for a long time. Every drop takes a little with it where it is quick, and leaves it where it is slow. That is what makes ribs and gullies.
function wear(h,free,rnd,drops){
 const high=(x,y)=>{const i=floor(x),j=floor(y),a=x-i,b=y-j,n=j*N+i;return (h[n]*(1-a)+h[n+1]*a)*(1-b)+(h[n+N]*(1-a)+h[n+N+1]*a)*b}
 while(drops--){
  let x=2+rnd()*(N-5),y=2+rnd()*(N-5),u=0,v=0,speed=1,water=1,load=0
  for(let s=0;s<46;s++){
   const i=floor(x),j=floor(y),a=x-i,b=y-j,n=j*N+i;if(!free[n])break
   const p=h[n],q=h[n+1],r=h[n+N],t=h[n+N+1],old=(p*(1-a)+q*a)*(1-b)+(r*(1-a)+t*a)*b
   u=u*.12-.88*((q-p)*(1-b)+(t-r)*b);v=v*.12-.88*((r-p)*(1-a)+(t-q)*a);const l=sqrt(u*u+v*v);if(l<1e-5)break
   x+=u/=l;y+=v/=l;if(x<2||y<2||x>N-4||y>N-4)break
   const fall=high(x,y)-old,room=max(-fall,.02)*speed*water*2.6
   if(fall>0||load>room){const k=fall>0?min(fall,load):(load-room)*.25;load-=k;h[n]+=k*(1-a)*(1-b);h[n+1]+=k*a*(1-b);h[n+N]+=k*(1-a)*b;h[n+N+1]+=k*a*b}
   else{const k=min((room-load)*.3,-fall*.6);load+=k;for(let c=0;c<9;c++)h[n+c%3-1+(floor(c/3)-1)*N]-=k*(c===4?.24:c%2?.12:.07)}
   speed=sqrt(max(.05,speed*speed-fall*5));water*=.98
  }
 }
}
// How far out from the edge of the square the mesh has its corners.
const STEPS=[-1.2,.5,2,3.6,5.4,7.4,9.6,12,14.6,17.4,20.4,23.6,27,30.6,34.4,38.4,42.6,47,51.6,56.4,61.6,67.2,73.2,79.8,87,95,104,114,126,140,157,178,205,240,290],PIECES=8,ROUND=42
export function mountains(k,{ground,inland,rough,lib,green,rnd}){
 const {T,scene,renderer}=k,x1=X0+SIZE-.3,z1=Z0+SIZE-.3,cx=2,cz=-20,edge=(x,z)=>{const u=x-clamp(x,X0+.3,x1),v=z-clamp(z,Z0+.3,z1);return sqrt(u*u+v*v)}
 // Every mountain is a pyramid with a few ribs of its own, and between them the land goes up and down.
 function plain(x,z){
  let h=6;for(const [u,v,t,r] of peaks){const d=sqrt((x-u)*(x-u)+(z-v)*(z-v))/r;if(d<1.4){const w=Math.atan2(x-u,z-v),c=t*max(0,1-d*(1+.2*sin(w*3+u)+.12*sin(w*5+v)+.07*sin(w*11+t)))**1.12;h=max(h,c)+.3*min(h,c)}}
  const crest=1-abs(rough(x+50,z,19)),fine=1-abs(rough(x,z+90,7))
  return h+smooth(6,26,h)*(h*(.42*crest*crest-.16)+3.4*fine-1.7)+rough(x,z,8)*1.4
 }
 const join=(x,z,h,s=edge(x,z))=>{const [d]=inland(x,z),y=s<30?mix(ground(clamp(x,X0+.3,x1),clamp(z,Z0+.3,z1))+s*.12,h,smooth(0,30,s)):h;return d<0?max(-3,min(y,2)+d*3):min(y,3+d*2.2)}
 const high=new Float32Array(N*N),free=new Uint8Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=AX+i*CELL,z=AZ+j*CELL,s=edge(x,z);free[j*N+i]=s>0;high[j*N+i]=(s>0?join(x,z,plain(x,z),s):ground(x,z))/CELL}
 wear(high,free,rnd,15000)
 const tall=(x,z)=>{
  const u=(x-AX)/CELL,v=(z-AZ)/CELL,i=floor(u),j=floor(v),a=u-i,b=v-j,n=j*N+i,rim=min(u,v,N-2-u,N-2-v);if(edge(x,z)<=0)return ground(x,z)-.5
  const y=rim>0?CELL*mix(mix(high[n],high[n+1],a),mix(high[n+N],high[n+N+1],a),b):0;return rim>12?y:mix(join(x,z,plain(x,z)),y,clamp(rim/12))
 }
 // Which way every dot of the table looks, and whether it lies in a gully or on a rib.
 {
  const data=new Uint8Array(N*N*4),at=(i,j)=>high[clamp(j,0,N-1)*N+clamp(i,0,N-1)]
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const X=at(i-1,j)-at(i+1,j),Z=at(i,j-1)-at(i,j+1),l=hypot(X,2,Z),q=(j*N+i)*4,bend=(at(i-2,j)+at(i+2,j)+at(i,j-2)+at(i,j+2)+at(i-1,j-1)+at(i+1,j+1)+at(i-1,j+1)+at(i+1,j-1))/8-at(i,j);data.set([127.5+127.5*X/l,127.5+127.5*Z/l,clamp(.5+bend*.35)*255,255],q)}
  const t=renderer.sheets.ribs=new T.DataTexture(data,N,N);t.needsUpdate=true
 }
 const m=new T.MeshLambertMaterial();m.look={name:'far',firm:true,bare:true,lib:lib+green+'uniform sampler2D ribs;',skin:`
vec2 u=at.xz*.22+at.y*vec2(.18,-.13),r=(at.xz-vec2(${AX}.,${AZ}.))/${(N*CELL).toFixed(1)}+.5/${N}.,rim=min(r,1.-r);vec4 fine=grain(u*9.),mid=grain(u*3.1),rib=texture(ribs,r);vec3 wide=abs(dFdx(near))+abs(dFdy(near));
float known=smoothstep(.02,.06,min(rim.x,rim.y)),gully=mix(.5,rib.b,known);vec2 q=rib.rg*2.-1.;
vec3 side=normalize(mix(normalize(lean),vec3(q.x,sqrt(max(.02,1.-dot(q,q))),q.y),known));n=normalize(side+(mid.rgb-.5)*.3);
float big=texture(wool,at.xz*.021).r,edge=(mid.r-.5)*.4+(fine.g-.5)*.2;
vec3 c=turf(at.xz*.3,big,vec4(0.,.4,0.,0.))*(.55+.4*fine.r);
// Woods on the lower slopes: dark, and made of many round heads.
float wood=smoothstep(.36,.48,texture(wool,at.xz*.017+.3).g+(fine.b-.5)*.2)*smoothstep(27.,15.,at.y+edge*9.)*smoothstep(.55,.75,side.y);
c=mix(c,vec3(.09,.19,.14)*(.45+1.2*grain(at.xz*1.9).r),wood);
float rock=smoothstep(.0,.12,.80-side.y+edge*.22+smoothstep(20.,34.,at.y+edge*14.)*.5);
vec3 s0=mix(vec3(.30,.30,.36),vec3(.60,.56,.54),.35+.65*mid.g)*(.75+.4*fine.r)*mix(1.15,.66,smoothstep(.45,.75,gully));
// It lies in beds, seen from far away as faint lines.
s0*=.93+.14*smoothstep(.3,.7,texture(grit,vec2(at.y*.045+(big-.5)*.25+(mid.b-.5)*.03+dot(at.xz,vec2(.002,.0013)),.37)).r);
c=mix(c,s0,rock);
// Snow keeps to the gullies and to whatever is not too steep, more of it the higher one gets, and all over next to the snow hill.
float hill=skies(at.xz).y,snow=smoothstep(-.04,.05,side.y-.86+min(.30,(at.y-21.)*.0125)+(gully-.5)*.75+edge*.22+hill*.34);
c=mix(c,vec3(.90,.92,.96),snow);n=normalize(mix(n,side,.4*snow));
base.rgb=c;extra+=snow*above*vec3(-.18,-.07,.05);`,far:VAULT,hung:'vec4 k=clouds();base.rgb=base.rgb*k.a+k.rgb;'}
 const all=[],n=STEPS.length
 for(let piece=0;piece<PIECES;piece++){
  const p=[],q=[],index=[]
  for(let i=0;i<=ROUND;i++){
   const a=(piece+i/ROUND)/PIECES*2*pi,u=sin(a),v=cos(a),out=min(u>0?(x1-cx)/u:(X0+.3-cx)/u,v>0?(z1-cz)/v:(Z0+.3-cz)/v)
   for(const s of STEPS){const x=cx+u*(out+s),z=cz+v*(out+s),e=.8+max(0,s)*.03;p.push(x,tall(x,z),z);const w=new T.Vector3(tall(x-e,z)-tall(x+e,z),2*e,tall(x,z-e)-tall(x,z+e)).normalize();q.push(w.x,w.y,w.z)}
  }
  for(let i=0;i<ROUND;i++)for(let j=0;j<n-1;j++){const c=i*n+j,d=c+n,[A,B,C,D]=[c,c+1,d,d+1].map(o=>p[o*3+1]);if(max(A,B,C,D)>-2.5)abs(A-D)>abs(B-C)?index.push(c,c+1,d,d,c+1,d+1):index.push(c,c+1,d+1,c,d+1,d)}
  if(!index.length)continue
  const g=new T.BufferGeometry(p,null,index);g.setAttribute('normal',new T.Float32BufferAttribute(q,3));const mesh=new T.Mesh(g,m);mesh.raycast=()=>{};mesh.renderOrder=2;scene.add(mesh);all.push(mesh)
 }
 return {all,tall,edge}
}
