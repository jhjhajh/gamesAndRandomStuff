// A small WebGL2 renderer. It has only the parts of three.js that this game uses, under the
// same names, so the scenery reads the same and the page stays small.
/*! Names and shape formulas follow three.js (MIT licence, © 2010-2023 three.js authors) */
const {sin,cos,abs,sqrt,min,max,hypot,floor,PI:pi}=Math,tau=pi*2

// ── Vectors ────────────────────────────────────────────────────────
export class Vector2{
 constructor(x=0,y=0){this.x=x;this.y=y}
 set(x,y){this.x=x;this.y=y;return this}
 clone(){return new Vector2(this.x,this.y)}
 copy(v){return this.set(v.x,v.y)}
}
export class Vector3{
 constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z}
 set(x,y,z){this.x=x;this.y=y;this.z=z;return this}
 setScalar(s){return this.set(s,s,s)}
 getComponent(i){return i?i>1?this.z:this.y:this.x}
 clone(){return new Vector3(this.x,this.y,this.z)}
 copy(v){return this.set(v.x,v.y,v.z)}
 add(v){return this.set(this.x+v.x,this.y+v.y,this.z+v.z)}
 sub(v){return this.set(this.x-v.x,this.y-v.y,this.z-v.z)}
 addScaledVector(v,s){return this.set(this.x+v.x*s,this.y+v.y*s,this.z+v.z*s)}
 multiplyScalar(s){return this.set(this.x*s,this.y*s,this.z*s)}
 divideScalar(s){return this.multiplyScalar(1/s)}
 negate(){return this.multiplyScalar(-1)}
 min(v){return this.set(min(this.x,v.x),min(this.y,v.y),min(this.z,v.z))}
 max(v){return this.set(max(this.x,v.x),max(this.y,v.y),max(this.z,v.z))}
 clamp(a,b){return this.max(a).min(b)}
 dot(v){return this.x*v.x+this.y*v.y+this.z*v.z}
 length(){return sqrt(this.dot(this))}
 normalize(){return this.multiplyScalar(1/(this.length()||1))}
 setLength(l){return this.normalize().multiplyScalar(l)}
 lerp(v,t){return this.set(this.x+(v.x-this.x)*t,this.y+(v.y-this.y)*t,this.z+(v.z-this.z)*t)}
 crossVectors({x,y,z},b){return this.set(y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x)}
 distanceTo(v){return hypot(this.x-v.x,this.y-v.y,this.z-v.z)}
 applyMatrix4({elements:e}){
  const {x,y,z}=this,w=1/(e[3]*x+e[7]*y+e[11]*z+e[15])
  return this.set((e[0]*x+e[4]*y+e[8]*z+e[12])*w,(e[1]*x+e[5]*y+e[9]*z+e[13])*w,(e[2]*x+e[6]*y+e[10]*z+e[14])*w)
 }
 // A direction is turned and stretched but not moved.
 turn({elements:e}){const {x,y,z}=this;return this.set(e[0]*x+e[4]*y+e[8]*z,e[1]*x+e[5]*y+e[9]*z,e[2]*x+e[6]*y+e[10]*z)}
 setFromMatrixPosition({elements:e}){return this.set(e[12],e[13],e[14])}
 project(cam){return this.applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix)}
 unproject(cam){return this.applyMatrix4(cam.projectionMatrixInverse).applyMatrix4(cam.matrixWorld)}
 fromArray(a,i=0){return this.set(a[i],a[i+1],a[i+2])}
 fromBufferAttribute(a,i){return this.fromArray(a.array,i*3)}
 toArray(){return [this.x,this.y,this.z]}
}
// A turn is kept both as three angles and as a quaternion. Setting one works out the other.
class Turn{
 constructor(){this.v=[0,0,0,1];this.other=null}
 sync(){this.other?.follow(this);return this}
}
for(const [i,k] of ['x','y','z','w'].entries())Object.defineProperty(Turn.prototype,k,{get(){return this.v[i]},set(n){if(this.v[i]!==n){this.v[i]=n;this.sync()}}})
export class Euler extends Turn{
 order='XYZ'
 set(x,y,z){this.v[0]=x;this.v[1]=y;this.v[2]=z;return this.sync()}
 copy(e){this.order=e.order;return this.set(e.x,e.y,e.z)}
 follow(q){
  const e=new Matrix4().compose(zero,q,one).elements,flat=n=>abs(n)>.9999999
  const a=this.order==='XYZ'?[flat(e[8])?Math.atan2(e[6],e[5]):Math.atan2(-e[9],e[10]),Math.asin(max(-1,min(1,e[8]))),flat(e[8])?0:Math.atan2(-e[4],e[0])]
   :[Math.asin(-max(-1,min(1,e[9]))),flat(e[9])?Math.atan2(-e[2],e[0]):Math.atan2(e[8],e[10]),flat(e[9])?0:Math.atan2(e[1],e[5])]
  for(let i=0;i<3;i++)this.v[i]=a[i]
 }
}
export class Quaternion extends Turn{
 set(x,y,z,w){const v=this.v;v[0]=x;v[1]=y;v[2]=z;v[3]=w;return this.sync()}
 copy(q){return this.set(q.x,q.y,q.z,q.w)}
 clone(){return new Quaternion().copy(this)}
 follow({x,y,z,order}){
  const a=cos(x/2),b=cos(y/2),c=cos(z/2),d=sin(x/2),e=sin(y/2),f=sin(z/2),s=order==='XYZ'?1:-1,v=this.v
  v[0]=d*b*c+a*e*f;v[1]=a*e*c-d*b*f;v[2]=a*b*f+s*d*e*c;v[3]=a*b*c-s*d*e*f
 }
 setFromUnitVectors(a,b){
  let r=a.dot(b)+1,x,y,z
  if(r<1e-9){r=0;[x,y,z]=abs(a.x)>abs(a.z)?[-a.y,a.x,0]:[0,-a.z,a.y]}else ({x,y,z}=new Vector3().crossVectors(a,b))
  const l=1/hypot(x,y,z,r);return this.set(x*l,y*l,z*l,r*l)
 }
 setFromRotationMatrix({elements:e}){
  const [a,b,c,,d,f,g,,h,i,j]=e,t=a+f+j
  if(t>0){const s=.5/sqrt(t+1);return this.set((g-i)*s,(h-c)*s,(b-d)*s,.25/s)}
  if(a>f&&a>j){const s=2*sqrt(1+a-f-j);return this.set(s/4,(d+b)/s,(h+c)/s,(g-i)/s)}
  if(f>j){const s=2*sqrt(1+f-a-j);return this.set((d+b)/s,s/4,(i+g)/s,(h-c)/s)}
  const s=2*sqrt(1+j-a-f);return this.set((h+c)/s,(i+g)/s,s/4,(b-d)/s)
 }
}
export class Matrix4{
 elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]
 clone(){return new Matrix4().copy(this)}
 copy(m){for(let i=0;i<16;i++)this.elements[i]=m.elements[i];return this}
 multiplyMatrices({elements:a},{elements:b}){
  const e=this.elements
  for(let c=0;c<16;c+=4){
   const x=b[c],y=b[c+1],z=b[c+2],w=b[c+3]
   const p=a[0]*x+a[4]*y+a[8]*z+a[12]*w,q=a[1]*x+a[5]*y+a[9]*z+a[13]*w,r=a[2]*x+a[6]*y+a[10]*z+a[14]*w
   e[c+3]=a[3]*x+a[7]*y+a[11]*z+a[15]*w;e[c]=p;e[c+1]=q;e[c+2]=r
  }
  return this
 }
 compose(p,q,s){
  const e=this.elements,[x,y,z,w]=q.v,a=x*2,b=y*2,c=z*2
  e[0]=(1-y*b-z*c)*s.x;e[1]=(x*b+w*c)*s.x;e[2]=(x*c-w*b)*s.x
  e[4]=(x*b-w*c)*s.y;e[5]=(1-x*a-z*c)*s.y;e[6]=(y*c+w*a)*s.y
  e[8]=(x*c+w*b)*s.z;e[9]=(y*c-w*a)*s.z;e[10]=(1-x*a-y*b)*s.z
  e[12]=p.x;e[13]=p.y;e[14]=p.z;e[3]=e[7]=e[11]=0;e[15]=1
  return this
 }
 scale({x,y,z}){const e=this.elements;for(let i=0;i<4;i++){e[i]*=x;e[i+4]*=y;e[i+8]*=z}return this}
 invert(){
  const e=this.elements,[a,b,c,d,f,g,h,i,j,k,l,m,n,o,p,q]=e
  const A=a*g-b*f,B=a*h-c*f,C=a*i-d*f,D=b*h-c*g,E=b*i-d*g,F=c*i-d*h,G=j*o-k*n,H=j*p-l*n,I=j*q-m*n,J=k*p-l*o,K=k*q-m*o,L=l*q-m*p
  const t=1/(A*L-B*K+C*J+D*I-E*H+F*G)
  ;[g*L-h*K+i*J,c*K-b*L-d*J,o*F-p*E+q*D,l*E-k*F-m*D,h*I-f*L-i*H,a*L-c*I+d*H,p*C-n*F-q*B,j*F-l*C+m*B,f*K-g*I+i*G,b*I-a*K-d*G,n*E-o*C+q*A,k*C-j*E-m*A,g*H-f*J-h*G,a*J-b*H+c*G,o*B-n*D-p*A,j*D-k*B+l*A].forEach((v,n)=>e[n]=v*t)
  return this
 }
 // Looks from `eye` to `to`, the way a camera does: down its own negative z.
 lookAt(eye,to,up){
  const z=eye.clone().sub(to);if(!z.length())z.z=1;z.normalize()
  const x=new Vector3().crossVectors(up,z);if(!x.length()){z.z+=1e-4;z.normalize();x.crossVectors(up,z)}x.normalize()
  const y=new Vector3().crossVectors(z,x),e=this.elements
  e[0]=x.x;e[1]=x.y;e[2]=x.z;e[4]=y.x;e[5]=y.y;e[6]=y.z;e[8]=z.x;e[9]=z.y;e[10]=z.z
  return this
 }
}
const zero=new Vector3,one=new Vector3(1,1,1),tmpV=new Vector3,tmpM=new Matrix4
const toLinear=c=>c<.04045?c*.0773993808:(c*.9478672986+.0521327014)**2.4,toScreen=c=>c<.0031308?c*12.92:1.055*c**.41666-.055
// Colours are written the way the screen shows them and kept as amounts of light.
export class Color{
 constructor(c){this.r=this.g=this.b=1;if(c!==undefined)this.set(c)}
 set(c){return c.isColor?this.copy(c):this.setHex(c)}
 setHex(n){return this.setRGB(toLinear((n>>16&255)/255),toLinear((n>>8&255)/255),toLinear((n&255)/255))}
 setRGB(r,g,b){this.r=r;this.g=g;this.b=b;return this}
 getHex(){return [this.r,this.g,this.b].reduce((n,v)=>n*256+Math.round(255*max(0,min(1,toScreen(v)))),0)}
 clone(){return new Color().copy(this)}
 copy(c){return this.setRGB(c.r,c.g,c.b)}
 lerp(c,t){return this.setRGB(this.r+(c.r-this.r)*t,this.g+(c.g-this.g)*t,this.b+(c.b-this.b)*t)}
 multiplyScalar(s){return this.setRGB(this.r*s,this.g*s,this.b*s)}
 convertLinearToSRGB(){return this.setRGB(toScreen(this.r),toScreen(this.g),toScreen(this.b))}
}
Color.prototype.isColor=true
export class Box3{
 constructor(){this.min=new Vector3().setScalar(Infinity);this.max=new Vector3().setScalar(-Infinity)}
 copy(b){this.min.copy(b.min);this.max.copy(b.max);return this}
 clone(){return new Box3().copy(this)}
 union(b){this.min.min(b.min);this.max.max(b.max);return this}
 getCenter(v){return v.copy(this.min).add(this.max).multiplyScalar(.5)}
 getSize(v){return this.min.x>this.max.x?v.set(0,0,0):v.copy(this.max).sub(this.min)}
 applyMatrix4(m){
  if(this.min.x>this.max.x)return this
  const {min:a,max:b}=this.clone();this.min.setScalar(Infinity);this.max.setScalar(-Infinity)
  for(let i=0;i<8;i++){tmpV.set(i&1?b.x:a.x,i&2?b.y:a.y,i&4?b.z:a.z).applyMatrix4(m);this.min.min(tmpV);this.max.max(tmpV)}
  return this
 }
 setFromObject(o){
  this.min.setScalar(Infinity);this.max.setScalar(-Infinity);o.updateWorldMatrix(false,true)
  // A figure takes up as much room as the simple shapes that answer for it, however it stands or sits.
  o.traverse(m=>{if(m.geometry&&!m.flexed)this.union(boundsOf(m.geometry).clone().applyMatrix4(m.matrixWorld))});return this
 }
}
const boundsOf=g=>g.boundingBox||(g.computeBoundingBox(),g.boundingBox)

// ── The scene ──────────────────────────────────────────────────────
class Layers{mask=1;set(n){this.mask=1<<n}enable(n){this.mask|=1<<n}test(l){return (this.mask&l.mask)!==0}}
let count=0
export class Object3D{
 constructor(){
  this.id=++count;this.name='';this.parent=null;this.children=[];this.visible=true;this.userData={}
  this.position=new Vector3;this.scale=new Vector3(1,1,1);this.rotation=new Euler;this.quaternion=new Quaternion
  this.rotation.other=this.quaternion;this.quaternion.other=this.rotation
  this.matrix=new Matrix4;this.matrixWorld=new Matrix4;this.matrixAutoUpdate=true;this.layers=new Layers
  this.castShadow=this.receiveShadow=false;this.frustumCulled=true;this.renderOrder=0
 }
 add(...list){for(const o of list){o.parent?.remove(o);o.parent=this;this.children.push(o)}for(let o=this;o?.asleep;o=o.parent)o.asleep=false;return this}
 remove(...list){for(const o of list){const i=this.children.indexOf(o);if(i>=0){this.children.splice(i,1);o.parent=null}}return this}
 traverse(f){f(this);for(const o of this.children)o.traverse(f)}
 traverseVisible(f){if(this.visible){f(this);for(const o of this.children)o.traverseVisible(f)}}
 getObjectByName(name){if(this.name===name)return this;for(const o of this.children){const hit=o.getObjectByName(name);if(hit)return hit}}
 updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale)}
 place(){if(this.matrixAutoUpdate)this.updateMatrix();this.parent?this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix):this.matrixWorld.copy(this.matrix)}
 updateMatrixWorld(){this.place();for(const o of this.children)o.updateMatrixWorld()}
 updateWorldMatrix(up,down){if(up)this.parent?.updateWorldMatrix(true,false);down?this.updateMatrixWorld():this.place()}
 getWorldPosition(v){this.updateWorldMatrix(true,false);return v.setFromMatrixPosition(this.matrixWorld)}
 localToWorld(v){this.updateWorldMatrix(true,false);return v.applyMatrix4(this.matrixWorld)}
 worldToLocal(v){this.updateWorldMatrix(true,false);return v.applyMatrix4(tmpM.copy(this.matrixWorld).invert())}
 translateX(d){return this.slide(d,0)}
 translateY(d){return this.slide(0,d)}
 slide(x,y){this.position.add(tmpV.set(x,y,0).turn(tmpM.compose(zero,this.quaternion,one)));return this}
 // A camera looks along its own back, everything else along its front.
 lookAt(to){
  this.updateWorldMatrix(true,false);const at=tmpV.setFromMatrixPosition(this.matrixWorld).clone(),m=new Matrix4
  this.isCamera?m.lookAt(at,to,up):m.lookAt(to,at,up)
  if(this.parent){const back=new Matrix4().copy(this.parent.matrixWorld);back.elements.fill(0,12,15);const e=back.elements;for(let i=0;i<12;i+=4){const l=1/hypot(e[i],e[i+1],e[i+2]);e[i]*=l;e[i+1]*=l;e[i+2]*=l}m.multiplyMatrices(back.invert(),m)}
  this.quaternion.setFromRotationMatrix(m)
 }
 clone(deep=true){
  const o=new this.constructor;for(const k of ['name','visible','castShadow','receiveShadow','frustumCulled','renderOrder','matrixAutoUpdate','geometry','material'])if(this[k]!==undefined)o[k]=this[k]
  o.rotation.order=this.rotation.order;o.position.copy(this.position);o.quaternion.copy(this.quaternion);o.scale.copy(this.scale);o.matrix.copy(this.matrix);o.layers.mask=this.layers.mask;o.userData={...this.userData}
  if(deep)for(const c of this.children)o.add(c.clone())
  return o
 }
}
const up=new Vector3(0,1,0)
export class Group extends Object3D{}
export class Scene extends Object3D{onBeforeRender(){}onAfterRender(){}}
export class Mesh extends Object3D{
 constructor(geometry,material){super();this.geometry=geometry;this.material=material}
 raycast(ray,hits){
  const g=this.geometry,{center,radius}=ballOf(g),m=this.matrixWorld,far=tmpV.copy(center).applyMatrix4(m).sub(ray.from),along=far.dot(ray.way),r=radius*reach(m)
  if(far.dot(far)-along*along>r*r)return
  tmpM.copy(m).invert();const o=ray.from.clone().applyMatrix4(tmpM),d=ray.way.clone().turn(tmpM),{min:a,max:b}=boundsOf(g)
  let near=-Infinity,end=Infinity
  for(const k of ['x','y','z']){const p=(a[k]-1e-6-o[k])/d[k],q=(b[k]+1e-6-o[k])/d[k];if(p<=q||q<=p){near=max(near,min(p,q));end=min(end,max(p,q))}else if(o[k]<a[k]-1e-6||o[k]>b[k]+1e-6)return}
  if(near>end||end<0)return
  const p=g.attributes.position.array,index=(g.entire||g.index)?.array,n=index?index.length:p.length/3,side=this.material.side,flip=m.elements[0]*(m.elements[5]*m.elements[10]-m.elements[6]*m.elements[9])-m.elements[4]*(m.elements[1]*m.elements[10]-m.elements[2]*m.elements[9])+m.elements[8]*(m.elements[1]*m.elements[6]-m.elements[2]*m.elements[5])<0?-1:1
  let best=Infinity,face
  for(let i=0;i<n;i+=3){
   const A=3*(index?index[i]:i),B=3*(index?index[i+1]:i+1),C=3*(index?index[i+2]:i+2)
   const ux=p[B]-p[A],uy=p[B+1]-p[A+1],uz=p[B+2]-p[A+2],vx=p[C]-p[A],vy=p[C+1]-p[A+1],vz=p[C+2]-p[A+2]
   const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,det=-(d.x*nx+d.y*ny+d.z*nz)
   if(!det||!side&&det*flip<0)continue
   const sx=o.x-p[A],sy=o.y-p[A+1],sz=o.z-p[A+2],t=(sx*nx+sy*ny+sz*nz)/det;if(t<0||t>=best)continue
   const ex=sy*d.z-sz*d.y,ey=sz*d.x-sx*d.z,ez=sx*d.y-sy*d.x,U=(vx*ex+vy*ey+vz*ez)/det,W=-(ux*ex+uy*ey+uz*ez)/det
   if(U>=0&&W>=0&&U+W<=1){best=t;face=det>0?[nx,ny,nz]:[-nx,-ny,-nz]}
  }
  // `face` is the way the side that was hit looks.
  if(best<Infinity)hits.push({object:this,distance:best,face:new Vector3(...face).turn(m)})
 }
}
// One skin over several bones, so that a knee bends without a gap. A bone is any group, and `rest` says where each one was when the skin was made.
export class Skin extends Mesh{
 constructor(geometry,material,bones,rest){super(geometry,material);this.bones=bones;this.rest=rest;this.flexed=new Float32Array(16*bones.length)}
 flex(){
  const f=this.flexed
  this.bones.forEach(({matrixWorld:{elements:e}},i)=>{const [x,y,z]=this.rest[i];f.set(e,i*16);for(let k=0;k<3;k++)f[i*16+12+k]-=e[k]*x+e[4+k]*y+e[8+k]*z})
 }
}
export class Points extends Object3D{constructor(geometry,material){super();this.geometry=geometry;this.material=material}}
const reach=({elements:e})=>sqrt(max(e[0]**2+e[1]**2+e[2]**2,e[4]**2+e[5]**2+e[6]**2,e[8]**2+e[9]**2+e[10]**2))
class Light extends Object3D{constructor(color,intensity=1){super();this.color=new Color(color);this.intensity=intensity}}
export class HemisphereLight extends Light{constructor(sky,ground,n){super(sky,n);this.groundColor=new Color(ground)}}
export class PointLight extends Light{constructor(c,n,distance=0){super(c,n);this.distance=distance}}
// The sun keeps two pictures of what it can see: a sharp one round `target`, and a wide one of everything, drawn once.
// Each is `reach` units to every side of its middle, on a square of `size` dots.
export class DirectionalLight extends Light{
 constructor(c,n){super(c,n);this.way=new Vector3(0,1,0);this.shades=[{at:new Vector3,reach:8,size:1536,stale:true},{at:new Vector3,reach:0,size:2048,stale:true}]}
}
class Camera extends Object3D{
 projectionMatrix=new Matrix4;projectionMatrixInverse=new Matrix4;matrixWorldInverse=new Matrix4
 updateMatrixWorld(){super.updateMatrixWorld();this.matrixWorldInverse.copy(this.matrixWorld).invert()}
}
export class OrthographicCamera extends Camera{
 constructor(left,right,top,bottom,near,far){super();Object.assign(this,{left,right,top,bottom,near,far});this.updateProjectionMatrix()}
 updateProjectionMatrix(){
  const {left:l,right:r,top:t,bottom:b,near:n,far:f}=this,e=this.projectionMatrix.elements
  e[0]=2/(r-l);e[5]=2/(t-b);e[10]=-2/(f-n);e[12]=-(r+l)/(r-l);e[13]=-(t+b)/(t-b);e[14]=-(f+n)/(f-n);e[15]=1
  this.projectionMatrixInverse.copy(this.projectionMatrix).invert()
 }
}
// `shiftX` and `shiftY` slide the picture across the screen without turning the camera, in parts of its height.
export class PerspectiveCamera extends Camera{
 constructor(fov=45,aspect=1,near=.1,far=400){super();Object.assign(this,{fov,aspect,near,far,shiftX:0,shiftY:0});this.updateProjectionMatrix()}
 updateProjectionMatrix(){
  const {fov,aspect,near:n,far:f,shiftX,shiftY}=this,e=this.projectionMatrix.elements,k=1/Math.tan(fov*pi/360)
  e.fill(0);e[0]=k/aspect;e[5]=k;e[8]=2*shiftX/aspect;e[9]=2*shiftY;e[10]=(f+n)/(n-f);e[11]=-1;e[14]=2*f*n/(n-f)
  this.projectionMatrixInverse.copy(this.projectionMatrix).invert()
 }
}
for(const [k,C] of Object.entries({Group,Mesh,Points,Light,HemisphereLight,DirectionalLight,Camera}))C.prototype['is'+k]=true
export class Raycaster{
 constructor(){this.from=new Vector3;this.way=new Vector3;this.layers=new Layers}
 setFromCamera({x,y},cam){this.from.set(x,y,-1).unproject(cam);this.way.set(x,y,1).unproject(cam).sub(this.from).normalize()}
 intersectObjects(list){const hits=[];for(const o of list)if(o.layers.test(this.layers))o.raycast(this,hits);return hits.sort((a,b)=>a.distance-b.distance)}
}

// ── Shapes ─────────────────────────────────────────────────────────
export class BufferAttribute{
 constructor(array,itemSize){this.array=array;this.itemSize=itemSize;this.count=array.length/itemSize;this.version=0}
 set needsUpdate(on){if(on)this.version++}
 getX(i){return this.array[i*this.itemSize]}
 getY(i){return this.array[i*this.itemSize+1]}
 getZ(i){return this.array[i*this.itemSize+2]}
 setXYZ(i,x,y,z){const a=this.array;i*=this.itemSize;a[i]=x;a[i+1]=y;a[i+2]=z}
}
export class Float32BufferAttribute extends BufferAttribute{constructor(list,n){super(new Float32Array(list),n)}}
export class BufferGeometry{
 constructor(p,uv,index,sheets=[]){
  this.attributes={};this.index=null;this.boundingBox=this.boundingSphere=null;this.userData={};this.sheets=sheets
  if(p)this.setAttribute('position',new Float32BufferAttribute(p,3))
  if(uv)this.setAttribute('uv',new Float32BufferAttribute(uv,2))
  if(index)this.setIndex(index)
 }
 setAttribute(name,a){this.attributes[name]=a;return this}
 setIndex(list){let top=0;for(let i=list?.length;i--;)if(list[i]>top)top=list[i];this.index=list&&{array:new (top>65534?Uint32Array:Uint16Array)(list),count:list.length};return this}
 // Which way the surface looks at every corner: the way its faces look on average. Faces that share no corner keep their edge.
 // Without this a surface is drawn flat, and the shader finds out which way each face looks.
 computeVertexNormals(){
  const {position:{array:p,count}}=this.attributes,{index}=this,q=new Float32Array(count*3),n=index?index.count:count
  for(let i=0;i<n;i+=3){
   const a=3*(index?index.array[i]:i),b=3*(index?index.array[i+1]:i+1),c=3*(index?index.array[i+2]:i+2),x=p[a],y=p[a+1],z=p[a+2],u=p[b]-x,v=p[b+1]-y,w=p[b+2]-z,r=p[c]-x,s=p[c+1]-y,t=p[c+2]-z
   const X=v*t-w*s,Y=w*r-u*t,Z=u*s-v*r;q[a]+=X;q[a+1]+=Y;q[a+2]+=Z;q[b]+=X;q[b+1]+=Y;q[b+2]+=Z;q[c]+=X;q[c+1]+=Y;q[c+2]+=Z
  }
  // Where a sheet meets itself again, both ends look the same way. A ball looks away from its middle.
  for(const [from,nx,ny,round] of this.sheets){
   if(round===3)for(let i=from*3;i<(from+(nx+1)*(ny+1))*3;i++)q[i]=p[i]
   const join=(a,b)=>{for(let k=0;k<3;k++)q[a*3+k]=q[b*3+k]=q[a*3+k]+q[b*3+k]}
   if(round&1)for(let j=0;j<=ny;j++)join(from+j*(nx+1),from+j*(nx+1)+nx)
   if(round===5)for(let i=0;i<=nx;i++)join(from+i,from+ny*(nx+1)+i)
  }
  return q
 }
 computeBoundingBox(){const {array:a}=this.attributes.position,b=this.boundingBox=new Box3;for(let i=0;i<a.length;i+=3){tmpV.fromArray(a,i);b.min.min(tmpV);b.max.max(tmpV)}}
 computeBoundingSphere(){
  this.computeBoundingBox();const c=this.boundingBox.getCenter(new Vector3),{array:a}=this.attributes.position;let r=0
  for(let i=0;i<a.length;i+=3)r=max(r,(a[i]-c.x)**2+(a[i+1]-c.y)**2+(a[i+2]-c.z)**2)
  this.boundingSphere={center:c,radius:sqrt(r)}
 }
 applyMatrix4(m){const a=this.attributes.position;for(let i=0;i<a.count;i++){tmpV.fromBufferAttribute(a,i).applyMatrix4(m);a.setXYZ(i,tmpV.x,tmpV.y,tmpV.z)}this.boundingBox=this.boundingSphere=null;return this}
 translate(x,y,z){const m=new Matrix4;m.elements.splice(12,3,x,y,z);return this.applyMatrix4(m)}
 rotateX(a){const m=new Matrix4,e=m.elements;e[5]=e[10]=cos(a);e[6]=sin(a);e[9]=-e[6];return this.applyMatrix4(m)}
 dispose(){this.free?.()}
}
const ballOf=g=>g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere)
// A sheet of nx by ny squares. `at(u,v)` says where each corner goes. `round` tells how it meets itself: 1 at the sides, 5 at top and bottom too, 3 as a ball.
function sheet(nx,ny,at,into=[[],[],[],[]],round=0){
 const [p,uv,index]=into,base=p.length/3;into[3].push([base,nx,ny,round])
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){p.push(...at(i/nx,j/ny));uv.push(i/nx,1-j/ny)}
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  const a=base+i+(nx+1)*j,b=a+nx+1;index.push(a,b,a+1,b,b+1,a+1)
 }
 return into
}
export class BoxGeometry extends BufferGeometry{
 constructor(w=1,h=1,d=1,a=1,b=1,c=1){
  const all=[[],[],[],[]],x=w/2,y=h/2,z=d/2
  for(const [m,n,at] of [
   [c,b,(u,v)=>[x,y-v*h,z-u*d]],[c,b,(u,v)=>[-x,y-v*h,u*d-z]],[a,c,(u,v)=>[u*w-x,y,v*d-z]],
   [a,c,(u,v)=>[u*w-x,-y,z-v*d]],[a,b,(u,v)=>[u*w-x,y-v*h,z]],[a,b,(u,v)=>[x-u*w,y-v*h,-z]]])sheet(m,n,at,all)
  super(...all)
 }
}
export class PlaneGeometry extends BufferGeometry{constructor(w=1,h=1,n=1){super(...sheet(n,1,(u,v)=>[u*w-w/2,h/2-v*h,0]))}}
export class CylinderGeometry extends BufferGeometry{
 constructor(top=1,foot=1,h=1,n=32,rows=1,open=false,from=0,sweep=tau){
  const all=[[],[],[],[]],[p,uv,index,sheets]=all,few=n<7,side=i=>sheet(few?1:n,rows,(u,v)=>{const r=v*(foot-top)+top,q=few?(i+u)/n:u,a=(q===1&&sweep===tau?0:q)*sweep+from;return [r*sin(a),h/2-v*h,r*cos(a)]},all,!few&&sweep===tau?1:0)
  // With so few sides each of them is a face of its own.
  for(let i=0;i<(few?n:1);i++)side(i)
  for(const [r,s] of open?[]:[[top,1],[foot,-1]])if(r>0){
   const c=p.length/3;sheets.push([c,n,0,0]);p.push(0,s*h/2,0);uv.push(.5,.5)
   for(let i=0;i<=n;i++){const a=(sweep===tau?i%n:i)/n*sweep+from;p.push(r*sin(a),s*h/2,r*cos(a));uv.push(cos(a)*.5+.5,sin(a)*.5*s+.5);if(i<n)s>0?index.push(c+1+i,c+2+i,c):index.push(c+2+i,c+1+i,c)}
  }
  super(...all)
 }
}
export class ConeGeometry extends CylinderGeometry{constructor(r=1,h=1,n=32,...rest){super(0,r,h,n,...rest)}}
export class SphereGeometry extends BufferGeometry{
 constructor(r=1,nx=32,ny=16,a=0,b=tau,c=0,d=pi){
  const [p,uv,,sheets]=sheet(nx,ny,(u,v)=>{const s=sin(c+v*d);return [-r*cos(a+u*b)*s,r*cos(c+v*d),r*sin(a+u*b)*s]},undefined,3),index=[]
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=i+(nx+1)*j,l=k+nx+1;if(j||c>0)index.push(k+1,k,l+1);if(j<ny-1||c+d<pi)index.push(k,l,l+1)}
  super(p,uv,index,sheets)
 }
}
export class TorusGeometry extends BufferGeometry{
 constructor(r=1,t=.4,n=12,m=48,arc=tau){super(...sheet(m,n,(u,v)=>{const k=r+t*cos(-v*tau);return [k*cos(u*arc),k*sin(u*arc),t*sin(-v*tau)]},undefined,arc===tau?5:4))}
}
export class CircleGeometry extends BufferGeometry{
 constructor(r=1,n=32){
  const p=[0,0,0],uv=[.5,.5],index=[]
  for(let i=0;i<=n;i++){const x=cos(i/n*tau),y=sin(i/n*tau);p.push(r*x,r*y,0);uv.push(x/2+.5,y/2+.5);if(i)index.push(i,i+1,0)}
  super(p,uv,index)
 }
}
export class RingGeometry extends BufferGeometry{constructor(r=.5,R=1,n=32){super(...sheet(n,1,(u,v)=>{const k=r+(R-r)*v;return [k*cos(u*tau),k*sin(u*tau),0]}))}}
export class LatheGeometry extends BufferGeometry{
 // Where the outline turns sharply, the surface has an edge.
 constructor(points,n=12){
  const all=[[],[],[],[]],list=[...points].reverse(),turn=i=>{const [a,b,c]=list.slice(i-1,i+2),x=b.x-a.x,y=b.y-a.y,u=c.x-b.x,v=c.y-b.y;return (x*u+y*v)/(hypot(x,y)*hypot(u,v)||1)<.72}
  for(let i=0,k=1;k<list.length;k++)if(k===list.length-1||turn(k)){const from=i,m=k-i;sheet(n,m,(u,v)=>{const q=list[from+Math.round(v*m)];return [q.x*sin(u*tau),q.y,q.x*cos(u*tau)]},all,1);i=k}
  super(...all)
 }
}
class PolyhedronGeometry extends BufferGeometry{
 constructor(points,faces,r){super(faces.flatMap(i=>{const l=r/hypot(...points.slice(i*3,i*3+3));return points.slice(i*3,i*3+3).map(v=>v*l)}))}
}
export class OctahedronGeometry extends PolyhedronGeometry{constructor(r=1){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],r)}}
export class DodecahedronGeometry extends PolyhedronGeometry{
 constructor(R=1){
  const t=(1+sqrt(5))/2,r=1/t
  super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-t,0,-r,t,0,r,-t,0,r,t,-r,-t,0,-r,t,0,r,-t,0,r,t,0,-t,0,-r,t,0,-r,-t,0,r,t,0,r],
   [3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],R)
 }
}
// An outline drawn with a pen, and what is cut out of it.
export class Path{
 constructor(points){this.parts=[];this.pen=new Vector2;if(points){this.moveTo(points[0].x,points[0].y);for(const p of points.slice(1))this.lineTo(p.x,p.y)}}
 line(n,f){this.parts.push([n,f]);const [x,y]=f(1);this.pen.set(x,y);return this}
 moveTo(x,y){this.pen.set(x,y);return this}
 lineTo(x,y){const {x:a,y:b}=this.pen;return this.line(()=>1,t=>[a+(x-a)*t,b+(y-b)*t])}
 quadraticCurveTo(x1,y1,x,y){const {x:a,y:b}=this.pen,q=(p,c,e,t)=>(1-t)**2*p+2*(1-t)*t*c+t*t*e;return this.line(n=>n,t=>[q(a,x1,x,t),q(b,y1,y,t)])}
 absarc(x,y,r,from,to,clockwise=false){
  let sweep=to-from;const same=abs(sweep)<1e-9;sweep=((sweep%tau)+tau)%tau;if(sweep<1e-9)sweep=same?0:tau
  if(clockwise&&!same)sweep=sweep===tau?-tau:sweep-tau
  const at=t=>[x+r*cos(from+t*sweep),y+r*sin(from+t*sweep)],[a,b]=at(0);if(this.parts.length&&(a!==this.pen.x||b!==this.pen.y))this.lineTo(a,b)
  return this.line(n=>n*2,at)
 }
 arc(x,y,...rest){return this.absarc(this.pen.x+x,this.pen.y+y,...rest)}
 closePath(){const [x,y]=this.parts[0][1](0);if(x!==this.pen.x||y!==this.pen.y)this.lineTo(x,y);return this}
 points(n){
  const out=[];for(const [count,f] of this.parts){const m=count(n);for(let i=0;i<=m;i++){const [x,y]=f(i/m),l=out.at(-1);if(!l||l[0]!==x||l[1]!==y)out.push([x,y])}}
  const [a,b]=out[0],l=out.at(-1);if(out.length>1&&l[0]===a&&l[1]===b)out.pop()
  return out
 }
}
export class Shape extends Path{holes=[]}
const area=p=>p.reduce((n,[x,y],i)=>{const [a,b]=p[(i||p.length)-1];return n+a*y-x*b},0)/2
// Cut an outline into triangles, one corner at a time. A hole is first joined to the outline by a slit.
function triangles(outline,holes){
 const all=[...outline,...holes.flat()],turn=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),out=[]
 let ring=outline.map((_,i)=>i),base=outline.length
 const cross=(a,b,c,d)=>turn(a,b,c)*turn(a,b,d)<0&&turn(c,d,a)*turn(c,d,b)<0
 for(const [h,start] of holes.map(h=>{const at=base;base+=h.length;return [h,at]}).sort((a,b)=>max(...b[0].map(p=>p[0]))-max(...a[0].map(p=>p[0])))){
  const k=h.reduce((m,p,i)=>p[0]>h[m][0]?i:m,0),p=h[k],edges=[ring,h.map((_,i)=>start+i)]
  const clear=j=>edges.every(e=>e.every((a,i)=>{const b=e[(i+1)%e.length];return a===ring[j]||b===ring[j]||a===start+k||b===start+k||!cross(p,all[ring[j]],all[a],all[b])}))
  const inside=j=>{const a=all[ring[(j||ring.length)-1]],b=all[ring[j]],c=all[ring[(j+1)%ring.length]];return turn(a,b,c)>=0?turn(a,b,p)>=0&&turn(b,c,p)>=0:turn(a,b,p)>=0||turn(b,c,p)>=0}
  const j=ring.map((_,j)=>j).filter(j=>inside(j)&&clear(j)).sort((a,b)=>hypot(all[ring[a]][0]-p[0],all[ring[a]][1]-p[1])-hypot(all[ring[b]][0]-p[0],all[ring[b]][1]-p[1]))[0]??0
  ring=[...ring.slice(0,j+1),...h.map((_,i)=>start+(k+i)%h.length),start+k,...ring.slice(j)]
 }
 let tries=0
 for(let i=0;ring.length>2&&tries<=ring.length;){
  const n=ring.length,[a,b,c]=[ring[(i+n-1)%n],ring[i%n],ring[(i+1)%n]],A=all[a],B=all[b],C=all[c],w=turn(A,B,C)
  const ear=w>1e-12&&!ring.some(k=>{const q=all[k];return q!==A&&q!==B&&q!==C&&!(q[0]===A[0]&&q[1]===A[1]||q[0]===B[0]&&q[1]===B[1]||q[0]===C[0]&&q[1]===C[1])&&turn(A,B,q)>=0&&turn(B,C,q)>=0&&turn(C,A,q)>=0})
  if(ear||abs(w)<=1e-12){if(ear)out.push(a,b,c);ring.splice(i%n,1);tries=0;i=(i%n+n-2)%max(1,n-1)}else{i=(i+1)%n;tries++}
 }
 return [all,out]
}
const outlines=(s,n)=>{const wind=(p,ccw)=>area(p)>0===ccw?p:p.reverse();return [wind(s.points(n),true),s.holes.map(h=>wind(h.points(n),false))]}
export class ShapeGeometry extends BufferGeometry{constructor(s,n=12){const [all,index]=triangles(...outlines(s,n));super(all.flatMap(([x,y])=>[x,y,0]),all.flat(),index)}}
export class ExtrudeGeometry extends BufferGeometry{
 constructor(s,{depth=1,curveSegments=12}={}){
  const [ring,holes]=outlines(s,curveSegments),[all,index]=triangles(ring,holes),p=[]
  for(let i=0;i<index.length;i+=3){const [a,b,c]=[0,1,2].map(k=>all[index[i+k]]);p.push(...c,0,...b,0,...a,0,...a,depth,...b,depth,...c,depth)}
  for(const r of [ring,...holes])r.forEach((a,i)=>{const b=r[(i+1)%r.length];p.push(...a,0,...b,0,...a,depth,...b,0,...b,depth,...a,depth)})
  super(p)
 }
}
export class CatmullRomCurve3{
 constructor(points,closed=false){this.list=points;this.closed=closed}
 getPoint(t,out=new Vector3){
  const l=this.list,n=l.length,c=this.closed,s=(n-(c?0:1))*t;let i=floor(s),w=s-i;if(c)i=(i%n+n)%n;else if(i>n-2){i=n-2;w=1}
  const past=(a,b)=>a.clone().multiplyScalar(2).sub(b),p1=l[i%n],p2=l[(i+1)%n],p0=c||i>0?l[(i-1+n)%n]:past(l[0],l[1]),p3=c||i+2<n?l[(i+2)%n]:past(l[n-1],l[n-2])
  let b=sqrt(p1.distanceTo(p2)),a=sqrt(p0.distanceTo(p1)),d=sqrt(p2.distanceTo(p3));if(b<1e-4)b=1;if(a<1e-4)a=b;if(d<1e-4)d=b
  const f=k=>{const x0=p0[k],x1=p1[k],x2=p2[k],x3=p3[k],u=b*((x1-x0)/a-(x2-x0)/(a+b)+(x2-x1)/b),v=b*((x2-x1)/b-(x3-x1)/(b+d)+(x3-x2)/d);return x1+w*(u+w*(3*(x2-x1)-2*u-v+w*(2*(x1-x2)+u+v)))}
  return out.set(f('x'),f('y'),f('z'))
 }
 // The same, but `u` is how far along the line and not how many points have gone by.
 getPointAt(u,out){return this.getPoint(this.along(u),out)}
 along(u){
  if(!this.lengths){const a=this.lengths=[0];let q=this.getPoint(0);for(let i=1;i<=200;i++){const p=this.getPoint(i/200);a.push(a[i-1]+p.distanceTo(q));q=p}}
  const a=this.lengths,want=u*a[200];let lo=0,hi=200;while(hi-lo>1){const m=lo+hi>>1;a[m]<=want?lo=m:hi=m}
  return (lo+(want-a[lo])/(a[hi]-a[lo]||1))/200
 }
 getLength(){this.along(0);return this.lengths[200]}
 getTangentAt(u){const t=this.along(u);return this.getPoint(min(1,t+1e-4)).sub(this.getPoint(max(0,t-1e-4))).normalize()}
}
export class TubeGeometry extends BufferGeometry{
 constructor(path,n=64,r=1,m=8){
  const V=Vector3,side=[],T=Array.from({length:n+1},(_,i)=>path.getTangentAt(i/n)),t=T[0],small=min(abs(t.x),abs(t.y),abs(t.z))
  const axis=abs(t.z)===small?new V(0,0,1):abs(t.y)===small?new V(0,1,0):new V(1,0,0)
  let N=new V().crossVectors(t,new V().crossVectors(t,axis).normalize())
  for(let i=0;i<=n;i++){
   // Carry the frame along the line, leaning it only as much as the line bends.
   if(i){N=N.clone().addScaledVector(T[i],-N.dot(T[i])).normalize()}
   side.push([path.getPointAt(i/n),N,new V().crossVectors(T[i],N)])
  }
  const all=sheet(m,n,(u,v)=>{const [P,A,B]=side[Math.round(v*n)],a=u*tau;return P.clone().addScaledVector(A,-r*cos(a)).addScaledVector(B,r*sin(a)).toArray()},undefined,1)
  super(...all)
 }
}

// ── Surfaces ───────────────────────────────────────────────────────
export const DoubleSide=2,AdditiveBlending=2,RepeatWrapping=10497,SRGBColorSpace='srgb',PCFSoftShadowMap=2
class Material{
 constructor({color,emissive,...rest}={}){
  Object.assign(this,{map:null,opacity:1,transparent:false,side:0,blending:1,depthTest:true,depthWrite:true,vertexColors:false,emissiveIntensity:1,size:1},rest)
  this.color=new Color(color??0xffffff);this.emissive=emissive===undefined?null:new Color(emissive)
 }
 dispose(){}
}
export class MeshLambertMaterial extends Material{}
MeshLambertMaterial.prototype.lit=true
export class MeshBasicMaterial extends Material{}
export class PointsMaterial extends Material{}
PointsMaterial.prototype.isDots=true
// Numbers rather than a picture: one height (or four small values) for every dot.
export class DataTexture{
 constructor(data,width,height,wrapS=0){Object.assign(this,{data,width,height,wrapS,version:1,anisotropy:1})}
 set needsUpdate(on){if(on)this.version++}
}
export class CanvasTexture{
 constructor(image){this.image=image;this.version=image?1:0;this.anisotropy=1;this.wrapS=0;this.repeat=new Vector2(1,1);this.offset=new Vector2}
 set needsUpdate(on){if(on)this.version++}
 dispose(){this.free?.()}
}
CanvasTexture.prototype.isTexture=true

// These fill the whole space between their corners, so what they take up can be worked out from the outline alone.
for(const C of [BoxGeometry,CylinderGeometry,SphereGeometry,PolyhedronGeometry])C.prototype.whole=true

// ── Drawing ────────────────────────────────────────────────────────
// One pair of shaders does everything. A material switches parts of them on, and may bring a few lines of its
// own: `bend` moves a corner in the world, `skin` changes a colour before the light falls on it, and `lib` holds what they share.
// `sun` is multiplied with how much sun gets there, `air` says what the air in between does to a colour (`f` is how much of it there is), and `far` holds what only that needs.
// A game can add lines of its own to all of them at once: `renderer.weave` is given a material's lines and returns the ones to use.
const corner=({lib='',bend=''})=>`
layout(location=0)in vec3 position;layout(location=1)in vec2 uv;layout(location=2)in vec4 color;layout(location=3)in vec4 spot;layout(location=4)in vec4 grow;layout(location=5)in vec3 normal;
uniform mat4 lens,model;uniform vec3 eye;uniform vec2 slide,tile;uniform float time,size;
out vec3 near,tint,lean;out vec2 st;
#ifdef BONES
layout(location=6)in vec4 joint;uniform mat4 bone[32];out float stuff;
#endif
#ifdef PAINT
layout(location=7)in vec4 face;out vec4 part;out float make;
#endif
${lib}
void main(){
vec3 p=position;tint=color.rgb;st=uv*tile+slide;lean=normal;
#ifdef PAINT
tint*=tint;part=face/512.;make=color.a*255.;
#endif
#ifdef MANY
float ca=cos(spot.w),sa=sin(spot.w);
p*=grow.xyz;p.xz=vec2(ca*p.x+sa*p.z,ca*p.z-sa*p.x);p+=spot.xyz;lean/=grow.xyz;lean.xz=vec2(ca*lean.x+sa*lean.z,ca*lean.z-sa*lean.x);
#endif
#ifdef BONES
mat4 hold=bone[int(joint.x*255.+.5)]*(1.-joint.z)+bone[int(joint.y*255.+.5)]*joint.z;vec3 at=(hold*vec4(p,1.)).xyz;lean=mat3(hold)*normal;stuff=joint.w*255.;
#else
vec3 at=(model*vec4(p,1.)).xyz;lean=mat3(model)*lean;
#endif
#ifdef LINE
at+=normalize(lean)*(.0005+.0007*length(at-eye))
#ifdef BONES
*(abs(stuff-1.)<.5?.55:1.)
#endif
;
#endif
${bend}
near=at-eye;gl_Position=lens*vec4(at,1.);
#ifdef DOTS
gl_PointSize=size/gl_Position.w;
#endif
}`
const surface=({lib='',skin='',sun='',far='',air='base.rgb=mix(base.rgb,mist.rgb,f);'})=>`
in vec3 near,tint,lean;in vec2 st;out vec4 result;
uniform vec3 eye,ink,glow,above,below,sunWay,sunInk;uniform float opacity,time,ease,thick;uniform mat4 toShade,toWide;
uniform vec3 lampInk[8];uniform vec4 lampAt[8],mist,hole,aim,home[4],yard[4];uniform float veil;uniform int lamps;
uniform sampler2D map;uniform highp sampler2DShadow shade,wide;
#ifdef BONES
in float stuff;
#endif
#ifdef PAINT
in vec4 part;in float make;uniform sampler2D speck;
#endif
// How much of a surface is there. One that is in the way thins out: smoothly where every dot has several samples, otherwise dot by dot.
float whole=1.;
void thin(float s){float grain=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
#ifdef SOFT
s=s*1.25-grain*.25;
#else
s=s>grain?1.:0.;
#endif
if(s<=0.)discard;whole=min(whole,s);}
${lib+far}
float sunny(vec3 at,vec3 n){
vec3 q=(toShade*vec4(at+n*ease,1.)).xyz;vec3 e=abs(q-.5);float edge=smoothstep(.44,.49,max(max(e.x,e.y),e.z*thick)),s=0.;
if(edge<1.&&q.z<1.){vec2 px=1./vec2(textureSize(shade,0));
#define TAP s+=texture(shade,q+vec3(vec2(i%3-1,i/3-1)*px,0.));
// The four corners first. Where they agree, so does all that lies between them, and that is nearly everywhere.
for(int i=0;i<9;i+=i==2?4:2)TAP
if(s>0.&&s<4.){for(int i=1;i<8;i++)if(i%4!=2)TAP s/=9.;}else s/=4.;}else s=1.;
#ifdef WIDE
if(edge>0.){q=(toWide*vec4(at+n*ease*3.,1.)).xyz;vec3 e=abs(q-.5);float rim=max(e.x,e.y);s=mix(s,max(rim,e.z)<.5?max(texture(wide,q),smoothstep(.43,.5,rim)):1.,edge);}
#endif
return s${sun};}
// How much of a lamp's light gets this far. It fades with the distance and ends where the lamp's reach does.
float fall(int i,float l){float k=l*lampAt[i].w;k*=k;k=max(0.,1.-k*k);return k*k/max(l*sqrt(l),.6);}
#ifdef CEL
// People are lit like drawings: a soft step from light to shade, a shade that keeps its colour, and a bright rim.
vec3 figure(vec3 own,vec3 at,vec3 n){
vec3 v=-normalize(near),deep=mix(own/max(.02,max(own.r,max(own.g,own.b))),vec3(1.),.4);
#ifdef BONES
int kind=int(stuff+.5);
#else
int kind=3;
#endif
if(kind==3)deep=vec3(1.,.74,.66);
#ifdef BONES
float face=dot(n,sunWay),s=sunny(at+n*.02,n),lit=smoothstep(-.03,.14,face)*s;
#else
// A face is shaded by what stands round the person, never by its own hair.
float face=dot(n,sunWay),s=sunny(at+n*.16,n),lit=smoothstep(-.12,.2,face)*s;
#endif
vec3 shine=mix(below,above,.5+.5*n.y)*mix(deep,vec3(1.),.3+.7*lit)+sunInk*lit*.82;
for(int i=0;i<lamps;i++){vec3 d=lampAt[i].xyz-at;float l=length(d);shine+=lampInk[i]*fall(i,l)*smoothstep(-.1,.5,dot(n,d)/l)*.9;}
if(kind==3)own*=mix(vec3(1.),vec3(1.1,.9,.86),4.*lit*(1.-lit));
vec3 c=own*shine,mirror=reflect(-v,n);
if(kind==1&&st.y<1.){float jag=.05*sin(st.x*38.)+.03*sin(st.x*91.),ring=smoothstep(.0,.03,st.y-.3-jag)*smoothstep(.03,.0,st.y-.43+jag*.6);c+=(own*1.1+.05)*shine*ring*smoothstep(.15,.6,dot(n,v))*(.35+.65*lit);}
if(kind==5)c=own*1.25;
if(kind==2){float m=mirror.y;c*=mix(.62,1.35,smoothstep(-.25,.35,m));c+=(own*.6+.35)*(smoothstep(.55,.75,m)*.35*(above+sunInk*s)+pow(max(dot(mirror,sunWay),0.),18.)*sunInk*s);}
if(kind==4)c+=pow(max(dot(mirror,sunWay),0.),10.)*sunInk*s*.12+smoothstep(.6,.9,mirror.y)*above*.05;
float edge=1.-max(dot(n,v),0.);
c+=smoothstep(.58,.82,edge)*(.25+.75*s*smoothstep(-.5,.3,face))*(above*.5+sunInk*.55)*(own*.7+.12)*smoothstep(-.6,.2,n.y);
return c;}
#endif
void main(){
vec3 at=near+eye;vec4 base=vec4(ink,opacity);float dim=1.;
// This comes before anything can be thrown away, because it asks what the neighbouring dots are like.
#ifdef SMOOTH
vec3 n=normalize(lean);
#else
vec3 n=normalize(cross(dFdx(near),dFdy(near)));
#endif
#ifdef PAINT
vec3 X=dFdx(near),Y=dFdy(near);vec2 x=dFdx(part.xy),y=dFdy(part.xy),size=max(abs(x)+abs(y),1e-4);
#endif
#ifndef FIRM
if(hole.w>0.){vec2 h=(gl_FragCoord.xy-hole.xy)*vec2(1.5,gl_FragCoord.y<hole.y?1.5:1.)/hole.w;float d=max(dot(h,h),max(smoothstep(hole.z-.3,hole.z,dot(near,aim.xyz)),1.-smoothstep(aim.w+.1,aim.w+.5,at.y)));
// The houses and trees round the camera: where each one stands, how wide and deep it is, how much of it is gone, and from what height up signs hang out of it.
// One between the camera and Pip goes as a whole. The wall of one beside the camera stays as it is, but what stands about in its yard is no wall.
float gone=0.,wall=-1.,rim=.2;bool loose=false;for(int i=0;i<4;i++){vec4 o=home[i],y=yard[i];vec2 q=at.xz-o.xy;bool tree=y.w>5e3,own=y.w<999.;float r=length(q)-y.x;if(!tree){q=abs(vec2(o.z*q.x-o.w*q.y,o.w*q.x+o.z*q.y))-y.xy;r=max(q.x,q.y);}if(own&&r<rim){rim=r;wall=y.z;}else if(r<(!own?.3:at.y>y.w?1.1:.65)){gone=max(gone,y.z);loose=loose||!own&&!tree;}}
if(wall>=0.&&!(loose&&rim>.06))gone=wall;else d=min(d,length(near)/max(veil,.01));if(d<1.)thin(smoothstep(.55,1.,d));if(gone>0.)thin(1.-gone);}
#endif
#ifdef MAP
#ifdef DOTS
base*=texture(map,gl_PointCoord);
#else
base*=texture(map,st);
#endif
#endif
#ifdef TINT
base.rgb*=tint;
#endif
vec3 extra=glow;
#ifdef PAINT
// Everything that is built looks painted by hand: strokes along its longer side, a grain in the wood, spots in the stone,
// and edges that many hands have worn. The first half of what a dot knows is how far along and down its face it lies, the rest how large that is.
int kind=int(make+.5)&3;
// Which part of the paint this one gets. It is a whole number, but between two corners it comes out a hair too low as well.
float lot=floor(make*.25+.1);
// Shingles on the roofs, courses in the stone, and here and there a brick that shows through the plaster. From afar they run together.
if(make>223.5&&min(part.z,part.w)>.3){
bool roof=kind<2,few=kind==2;vec2 c=roof?vec2(.25,.18):few||make>239.5?vec2(.27,.12):vec2(.52,.22),g=part.xy/c;float row=floor(g.y);g.x+=.5*mod(row,2.);vec2 f=fract(g),e=min(f,1.-f)*c;
float close=1.-smoothstep(.14,.5,max(size.x/c.x,size.y/c.y)),low=f.y-1.+.32*pow(abs(2.*f.x-1.),2.5),joint=smoothstep(.004,.014,min(e.x,e.y));
if(roof){if(low>0.){row++;g.x+=.5;}else low=f.y+.32*pow(abs(2.*fract(f.x+.5)-1.),2.5);}
vec2 id=vec2(floor(g.x),row)+lot*7.;float h=fract(52.9829189*fract(dot(id,vec2(.06711056,.00583715))));
if(few){kind=0;close*=joint*step(.35,h)*step(.6,texture(speck,id*.043).r);}
base.rgb*=mix(few?1.:.92,roof?(.82+.32*h)*mix(.5,1.,smoothstep(0.,.32,low)):few?.76+.2*h:(.84+.28*h)*mix(.6,1.,joint),close);}
{vec2 q=min(part.xy,part.zw-part.xy)+999.*step(64.,part.xy),g=(part.z>part.w?part.xy:part.yx)+lot*vec2(1.7,3.9);
vec4 broad=texture(speck,g*vec2(.02,.06)),fine=texture(speck,g*(kind==1?vec2(.03,.7):kind==3?vec2(.09):vec2(.06,.3)));
float s=kind==1?.78+.34*fine.r+.1*broad.g:kind==3?.84+.2*broad.r+.13*fine.g:.93+.1*broad.r+.05*fine.g;
vec2 wide=vec2(.01+.014*broad.b),k=clamp((wide-q)/size+.5,0.,1.)*min(vec2(1.),wide/size);
base.rgb*=s*mix(1.05,.95,part.w>9.||part.y>=64.?.5:part.y/part.w);
base.rgb=mix(base.rgb,base.rgb*1.35+.035,max(k.x,k.y)*.6);
// No edge is sharp either: towards it the surface turns to the side, as if somebody had sanded it.
vec2 r=min(vec2(.035),part.zw*.22),b=clamp(1.-q/max(r,size),0.,1.)*min(vec2(1.),r/size);
if(b.x+b.y>0.){vec3 A=cross(Y,n),B=cross(n,X),U=A*x.x+B*y.x,V=A*x.y+B*y.y;vec2 turn=sign(part.xy*2.-part.zw)*b*b;
n=normalize(n+(U/max(length(U),1e-9)*turn.x+V/max(length(V),1e-9)*turn.y)*sign(dot(X,A))*.8);}}
#endif
${skin}
#ifdef LINE
// The line round a figure: a deep shade of what it goes round, in the light that is there.
base.rgb*=(.12+.2*base.rgb)*(above+sunInk*.4);
#elif defined(CEL)
base.rgb=figure(base.rgb,at,n)+extra;
#elif defined(LIT)
float up=max(dot(n,sunWay),0.);
vec3 shine=mix(below,above,.5+.5*n.y)*dim,sun=vec3(0.);
#ifdef PAINT
if(up>0.||part.z==0.)
#else
if(up>0.)
#endif
sun=sunInk*sunny(at,n);
shine+=sun*up;
for(int i=0;i<lamps;i++){vec3 d=lampAt[i].xyz-at;float l=length(d);shine+=lampInk[i]*fall(i,l)*max(dot(n,d)/l,0.);}
#ifdef PAINT
vec3 to=normalize(near);float low=1.-max(-dot(to,n),0.);
if(kind==2){vec3 back=reflect(to,n);base.rgb=base.rgb*mix(.7,1.35,smoothstep(-.3,.45,back.y))+(base.rgb*.6+.3)*pow(max(dot(back,sunWay),0.),22.)*sun;}
if(part.z==0.)extra+=base.rgb*(base.rgb+.1)*sun*(1.3*pow(max(dot(to,sunWay),0.),5.)+.35*smoothstep(-.6,.3,dot(n,sunWay))*(1.-up));
extra+=above*(base.rgb+.1)*.35*low*low*low;
#endif
base.rgb=base.rgb*shine+extra;
#endif
#ifndef CLEAR
if(mist.a>0.){float f=length(near)*mist.a;f=1.-exp(-f*f);
#ifdef ADD
base.a*=1.-f;
#else
${air}
#endif
}
#endif
result=vec4(mix(pow(base.rgb,vec3(.41666))*1.055-.055,base.rgb*12.92,lessThanEqual(base.rgb,vec3(.0031308))),base.a*whole);
}`
const slots={position:0,uv:1,color:2,spot:3,grow:4,normal:5,joint:6,face:7},units=['map','shade','wide']
export class WebGLRenderer{
 constructor({canvas,...rest}){
  const gl=this.gl=canvas.getContext('webgl2',rest);if(!gl)throw Object.assign(Error('WebGL 2 is not available'),{graphics:true})
  // `common` holds values, and `sheets` textures, that a material's own lines can use by name.
  this.domElement=canvas;this.common={};this.sheets={};this.time=this.drawn=this.triangles=0
  // A phone may take the drawing away while the page is in the background. Everything is sent again when it comes back.
  this.painted=[]
  canvas.addEventListener('webglcontextlost',e=>e.preventDefault());canvas.addEventListener('webglcontextrestored',()=>this.begin())
  this.begin()
 }
 begin(){
  const {gl}=this;this.life=(this.life||0)+1;this.programs={};this.shades=[];this.fresh=true;this.now={}
  // Asking the card something means waiting for it, so each question is asked once.
  this.sharp=gl.getExtension('EXT_texture_filter_anisotropic');this.sharpest=this.sharp&&gl.getParameter(this.sharp.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.soft=gl.getParameter(gl.SAMPLES)>1
  gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0)
 }
 setSize(w,h){const c=this.domElement;if(c.width!==w)c.width=w;if(c.height!==h)c.height=h}
 // Settings stay until they are changed, so only what is different is sent.
 put(name,v,send){if(this.now[name]!==v){this.now[name]=v;send(this.gl,v)}}
 // Which parts of the shaders a thing needs is kept as a number, one bit for each of `parts`.
 program(m,g,depth,line){
  const {gl}=this,{spot,color,normal,joint,face}=g.attributes,{look}=m,add=m.blending===AdditiveBlending
  const bits=(spot?1:0)|(joint&&2048),on=depth?bits|1024:line?bits|8194|(color&&8)|(this.wide&&64):bits|(m.cel&&4096)|(m.lit&&2)|(m.map&&4)|(m.vertexColors&&color&&8)|(m.isDots&&16)|(normal&&32)|(this.wide&&64)|(add&&128)|(look?.clear&&256)|(look?.firm&&512)|(face&&16384)
  const made=this.programs[look?.name||'']??=[]
  if(!made[on]){
   const head='#version 300 es\nprecision highp float;\n'+(this.soft?'#define SOFT\n':'')+parts.map((d,i)=>d&&on>>i&1?'#define '+d+'\n':'').join(''),id=gl.createProgram(),own=(this.weave||(l=>l))(look||{})
   const halves=[[gl.VERTEX_SHADER,corner(own)],[gl.FRAGMENT_SHADER,depth?'void main(){}':surface(own)]].map(([type,text])=>{const s=gl.createShader(type);gl.shaderSource(s,head+text);gl.compileShader(s);gl.attachShader(id,s);return s})
   gl.linkProgram(id);made[on]={id,halves,at:null}
  }
  return made[on]
 }
 // A program is asked about itself only when it is used for the first time. Until then others can be built beside it.
 use(p){
  const {gl}=this
  if(!p.at){
   p.at={}
   if(!gl.getProgramParameter(p.id,gl.LINK_STATUS)&&!gl.isContextLost())throw Object.assign(Error([...p.halves.map(s=>gl.getShaderInfoLog(s)),gl.getProgramInfoLog(p.id)].join(' ')),{graphics:true})
   for(let i=gl.getProgramParameter(p.id,gl.ACTIVE_UNIFORMS);i--;){const {name}=gl.getActiveUniform(p.id,i);p.at[name]=gl.getUniformLocation(p.id,name)}
   gl.useProgram(p.id);[...units,...Object.keys(this.sheets)].forEach((name,i)=>p.at[name]&&gl.uniform1i(p.at[name],i))
  }
  gl.useProgram(p.id)
 }
 // Start on all that something will need, before it is first seen. `wide` tells whether that is out of doors.
 // A browser that cannot build programs side by side would stop for this, so there each waits until it is needed.
 prepare(root,cam,wide){
  if(!this.gl.getExtension('KHR_parallel_shader_compile'))return
  this.wide=wide;root.traverse(o=>{if(o.material&&o.layers.test(cam.layers)){this.program(o.material,o.geometry,false);if(o.castShadow)this.program(o.material,o.geometry,true)}})
 }
 // What stays the same for every shape drawn with one program.
 share(p,lens){
  this.use(p);const {gl}=this,u=p.at;gl.uniformMatrix4fv(u.lens,false,lens.elements);gl.uniform1f(u.time,this.time)
  for(const k in this.common){const at=u[k]||u[k+'[0]'],v=this.common[k];if(at)gl['uniform'+Math.min(4,v.length)+'fv'](at,v)}
 }
 // Send a shape to the graphics card once, and again only what has changed.
 load(g){
  const {gl}=this;let d=g.gpu
  if(d?.life!==this.life){
   d=g.gpu={life:this.life,vao:gl.createVertexArray(),sent:[]};gl.bindVertexArray(d.vao)
   for(const k in g.attributes){
    const a=g.attributes[k],slot=slots[k],buffer=gl.createBuffer(),kind=a.array.BYTES_PER_ELEMENT
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,a.array,gl.STATIC_DRAW);gl.enableVertexAttribArray(slot);gl.vertexAttribPointer(slot,a.itemSize,kind>2?gl.FLOAT:kind>1?gl.UNSIGNED_SHORT:a.array instanceof Int8Array?gl.BYTE:gl.UNSIGNED_BYTE,kind<2,0,0)
    if(slot===3||slot===4)gl.vertexAttribDivisor(slot,1);d.sent.push([a,buffer,a.version])
   }
   if(g.index){d.index=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,d.index);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,g.index.array,gl.STATIC_DRAW);d.version=g.index.version}
   g.free=()=>{for(const [,b] of d.sent)gl.deleteBuffer(b);gl.deleteBuffer(d.index||null);gl.deleteVertexArray(d.vao);g.gpu=null}
   return
  }
  gl.bindVertexArray(d.vao)
  if(d.index&&d.version!==g.index.version){d.version=g.index.version;gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,d.index);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,g.index.array,gl.DYNAMIC_DRAW,0,g.part)}
  for(const s of d.sent)if(s[2]!==s[0].version){gl.bindBuffer(gl.ARRAY_BUFFER,s[1]);gl.bufferData(gl.ARRAY_BUFFER,s[0].array,gl.DYNAMIC_DRAW);s[2]=s[0].version}
 }
 bind(t,unit=0){
  const {gl}=this,set=(k,v)=>gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],v);let d=t.gpu;gl.activeTexture(gl.TEXTURE0+unit)
  if(d?.life!==this.life){
   d=t.gpu={life:this.life,id:gl.createTexture(),version:0};t.free=()=>{gl.deleteTexture(d.id);t.gpu=null}
   gl.bindTexture(gl.TEXTURE_2D,d.id);const wrap=t.wrapS||gl.CLAMP_TO_EDGE,tall=t.data?.length===t.width*t.height
   set('WRAP_S',wrap);set('WRAP_T',wrap);set('MAG_FILTER',gl.LINEAR);set('MIN_FILTER',tall?gl.LINEAR:gl.LINEAR_MIPMAP_LINEAR)
   if(this.sharp&&t.anisotropy>1)gl.texParameterf(gl.TEXTURE_2D,this.sharp.TEXTURE_MAX_ANISOTROPY_EXT,min(t.anisotropy,this.sharpest))
  }else gl.bindTexture(gl.TEXTURE_2D,d.id)
  if(!t.data&&!t.image){t.draw(192);t.idle=0;this.painted.push(t)}
  if(d.version===t.version)return
  d.version=t.version;gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,!t.data)
  if(!t.data)gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,t.image)
  else if(t.data.length===t.width*t.height){gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,t.width,t.height,0,gl.RED,gl.FLOAT,t.data);return}
  else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,t.width,t.height,0,gl.RGBA,gl.UNSIGNED_BYTE,t.data)
  gl.generateMipmap(gl.TEXTURE_2D)
 }
 // Paint a few signs again that are now seen larger than they were painted, the worst first. Those out of sight are put away.
 sharpen(few){
  const small=[]
  for(const t of this.painted){const n=t.image.width,k=(t.want||0)/n;if(k>1.15&&n<1536)small.push([k,n,t]);else if(!t.want&&n>384&&++t.idle>9){t.idle=0;t.draw(192)}t.want=0}
  for(const [k,was,t] of small.sort((a,b)=>b[0]-a[0]).slice(0,few)){let n=was;while(n<1536&&n<k*was/1.15)n*=2;t.idle=0;t.draw(n)}
  return small.length>0
 }
 // What the sun can see is drawn first, as distances only. The picture moves in whole dots, so edges do not crawl.
 dim(way,{at,reach,size,least,deep},i,things){
  const {gl}=this;let s=this.shades[i]
  if(!s){
   s=this.shades[i]={map:gl.createTexture(),frame:gl.createFramebuffer(),to:new Matrix4,cam:new OrthographicCamera(-1,1,1,-1,1,161)};gl.activeTexture(gl.TEXTURE1+i);gl.bindTexture(gl.TEXTURE_2D,s.map);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,size,size)
   for(const [k,v] of [['MIN_FILTER','LINEAR'],['MAG_FILTER','LINEAR'],['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE'],['COMPARE_MODE','COMPARE_REF_TO_TEXTURE'],['COMPARE_FUNC','LEQUAL']])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl[v])
   gl.bindFramebuffer(gl.FRAMEBUFFER,s.frame);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,s.map,0)
  }
  const {cam}=s,dot=2*reach/size;cam.position.copy(at).addScaledVector(way,80);cam.lookAt(at)
  tmpV.copy(at).applyMatrix4(tmpM.compose(zero,cam.quaternion,one).invert());cam.translateX(Math.round(tmpV.x/dot)*dot-tmpV.x);cam.translateY(Math.round(tmpV.y/dot)*dot-tmpV.y)
  cam.left=cam.bottom=-reach;cam.right=cam.top=reach;cam.updateProjectionMatrix();cam.updateMatrixWorld()
  const lens=new Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse),half=new Matrix4;half.elements=[.5,0,0,0,0,.5,0,0,0,0,.5,0,.5,.5,.5,1];s.to.multiplyMatrices(half,lens)
  gl.bindFramebuffer(gl.FRAMEBUFFER,s.frame);gl.viewport(0,0,size,size);this.put('write',true,write);gl.clear(gl.DEPTH_BUFFER_BIT);this.put('mix',0,mix);this.put('test',true,test);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.6,3)
  // With `deep` only what stands within reach counts, and towards the sun whatever is tall enough to throw its shadow that far.
  let last;const {x,y,z}=way,far=at.x*x+at.y*y+at.z*z,see=frustum(lens,least,null,null,deep?[[x,y,z,reach-far],[-x/4,-y/4,-z/4,(reach+3+far)/4]]:[])
  for(const o of things){
   if(!o.castShadow||i&&o.userData.near||o.frustumCulled&&!see(o))continue
   const g=i&&o.wide||o.low||o.geometry,m=o.material,p=this.program(m,g,true)
   if(g.many===0)continue
   if(last!==p){this.share(p,lens);last=p}
   this.put('cull',!m.side&&!g.open,cull);this.put('turn',spin(o.matrixWorld)<0,turn);this.stand(p.at,o);this.load(g);this.run(g,4,g.core)
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.POLYGON_OFFSET_FILL)
 }
 stand(u,o){const {gl}=this;if(o.flexed)gl.uniformMatrix4fv(u['bone[0]'],false,o.flexed);else gl.uniformMatrix4fv(u.model,false,o.matrixWorld.elements)}
 // Of some shapes only the first part of the triangles is drawn: `part` in the picture, `core` as a shadow.
 run(g,mode=4,first=g.part){
  const {gl}=this,many=g.attributes.spot&&(g.many??g.attributes.spot.count),n=first||(g.index?g.index.count:g.attributes.position.count),type=g.index?.array.BYTES_PER_ELEMENT>2?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT
  if(g.index)many===undefined?gl.drawElements(mode,n,type,0):gl.drawElementsInstanced(mode,n,type,0,many)
  else many===undefined?gl.drawArrays(mode,0,n):gl.drawArraysInstanced(mode,0,n,many)
  this.drawn++;if(mode===4)this.triangles+=n/3*(many??1)
 }
 render(scene,cam){
  const {gl}=this;if(gl.isContextLost())return
  if(!cam.parent)cam.updateMatrixWorld()
  scene.onBeforeRender(this,scene,cam);this.drawn=this.triangles=0
  const {width,height}=this.domElement,lens=new Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse),eye=new Vector3().setFromMatrixPosition(cam.matrixWorld),see=frustum(lens,0,eye,this.fine),solid=[],clear=[],all=[],lamps=[];let sun,sky
  // Everything is put in its place on the way. What is hidden, or `asleep` because it is drawn as part of something bigger, is passed over.
  const visit=o=>{
   if(!o.visible||o.asleep)return
   o.place();if(o.flexed)o.flex()
   if(o.isLight)o.isHemisphereLight?sky=o:o.isDirectionalLight?sun=o:o.intensity&&lamps.push(o)
   else if(o.material&&o.layers.test(cam.layers)){
    all.push(o);if(!o.frustumCulled||see(o)){o.far=tmpV.setFromMatrixPosition(o.matrixWorld).distanceTo(eye);(o.material.transparent?clear:solid).push(o)}
   }
   for(const c of o.children)visit(c)
  }
  visit(scene);scene.onPlaced?.(cam)
  this.wide=!!sun?.shades[1].reach
  // Every program is started before the first one is waited for, and all of them are there before anything is drawn.
  const young=new Set,start=(o,...how)=>{const p=this.program(o.material,o.geometry,...how);if(!p.at)young.add(p)}
  for(const o of all)if(o.castShadow)start(o,true)
  for(const list of [solid,clear])for(const o of list){start(o,false);if(o.material.cel)start(o,false,true)}
  for(const p of young)this.use(p)
  sun?.shades.forEach((s,i)=>{if(s.reach&&(s.stale||this.fresh||!this.shades[i])){this.dim(sun.way,s,i,all);s.stale=false}});this.fresh=false
  // Light arrives as an amount of energy, and a matt surface sends back one part in pi of it.
  const amount=(c,n)=>[c.r*n/pi,c.g*n/pi,c.b*n/pi],spots=new Float32Array(32),inks=new Float32Array(24)
  for(const l of lamps)l.far=tmpV.setFromMatrixPosition(l.matrixWorld).distanceTo(this.focus||eye)
  if(lamps.length>8)lamps.sort((a,b)=>a.far-b.far).length=8
  lamps.forEach((l,i)=>{const p=tmpV.setFromMatrixPosition(l.matrixWorld);spots.set([p.x,p.y,p.z,l.distance&&1/l.distance],i*4);inks.set(amount(l.color,l.intensity),i*3)})
  gl.viewport(0,0,width,height);this.put('write',true,write);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  this.shades.forEach((s,i)=>{gl.activeTexture(gl.TEXTURE1+i);gl.bindTexture(gl.TEXTURE_2D,s.map)});Object.values(this.sheets).forEach((t,i)=>this.bind(t,units.length+i))
  solid.sort((a,b)=>a.renderOrder-b.renderOrder||a.far-b.far);clear.sort((a,b)=>a.renderOrder-b.renderOrder||b.far-a.far||a.id-b.id)
  // Out of doors things can thin out, and only those need the slower way of drawing.
  let last;const begun=new Set,holed=this.wide&&this.soft
  const paint=(o,line)=>{
   const g=o.geometry,m=o.material;if(!line)o.onBeforeRender?.(this,scene,cam,g,m)
   if(g.many===0)return
   const p=this.program(m,g,false,line)
   if(last!==p){this.use(p);last=p}
   const u=p.at
   if(!begun.has(p)){
    begun.add(p);p.keep=false;p.had=null;this.share(p,lens);gl.uniform3f(u.eye,eye.x,eye.y,eye.z)
    if(u.above){
     const {way}=sun;gl.uniform3fv(u.above,amount(sky.color,sky.intensity));gl.uniform3fv(u.below,amount(sky.groundColor,sky.intensity));gl.uniform3f(u.sunWay,way.x,way.y,way.z);gl.uniform3fv(u.sunInk,amount(sun.color,sun.intensity))
     gl.uniform1i(u.lamps,lamps.length);if(lamps.length){gl.uniform4fv(u['lampAt[0]'],spots);gl.uniform3fv(u['lampInk[0]'],inks)}
     gl.uniform1f(u.ease,2.2*sun.shades[0].reach/sun.shades[0].size);gl.uniform1f(u.thick,sun.shades[0].deep||0);gl.uniformMatrix4fv(u.toShade,false,this.shades[0].to.elements);if(u.toWide)gl.uniformMatrix4fv(u.toWide,false,this.shades[1].to.elements)
    }
   }
   this.stand(u,o)
   if(p.had!==m){
    p.had=m;gl.uniform3f(u.ink,m.color.r,m.color.g,m.color.b);gl.uniform1f(u.opacity,m.transparent?m.opacity:1)
    if(u.glow){const e=m.emissive,k=m.emissiveIntensity;gl.uniform3f(u.glow,e?e.r*k:0,e?e.g*k:0,e?e.b*k:0)}
    if(u.slide){const t=m.map,s=m.slide||t?.offset;gl.uniform2f(u.slide,s?s.x:0,s?s.y:0);gl.uniform2f(u.tile,t?t.repeat.x:1,t?t.repeat.y:1)}
    // A dot's size is given in units of the world.
    if(u.size)gl.uniform1f(u.size,m.size*height*cam.projectionMatrix.elements[5]/2)
   }
   if(m.map){this.bind(m.map);if(m.map.draw){const t=m.map,{x,y,z}=tmpV.copy(ballOf(g).center).applyMatrix4(o.matrixWorld),e=lens.elements;t.want=max(t.want||0,1.3/(t.repeat.x>1?t.repeat.x*.45:t.repeat.x**1.6)*ballOf(g).radius*reach(o.matrixWorld)*height*cam.projectionMatrix.elements[5]/2/max(.1,e[3]*x+e[7]*y+e[11]*z+e[15]))}}
   // Whoever the gap is made for is never part of what fades. With `keep=1` something fades only right in front of the camera.
   if(u.hole&&p.keep!==(o.keep||false)){p.keep=o.keep||false;const [x,y,z,w]=this.common.hole;gl.uniform4fv(u.hole,[x,y,z,p.keep===true?0:p.keep?w&&.01:w])}
   this.put('cull',!m.side,cull);this.put('test',m.depthTest,test);this.put('write',m.depthWrite,write);this.put('mix',!m.transparent?0:m.blending===AdditiveBlending?1:2,mix)
   this.put('soft',holed&&!m.transparent&&!m.look?.firm,soft);this.put('turn',spin(o.matrixWorld)<0!==!!line,turn);this.load(g);this.run(g,o.isPoints?0:4)
  }
  // The line round a figure is the same skin, a little larger, seen from the inside. It goes round whoever is no more than 24 steps away, and round something small only from closer by.
  const large=o=>o.far<24&&cam.projectionMatrix.elements[5]*ballOf(o.geometry).radius*reach(o.matrixWorld)>o.far*.05
  for(const o of solid){paint(o);if(o.material.cel&&large(o))paint(o,true)}
  for(const o of clear)paint(o)
  // Out of doors the picture has no gaps, so the page behind it must not shine through what was thinned out.
  this.put('soft',false,soft)
  if(holed){gl.colorMask(false,false,false,true);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.colorMask(true,true,true,true);gl.clearColor(0,0,0,0)}
  gl.bindVertexArray(null);scene.onAfterRender(this,scene,cam)
 }
}
const parts=['MANY','LIT','MAP','TINT','DOTS','SMOOTH','WIDE','ADD','CLEAR','FIRM',,'BONES','CEL','LINE','PAINT']
const flag=name=>(gl,on)=>gl[on?'enable':'disable'](gl[name]),cull=flag('CULL_FACE'),test=flag('DEPTH_TEST'),soft=flag('SAMPLE_ALPHA_TO_COVERAGE'),write=(gl,on)=>gl.depthMask(on),turn=(gl,on)=>gl.frontFace(on?gl.CW:gl.CCW)
const mix=(gl,how)=>{if(!how)return gl.disable(gl.BLEND);gl.enable(gl.BLEND);if(how<2)gl.blendFunc(gl.SRC_ALPHA,gl.ONE);else gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
const spin=({elements:e})=>e[0]*(e[5]*e[10]-e[6]*e[9])-e[4]*(e[1]*e[10]-e[2]*e[9])+e[8]*(e[1]*e[6]-e[2]*e[5])
// Tells whether a thing can be in the picture at all.
// `least` is the size below which it does not count. `fine(size, how far, it, eye)` may say that nobody would see it.
function frustum({elements:e},least=0,eye,fine,sides=[]){
 for(let i=0;i<6;i++){const k=i>>1,s=i&1?-1:1,p=[0,1,2,3].map(j=>e[j*4+3]+s*e[j*4+k]),l=hypot(p[0],p[1],p[2]);sides.push(p.map(v=>v/l))}
 return o=>{const {center:c,radius}=ballOf(o.geometry),r=radius*reach(o.matrixWorld);tmpV.copy(c).applyMatrix4(o.matrixWorld);const {x,y,z}=tmpV;return r>=least&&!fine?.(r,tmpV.distanceTo(eye),o,eye)&&sides.every(p=>p[0]*x+p[1]*y+p[2]*z+p[3]>=-r)}
}
