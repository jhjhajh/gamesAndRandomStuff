// What people have built is merged into large pieces, one for everything that moves or hides by itself. Each piece remembers here what it was put together from.
// For a picture it draws only the parts that can be seen. What is round has fewer sides from where nobody could count them, and what would be no more than a dot or two is left out.
// Shadows are made of parts with few sides alone: near by of those that stand in reach, and in the wide one of the large ones.
const {abs,min,max,sqrt,round}=Math
// What is less than three dots across nobody sees. Further away the haze takes more, and things that need a drawing of their own go sooner (`soon` is how far off that begins) than parts of something larger.
const lost=(r,way,soon=90)=>r<way*.0016*(1+(way/soon)**2)
// The same for whatever is drawn by itself. A sign that shows its back is not there either.
export function unseen(r,way,{geometry:g,material:m,matrixWorld:{elements:e}},{x,y,z}){
 if(lost(r,way,45))return true
 const b=g.boundingBox;if(!b||m.side||m.look?.bend||g.attributes.spot||b.max.z>b.min.z)return false
 const u=b.min.z;return ((x-e[12]-e[8]*u)*e[8]+(y-e[13]-e[9]*u)*e[9]+(z-e[14]-e[10]*u)*e[10])*(g.front??=front(g))<0
}
// Which way something flat looks along its z: 1, -1, or 0 if it has two sides.
function front({attributes:{position:{array:p}},index}){
 const l=index?.array,n=l?l.length:p.length/3,at=i=>3*(l?l[i]:i);let on=0,back=0
 for(let i=0;i<n;i+=3){const a=at(i),b=at(i+1),c=at(i+2),z=(p[b]-p[a])*(p[c+1]-p[a+1])-(p[b+1]-p[a+1])*(p[c]-p[a]);if(z>0)on=1;if(z<0)back=1}
 return on-back
}
// A part changes shape where the difference is about one dot, and has a shadow of its own when it is larger than SMALL. LARGE ones are seen in the wide shadow.
const DOT=.0011,SMALL=.08,LARGE=.5

// The triangles of a shape with fewer lines, on the same corners, which begin at `base` in `p`. Second comes how far the new surface lies from the old one. Shapes that are no sheets, or have nothing to spare, give nothing.
function plain(p,base,{sheets,index}){
 const from=index?.array,out=[];let at=0,off=0;if(!from||!sheets.length)return
 const way=(a,b)=>{a*=3;b*=3;const x=p[a]-p[b],y=p[a+1]-p[b+1],z=p[a+2]-p[b+2];return sqrt(x*x+y*y+z*z)}
 // How far corner b lies from the line between a and c.
 const gap=(a,b,c)=>{a*=3;b*=3;c*=3;const x=p[c]-p[a],y=p[c+1]-p[a+1],z=p[c+2]-p[a+2],u=p[b]-p[a],v=p[b+1]-p[a+1],w=p[b+2]-p[a+2],t=min(1,max(0,(u*x+v*y+w*z)/(x*x+y*y+z*z||1))),X=u-x*t,Y=v-y*t,Z=w-z*t;return sqrt(X*X+Y*Y+Z*Z)}
 const worst=(at,a,b,ends)=>{let d=0;for(const q of ends)for(let i=a+1;i<b;i++)d=max(d,gap(at(a,q),at(i,q),at(b,q)));return d}
 // Which of n lines are kept: every so many of a ring, and of anything else those where it bends.
 const ring=(n,want,at,ends)=>{const s=max(1,round(n/want)),l=[];for(let i=0;i<n;i+=s){l.push(i);off=max(off,worst(at,i,min(n,i+s),ends))}l.push(n);return l}
 const bent=(n,most,at,ends)=>{const l=[0];for(let a=0,b=2;b<=n;b++){const d=worst(at,a,b,ends);if(d>most){a=b-1;l.push(a)}else off=max(off,d)}l.push(n);return l}
 for(const [s0,nx,ny,kind] of sheets){
  const s=base+s0
  if(!ny){
   const rim=way(s,s+1),up=from[at]===s0+1,l=ring(nx,sides(rim),i=>s+1+i,[0]);at+=nx*3
   for(let i=1;i<l.length;i++)up?out.push(s+1+l[i-1],s+1+l[i],s):out.push(s+1+l[i],s+1+l[i-1],s)
   continue
  }
  const corner=(i,j)=>s+i+j*(nx+1),rows=[0,ny>>1,ny],cols=[0,nx>>2,nx>>1],wide=max(...rows.map(j=>way(corner(0,j),corner(nx>>1,j))))/2,most=min(.06,.012+.05*wide)
  const I=kind&1?ring(nx,sides(wide),corner,rows):bent(nx,most,corner,rows),across=(j,i)=>corner(i,j),J=kind===3?ring(ny,max(3,round(sides(wide)*.6)),across,cols):kind>3?ring(ny,4,across,cols):bent(ny,most,across,cols)
  // Some sheets are wound the other way round.
  const other=kind!==3&&from[at+1]===s0+1
  for(let j=1;j<J.length;j++)for(let i=1;i<I.length;i++){
   const a=corner(I[i-1],J[j-1]),d=corner(I[i],J[j]);let b=corner(I[i-1],J[j]),c=corner(I[i],J[j-1]);if(other)[b,c]=[c,b]
   if(way(a,c)>1e-5&&way(a,b)>1e-5)out.push(a,b,c);if(way(b,d)>1e-5&&way(c,d)>1e-5)out.push(b,d,c)
  }
  at+=nx*ny*6
 }
 // The end of a ball or a cone has triangles without any surface. They are left out, and a ball never had them, so nothing is counted there.
 return (at===from.length||sheets.length===1&&sheets[0][3]===3)&&out.length<from.length*.8?[out,off]:null
}
const sides=r=>max(5,round(4.5+5.5*sqrt(r)))

export function pieces({T,scene}){
 const all=[]
 const shape=(attributes,array,ball)=>{const g=new T.BufferGeometry;Object.assign(g.attributes,attributes);g.index={array,count:array.length,version:0};g.boundingSphere=ball;return g}
 // `parts` are [the shape, its first corner, its first place in the list of triangles, how many places].
 function add(mesh,parts){
  let top=mesh;while(top.parent)top=top.parent
  // A tree is merged as well, but it is only a pattern for the many that stand about.
  if(mesh.geometry.index.array.length<360||top!==scene)return
  const o={mesh,parts};all.push(o);return o
 }
 // The work waits until the piece is seen for the first time, so a room nobody has been to costs nothing.
 function take(o){
  const {mesh,parts}=o,{geometry:g}=mesh,{index:{array:F}}=g,p=g.attributes.position.array,n=parts.length;o.parts=null
  g.computeBoundingSphere()
  const ball=new Float32Array(n*4),far=new Float32Array(n),a=new Int32Array(n+1),c=new Int32Array(n+1),C=[],large=[]
  parts.forEach(([g0,base,first,many],i)=>{
   let x=1e9,y=1e9,z=1e9,X=-1e9,Y=-1e9,Z=-1e9
   for(let j=first;j<first+many;j++){const k=F[j]*3,u=p[k],v=p[k+1],w=p[k+2];if(u<x)x=u;if(u>X)X=u;if(v<y)y=v;if(v>Y)Y=v;if(w<z)z=w;if(w>Z)Z=w}
   const r=sqrt((X-x)**2+(Y-y)**2+(Z-z)**2)/2,few=plain(p,base,g0);ball.set([(x+X)/2,(y+Y)/2,(z+Z)/2,r],i*4);far[i]=few?few[1]/DOT:1e9
   const list=few?few[0]:F.subarray(first,first+many);a[i]=first;c[i]=C.length;for(let k=0;k<list.length;k++)C.push(list[k])
   if(r>=LARGE)for(let k=0;k<list.length;k++)large.push(list[k])
  })
  a[n]=F.length;c[n]=C.length
  const {position}=g.attributes;Object.assign(o,{g,n,ball,far,a,c,F:F.slice(),C:new F.constructor(C),kind:new Uint8Array(n),turn:0,gone:0,seat:new Float32Array(16)})
  g.index={array:F,count:F.length,version:0}
  if(mesh.castShadow){const has=mesh.material.map?g.attributes:{position};mesh.low=o.low=shape(has,new F.constructor(C.length),g.boundingSphere);mesh.wide=shape(has,new F.constructor(large),g.boundingSphere);if(!large.length)mesh.wide.many=0}
 }
 // What was not merged but has many triangles is taken apart into its own sheets: yarn, footprints, a pair of eyes. It is called once, when everything stands.
 function rest(scene){
  const uses=new Map,list=[];scene.traverse(o=>{if(o.isMesh)uses.set(o.geometry,(uses.get(o.geometry)||0)+1)})
  scene.traverse(o=>{const g=o.geometry;if(o.isMesh&&!o.flexed&&!o.low&&!o.userData.baked&&!g.attributes.face&&!g.attributes.spot&&uses.get(g)===1&&g.index?.array.length>1800&&g.sheets.length&&!g.attributes.position.version)list.push(o)})
  for(const mesh of list){
   const {geometry:g}=mesh,from=g.index.array,parts=[];let at=0
   for(const s of g.sheets){const [,nx,ny,kind]=s,many=kind===3&&g.sheets.length<2?from.length:ny?nx*ny*6:nx*3;parts.push([{sheets:[s],index:{array:from.subarray(at,at+many)}},0,at,many]);at+=many}
   if(at!==from.length)continue
   // Whoever taps it means the whole thing.
   const o=add(mesh,parts),hit=mesh.raycast;mesh.raycast=(...all)=>{const {index}=g;if(o.F)g.index={array:o.F};hit.apply(mesh,all);g.index=index}
  }
 }
 // Something that has only a shadow to be picked: the list of its triangles, and for each part of it where that begins and its ball.
 function shadow(mesh,F,a,ball){
  const {position}=mesh.geometry.attributes;all.push({mesh,n:a.length-1,ball,a,c:a,C:Uint16Array.from(F),kind:new Uint8Array(a.length),turn:0,gone:0,seat:new Float32Array(16),low:mesh.low=shape({position},new Uint16Array(F.length),mesh.geometry.boundingSphere)});mesh.low.open=true
 }
 // Puts together what `level` says of each part: 0 is nothing, 1 all of it, 2 with few sides. Only a list that has changed is sent to the graphics chip.
 function gather(o,g,level){
  const {n,F,C,a,c,kind,ball}=o,e=o.mesh.matrixWorld.elements;let sum=7,m=0
  for(let i=0,j=0;i<n;i++,j+=4){const x=ball[j],y=ball[j+1],z=ball[j+2],l=kind[i]=level(e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14],ball[j+3],i);sum=sum*31+l|0}
  if(g.sum===sum)return
  g.sum=sum;const to=g.index.array
  for(let i=0,j;i<n;i=j){const l=kind[i];for(j=i+1;j<n&&kind[j]===l;)j++;if(l){const [list,at]=l>1?[C,c]:[F,a];to.set(list.subarray(at[i],at[j]),m);m+=at[j]-at[i]}}
  g.part=m;g.many=m?undefined:0;g.index.version++
 }
 const hidden=o=>{for(;o;o=o.parent)if(!o.visible)return true;return false}
 // For every picture. `turn` counts how often the view has changed and `gone` how often the light has. `sees` and `lit` tell whether a ball is in the picture, or in reach of the sharp shadow.
 function look(turn,gone,[X,Y,Z],sees,lit){
  for(const o of [...all]){
   if(hidden(o.mesh)){o.turn=o.gone=0;continue}
   if(o.parts)take(o)
   // A shape that has begun to bend is drawn as it is from then on.
   if(o.g?.attributes.position.version){o.g.index={array:o.F,count:o.F.length,version:o.g.index.version+1};o.g.part=o.g.many=o.mesh.low=o.mesh.wide=undefined;all.splice(all.indexOf(o),1);continue}
   // Whatever has moved by itself is looked at again.
   const e=o.mesh.matrixWorld.elements,{seat}=o;let moved=0;for(let i=0;i<15;i++)moved+=abs(e[i]-seat[i]);if(moved>.2){seat.set(e);o.turn=o.gone=0}
   if(o.g&&o.turn!==turn){
    const {center:q,radius}=o.g.boundingSphere,x=e[0]*q.x+e[4]*q.y+e[8]*q.z+e[12],y=e[1]*q.x+e[5]*q.y+e[9]*q.z+e[13],z=e[2]*q.x+e[6]*q.y+e[10]*q.z+e[14],away=(x,y,z)=>sqrt((x-X)**2+(y-Y)**2+(z-Z)**2);o.turn=turn
    if(sees(x,y,z,radius,away(x,y,z)))gather(o,o.g,(x,y,z,r,i)=>{const d=away(x,y,z);return lost(r,d-r)||!sees(x,y,z,r,d)?0:d-r>o.far[i]?2:1})
   }
   if(o.low&&o.gone!==gone){o.gone=gone;gather(o,o.low,(x,y,z,r)=>r>SMALL&&lit(x,y,z,r)?2:0)}
  }
 }
 return {add,shadow,rest,look,all}
}
