// A panel heading with a line above it: the chapter, the room or the page number.
export const titled=(over,title)=>'<span class="over">'+over+'</span> '+title

// Things more than one chapter builds: people, plates, boards, lamps and letter
// wheels. `kit` holds the drawing helpers from game.js.
export function props(kit){
 const {T,group,box,cyl,ball,art,paint,fill,label,caption,line,mesh,parts,c:C}=kit
 const plate=(p,s,x,y,z,w,h,flat=false,ink='#ffdf92',bg='#193b46')=>art(p,x,y,z,w,h,c=>{fill(c,bg);caption(c,s,w,h,ink)},flat)
 const board=(p,x,y,z,w,h,f)=>{box(p,C.wood,x,y,z,w+.14,h+.14,.08);return art(p,x,y,z+.05,w,h,f)}
 const written=(c,title,n=6)=>{fill(c,'#f6e9cb');label(c,title,50,14,11,'#8a5a31');for(let j=0;j<n;j++)line(c,'#6b5544',1.5,12,28+j*11,88-(j*17)%26,28+j*11)}
 function person(p,x,y,z,coat,hat,s=1){
  const g=group(p,x,y,z);g.scale.setScalar(s)
  cyl(g,coat,0,.42,0,.2,.84,.36,14);ball(g,0xe9b48c,0,1.02,0,.21,.23,.21)
  for(const j of [-1,1]){ball(g,C.navy,j*.075,1.05,.195,.024);ball(g,coat,j*.29,.5,.06,.1,.27,.12)}
  if(hat!==null){cyl(g,hat,0,1.17,0,.27,.04);cyl(g,hat,0,1.25,0,.17,.16,.2,14)}
  return g
 }
 // The four friends look the same wherever they turn up.
 function friend(p,name,x,y,z,s=.95){
  const i=['Wilf','Rosa','Edda','Nils'].indexOf(name),g=person(p,x,y,z,kit.luggage[i],[C.navy,C.gold,null,C.dark][i],s)
  if(i===2)ball(g,0xe8e2da,0,1.06,-.05,.23,.2,.2)
  return g
 }
 const lampPost=(p,x,z)=>{cyl(p,C.navy,x,1.4,z,.05,2.8,.09,10);box(p,C.navy,x,2.86,z,.34,.06,.34);box(p,C.light,x,2.64,z,.24,.34,.24);cyl(p,C.navy,x,2.96,z,0,.18,.24,4)}
 // Four letter wheels that share one set of faces.
 const letterFaces=letters=>['',...letters].map(t=>new T.MeshBasicMaterial({map:paint(c=>{fill(c,t?'#f6e7c4':'#102837');if(t)label(c,t,50,56,74,'#1c3650')})}))
 const wheels=(p,id,faces,y,z,gap,size,keep)=>Array.from({length:4},(_,i)=>{
  const g=parts(p,id,i,(i-1.5)*gap,y,z);box(g,C.gold,0,0,0,size+.05,size*1.2+.05,.05)
  const m=mesh(g,new T.PlaneGeometry(size,size*1.2),C.navy,0,0,.03);m.material=faces[0];keep(g);return m
 })
 return {plate,board,written,person,friend,lampPost,letterFaces,wheels}
}
