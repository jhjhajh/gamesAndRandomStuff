// The meadow: a table that has been laid for seven years, and the mound with its hedge and the gate. Whatever the neighbours send comes to a stop here.
import {tone} from '../common/joinery.js'
import {spots} from './valley.js'
const {sin,cos,abs,PI:pi}=Math,each=(n,f)=>{for(let i=0;i<n;i++)f(i)},both=f=>{f(-1);f(1)}
export const BLUE=0x2c62a6,YELLOW=0xf0b32c
// Who sits where. The table lies along x, and its east end is the head. Name, where along the table, which side, how high the seat is, and what a look at the card says.
export const seats=[
 ['Tilda',-3.3,-1,.42,'Tilda. There is a second saucer beside her plate, for somebody very small.'],['Bruno',-1.65,-1,.44,'Bruno. He gets the wide one. It creaks already.'],
 ['Una',0,-1,.46,'Una. The card is in Ivo’s handwriting.'],['Ivo',1.65,-1,.46,'Ivo. The card is in Una’s handwriting.'],['Signe',3.3,-1,.44,'Signe. Hers is tied to a peg.'],
 ['Nils',-3.3,1,.45,'Nils. He has two forks and no knife. He will say he lost it.'],['Edda',-1.65,1,.5,'Edda. Her fork is exactly as far from the edge as her knife.'],['Wilf',0,1,.44,'Wilf. The largest plate.'],
 ['Rosa',1.65,1,.46,'Rosa. Her chair faces the station.'],['Otis',3.3,1,.44,'Otis. A knife and a fork. There is not one spoon on this table.'],['Pip',4.7,0,.62,'Your name, on the smallest chair. It was the right size once.']
]
const [TX,TZ]=spots.table

export function meadow(k,zone){
 const {T,group,mesh,box,cyl,disk,ball,rod,hoop,facets,quad,plants,world,paint,c:C}=k,{gold,dark,oak,wood,steel}=C
 let seed=11;const rnd=(a=0,b=1)=>a+(b-a)*(seed=seed*16807%2147483647)/2147483647
 // Something that answers a poke and stays where it is.
 const says=(g,sound,words,name)=>{g.userData.poke={sound,turn:0,words,...name&&{name}};return g}
 const lit=f=>k.lit(paint(f)),flat=(p,x,y,z,w,h,f,shape=w/h)=>{const m=mesh(p,new T.PlaneGeometry(w,h),0,x,y,z);m.material=k.lit(paint(f,shape));return m}
 // Several pictures out of one, `cols` in a row. Each is laid between four corners: bottom left, bottom right, top right, top left.
 const patches=(p,texture,cols,rows,list)=>{const at=[],uv=[],index=[];list.forEach(([n,...q],i)=>{const u=n%cols/cols,v=1-(n/cols|0)/rows;at.push(...q.flat());uv.push(u,v-1/rows,u+1/cols,v-1/rows,u+1/cols,v,u,v);index.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});const m=mesh(p,new T.BufferGeometry(at,uv,index),0,0,0,0);m.material=k.lit(texture);return m}

 // ── The table ──
 const top=.8,L=4.2,D=.66,stage={},table=world.put(zone,TX,TZ);table.name='table'
 for(const x of [-3.2,0,3.2])both(s=>{rod(table,oak,[x,0,s*.42],[x,top-.06,-s*.42],.045);rod(table,oak,[x-.02,top-.1,s*.5],[x+.02,top-.1,-s*.5],.04)});rod(table,oak,[-3.2,.38,0],[3.2,.38,0],.035);each(3,i=>box(table,tone(oak,.9+i*.07),0,top-.03,(i-1)*.42,L*2-.1,.05,.4))
 // The cloth lies in the folds it had in the cupboard, and its edges hang down in waves. One half has a blue hem, the other a yellow one.
 const white=0xf4f1e6,sheet=(p,n,m,f,c=white)=>{const at=[],index=[];each(m+1,j=>each(n+1,i=>{at.push(...f(i/n,j/m));if(i<n&&j<m){const o=j*(n+1)+i,l=o+n+1;index.push(o,l,o+1,o+1,l,l+1)}}));const g=mesh(p,new T.BufferGeometry(at,null,index),c,0,0,0);g.userData.soft=true;return g}
 sheet(table,48,6,(u,v)=>{const x=(u*2-1)*L,z=(v*2-1)*D;return [x,top+.006-.004*abs(sin(x*2.2))**.3+.002*sin(z*9),z]})
 const hems=[],hem=(w,far,angle)=>{
  const g=group(table,0,top,0,angle),h=group(g,0,0,far),fold=(x,t)=>.02+t*(.05+.055*sin(x*6.3+far)+.03*sin(x*14.7)),drop=x=>.36+.03*sin(x*3.1)+.012*sin(x*12.4);h.userData.own=true
  sheet(h,w*14|0,5,(u,t)=>{const x=(u*2-1)*w;return [x,.004-drop(x)*t,fold(x,t)]});for(const [y,c] of [[.05,0],[.1,1]])each(2,s=>sheet(h,w*7|0,1,(u,t)=>{const x=(s?u:u-1)*w,d=1-(y+t*(c?.012:.03))/drop(x);return [x,.004-drop(x)*d,fold(x,d)+.004]},(s^(cos(angle)<0)^(abs(sin(angle))>.5&&sin(angle)>0))?YELLOW:BLUE));hems.push([h,far])
 }
 hem(L,D,0);hem(L,D,pi);hem(D,L,pi/2);hem(D,L,-pi/2)

 // Eleven chairs, and no two of them from the same room.
 const legs=(g,c,w,d,h,r=.022,out=.03)=>both(a=>both(b=>rod(g,c,[a*(w/2+out),0,b*(d/2+out)],[a*(w/2-.02),h,b*(d/2-.02)],r)))
 // A straight one with rungs, once blue and once yellow: the two that do match.
 const ladder=(g,c,h)=>{legs(g,c,.44,.42,h,.024,.005);for(const s of [-1,1])rod(g,c,[s*.2,h,-.2],[s*.2,h+.62,-.27],.024);each(3,i=>box(g,c,0,h+.2+i*.17,-.222-i*.02,.38,.075,.022));box(g,0xd9b77a,0,h-.01,0,.46,.05,.44);each(5,i=>box(g,0xb98f52,(i-2)*.085,h+.017,0,.012,.008,.42));both(s=>rod(g,c,[s*.21,h*.4,-.2],[s*.21,h*.4,.2],.014))}
 const chairs={
  Tilda(g,h){box(g,0x8a6a45,0,h/2,0,.5,h-.02,.42);both(s=>each(3,i=>box(g,tone(0xb58c5a,.9+i*.08),0,.07+i*.13,s*.215,.52,.1,.02)));both(s=>both(q=>box(g,0x9b7448,s*.25,h/2,q*.2,.05,h,.05)));ball(g,0x6f8f47,0,h+.01,0,.24,.055,.2).userData.soft=true},
  Bruno(g,h){const c=0x7a4a3c;legs(g,wood,.6,.5,.2,.04);box(g,c,0,.27,0,.78,.16,.64);ball(g,tone(c,1.2),0,h-.05,.04,.33,.1,.29).userData.soft=true;box(g,c,0,h+.24,-.29,.74,.66,.14).rotation.x=-.12;both(s=>{box(g,c,s*.4,h+.02,.0,.13,.36,.6);const m=cyl(g,tone(c,1.15),s*.4,h+.2,0,.085,.62,.085,12);m.rotation.x=pi/2;m.userData.soft=true});each(7,i=>{const y=h+.56-i*.085;box(g,[0xd8b23c,0xb8432f,0x3f7f86,0xe8dcc0][i%4],-.12,y,-.2+.012*i,.42,.09,.02).userData.soft=true})},
  Una:(g,h)=>ladder(g,0x2f5f96,h),Ivo:(g,h)=>ladder(g,0xe2a92f,h),
  Signe(g,h){const c=0xc9ced0;both(s=>{rod(g,c,[s*.21,0,.24],[s*.2,h+.5,-.26],.016);rod(g,c,[s*.19,0,-.26],[s*.18,h,.18],.016)});box(g,0xc43f2b,0,h,0,.4,.018,.38).userData.soft=true;box(g,0xc43f2b,0,h+.38,-.2,.4,.17,.018).rotation.x=-.4;rod(g,0xd9c48e,[.2,.12,.2],[.52,.05,-.36],.009);rod(g,0xd9c48e,[.52,.09,-.36],[.52,-.02,-.36],.02)},
  Nils(g,h){const m=mesh(g,new T.LatheGeometry([[.2,0],[.245,.12],[.255,.22],[.245,.33],[.2,.43],[0,.43]].map(([a,b])=>new T.Vector2(a,b)),14),wood,0,0,0);m.scale.y=h/.44;for(const y of [.07,.36])cyl(g,steel,0,y,0,.243,.035,.243,16);each(3,i=>hoop(g,0xd9c48e,0,h+.01+i*.018,0,.15-i*.045,.017,pi*2,18).rotation.x=pi/2)},
  Edda(g,h){each(3,i=>{const a=i*2.1+.5;rod(g,dark,[.26*sin(a),0,.26*cos(a)],[.12*sin(a),h,.12*cos(a)],.022)});hoop(g,dark,0,.2,0,.2,.012,pi*2,16).rotation.x=pi/2;cyl(g,0x6d4b86,0,h,0,.2,.06,.19,20);cyl(g,gold,0,h-.03,0,.203,.014,.203,20)},
  Wilf(g,h){legs(g,0xb98f52,.46,.42,h,.024);each(4,i=>hoop(g,i%2?0xd3ab6a:0xc49a58,0,h-.02+i*.012,0,.25,.02,pi*2,18).rotation.x=pi/2);each(9,i=>{const a=pi/2+(i-4)*.33;rod(g,0xc49a58,[.24*cos(a),h,-.24*sin(a)],[.3*cos(a),h+.42,-.3*sin(a)],.011)});const m=hoop(g,0xb98f52,0,h+.42,0,.3,.022,pi*1.05,18);m.rotation.set(-pi/2,0,-.08);ball(g,0xf0e6d2,0,h+.03,.02,.21,.06,.19).userData.soft=true},
  Rosa(g,h){legs(g,0x6a2f24,.42,.4,h,.022,.02);box(g,0x6a2f24,0,h-.04,0,.46,.06,.44);ball(g,C.red,0,h,.01,.21,.05,.2).userData.soft=true;const b=group(g,0,h+.42,-.24);b.rotation.x=-.1;disk(b,0x6a2f24,0,0,0,.235,.05).scale.z=1.15;disk(b,C.red,0,0,.012,.19,.05).scale.z=1.15;both(s=>rod(g,0x6a2f24,[s*.17,h-.02,-.2],[s*.13,h+.2,-.225],.02))},
  Otis(g,h){both(s=>{rod(g,oak,[s*.25,0,.22],[s*.25,h+.12,-.22],.018);rod(g,oak,[s*.25,0,-.22],[s*.25,h+.12,.22],.018);rod(g,oak,[s*.25,h+.1,-.22],[s*.25,h+.56,-.24],.018);box(g,oak,s*.25,h+.18,0,.06,.025,.5)});each(5,i=>{const c=i%2?0xfaf4e4:0x2f8fa0;box(g,c,(i-2)*.096,h-.01,0,.096,.016,.44).userData.soft=true;box(g,c,(i-2)*.096,h+.43,-.235,.096,.22,.016).userData.soft=true})},
  // The one that Pip had fitted into: high, with a bar in front.
  Pip(g,h){both(a=>both(b=>rod(g,0xe8c98a,[a*.2,0,b*.19],[a*.13,h+(b<0?.36:.17),b*.12],.017)));box(g,0xe8c98a,0,h,0,.29,.03,.27);box(g,0xf0b32c,0,h+.3,-.13,.27,.1,.02);rod(g,0xe8c98a,[-.14,h+.16,.13],[.14,h+.16,.13],.016);box(g,0xe8c98a,0,.24,.15,.3,.02,.09);ball(g,0xf0b32c,0,h+.17,.14,.035)}
 },place={}
 const cards=paint(c=>{c.fillStyle='#fbf6e6';c.fillRect(0,0,100,100);seats.forEach(([s],i)=>{c.save();c.translate(i%3*33.33+16.7,(i/3|0)*25+12.5);c.scale(1/c.shape,1);c.font='italic 600 '+(s.length>4?12:14)+'px Fraunces,Georgia,serif';c.fillStyle=[1,3].includes(i)?'#b8461a':'#24507f';c.fillText(s,0,1);c.restore()})},1.5),cardAt=[]
 const down=group(table),up=group(table);down.userData.own=up.userData.own=true;up.visible=false
 seats.forEach(([name,x,s,h,words],i)=>{
  const head=!s,g=group(table,x,0,head?0:s*1.02,head?-pi/2:s>0?pi:0),t=group(table,head?L-.06:x,top+.008,head?0:s*(D-.06),head?-pi/2:s>0?pi:0),blue=i%2?0x2c62a6:0xe0a02a
  g.name='chair'+name;g.rotation.y+=rnd(-.14,.14);says(g,'wood',words);chairs[name](g,h);place[name]=[g,t]
  const p=says(group(t),'plates',words),r=name==='Wilf'?.18:name==='Pip'?.13:.155;cyl(p,0xfbf8ef,0,.008,.03,r,.014,r*.7,22);cyl(p,blue,0,.0155,.03,r*.97,.002,r*.97,22);cyl(p,0xfbf8ef,0,.0165,.03,r*.86,.002,r*.86,22)
  for(const [u,l] of name==='Nils'?[[.21,0],[-.21,0]]:[[.21,0],[-.21,1]]){box(p,steel,u,.006,-.0,.014,.006,.2);if(l)box(p,steel,u,.006,.11,.022,.006,.1);else each(3,j=>box(p,steel,u+(j-1)*.011,.006,.11,.005,.006,.07))}
  // A napkin, folded into a hat.
  {const f=group(p,0,.018,.03,rnd(-.3,.3)),y=.17,w=.075;facets(f,0xe9eef2,[[[-w,0,w],[w,0,w],[0,y,.01]],[[w,0,w],[w,0,-w],[0,y,.01]],[[w,0,-w],[-w,0,-w],[0,y,.01]],[[-w,0,-w],[-w,0,w],[0,y,.01]]]);facets(f,blue,[...quad([-w-.004,0,w+.004],[w+.004,0,w+.004],[w*.62,.06,w*.68],[-w*.62,.06,w*.68]),...quad([w+.004,0,w+.004],[w+.004,0,-w-.004],[w*.62,.06,-w*.68],[w*.62,.06,w*.68]),...quad([-w-.004,0,-w-.004],[-w-.004,0,w+.004],[-w*.62,.06,w*.68],[-w*.62,.06,-w*.68])])}
  // The card stands in front of the plate and can be read from the chair.
  const q=.3;facets(t,0xe8dfc8,[...quad([.13,0,q+.05],[-.13,0,q+.05],[-.13,.1,q+.02],[.13,.1,q+.02])]);t.updateMatrixWorld?.();cardAt.push([i,...[[.13,.002,q-.03],[-.13,.002,q-.03],[-.13,.1,q+.018],[.13,.1,q+.018]].map(([a,b,c])=>{const [S,O]=[sin(t.rotation.y),cos(t.rotation.y)];return [t.position.x+a*O+c*S,t.position.y+b,t.position.z-a*S+c*O]})])
  // A cup, upside down against the dust. Later it is the right way up, and there is something in it.
  const cup=(p,over)=>{const c=[0x2c62a6,0xe0a02a,0x5c8c35,0xc43f2b,0x6d4b86][i%5],g=group(p,t.position.x,t.position.y,t.position.z,t.rotation.y),o=group(g,-.2,0,.24);if(name==='Pip')o.scale.setScalar(.8);const l=[[.03,0],[.038,.004],[.05,.03],[.056,.085],[.052,.085],[.045,.03],[0,.012]].map(([a,b])=>new T.Vector2(a,over?.085-b:b));mesh(o,new T.LatheGeometry(over?l.reverse():l,14),tone(c,1.05),0,.004,0);hoop(o,tone(c,1.05),.066,over?.05:.045,0,.024,.007,pi*2,10);if(!over)cyl(o,0x8a4a22,0,.075,0,.05,.004,.05,14)};cup(down,true);cup(up)
 })
 patches(table,cards,3,4,cardAt)
 // Along the middle: two jugs, salt and pepper on one beam, and a dish with a lid.
 const mid=(x,z,sound,words)=>says(group(table,x,top+.006,z),sound,words),jug=(x,z,c,words)=>{const g=mid(x,z,'glass',words);mesh(g,new T.LatheGeometry([[.055,0],[.085,.03],[.095,.1],[.06,.19],[.055,.24],[.068,.27]].map(([a,b])=>new T.Vector2(a,b)),16),c,0,0,0);hoop(g,c,.095,.15,0,.055,.011,pi*2,14);cyl(g,white,0,.275,0,.09,.008,.09,16);each(8,i=>ball(g,i%2?C.red:gold,.092*sin(i*pi/4),.262,.092*cos(i*pi/4),.011))}
 jug(-2.45,.02,0x4f86bd,'Water. It has not gone down by a finger.');jug(2.5,-.03,0xe9bd4a,'Lemonade. The lemon is still floating.')
 {const g=mid(.85,.02,'wood','Salt and pepper, on one little beam. When you push one in, the other comes out.');box(g,wood,0,.015,0,.3,.03,.1);box(g,wood,0,.1,-.03,.03,.16,.02);const b=group(g,0,.14,0);b.rotation.z=.12;box(b,oak,0,0,0,.26,.018,.022);both(s=>{const p=group(b,s*.11,0,.02);cyl(p,s<0?BLUE:YELLOW,0,-.035,0,.02,.07,.03,10);ball(p,0xc98d63,0,.018,0,.02);cyl(p,s<0?BLUE:0xf1e2b4,0,.034,0,.012,.02,.028,10)})}
 {const g=mid(-.85,0,'metal','You lift the lid. Seven years ago somebody ate the filling and put the pie back.');cyl(g,0xfbf8ef,0,.012,0,.2,.024,.13,22);mesh(g,new T.SphereGeometry(1,20,8,0,pi*2,0,pi/2),steel,0,.024,0).scale.set(.165,.13,.165);ball(g,gold,0,.165,0,.02)}
 // What comes with the neighbours. A pot of soup, tea, candles and flowers, and glasses with a flag in each.
 const extra=n=>{const g=group(table,0,top+.006,0);g.userData.own=true;g.visible=false;return stage[n]=g}
 {const g=says(extra('pumpkin'),'metal','Soup. There is more of it than there is table.');const p=group(g,-3.15,0,0);cyl(p,0xd8641f,0,.13,0,.21,.22,.16,20);hoop(p,tone(0xd8641f,.8),0,.24,0,.205,.014,pi*2,20).rotation.x=pi/2;cyl(p,0xf2a23a,0,.232,0,.19,.012,.19,20);both(s=>hoop(p,tone(0xd8641f,.8),s*.225,.17,0,.04,.012,pi*2,10));rod(p,steel,[.05,.2,0],[.24,.42,.06],.012);cyl(p,oak,0,.01,0,.23,.02,.23,20)}
 {const g=says(extra('bench'),'cloth','Tea. Somebody has knitted the pot a coat.');for(const x of [-1.6,1.55]){const p=group(g,x,0,.02);ball(p,x<0?0xb8432f:0x3f7f86,0,.11,0,.13,.12,.13).userData.soft=true;each(3,i=>hoop(p,0xe8dcc0,0,.06+i*.05,0,.122-.018*abs(i-1),.011,pi*2,18).rotation.x=pi/2);ball(p,0xf2bf4e,0,.24,0,.035);rod(p,white,[.1,.09,0],[.21,.17,0],.018);hoop(p,white,-.13,.12,0,.045,.013,pi*2,10);cyl(p,oak,0,.004,0,.12,.008,.12,14)}}
 {const g=says(extra('bunting'),'glass','A flower that grows where it blows. It has never stood this still.');for(const x of [-.35,2]){const p=group(g,x,0,-.06);cyl(p,0xbfe0e0,0,.07,0,.05,.14,.045,14);each(5,i=>{const a=i*1.3,u=.07*sin(a),v=.07*cos(a);rod(p,0x6f9a4a,[u*.2,.05,v*.2],[u,.24+.02*(i%3),v],.006);plants.bloom(p,[0xc43f2b,0xf4f1e6,0x7f6ad0][i%3],u,.25+.02*(i%3),v,.045,.4)})}for(const x of [-2,.35,2.95]){const p=group(g,x,0,.05);cyl(p,gold,0,.01,0,.05,.02,.06,14);cyl(p,0xfaf4e4,0,.1,0,.016,.17,.018,10);k.art(p,0,.222,0,.05,.09,c=>{c.clearRect(0,0,100,100);const l=c.createRadialGradient(50,66,2,50,60,42);l.addColorStop(0,'#fff6c8');l.addColorStop(.4,'#ffc14a');l.addColorStop(1,'rgba(255,140,40,0)');c.fillStyle=l;c.beginPath();c.moveTo(50,4);c.quadraticCurveTo(88,60,50,98);c.quadraticCurveTo(12,60,50,4);c.fill()}).material.transparent=true}}
 {const g=says(extra('van'),'glass','Vanilla, strawberry, and one that Otis calls blue.');[[-2.9,.3],[-1.2,-.3],[-.35,.3],[1.25,.3],[2.05,-.3],[2.9,.28],[3.75,.02]].forEach(([x,z],i)=>{const p=group(g,x,0,z);cyl(p,0xcfe6ea,0,.012,0,.045,.012,.045,14);cyl(p,0xcfe6ea,0,.05,0,.01,.07,.01,8);cyl(p,0xcfe6ea,0,.11,0,.058,.07,.02,14);ball(p,[0xfff0c8,0xf3a5b4,0x8fc7e6][i%3],0,.155,0,.05);ball(p,[0xf3a5b4,0x8fc7e6,0xfff0c8][i%3],.02,.2,.01,.036);rod(p,oak,[-.01,.2,0],[-.03,.33,0],.004);facets(p,i%2?C.red:0x1d8ca6,[[[-.03,.33,0],[-.024,.28,0],[.05,.3,0]],[[-.024,.28,0],[-.03,.33,0],[.05,.3,0]]])})}

 // ── Two poles ──
 const poles=['poleWest','poleEast'].map((n,i)=>{
  const [x,z]=spots[n],g=says(world.put(zone,x,z),'wood',D=>D.bunting?'It hums a little. It has something to hold.':'There is a hook at the top, with nothing on it.'),c=i?YELLOW:BLUE;cyl(g,dark,0,.12,0,.13,.24,.17,12);cyl(g,white,0,1.85,0,.055,3.5,.075,14)
  {const at=[],index=[],N=64;each(N+1,j=>{const t=j/N,a=t*pi*7,r=.0765-.02*t;for(const h of [0,.13])at.push(r*sin(a),.28+t*3.12+h,r*cos(a));if(j<N)index.push(j*2,j*2+2,j*2+1,j*2+1,j*2+2,j*2+3)});mesh(g,new T.BufferGeometry(at,null,index),c,0,0,0)}ball(g,gold,0,3.68,0,.1);cyl(g,gold,0,3.58,0,.075,.03,.075,14);hoop(g,gold,(i?-1:1)*.09,3.42,0,.045,.012,pi*2,12);return g
 })
 k.who.poles=poles.map((g,i)=>[...'xyz'].map(a=>g.position[a]+zone.position[a]).map((v,n)=>v+[i?-.12:.12,3.4,0][n]))
 return {table,stage,down,up,hems,place,poles,says,flat,patches,lit,rnd,sheet}
}
