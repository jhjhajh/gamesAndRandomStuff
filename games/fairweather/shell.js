// The rooms indoors. Pip is always inside them, so each has four walls, a floor and a ceiling to its own measure, made to be seen from there.
import {papers} from '../common/paper.js'
import {joinery,tone} from '../common/joinery.js'
const {PI:pi,ceil,round,max}=Math
export function shells(k){
 const {T,group,box,mesh,paint,ball,rand,c:C}=k,paper=papers(k),{panel,pull}=joinery(k),worn={}
 // The same paper on a wall of any size: a square of it is 1.4 wide and 1.47 high.
 const wear=(kind,color,w,h)=>worn[[kind,color,w,h]]??=(()=>{const map=paint(c=>paper[kind](c,color));map.wrapS=T.RepeatWrapping;map.repeat.set(w/1.4,h/1.47);return new T.MeshLambertMaterial({map})})()
 // `size` is how wide (along x), how deep (along z) and how high. What `panel` colours is as high as a chair, `null` leaves it out. `flags` lays stone instead of boards.
 // Returns the walls as [west, north, south, east], with x along each of them and z into the room.
 function shell(zone,{size:[w,d,h]=[8,8,4.4],wall=C.oak,paper:kind='board',panel:low=tone(wall,.7),trim=C.gold,floor=0xc98a56,flags,beams=C.wood,ceiling=0xeadfc4}={}){
  const g=group(zone),planks=group(g),walls=[[-w/2,0,pi/2,d],[0,-d/2,0,w],[0,d/2,pi,w],[w/2,0,-pi/2,d]].map(([x,z,a,long])=>{
   const o=group(g,x,0,z,a);box(o,C.cream,0,h/2,-.1,long+.4,h+.1,.2).material=wear(kind,wall,long,h)
   if(low){
    box(o,low,0,.58,.03,long,1.16,.06);const n=max(1,round(long/.8)),b=long/n
    for(let i=0;i<n;i++)panel(o,low,(i+.5)*b-long/2,.66,.05,b-.1,.84)
    box(o,tone(low,.8),0,1.2,.06,long,.08,.16);box(o,trim,0,1.255,.05,long,.03,.12)
   }
   box(o,tone(low||wall,.62),0,.09,.06,long,.18,.13);box(o,tone(low||wall,.7),0,h-.1,.06,long,.2,.16);box(o,trim,0,h-.22,.06,long,.035,.12);return o
  })
  if(flags)for(let z=-d/2,j=0;z<d/2-.01;z+=d/ceil(d/.9),j++){const n=ceil(w/1.15);for(let i=-(j%2)/2;i<n;i++){const a=max(0,i),b=Math.min(n,i+1);box(planks,tone(floor,.84+.3*rand()),(a+b)/2*w/n-w/2,.015,z+d/ceil(d/.9)/2,(b-a)*w/n-.025,.05,d/ceil(d/.9)-.025).userData.laid=3}}
  else for(let z=-d/2,n=ceil(d/.4),j=0;j<n;j++,z+=d/n){let x=-w/2;while(x<w/2-.01){const l=Math.min(w/2-x,1.4+rand()*2);box(planks,tone(floor,.88+.24*rand()),x+l/2,.01,z+d/n/2,l-.012,.06,d/n-.012);x+=l}}
  box(planks,tone(floor,.4),0,-.05,0,w,.09,d)
  const roof=group(g,0,h,0),top=mesh(roof,new T.PlaneGeometry(w,d),ceiling,0,-.01,0);top.rotation.x=pi/2
  if(beams!==null){const n=max(2,round(w/1.7));for(let i=0;i<n;i++)box(roof,beams,(i+.5)*w/n-w/2,-.12,0,.2,.24,d);box(roof,tone(beams,.85),0,-.27,0,w,.13,.26)}
  // The light falls in as if the walls were not there. Only what stands in the room throws a shadow.
  g.traverse(o=>{o.castShadow=false});return {g,walls,planks,roof,half:[w/2,d/2],high:h}
 }
 // A door in a wall that faces +z: its frame, and a leaf on a hinge at the left (`side` -1) or the right. It goes into `k.doors` as it is.
 function door(p,to,x,z=.05,{wide=1.2,high=2.3,color=C.teal,frame=C.wood,side=-1,y=0,...rest}={}){
  const g=group(p,x,y,z,0,'to'+to),leaf=group(g,side*wide/2,0,.03),m=-side*wide/2;leaf.userData.own=true
  for(const s of [-1,1]){box(g,frame,s*(wide/2+.09),high/2+.04,.02,.18,high+.08,.2);box(g,tone(frame,.8),s*(wide/2+.09),.1,.03,.22,.2,.24)}
  box(g,frame,0,high+.13,.02,wide+.36,.22,.22);box(g,tone(frame,1.2),0,high+.26,.04,wide+.46,.05,.3)
  box(leaf,color,m,high/2,0,wide-.02,high,.07)
  for(const s of [-1,1])for(const [v,t] of [[.27,.36],[.7,.42]])panel(leaf,color,m+s*wide*.225,v*high,.035,wide*.37,t*high)
  pull(leaf,m-side*wide*.4,high*.45,.04,.045);ball(leaf,C.gold,m-side*wide*.4,high*.45,-.09,.045)
  return {leaf,to,turn:side*1.25,...rest}
 }
 return {shell,door}
}
