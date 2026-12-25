// The water of the valley: the pond in the rain, the lake that has been frozen for seven years with its frozen fall, and the river that comes down in the end.
import {pools,river} from './valley.js'
import {mix,smooth} from '../common/land.js'
const {sin,cos,min,max,hypot,PI:pi}=Math

// Rings where drops fall, as a slope for the surface. `f` is how much of them one sees from here.
export const RINGS=`
vec2 ripples(vec2 p,float f){vec2 r=vec2(0.);if(f>0.)for(int i=0;i<3;i++){vec2 q=p*(1.3+float(i)*.6)+float(i)*.37,o=floor(q);vec4 one=pick(o*5.+.5+float(i)*31.);float t=fract(time*(.6+one.a*.6)+one.b);vec2 d=q-o-.3-.4*one.rg;float l=length(d);r+=d/max(l,.01)*sin((l-t*.55)*44.)*smoothstep(.12,.0,abs(l-t*.55))*(1.-t);}return r*f;}
`
export function waters(k,{lib}){
 const {T,scene,renderer}=k,{common}=renderer;common.flow=[0]
 const look=(name,skin)=>{const m=new T.MeshLambertMaterial({transparent:true,side:T.DoubleSide});m.look={name,firm:true,bare:true,lib:lib+'uniform float flow;uniform vec3 skyLow;',skin};return m}
 const show=(p,uv,index,m)=>{const g=new T.BufferGeometry(p,uv,index);g.setAttribute('normal',new T.Float32BufferAttribute(p.map((_,i)=>i%3===1?1:0),3));const o=new T.Mesh(g,m);o.raycast=()=>{};o.renderOrder=-1;scene.add(o);return o}
 // Water that stands. Where it is cold it is ice: snow has blown over it, and cracks run through it, deep down.
 const still=look('pond',`
vec2 w=at.xz;float depth=at.y-tall(w);if(depth<0.)discard;float ice=W4.y;vec4 a=grain(w*2.+time*vec2(.5,.3)),b=grain(w*1.5-time*vec2(.4,.5)),big=texture(wool,w*.07);
vec2 r=ripples(w,W4.x*smoothstep(34.,12.,length(near)))*.5+(a.rg+b.gr-1.)*(.05+.14*L4.z);
vec3 v=normalize(near);n=normalize(vec3(r.x,1.,r.y));float f=pow(1.-max(-dot(v,n),0.),4.);
vec3 c=mix(vec3(.13,.24,.15),vec3(.012,.07,.065),smoothstep(0.,.9,depth+(big.g-.5)*.4))*mix(1.,.72,L4.x);
base=vec4(c,mix(.55,.97,smoothstep(0.,.5,depth)));
extra+=mix(skyLow,above*1.1,L4.x)*(.05+.62*f)*(1.-ice)+sunInk*gleam*pow(max(dot(reflect(v,n),sunWay),0.),140.)*2.*(1.-ice);
if(ice>0.){vec4 g=grain(w*7.),h=pick(w*.9);vec2 q=w*.42+(big.rg-.5)*1.6,o=floor(q);float d1=9.,d2=9.;for(int i=0;i<9;i++){vec2 e=o+vec2(i%3-1,i/3-1);float d=length(e+.15+.7*pick(e*7.+.5).rg-q);if(d<d1){d2=d1;d1=d;}else d2=min(d2,d);}
float crack=smoothstep(.05,.0,d2-d1),deep=smoothstep(.16,.02,d2-d1);vec3 s=mix(vec3(.16,.36,.45),vec3(.42,.66,.72),clamp(big.r*1.1-.1+(h.r-.5)*.3,0.,1.));s=mix(s,vec3(.62,.80,.84),deep*.35);s=mix(s,vec3(.90,.95,.97),crack*.8);
float snow=smoothstep(.50,.60,big.g+(g.r-.5)*.12+.4*smoothstep(.5,.0,depth));s=mix(s,vec3(.88,.90,.94),snow);n=normalize(mix(n,vec3((g.r-.5)*.2+(big.r-.5)*.5*snow,1.,(g.b-.5)*.2),ice));
base=mix(base,vec4(s,1.),ice);extra+=ice*(1.-snow)*(above*(.06+.55*f)+sunInk*gleam*pow(max(dot(reflect(v,normalize(n+vec3(g.g-.5,0.,g.a-.5)*.2)),sunWay),0.),60.)*.8)+ice*snow*above*vec3(-.16,-.07,.05);}`)
 const pool=([x,z,w,d,h])=>{
  const p=[],index=[],N=36;for(const r of [0,.5,1.35])for(let i=0;i<=N;i++){const a=i/N*2*pi;p.push(x+sin(a)*w*r,h,z+cos(a)*d*r)}
  for(let j=0;j<2;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;index.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)}
  return show(p,null,index,still)
 }
 // The pond belongs to the garden, which has more to do with it.
 pool(pools[1])
 // Water that runs along a line. st.x goes across it from -1 to 1, st.y says how far down the line a dot lies.
 const running=look('brook',`
float l=length(vec2(dFdx(st.y),dFdy(st.y)));vec2 q=vec2(st.x*lean.x,st.y);vec4 a=grain(vec2(q.x*7.,q.y*2.1-time*5.2)),b=grain(vec2(q.x*13.+3.,q.y*4.4-time*8.6)),c0=grain(at.xz*3.);
float steep=lean.z,rim=1.-abs(st.x),cold=W4.y*(1.-flow);vec3 v=normalize(near);n=normalize(vec3((a.r-.5)*.5,1.,(a.g-.5)*.5));float f=pow(1.-max(-dot(v,n),0.),4.);
float foam=smoothstep(.64,.80,a.r*.45+b.g*.55+steep*.34+smoothstep(.22,.0,rim)*.24);
vec3 c=mix(mix(vec3(.10,.27,.25),vec3(.03,.16,.19),rim),vec3(.90,.95,.95),foam*.85);base=vec4(c,smoothstep(0.,.14,rim+(a.b-.5)*.16)*mix(.72,1.,max(foam,steep)));
extra+=skyLow*f*.5+sunInk*gleam*pow(max(dot(reflect(v,n),sunWay),0.),90.);
if(lean.y<.5)base.a*=smoothstep(st.y,st.y+1.5,flow*96.);
if(base.a<.02)discard;`)
 // The bed is given as points with a height. `front` tells whether it only comes when the river does.
 function stream(line,{wide=.45,rise=.2,front=false}={}){
  const p=[],uv=[],q=[],index=[];let far=0
  for(let i=1;i<line.length;i++){
   const [a,b,h,w=wide]=line[i-1],[c,d,l,u=wide]=line[i],long=hypot(c-a,d-b),n=max(2,Math.round(long/.7))
   for(let j=i>1?1:0;j<=n;j++){
    const t=j/n,e=smooth(0,1,t),x=mix(a,c,t),z=mix(b,d,t),r=mix(w,u,t),m=p.length/3,[y,o]=line[min(i+1,line.length-1)],X=mix(c-a,y-a,t*.5),Z=mix(d-b,o-b,t*.5),k=hypot(X,Z)||1,s=min(1,max(0,(h-l)/long-.12)*1.1)
    for(const g of [-1,0,1]){p.push(x-Z/k*r*g,mix(h,l,e)+rise,z+X/k*r*g);uv.push(g,far+long*t);q.push(r,front?0:1,s)}
    if(m)for(const g of [0,1])index.push(m-3+g,m+g,m-2+g,m-2+g,m+g,m+1+g)
   }
   far+=long
  }
  const o=show(p,uv,index,running);o.geometry.setAttribute('normal',new T.Float32BufferAttribute(q,3));return o
 }
 // The river runs over the edge of the lake and down its bed. Until then it hangs there as it froze.
 const flood=stream([[-8.4,-63,7.95,2.6],...river.map(([x,z,h,w])=>[x,z,h,w*.86])],{rise:.34,front:true});flood.visible=false
 const ice=look('fall',`
vec4 a=grain(vec2(st.x*26.,st.y*1.3)),b=grain(vec2(st.x*60.,st.y*3.));vec3 v=normalize(near);n=normalize(lean+vec3(a.r-.5,(b.g-.5)*.4,a.b-.5)*.9);float f=pow(1.-max(-dot(v,n),0.),3.);
vec3 c=mix(vec3(.22,.46,.56),vec3(.72,.88,.92),smoothstep(.15,.85,a.g*.55+b.r*.25+.2*st.y));c=mix(c,vec3(.93,.95,.97),smoothstep(.55,.72,lean.y+(a.a-.5)*.3)*L4.y);
float k=smoothstep(1.,.86,abs(st.x)+(a.r-.5)*.22);base=vec4(c,k*(1.-flow));if(base.a<.03)discard;
extra+=above*(.08+.5*f)+sunInk*gleam*pow(max(dot(reflect(v,n),sunWay),0.),40.)*.9;`)
 {
  // A curtain of icicles, thicker towards the foot, where it has splashed.
  const p=[],uv=[],index=[],N=40,rows=[[-62.2,8.05,-.2],[-60.6,8.02,.1],[-59.5,7.75,.35],[-58.7,7,.6],[-58.1,6,.72],[-57.5,5,.85],[-56.8,4.35,1.15],[-55.6,4.05,1.5],[-54.4,3.75,1.6]]
  rows.forEach(([z,y,o],j)=>{for(let i=0;i<=N;i++){const t=i/N*2-1,w=3.4-.1*j,x=-8.5+j*.2+t*w,lump=.22*Math.abs(sin(i*1.9+1))+.13*Math.abs(sin(i*4.3)),e=o*.35*lump*3;p.push(x,y-(j>1&&j<8?.1*lump*j:0)-.5*t**6,z+e+.55*(1-t*t)*(j>2?1:.2));uv.push(t,j/(rows.length-1))}if(j)for(let i=0;i<N;i++){const a=(j-1)*(N+1)+i;index.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)}})
  const o=show(p,uv,index,ice),g=o.geometry;g.setAttribute('normal',new T.Float32BufferAttribute(g.computeVertexNormals(),3));o.renderOrder=3
 }
 return {pool,stream,flood,
  // `on` is whether the river should run. It comes down in about ten seconds. Returns whether it is still on its way.
  tick(dt,on,quick){const to=on?1:0,was=common.flow[0];if(was===to)return false;common.flow=[quick?to:on?min(1,was+dt/11):max(0,was-dt)];flood.visible=common.flow[0]>0;return true}
 }
}
