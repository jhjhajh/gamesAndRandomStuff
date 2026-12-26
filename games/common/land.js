// What both games make their land with: a table of heights, lanes that are laid into it, the sheets that tell the shader what lies where,
// grass that comes along with the camera, and the sky. The numbers of a place, and how its ground looks, belong to each game.
const {sin,cos,abs,min,max,hypot,floor,PI:pi}=Math
export const clamp=(v,a=0,b=1)=>min(b,max(a,v)),mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)}
export const bump=(x,z)=>sin(x*.31+1)*cos(z*.27)+.5*sin(x*.73-z*.61+2)+.25*sin(x*1.7+z*1.3)
// The same numbers in the same order each time.
export const dice=seed=>()=>{seed=seed*16807%2147483647;return seed/2147483647}

// The square of land that is worked out, and how finely: heights twice a unit, paths and paving eight times.
const TALL=256,FINE=1024
export function plot({T,renderer},{X0,Z0,SIZE}){
 const N=TALL,cell=SIZE/N,tall=new Float32Array(N*N)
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

 // ── Heights ──
 // How much of every dot lies inside an outline, with a soft edge.
 const inside=(p,r)=>{const c=pen(N);c.fillStyle='#fff';round(c,p);c.fill();return blur(dots(read(c,N)),N,r)}
 // `rise(x,z,n)` is the height of dot n before anything is laid into the land.
 const raise=rise=>{for(let j=0;j<N;j++)for(let i=0;i<N;i++)tall[j*N+i]=rise(X0+(i+.5)*cell,Z0+(j+.5)*cell,j*N+i)}
 const level=(x,z,v,k)=>{const i=floor((x-X0)/cell),j=floor((z-Z0)/cell);if(i>=0&&j>=0&&i<N&&j<N){const n=j*N+i;tall[n]=mix(tall[n],v,k)}}
 const each=(x0,x1,z0,z1,f)=>{for(let j=floor((z0-Z0)/cell);j<=(z1-Z0)/cell;j++)for(let i=floor((x0-X0)/cell);i<=(x1-X0)/cell;i++)f(X0+(i+.5)*cell,Z0+(j+.5)*cell)}
 const ground=(x,z)=>{const u=clamp((x-X0)/cell-.5,0,N-1.001),v=clamp((z-Z0)/cell-.5,0,N-1.001),i=floor(u),j=floor(v),n=j*N+i,a=u-i,b=v-j;return mix(mix(tall[n],tall[n+1],a),mix(tall[n+N],tall[n+N+1],a),b)}
 // Level ground to build on: middle, half its width and depth, height, and how far it takes to run out into the land round it.
 const flat=pads=>{for(const [x,z,w,d,h,s=4] of pads)each(x-w-s,x+w+s,z-d-s,z+d+s,(a,b)=>level(a,b,h,1-smooth(0,s,hypot(max(0,abs(a-x)-w),max(0,abs(b-z)-d)))))}
 // A lane or a railway lies level from side to side, and climbs no faster than the ground round it does on average.
 function lay(p,wide,soft,least,k,closed){
  const n=p.length,at=i=>closed?(i%n+n)%n:clamp(i,0,n-1),bed=p.map(q=>max(least(q),ground(q.x,q.z)))
  const out=p.map((q,i)=>{let s=0;for(let k=-9;k<=9;k++)s+=bed[at(i+k)];return s/19})
  p.forEach((q,i)=>{const r=wide+soft;each(q.x-r,q.x+r,q.z-r,q.z+r,(a,b)=>{if(ground(a,b)>.45)level(a,b,out[i],(1-smooth(wide,r,hypot(a-q.x,b-q.z)))*k)})})
  return out
 }
 // Each path is its width and then its points. It comes back as points half a unit apart.
 const lanes=paths=>paths.map(([w,...p])=>{const c=curve(Array.from({length:p.length/2},(_,i)=>[p[i*2],p[i*2+1]])),n=floor(c.getLength()/.5)+1;return {w,p:Array.from({length:n},(_,i)=>c.getPointAt(i/(n-1)))}})

 // ── Paths, paving and shade ──
 // `bare(c)` draws in blue where nothing grows because something is built there.
 function cover(lanes,paved,bare){
  const top=pen(FINE);top.globalCompositeOperation='lighter'
  top.strokeStyle='#f00';for(const {w,p} of lanes){top.lineWidth=w;top.beginPath();for(const q of p)top.lineTo(q.x,q.z);top.stroke()}
  top.fillStyle='#0f0';for(const p of paved){round(top,p);top.fill()}
  top.strokeStyle=top.fillStyle='#00f';bare(top)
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
  renderer.sheets.land=new T.DataTexture(tall,N,N);renderer.sheets.cover=new T.DataTexture(cover,FINE,FINE)
  return {free,shade,seal}
 }
 return {N,cell,tall,ground,inside,raise,level,each,flat,lay,lanes,curve,cover,pen,round,read,dots,blur}
}

// Two sheets of noise that everything is painted with: single specks, and what clouds and smoke are made of.
export function noise({T,renderer},rnd){
 const speck=new Uint8Array(128*128*4);for(let i=0;i<speck.length;i++)speck[i]=rnd()*255
 // Soft lumps, finer and finer, laid over one another. The sheet meets itself on every side.
 const PUFF=256,fluff=new Uint8Array(PUFF*PUFF*4),die=Float32Array.from({length:4096},(_,i)=>abs(sin(i*127.1+3)*43758.5453)%1),heaps=new Float32Array(PUFF*PUFF),soft=new Float32Array(PUFF*PUFF)
 for(let o=0,n=5,s=.5;o<6;o++,n*=2,s/=2){
  const e=Array.from({length:PUFF},(_,i)=>{const x=i/PUFF*n,u=floor(x);return [u,(u+1)%n,smooth(u,u+1,x)]})
  for(let j=0,k=0;j<PUFF;j++){
   const [v,V,q]=e[j],r=v*n+o*617,R=V*n+o*617
   for(let i=0;i<PUFF;i++,k++){const [u,U,p]=e[i],a=die[r+u&4095],b=die[r+U&4095],c=die[R+u&4095],d=die[R+U&4095],w=a+(b-a)*p+(c-a+(a-b-c+d)*p)*q;heaps[k]+=s*(1-abs(2*w-1));soft[k]+=s*w}
  }
 }
 for(let k=0;k<PUFF*PUFF;k++){fluff[k*4]=heaps[k]*255;fluff[k*4+1]=soft[k]*255}
 renderer.sheets.fluff=new T.DataTexture(fluff,PUFF,PUFF,T.RepeatWrapping);renderer.sheets.speck=new T.DataTexture(speck,128,128,T.RepeatWrapping)
}
// How a shader reads them.
export const lib=({X0,Z0,SIZE})=>`
uniform highp sampler2D land;uniform sampler2D cover,speck;uniform vec3 grassA,grassB;uniform vec2 tide;
vec2 sheet(vec2 p){return (p-vec2(${X0}.,${Z0}.))/${SIZE}.;}
float tall(vec2 p){return texture(land,sheet(p)).r;}
vec4 grain(vec2 p){return texture(speck,p/128.);}
// The same without asking the neighbours how far apart they are, for what jumps from stone to stone and for what only some dots need.
vec4 pick(vec2 p){return textureLod(speck,p/128.,0.);}
vec3 meadow(vec2 p,float dry){float big=grain(p*.7).r*.6+grain(p*2.1).g*.4;return mix(grassA,grassB,smoothstep(.2,.8,big*.6+dry*.5));}
`
// Rock lies in beds, and each bed is broken into blocks. A block has a face of its own, a worn upper edge, and moss where it can hold on.
// It needs `u ux uy wide` (where a dot is on the ground, and how far its neighbours are), `fine mid` (grain) and `rock` (how much of it there is), and changes `c` and `n`.
export const rock=(dark='vec3(.40,.35,.36)',pale='vec3(.69,.60,.51)',moss='vec3(.33,.42,.17)')=>`if(rock>0.){vec4 big=pick(at.xz*.8);float s=at.y*1.45+(big.r-.5)*1.3+(mid.a-.5)*.14,l=floor(s),t=s-l,f=length(wide),near1=1.-smoothstep(.2,.9,f);
vec2 p=at.xz*.6+vec2(l*3.7,l*1.9)+(mid.rg-.5)*.1,o=floor(p-.5),id=o;float d1=9.,d2=9.;
for(int i=0;i<4;i++){vec2 q=o+vec2(i&1,i>>1);float d=length(q+.2+.6*pick(q*5.+.5).rg-p);if(d<d1){d2=d1;d1=d;id=q;}else d2=min(d2,d);}
vec4 one=pick(id*7.+l*3.+.5),tiny=textureGrad(speck,u*.55,ux*.55,uy*.55);float crack=smoothstep(.02,.08+f,d2-d1),under=smoothstep(.0,.16+f,t);
vec3 r=mix(${dark},${pale},one.r*.65+.35*pick(vec2(l*3.+.5,7.5)).g)*(.76+.18*fine.a+.14*mid.b+.18*tiny.r)*mix(.8,1.1,t);r*=1.-.3*step(.86,tiny.g)*near1;
r*=mix(1.,.45+.55*min(crack,under),near1);r+=r*.3*smoothstep(.8,.93,t)*under*near1;
r=mix(r,${moss}*(.8+.4*fine.r),smoothstep(.45,.75,mid.g*.6+t*.5)*smoothstep(.12,.5,lean.y+.3*(big.g-.4))*.8);
c=mix(c,r,rock);n=normalize(n+rock*((one.gba-.5)*vec3(.9,.5,.9)+vec3(0.,.45*smoothstep(.75,1.,t)-.35*smoothstep(.25,0.,t),0.)*near1));}
`

// ── Grass ──
// One square of tufts, `size` wide, is drawn again and again round the camera, `far` squares to every side. Each tuft finds its own height, and stays away from paths.
export function field({T,scene},{X0,Z0,SIZE},ground,rnd,look,{size:PATCH,tufts,far:FAR,petals,blooms=FAR+1}){
 const field=[]
 // Five blades to a tuft. One tuft in fourteen is a flower.
 const make=(blades,bloom)=>{
  const p=[],c=[],q=[]
  const corner=(x,y,z,r,g)=>{p.push(x,y,z);c.push(r,g,0);q.push(0,1,0)}
  for(let i=0;i<blades;i++){const a=i*2.4+.4,r=.05+.05*(i%3),x=cos(a)*r,z=sin(a)*r,w=.028+.01*(i%2),h=bloom?.3:.62-.09*(i%4),b=a+1.9;corner(x-cos(b)*w,0,z-sin(b)*w,0,0);corner(x+cos(a)*h*.42,h,z+sin(a)*h*.42,1,0);corner(x+cos(b)*w,0,z+sin(b)*w,0,0)}
  if(bloom&&petals)petals(corner)
  else if(bloom)for(let i=0;i<5;i++){const a=i*pi*.4,b=a+pi*.4;corner(0,.44,0,1,1);corner(cos(b)*.075,.47,sin(b)*.075,1,1);corner(cos(a)*.075,.47,sin(a)*.075,1,1)}
  return [p,c,q]
 }
 const seeds=n=>{const s=[],g=[];for(let i=0;i<n;i++){const v=.62+rnd()*.5;s.push((rnd()-.5)*PATCH,0,(rnd()-.5)*PATCH,rnd()*6.3);g.push(v,v*(.75+rnd()*.5),v,rnd())}return [s,g]}
 const shapes=[[make(5),seeds(tufts)],[make(2,true),seeds(tufts/14|0)]].map(([[p,c,q],[s,g]])=>{const o=new T.BufferGeometry(p);for(const [name,list,n] of [['color',c,3],['normal',q,3],['spot',s,4],['grow',g,4]])o.setAttribute(name,new T.Float32BufferAttribute(list,n));o.boundingSphere={center:new T.Vector3,radius:PATCH*.72+1.5};return o})
 const stuff=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});stuff.look=look
 for(let i=-FAR;i<=FAR;i++)for(let j=-FAR;j<=FAR;j++)if(hypot(i,j)<FAR+.5)for(const g of hypot(i,j)<blooms?shapes:[shapes[0]]){
  const m=new T.Mesh(g,stuff);m.userData.at=[i,j];m.raycast=()=>{};m.visible=false;scene.add(m);field.push(m)
  m.onBeforeRender=()=>{g.many=m.userData.many}
 }
 // Move the squares along with the camera. Far ones have fewer tufts.
 return function grow(eye){
  const a=Math.round(eye.x/PATCH),b=Math.round(eye.z/PATCH)
  for(const m of field){
   const [i,j]=m.userData.at,x=(a+i)*PATCH,z=(b+j)*PATCH,far=max(0,hypot(x-eye.x,z-eye.z)-PATCH*.7),many=floor(m.geometry.attributes.spot.count*(far<6?1:far<14?.62:.34))
   m.visible=many>0&&x>X0&&x<X0+SIZE&&z>Z0&&z<Z0+SIZE;if(!m.visible)continue
   m.position.set(x,ground(x,z),z);m.rotation.y=((a+i)*7+(b+j)*3)%4*pi/2;m.userData.many=many
  }
 }
}

// ── Things there are many of ──
// One shape is built once and drawn wherever it stands, in squares, so that what lies behind you costs nothing. `look` is the material they get.
export function scatter({T,scene,batch},sway){
 // Of what grows, far trees show only their first leaves, and those are enough for a shadow too.
 const form=f=>{const g=new T.Group;f(g);const late=max(0,...g.children.map(o=>o.geometry?.late||0));batch(T,[g],[]);const s=g.children.at(-1).geometry;s.core=s.index.count-late;return s}
 // `list` holds [x, y, z, turn, size, height, brightness].
 // `reach` is how far a moving thing gets from its spot, `far` from where on it is drawn with less.
 function strew(shape,list,{cell=34,cast=true,look=sway,reach=0,far=38}={}){
  const squares={},out=[],V=T.Vector3;for(const v of list)(squares[floor(v[0]/cell)+'/'+floor(v[2]/cell)]??=[]).push(v)
  shape.computeBoundingSphere();const {center,radius}=shape.boundingSphere
  for(const some of Object.values(squares)){
   const g=new T.BufferGeometry;Object.assign(g.attributes,shape.attributes);g.index=shape.index
   g.setAttribute('spot',new T.Float32BufferAttribute(some.flatMap(([x,y,z,a=0])=>[x,y,z,a]),4))
   g.setAttribute('grow',new T.Float32BufferAttribute(some.flatMap(([,,,,s=1,h=s,b=1])=>[s,h,s,b]),4))
   const mid=new V,most=max(...some.map(v=>max(v[4]??1,v[5]??1)));for(const v of some)mid.add(new V(v[0],v[1],v[2]));mid.multiplyScalar(1/some.length)
   g.boundingSphere={center:mid,radius:max(...some.map(v=>hypot(v[0]-mid.x,v[1]-mid.y,v[2]-mid.z)))+(reach||(radius+center.length())*most)}
   g.core=shape.core;const m=new T.Mesh(g,look);m.castShadow=cast;m.raycast=()=>{};scene.add(m);out.push(m)
   if(shape.core<shape.index?.count)m.onBeforeRender=(r,_,cam)=>{g.part=mid.distanceTo(cam.position)>far?g.core:0}
  }
  return out
 }
 return {form,strew}
}

// ── The sea and the sky ──
export function sea({T,scene},look){
 const blue=new T.MeshLambertMaterial({transparent:true,depthWrite:false});blue.look=look
 const surface=new T.Mesh(new T.PlaneGeometry(1800,1800).rotateX(-pi/2),blue);surface.raycast=()=>{};surface.frustumCulled=false;surface.renderOrder=-1;scene.add(surface);return surface
}
// A sheet held up behind everything. Its corners are moved to where the corners of the picture look.
export function heaven({T,scene},look){
 const air=new T.MeshBasicMaterial();air.look=look
 const sheet=new T.Mesh(new T.PlaneGeometry(2,2),air);sheet.raycast=()=>{};sheet.frustumCulled=false;sheet.renderOrder=90;scene.add(sheet)
 const corners=[[-1,1],[1,1],[-1,-1],[1,-1]],v=new T.Vector3
 sheet.onBeforeRender=(r,_,cam)=>{const a=sheet.geometry.attributes.position;corners.forEach(([x,y],i)=>{v.set(x,y,.99995).unproject(cam);a.setXYZ(i,v.x,v.y,v.z)});a.needsUpdate=true}
}
