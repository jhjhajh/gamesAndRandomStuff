// Keep the individual scene nodes for picking. Render their static surfaces in a
// single indexed mesh per moving or independently visible assembly.
// Anything marked `userData.own` can be shown and hidden alone, so it gets its own mesh.
// Whoever wants to know what a merged mesh was put together from sets `batch.done(mesh, parts)`. A part is [the shape, its first corner, its first place in the index, how many places].
import {tints} from './kit.js'
const {min,max,sqrt}=Math
// What a thing is made of shows in its colour: 1 is wood, 2 metal, 3 stone. Everything else is painted.
// `userData.laid` says that it was laid piece by piece: 1 is shingles, 2 bricks under plaster, 3 blocks of stone, 4 bricks.
// `userData.soft` is cloth, whatever its colour.
const metal=[tints.gold,tints.steel,tints.copper]
export function stuff(c){
 const h=c.getHex(),r=h>>16,g=h>>8&255,b=h&255,hi=max(r,g,b),d=hi-min(r,g,b),hue=(g-b)/(d||1)
 return metal.includes(h)?2:h===tints.dark||r===hi&&d>hi*.38&&hi<218&&hue>.28&&hue<.67?1:d<hi*.17&&hi<200&&hi>70?3:0
}
let seed=1
const seats=[]
// Corners are gathered in lists that are used again for every assembly, and grow when they are full.
let P=new Float32Array(3e5),paints=new Uint8Array(4e5),looks=new Int8Array(4e5),faces=new Uint16Array(4e5),ends=new Uint32Array(4e5)
const more=(list,n)=>{if(n<=list.length)return list;const l=new list.constructor(max(n,list.length*2));l.set(list);return l}
export function batch(T,assemblies,skip){
 const roots=[...assemblies]
 // Figures are skins over bones, and nothing of theirs is merged.
 const within=o=>{for(const c of o.children)if(c.userData.figure!==true){if(c.userData.own&&!roots.includes(c))roots.push(c);within(c)}}
 for(const root of assemblies)within(root)
 const material=new T.MeshLambertMaterial({vertexColors:true})
 const boundaries=new Set([...roots,...skip])
 for(const root of roots){
  root.updateWorldMatrix(true,true)
  const inverse=root.matrixWorld.clone().invert(),m=new T.Matrix4,parts=[];let corners=0,count3=0,casts=false
  function visit(o){
   // What is hidden now, a lantern before its evening say, is merged all the same: it moves as one piece later on.
   if(o!==root&&(!o.visible||boundaries.has(o))||o.userData.figure===true)return
   // What is only there for the finger, what shines by itself and what was merged before stays as it is.
   if(o.isMesh&&!o.userData.baked&&o.layers.mask&1&&!o.geometry.attributes.face&&!o.material.map&&!o.material.transparent&&!(o.material instanceof T.MeshBasicMaterial)){
    m.multiplyMatrices(inverse,o.matrixWorld)
    const g=o.geometry,{array:a,count}=g.attributes.position,q=g.looks??=g.attributes.normal?.array||g.computeVertexNormals(),own=g.attributes.color?.array,uv=g.attributes.uv?.array,{index}=g,base=corners,e=m.elements,tint=o.material.color,last=(index||{count}).count
    casts||=o.castShadow;corners+=count;parts.push([g,base,count3,last]);P=more(P,corners*3);paints=more(paints,corners*4);looks=more(looks,corners*4);faces=more(faces,corners*4);ends=more(ends,count3+last)
    const p=P,c=paints,l=looks,f=faces,t=ends,to=index?.array
    // A direction is turned by the matrix of small determinants, so that it stays upright on a stretched surface.
    const [A,B,C,D,E,F,G,H,I]=[e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]],n=[E*I-F*H,F*G-D*I,D*H-E*G,C*H-B*I,A*I-C*G,B*G-A*H,B*F-C*E,C*D-A*F,A*E-B*D],turn=A*n[0]+B*n[1]+C*n[2]<0?-127:127
    const {laid}=o.userData,of=(laid?min(laid,3):o.userData.soft?0:stuff(tint))+4*(seed=seed*16807%2147483647,laid?56+seed%4+(laid>3?4:0):seed%56),red=255*sqrt(tint.r),green=255*sqrt(tint.g),blue=255*sqrt(tint.b)
    for(let i=0,j=base*3,k=base*4;i<count*3;i+=3,j+=3,k+=4){
     const x=a[i],y=a[i+1],z=a[i+2],X=q[i],Y=q[i+1],Z=q[i+2]
     p[j]=A*x+B*y+C*z+e[12];p[j+1]=D*x+E*y+F*z+e[13];p[j+2]=G*x+H*y+I*z+e[14]
     if(own){c[k]=min(255,red*sqrt(own[i]));c[k+1]=min(255,green*sqrt(own[i+1]));c[k+2]=min(255,blue*sqrt(own[i+2]))}
     else{const s=sqrt(.93+.07*min(1,max(-1,y*2)));c[k]=red*s;c[k+1]=green*s;c[k+2]=blue*s}
     c[k+3]=of
     const u=n[0]*X+n[1]*Y+n[2]*Z,v=n[3]*X+n[4]*Y+n[5]*Z,w=n[6]*X+n[7]*Y+n[8]*Z,s=turn/(sqrt(u*u+v*v+w*w)||1);l[k]=u*s;l[k+1]=v*s;l[k+2]=w*s
    }
    // Every corner knows how far along and down its surface it lies, and how large that is. From 64 on there is no edge on that side.
    // They start a little above that, because in between two corners a number can come out a trace too small.
    let at=base*4;const face=(a,b,c,d)=>{f[at++]=a*512;f[at++]=b*512;f[at++]=c*512;f[at++]=d*512},far=(i,j)=>{i=(base+i)*3;j=(base+j)*3;const x=p[i]-p[j],y=p[i+1]-p[j+1],z=p[i+2]-p[j+2];return sqrt(x*x+y*y+z*z)}
    for(const [s,nx,ny,round] of g.sheets){
     let w=0,h=0
     if(!ny){w=far(s,s+1);for(let i=0;i<=nx+1;i++)face(66,i?0:w,3*w,2*w);continue}
     const mid=s+(ny>>1)*(nx+1);for(let i=0;i<nx;i++)w+=far(mid+i,mid+i+1);for(let j=0;j<ny;j++)h+=far(s+j*(nx+1),s+(j+1)*(nx+1))
     for(let i=s;i<s+(nx+1)*(ny+1);i++)face(uv[i*2]*w+(round?65:0),(1-uv[i*2+1])*h+(round>1?65:0),w,h)
    }
    // What has no sides of that kind is painted straight across. What grows has no size, and is known by that.
    if(at===base*4)for(let i=base*3;i<corners*3;i+=3)face(96+min(31,max(-31,p[i]+p[i+2]*.6)),96+min(31,max(-31,p[i+1])),g.green?0:2,g.green?0:1)
    for(let i=0;i<last;i++)t[count3++]=base+(to?to[i]:i)
    // From here on only the merged copy is drawn. The tests check that nothing recolours the original, moves it or hides it.
    o.layers.set(1);o.userData.baked=o.material;if(globalThis.__BW_TEST__)seats.push(o.userData.seat=[null,[...m.elements]])
    o.matrixAutoUpdate=false
   }
   o.children.forEach(visit)
  }
  visit(root)
  // What has been merged, and every group with nothing else in it, need not be looked at again to draw the picture.
  const rest=o=>{const quiet=!!o.userData.baked||!o.isMesh&&!!o.children.length&&!boundaries.has(o);let all=true;for(const c of o.children)all=rest(c)&&all;return o.asleep=quiet&&all}
  for(const o of root.children)rest(o)
  if(!count3)continue
  const g=new T.BufferGeometry(P.subarray(0,corners*3),null,ends.subarray(0,count3))
  for(const [name,list] of [['color',paints],['normal',looks],['face',faces]])g.setAttribute(name,new T.BufferAttribute(list.slice(0,corners*4),4))
  const proxy=new T.Mesh(g,material)
  // Ceilings let the light through, and so do their copies.
  proxy.castShadow=casts;proxy.receiveShadow=true
  proxy.raycast=()=>{}
  root.add(proxy);batch.done?.(proxy,parts);for(const seat of seats.splice(0))seat[0]=proxy
 }
}
