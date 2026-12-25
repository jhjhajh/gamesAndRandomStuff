// The Weather House from outside: tall, narrow, made of wood, and a bit too serious. It stands in `k.world.house`, which turns.
// Its front is the corner with the two doors. While it stands as it did for seven years that looks south.
import {joinery,tone} from '../common/joinery.js'
import {weatherSign,ground,pen} from './signs.js'
import {spots} from './valley.js'
import {forecast} from './house-rules.js'
const {sin,cos,abs,atan2,hypot,min,max,PI:pi,SQRT2:q}=Math,each=(n,f)=>{for(let i=0;i<n;i++)f(i)},both=f=>{f(-1);f(1)}
// Eight sides, an eighth of a turn from one to the next, beginning at the front, and how far each stands from the middle. The odd ones are the
// four weathers, the even ones the front and three narrow corners.
const far=[1.62,2.06,2.62,2.06,2.62,2.06,2.62,2.06]
export const SUNNY=1,WINDY=3,SNOWY=5,RAINY=7
// How far out a side is, where its middle lies and how wide it is.
const plan=far.map((p,i)=>{const l=far[(i+7)%8]*q-p,r=far[(i+1)%8]*q-p;return [p,(r-l)/2,r+l]})
// The roof from the eaves to the foot of the chimney: how large the outline still is, and how high.
const pitch=[[1.24,4.96],[1.03,5.42],[.21,8.02]]
// How high the boards in front of the doors lie, and the top of the chimney.
export const STOOP=.86,TOP=9

export function abode(k){
 const {T,group,mesh,box,cyl,disk,ball,rod,hoop,facets,can,plants,world,paint,c:C}=k,{pull}=joinery(k),{gold,copper,dark,steel}=C
 const home=world.house,timber=0x5b382a,brown=0x7d4c33,trim=0xf0dfb8,slate=0x44566b,BLUE=0x2c62a6,YELLOW=0xf0b32c,ice=0xcfe8f4,snow=0xf4f8fc
 const coat={[RAINY]:0x5f8296,[SNOWY]:0xc3ced8,[WINDY]:0x9db198,[SUNNY]:0xe6bd6c}
 // Something on side `i`: x along the wall, y up from the ground, z away from it.
 const on=(i,x=0,y=0,z=0,root=home)=>group(group(root,0,0,0,i*pi/4),plan[i][1]+x,y,far[i]+z)
 // The corner between side `i` and the next one, on an outline that is `s` times as large.
 const edge=(i,y=0,s=1)=>{const a=i*pi/4,[p,m,w]=plan[i],t=(m+w/2)*s;return [p*s*sin(a)+t*cos(a),y,p*s*cos(a)-t*sin(a)]}
 let seed=7;const rnd=(a=0,b=1)=>a+(b-a)*(seed=seed*16807%2147483647)/2147483647
 // Something that answers a poke without moving. It stays part of the house.
 const says=(g,sound,words)=>{g.userData.poke={sound,turn:0,words};return g}
 // Boards that lap over one another, each a little different.
 const clad=(g,w,y,top,c,vary=.12,bare)=>{box(g,dark,0,(y+top)/2,-.09,w,top-y,.08);const rows=Math.round((top-y)/.235),h=(top-y)/rows
  each(rows,j=>{for(let x=-w/2;x<w/2-.01;){const l=bare?min(w/2-x,rnd(.3,.9)):w;box(g,bare&&rnd()<.45?tone(bare[rnd()*3|0],rnd(.92,1.08)):tone(c,1+vary*rnd(-.5,.5)),x+l/2,y+(j+.5)*h,0,l,h+.03,.06).rotation.x=-.13;x+=l}})}
 // Snow that has lain for years: a sheet between two edges, thick in the middle, with its lower edge hanging over.
 const blanket=(p,a,b,c,d,thick)=>{
  const N=16,M=9,P=[],index=[];each(M+1,j=>each(N+1,i=>{const u=i/N,v=j/M,h=thick*min(1,5*v)*(v===1?-.6:1)*(1-(2*u-1)**8)*(.8+.22*sin(u*7+v*3)+.14*sin(u*13-v*8));P.push(...[0,1,2].map(n=>(a[n]*(1-u)+b[n]*u)*(1-v)+(c[n]*(1-u)+d[n]*u)*v+(n?h:0)));if(i<N&&j<M){const o=j*(N+1)+i,l=o+N+1;index.push(o,l,o+1,l,l+1,o+1)}}))
  mesh(p,new T.BufferGeometry(P,null,index),snow,0,0,0)
 }

 // ── The foot ──
 // A ring of oak, and on it a frame with crossed braces.
 each(8,i=>{
  const [,,w]=plan[i],g=on(i);box(g,timber,0,.3,.06,w+.16,.26,.3);box(g,tone(brown,.62),0,.62,-.04,w,.5,.1);box(g,timber,0,.9,.02,w+.08,.12,.22)
  if(i%2){const m=Math.round(w/.95);each(m,j=>both(s=>{box(g,timber,(j+.5)*w/m-w/2,.63,.05,.08,hypot(w/m,.42),.07).rotation.z=s*atan2(w/m,.42)}))}
  else if(i){clad(g,w,.96,3.5,brown);clad(g,w,3.74,5.1,brown);box(g,timber,0,3.62,.06,w,.24,.26)}
  const [x,,z]=edge(i);for(const [y,h,r] of [[3.1,4.3,.1],[.62,.66,.13],[3.62,.32,.14],[5.12,.16,.14]])box(group(home,x,y,z,(i+.5)*pi/4),timber,0,0,0,r*2,h,r*2)
 })
 // The pole with which four strong people could push it round.
 {const g=says(on(4),'wood','It takes four to push the house round. There were two, and one of them said no.');rod(g,brown,[0,.95,-.3],[0,.42,2.25],.085);rod(g,brown,[0,2.2,.05],[0,.62,1.35],.05);k.wheel(group(g,0,.36,2.3,pi/2),0,0,0,.36,timber);box(g,timber,0,.62,2.2,.16,.12,.5)}

 // ── Four sides ──
 const shut=group(home),open=group(home),leaves=[],curtains=[];shut.userData.own=open.userData.own=true;open.visible=false
 const shutter=(p,x,w,h,c,s,a)=>{const l=group(p,s*(x+.02),0,.1,s*a),v=w+.01;box(l,c,-s*v/2,0,0,v-.012,h+.05,.045);each(6,j=>{box(l,tone(c,.74),-s*v/2,h*(j-2.5)*.15,.026,v-.1,h*.085,.03).rotation.x=-.5});for(const u of [-1,1])box(l,steel,-s*v*.35,u*h*.36,.03,v*.7,.035,.02);return l}
 // A window with its shutters. They are there three times: shut, open, and for the film as single leaves on their hinges.
 const pane=(i,x,y,w,h,c,wide=2.75)=>{
  const g=on(i,x,y,.05);box(g,trim,0,0,.01,w+.18,h+.18,.1);box(g,0x24384c,0,0,.05,w,h,.04);box(g,trim,0,0,.07,.04,h,.03);box(g,trim,0,h*.12,.07,w,.04,.03);box(g,trim,0,-h/2-.13,.08,w+.28,.07,.22)
  if(c)both(s=>{shutter(on(i,x,y,.05,shut),w/2,w/2,h,c,s,0);shutter(on(i,x,y,.05,open),w/2,w/2,h,c,s,wide);const l=shutter(on(i,x,y,.05),w/2,w/2,h,c,s,0);l.userData.own=true;l.visible=false;leaves.push([l,s*wide,i])})
  if(i===SNOWY)ball(g,snow,0,-h/2-.06,.1,w/2+.12,.07,.1);return g
 }
 const signs=[0,1,2,3].map(w=>k.lit(paint(c=>{k.fill(c,ground[w]);weatherSign(c,w,50,50,66,pen[w])})))
 for(const i of [1,3,5,7]){
  const [,,w]=plan[i],c=coat[i],g=on(i),vary=i===SUNNY?.3:.14,s=tone(c,{[RAINY]:.6,[SNOWY]:.72,[WINDY]:.62,[SUNNY]:.84}[i])
  const bare=i===SUNNY&&[0xf6e4b8,0xcfa36c,0xf1cf86];clad(g,w-.1,.96,3.5,c,vary,bare);clad(g,w-.1,3.74,5.1,tone(c,1.06),vary,bare)
  box(g,timber,0,3.62,.06,w+.06,.24,.26);box(g,gold,0,3.76,.1,w+.06,.035,.26);box(g,timber,0,5.12,.03,w,.12,.2)
  if(w>3)both(j=>{pane(i,j*.84,2.3,.74,1.15,s);if(j>0||i===SNOWY)pane(i,j*.86,4.4,.58,.8,s)});else{pane(i,0,2.3,.8,1.2,s);pane(i,0,4.4,.66,.84,s)}
  // The sign of the weather in a small gable of its own, like the dials of a church tower.
  const d=on(i,0,5.8,.31),r=.47;box(d,timber,0,-.2,-.22,1.12,1.12,.34);disk(d,gold,0,0,-.03,r+.06,.08);mesh(d,new T.CircleGeometry(r,48),0,0,0,.016).material=signs[(7-i)/2]
  facets(d,timber,[[[-.56,.36,-.05],[.56,.36,-.05],[0,.84,-.05]]]);both(j=>{const b=box(d,slate,j*.36,.66,-.35,.98,.07,.86);b.rotation.z=-j*.71;b.userData.laid=1;box(d,trim,j*.35,.64,.08,.95,.1,.04).rotation.z=-j*.71});ball(d,gold,0,1.02,.08,.07)
 }
 // Rain: a gutter that has been talking for seven years, weeds in it, a pipe, and a barrel that was full on the first day.
 {const g=on(RAINY),w=plan[RAINY][2],x=-w/2+.05,pipe=says(group(g),'splash','The gutter is telling the barrel something. It has been telling it for seven years.');rod(pipe,copper,[x-.2,4.9,.56],[w/2+.26,4.93,.56],.075)
  for(const [a,b] of [[[x,4.86,.54],[x,4.5,.13]],[[x,4.5,.13],[x,1.3,.13]],[[x,1.3,.13],[x,1.12,.42]]])rod(pipe,copper,a,b,.055);for(const y of [4.4,3.3,2.2,1.36])cyl(pipe,0x5aa58c,x,y,.13,.075,.08)
  box(pipe,timber,x,.22,.36,.5,.07,.72);const tub=group(pipe,x,.24,.5);cyl(tub,brown,0,.36,0,.25,.72,.21,14);for(const y of [.14,.58])cyl(tub,0x5aa58c,0,y,0,.232+y*.03,.05,.222+y*.03,14);cyl(tub,0x9fc6d2,0,.725,0,.22,.012,.22,14)
  each(5,j=>plants.tuft(g,-w/2+.2+j*.42,4.98,.56,rnd(.1,.17)));each(9,j=>ball(g,j%2?0x5d7d3e:0x47683a,rnd(-w/2,w/2),1+rnd()*rnd()*.9,.06,rnd(.08,.17),rnd(.05,.1),.03))}
 // Snow: icicles, and a shovel that somebody has used every morning.
 {const g=on(SNOWY),row=says(group(g),'glass','The longest one is seven years old. It has a birthday when it drips.');each(15,j=>{const l=rnd(.16,.66);cyl(row,ice,-1.72+j*.246,4.93-l/2,.44+rnd()*.04,.05,l,.004,6)})
  const h=can(group(g,1.42,1.05,.1),'wood',.05,'A snow shovel. The handle is worn thin where a hand goes.');rod(h,0x9a6a42,[0,.42,0],[0,1.3,.02],.022);box(h,steel,0,.24,.02,.34,.4,.03);rod(h,0x9a6a42,[-.09,1.3,.02],[.09,1.3,.02],.022)}
 // Wind: a shutter that cannot make up its mind, a wheel of little cups, and one board on its last nail.
 const bang=[],g3=on(WINDY),s3=tone(coat[WINDY],.62);pane(WINDY,-.86,4.4,.58,.8);both(s=>{const l=can(shutter(on(WINDY,-.86,4.4,.05),.29,.29,.8,s3,s,0),'knock',0,'It has said the same thing since Thursday. Bang.');bang.push([l,s])})
 const cups=can(group(g3,1.3,3.5,.62),'metal',0,'It counts the wind. It lost count some years ago.');rod(g3,steel,[1.3,3.1,0],[1.3,3.1,.62],.025);rod(g3,steel,[1.3,3.1,.62],[1.3,3.46,.62],.02);ball(cups,gold,0,0,0,.05);each(4,j=>{const a=j*pi/2;rod(cups,steel,[0,0,0],[.26*cos(a),0,.26*sin(a)],.014);ball(cups,copper,.28*cos(a),0,.28*sin(a),.075)})
 const loose=can(group(g3,-1.42,1.42,.09),'wood',.16,'One nail. It is enough, it says.');box(loose,tone(coat[WINDY],1.12),.42,-.03,0,.96,.22,.04).rotation.z=-.2;ball(loose,steel,0,0,.03,.025)
 // Sun: a thermometer with nowhere left to go, and boards the paint has given up on.
 {const g=on(SUNNY),w=plan[SUNNY][2],x=w/2-.24,t=says(group(g,x,2.4,.08),'glass','The red stops at the top. It would like to go on.');box(t,trim,0,0,0,.2,1.3,.05);box(t,0xc8321f,0,.04,.035,.035,1.1,.02);ball(t,0xc8321f,0,-.54,.04,.06);each(9,j=>box(t,dark,.055,-.36+j*.12,.03,j%2?.03:.05,.012,.01))}

 // ── The roof ──
 // Rows of shingles. `t` runs from the eaves to the top. The front begins above its gable.
 const lie=t=>{const [a,b,c]=pitch,u=.16;return t<u?[0,1].map(i=>a[i]+(b[i]-a[i])*t/u):[0,1].map(i=>b[i]+(c[i]-b[i])*(t-u)/(1-u))}
 const cover={[RAINY]:0x3b5f63,[SNOWY]:0x6b7a8c,[WINDY]:0x5c7466,[SUNNY]:0xa9764c}
 each(8,i=>{
  const [p,m,w]=plan[i],g=group(home,0,0,0,i*pi/4),rows=13,c=cover[i]||slate
  each(rows,j=>{if(!i&&j<7)return;const [s,y]=lie((j+.5)/rows),[a,b]=lie(j/rows),[u,v]=lie((j+1)/rows),turn=atan2(v-b,(a-u)*p),o=box(g,tone(c,rnd(.9,1.1)),m*s,y+.03,p*s,w*s+.05,.06,hypot(v-b,(a-u)*p)*1.35);o.rotation.x=turn-.06;o.userData.laid=1})
  for(const [a,b] of [[0,1],[1,2]])if(i&&i<7||a)rod(home,copper,edge(i,pitch[a][1]+.07,pitch[a][0]),edge(i,pitch[b][1]+.07,pitch[b][0]),.055)
  if(i===SNOWY){const at=(t,u)=>{const [s,y]=lie(t);return [m*s+u*w*s/2,y+.05,p*s+.03]};both(s=>blanket(g,at(.74,s<0?-.96:.0),at(.74,s<0?0:.96),at(-.03,s<0?-1:-.02),at(-.03,s<0?.02:1),.13))}
 })
 // The chimney stands right over the axle. That is where the small clouds come to sit.
 cyl(home,copper,0,8.02,0,.48,.12,.62,8).rotation.y=pi/8;box(home,0x9a5140,0,8.36,0,.62,.78,.62).userData.laid=4;box(home,0xb9ab95,0,8.72,0,.82,.1,.82);both(s=>{cyl(home,0xb8653f,s*.17,8.88,0,.1,.24,.13,14);cyl(home,0xa3532f,s*.17,8.98,0,.13,.04,.13,14)})

 // ── The front ──
 const f=on(0),W=plan[0][2],peak=7.3,base=5.0,steep=atan2(peak-base,W/2)
 clad(f,W-.1,.96,3.5,brown);clad(f,W-.1,3.74,5.1,tone(brown,1.08));box(f,timber,0,3.62,.06,W+.06,.24,.26);box(f,gold,0,3.76,.1,W+.06,.035,.26)
 // The gable, with a round window in it. Behind that is the office.
 facets(f,tone(brown,1.02),[[[-W/2,base,.02],[W/2,base,.02],[0,peak,.02]]]);each(8,j=>{const y=base+.12+j*.235,w=W*(peak-y)/(peak-base);box(f,tone(brown,rnd(.94,1.12)),0,y,.03,w-.1,.24,.06).rotation.x=-.13})
 {const g=group(f,0,5.8,.08);disk(g,trim,0,0,0,.4,.1);disk(g,0x24384c,0,0,.03,.31,.08);box(g,trim,0,0,.08,.04,.6,.03);box(g,trim,0,0,.08,.6,.04,.03);hoop(g,gold,0,0,.05,.34,.022)}
 // Its roof runs back into the big one. Then the carved boards along its edge.
 const over=1.24,low=peak-(W/2)*over*Math.tan(steep),slope=hypot(peak-low,W/2*over)
 both(s=>{
  const g=group(home,0,0,1.36,s*pi/2),n=10;each(n,j=>{const t=(j+.5)/n,b=box(g,tone(slate,rnd(.9,1.1)),0,peak+.13-t*(peak-low),t*W/2*over,1.96,.06,slope/n*1.5);b.rotation.x=steep-.06;b.userData.laid=1})
  const x=W/4*over,y=(peak+low)/2;box(f,trim,s*x,y,.7,.1,slope+.06,.05).rotation.z=s*(pi/2-steep);each(10,j=>{const t=(j+.8)/10.6;ball(f,trim,s*(t*W/2*over-.05),peak-t*(peak-low)-.13,.7,.06,.06,.03)});box(f,timber,s*(W/2*over-.1),low+.12,.36,.1,.1,.66)
 })
 rod(f,timber,[0,peak+.12,-.3],[0,peak+.12,.76],.055)
 // The weathercock. It has pointed the same way for seven years.
 let looked=-9e9;const cock=can(group(f,0,peak+.1,.5),'metal',0,()=>{looked=performance.now();return 'The weathercock looks round at you. Then it looks away, as if it had not.'})
 {cyl(f,gold,0,peak+.24,.5,.045,.3,.09,10);rod(cock,dark,[0,0,0],[0,1.2,0],.025);const g=group(cock,0,1.44,0);const o=new T.Shape;[.58,.42,.45,.5,.47,.63,.4,.57,.36,.7,.3,.58,.25,.66,.22,.5,.13,.28,0,.13,-.14,.12,-.25,.32,-.2,.56,-.38,.64,-.58,.52,-.68,.24,-.57,.28,-.52,.04,-.43,.1,-.34,-.12,-.16,-.27,.06,-.3,.25,-.2,.37,.02,.41,.2,.48,.17,.48,.3,.44,.35].forEach((v,i,a)=>{if(i%2)i>1?o.lineTo(a[i-1],v):o.moveTo(a[0],v)})
 mesh(g,new T.ExtrudeGeometry(o,{depth:.05}),copper,0,0,-.025);box(g,C.red,.36,.62,0,.2,.07,.06).rotation.z=.2;ball(g,dark,.4,.42,.03,.03,.03,.02);ball(g,dark,.4,.42,-.03,.03,.03,.02);rod(cock,gold,[-.62,.88,0],[.62,.88,0],.024);facets(cock,gold,[...k.quad([.6,.8,0],[.6,.96,0],[.82,.88,0],[.6,.8,0]),...k.quad([.6,.96,0],[.6,.8,0],[.82,.88,0],[.6,.96,0])]);box(cock,gold,-.62,.88,0,.2,.14,.02);ball(cock,gold,0,.88,0,.06)}
 // The balcony and its window. The two small ones beside it have curtains, a blue one and a yellow one.
 pane(0,0,4.5,.7,1.24,BLUE,1.75)
 both(s=>{
  const g=pane(0,s*.9,4.52,.4,.78);box(g,0x3b5268,0,0,.075,.38,.76,.01)
  ball(g,0xb27a52,s*.03,-.02,.083,.082,.1,.004);ball(g,0xd9dee3,s*.03,.075,.082,.096,.062,.004);both(u=>ball(g,0x22252c,s*.03+u*.03,-.015,.087,.011,.014,.003))
  const c=group(g,s*-.19,.36,.095);c.userData.own=true;each(4,j=>{box(c,tone(s<0?0x5f8fc4:0xf3cf6a,j%2?.86:1.08),s*(.05+j*.095),-.35,j%2?.006:0,.095,.72,.02).userData.soft=true});curtains.push([c,s])
 })
 const deck=group(f,0,3.83,.44);box(deck,brown,0,0,0,2.44,.09,.88);each(5,j=>box(deck,timber,(j-2)*.54,-.1,.02,.1,.12,.94));both(s=>box(deck,timber,s*1.18,.4,.4,.1,.84,.1))
 box(deck,timber,0,.8,.4,2.5,.08,.13);both(s=>{box(deck,timber,s*1.18,.8,0,.09,.07,.82);each(4,j=>box(deck,trim,s*1.18,.42,-.3+j*.19,.03,.62,.12))});each(11,j=>{box(deck,trim,(j-5)*.206,.42,.4,.13,.62,.03);disk(deck,dark,(j-5)*.206,.52,.4,.025,.036)});box(deck,timber,0,.12,.4,2.4,.06,.07)
 // The flower box has seen better days.
 const box9=says(group(deck,0,.62,.53),'leaves','Two sorts of flowers. One sort drowned and the other dried out.');box(box9,brown,0,0,0,1.9,.2,.2);each(12,j=>{const x=(j-5.5)*.155;rod(box9,0x8d7a4c,[x,.08,0],[x+rnd(-.07,.07),rnd(.2,.3),rnd(-.03,.1)],.01)})
 // The beam that goes through the whole house. One end is blue and the other yellow.
 const beam=says(group(f,0,3.36,.3),'wood','One beam, right through the house. When this end comes out, the other goes in.');box(beam,0x6b4129,0,0,0,3.1,.25,.25);both(s=>{box(beam,s<0?BLUE:YELLOW,s*1.74,0,0,.4,.27,.27);for(const x of [1.52,1.93])box(beam,gold,s*x,0,0,.045,.3,.3);box(f,timber,s*.86,3.2,.14,.12,.12,.4)});k.plaque(beam,'U & I',0,0,.135,.52,.19)
 // Two doors with round tops, and light behind them.
 const arch=(w,h)=>{const o=new T.Shape,r=w/2;o.moveTo(-r,0);o.lineTo(r,0);o.lineTo(r,h);o.absarc(0,h,r,0,pi);o.closePath();return o},doors=[],door=new T.ExtrudeGeometry(arch(.84,1.56),{depth:.06,curveSegments:12}),hall=new T.ShapeGeometry(arch(.88,1.56))
 // Its corners run from one side to the other, not from 0 to 1.
 {const {array:a}=hall.attributes.position,uv=[];for(let i=0;i<a.length;i+=3)uv.push(a[i]/.88+.5,a[i+1]/2);hall.setAttribute('uv',new T.Float32BufferAttribute(uv,2))}
 both(s=>{
  const g=group(f,s*.62,.9,.05),c=s<0?BLUE:YELLOW;mesh(g,hall,0,0,0,.02).material=new T.MeshBasicMaterial({map:paint(c=>{const l=c.createRadialGradient(50,38,3,50,46,70);l.addColorStop(0,'#ffe7a8');l.addColorStop(.35,s<0?'#6d86a8':'#d99a4a');l.addColorStop(1,'#33201c');c.fillStyle=l;c.fillRect(0,0,100,100)})})
  hoop(g,trim,0,1.56,.07,.49,.07,pi,22);both(u=>{box(g,trim,u*.49,.78,.07,.13,1.56,.15);box(g,trim,u*.49,1.56,.07,.18,.07,.2);box(g,trim,u*.49,.06,.07,.18,.12,.2)});box(g,gold,0,2.08,.1,.15,.18,.14)
  const l=can(group(g,s*.42,0,.05),'knock',0,s<0?'“We’re closed,” says somebody behind the blue door.':'“She’s closed,” says somebody behind the yellow door.'),x=-s*.42;mesh(l,door,c,x,0,0)
  each(3,j=>box(l,tone(c,.8),x+(j-1)*.21,.86,.062,.013,1.6,.012));for(const y of [.36,1.32]){box(l,dark,x+s*.17,y,.07,.48,.055,.025);disk(l,dark,x-s*.08,y,.07,.05,.03)}
  disk(l,gold,x,1.56,.065,.19,.03);disk(l,0x24384c,x,1.56,.07,.145,.04);box(l,gold,x,1.56,.095,.29,.02,.012);box(l,gold,x,1.56,.095,.02,.29,.012);pull(l,x-s*.31,.8,.06,.045);doors.push([l,s])
 })
 box(f,gold,0,1.62,.08,.2,.09,.03);box(f,dark,0,1.62,.1,.14,.022,.012)
 // The boards in front of them, three steps and two lamps.
 const stoop=group(f);each(5,j=>box(stoop,tone(brown,rnd(.96,1.12)),0,STOOP-.04,.16+j*.215,2.56,.08,.205));box(stoop,timber,0,.7,.58,2.4,.14,.96);both(s=>box(stoop,timber,s*1.16,.4,.98,.13,.7,.13))
 each(3,j=>{box(stoop,tone(brown,1.02-j*.05),0,.66-j*.215,1.26+j*.25,1.6,.07,.28);box(stoop,timber,0,.56-j*.215,1.16+j*.25,1.5,.16,.04)});both(s=>{box(stoop,timber,s*.8,.4,1.46,.07,.2,1.02).rotation.x=.71})
 both(s=>{
  const x=s*1.19;for(const [z,h] of [[1.02,.92],[.12,.8]])box(stoop,timber,x,STOOP+h/2,z,.11,h,.11);box(stoop,timber,x,STOOP+.74,.55,.08,.07,.86);box(stoop,timber,x,STOOP+.12,.57,.05,.05,.8);each(4,j=>box(stoop,trim,x,STOOP+.42,.26+j*.2,.03,.58,.12))
  box(stoop,dark,x,1.82,1.02,.2,.04,.2);cyl(stoop,s<0?0x8fc4ee:0xffd884,x,1.96,1.02,.075,.24,.075,10);each(4,j=>box(stoop,dark,x+.08*(j%2?1:-1),1.96,1.02+.08*(j>1?1:-1),.018,.26,.018));cyl(stoop,dark,x,2.14,1.02,.03,.12,.15,4).rotation.y=pi/4
 })
 // Nobody walks through it, whichever way it stands. The steps can be climbed, up to the two doors.
 const [hx,hz]=spots.house,{y:foot}=home.position,ways=new Set([0,...forecast])
 for(const h of ways){
  const a=h*pi/4,here=()=>Math.round(home.rotation.y/pi*4+80)%8===h,solid=(list,hi,thin)=>world.floor.solid(list.map(([x,z])=>[hx+x*cos(a)+z*sin(a),hz-x*sin(a)+z*cos(a)]),foot-1,foot+hi,here,thin),slab=(x,z,w,d,hi,thin)=>solid([[x-w,z-d],[x+w,z-d],[x+w,z+d],[x-w,z+d]],hi,thin)
  solid(far.map((_,i)=>{const [x,,z]=edge(i);return [x,z]}),7);const z=far[0];slab(0,z+.6,1.28,.55,STOOP);each(3,j=>slab(0,z+1.26+j*.25,.8,.16,.695-j*.215));both(q=>slab(q*1.19,z+.6,.05,.5,STOOP+.8,true))
 }
 world.town.plots.push([hx,hz,3.1,3.1,0,true,9])
 // What moves by itself: a shutter that bangs, little cups that go round, and now and then a curtain. `rung` is when somebody last rang the bell at the gate, `peep` how far a film has drawn each curtain.
 const swell=(t,a,b)=>max(0,min(1,(t-a)*3,(b-t)*3)),stir=(now,{still,rung=-9e9,peep,awake})=>{
  const t=now/1000,r=(now-rung)/1000,l=(now-looked)/1000,p=t%3.4/3.4;cups.rotation.y=still?.4:t*2.6
  const a=still?.4:p<.6?.95*sin(p/.6*pi/2)**2:p<.7?.95*(.7-p)/.1:.1*abs(sin((p-.7)*21))*(1-p);bang.forEach(([l,s],i)=>l.rotation.y=s*(i?a:a*.6))
  curtains.forEach(([c,s],i)=>{const k=awake?.9:peep?peep[i]:still?0:max(swell(r,.9+i*.8,4+i*.5),swell(t%26,i?15:4,i?17.4:6.6));c.scale.x=1-.66*k*k*(3-2*k)})
  cock.rotation.y=still?0:awake?.6*sin(t*.4)+.2*sin(t*1.1):swell(l,0,1.5)*-1.9
 }
 return {home,on,edge,leaves,shut,open,curtains,doors,beam,deck,front:f,cock,cups,bang,stir}
}
