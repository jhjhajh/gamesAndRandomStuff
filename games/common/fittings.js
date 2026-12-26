// What stands about in the town, made with some care: wheels, suitcases, benches, lamps, and the cars and engines on the line.
import {joinery,tone} from './joinery.js'
const {ceil,sin,max,PI:pi}=Math,tau=pi*2,each=(n,f)=>{for(let i=0;i<n;i++)f(i)},both=f=>{f(-1);f(1)}
const leather=0x5e3a2c
export function fittings(k){
 const {T,group,mesh,box,cyl,disk,ball,rod,c:C}=k,{gold,navy,oak,wood,cream,light,dark,steel}=C,{panel}=joinery(k)
 const half=new T.CylinderGeometry(1,1,1,14,1,false,0,pi),rings={}
 // Half a barrel lying along x: how long, how high and how wide.
 const vault=(p,c,x,y,z,l,h,w)=>{const m=mesh(p,half,c,x,y,z);m.rotation.z=pi/2;m.scale.set(h,l,w/2);return m}
 // A ring that faces along z, or the upper part of one.
 const hoop=(p,c,x,y,z,r,t,arc=tau,n=24)=>mesh(p,rings[[r,t,arc,n]]??=new T.TorusGeometry(r,t,6,ceil(n*arc/tau),arc),c,x,y,z)
 // An iron tyre, spokes and a hub.
 const wheel=(p,x,y,z,r,spokes=gold)=>{
  const g=group(p,x,y,z);hoop(g,navy,0,0,0,r*.91,r*.1);hoop(g,spokes,0,0,0,r*.77,r*.055)
  each(4,i=>{box(g,spokes,0,0,0,r*1.56,r*.1,r*.09).rotation.z=i*pi/4});disk(g,spokes,0,0,0,r*.25,r*.3);disk(g,navy,0,0,0,r*.12,r*.42);return g
 }
 // A case that has been places. It stands on `y` and opens towards +z. With `up` its handle is on top, and its front is left free.
 const suitcase=(p,c,x,y,z,w,h,d,up)=>{
  const g=group(p,x,y,z),t=Math.min(.075,h*.24);box(g,c,0,h/2,0,w,h,d);box(g,tone(c,.6),0,h*.66,0,w+.006,.014,d+.006)
  both(a=>both(b=>{for(const v of [t/2-.004,h-t/2+.004])box(g,leather,a*(w-t+.01)/2,v,b*(d-t+.01)/2,t,t,t)}))
  if(!up){both(s=>{box(g,leather,s*w*.27,h/2,0,.05,h+.012,d+.012);box(g,gold,s*w*.27,h*.7,d/2+.012,.066,.05,.012)});box(g,cream,w*.03,h*.3,d/2+.002,.13,.085,.006);box(g,C.red,w*.03,h*.36,d/2+.004,.13,.022,.006)}
  both(s=>box(g,gold,s*w*.13,h*.66,d/2+.006,.05,.04,.014))
  const grip=hoop(g,leather,0,up?h:h*.6,up?0:d/2+.012,.07,.014,pi);if(up)grip.scale.y=.7;else grip.rotation.set(-.6,0,pi);return g
 }
 // Slats on two cast-iron ends. `top` is how high one sits.
 const bench=(g,w,top=.47)=>{
  each(4,i=>box(g,oak,0,top-.022,i*.128-.18,w,.044,.108));each(3,i=>{box(g,oak,0,top+.19+i*.15,-.285-i*.034,w,.118,.04).rotation.x=-.2})
  both(s=>{const x=s*(w/2-.16),r=(...at)=>at.slice(1).forEach((b,i)=>{const a=at[i];rod(g,navy,[x,a[1],a[0]],[x,b[1],b[0]],.021)}),y=top-.044
   r([.27,0],[.2,y],[-.27,y],[-.4,top+.58]);r([-.36,0],[-.24,y]);r([.2,y],[.26,top+.22],[-.3,top+.24])
   for(const [a,b,q] of [[-.03,y-.13,.115],[.255,top+.17,.045],[-.02,top+.12,.09]])hoop(g,navy,x,b,a,q,.013,tau,14).rotation.y=pi/2
   for(const a of [.27,-.36])ball(g,navy,x,.02,a,.035)})
 }
 // The foot and the shaft of a street lamp, and the cage of its lantern, which stands on `y`.
 const mast=(g,y=2.62)=>{
  for(const [at,h,a,b=a] of [[.05,.1,.17,.2],[.17,.16,.1,.16],[.27,.04,.125],[.42,.28,.055,.09],[.57,.04,.085],[y/2+.24,y-.6,.036,.05],[1.15,.05,.065],[y-.52,.04,.06],[y-.07,.1,.13,.04]])cyl(g,navy,0,at,0,a,h,b,10)
  rod(g,navy,[-.27,y-.42,0],[.27,y-.42,0],.018);both(s=>ball(g,navy,s*.28,y-.42,0,.034))
  box(g,navy,0,y,0,.34,.05,.34);box(g,navy,0,y+.36,0,.4,.045,.4);both(a=>both(b=>box(g,navy,a*.145,y+.18,b*.145,.028,.34,.028)))
  cyl(g,navy,0,y+.44,0,.1,.13,.28,4).rotation.y=pi/4;cyl(g,navy,0,y+.54,0,.05,.09,.08,8);ball(g,gold,0,y+.62,0,.042)
 }
 // A little roof of two boards over a notice, `w` wide.
 const hood=(p,y,z,w)=>{both(s=>{box(p,navy,0,y,z+s*.12,w,.035,.3).rotation.x=s*.62});rod(p,gold,[-w/2-.03,y+.09,z],[w/2+.03,y+.09,z],.026);both(s=>ball(p,gold,s*(w/2+.04),y+.09,z,.045))}
 // A cast bell under the point it hangs from, `r` wide at the lip, and its clapper.
 const bell=(p,c,x,y,z,r)=>{const g=group(p,x,y,z);mesh(g,new T.LatheGeometry([[.9,-1.66],[1,-1.62],[.99,-1.55],[.84,-1.3],[.8,-1.27],[.66,-.9],[.58,-.5],[.55,-.27],[.58,-.25],[.57,-.2],[.44,-.06],[.2,0],[0,0]].map(([a,b])=>new T.Vector2(a*r,b*r)),22),c,0,0,0);cyl(g,dark,0,-1.6*r,0,.9*r,.03,.9*r,16);ball(g,navy,0,-1.68*r,0,.17*r);return g}
 // Triangles from a list of corners. One mesh for each colour.
 const cut=list=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(list.flat(2),3));g.computeVertexNormals();return g},facets=(p,col,list)=>list.length&&mesh(p,cut(list),col,0,0,0)
 const quad=(a,b,c,d)=>[[a,b,c],[a,c,d]],tube=(p,col,pts,r)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),pts.length*2,r,6),col,0,0,0)
 // A plank or a strip of cloth between two rows of points, smooth along its length.
 const band=(p,c,a,b)=>{const n=a.length,index=[];each(n-1,i=>index.push(i,i+1,n+i+1,i,n+i+1,n+i));return mesh(p,new T.BufferGeometry([a,b].flat(2),[1,0].flatMap(v=>a.flatMap((_,i)=>[i/(n-1),v])),index,[[0,n-1,1,0]]),c,0,0,0)}
 // A boat's hull, bow towards +x. The outline runs from the keel, up the side, over the rail and in to the middle of the deck.
 // Its topside is three planks, and a rounded rail lies on the edge.
 const hull=(p,L,W,H,cols,n=9)=>{
  const st=t=>{
   const b=W/2*(t<.4?1-.26*((.4-t)/.4)**2:1-((t-.4)/.6)**2.4),h=H*(1+.3*max(0,t-.35)**2+.1*max(0,.3-t)),y=H*(.62*max(0,(t-.66)/.34)**2.2+.12*max(0,(.3-t)/.3)**2),rail=.055
   return [[y,0],[y+.27*(h-y),.7*b],[y+.56*(h-y),.95*b],[y+.66*(h-y),.98*b],[h,b],[h,max(0,b-rail)],[h-.12*H,max(0,b-rail)],[h-.09*H,0]].map(([v,w],j)=>[L*(t-.5)+L*.1*(v/H)*max(0,t-.5)*2+(t||j<6?0:.02),v,w])
  },all=[];each(n+1,i=>all.push(st(i/n)))
  const row=(j,s,f=0,out=0)=>all.map(q=>[0,1,2].map(k=>(q[j][k]+(f&&(q[j+1][k]-q[j][k])*f)+(k>1?out:0))*(k>1?s:1))),end=(j,s)=>row(j,s)[0]
  both(s=>{const lay=(c,a,b)=>s>0?band(p,c,a,b):band(p,c,b,a)
   each(7,j=>{if(j===3)each(3,f=>lay(tone(cols[3],1-f%2*.12),row(3,s,f/3),row(3,s,(f+1)/3)));else lay(cols[j],row(j,s),row(j+1,s))})
   tube(p,cols[4],row(4,s,.5),L*.012);tube(p,cream,row(3,s,0,.006),L*.005)})
  each(4,j=>facets(p,cols[j],quad(end(j,1),end(j+1,1),end(j+1,-1),end(j,-1))));return st
 }
 // A sail with the wind in it: four cloths, seen from both sides. The mast is at `x`, the boom at `y`.
 const sail=(p,c,x,y,w,h,full=.16)=>{const at=(v,u)=>[x+u/6*w*(1-v/4),y+v/4*h,full*sin(u/6*pi)*sin((v+.6)/4.6*pi)],row=v=>{const l=[];each(7,u=>l.push(at(v,u)));return l};each(4,v=>{band(p,c,row(v+1),row(v));band(p,c,row(v),row(v+1))})}
 // One car of the evening local, lit from inside. The first of a train has its lamp in front.
 const car=(p,x,j)=>{
  const g=group(p,x,0,0),coat=j?0xa64034:C.teal,cloth=j?0xd9694a:0x2f9a93,low=tone(coat,.8)
  box(g,navy,0,.43,0,4,.12,1.36);box(g,dark,.1,.3,0,.7,.2,.6)
  both(s=>{for(const x of [-1.32,1.32]){wheel(g,x,.34,s*.54,.27);box(g,navy,x,.4,s*.64,.17,.16,.07);disk(g,gold,x,.35,s*.68,.05,.03)}
   for(const [a,b] of [[-1,-.4],[-.4,.4],[.4,1]])rod(g,navy,[a,a<-.5||a>.5?.37:.16,s*.6],[b,b<-.5||b>.5?.37:.16,s*.6],.018)})
  box(g,coat,0,1.25,0,3.86,1.55,1.44)
  both(s=>{const f=group(g,0,0,s*.72,s>0?0:pi)
   each(4,i=>{const x=(i-1.5)*.92;panel(f,coat,x,.72,-.012,.84,.4)
    box(f,wood,x,1.42,.012,.78,.88,.045);box(f,light,x,1.36,.03,.66,.68,.02);box(f,0xf0a04a,x,1.77,.03,.66,.1,.02);box(f,oak,x,1.71,.04,.68,.03,.026);both(a=>{box(f,cloth,x+a*.27,1.36,.034,.12,.68,.02);box(f,gold,x+a*.27,1.22,.046,.13,.025,.006)});box(f,cloth,x,1.66,.034,.6,.08,.02);box(f,oak,x,.965,.045,.84,.035,.07)})
   for(let i=-2;i<3;i++)box(f,low,i*.92,1.42,.01,.09,.98,.04)
   for(const [y,h,d] of [[.5,.03,.03],[.93,.026,.03],[1.93,.04,.06]])box(f,gold,0,y,.012,3.92,h,d)})
  both(a=>both(b=>{cyl(g,low,a*1.93,1.25,b*.72,.055,1.55,.055,10);for(const y of [.52,1.97])cyl(g,gold,a*1.93,y,b*.72,.07,.05,.07,10)}))
  // The roof is round, with a raised part along the middle that lets in some light.
  box(g,navy,0,2.05,0,4.1,.07,1.78);vault(g,navy,0,2.07,0,4.04,.21,1.7);for(let i=-2;i<3;i++)vault(g,C.blue,i*.96,2.07,0,.05,.222,1.73)
  box(g,coat,0,2.32,0,2.9,.14,.6);both(s=>each(6,i=>box(g,light,(i-2.5)*.46,2.33,s*.3,.34,.07,.012)));vault(g,navy,0,2.385,0,3.04,.1,.74);both(s=>{cyl(g,gold,s*1.72,2.33,0,.05,.12,.07,10);ball(g,gold,s*1.72,2.4,0,.07,.04)})
  both(s=>{if(j||s<0)for(const [d,h] of [[2,1.42],[2.035,1.34],[2.065,1.42]])box(g,0x2b2532,s*d,1.22,0,.03,h,.78);both(b=>{const o=group(g,s*1.98,.42,b*.5,s*pi/2);disk(o,navy,0,0,.03,.04,.08);if(j||s<0)disk(o,steel,0,0,.07,.09,.025)})})
  if(!j){const f=group(g,1.94,0,0,pi/2)
   panel(f,coat,0,.72,0,1.24,.42);both(s=>{box(f,wood,s*.35,1.5,.01,.62,.72,.05);box(f,light,s*.35,1.5,.03,.52,.62,.02);ball(f,cream,s*.58,.62,.06,.06);disk(f,gold,s*.58,.62,.04,.075,.05);disk(f,navy,s*.5,.42,.1,.045,.14);disk(f,steel,s*.5,.42,.18,.1,.03)})
   for(const y of [.5,.95,1.94])box(f,gold,0,y,.012,1.4,.035,.05);box(f,C.red,0,.42,.05,1.42,.15,.06);disk(f,gold,0,1.08,.09,.2,.16);hoop(f,gold,0,1.08,.17,.18,.03);ball(f,cream,0,1.08,.15,.16,.16,.06)}
  return g
 }
 // A chain from one point to another. `sag` is how far it hangs down in the middle.
 const links=(p,a,b,sag=.1,r=.026)=>{
  const at=t=>new T.Vector3(...a.map((v,i)=>v+(b[i]-v)*t-(i===1?4*sag*t*(1-t):0))),n=ceil((Math.hypot(...a.map((v,i)=>b[i]-v))+2.6*sag*sag)/(r*1.55)),x=new T.Vector3(1,0,0)
  each(n,i=>{const g=group(p,...at((i+.5)/n).toArray());g.quaternion.setFromUnitVectors(x,at((i+1)/n).sub(at(i/n)).normalize());hoop(g,gold,0,0,0,r,r*.3,tau,10).rotation.x=i%2*pi/2})
 }
 return {links,band,cut,facets,quad,tube,hull,sail,vault,hoop,wheel,suitcase,bench,mast,hood,car,bell}
}
