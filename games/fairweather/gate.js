// The mound: the clipped hedge round it, the gate with its four discs, the grating the house breathes through and the way down into the cellar.
import {tone} from '../common/joinery.js'
import {star,plate} from './signs.js'
import {spots} from './valley.js'
import {BLUE,YELLOW} from './meadow.js'
const {sin,cos,abs,min,max,hypot,atan2,sqrt,PI:pi}=Math,each=(n,f)=>{for(let i=0;i<n;i++)f(i)},both=f=>{f(-1);f(1)},mix=(a,b,t)=>a+(b-a)*t
// Round the house in a circle this wide. The gate stands in it at the angle FRONT, seen from the middle.
export const RING=9.3,[HX,HZ]=spots.house,FRONT=atan2(spots.gate[0]-HX,spots.gate[1]-HZ)
export const within=(x,z,r=RING)=>hypot(x-HX,z-HZ)<r

export function mound(k,zone,{says,flat,patches,rnd}){
 const {T,group,mesh,box,cyl,disk,ball,rod,hoop,facets,world,paint,parts,c:C}=k,{gold,dark,oak,wood,steel,navy}=C,{floor,ground,wild}=world

 // ── The hedge ──
 // `skin(u,v)` says where a point of its surface lies and which way it looks there. Inside it is dark, outside every leaf lies the way it was cut.
 const ink=c=>{const q=new T.Color(c);return [q.r,q.g,q.b]},unit=v=>{const l=hypot(...v)||1;return v.map(n=>n/l)}
 const clipped=(g,skin,nu,nv,long,loose=.25,inks=[0x2c4a30,0x5d8c49,0xb9d07a])=>{
  const p=[],n=[],c=[],index=[],late=[],cols=inks.map(ink),dot=(q,d,i)=>{p.push(...q);n.push(...d);c.push(...i);return p.length/3-1},a=max(2,nu/2|0),b=max(4,nv/2|0)
  for(let j=0;j<=b;j++)for(let i=0;i<=a;i++){const [q,d]=skin(i/a,j/b);dot(q.map((v,k)=>v-d[k]*.05),d,cols[0].map(v=>v*.8))}
  for(let j=0;j<b;j++)for(let i=0;i<a;i++){const o=j*(a+1)+i,l=o+a+1;index.push(o,l,o+1,o+1,l,l+1)}
  each(nv,j=>each(nu,i=>{
   const [q,d]=skin((i+rnd())/nu,(j+rnd())/nv),r=()=>rnd()-.5,t=unit([r(),r()-.45,r()]),o=t[0]*d[0]+t[1]*d[1]+t[2]*d[2],way=unit(t.map((v,k)=>v-d[k]*(o-loose*(.4+rnd())))),side=unit([way[1]*d[2]-way[2]*d[1],way[2]*d[0]-way[0]*d[2],way[0]*d[1]-way[1]*d[0]]),l=long*(.75+.5*rnd()),w=l*.3
   const lit=unit(d.map((v,k)=>v+way[k]*.3+r()*.5)),s=.25+.75*rnd()*(.55+.45*max(0,d[1])),col=cols[1].map((v,k)=>mix(v,cols[2][k],s*.7)),at=(e,f,h=0)=>q.map((v,k)=>v+way[k]*l*e+side[k]*w*f+d[k]*h),m=dot(at(-.4,0),lit,col.map(v=>v*.55));dot(at(.05,1,.012),lit,col);dot(at(.6,0,.02),lit,col.map(v=>v*1.2));dot(at(.05,-1,.012),lit,col);((i+j*3)%3?late:index).push(m,m+1,m+2,m,m+2,m+3)
  }))
  const s=new T.BufferGeometry(p,null,[...index,...late]);s.setAttribute('normal',new T.Float32BufferAttribute(n,3));s.setAttribute('color',new T.Float32BufferAttribute(c,3));s.green=true;s.late=late.length;mesh(g,s,0xffffff,0,0,0)
 }
 // Along a line of corners, by its length.
 const along=(l,t)=>{const d=l.slice(1).map((q,i)=>hypot(q[0]-l[i][0],q[1]-l[i][1]));let s=t*d.reduce((a,b)=>a+b),i=0;while(i<d.length-1&&s>d[i])s-=d[i++];const [a,b]=[l[i],l[i+1]],e=min(1,s/d[i]);return [mix(a[0],b[0],e),mix(a[1],b[1],e),(b[1]-a[1])/d[i],-(b[0]-a[0])/d[i]]}
 const cut=[[.33,-.5],[.36,.9],[.3,.98],[-.3,.98],[-.36,.9],[-.33,-.5]],W=1.26
 // One of them cut it with a ruler, the other one with affection, and he did not finish.
 const lengths={
  ruler:wild.form(g=>clipped(g,(u,v)=>{const [z,y,a,b]=along(cut,v);return [[(u-.5)*W,y,z],unit([0,b,a])]},11,24,.17)),
  cloud:wild.form(g=>clipped(g,(u,v)=>{const h=.62+.5*sqrt(max(0,sin(pi*u))),a=mix(-.95,.95,v)*pi*.62,x=(u-.5)*W,y=h*max(-.5,cos(a)),z=.45*sin(a)*(.8+.25*sin(pi*u));return [[x,y,z],unit([(u-.5)*.9,cos(a)*.9+.1,sin(a)])]},11,22,.18,.4)),
  rough:wild.form(g=>{clipped(g,(u,v)=>{const [z,y,a,b]=along(cut,v),h=y<.3?y:y*(1.14+.13*sin(u*9)+.1*sin(u*23+z*8));return [[(u-.5)*W,h,z*(1.12+.12*sin(u*14+y*5))],unit([0,b,a])]},11,22,.24,.85);each(9,i=>{const x=(i/8-.5)*1.1+rnd(-.05,.05),z=rnd(-.25,.25),h=rnd(1.2,1.62);rod(g,0x6d7f45,[x,.9,z],[x+rnd(-.06,.06),h,z+rnd(-.06,.06)],.009)})})
 }
 const step=1.17/RING,list={ruler:[],cloud:[],rough:[]},at=a=>[HX+sin(a)*RING,HZ+cos(a)*RING],GAP=.325,LADDER=FRONT+GAP+step*7.4
 for(let i=0;i*step<pi+step;i++)both(s=>{const a=FRONT+s*(GAP+step*(i+.5));if(s>0?a>pi+FRONT:a<FRONT-pi)return;const [x,z]=at(a),y=(ground(x,z)*2+ground(...at(a-step/2))+ground(...at(a+step/2)))/4;list[s<0?'ruler':a<LADDER?'cloud':'rough'].push([x,y-.04,z,a,1,s<0?1:rnd(.95,1.08),rnd(.92,1.08)])})
 for(const n in list){wild.strew(lengths[n],list[n],{cell:60,far:20});for(const [x,,z,a] of list[n]){const y=ground(x,z),c=cos(a)*W/2,s=sin(a)*W/2;floor.solid([[x-c,z+s],[x+c,z-s]],y-1,y+1.05,undefined,true)}}
 // On both sides of the gate it has been cut into something: an umbrella, and a hat for the sun.
 const turned=(list,n)=>(u,v)=>{const [r,y,a,b]=along(list,v),t=u*2*pi;return [[sin(t)*r,y,cos(t)*r],unit([-a*sin(t),-b,-a*cos(t)])]}
 const pair=wild.form(g=>{
  both(s=>{const p=group(g,s*2.62,0,0);clipped(p,turned([[.03,.84],[.3,.78],[.42,.5],[.4,.2],[.3,-.2]]),20,9,.17);rod(p,0x5a4632,[0,.6,0],[0,1.75,0],.045)
   if(s<0){clipped(p,turned([[.02,2.28],[.06,2.08],[.34,1.99],[.6,1.78],[.74,1.5],[.7,1.44],[.35,1.6],[.03,1.68]]),26,14,.16)}
   else{clipped(p,turned([[.02,2.06],[.28,2.04],[.37,1.95],[.38,1.62],[.62,1.53],[.8,1.5],[.78,1.42],[.4,1.44],[.03,1.46]]),26,16,.16);each(22,i=>{const a=i*2*pi/22;ball(p,YELLOW,.41*sin(a),1.68+.02*(i%2),.41*cos(a),.045)})}})
 })
 {const [x,z]=spots.gate;wild.strew(pair,[[x,ground(x,z)+.02,z,FRONT]],{far:20});both(s=>{const c=x+cos(FRONT)*s*2.62,d=z-sin(FRONT)*s*2.62,y=ground(c,d);floor.solid([0,1,2,3,4,5,6,7].map(i=>[c+.5*sin(i*pi/4),d+.5*cos(i*pi/4)]),y-1,y+1.9,undefined,true)})}
 {const [x,z]=at(LADDER),g=says(world.put(zone,x+sin(LADDER)*.62,z+cos(LADDER)*.62,LADDER),'wood','The shears are still open. So far he had got with the clouds, and then it was Thursday.','Ladder');both(s=>{rod(g,oak,[s*.24,0,.3],[s*.17,1.75,-.12],.026);rod(g,oak,[s*.22,0,-.42],[s*.17,1.72,-.14],.018)});each(5,i=>box(g,wood,0,.28+i*.32,.235-i*.076,.44-i*.025,.035,.09))
  const q=group(g,.02,1.77,-.1,.5);both(s=>{const b=group(q,0,.012,0,s*.32);box(b,steel,0,0,-.2,.028,.012,.34);cyl(b,YELLOW,0,0,.16,.018,.2,.02,8).rotation.x=pi/2});cyl(q,gold,0,.015,0,.022,.03,.022,10)}

 // ── The gate ──
 const G=world.put(zone,...spots.gate,FRONT);{const [x,z]=spots.gate;G.position.set(x-zone.position.x,ground(x,z)-zone.position.y,z-zone.position.z);G.rotation.y=FRONT}
 const stone=0xb9ab95;both(s=>{const g=group(G,s*1.87,0,0);for(const [w,h,y] of [[.52,.5,-.1],[.42,1.9,1.05],[.52,.1,2.03]])box(g,tone(stone,y<1?.92:1),0,y,0,w,h,w).userData.laid=y===1.05?3:0
  if(s<0){const l=[[.001,.42],[.05,.3],[.13,.14],[.12,.04],[.05,0]].map(([a,b])=>new T.Vector2(a,b));mesh(g,new T.LatheGeometry(l,16),BLUE,0,2.42,0)}else{ball(g,YELLOW,0,2.6,0,.13);each(8,i=>{const a=i*pi/4;rod(g,YELLOW,[.17*sin(a),2.6+.17*cos(a),0],[.24*sin(a),2.6+.24*cos(a),0],.018)})}})
 // The beam lies across, as it does everywhere in this house. Una had the words on it painted, and Ivo had his put below.
 const beam=group(G,0,2.23,0);box(beam,0x6b4129,0,0,0,4.5,.28,.26);both(s=>{box(beam,s<0?BLUE:YELLOW,s*2.36,0,0,.34,.3,.28);box(beam,gold,s*2.17,0,0,.05,.32,.3)})
 const brass='#d9a044',ink1='#3a2413',words=(c,s,x,y,n,color,style='600')=>{c.save();c.translate(x,y);c.scale(min(1,1/c.shape),min(1,c.shape));c.fillStyle=color;c.font=style+' '+n+'px Fraunces,Georgia,serif';c.fillText(s,0,0);c.restore()}
 flat(beam,0,0,.136,2.7,.21,c=>{c.fillStyle=brass;c.fillRect(0,0,100,100);words(c,'THE HOUSE AS IT STOOD.',37,54,62,ink1);words(c,'For observers.',82,54,56,ink1,'italic 500');for(const x of [1.6,98.4]){c.fillStyle='#8a5f22';c.beginPath();c.ellipse(x,50,.7,9,0,0,7);c.fill()}})
 {const s=says(group(beam,0,.42,.02),'wood','You duck. It was high enough all along.','Sign');box(s,navy,0,.09,0,1.72,.26,.05);box(s,0xf6ecd2,0,-.16,.012,.86,.2,.05);both(q=>rod(s,dark,[q*.7,-.3,-.02],[q*.7,.24,-.02],.022))
  flat(s,0,.09,.027,1.68,.23,c=>{c.fillStyle='#24476f';c.fillRect(0,0,100,100);words(c,'BEWARE OF THE BEAM.',50,54,56,'#fff6e0')});flat(s,0,-.16,.039,.83,.18,c=>{c.fillStyle='#f8efd6';c.fillRect(0,0,100,100);words(c,'Duck.',50,52,66,'#a8541e','italic 600')})}
 // Two leaves, a blue one and a yellow one, with two days on each.
 const face=paint(c=>star(c,50,50,50)),ground4=paint(c=>plate(c)),days=paint(c=>{c.fillStyle=brass;c.fillRect(0,0,100,100);['Sunday','Monday','Tuesday','Wednesday'].forEach((s,i)=>{c.save();c.translate(50,12.5+i*25);c.scale(.25,1);c.fillStyle=ink1;c.font='600 '+(i>2?17:18)+'px Fraunces,Georgia,serif';c.fillText(s,0,1);c.restore()})},1)
 const S=.8,Y=1.04,discs=[],leaves=[-1,1].map(s=>{
  const l=group(G,s*1.64,0,.02),c=s<0?tone(BLUE,.86):tone(YELLOW,.94),w=1.62,m=-s*w/2;l.userData.own=true;l.userData.poke={sound:'wood',turn:0,words:''}
  for(const [x,y,a,b] of [[m,.16,w,.13],[m,1.5,w,.11],[-s*.05,.95,.1,1.7],[-s*(w-.05),.95,.1,1.7],[m,.86,.09,1.3]])box(l,c,x,y,0,a,b,.09);each(7,i=>{const x=-s*(.05+i*(w-.1)/6),h=1.8+.16*sin(i/6*pi/2+(s<0?0:0));if(i%6)rod(l,c,[x,1.5,0],[x,h,0],.024);ball(l,gold,x,h+.02,0,.038)})
  box(l,tone(c,.82),m,.96,-.02,w-.1,1,.03);both(q=>{for(const y of [.3,1.4])box(l,dark,-s*.12,y,.05,.24,.05,.02)})
  const own=[0,1].map(j=>(j-.5)*.81+m),quads=own.map(x=>[0,[x-S/2,Y-S/2,.052],[x+S/2,Y-S/2,.052],[x+S/2,Y+S/2,.052],[x-S/2,Y+S/2,.052]]);patches(l,ground4,1,1,quads)
  patches(l,days,1,4,own.map((x,j)=>[(s<0?0:2)+j,[x-.34,.41,.054],[x+.34,.41,.054],[x+.34,.58,.054],[x-.34,.58,.054]]))
  own.forEach((x,j)=>{const n=(s<0?0:2)+j,g=parts(l,'gate',n,x,Y,.07),d=group(g);d.userData.own=true;box(g,0xffffff,0,0,.01,S,S,.05).layers.set(1);cyl(d,0x9a6a2c,0,0,0,.318,.03,.325,40).rotation.x=pi/2;const f=mesh(d,new T.CircleGeometry(.31,48),0xffffff,0,0,.017);f.material=k.lit(face);disk(d,gold,0,0,.02,.032,.03);discs[n]=d})
  return l
 })
 const shut=()=>abs(leaves[0].rotation.y)<.3;{const c=cos(FRONT)*1.64,s=sin(FRONT)*1.64,[x,z]=spots.gate,y=ground(x,z);floor.solid([[x-c,z+s],[x+c,z-s]],y-1,y+1.9,shut,true)}
 // The postbox and the bell.
 {const g=says(group(G,-1.87,1.2,.24),'metal','It is full to the slot. “Not one of these has been answered,” says Mica.','Postbox');box(g,BLUE,0,0,.06,.3,.36,.14);box(g,tone(BLUE,.7),0,.2,.06,.34,.05,.2);box(g,dark,0,.1,.135,.2,.02,.01);each(4,i=>box(g,[0xfbf4e2,0xe6d3a8,0xf7e9c6,0xffffff][i],-.05+i*.03,.12+i*.004,.17,.13,.006,.11).rotation.set(.25,0,(i-1.5)*.16))}
 let rang=0
 {const g=says(group(G,1.87,1.35,.22),'bell',()=>{rang=performance.now();return 'It rings in the house, a long way in. Then it is quieter than before.'},'Bell');box(g,oak,0,0,.0,.2,.34,.04);k.bell(g,gold,0,.12,.13,.075);rod(g,gold,[0,.14,0],[0,.14,.14],.012);rod(g,0xd9c48e,[0,-.02,.13],[0,-.3,.13],.009);ball(g,0xc43f2b,0,-.33,.13,.028)}

 // ── Behind it ──
 // The house breathes out through a grating. A hat has been hanging in its breath for seven years.
 const [vx,vz,vy]=spots.shaft,V=world.put(zone,vx,vz),hat=group(V,0,1.45,0);V.position.y=vy-zone.position.y;says(V,'metal','Warm air comes up, and with it a smell of soup from the time before.','Grating')
 hoop(V,tone(stone,.9),0,.06,0,1.12,.12,pi*2,32).rotation.x=pi/2;cyl(V,0x1c1a1f,0,.045,0,1.05,.02,1.05,32);each(9,i=>{const x=(i-4)*.23,l=2*sqrt(max(.02,1.04-x*x));box(V,0x59626b,x,.1,0,.055,.05,l)});both(s=>box(V,0x59626b,0,.1,s*.42,1.96,.05,.06));hoop(V,0x59626b,0,.1,0,1.02,.04,pi*2,32).rotation.x=pi/2
 hat.userData.own=true;hat.userData.poke={sound:'cloth',turn:.1,words:'You push the hat down. It comes up again. It has done nothing else for seven years.',name:'Hat'};{const l=[[.001,.17],[.1,.175],[.135,.15],[.14,.02],[.2,-.005],[.255,.02],[.25,.006],[.2,-.02],[.13,-.005]].map(([a,b])=>new T.Vector2(a,b));mesh(hat,new T.LatheGeometry(l,24),0x4a5058,0,0,0).userData.soft=true;cyl(hat,0xc43f2b,0,.04,0,.142,.05,.144,24).userData.soft=true;const f=facets(hat,0xc43f2b,[[[.14,.05,-.02],[.13,.03,.02],[.42,.1,.0]],[[.13,.03,.02],[.14,.05,-.02],[.42,.1,0]]]);f.userData.soft=true}
 world.lifts.push({x:vx,z:vz,r:1.15,low:vy,top:24.5,on:false});const lift=world.lifts.at(-1)
 // A cellar with grass on its roof. The steps begin behind the door.
 const [cx,cz]=spots.cellar,turn=.62,K=world.put(zone,cx-sin(turn)*.6,cz-cos(turn)*.6,turn);K.position.y=spots.cellar[2]-zone.position.y
 for(const [x,w] of [[-.86,.42],[.86,.42]])box(K,stone,x,.85,-.3,w,2.3,1.9).userData.laid=3;box(K,stone,0,1.0,-1.1,1.6,2,.34).userData.laid=3;box(K,stone,0,2.0,.5,2.16,.36,.34).userData.laid=3
 {const m=k.vault(K,0x7d9a62,0,1.98,-.34,2.2,.5,2.44);m.rotation.set(0,0,pi/2);const l=k.vault(K,tone(stone,.86),0,1.95,.42,.36,.46,2.5);l.rotation.z=pi/2;l.rotation.y=pi/2}
 const door=k.door(K,1,0,.42,{wide:1.06,high:1.86,color:0x5b4a3c,frame:0x8a7a68,by:'cellar',when:D=>D.gate})
 return {G,discs,leaves,hat,lift,door,rung:()=>rang,cellar:K,shaft:V}
}
