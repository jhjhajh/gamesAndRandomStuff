// Whatever there are many of out of doors: trees, bushes, flowers, stones. A kind is built once, and a list says where they stand.
// For each picture the lists are gone through. What the camera cannot see is left out, and further away a simple shape takes the place of the full one.
// The shadows get lists of their own, with the simple shapes: only what stands in reach of the sharp picture, and for the wide one just the large things.
const {abs,hypot}=Math
// How much of a shape there is, `way` from the eye. `w` holds the brightness, and with it, in steps of four metres, where the simple shape takes over. For the simple one it is below zero.
// The full shape only begins to thin out when the simple one is all there, so nobody sees it happen.
export const SHOWN='float shown(float w,float way){float a=abs(w),l=(a-mod(a,2.))*2.;return l<1.?1.:w<0.?smoothstep(l-6.,l-3.,way):smoothstep(l,l-3.,way);}\n'
// So much further than needed everything is looked for, and only after such a step, or a turn of a few degrees, it is done again.
const STEP=1,TURN=.997,WIDER=.09

export function herd({T,scene,whole,renderer,sun},seen){
 const kinds=[]
 const copy=(shape,n)=>{const g=new T.BufferGeometry;Object.assign(g.attributes,shape.attributes);g.index=shape.index;for(const s of ['spot','grow'])g.setAttribute(s,new T.Float32BufferAttribute(new Float32Array(n*4),4));g.many=0;g.boundingSphere={center:new T.Vector3,radius:999};return g}
 // `list` holds [x, y, z, turn, size, height, brightness]. `far` is where the simple shape begins, in metres. What is `big` throws a shadow that is seen from everywhere.
 // `shape.simple` is the other shape. Without one the full shape ends at `far`.
 function strew(shape,list,{look,cast=true,far=0,big=false}={}){
  const n=list.length,{simple}=shape;if(!n)return
  const steps=Math.round(far/4)*2,at=new Float32Array(n*4),size=new Float32Array(n*4),ball=new Float32Array(n*4);shape.computeBoundingSphere();const {center:c,radius}=shape.boundingSphere
  list.forEach(([x,y,z,a=0,s=1,h=s,b=1],i)=>{at.set([x,y,z,a],i*4);size.set([s,h,s,b+steps],i*4);ball.set([x,y+c.y*h,z,(radius+hypot(c.x,c.z))*Math.max(s,h)],i*4)})
  const show=g=>{const m=new T.Mesh(g,look);m.frustumCulled=m.castShadow=false;m.raycast=()=>{};scene.add(m);return m}
  const o={n,at,size,ball,far:steps*2,full:show(copy(shape,n)),simple:simple&&show(copy(simple,n)),pick:new Int32Array(n)};kinds.push(o)
  if(cast){
   const {full}=o;full.castShadow=true;o.shade=full.low=copy(simple||shape,n);full.userData.near=!big
   if(big)fill(full.wide=copy(simple||shape,n),o,1,()=>true)
  }
 }
 // Fills one of the lists with those that `test` lets through. Only when they are others than before is anything sent to the graphics chip.
 function fill(g,o,sign,test){
  const {at,size,ball,pick,n}=o;let m=0,sum=7
  for(let i=0,j=0;i<n;i++,j+=4)if(test(ball[j],ball[j+1],ball[j+2],ball[j+3],j,at)){sum=sum*31+i|0;pick[m++]=j}
  if(g.sum===sum&&g.many===m)return
  g.sum=sum;g.many=m;const {spot,grow}=g.attributes
  for(let i=0,j=0;i<m;i++)for(let k=0;k<4;k++,j++){spot.array[j]=at[pick[i]+k];grow.array[j]=size[pick[i]+k]*(k>2?sign:1)}
  spot.needsUpdate=grow.needsUpdate=true
 }
 let eye=null,spot=null
 const lens=new T.Matrix4,was=whole.onBeforeRender
 whole.onBeforeRender=(...all)=>{
  was.apply(whole,all);if(!seen())return
  const cam=all[2],e=cam.matrixWorld.elements,p=cam.projectionMatrix.elements,[X,Y,Z]=[e[12],e[13],e[14]]
  if(!eye||hypot(X-eye[0],Y-eye[1],Z-eye[2])>STEP||e[8]*eye[3]+e[9]*eye[4]+e[10]*eye[5]<TURN||p[0]!==eye[6]||p[5]!==eye[7]){
   eye=[X,Y,Z,e[8],e[9],e[10],p[0],p[5]]
   const l=lens.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).elements,sides=[]
   for(let i=0;i<5;i++){const k=i>>1,s=i&1?-1:1,q=[0,1,2,3].map(j=>l[j*4+3]+s*l[j*4+k]),d=hypot(q[0],q[1],q[2]);sides.push(q.map(v=>v/d))}
   const [a,b,c,d,f]=sides,out=(q,x,y,z)=>q[0]*x+q[1]*y+q[2]*z+q[3]
   for(const o of kinds){
    let low=-9,high=1e9
    const test=(x,y,z,r,j,at)=>{
     const way=hypot(at[j]-X,at[j+1]-Y,at[j+2]-Z);if(way<low||way>high)return false
     r=-r-STEP-WIDER*way;return out(a,x,y,z)>r&&out(b,x,y,z)>r&&out(c,x,y,z)>r&&out(d,x,y,z)>r&&out(f,x,y,z)>r
    }
    if(o.far)high=o.far+STEP;fill(o.full.geometry,o,1,test);o.full.visible=!!o.shade||o.full.geometry.many>0
    if(o.simple){low=o.far-6-STEP;high=1e9;fill(o.simple.geometry,o,-1,test);o.simple.visible=o.simple.geometry.many>0}
   }
  }
  // What the sun sees round `at`: a square that stands across its rays.
  const {at,reach}=sun.shades[0],w=sun.way
  if(!spot||hypot(at.x-spot[0],at.y-spot[1],at.z-spot[2])>1.5||w.x*spot[3]+w.y*spot[4]+w.z*spot[5]<.9995){
   spot=[at.x,at.y,at.z,w.x,w.y,w.z];const s=1/(hypot(w.x,w.z)||1),u=w.z*s,v=-w.x*s,A=w.y*v,B=w.z*u-w.x*v,C=-w.y*u
   for(const o of kinds)if(o.shade)fill(o.shade,o,1,(x,y,z,r)=>{x-=at.x;y-=at.y;z-=at.z;r+=reach+1.6;return abs(x*u+z*v)<r&&abs(x*A+y*B+z*C)<r})
  }
 }
 // From where the camera is not known yet, everything is looked for again.
 return {strew,kinds,again(){eye=spot=null}}
}
