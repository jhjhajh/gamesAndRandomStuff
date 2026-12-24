// A panel heading with a line above it: the chapter, the room or the page number.
export const titled=(over,title)=>'<span class="over">'+over+'</span> '+title

// Symbols are drawn as shapes in a 24 by 24 box. As text, some phones would show
// them as coloured emoji. `symbol` paints one on a canvas, `glyph` puts one in a panel.
export const shapes={
 sun:'M12 0.6L14.5 5.9L20.1 3.9L18.1 9.5L23.4 12L18.1 14.5L20.1 20.1L14.5 18.1L12 23.4L9.5 18.1L3.9 20.1L5.9 14.5L0.6 12L5.9 9.5L3.9 3.9L9.5 5.9Z',
 star:'M12 0Q13.2 10.8 24 12Q13.2 13.2 12 24Q10.8 13.2 0 12Q10.8 10.8 12 0Z',
 circle:'M12 2.5a9.5 9.5 0 1 0 .01 0Z',up:'M12 3L22.5 21H1.5Z',down:'M12 21L1.5 3H22.5Z',
 diamond:'M12 1L22 12L12 23L2 12Z',square:'M3 3H21V21H3Z',dash:'M0 7H24V17H0Z'
}
export function symbol(c,name,x,y,size,color){
 c.save();c.translate(x,y);c.scale(size/24*Math.min(1,1/c.shape),size/24*Math.min(1,c.shape));c.translate(-12,-12)
 c.fillStyle=color;c.fill(new Path2D(shapes[name]));c.restore()
}
export const glyph=name=>'<svg class="glyph" viewBox="0 0 24 24" role="img" aria-label="'+name+'"><path d="'+shapes[name]+'"/></svg>'

// Somebody with more than one thing to say. Each tap gets the next line, and new lines start from the first.
export const talker=()=>{let n=0,first;return (...lines)=>{if(lines[0]!==first){first=lines[0];n=0}return lines[n++%lines.length]}}

// Things more than one chapter builds: people, plates, boards, lamps and letter
// wheels. `kit` holds the drawing helpers from game.js.
const pi=Math.PI
export function props(kit){
 const {T,group,box,cyl,ball,art,paint,fill,label,caption,line,mesh,parts,c:C}=kit
 const plate=(p,s,x,y,z,w,h,flat=false,ink='#ffdf92',bg='#193b46')=>art(p,x,y,z,w,h,c=>{fill(c,bg);caption(c,s,ink)},flat)
 const board=(p,x,y,z,w,h,f)=>{box(p,C.wood,x,y,z,w+.14,h+.14,.08);return art(p,x,y,z+.05,w,h,f)}
 const written=(c,title,n=6)=>{fill(c,'#f6e9cb');label(c,title,50,14,11,'#8a5a31');for(let j=0;j<n;j++)line(c,'#6b5544',1.5,12,28+j*11,88-(j*17)%26,28+j*11)}
 function person(p,x,y,z,coat,hat,s=1){
  const g=group(p,x,y,z);g.scale.setScalar(s);g.userData.own=true;kit.people?.push(g)
  cyl(g,coat,0,.42,0,.2,.84,.36,14);ball(g,0xe9b48c,0,1.02,0,.21,.23,.21)
  for(const j of [-1,1]){ball(g,C.navy,j*.075,1.05,.195,.024);ball(g,coat,j*.29,.5,.06,.1,.27,.12)}
  if(hat!==null){cyl(g,hat,0,1.17,0,.27,.04);cyl(g,hat,0,1.25,0,.17,.16,.2,14)}
  return g
 }
 // The four friends, Ines and Otto look the same wherever they turn up.
 function friend(p,name,x,y,z,s){
  const i=['Wilf','Rosa','Edda','Nils','Ines','Otto'].indexOf(name),g=person(p,x,y,z,[...kit.luggage.slice(0,4),0xd9a13b,0x5b8fb0][i],[C.navy,C.gold,null,C.dark,null,null][i],s??[.95,.95,.95,.95,.93,.62][i])
  g.userData.who=name
  // Wilf has a moustache. Edda's hair comes down to just above her eyes.
  if(!i)for(const j of [-1,1])ball(g,0xe9e4da,j*.065,.955,.205,.08,.034,.04).rotation.z=j*-.3
  if(i===2)ball(g,0xe8e2da,0,1.1,-.035,.234,.178,.226)
  // Ines wears hers in a knot. Otto has a hat to grow into.
  if(i===4){ball(g,0x4a3226,0,1.08,-.06,.235,.215,.2);ball(g,0x4a3226,0,1.2,-.2,.1)}
  if(i===5){cyl(g,C.red,0,1.13,.02,.31,.05,.31,16);cyl(g,C.red,0,1.24,0,.2,.2,.25,14)}
  return g
 }
 const lampPost=(p,x,z)=>{const g=kit.can(group(p,x,0,z),'metal',.008,'The moths have gone home.');cyl(g,C.navy,0,1.4,0,.05,2.8,.09,10);box(g,C.navy,0,2.86,0,.34,.06,.34);box(g,C.light,0,2.64,0,.24,.34,.24);cyl(g,C.navy,0,2.96,0,0,.18,.24,4)}
 // A wooden signpost with an arm for each way out, `[room, turn, side]`. Tap an arm to go there.
 // Side 1 points right and -1 points left when you face it.
 function fingerpost(p,x,y,z,...arms){
  const post=group(p,x,y,z);post.userData.own=true;kit.posts.push(post)
  cyl(post,C.wood,0,1.2,0,.07,2.4,.1,8);ball(post,C.gold,0,2.46,0,.12)
  arms.forEach(([to,turn=.75,side=1],i)=>{
   const arm=group(post,0,2.08-i*.47,0,turn,'to'+to);arm.userData.own=true;kit.ways.push({arm,to})
   box(arm,C.oak,side*.62,0,0,1.6,.4,.08);const tip=cyl(arm,C.oak,side*1.42,0,0,.283,.08,.283,4);tip.rotation.x=pi/2;kit.lantern(arm,to,side*1.72,0,0)
   for(const back of [0,pi]){const face=group(arm,side*.77,0,0,back);plate(face,kit.rooms[to].replace(/^(The|Front) /,'').toUpperCase(),0,0,.046,1.22,.3)}
  })
  return post
 }
 // Four letter wheels that share one set of faces.
 const letterFaces=letters=>['',...letters].map(t=>new T.MeshBasicMaterial({map:paint(c=>{fill(c,t?'#f6e7c4':'#102837');if(t)label(c,t,50,56,74,'#1c3650')})}))
 const wheels=(p,id,faces,y,z,gap,size,keep)=>Array.from({length:4},(_,i)=>{
  const g=parts(p,id,i,(i-1.5)*gap,y,z);box(g,C.gold,0,0,0,size+.05,size*1.2+.05,.05)
  const m=mesh(g,new T.PlaneGeometry(size,size*1.2),C.navy,0,0,.03);m.material=faces[0];keep(g);return m
 })
 return {plate,board,written,person,friend,lampPost,fingerpost,letterFaces,wheels}
}
