// Keep the individual scene nodes for picking. Render their static surfaces in a
// single indexed mesh per moving or independently visible assembly.
// Anything marked `userData.own` can be shown and hidden alone, so it gets its own mesh.
import {tints} from './kit.js'
const {min,max,hypot,sqrt}=Math
// What a thing is made of shows in its colour: 1 is wood, 2 metal, 3 stone. Everything else is painted.
const metal=[tints.gold,tints.steel,tints.copper]
function stuff(c){
 const h=c.getHex(),r=h>>16,g=h>>8&255,b=h&255,hi=max(r,g,b),d=hi-min(r,g,b),hue=(g-b)/(d||1)
 return metal.includes(h)?2:h===tints.dark||r===hi&&d>hi*.38&&hi<218&&hue>.28&&hue<.67?1:d<hi*.17&&hi<200&&hi>70?3:0
}
let seed=1
export function batch(T,assemblies,skip){
 const roots=[...assemblies]
 // Figures are skins over bones, and nothing of theirs is merged.
 const within=o=>{for(const c of o.children)if(c.userData.figure!==true){if(c.userData.own&&!roots.includes(c))roots.push(c);within(c)}}
 for(const root of assemblies)within(root)
 const material=new T.MeshLambertMaterial({vertexColors:true})
 const boundaries=new Set([...roots,...skip])
 for(const root of roots){
  root.updateWorldMatrix(true,true)
  const inverse=root.matrixWorld.clone().invert(),m=new T.Matrix4,p=[],colors=[],looks=[],faces=[],indices=[]
  function visit(o){
   // What is hidden now, a lantern before its evening say, is merged all the same: it moves as one piece later on.
   if(o!==root&&(!o.visible||boundaries.has(o))||o.userData.figure===true)return
   if(o.isMesh&&!o.userData.baked&&!o.material.map&&!o.material.transparent){
    m.multiplyMatrices(inverse,o.matrixWorld)
    const g=o.geometry,{array:a,count}=g.attributes.position,q=g.looks??=g.attributes.normal?.array||g.computeVertexNormals(),own=g.attributes.color?.array,uv=g.attributes.uv?.array,{index}=g,base=p.length/3,e=m.elements,tint=o.material.color
    // A direction is turned by the matrix of small determinants, so that it stays upright on a stretched surface.
    const [A,B,C,D,E,F,G,H,I]=[e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]],n=[E*I-F*H,F*G-D*I,D*H-E*G,C*H-B*I,A*I-C*G,B*G-A*H,B*F-C*E,C*D-A*F,A*E-B*D],turn=A*n[0]+B*n[1]+C*n[2]<0?-127:127
    const of=stuff(tint)+4*(seed=seed*16807%2147483647,seed%63)
    for(let i=0;i<count*3;i+=3){
     const x=a[i],y=a[i+1],z=a[i+2],shade=.93+.07*min(1,max(-1,y*2)),X=q[i],Y=q[i+1],Z=q[i+2]
     p.push(A*x+B*y+C*z+e[12],D*x+E*y+F*z+e[13],G*x+H*y+I*z+e[14])
     const [r,s,t]=own?[own[i],own[i+1],own[i+2]]:[shade,shade,shade];colors.push(255*sqrt(min(1,tint.r*r)),255*sqrt(min(1,tint.g*s)),255*sqrt(min(1,tint.b*t)),of)
     const u=n[0]*X+n[1]*Y+n[2]*Z,v=n[3]*X+n[4]*Y+n[5]*Z,w=n[6]*X+n[7]*Y+n[8]*Z,l=turn/(hypot(u,v,w)||1);looks.push(u*l,v*l,w*l,0)
    }
    // Every corner knows how far along and down its surface it lies, and how large that is. From 64 on there is no edge on that side.
    const from=faces.length,far=(i,j)=>{i=(base+i)*3;j=(base+j)*3;return hypot(p[i]-p[j],p[i+1]-p[j+1],p[i+2]-p[j+2])}
    for(const [s,nx,ny,round] of g.sheets){
     let w=0,h=0
     if(!ny){w=far(s,s+1);for(let i=0;i<=nx+1;i++)faces.push(64,i?0:w,2*w,w);continue}
     const mid=s+(ny>>1)*(nx+1);for(let i=0;i<nx;i++)w+=far(mid+i,mid+i+1);for(let j=0;j<ny;j++)h+=far(s+j*(nx+1),s+(j+1)*(nx+1))
     for(let i=s;i<s+(nx+1)*(ny+1);i++)faces.push(uv[i*2]*w+(round?64:0),(1-uv[i*2+1])*h+(round>1?64:0),w,h)
    }
    // What has no sides of that kind is painted straight across. What grows has no size, and is known by that.
    if(faces.length===from)for(let i=base*3;i<p.length;i+=3)faces.push(96+min(31,max(-31,p[i]+p[i+2]*.6)),96+min(31,max(-31,p[i+1])),g.green?0:2,g.green?0:1)
    for(let i=0;i<(index||{count}).count;i++)indices.push(base+(index?index.array[i]:i))
    // From here on only the merged copy is drawn. The tests check that nothing recolours the original.
    o.layers.set(1);o.userData.baked=o.material
    o.matrixAutoUpdate=false
   }
   o.children.forEach(visit)
  }
  visit(root)
  // What has been merged, and every group with nothing else in it, need not be looked at again to draw the picture.
  const rest=o=>{const quiet=!!o.userData.baked||!o.isMesh&&!!o.children.length&&!boundaries.has(o);let all=true;for(const c of o.children)all=rest(c)&&all;return o.asleep=quiet&&all}
  for(const o of root.children)rest(o)
  if(!indices.length)continue
  const g=new T.BufferGeometry(p,null,indices)
  for(const [name,list] of [['color',Uint8Array.from(colors)],['normal',Int8Array.from(looks)],['face',Uint16Array.from(faces,v=>v*512)]])g.setAttribute(name,new T.BufferAttribute(list,4))
  const proxy=new T.Mesh(g,material)
  proxy.castShadow=proxy.receiveShadow=true
  proxy.raycast=()=>{}
  root.add(proxy)
 }
}
