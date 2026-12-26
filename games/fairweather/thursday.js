// The ending. The house turns again, the two of them come out, the river runs, the train is on time, and everybody sits down at one table.
// `act` says how far that has got: 0 not yet, 1 in front of the house, 2 at the hedge, 3 on the platform, 4 at the table, and there it stays.
import '../common/people.js'
import {plan} from '../common/figures.js'
import {stander} from '../common/acting.js'
import {umbrella,line,habits,creeper} from './folk.js'
import {seats,notice} from './meadow.js'
import {HX,HZ} from './gate.js'
const {sin,cos,min,max,atan2,asin,tan,hypot,PI:pi}=Math,FACE=7,END=4,PLATFORM=7.17
const soft=(t,a=0,b=1)=>{const e=min(1,max(0,(t-a)/(b-a)));return e*e*(3-2*e)},mix=(a,b,t)=>a+(b-a)*t
// What everybody has to say for themselves afterwards.
const lines={
 tilda:['“Two hundred steps,” says Tilda. “Gerald counted them as well. He got more.”','“He has a saucer of his own,” says Tilda. “He has been very good about the lettuce.”'],
 bruno:['“Nobody move,” says Bruno. “It is all one piece.”','“I thought it was for one person,” says Bruno. “It got away from me a bit.”'],
 signe:['“It is very quiet,” says Signe. “I keep leaning against nothing.”','“You have to come up,” says Signe. “All of you. One at a time, because of the ladder.”'],
 otis:['“Nineteen spoons,” says Otis. “They were with the cones. I never knew what they were for.”','“I told everybody it would be lovely,” says Otis. “I have been saying it for seven years.”'],
 una:['“I am holding this over you and not over him,” says Una. “He wanted sun.”','“It was a perfectly good forecast,” says Una. “It was only early.”'],
 ivo:['“She is holding it at the wrong angle,” says Ivo. “I have not said anything. I am only telling you.”','“We ought to do Friday as well,” says Ivo. “While we are at it.”'],
 wilf:['“I came for the pumpkin,” says Wilf. “The train was extra.”','“There is always room for soup,” says Wilf. He has brought soup.'],
 rosa:['“I’m usually right,” says Rosa. “I’ll keep it up a while longer.”','“It said to bring something to sit on,” says Rosa. “I brought the timetable. It is quite thick.”'],
 edda:['“The forks are in order,” says Edda. “I went round before anybody sat down.”','“He has two forks and no knife,” says Edda. “He thinks I haven’t noticed.”'],
 nils:['“I had a knife,” says Nils. “I put it somewhere safe.”','“I could mend that gramophone,” says Nils. “It isn’t broken. I could mend it anyway.”'],
 ines:['“I make it fourteen,” says Ines. “I counted the bird.”','“Nobody has to go home yet,” says Ines. “I have asked the train.”'],
 otto:['“I can see under the table,” says Otto. “There are nine left shoes.”','“The slug winked,” says Otto.']
}

export function thursday(k,zone,{field,home}){
 const {T,world,group,box,cyl,ball,rod,c:C}=k,V=T.Vector3,o=zone.position,table=field.table,{x:TX,y:TY,z:TZ}=table.position,own=g=>{g.userData.own=true;return g}
 const cast=Object.fromEntries(Object.entries(lines).map(([n,l])=>{
  const g=own(group(zone)),name=n[0].toUpperCase()+n.slice(1),high=n==='otto'?.9:1.4;let i=0;g.visible=false;cyl(g,0xffffff,0,high/2+.05,0,.2,high,.25,10)
  const f=k.embody(g,n,stander);g.userData.who=name;g.userData.poke={sound:'cloth',turn:0,words:()=>l[i++%2],name,who:g};k.people.push(g);return [n,{g,f}]
 })),{una,ivo,rosa,tilda,bruno,signe,otis,otto,nils}=cast

 // ── What they hold ──
 const shelter=(f,colour,y)=>{const g=new T.Group;f.on('chest').add(g);g.position.set(-.16,y,.2);g.rotation.set(-.08,0,-.1);umbrella(k,g,{colour,open:true,duck:false});return on=>{g.visible=on;f.rest=on?{armR:[-.02,.39,-.08],foreR:[-2.03,.03,0],handR:[-.01,0,-.16]}:{}}}
 const over={una:shelter(una.f,'blue',.9),rosa:shelter(rosa.f,'red',1.02),nils:shelter(nils.f,'green',1.08)},offer=habits.una(k,una.f,{colour:'red'}),knit=habits.bruno(k,bruno.f)
 {const h=otis.f.on('handR'),[x,y,z]=h.position.toArray().map(v=>-v),g=group(h,x,y,z);for(let i=0;i<5;i++){const a=(i-2)*.2;rod(g,C.steel,[0,-.05,.01],[.2*sin(a),-.05-.2*cos(a),.02],.006);ball(g,C.steel,.23*sin(a),-.05-.23*cos(a),.02,.022,.034,.01)}}
 // The table as it is that evening: a slug on a saucer, two umbrellas that lean against their chairs, a scarf round all of them, and the card.
 const evening=own(group(table));evening.visible=false
 {const s=group(evening,seats[0][1]+.36,.84,-.5,.6);cyl(s,0xfbf8ef,0,-.012,0,.11,.016,.07,18);cyl(s,0x7fae4c,.02,0,.01,.05,.012,.06,7);k.embody(own(group(s,0,.004,0)),'slug0',creeper)
  for(const [n,colour] of [['Wilf','blue'],['Edda','purple']]){const {x,z}=field.place[n][0].position,g=own(group(evening,x+.42,0,z+.1));g.rotation.z=.16;umbrella(k,g,{colour})}
  const wrap=line(k,own(group(evening)),{scarf:true}),ring=[[5.05,1.1,.1],[4.5,.96,.95],[3.3,.92,1.45],[2.75,.96,1.66],[2.35,1,1.86],[1.95,.94,1.68],[1.65,.98,1.44],[.8,.86,1.5],[0,.98,1.42],[-.8,.84,1.5],[-1.65,1,1.4],[-2.5,.86,1.5],[-3.3,1,1.42],[-4.4,.9,1.1],[-4.95,.84,0],[-4.4,.9,-1.1],[-3.3,.98,-1.42],[-2.5,.86,-1.5],[-1.65,1.04,-1.46],[-.8,.86,-1.5],[0,.94,-1.4],[.8,.84,-1.48],[1.65,.94,-1.4],[2.5,.84,-1.5],[3.3,1,-1.42],[4.5,.96,-.95],[5.05,1.1,-.1]];wrap.through(ring)
  for(const s of [-1,1]){const q=group(evening,5.08,1.08,s*.05);ball(q,0xb8432f,0,0,0,.07,.06,.06).userData.soft=true;box(q,s<0?0xb8432f:0xe8c06a,.03,-.2,s*.05,.05,.36,.13).userData.soft=true}
  const c=group(evening,.82,.93,-.3);c.rotation.x=-.2;box(c,0xfdf8e8,0,.2,0,.62,.4,.014);field.flat(c,0,.2,.009,.6,.38,x=>{x.fillStyle='#fdf8e8';x.fillRect(0,0,100,100);x.strokeStyle='#c49a4a';x.lineWidth=1.4;x.strokeRect(2.4,3.6,95.2,92.8);notice(x,'THURSDAY',21,'#24364a','700',50,22);notice(x,'Rain and sun.',13,'#3a2f28','600',50,43);notice(x,'Bring something to sit on.',11,'#3a2f28','600',50,58);notice(x,'Una',17,'#24507f','italic 600',30,81);notice(x,'Ivo',17,'#b8461a','italic 600',70,81)});box(c,0x8a6a45,0,.0,-.03,.05,.26,.04);cyl(c,0x8a6a45,0,-.11,-.03,.1,.03,.12,16)}

 // ── Where they are ──
 const put=({g,f},x,y,z,a)=>{g.position.set(x-o.x,y-o.y,z-o.z);g.rotation.y=a;f.sits=undefined;g.visible=true}
 const sit=(n,chair,turn=0,up=0)=>{const {g,f}=cast[n],c=field.place[chair][0],h=seats.find(s=>s[0]===chair)[3],a=c.rotation.y+turn;g.position.set(TX+c.position.x+.05*sin(a),TY+h+.06-plan[n].hip+up,TZ+c.position.z+.05*cos(a));g.rotation.y=a;f.sits=.08;f.lap=1.25;g.visible=true}
 const land=(who,x,z,a)=>put(who,x,world.ground(x,z),z,a),berth=[['rosa',.7,-1.4,35.85,-2.88],['otto',.745,-.85,34.8,-.48],['wilf',.79,-3.3,35,1.28],['ines',.83,-4.2,36.2,1.7],['edda',.87,-1.95,36.45,3],['nils',.9,-.15,36.65,-2.14]]
 const stage=n=>{
  for(const {g,f} of Object.values(cast)){g.visible=false;f.sits=undefined;f.waves=false}
  for(const f of [...Object.values(over),offer,knit])f(false);evening.visible=n>=END;tilda.f.bones.gerald.scale.setScalar(n>=END?.001:1)
  if(n===2)land(tilda,-3.7,-9.2,-.75)
  if(n===3){put(una,-1.7,PLATFORM,34.75,.27);offer(true)}
  if(n>=END){
   knit(true);for(const c of 'Tilda Una Ivo Signe Rosa Edda Nils Wilf'.split(' '))sit(c.toLowerCase(),c,{Nils:-.75,Edda:.75,Rosa:-.35,Wilf:.5}[c]);sit('bruno','Bruno',0,.17);bruno.f.sits=.2;bruno.f.lap=1.46;sit('otto','Pip');signe.f.change('calm')
   put(otis,TX+o.x+2.35,TY+o.y,TZ+o.z+1.6,-1.75);put(cast.ines,TX+o.x-5.1,TY+o.y,TZ+o.z+.55,1.25);otis.f.waves=otto.f.waves=true;over.una(true);over.nils(true);over.rosa(true)
  }
 }

 // ── The films ──
 // The camera goes from place to place and looks where it is told. On a tall screen it stands where it stood and opens its lens.
 const from=(c,t,lens)=>{const tall=max(1,innerHeight/innerWidth*1.08),l=tall>1?min(78,lens*1.4):lens,d=hypot(c[0]-t[0],c[1]-t[1],c[2]-t[2]);return [...t,atan2(c[0]-t[0],c[2]-t[2]),asin((c[1]-t[1])/d),2*d*tan(l*pi/360)/tall,l]}
 const sweep=(...keys)=>t=>{const i=max(1,keys.findIndex(q=>q[0]>=t)),[a,c,d,l]=keys[i-1],[b,e,f,m]=keys[i],u=soft(t,a,b);return from(c.map((v,j)=>mix(v,e[j],u)),d.map((v,j)=>mix(v,f[j],u)),mix(l,m,u))}
 const cues=list=>{let was=-1;return t=>{if(t<1)for(const [when,f] of list)if(when>was&&when<=t)f();was=t}}
 let act=-1,clock=1,staged=-1,faced=null,calm=0,handed=null
 // A point in front of the two doors, once the house has turned. The hut over the cellar stands straight in front of it, so one looks from the side.
 const front=home.front.position,porch=(x,y,z)=>{const a=FACE*pi/4,X=front.x+x,Z=front.z+z;return [HX+X*cos(a)+Z*sin(a),world.house.position.y+front.y+y,HZ-X*sin(a)+Z*cos(a)]},door=porch(0,1.6,.8),look=(at,yaw,tilt,size,wide)=>[zone,at[0]-o.x,at[1]-o.y,at[2]-o.z,yaw,tilt,size,wide]
 const middle=[TX+o.x,TY+o.y,TZ+o.z],by=(x,y,z)=>[middle[0]+x,middle[1]+y,middle[2]+z]
 const film=(id,beep)=>{
  const low=(f,d,at=0,v=.07)=>beep(f,d,at,v),turnTo=h=>{if(faced!==h){faced=h;world.turn(h)}}
  if(id==='thursday'){
   const hear=cues([[.07,()=>{low(62,2.4,0,.09);low(78,2,.2,.07);low(93,1.6,.6,.05)}],[.2,()=>{low(70,2.2,0,.08);low(55,2,.4,.08)}],[.36,()=>{low(196,.3);low(247,.3,.12)}],...home.leaves.map((_,i)=>[.5+i*.36/home.leaves.length,()=>beep(420+i%5*46,.07,0,.035)]),[.93,()=>[523,659,784,988].forEach((f,i)=>beep(f,1.1,i*.14,.035))]]),fly=sweep([0,[-10.5,5.2,5.6],[-1.5,8.6,-20],50],[.4,[-10.4,7.8,-3.6],[-.8,9.6,-20],52],[.78,[-11.8,8.9,-11.2],[-1.2,9.7,-19],56],[1,[door[0]-5.2,door[1]+.7,door[2]+2],[door[0],door[1]-.1,door[2]],44])
   return {time:12000,fly,draw(t){act=1;clock=t;hear(t);if(t>=.08)turnTo(FACE)}}
  }
  if(id==='river'){const hear=cues([...Array(26)].map((_,i)=>[.1+i*.033,()=>{beep(300+i*97%420,.16,0,.012+i*.0008);beep(180+i*61%160,.2,.05,.014)}])),fly=sweep([0,[-10,11.6,-58],[-2,4,-49],52],[.55,[2,9.6,-46.5],[14,2.4,-37],54],[1,[15,8.6,-39],[29,1.2,-29.8],54]);return {time:6500,fly,draw(t){act=2;clock=t;hear(t);if(t>.05)world.river=true}}}
  if(id==='train'){const w=k.who.train,puff=[...Array(18)].map((_,i)=>[.62*(1-(1-i/18)**1.6),()=>{beep(92+i%2*14,.08,0,.05);beep(330,.03,.02,.012)}]),hear=cues([...puff,[.03,()=>{beep(587,.5,0,.05);beep(740,.5,0,.04)}],[.68,()=>{low(392,.12);low(294,.16,.08)}],[.9,()=>beep(880,.2,0,.03)]]),fly=sweep([0,[4.7,8.8,35.7],[-9,8.7,36.4],50],[.6,[4.7,8.75,35.7],[-3,8.4,36.1],50],[1,[3.5,8.55,36.2],[-1.5,8.1,35.5],48]);return {time:8500,fly,draw(t){act=3;clock=t;hear(t);w?.put(t<1?-52*(1-min(1,t/.62))**2:0);w?.open(soft(t,.64,.7))}}}
  if(id==='picnic'){const hear=cues([[.06,()=>[392,494,587].forEach((f,i)=>beep(f,.5,i*.2,.03))],...[.3,.42,.5,.63].map((t,i)=>[t,()=>beep(1560+i*210,.1,0,.022)]),[.8,()=>[523,659,784,1047].forEach((f,i)=>beep(f,1.2,i*.16,.035))]]),fly=sweep([0,by(-6.6,2,3.2),by(-2.6,.95,-.3),44],[.45,by(-.4,2.2,4),by(.4,.95,-.5),46],[.7,by(.9,2.5,5.6),by(1.5,.95,-.3),46],[1,by(-4.2,2.9,12.6),by(.2,1.5,-.4),48]);k.pip.put(world.floor,middle[0]-.62,middle[2]-1.72,0);k.pip.behind();return {time:9000,fly,draw(t){act=END;clock=t;hear(t)}}}
 }
 const looks={
  corner:look(door,-1.2,.1,3,2.6),hedge:look([-3.7,world.ground(-3.7,-9.2)+.85,-9.2],-.6,.1,2.4,3.4),platform:look([-1.55,PLATFORM+1,35.55],1.42,.07,2.6,2.6),party:look(by(.3,.95,-.2),-.3,.24,3.4,10.4),card:look(by(.82,1.17,-.35),-.12,.13,1.2,2)
 }

 // ── In every picture ──
 const p=new V,today=()=>(new Date().getDay()+6)%7
 const stir=(now,{D,still,show,busy,week})=>{
  if(act<0&&!show)act=D.both?END:0;if(act<1)return
  if(act!==staged)stage(staged=act);const t=clock,ran=act>1,open=ran?1:soft(t,.4,.54),n=home.leaves.length;let left=0
  // The shutters open one after the other, and then they are one piece again.
  home.leaves.forEach(([l,a],i)=>{const u=ran?1:soft(t,.5+i*.36/n,.58+i*.36/n);l.rotation.y=a*u;if(u<1)left++});home.shut.visible=false;home.open.visible=!left;for(const [l] of home.leaves)l.visible=!!left
  for(const [l,s] of home.doors)l.rotation.y=s*1.9*open
  if(act<3){const out=ran?1:soft(t,.5,.66),face=world.house.rotation.y;for(const [who,s] of [[una,-1],[ivo,1]]){home.front.localToWorld(p.set(s*(.62-.2*out),.87,-.12+.95*out));put(who,p.x,p.y,p.z,face-s*.75*soft(t,.8,.95)*(ran?0:1)-(ran?s*.75:0));who.g.visible=open>.2}}
  if(act===3){for(const [n,a,x,z,yaw] of berth){const u=soft(t,a,a+.1);put(cast[n],mix(-.99,x,u),PLATFORM+.12*(1-u),mix(37,z,u),u<1?atan2(x+.99,z-37):yaw);cast[n].g.visible=t>a}const has=t>.92;if(handed!==has){handed=has;offer(!has);over.rosa(has)}}else handed=null
  // Whoever has come to the table is not at home.
  for(const n of act>=END?['tilda','bruno','signe','otis']:act===2?['tilda']:[]){const w=k.who[n],g=w?.host||w;if(g?.position)g.visible=false}
  if(act>=2&&!world.river)world.river=true
  if(act>=END){field.disc.rotation.y=still?0:now*.0024
   // Once the story is told, the weather goes by the week that was written, and by the real day.
   calm=show||busy?0:calm+1;const h=week?.[today()]??FACE;if(calm>3&&faced!==h){faced=h;world.turn(h)}}
 }
 return {film,looks,stir,get act(){return act},cast}
}
