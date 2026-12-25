// What stands round the valley: mountains, one behind the other, each paler than the one before it.
import {X0,Z0,SIZE,peaks} from './valley.js'
import {clamp,mix,smooth} from '../common/land.js'
import {crag,CLOUDS} from './weave.js'
const {sin,cos,abs,min,max,hypot,PI:pi}=Math

// How far out from the edge of the square the mesh has its corners.
const STEPS=[-1.2,.6,3,6,10,15,21,28,36,45,55,67,82,100,122,150,185,230,300],ROUND=260
export function mountains(k,{ground,inland,rough,lib,green}){
 const {T,scene}=k,x1=X0+SIZE-.3,z1=Z0+SIZE-.3,cx=2,cz=-20
 // Every mountain is a pyramid with a few ribs of its own.
 function tall(x,z){
  const a=clamp(x,X0+.3,x1),b=clamp(z,Z0+.3,z1),s=hypot(x-a,z-b);if(s<=0)return ground(x,z)-.5
  let h=6;for(const [u,v,t,r] of peaks){const d=hypot(x-u,z-v)/r;if(d<1.4){const w=Math.atan2(x-u,z-v),c=t*max(0,1-d*(1+.17*sin(w*3+u)+.1*sin(w*5+v)+.06*sin(w*11+t)))**1.15;h=max(h,c)+.3*min(h,c)}}
  const y=h+smooth(6,30,h)*(.13*h*(rough(x,z,22)+.35)+2.2*(.5-abs(rough(x+50,z,9))))+rough(x,z,7)*1.3
  return mix(ground(a,b)+s*.12,y,smooth(0,34,s))
 }
 const sea=(x,z,h)=>{const [d]=inland(x,z);return d<0?max(-3,min(h,2)+d*3):min(h,3+d*2.2)}
 const at=(x,z)=>sea(x,z,tall(x,z)),p=[],q=[],index=[],n=STEPS.length
 for(let i=0;i<=ROUND;i++){
  const a=i/ROUND*2*pi,u=sin(a),v=cos(a),edge=min(u>0?(x1-cx)/u:(X0+.3-cx)/u,v>0?(z1-cz)/v:(Z0+.3-cz)/v)
  STEPS.forEach((s,j)=>{const r=edge+s*(s>0?1+.12*rough(i*.7,j*3,2):1),x=cx+u*r,z=cz+v*r,e=.8+s*.03;p.push(x,at(x,z),z);const m=new T.Vector3(at(x-e,z)-at(x+e,z),2*e,at(x,z-e)-at(x,z+e)).normalize();q.push(m.x,m.y,m.z)})
 }
 for(let i=0;i<ROUND;i++)for(let j=0;j<n-1;j++){const c=i*n+j,d=c+n;if(max(p[c*3+1],p[c*3+4],p[d*3+1],p[d*3+4])>-2.5)(i+j)%2?index.push(c,c+1,d,d,c+1,d+1):index.push(c,c+1,d+1,c,d+1,d)}
 const g=new T.BufferGeometry(p,null,index);g.setAttribute('normal',new T.Float32BufferAttribute(q,3))
 const m=new T.MeshLambertMaterial();m.look={name:'far',firm:true,bare:true,lib:lib+green,skin:`
vec2 u=at.xz*.22+at.y*vec2(.18,-.13);vec4 fine=grain(u*9.),mid=grain(u*3.1);vec3 wide=abs(dFdx(near))+abs(dFdy(near));
float big=texture(wool,at.xz*.021).r,edge=(mid.r-.5)*.4+(fine.g-.5)*.2;
vec3 c=turf(at.xz*.3,big,vec4(0.,.4,0.,0.))*(.62+.4*fine.r);
// Woods on the lower slopes: dark, and made of many round heads.
float wood=smoothstep(.42,.55,texture(wool,at.xz*.017+.3).g+(fine.b-.5)*.2)*smoothstep(26.,12.,at.y+edge*9.)*smoothstep(.5,.72,lean.y);
c=mix(c,vec3(.10,.20,.15)*(.5+1.1*grain(at.xz*1.9).r),wood);
float rock=max(1.-smoothstep(.66,.78,lean.y+edge*.3),smoothstep(24.,34.,at.y+edge*16.));
${crag.skin('vec3(.33,.33,.39)','vec3(.62,.59,.58)','vec3(.36,.40,.28)','4.6')}
float snow=smoothstep(.0,.07,lean.y-.70+(at.y-26.)*.013+edge*.34);c=mix(c,vec3(.90,.92,.96),snow);n=normalize(mix(n,normalize(lean),.5+.4*snow));
base.rgb=c;extra+=snow*above*vec3(-.16,-.06,.05);`,far:CLOUDS,hung:'vec4 k=clouds(way,length(near));base.rgb=base.rgb*k.a+k.rgb;'}
 const mesh=new T.Mesh(g,m);mesh.raycast=()=>{};mesh.frustumCulled=false;mesh.renderOrder=2;scene.add(mesh);return mesh
}
