// What the scenery is made with: simple shapes, painted signs, and the same colours everywhere.
const pi=Math.PI
const navy=0x1c3650,blue=0x315677,wood=0x8c482b,oak=0xc57940,dark=0x502c22,gold=0xe5a145,copper=0xc4703c,light=0xffd884,cream=0xffedbe,teal=0x168883
export const tints={navy,blue,wood,oak,dark,gold,copper,light,cream,teal,red:0xb94024,steel:0x9aa7ad,dim:0x5a4a2c}
let seed=9234
export function rand(){seed=seed*16807%2147483647;return seed/2147483647}
export const fill=(c,color)=>{c.fillStyle=color;c.fillRect(0,0,100,100)}
export const dot=(c,x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,pi*2);c.fill()}
export const line=(c,color,w,...xy)=>{c.strokeStyle=color;c.lineWidth=w;c.beginPath();for(let i=0;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);c.stroke()}
export function label(c,s,x,y,n,color='#38291e'){
 c.save();c.translate(x,y);c.scale(Math.min(1,1/c.shape),Math.min(1,c.shape))
 c.fillStyle=color;c.font='600 '+n+'px Fraunces,Georgia,serif';c.fillText(s,0,0);c.restore()
}
// The one word on a sign, as large as fits.
export function caption(c,s,color,most=66){
 c.font='600 100px Fraunces,Georgia,serif'
 label(c,s,50,53,Math.min(most,88*Math.max(1,c.shape)/c.measureText(s).width*100),color)
}
// Furniture answers a poke. It says what it sounds like, how far it swings in radians, and what there is to say about it.
// The words are only ever talk. Nothing here is a clue, and none of it sounds like one.
export const can=(g,sound,turn=.02,words='')=>{g.userData.own=true;g.userData.poke={sound,turn,words};return g}
export function makers(T,scene){
 const V=T.Vector3,mats=new Map,unit=new T.BoxGeometry
 const mat=c=>{if(!mats.has(c))mats.set(c,c.isTexture?new T.MeshBasicMaterial({map:c}):new T.MeshLambertMaterial({color:c}));return mats.get(c)}
 function group(p=scene,x=0,y=0,z=0,angle=0,name=''){const g=new T.Group;p.add(g);g.position.set(x,y,z);g.rotation.y=angle;g.name=name;return g}
 function mesh(p,geo,c,x,y,z){const m=new T.Mesh(geo,mat(c));p.add(m);m.position.set(x,y,z);m.castShadow=m.receiveShadow=!c.isTexture;return m}
 function box(p,c,x,y,z,w,h,d){const m=mesh(p,unit,c,x,y,z);m.scale.set(w,h,d);return m}
 // Shapes of the same measure are made once and shared.
 const kept={},same=(kind,...v)=>kept[kind+v]??=new T[kind](...v)
 function cyl(p,c,x,y,z,r,h,b=r,n=32){return mesh(p,same('CylinderGeometry',r,b,h,n),c,x,y,z)}
 function disk(p,c,x,y,z,r,h=.04){const m=cyl(p,c,x,y,z,r,h,r,32);m.rotation.x=pi/2;return m}
 function ball(p,c,x,y,z,a,b=a,d=a){const m=mesh(p,same('SphereGeometry',1,...a<.07?[10,6]:a<.2?[18,12]:[24,16]),c,x,y,z);m.scale.set(a,b,d);return m}
 function rod(p,c,a,b,r){const v=new V(...a),w=new V(...b),m=cyl(p,c,...v.clone().lerp(w,.5).toArray(),r,v.distanceTo(w),r,10);m.quaternion.setFromUnitVectors(new V(0,1,0),w.sub(v).normalize());return m}
 // Smoke and steam: thick in the middle and torn at the rim, out of the same lumps the clouds are painted with.
 const vapour=(o,{lib='',bend='',skin=''}={})=>{
  const m=new T.MeshLambertMaterial({transparent:true,depthWrite:false,...o})
  m.look={name:'vapour'+!!bend,lib:'uniform sampler2D fluff;'+lib,bend,skin:skin+'{float v=max(-dot(normalize(near),n),0.);vec2 q=at.xy*vec2(.27,.21)+at.z*.09;base.a*=smoothstep(.16,.9,v*v*(.1+1.5*texture(fluff,q).r))*(.55+.45*texture(fluff,q*2.7+.3).g);}'};return m
 }
 // Something round with a light inside: bright in the middle, deeper in colour towards its edge. `ribs` make it paper on hoops.
 const ember=(o,ribs)=>{
  const m=new T.MeshBasicMaterial(o)
  m.look={name:'ember'+!!ribs,skin:'base.rgb*=mix(vec3(.72,.4,.3),vec3(1.2,1.14,1.),smoothstep(0.,.9,-dot(normalize(near),n)));'+(ribs?'base.rgb*=1.-.34*smoothstep(.6,1.,abs(fract(part.y*25.)*2.-1.))*(1.-smoothstep(.2,.6,size.y*25.));':'')};return m
 }
 // A ball of radius one is its own set of normals.
 const smooth=(w,h)=>{const g=same('SphereGeometry',1,w,h);g.setAttribute('normal',g.attributes.position);return g}
 const airs={},wisp=(p,c,x,y,z,r,opacity=.85)=>{const m=mesh(p,smooth(16,11),c,x,y,z);m.scale.setScalar(r);m.material=airs[[c,opacity]]??=vapour({color:c,opacity});m.castShadow=false;return m}
 // A painting is kept as the lines that draw it. It is drawn when it is first seen, and again, larger, when somebody comes close.
 // `shape` is the finished picture's width over its height. Words and symbols read it to keep their proportions.
 let made=0
 function paint(f,shape=1){
  const t=new T.CanvasTexture,own=7919*++made;t.anisotropy=4
  t.draw=n=>{
   const el=document.createElement('canvas'),c=el.getContext('2d'),kept=seed;el.width=el.height=n;seed=own
   c.scale(n/100,n/100);c.textAlign='center';c.textBaseline='middle';c.shape=shape;f(c);seed=kept;t.image=el;t.needsUpdate=true
  }
  return t
 }
 function art(p,x,y,z,w,h,f,flat=false,round=false){const m=mesh(p,round?new T.CircleGeometry(w/2,96):new T.PlaneGeometry(w,h),paint(f,round?1:w/h),x,y,z);if(flat)m.rotation.x=-pi/2;return m}
 return {T,group,mesh,box,cyl,disk,ball,rod,vapour,ember,wisp,smooth,paint,art,mat,mats,fill,dot,line,label,caption,rand,c:tints}
}
