// What people have put up between the places: the twins' signs, a signpost, street lamps, fences, a swing, and a boat that waits for the river.
import {signs,post,lamps,fences,boat,places,river} from './valley.js'
import {sheets} from './air.js'
import {can} from '../common/kit.js'
import {SHOWN} from './herd.js'
const {sin,cos,min,max,hypot,atan2,PI:pi}=Math
const POST=0x8a7a68,RAIL=0xa39480

export function posts(k,{wilds,ground,W,nature,rnd,along}){
 const {T,group,mesh,box,cyl,ball,paint,fill,label,c:C}=k,all=group(wilds),{trunks}=W
 const rod=(g,c,a,b,r)=>{const m=k.rod(g,c,a,b,r);m.geometry=new T.CylinderGeometry(r,r,hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),4);return m}
 // Everything that is written on one thing is one picture, a row for each text, so it is drawn in one go. A text is as large as its board allows.
 // `list` holds where a board is, as a group in `g`, how wide and high it is, the text, and the colours of ink and paper.
 const write=(g,list)=>{
  g.updateWorldMatrix(true,true);const back=g.matrixWorld.clone().invert(),M=new T.Matrix4,v=new T.Vector3,p=[],uv=[],index=[],rows=[...new Set(list.map(l=>l[3]))],n=rows.length
  list.forEach(([o,w,h,text],i)=>{M.multiplyMatrices(back,(o.updateWorldMatrix(true),o.matrixWorld));for(const [a,b] of [[-.5,.5],[.5,.5],[-.5,-.5],[.5,-.5]]){v.set(a*w,b*h,0).applyMatrix4(M);p.push(v.x,v.y,v.z);uv.push(a+.5,1-(rows.indexOf(text)+.5-b)/n)}index.push(...[0,2,1,1,2,3].map(q=>i*4+q))})
  return mesh(g,new T.BufferGeometry(p,uv,index),paint(c=>rows.forEach((text,i)=>{const [,w,h,,ink,paper]=list.find(l=>l[3]===text);c.save();c.translate(0,i*100/n);c.scale(1,1/n);c.shape=w/h;fill(c,paper);c.font='600 100px Fraunces,Georgia,serif';label(c,text,50,53,min(72,90*max(1,c.shape)/c.measureText(text).width*100),ink);c.restore()})),0,0,0)
 }
 const at=(x,z,a=0)=>group(all,x,ground(x,z),z,a)

 // ── The twins' signs ──
 // Una had hers painted. Ivo put his below, and it hangs a little crooked.
 const said=['Both are right. It has been a dry seven years.','The lower one has a dent, where somebody tried it out.','Behind it hangs a hat. Nobody has come back for it.','It throws a small shadow of its own.']
 signs.forEach(([x,z,a,una,ivo],i)=>{
  const g=can(at(x,z,a),'wood',.012,'“'+una+'” Below it: “'+ivo+'”<br>'+said[i]);g.userData.poke.name='Two signs'
  for(const s of [-1,1])box(g,POST,s*.72,.95,0,.1,2.1,.1);box(g,POST,0,2.02,0,1.7,.07,.16)
  const high=group(g,0,1.68,.05),low=group(g,.03,1.24,.05);low.rotation.z=-.03;box(high,0x17355f,0,0,0,1.69,.43,.045);box(low,0xc98a2c,0,0,0,1.57,.37,.045);write(g,[[group(high,0,0,.025),1.62,.36,una,'#fff4d8','#24508a'],[group(low,0,0,.025),1.5,.3,ivo,'#5b3a12','#f7d98a']])
  if(i===2){cyl(g,0xb98f4e,.42,1.75,-.12,.17,.02,.17,16).rotation.x=pi/2;ball(g,0xc9a05c,.42,1.75,-.15,.1,.1,.09);cyl(g,0xa8402c,.42,1.75,-.14,.105,.03,.105,16).rotation.x=pi/2}
  trunks.push([x,z,.5])
 })

 // ── The signpost ──
 // Every arm points to where it says, and takes Pip there. The game hangs a lamp on each.
 {
  const [x,z]=post,g=can(at(x,z),'wood',.01,'Five arms, and every one of them is right about something.');g.userData.poke.name='Signpost'
  cyl(g,POST,0,1.35,0,.07,2.9,.1,10);ball(g,C.gold,0,2.86,0,.09);cyl(g,0x9a9084,0,.05,0,.3,.24,.38,9);trunks.push([x,z,.3]);const names=[]
  ;[[2,'RAIN GARDEN','#3d74ad',0x28527e,'#fff'],[4,'SNOW HILL','#e6eff6',0xa9bccb,'#3a6f9f'],[6,'WINDY RIDGE','#6d9f86',0x4c7763,'#fff'],[8,'SUNNY COVE','#f4bd3a',0xb98522,'#8a3a12'],[0,'STATION','#6b4a34',0x4a3222,'#ffe9c4']].forEach(([to,name,paper,edge,ink],i)=>{
   const [X,,Z]=places[to],a=atan2(X-x,Z-z),arm=group(g,0,2.6-i*.3,0,a-pi/2,'to'+to)
   box(arm,edge,.72,0,0,1.3,.27,.05);const tip=box(arm,edge,1.37,0,0,.19,.19,.05);tip.rotation.z=pi/4
   for(const s of [-1,1])names.push([group(group(arm,.74,0,0,s>0?0:pi),s*-.02,0,.027),1.2,.22,name,ink,paper])
  });write(g,names)
 }

 // ── Fences ──
 // Posts with two rails, grey from the weather. Here and there a rail has come down on one side.
 for(const line of fences){
  const g=group(all),p=[];line.slice(1).forEach((b,i)=>{const a=line[i],n=Math.round(hypot(b[0]-a[0],b[1]-a[1])/1.9);for(let j=i?1:0;j<=n;j++){const x=a[0]+(b[0]-a[0])*j/n+(rnd()-.5)*.16,z=a[1]+(b[1]-a[1])*j/n+(rnd()-.5)*.16;p.push([x,ground(x,z),z])}})
  p.forEach(([x,y,z],i)=>{const o=box(g,POST,x,y+.38,z,.13,1.25,.13);o.rotation.set((rnd()-.5)*.12,rnd(),(rnd()-.5)*.12);const q=p[i+1];if(!q)return;const hurt=rnd()<.14
   for(const h of [.34,.76])rod(g,RAIL,[x,y+h+(rnd()-.5)*.05,z],[q[0],hurt&&h>.5?q[1]+.08:q[1]+h+(rnd()-.5)*.05,q[2]],.042)
   W.walls.push([[x,z],[q[0],q[2]],min(y,q[1])])})
 }

 // ── Street lamps ──
 // They burn wherever it is dark, and that is under the rain. Each has a glow in the air round it. A post is too thin to hide Pip, so it stays whole in front of them.
 const lampAt=lamps.map(([x,z])=>[x,ground(x,z)-.05,z,rnd()*.4]),{form,strew}=nature,DARK='float lit=max(lights,smoothstep(.3,.7,texture(weather,lay(LAMP)).x)*.95);'
 const mast=form(g=>k.mast(g,2.5)),iron=new T.MeshLambertMaterial({vertexColors:true}),navy=0x1f2f4a;iron.look={name:'iron',lib:SHOWN,bend:'st.x=shown(grow.w,distance(spot.xyz,eye));',skin:'if(st.x<1.)thin(st.x);'}
 mast.simple=form(g=>{cyl(g,navy,0,1.2,0,.05,2.5,.08,4);box(g,navy,0,2.5,0,.34,.05,.34);box(g,navy,0,2.9,0,.34,.12,.34)});strew(mast,lampAt,{look:iron,far:24,keep:1})
 const glass=new T.MeshBasicMaterial();glass.look={name:'lantern',lib:'uniform float lights;',bend:'#define LAMP spot.xz\n'+DARK+'tint=vec3(lit);',skin:'base.rgb=mix(vec3(.30,.36,.40),vec3(1.5,1.02,.46)*(.8+.5*n.y*n.y),tint.x);'}
 strew(form(g=>box(g,C.light,0,2.68,0,.25,.32,.25)),lampAt,{look:glass,cast:false,keep:1})
 for(const [x,,z] of lampAt)trunks.push([x,z,.16])
 sheets(k,wilds,rnd)('glow',lamps.length*2,`{vec4 r=spot;float big=r.w;vec3 q=r.xyz;
#define LAMP q.xz
${DARK}
at=eye;lean=vec3(0.);if(lit>.02){float way=distance(q,eye);at=facing(q,vec2(position.x,position.y*2.-1.)*(big>1.?big:.5),0.);at+=normalize(eye-at)*.35;lean=vec3(big,lit*smoothstep(.8,3.,way),0.);}}`,`{float d=length(st*2.-1.);if(d>1.)discard;float a=pow(1.-d,lean.x>1.?2.2:3.);base=vec4(vec3(1.,.62,.24)*a*lean.y*(lean.x>1.?.22:.6),1.);}`,{add:true,places:lampAt.flatMap(([x,y,z])=>[[x,y+2.7,z,0],[x,y+2.7,z,2.6]]),lib:'uniform float lights;'})

 // ── A swing on the old tree ──
 {
  const [x,,z,turn,s,h]=nature.list.old[0],a=turn+1.26+.2,r=1.12*s,g=can(group(all,x+sin(a)*r,ground(x,z)+2.72*h,z+cos(a)*r,a),'rope',.42,'It has hung quite still since that Thursday. Now it does not.');Object.assign(g.userData.poke,{name:'Swing',slow:7,close:3})
  const y=ground(g.position.x,g.position.z)-g.position.y+.52
  // The bough goes up and outwards, so one rope is longer than the other. Each has a loop round it.
  for(const q of [-.24,.24]){const up=(1.7+((r+q)/s-.1)*1.24-2.72)*h;rod(g,0xc9b48a,[0,up,q],[0,y,q],.014);cyl(g,0xc9b48a,0,up,q,.15,.08,.15,12).rotation.x=pi/2-atan2(1.24*h,s)}box(g,C.oak,0,y,0,.24,.045,.62)
 }
 // ── The boat ──
 // It lies on dry stones and is tied to a post all the same. When the river comes it floats.
 const [bx,bz,ba]=boat,hull=can(group(all,bx,0,bz,ba),'wood',.05,'It is tied up, so that it does not drift away. That has worked for seven years.');hull.userData.poke.name='Boat'
 k.hull(hull,3.1,1.15,.62,[0x7a3f2c,0x8f4a32,0xc7583b,0xf0e2c0,0xf0e2c0,0x9a7350,0x9a7350]);for(const x of [-.55,.5])box(hull,C.oak,x,.46,0,.26,.05,.86);for(const s of [-1,1])rod(hull,0xb98f5e,[-1,.52,s*.2],[.95,.6,s*.36],.026)
 {const g=at(bx-2.6,bz+2.2);cyl(g,POST,0,.35,0,.07,1.1,.08,9);trunks.push([bx-2.6,bz+2.2,.15])}
 const bed=min(...[-1,0,1].map(s=>ground(bx+cos(ba)*s,bz-sin(ba)*s))),level=()=>{const [,,,h]=along(river,bx,bz);return h}
 const me={group:all,lamps:lampAt.map(([x,y,z])=>[x,y+2.7,z]),
  // `up` is how much water there is, from 0 to 1.
  tick(up,t,still){hull.position.y=bed+.02+up*max(.2,level()+.25-bed)+(still?0:up*.03*sin(t*1.7));hull.rotation.set(still?0:up*.03*sin(t*1.1),ba+up*.12*(still?0:sin(t*.4)),(1-up)*.16+(still?0:up*.02*sin(t*1.9)))}}
 me.tick(0,0,true);k.batch(T,[all],[]);return me
}
