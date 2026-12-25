// The wheel room. The whole house stands on one wooden wheel that lies on rollers under this ceiling. Four pipes come down through it, one from each side of the
// house, and under them hang four buckets on a ring. The brake wants them to look like its plate.
import {tone} from '../common/joinery.js'
import {weatherSign,ground,pen} from './signs.js'
import {brake} from './house-rules.js'
import {BLUE,YELLOW,notice} from './meadow.js'
const {sin,cos,abs,min,max,sqrt,exp,PI:pi}=Math,each=(n,f)=>{for(let i=0;i<n;i++)f(i)},both=f=>{f(-1);f(1)}
// The room is round. The buckets hang far enough round the ring that each of the four has a column of the picture to itself.
const R=5.6,HIGH=5.9,RING=1.34,LEAN=.32
export const badges=['#b8432f','#6d4b86','#1d7d78','#3c3f47']
// A bucket cut open, as it is drawn on the brake: how full it is, and whether that is ice.
export const pail=(c,x,y,s,b,n)=>{
 c.save();c.translate(x,y);c.scale(s/100*min(1,1/c.shape),s/100*min(1,c.shape));const ice=b>=10,full=(b%10)/2,w=v=>30+v*8,top=62-full*86
 c.lineJoin=c.lineCap='round';c.fillStyle='#fdf6e2';c.beginPath();c.moveTo(-38,-30);c.lineTo(38,-30);c.lineTo(30,62);c.lineTo(-30,62);c.closePath();c.fill()
 if(full){const u=w(full*.93);c.fillStyle=ice?'#bfe3f3':'#2f74b5';c.beginPath();c.moveTo(-u,top);ice?c.lineTo(u,top):c.bezierCurveTo(-u/3,top-9,u/3,top+9,u,top);c.lineTo(30,62);c.lineTo(-30,62);c.closePath();c.fill();if(ice){c.strokeStyle='#ffffff';c.lineWidth=3;c.stroke();for(const [i,l] of [[-20,22],[-6,32],[9,18],[21,26]]){c.fillStyle='#bfe3f3';c.beginPath();c.moveTo(i-6,64);c.lineTo(i+6,64);c.lineTo(i,64+l*.6);c.fill()}}}
 c.strokeStyle='#4a2c1c';c.lineWidth=6;c.beginPath();c.moveTo(-38,-30);c.lineTo(-30,62);c.lineTo(30,62);c.lineTo(38,-30);c.stroke();c.lineWidth=4;c.beginPath();c.arc(0,-30,37,pi,0);c.stroke()
 if(full)weatherSign(Object.assign(c,{shape:1}),ice?1:0,0,full<1?41:20,full<1?34:52,ice?'#3f86bd':'#ffffff')
 c.restore();if(n!==undefined){c.save();c.translate(x,y+s*1.02*min(1,c.shape));c.scale(min(1,1/c.shape),min(1,c.shape));c.fillStyle=badges[n];c.beginPath();c.arc(0,0,s*.21,0,7);c.fill();c.fillStyle='#fff6e0';c.font='700 '+s*.32+'px Fraunces,Georgia,serif';c.fillText(n+1,0,s*.015);c.restore()}
}

export function cellar(k,zone,{says,flat,patches,rnd}){
 const {T,group,mesh,box,cyl,disk,ball,rod,hoop,facets,plants,paint,parts,links,c:C}=k,{gold,copper,dark,oak,wood,steel}=C
 const stone=0xb3a997,at=(r,a,y=0)=>[r*sin(a),y,r*cos(a)],side=(p,r,a,y=0)=>group(p,r*sin(a),y,r*cos(a),a+pi)

 // ── The shell ──
 // The light falls in as if there were no walls and no ceiling. Only what stands in the room throws a shadow.
 const shell=group(zone);shell.userData.own=true
 const slab=(c,r0,r1,a0,a1,y)=>mesh(shell,new T.BufferGeometry([at(r1,a0,y),at(r1,a1,y),at(r0,a0,y),at(r0,a1,y)].flat(),[0,1,1,1,0,0,1,0],[0,1,2,1,3,2],[[0,1,1,0]]),c,0,0,0)
 cyl(shell,0x37332f,0,-.05,0,R+.3,.08,R+.3,40);[[0,.95,7],[1.9,2.75,15],[2.75,3.65,20],[3.65,4.6,25],[4.6,5.75,30]].forEach(([a,b,n],j)=>each(n,i=>{const q=(i+j*.37)*2*pi/n;slab(tone(stone,rnd(.84,1.08)),a+(j?.012:0),b-.012,q+.012/max(.5,a),q+2*pi/n-.012/max(.5,a),rnd(0,.008))}))
 each(20,i=>{const g=side(shell,R+.2,(i+.5)*pi/10);box(g,tone(stone,rnd(.86,.96)),0,2.2,0,1.86,4.5,.4).userData.laid=3;box(g,tone(stone,1.02),0,.14,.23,1.8,.28,.12);box(g,tone(stone,.98),0,4.42,.38,1.72,.26,1.04).userData.laid=3;box(g,tone(stone,.8),0,5.25,.02,1.9,1.6,.3).userData.laid=3;if(i&&i<19)box(g,tone(stone,.9),(i%2-.5)*.9,4.16,.3,.24,.3,.4)})
 cyl(shell,0x3a2a22,0,HIGH+.2,0,R+.5,.1,R+.5,30);each(26,i=>{const z=(i-12.5)*.44,l=2*sqrt(max(.2,R*R-z*z));box(shell,tone(0x6a4632,rnd(.86,1.1)),0,HIGH+.03,z,l,.06,.425)});for(const x of [-2.9,2.9])box(shell,0x553628,x,HIGH-.12,0,.3,.26,2*sqrt(R*R-x*x))

 // Light with dust in it, brightest where it comes in.
 const shine=new T.MeshBasicMaterial({map:paint(c=>{c.clearRect(0,0,100,100);const l=c.createLinearGradient(0,0,0,100);l.addColorStop(0,'rgba(255,246,214,.3)');l.addColorStop(1,'rgba(255,246,214,.02)');c.fillStyle=l;c.beginPath();c.moveTo(8,0);c.lineTo(92,0);c.lineTo(100,100);c.lineTo(0,100);c.fill()}),transparent:true,depthWrite:false})

 // ── The wheel of the house ──
 // It carries the pipes along, so they belong to it. The post in the middle goes all the way down into its bearing.
 const W=group(zone);W.userData.own=true;W.userData.poke={sound:'weight',turn:0,words:D=>D.wheel?'It could go now. It is only waiting to be told where.':'You push. It does not even notice.',name:'Wheel'};const rim=4.95,turns=(n,f)=>each(n,i=>f(i,group(W,0,0,0,(i+.5)*2*pi/n)))
 turns(12,(i,g)=>{const l=2*rim*Math.tan(pi/12);box(g,tone(wood,rnd(.8,.95)),0,5.02,rim,l+.08,.32,.46);box(g,tone(oak,rnd(.72,.85)),0,4.9,rim-.27,l-.1,.2,.12);box(group(W,0,0,0,i*pi/6),dark,0,5.02,rim+.1,.16,.36,.52);for(const u of [-1,0,1])ball(g,steel,u*l*.3,5.02,rim-.24,.04)})
 turns(8,(i,g)=>{g.rotation.y+=LEAN;box(g,tone(oak,rnd(.62,.72)),0,5.02,2.7,.3,.26,4.5);box(g,dark,0,5.02,4.5,.36,.3,.2);box(g,dark,0,5.02,.75,.36,.3,.16)})
 cyl(W,wood,0,4.98,0,.62,.62,.56,16);for(const y of [4.72,5.24])cyl(W,dark,0,y,0,.66,.08,.66,16);cyl(W,oak,0,2.45,0,.13,4.7,.15,12);for(const y of [1.2,3.1,4.3])cyl(W,dark,0,y,0,.165,.09,.165,12)
 // The brake: two shoes that hold a drum on the post.
 cyl(W,oak,0,.42,0,.36,.42,.36,20);for(const y of [.27,.57])cyl(W,dark,0,y,0,.375,.05,.375,20);const shoes=[-1,1].map(s=>{const g=group(zone);g.userData.own=true;each(5,i=>{const a=s*pi/2+(i-2)*.36;box(group(g,.44*sin(a),.42,.44*cos(a),a),dark,0,0,0,.17,.3,.12)});box(g,dark,s*.62,.42,0,.3,.12,.14);return g})
 // It lies on rollers, and those on the wall.
 each(18,i=>{const g=side(zone,rim-.02,(i+.5)*pi/9);rod(g,steel,[0,4.69,-.24],[0,4.69,.24],.14);both(s=>{box(g,dark,0,4.62,s*.29,.2,.18,.05);ball(g,gold,0,4.69,s*.32,.05)})})

 // ── Four pipes ──
 const way=i=>LEAN+i*pi/2,spot=i=>at(RING,way(i)),falls=[]
 each(4,i=>{
  const [x,,z]=spot(i),g=group(W,x,0,z),c=[0x4f8f86,0xb9c6ce,0x8a969c,gold][i];cyl(g,c,0,4.4,0,.115,3.1,.115,16);cyl(g,tone(c,.86),0,2.86,0,.12,.24,.17,16);for(const y of [3.0,3.75,4.6])cyl(g,tone(c,.7),0,y,0,.15,.07,.15,16)
  const s=group(g,0,3.36,.17);disk(s,gold,0,0,-.02,.235,.05);mesh(s,new T.CircleGeometry(.205,40),0xffffff,0,0,.012).material=k.lit(paint(c=>{k.fill(c,ground[i]);weatherSign(c,i,50,50,68,pen[i])}))
  if(i===1)each(7,j=>rod(g,0xe8f5fb,[.14*sin(j*.9),2.77,.14*cos(j*.9)],[.14*sin(j*.9),2.7-rnd(.02,.14),.14*cos(j*.9)],.012));if(!i)each(5,j=>ball(g,0x5d7d3e,.12*sin(j*1.3),3.05+j*.14,.12*cos(j*1.3),.05,.035,.05))
 })
 // What comes out of them. Each picture runs down by itself, or hangs there when nothing is to move.
 const drawn=[c=>{c.strokeStyle='#9fd0f2';c.lineCap='round';for(let i=0;i<26;i++){const x=8+i*37%84,y=i*61%100,l=9+i*7%9;c.lineWidth=3.4;c.globalAlpha=.55+.4*(i%3)/2;for(const o of [0,-100]){c.beginPath();c.moveTo(x,y+o);c.lineTo(x,y+l+o);c.stroke()}}},
  c=>{c.fillStyle='#ffffff';for(let i=0;i<30;i++){const x=6+i*43%88,y=i*29%100;for(const o of [0,-100,100]){c.beginPath();c.arc(x,y+o,2.2+i%3*.9,0,7);c.fill()}}},
  c=>{c.lineCap='round';c.strokeStyle='#f2fbf4';for(let i=0;i<6;i++){c.globalAlpha=.5+.3*(i%2);c.lineWidth=2.6+i%3;for(const o of [-100,0,100]){c.beginPath();c.moveTo(i*31%100-30,10+i*17+o);c.bezierCurveTo(i*31%100+10,16+i*17+o,i*31%100+40,22+i*17+o,i*31%100+70,34+i*17+o);c.stroke()}}},
  c=>{const l=c.createLinearGradient(0,0,0,100);l.addColorStop(0,'rgba(255,226,120,.85)');l.addColorStop(.7,'rgba(255,214,104,.42)');l.addColorStop(1,'rgba(255,214,104,.2)');c.fillStyle=l;c.fillRect(0,0,100,100)}]
 each(4,i=>{const [x,,z]=spot(i),map=paint(c=>{c.clearRect(0,0,100,100);drawn[i](c)}),m=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),g=group(zone,x,2.73,z);g.userData.own=true;map.wrapS=map.wrapT=T.RepeatWrapping;m.side=T.DoubleSide
  const put=(geo,a)=>{const o=mesh(g,geo,0xffffff,0,-.5,0);o.material=m;o.rotation.y=a;o.castShadow=false;o.raycast=()=>{}};if(i<2)for(const a of [.1,-.95,1.05])put(new T.PlaneGeometry(.26,1),a);else put(new T.CylinderGeometry(i<3?.13:.11,i<3?.17:.21,1,18,1,true),0);falls.push([g,map])})
 // The light in the last one is real.
 {const l=new T.PointLight(0xffd070,3.2,4.6),[x,,z]=spot(3);l.position.set(x,1.15,z);zone.add(l)}

 // ── The ring and its buckets ──
 const ring=group(zone,0,2.42,0);ring.userData.own=true;hoop(ring,dark,0,0,0,RING,.036,pi*2,48).rotation.x=pi/2;hoop(ring,gold,0,.03,0,RING-.07,.012,pi*2,48).rotation.x=pi/2;cyl(ring,dark,0,0,0,.22,.16,.22,20);cyl(ring,gold,0,-.13,0,.34,.07,.34,24);each(18,i=>{const a=i*pi/9;box(group(ring,.36*sin(a),-.13,.36*cos(a),a),gold,0,0,0,.05,.07,.07)})
 each(4,i=>{const a=way(i),[x,,z]=at(RING,a);rod(ring,dark,[0,0,0],[x,0,z],.026);rod(ring,gold,[x,0,z],[x,-.12,z],.014)})
 const buckets=[0,1,2,3].map(i=>{
  const g=parts(zone,'wheel',3+i,0,2.3,0),b=group(g),n=11;g.userData.own=b.userData.own=true;const hit=box(g,0xffffff,0,-.62,0,.64,1.2,.5);hit.layers.set(1)
  // Staves at the back and at the sides. In front it is open, so that everybody sees what is in it.
  each(n,j=>{const a=pi/2+.18+j*(pi-.36)/(n-1),q=group(b,.262*sin(a),-.6,.262*cos(a),a);box(q,tone(oak,.8+.16*(j*3%4)/3),0,0,0,.082,.54,.03).rotation.x=-.1})
  hoop(b,steel,0,-.38,0,.285,.017,pi*2,30).rotation.x=pi/2;hoop(b,steel,0,-.8,0,.245,.017,pi*2,30).rotation.x=pi/2;cyl(b,wood,0,-.86,0,.235,.04,.235,24);hoop(b,steel,0,-.36,0,.285,.012,pi,20);both(s=>ball(b,gold,s*.285,-.37,0,.028));ball(b,gold,0,-.07,0,.03)
  // Two marks on a strip of glass: half, and full.
  const water=group(b,0,-.83,0),ice=group(b,0,-.83,0);water.userData.own=ice.userData.own=true;cyl(water,0x2f74b5,0,.5,0,.262,1,.222,24);cyl(water,0x86c0ea,0,1.004,0,.258,.012,.258,24)
  cyl(ice,0xcfeaf6,0,.5,0,.27,1,.23,9);cyl(ice,0xf6fcff,0,1.01,0,.25,.05,.262,9);each(5,j=>cyl(ice,0xe2f3fa,.2*sin(j*1.3-2.4),-.16-.04*(j%3),.2*cos(j*1.3-2.4),.026,.22+.1*(j%3),.003,6))
  const tag=group(g,0,-1.08,.05);tag.rotation.x=-.35;rod(tag,gold,[0,.13,-.02],[0,.22,-.04],.012);disk(tag,gold,0,0,-.012,.165,.03);mesh(tag,new T.CircleGeometry(.148,36),0xffffff,0,0,.01).material=k.lit(paint(c=>{k.fill(c,badges[i]);c.fillStyle='#fff6e0';c.font='700 78px Fraunces,Georgia,serif';c.fillText(i+1,50,54)}),1.12)
  return {g,b,water,ice,level:0,cold:0}
 })
 // Whatever misses a bucket falls into a basin with a drain in it.
 each(24,i=>{const a=(i+.5)*pi/12;box(group(zone,1.84*sin(a),.07,1.84*cos(a),a),tone(stone,rnd(.9,1.08)),0,0,0,.475,.18,.17)});cyl(shell,0x587f8d,0,-.004,0,1.8,.02,1.8,36)
 {const [x,,z]=spot(3);each(6,i=>plants.tuft(zone,x+rnd(-.25,.25),.0,z+rnd(-.2,.2),rnd(.12,.22)));each(4,i=>{const u=x+rnd(-.25,.25),v=z+rnd(-.2,.2),h=rnd(.2,.34);rod(zone,0x5c8c35,[u,0,v],[u,h,v],.008);plants.bloom(zone,0xfff6e0,u,h,v,.055,.5)})}
 {const [x,,z]=spot(1);ball(zone,0xf4f8fc,x,.0,z,.36,.13,.3);ball(zone,0xeaf2f8,x-.25,.0,z+.12,.2,.08,.18)}

 // ── The brake ──
 const desk=group(zone,0,0,2.02);box(desk,tone(wood,.86),-.12,.36,0,2.5,.72,.46);for(const x of [-1.32,-.98,1.08]){box(desk,dark,x,.36,.01,.09,.76,.5);each(3,i=>ball(desk,steel,x,.14+i*.23,.27,.028))}box(desk,dark,-.12,.05,.02,2.6,.1,.56)
 const slope=says(group(desk,0,1.0,-.03),'metal','It is heavy, and warm from the lamp.');slope.name='brake';slope.rotation.x=-.72;box(slope,dark,0,0,-.04,2.3,.8,.06);box(slope,gold,0,0,-.01,2.22,.72,.03)
 {const w=2.16,h=.68,top=.13,cell=.5,y0=-.06,x=i=>(i-1.5)*.54;flat(slope,0,h/2-top/2-.012,.007,w,top+.02,c=>{c.fillStyle='#d9a044';c.fillRect(0,0,100,100);notice(c,'LIKE THIS AND I LET GO.',76,'#3a2413')});patches(slope,paint(c=>{c.fillStyle='#d9a044';c.fillRect(0,0,100,100);each(4,i=>{pail(c,25+i%2*50,17+(i>>1)*50,24,brake[i],i)})}),2,2,[0,1,2,3].map(i=>[i,[x(i)-.27,y0-cell/2-.02,.007],[x(i)+.27,y0-cell/2-.02,.007],[x(i)+.27,y0+cell/2,.007],[x(i)-.27,y0+cell/2,.007]]),1.08)}
 // The crank. A tap on its left half turns to the left, one on its right half to the right.
 const K=group(desk,0,.4,.25),way2=paint(c=>{c.fillStyle='#d9a044';c.fillRect(0,0,100,100);c.strokeStyle=c.fillStyle='#4a2c1c';c.lineWidth=8;c.lineCap='butt';for(const s of [-1,1]){c.save();c.translate(50,50);c.scale(s,1);c.beginPath();c.arc(0,0,33,-1.2,.62);c.stroke();c.translate(33*cos(.62),33*sin(.62));c.rotate(.62+.12);c.beginPath();c.moveTo(-14,-3);c.lineTo(14,-3);c.lineTo(0,17);c.closePath();c.fill();c.restore()}})
 disk(K,dark,0,0,-.01,.37,.05);mesh(K,new T.CircleGeometry(.345,48),0xffffff,0,0,.018).material=k.lit(way2,1.1);each(2,i=>box(parts(K,'wheel',i,i?-.2:.2,0,.03),0xffffff,0,0,0,.4,.8,.05).layers.set(1))
 const crank=group(K,0,0,.05);crank.userData.own=true;disk(crank,dark,0,0,.02,.07,.09);box(crank,steel,0,.15,.05,.06,.34,.03);disk(crank,dark,0,.31,.05,.045,.05);rod(crank,0xb8432f,[0,.31,.06],[0,.31,.21],.04);ball(crank,0xb8432f,0,.31,.22,.045);crank.traverse(o=>{o.raycast=()=>{}})
 // A chain that tips all four, and the lever of the brake.
 const pull=parts(desk,'wheel',2,-1.15,.44,.3);pull.userData.own=true;box(pull,0xffffff,0,-.02,0,.42,.66,.14).layers.set(1);links(pull,[0,.62,-.05],[0,.02,0],.0,.02);hoop(pull,0xb8432f,0,-.1,0,.1,.028,pi*2,20)
 // It runs up beside the plate, over a pulley and away to the ceiling.
 box(desk,dark,-1.15,.76,.2,.2,.1,.14);links(desk,[-1.17,.8,.18],[-1.8,2.35,-.1],.03,.02);links(desk,[-1.8,2.35,-.1],[-1.95,HIGH,-.1],.0,.02);k.wheel(group(desk,-1.8,2.35,-.1),0,0,0,.11,dark);rod(desk,dark,[-1.3,.7,-.1],[-1.8,2.35,-.16],.03)
 const lever=group(desk,.86,.46,.27);lever.userData.own=true;lever.userData.poke={sound:'metal',turn:0,words:'It stays where it is. It is not the lever that decides here.',name:'Brake'};disk(lever,dark,0,0,.0,.08,.07);box(lever,steel,0,.2,.03,.05,.42,.03);ball(lever,0x24476f,0,.44,.04,.055)

 // ── Round the wall ──
 const wall=(a,r=R)=>side(zone,r,a),tell=(g,sound,words,name)=>says(g,sound,words,name),two=f=>both(s=>f(s,s<0?BLUE:YELLOW))
 // Two doors: down from the cellar steps, and up to the office. Beside the first one they have both put up a rule.
 {const g=wall(0);box(g,0x17131a,0,1.05,.02,1.15,2.1,.03);k.door(g,9,0,.05,{wide:1.15,high:2.1,color:0x5b4a3c,frame:0x8a7a68,by:'cellar'});two((s,c)=>{const q=tell(group(g,s*1.15,1.62,.03),'metal',s<0?'NO RUNNING. It is signed U.':'NO STANDING ABOUT. It is signed I.');box(q,s<0?0x24476f:0xf0b32c,0,0,.01,.62,.4,.03);flat(q,0,.06,.028,.56,.14,x=>{x.fillStyle=s<0?'#24476f':'#f0b32c';x.fillRect(0,0,100,100);notice(x,s<0?'NO RUNNING.':'NO STANDING',62,s<0?'#fff6e0':'#3a2413')});flat(q,0,-.09,.028,.56,.14,x=>{x.fillStyle=s<0?'#24476f':'#f0b32c';x.fillRect(0,0,100,100);notice(x,s<0?'U.':'ABOUT. I.',62,s<0?'#fff6e0':'#3a2413')})})}
 {const g=wall(1.72);each(3,i=>box(g,tone(stone,1.05-i*.04),0,.1+i*.2-.1,1.02-i*.32,1.7,.2+i*.0+.001,.34).userData.laid=3);box(g,tone(stone,1),0,.3,.22,1.7,.6,.44).userData.laid=3;box(g,tone(stone,.98),0,.2,.5,1.7,.4,.34).userData.laid=3
  box(g,0x2a2018,0,1.65,.02,1.1,2.1,.03);flat(g,0,1.65,.04,1.1,2.1,c=>{const l=c.createLinearGradient(0,0,0,100);l.addColorStop(0,'#ffe2a0');l.addColorStop(.5,'#a4713c');l.addColorStop(1,'#33201a');c.fillStyle=l;c.fillRect(0,0,100,100);for(let i=0;i<9;i++){c.fillStyle=i%2?'#5a3722':'#7a4d2e';c.fillRect(0,96-i*10-6,100,4)}});k.door(g,11,0,.05,{wide:1.1,high:2.05,y:.6,color:0x7c4d33,frame:wood,by:'stairs',locked:'The stairs end under a hatch. The brake has hold of that as well.'})
  const q=group(g,0,3.06,.06);box(q,wood,0,0,0,1.5,.3,.05);flat(q,0,0,.03,1.42,.22,c=>{c.fillStyle='#f4e6c4';c.fillRect(0,0,100,100);notice(c,'FORECAST OFFICE',60,'#4a2c1c')})}
 // The boiler that keeps the hat in the air. Each of the two puts wood on every morning, and does not mention it.
 {const g=tell(wall(pi+.04,R-.85),'metal',D=>D.both?'It is out. Nobody has been up early enough today, and nobody minds.':'Somebody puts wood on every morning. So does somebody else. That is why it is so warm.','Boiler');cyl(g,tone(stone,.9),0,.13,0,.78,.26,.8,20).userData.laid=3;cyl(g,copper,0,1.1,0,.6,1.7,.6,26);ball(g,copper,0,1.95,0,.6,.34,.6);for(const y of [.36,1.05,1.92])cyl(g,dark,0,y,0,.62,.08,.62,26);each(12,i=>ball(g,gold,.62*sin(i*pi/6),1.05,.62*cos(i*pi/6),.028))
  disk(g,dark,0,.72,.58,.27,.1);mesh(g,new T.CircleGeometry(.19,30),0,0,.72,.64).material=new T.MeshBasicMaterial({map:paint(c=>{const l=c.createRadialGradient(50,72,4,50,60,62);l.addColorStop(0,'#fff0b0');l.addColorStop(.45,'#ff9d38');l.addColorStop(1,'#9c2f14');c.fillStyle=l;c.fillRect(0,0,100,100)})});each(4,i=>rod(g,dark,[-.09+i*.06,.54,.65],[-.09+i*.06,.9,.65],.013));disk(g,gold,0,1.42,.6,.15,.07);disk(g,0xfdf6e2,0,1.42,.63,.12,.04);box(g,0xb8432f,.03,1.45,.656,.012,.13,.006).rotation.z=-.6
  k.tube(g,copper,[[0,2.2,0],[0,2.7,0],[0,3.05,-.12],[0,3.16,-.5],[0,3.16,-.95]],.13);cyl(g,dark,0,2.36,0,.18,.07,.18,16);disk(g,dark,0,3.16,-.72,.2,.06);const l=new T.PointLight(0xff9a4a,2.6,4.2);l.position.set(0,.9,1.1);g.add(l)}
 {const g=tell(wall(2.36),'wood','Firewood, in two piles. The two piles are exactly the same height.');two((s,c)=>{each(9,i=>{const r=i/4|0,x=s*.42+(i%4-1.5+r%2*.5)*.19;if(i<8||!r)rod(g,tone(0xa87a4c,rnd(.85,1.1)),[x,.1+r*.17,.08],[x,.1+r*.17,.62],.092)});box(g,c,s*.42,.62-.2,.36,.78,.03,.05)})}
 // Two windows just above the grass outside, and the light that comes in there.
 for(const a of [2.5,-2.5]){const g=wall(a);box(g,tone(stone,1.1),0,3.52,.0,1.5,.92,.1);const q=mesh(g,new T.PlaneGeometry(1.24,.66),0,0,3.52,.055);q.material=new T.MeshBasicMaterial({map:paint(c=>{const l=c.createLinearGradient(0,0,0,100);l.addColorStop(0,'#cfe6f2');l.addColorStop(1,'#f4f6e2');c.fillStyle=l;c.fillRect(0,0,100,100);c.strokeStyle='#5f8a3c';c.lineCap='round';for(let i=0;i<34;i++){const x=i*3.1,h=18+i*23%34;c.lineWidth=1.6+i%3*.5;c.beginPath();c.moveTo(x,102);c.quadraticCurveTo(x+(i%5-2)*2,100-h*.6,x+(i%7-3)*3.4,100-h);c.stroke()}},1.9)});for(const x of [-.31,0,.31])box(g,dark,x,3.52,.075,.035,.7,.04);box(g,tone(stone,1.02),0,3.08,.12,1.6,.1,.34)
  const beam=mesh(zone,new T.BufferGeometry([...at(R-.1,a-.11,3.85),...at(R-.1,a+.11,3.85),...at(2.1,a-.36,.02),...at(2.1,a+.36,.02)],[0,1,1,1,0,0,1,0],[0,1,2,1,3,2,0,2,1,1,2,3]),0,0,0,0);beam.material=shine;beam.castShadow=false;beam.raycast=()=>{}}
 // A workbench with two of everything.
 {const g=tell(wall(-1.62,R-.38),'wood','Two hammers, two saws, two spanners. One lot is worn on the left, the other one on the right.');box(g,oak,0,.86,0,2.3,.08,.66);box(g,tone(oak,.8),0,.3,0,2.1,.05,.5);both(s=>both(q=>box(g,wood,s*1.05,.43,q*.24,.1,.86,.1)));const b=group(g,0,1.62,-.34);box(b,0x5b4434,0,0,0,2.3,1.02,.05)
  two((s,c)=>{const x=s*.58;rod(b,c,[x-.36,-.3,.05],[x-.36,.16,.05],.022);box(b,steel,x-.36,.2,.05,.24,.09,.07);facets(b,steel,[[[x-.16,.3,.045],[x-.1,-.36,.045],[x+.04,-.3,.045]],[[x-.16,.3,.045],[x+.04,-.3,.045],[x-.02,.3,.045]]]);box(b,c,x-.09,.35,.05,.2,.13,.04);rod(b,steel,[x+.3,-.22,.05],[x+.3,.24,.05],.024);hoop(b,steel,x+.3,.31,.05,.065,.022,pi*1.6,14).rotation.z=2.2;hoop(b,c,x+.3,-.28,.05,.05,.02,pi*2,14)
   box(g,c,s*.9,.97,.12,.2,.14,.24);box(g,steel,s*.9,1.06,.12,.24,.05,.07)})
  cyl(g,0xb8432f,-.25,1.0,.05,.03,.2,.09,14);rod(g,0xb8432f,[-.25,1.08,.05],[-.08,1.18,.1],.009);const h=group(g,.22,.9,.06,.4);box(h,0xe8cfa0,0,.12,0,.24,.24,.18);facets(h,0x9c5a3a,[[[-.16,.24,.12],[.16,.24,.12],[0,.42,0]],[[.16,.24,.12],[.16,.24,-.12],[0,.42,0]],[[.16,.24,-.12],[-.16,.24,-.12],[0,.42,0]],[[-.16,.24,-.12],[-.16,.24,.12],[0,.42,0]]]);box(h,BLUE,-.06,.09,.092,.08,.15,.01)}
 // A bicycle for two that never got anywhere.
 {const g=tell(wall(-.78,R-.42),'metal','A tandem with a handlebar at each end. It has hardly been used.','Tandem');g.rotation.x=-.06;two((s,c)=>{const q=group(g,s*.8,.38,0);k.wheel(q,0,0,0,.36,steel);rod(g,c,[s*.8,.38,0],[s*.68,1.0,0],.024);rod(g,c,[s*.7,.86,0],[0,.36,0],.024);rod(g,c,[s*.8,.38,.03],[s*.22,.36,.03],.018);rod(g,c,[s*.22,.34,0],[s*.3,.88,0],.024);ball(g,dark,s*.33,.92,0,.13,.035,.075).userData.soft=true;rod(g,steel,[s*.68,1.02,-.24],[s*.68,1.02,.24],.018);both(e=>rod(g,dark,[s*.68,1.02,e*.24],[s*.58,1.02,e*.24],.026))});rod(g,dark,[-.24,.36,0],[.24,.36,0],.026);disk(g,gold,0,.36,.04,.09,.02)}
 // Two pegs, and jam for as long as it takes.
 {const g=tell(wall(.68),'cloth','One peg drips. The other one is warm.');box(g,wood,0,1.86,.03,1.5,.12,.05);two((s,c)=>{const q=group(g,s*.42,0,.17);rod(g,gold,[s*.42,1.86,.05],[s*.42,1.9,.2],.016);const b=cyl(q,s<0?BLUE:0xf3dfae,0,1.3,0,.1,.95,.27,18);b.scale.z=.5;b.userData.soft=true;both(e=>{rod(q,tone(s<0?BLUE:0xf3dfae,.9),[e*.09,1.7,0],[e*.27,1.1,.03],.06).userData.soft=true});if(s<0){ball(q,tone(BLUE,.8),0,1.92,.02,.15,.12,.13);cyl(q,tone(BLUE,.8),0,1.86,.02,.2,.02,.22,20)}else{cyl(q,0xf6e2ae,0,1.94,.02,.11,.12,.13,20);cyl(q,0xf6e2ae,0,1.88,.02,.25,.02,.25,24);cyl(q,0xe58a2e,0,1.905,.02,.135,.035,.137,20)}})}
 {const g=tell(wall(1.18),'glass','RHUBARB. THURSDAY. It says so on every single one.','Jam');each(3,j=>{box(g,oak,0,.8+j*.48,.16,1.5,.04,.3);each(6,i=>{const x=(i-2.5)*.235,c=[0xc2473a,0xd8662f,0xa83a4a][(i+j)%3];if(rnd()<.12)return;cyl(g,c,x,.92+j*.48,.17,.075,.2,.075,14);cyl(g,i<3?BLUE:YELLOW,x,1.035+j*.48,.17,.082,.03,.088,14).userData.soft=true;box(g,0xfdf6e2,x,.91+j*.48,.246,.08,.07,.006)})});both(s=>box(g,wood,s*.77,1.24,.16,.05,1.24,.32))}
 // Socks. They hang as far apart as the line allows.
 {const g=tell(group(zone),'cloth','One pair of blue socks and one pair of yellow ones, as far apart as the line allows.');const p=u=>[...at(4.7,-1.95-u*.95,2.62-.34*sin(pi*u))],q=[];each(9,i=>q.push(p(i/8)));k.tube(g,0xe6d9b8,q,.008);for(const [u,c] of [[.1,BLUE],[.19,BLUE],[.81,YELLOW],[.9,YELLOW]]){const [x,y,z]=p(u),o=group(g,x,y,z,-1.95-u*.95+pi);box(o,c,0,-.17,0,.1,.32,.03).userData.soft=true;box(o,c,.05,-.33,0,.2,.1,.03).userData.soft=true;box(o,tone(c,1.25),0,-.03,.002,.102,.05,.032).userData.soft=true;box(o,oak,0,.01,.0,.025,.07,.05)}}
 // They have both counted the Thursdays.
 for(const [a,u,c] of [[2.93,0,'#e8f0f6'],[-2.93,1,'#fbeec0']]){const g=tell(wall(a),'stone','Somebody has counted the Thursdays. On the other side of the boiler somebody else has, and got the same.');const m=flat(g,0,1.75,.03,1.5,.9,x=>{x.clearRect(0,0,100,100);x.strokeStyle=c;x.lineCap='round';let n=0;for(let j=0;j<5;j++)for(let i=0;i<8;i++){if(j*8+i>36)return;const X=4+i*12.3,Y=6+j*19;x.lineWidth=.55;for(let q=0;q<4;q++){n++;x.beginPath();x.moveTo(X+q*2.1+n*7%3*.3,Y+n*5%3);x.lineTo(X+q*2.1-.4+u*.8,Y+12+n*3%3);x.stroke()}x.beginPath();x.moveTo(X-1.4,Y+(u?11:3));x.lineTo(X+8.2,Y+(u?3:10));x.stroke()}});m.material.transparent=true;m.castShadow=false}
 // A lamp on each side of the door, for whoever has to look at the machine. In between nothing hangs in front of the close look.
 {two((q,c)=>{const g=wall(q*-.3,R-.05);rod(g,dark,[0,3.0,.02],[0,3.14,.3],.018);mesh(g,new T.ConeGeometry(.17,.16,20),c,0,3.08,.32);ball(g,0xfff0c4,0,3.0,.32,.06)});const l=new T.PointLight(0xffd9a0,4.4,7.4);l.position.set(0,3.2,4.6);zone.add(l)}

 // What comes down when a wheel moves for the first time in seven years.
 const dust=[0,1].map(q=>{const g=group(zone);g.userData.own=true;g.visible=false;each(60,()=>{const a=rnd(0,2*pi),r=rnd()<.6?rnd(4.5,5):rnd(.5,4.4),s=rnd(.025,.07);box(g,[0xd9cdb4,0xb9a583,0x8f7a5c][rnd()*3|0],r*sin(a),rnd(4.7,4.9)+q*rnd(0,.8),r*cos(a),s,s*.6,s).rotation.set(rnd(0,3),rnd(0,3),0)});return g})
 const fall=t=>dust.forEach((g,i)=>{const u=max(0,t-i*.07);g.visible=t>0&&t<1&&u>0;g.position.y=-u*u*(9-i*2.5)})

 // ── How it moves ──
 // `steps` counts how far the ring has been turned since it was built, so that it always goes on the way it was sent.
 let steps=0,last=0,tipped=-9e9;const pivot=-.37
 const turned=by=>{steps+=by},tip=now=>{tipped=now}
 const stir=(now,{a,still,ease,done,shake=null})=>{
  const slow=still?1:1-exp(-min(220,now-last)/130),off4=((a[0]-steps)%4+4)%4,t=still?0:now/1000;last=now;if(off4)steps+=off4>2?off4-4:off4
  const to=steps*pi/2,u=ring.rotation.y=ease(ring.rotation.y,to,slow),there=abs(u-to)<.16,p=(now-tipped)/900,lean=!still&&p<1?sin(pi*p)**.7*2.1:0;crank.rotation.z=-u;pull.position.y=.44-(p<.5?.12*sin(pi*2*p):0)
  buckets.forEach((o,i)=>{
   const [x,,z]=at(RING,way(i)+u),b=a[i+1];o.g.position.set(x,2.3,z);o.b.rotation.x=lean;o.b.position.set(0,pivot*(1-cos(lean)),-pivot*sin(lean))
   if(there&&(!lean||p>.25)){o.cold=+(b>=10);o.level=ease(o.level,b%10/2,slow)}
   for(const [m,on] of [[o.water,!o.cold],[o.ice,o.cold]]){m.visible=!!on&&o.level>.02;m.scale.y=max(.01,o.level*.43)}
  })
  falls.forEach(([g,map],i)=>{const over=buckets.find((o,j)=>(j+a[0])%4===i),l=there&&!lean?1.26-over.level*.43:2.7;g.scale.y=l;if(i<3){map.repeat.set(1,l/[.52,.5,.8][i]);map.offset.set(i===2?t*.9:0,t*[2.3,.5,1.5][i]%1)}})
  shoes.forEach((g,i)=>{g.position.x=ease(g.position.x,done?i?.08:-.08:0)});lever.rotation.z=ease(lever.rotation.z,done?-1.25:0);W.rotation.y=shake??(done?-.035:0)
 }
 return {W,ring,buckets,falls,crank,pull,lever,shoes,desk,slope,spot,way,side,at,shell,stone,turned,tip,stir,fall}
}
