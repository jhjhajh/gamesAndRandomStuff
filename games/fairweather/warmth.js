// Warm air on its way up: golden lines that wind upwards, dust that goes with them, and a glow that is only just there.
const {sin}=Math,LINES=15,ALL=52,PARTS=20
// A point of a line, `h` of the way up, going round as it climbs. The mesh is one wide and one high, and stretched to the size of its column.
const BEND=`#define WARMTH(H) (model*vec4(cos(r.x*6.2832+(H)*(2.6+2.4*s.x))*(.34+.6*r.y)*(.86+.2*(H)),H,sin(r.x*6.2832+(H)*(2.6+2.4*s.x))*(.34+.6*r.y)*(.86+.2*(H)),1.)).xyz
{vec4 r=spot,s=grow;bool line=r.w>.5;float T=line?3.2+2.2*s.y:4.+3.*s.y,f=fract(time/T+r.z),l=line?.26+.2*s.z:0.,h=f*(1.+l)-l+position.y*l;at=eye;lean=vec3(0.);
if(h>0.&&h<1.){vec3 q=WARMTH(h);float way=distance(q,eye),ends=smoothstep(0.,.1,h)*smoothstep(1.,.72,h);vec3 v=normalize(cross(line?normalize(WARMTH(h+.01)-q):vec3(0.,1.,0.),q-eye));
if(line){float thick=smoothstep(0.,.75,position.y)*smoothstep(1.,.93,position.y);at=q+v*position.x*(.014+.0024*way)*thick;lean=vec3(0.,ends*thick*.85,0.);}
else{float w=.018+.02*s.x+.0022*way;at=q+v*position.x*w+normalize(cross(q-eye,v))*(position.y*2.-1.)*w;lean=vec3(1.,ends*(.45+.55*sin(time*(2.+3.*s.w)+r.x*40.)),0.);}}}`
const SKIN=`{vec2 q=st*2.-1.;float a=lean.y*(lean.x<.5?1.-q.x*q.x:smoothstep(1.,.1,length(q)));if(a<.012)discard;base=vec4(vec3(1.18,.94,.5),a);}`
export function warmth(k,parent){
 const {T,mesh,group}=k,p=[],uv=[],index=[];let seed=5;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<=PARTS;i++){p.push(-1,i/PARTS,0,1,i/PARTS,0);uv.push(0,i/PARTS,1,i/PARTS);if(i)index.push(i*2-2,i*2-1,i*2,i*2,i*2-1,i*2+1)}
 const g=new T.BufferGeometry(p,uv,index),of=f=>new T.BufferAttribute(Float32Array.from({length:ALL*4},(_,i)=>f(i>>2,i%4)),4)
 g.setAttribute('spot',of((n,i)=>i<3?rnd():n<LINES?1:0));g.setAttribute('grow',of(rnd))
 const m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:T.DoubleSide});m.look={name:'warmth',clear:true,firm:true,bend:BEND,skin:SKIN}
 const glow=new T.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.3,depthWrite:false});glow.look={name:'glow',clear:true,skin:'{float v=max(-dot(normalize(near),n),0.);base.a*=v*v*v*smoothstep(0.,.1,st.y)*smoothstep(1.,.25,st.y);}'}
 const quiet=o=>{o.castShadow=o.receiveShadow=false;o.raycast=()=>{};return o}
 return l=>{
  const c=group(parent,l.x,l.low-.6,l.z),high=l.top-l.low+1.4,lines=quiet(new T.Mesh(g,m)),shaft=quiet(mesh(c,new T.CylinderGeometry(1.02,.86,1,28,1,true),0xffffff,0,high*.5,0))
  c.add(lines);lines.scale.set(l.r,high,l.r);lines.frustumCulled=false;lines.renderOrder=61;shaft.material=glow;shaft.scale.set(l.r,high,l.r);c.rotation.y=sin(l.x*7)*3;return c
 }
}
