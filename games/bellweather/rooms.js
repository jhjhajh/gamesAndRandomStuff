// What stands against the walls of the house, room by room, and what lies on its floors.
// On a wall, x runs along it from -4 to 4 and z comes out into the room. The doors sit
// near x = 1.6, so the long stretch to their left is the one to fill.
import {tone,joinery} from './joinery.js'
const pi=Math.PI,cos=Math.cos,sin=Math.sin
const brick=0xa9573d,soot=0x2a2320,linen=0xf3e6c8,leaf=0x3f7d5c,rose=0xd0705c,iron=0x44505e,plum=0x7c5a94,copper=0xc4703c,stone=0x9b948c,straw=0xc99a56

// Furniture answers a poke. It says what it sounds like, how far it swings in radians, and what there is to say about it.
// The words are only ever talk. Nothing here is a clue, and none of it sounds like one.
// Some things notice that it is not Thursday any more.
const later=(before,after)=>D=>D.name?after:before
export const can=(g,sound,turn=.02,words='')=>{g.userData.own=true;g.userData.poke={sound,turn,words};return g}

export function furnish(k){
 const {T,plants,group,mesh,smooth,paint,rand,box,cyl,disk,ball,rod,art,fill,dot,line,label,cushion,book,walls,zones,prints,c:C}=k,{leg,panel}=joinery(k)
 const [,hall,living,kitchen,study,bedroom,attic,shop,tower]=zones
 const each=(n,f)=>{for(let i=0;i<n;i++)f(i)}
 // A cupboard with a grid of drawers, or one row of doors.
 const cupboard=(p,x,z,w,h,d,cols,rows,body=C.wood,front=C.oak,top=front)=>{
  const g=group(p,x,0,z),a=w/cols,b=(h-.12)/rows
  box(g,body,0,h/2,0,w,h,d);box(g,top,0,h+.05,0,w+.14,.1,d+.12)
  each(cols*rows,i=>{const X=(i%cols+.5)*a-w/2,Y=.09+(Math.floor(i/cols)+.5)*b;box(g,front,X,Y,d/2+.02,a-.09,b-.08,.05);ball(g,C.gold,X,Y+(rows<2?b*.2:0),d/2+.08,.05)})
  return g
 }
 const picture=(p,x,y,w,h,f,frame=C.gold)=>{const g=group(p,x,y,.1);box(g,frame,0,0,0,w+.16,h+.16,.1);art(g,0,0,.06,w,h,f);return g}
 const stand=(p,x,z,w,h,d,top=C.oak,leg=C.wood)=>{const g=group(p,x,0,z);box(g,top,0,h,0,w,.1,d);for(const a of [-1,1])for(const b of [-1,1])box(g,leg,a*(w/2-.1),h/2,b*(d/2-.1),.1,h,.1);return g}
 // Anything that hangs from a peg: a coat, a gown, an apron.
 const coat=(p,x,y,col,len,trim,words)=>{
  const g=can(group(p,x,y),'cloth',.13,words),m=cyl(g,col,0,-len/2,.27,.13,len,.34,10);m.scale.z=.42
  for(const j of [-1,1])rod(g,col,[j*.13,-.1,.28],[j*.33,-len*.66,.3],.065)
  if(trim)box(g,trim,0,-len/2,.42,.035,len*.8,.02)
 }
 const trunk=(p,x,y,z,w,h,d,col,turn=0)=>{const g=group(p,x,y,z,turn);box(g,col,0,h/2,0,w,h,d);for(const j of [-1,1])box(g,C.gold,j*w*.3,h/2,0,.09,h+.03,d+.03);box(g,C.dark,0,h*.72,0,w+.02,.03,d+.02);return g}
 // An oval of plaited rag, ring inside ring.
 const plait=(p,x,z,w,d,rings)=>{art(p,x,.052,z,w,w,c=>rings.forEach((col,i)=>dot(c,50,50,50-i*50/rings.length,col)),true,true).scale.y=d/w}
 const carpet=(p,x,z,w,d,f)=>{box(p,C.dark,x,.042,z,w+.08,.02,d+.08);art(p,x,.056,z,w,d,f,true)}

 // Hall: the front door, wet weather things and seven postcards nobody could deliver.
 const [,hallN,hallS,hallE]=walls(hall),t=can(stand(hallN,-2.3,.52,1.8,1.1,.66),'glass',.02,later('The flowers are fresh. They were fresh yesterday too.','The flowers have started to droop. It is about time.'))
 box(t,C.wood,0,.95,0,1.6,.2,.54);cyl(t,C.teal,-.42,1.34,0,.1,.38,.16,12)
 each(5,i=>{const a=i*1.3,x=-.42+.19*cos(a),z=.13*sin(a),y=1.9+i%3*.1;rod(t,leaf,[-.42,1.5,0],[x,y,z],.012);plants.bloom(t,i%2?rose:C.light,x,y+.03,z,.12,.8,pi/2-a)});plants.fern(t,-.42,1.5,0,.34,9)
 cyl(t,C.gold,.45,1.2,.02,.2,.09,.12,12)
 const glass=can(group(hallN,-2.3,2.78),'glass',.03,'You look like someone who has been here before.');disk(glass,C.gold,0,0,.09,.62,.09);disk(glass,0x9fd0d4,0,0,.14,.52,.04)
 box(hallS,straw,-1.82,.05,1.05,1.75,.05,.95);each(4,i=>box(hallS,C.wood,-1.82,.078,.75+i*.2,1.5,.01,.06))
 const brolly=can(group(hallS,-3.4,0,.62),'wood',.05,later('Three umbrellas. It has not rained yet.','Three umbrellas, all dry. Nobody thought of them.'));cyl(brolly,C.teal,0,.4,0,.27,.8,.21,14);cyl(brolly,C.gold,0,.8,0,.29,.05,.29,14)
 each(3,i=>{const a=i*2.1+.5,x=cos(a)*.12,z=sin(a)*.12;rod(brolly,[C.red,C.navy,C.gold][i],[x*.4,.3,z*.4],[x*1.5,1.42,z*1.5],.055);rod(brolly,C.wood,[x*1.5,1.42,z*1.5],[x*1.8,1.72,z*1.8],.025);ball(brolly,C.oak,x*1.8,1.75,z*1.8,.05)})
 box(hallE,C.wood,-1.5,2.68,.09,3.1,.24,.1)
 each(5,i=>rod(hallE,C.gold,[-2.7+i*.6,2.64,.12],[-2.7+i*.6,2.72,.32],.03))
 coat(hallE,-2.7,2.62,0xe0a52f,1.25,C.dark,'Grandpa’s raincoat. There is a peppermint in the pocket.');coat(hallE,-1.5,2.62,0x3c6e8f,1.05,linen,'It still smells of engine oil.')
 cyl(hallE,C.wood,-.9,2.62,.3,.2,.05,.2,14);cyl(hallE,C.wood,-.9,2.7,.3,.12,.15,.15,14)
 const bench=can(stand(hallE,-1.5,.52,3.1,.6,.62),'wood',.012,'The yellow boots used to be yours.')
 each(4,i=>{const x=-1.1+i*.27+(i>1?.5:0),col=i<2?C.red:0xe0a52f;cyl(bench,col,x,.21,-.05,.09,.34,.09,10);box(bench,col,x,.08,.06,.17,.12,.32)})
 cushion(bench,C.teal,.9,.72,0,1,.17,.56)
 const letters=group(hallE,3.36,2.2,.1,0,'letters')
 box(letters,C.wood,0,0,-.03,.98,1.42,.08);each(3,i=>box(letters,C.oak,0,-.62+i*.44,.07,.98,.13,.16))
 each(7,i=>{const row=i<3?0:i<5?1:2,n=row?2:3,j=row?(i-3)%2:i,g=group(letters,(j-(n-1)/2)*.3,-.42+row*.44,.06);g.rotation.z=[.05,-.04,.07][i%3];box(g,linen,0,0,0,.27,.34,.02);box(g,[C.red,C.teal,C.gold,plum,leaf,rose,C.navy][i],.06,.1,.015,.09,.1,.01);box(g,0xb49a6c,0,-.03,.012,.29,.007,.004).rotation.z=.6})

 // Living room: a fire, a piano and the painting of the ridge.
 const [,livingN,livingS,livingE]=walls(living)
 const side=can(cupboard(livingN,-1.85,.52,3.1,1.05,.8,3,1),'radio',.006,later('Rain by evening, says the forecast. It always does.','Fair, says the forecast. It sounds surprised.'))
 box(side,C.dark,-.85,1.46,0,1,.72,.42);disk(side,C.light,-.62,1.5,.23,.2,.04);each(4,i=>box(side,C.gold,-1.12+i*.09,1.5,.22,.03,.4,.02));for(const j of [0,1])ball(side,C.gold,-1.1+j*.2,1.2,.24,.04)
 for(const x of [.55,.9]){cyl(side,C.gold,x,1.16,0,.12,.05,.12,12);cyl(side,linen,x,1.38,0,.05,.4,.05,10)}
 const atlas=picture(livingN,-1.85,2.92,2.3,1.35,prints.ridge);atlas.name='atlas'
 const fire=can(group(livingS,-1.6),'fire',0,later('The same three logs. They never burn down.','The same three logs. They are burning down now.'))
 // The chimney is painted brick by brick. What stands before it is carved, and the fire licks.
 box(fire,brick,0,2.2,.3,2.7,4.3,.6);box(fire,C.navy,0,4.31,.36,2.86,.17,.76);box(fire,C.gold,0,4.2,.33,2.76,.04,.7)
 const clay=new T.MeshLambertMaterial({map:paint(c=>{fill(c,'#6b382a');each(270,i=>{const r=Math.floor(i/9),x=(i%9-(r%2?.5:0))*12.5,y=r/.3,k=.8+.36*rand()**1.5;for(const [a,b,s] of [[.28,2.77,1],[.28,.4,1.17],[2.7,.35,.78]]){c.fillStyle='#'+tone(brick,k*s).toString(16);c.fillRect(x+.42,y+a,11.66,b)}})})})
 for(const [x,z,w,turn] of [[0,.604,2.7,0],[-1.354,.3,.6,-pi/2],[1.354,.3,.6,pi/2]]){const m=mesh(fire,new T.PlaneGeometry(w,4.3),brick,x,2.2,z),{array:a}=m.geometry.attributes.uv;for(let i=0;i<8;i+=2)a[i]*=w/2.7;m.rotation.y=turn;m.material=clay}
 art(fire,0,.88,.72,1.5,1.5,c=>{
  fill(c,'#241a17');each(84,i=>{const r=Math.floor(i/7);c.fillStyle=i%3?'#33231d':'#2c1e1a';c.fillRect((i%7-(r%2?.5:0))*16+.5,r*8.4+.5,15,7.4)})
  const g=c.createRadialGradient(50,92,3,50,92,62);g.addColorStop(0,'#ffa03ce0');g.addColorStop(.4,'#d2551f90');g.addColorStop(1,'#d2551f00');fill(c,g)
  each(28,i=>{const [x,y]=i<9?[0,10+i*10]:i<18?[90,i*10-80]:[(i-18)*10,0],odd=(x+y)/10%2;c.fillStyle='#b8a888';c.fillRect(x,y,10,10);c.fillStyle=odd?'#f3e6c8':'#3c8783';c.fillRect(x+.35,y+.35,9.3,9.3);dot(c,x+5,y+5,2.9,odd?'#5b8fa8':'#f3e6c8');dot(c,x+5,y+5,1.5,odd?'#f3e6c8':'#e5a145');for(const [a,b] of [[1.6,1.6],[8.4,1.6],[1.6,8.4],[8.4,8.4]])dot(c,x+a,y+b,.8,odd?'#5b8fa8':'#f3e6c8')})
 })
 for(const s of [-1,1]){box(fire,linen,s*.9,.95,.66,.3,1.66,.2);box(fire,linen,s*.9,.2,.7,.38,.16,.3);for(const [y,w,h] of [[.31,.34,.05],[1.42,.34,.05],[1.5,.4,.07]])box(fire,linen,s*.9,y,.69,w,h,.27);each(3,i=>box(fire,0xc9b893,s*.9+(i-1)*.075,.87,.762,.032,.94,.01));disk(fire,C.gold,s*.9,1.67,.765,.085,.03);disk(fire,C.teal,s*.9,1.67,.775,.055,.03)}
 box(fire,linen,0,1.7,.65,1.5,.24,.16);box(fire,0xc9b893,0,1.7,.733,1.36,.15,.01);each(7,i=>{const x=(i-3)*.185;i===3?ball(fire,C.gold,x,1.7,.74,.055,.055,.03):each(2,j=>{const m=ball(fire,j?0x5c9a6c:C.teal,x,1.7,.74,.075,.024,.012);m.rotation.z=(j?1:-1)*.7})})
 for(const [y,w,d,h] of [[1.835,2.3,.34,.05],[1.92,2.72,.48,.05],[1.97,3,.56,.06]])box(fire,linen,0,y,.52+d/2,w,h,d);each(17,i=>box(fire,linen,(i-8)*.15,1.877,.8,.075,.045,.12))
 box(fire,stone,0,.07,1.12,2.9,.12,.9);each(6,i=>box(fire,i%2?0x8f8880:0xa9a198,(i-2.5)*.475,.135,1.12,.46,.012,.86))
 for(const [a,b,w,col] of [[[-.52,.25,.92],[.5,.25,.98],.11,C.wood],[[-.45,.25,1.14],[.52,.25,1.08],.1,C.dark],[[-.36,.44,1],[.4,.42,1.06],.09,C.wood]]){rod(fire,col,a,b,w);const e=a[0]<0?.012:0;rod(fire,0xd9a56a,[a[0]-e,a[1],a[2]],[a[0],a[1],a[2]],w*.84);rod(fire,0xd9a56a,b,[b[0]+e,b[1],b[2]],w*.84)}
 each(9,i=>ball(fire,i%2?0xe8622c:0xffa62b,-.36+i*.09,.16,1+.09*sin(i*2.3),.05,.035,.05));for(const x of [-.66,.66]){rod(fire,iron,[x,.13,1.24],[x,.6,1.24],.022);ball(fire,C.gold,x,.64,1.24,.05);rod(fire,iron,[x,.3,.8],[x,.3,1.24],.016)}for(const y of [.2,.31])rod(fire,iron,[-.66,y,1.24],[.66,y,1.24],.013)
 const lick=new T.MeshBasicMaterial({transparent:true,depthWrite:false});lick.look={name:'flame',lib:'uniform sampler2D fluff;',
  bend:'{float t=position.y*.5+.5,k=1.2*pow(1.-t,.42),b=time*5.+model[3].x*9.;st=vec2(t);at=(model*vec4(position.x*k,position.y+.12*t*sin(b*1.4),position.z*k,1.)).xyz;at.x+=t*t*.07*sin(b-t*4.);}',
  skin:'{float v=max(-dot(normalize(near),n),0.),h=st.x+.3-v*.42;base.rgb=mix(mix(vec3(1.,.9,.55),vec3(1.,.42,.06),smoothstep(-.05,.4,h)),vec3(.72,.1,.02),smoothstep(.45,1.1,h));base.a*=smoothstep(.06,.5,v*(.5+1.1*texture(fluff,vec2(at.x*.7+at.z*.3,at.y*.5-time*.55)).r))*(1.-.3*st.x);}'}
 for(const [x,y,z,w,h] of [[0,.82,1.02,.27,.52],[-.27,.66,1.03,.19,.37],[.27,.7,1,.2,.41],[-.12,.52,1.13,.13,.25],[.15,.5,1.14,.12,.22]]){const m=mesh(fire,smooth(18,14),C.gold,x,y,z);m.scale.set(w,h,w*.8);m.material=lick;m.castShadow=false}
 for(const x of [-1.15,1.15]){cyl(fire,C.gold,x,2.05,.8,.1,.1,.13,12);cyl(fire,C.gold,x,2.2,.8,.04,.24,.04,10);cyl(fire,linen,x,2.42,.8,.05,.24,.05,10)}
 ball(fire,C.teal,-.35,2.12,.8,.15,.13,.13);cyl(fire,C.teal,-.35,2.29,.8,.05,.14,.08,10)
 const basket=can(group(livingS,-3.4,0,.75),'wood',.05,later('Plenty of wood. Nobody has needed any.','Plenty of wood. You will need some now.'));cyl(basket,straw,0,.3,0,.42,.6,.34,14);cyl(basket,C.oak,0,.6,0,.45,.06,.45,14);each(4,i=>rod(basket,i%2?C.wood:C.dark,[-.2+i*.13,.4,-.15],[-.24+i*.16,.98-i%2*.1,.12],.08))
 const piano=can(group(livingE,-2.3,0,.48),'piano',.004,'It is still in tune.')
 box(piano,C.dark,0,.98,-.12,2.3,1.96,.6);box(piano,tone(C.dark,1.25),0,1.945,-.1,2.36,.05,.66);box(piano,C.wood,0,1.995,-.1,2.44,.06,.72)
 // Four octaves, felt behind them, and a fall that folds back over the keys.
 box(piano,C.dark,0,.98,.36,2.3,.14,.5);box(piano,C.wood,0,1.055,.6,2.3,.05,.05);box(piano,C.red,0,1.075,.215,2.1,.03,.02)
 each(28,i=>box(piano,linen,(i-13.5)*.075,1.075,.4,.07,.045,.35));each(27,i=>{if(i%7!==2&&i%7!==6)box(piano,soot,(i-13)*.075,1.115,.335,.038,.05,.22)})
 for(const s of [-1,1]){box(piano,C.wood,s*1.1,1.1,.38,.1,.14,.46);box(piano,C.wood,s*1.1,1.185,.36,.12,.03,.42);leg(piano,C.wood,s*1.05,.53,.92,.075);box(piano,C.dark,s*1.05,.05,.5,.15,.1,.2)}
 box(piano,C.wood,0,1.24,.205,2.06,.24,.03).rotation.x=-.12;box(piano,C.gold,0,1.24,.224,1.7,.012,.01).rotation.x=-.12;for(const s of [-1,1])panel(piano,C.wood,s*.72,1.62,.18,.56,.5)
 panel(piano,C.wood,0,1.62,.18,.8,.5);panel(piano,C.wood,0,.5,.18,2,.7);box(piano,C.gold,0,.16,.2,.34,.1,.02);for(const x of [-.09,.09])rod(piano,C.gold,[x,.13,.19],[x,.07,.36],.022)
 for(const s of [-1,1]){rod(piano,C.gold,[s*.72,1.62,.23],[s*.72,1.6,.4],.016);cyl(piano,C.gold,s*.72,1.62,.4,.055,.03,.035,14);cyl(piano,linen,s*.72,1.73,.4,.024,.2,.024,10);disk(piano,C.gold,s*.72,1.62,.235,.05,.02)}
 // The song that everybody in this house can hum.
 box(piano,C.wood,0,1.4,.3,.86,.03,.12);for(const s of [-1,1]){const g=group(piano,s*.205,1.6,.275);g.rotation.set(-.2,-s*.09,0);box(g,linen,0,0,-.006,.41,.42,.01);art(g,0,0,.002,.4,.41,prints.sheet(s))}
 cyl(livingE,C.wood,-2.3,.42,1.42,.075,.44,.075,14);for(const [y,h,r,b=r] of [[.2,.1,.1,.18],[.46,.05,.11],[.6,.05,.3,.26]])cyl(livingE,y===.46?C.gold:C.wood,-2.3,y,1.42,r,h,b,18);each(3,i=>{const a=i*2.09+.5;rod(livingE,C.wood,[-2.3,.2,1.42],[-2.3+.36*sin(a),.05,1.42+.36*cos(a)],.045);ball(livingE,C.wood,-2.3+.36*sin(a),.045,1.42+.36*cos(a),.06,.045,.06)})
 cyl(livingE,C.red,-2.3,.67,1.42,.33,.09,.34,24);ball(livingE,C.red,-2.3,.7,1.42,.325,.07,.325);cyl(livingE,C.gold,-2.3,.635,1.42,.345,.02,.345,24);ball(livingE,C.gold,-2.3,.77,1.42,.025)
 const standard=can(group(livingE,3.42,0,.6),'glass',.03,'It was on when you came in.');cyl(standard,C.gold,0,.05,0,.26,.08,.3,16);rod(standard,C.gold,[0,.05,0],[0,2.5,0],.035);cyl(standard,C.light,0,2.66,0,.22,.46,.42,16)
 can(picture(livingE,-2.3,3.05,1.1,1.1,prints.beacon),'wood',.05,'The harbour light, on a calm day.')
 plait(living,-.2,.6,5.9,4.4,['#7e3524','#c4623c','#e9b872','#c4623c','#7e3524','#e9b872','#c4623c','#e9b872','#7e3524'])

 // Kitchen: tiles underfoot, plates up on the dresser, pans on a rail.
 const [,kitchenN,kitchenS,kitchenE]=walls(kitchen)
 box(kitchen,linen,0,.045,0,8.34,.03,8.34);each(64,i=>{const x=i%8,z=Math.floor(i/8);if((x+z)%2)box(kitchen,0x8fbab2,(x-3.5)*1.04,.05,(z-3.5)*1.04,1.02,.03,1.02)})
 const dresser=can(cupboard(kitchenN,-1.8,.5,3.2,1.2,.8,3,1,0x2f7f78,C.teal,C.oak),'plates',.008,'Eight clean plates. The sink has had a quiet week.')
 box(dresser,0x2f7f78,0,2.3,-.32,3.2,2.1,.08);for(const x of [-1.56,1.56])box(dresser,C.teal,x,2.3,-.12,.09,2.1,.46)
 for(const y of [1.9,2.62,3.36])box(dresser,C.oak,0,y,-.12,3.2,.07,.48)
 each(8,i=>{const x=-1.14+i%4*.76,y=2.2+Math.floor(i/4)*.72;disk(dresser,linen,x,y,-.18,.27,.04);disk(dresser,[C.red,C.navy][i%2],x,y,-.155,.19,.01);disk(dresser,linen,x,y,-.15,.15,.012)})
 each(5,i=>cyl(dresser,[rose,C.gold,linen,C.navy,rose][i],-1.2+i*.3,1.37,.12,.1,.2,.09,12))
 ball(dresser,0xd99a4e,.75,1.4,.05,.42,.18,.2);each(3,i=>box(dresser,0xf0c98d,.58+i*.17,1.55,.05,.03,.04,.2))
 box(kitchenS,C.oak,-1.75,3.12,.3,3.3,.08,.5);for(const x of [-3.1,-.4])box(kitchenS,C.wood,x,2.98,.22,.08,.26,.36)
 const jars=can(group(kitchenS,0,3.17),'glass',.004,'The labels have worn off. Grandpa went by smell.')
 each(7,i=>{const x=-3.1+i*.45,h=.3+i%3*.08;cyl(jars,[0xd98c3f,C.red,0x7d9a4c,0xf0d79c,0x8a5a31,rose,0xe0b13f][i],x,h/2,.3,.15,h,.15,12);cyl(jars,C.gold,x,.03+h,.3,.12,.06,.12,12)})
 rod(kitchenS,C.gold,[-3.3,2.72,.24],[-.2,2.72,.24],.028)
 each(4,i=>{const r=.36-i*.045,g=can(group(kitchenS,-2.95+i*.8,2.72,.24),'metal',.2,'Copper. He polished them when he was thinking.');rod(g,C.dark,[0,.02,0],[0,-.52,0],.03);disk(g,copper,0,-.48-r,0,r,.13);disk(g,0xdb8f57,0,-.48-r,.07,r*.8,.02)})
 const board=can(stand(kitchenS,-1.75,.82,2.5,1.08,1,linen,C.teal),'wood',.012,'Two stools. One of them is yours.')
 cyl(board,C.wood,-.65,1.16,0,.3,.06,.3,16);each(4,i=>ball(board,[C.red,0xd9a03a,0x7d9a4c,C.red][i],-.65+.13*cos(i*1.6),1.29,.13*sin(i*1.6),.12))
 cyl(board,C.navy,.55,1.35,0,.12,.44,.17,14);ball(board,C.navy,.75,1.4,0,.05,.11,.03);plants.fern(board,.55,1.52,0,.42,14)
 for(const x of [-2.4,-1.05]){cyl(kitchenS,C.oak,x,.72,1.72,.28,.09,.28,16);each(3,i=>rod(kitchenS,C.wood,[x,.7,1.72],[x+.26*cos(i*2.1),0,1.72+.26*sin(i*2.1)],.04))}
 const cold=can(group(kitchenE,-2.05),'hum',.008,'Milk, butter, and a note that says “milk, butter”.');box(cold,linen,0,1.4,.58,1.55,2.6,1);box(cold,0xe0d0ab,0,1.9,1.1,1.4,1.4,.05);box(cold,0xe0d0ab,0,.65,1.1,1.4,.9,.05);for(const y of [1.6,.85])box(cold,C.gold,.55,y,1.16,.08,.34,.08);for(const x of [-.55,.55])box(cold,C.dark,x,.06,.6,.2,.14,.8)
 const cake=can(group(kitchenE,-2.3,2.71,.55),'metal',.09,later('Half a cake. It is always half a cake.','Half a cake. You could finish it now.'));cyl(cake,rose,0,.15,0,.36,.3,.36,18);cyl(cake,linen,0,.32,0,.38,.06,.38,18);ball(cake,C.gold,0,.39,0,.06)
 can(picture(kitchenE,-.45,2.55,.95,1.2,c=>{fill(c,'#fbf1d8');c.fillStyle='#b94024';c.fillRect(0,0,100,24);label(c,'THURSDAY',50,13,12,'#fff3d8');label(c,'28',50,56,44,'#1c3650');label(c,'MARCH',50,87,11,'#6b5544')},C.wood),'cloth',.06,D=>D.calendar?'Still Thursday the 28th. Nobody minds now.':D.name?'Thursday the 28th. Not any more.':'Thursday the 28th. Nobody has turned the page.')
 const broom=can(group(kitchenE,3.47,0,.32),'wood',.06,'It falls over if you look at it.');rod(broom,C.oak,[-.02,.35,-.02],[-.17,2.5,-.14],.035);cyl(broom,straw,0,.2,0,.1,.42,.24,10).scale.z=.5

 // Study: maps in the plan chest, theories on the pinboard, a telescope for the tower.
 const [,,studyS,studyE]=walls(study)
 const plans=can(cupboard(studyS,-1.8,.72,3.1,1.1,1.16,2,4),'wood',.008,'Drawings of the bridge. He drew it a lot.')
 each(4,i=>{const z=-.3+i*.2,y=1.2+(i===1?.1:0);rod(plans,[linen,0xdcc79a,linen,0xe7d3a6][i],[-1.2,y,z],[.35+i*.1,y,z+.06],.075);rod(plans,C.red,[-.5,y,z+.02],[-.42,y,z+.025],.082)})
 cyl(plans,C.navy,1.05,1.22,.1,.13,.22,.17,8);rod(plans,linen,[1.05,1.3,.1],[1.28,1.72,.02],.022)
 can(picture(studyS,-1.8,2.86,2.9,1.75,c=>{
  fill(c,'#b98a55');for(let i=0;i<70;i++)dot(c,(i*37)%100,(i*61)%100,.5,i%2?'#a4753f':'#cb9d68')
  const pins=[];for(const [x,y,w,h,col,a] of [[17,26,20,26,'#fbf1d8',-.06],[44,20,18,20,'#8ecadc',.05],[76,27,28,34,'#f4e3bd',.03],[20,72,24,26,'#f5a878',.07],[51,66,20,32,'#fbf1d8',-.04],[82,76,20,24,'#a9c49a',.06]]){
   c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#8a6236';c.fillRect(-w/2+1,-h/2+1.6,w,h);c.fillStyle=col;c.fillRect(-w/2,-h/2,w,h)
   for(let j=0;j<3;j++)line(c,'#6b554488',.9,-w*.34,h*(.02+j*.16),w*(.34-j*.1),h*(.02+j*.16));c.restore();pins.push([x,y-h*.4])}
  line(c,'#b0321c',.9,...[0,3,4,2,1,4,5,2].flatMap(i=>pins[i]));for(const [x,y] of pins)dot(c,x,y,1.7,'#d8442c')
 },C.wood),'wood',.01,'Grandpa’s theories. The string goes round in a circle.')
 const scope=can(group(studyE,-2.1,0,1.05),'metal',.05,D=>D.dial?'It is pointed at the tower. The clock is going.':'It is pointed at the tower. The tower is not doing anything.');each(3,i=>rod(scope,C.wood,[0,1.5,0],[.5*cos(i*2.1+.5),0,.5*sin(i*2.1+.5)],.045));ball(scope,C.gold,0,1.52,0,.12)
 rod(scope,C.gold,[-.62,1.34,-.06],[.2,1.76,.04],.1);rod(scope,C.navy,[.12,1.72,.03],[.85,2.1,.12],.14);rod(scope,C.gold,[.8,2.07,.115],[.9,2.12,.13],.17);rod(scope,C.dark,[-.74,1.28,-.075],[-.6,1.35,-.06],.06)
 can(picture(studyE,-1.75,3.05,2.1,1.45,c=>{fill(c,'#16304a');for(let i=0;i<46;i++)dot(c,(i*53+7)%100,(i*29+11)%100,.35+i%3*.2,'#d9e6ea')
  for(const s of [[14,30,26,20,38,28,35,44,20,46,14,30],[58,64,70,56,82,62,88,78],[60,18,72,26,84,20,92,34]]){line(c,'#e5b86a88',.7,...s);for(let i=0;i<s.length;i+=2)dot(c,s[i],s[i+1],1.5,'#ffe3a4')}},C.gold),'wood',.03,'The sky over Bellweather, on a night with no cloud.')
 const steps=can(group(studyE),'wood',.01,'Three steps, for the top shelf.');for(const j of [0,1,2])box(steps,C.wood,-.05,.3+j*.34,.75-j*.24,.8,.08,.34);for(const x of [-.4,.3])rod(steps,C.oak,[x,0,.98],[x,1.18,.12],.045)
 carpet(study,.5,.55,5.4,3.9,c=>{fill(c,'#7b2f2a');for(const [i,col] of [[3,'#e2ac5c'],[5,'#23384a'],[11,'#e2ac5c'],[12.5,'#7b2f2a']]){c.fillStyle=col;c.fillRect(i*.72,i,100-i*1.44,100-i*2)}
  for(let i=0;i<3;i++){const x=27+i*23;c.fillStyle='#e2ac5c';c.beginPath();c.moveTo(x,28);c.lineTo(x+9,50);c.lineTo(x,72);c.lineTo(x-9,50);c.fill();c.fillStyle='#23384a';c.beginPath();c.moveTo(x,36);c.lineTo(x+5.4,50);c.lineTo(x,64);c.lineTo(x-5.4,50);c.fill()}
  for(let i=0;i<16;i++)for(const y of [8,92])dot(c,8+i*5.6,y,1.1,'#e2ac5c')})

 // Bedroom: bunting, a wardrobe and somewhere to brush your hair.
 const [bedW,bedN,bedS,bedE]=walls(bedroom)
 for(const [wall,from,n] of [[bedN,-3.7,9],[bedW,.95,5]])each(n,i=>{const x=from+i*.52,y=4-.14*sin(i/(n-1)*pi);rod(wall,linen,[x-.26,4-.14*sin(Math.max(0,i-.5)/(n-1)*pi),.16],[x+.26,4-.14*sin(Math.min(n-1,i+.5)/(n-1)*pi),.16],.012);const f=cyl(wall,[C.red,C.gold,C.teal,linen][i%4],x,y-.2,.16,.21,.36,0,3);f.rotation.y=pi;f.scale.z=.12})
 box(bedN,C.oak,-1.85,3.02,.3,2.5,.09,.48);for(const x of [-2.8,-.9])box(bedN,C.wood,x,2.88,.24,.08,.24,.36)
 const boat=can(group(bedN,-2.45,3.07,.3),'toy',.22,'It has never been in the water.');box(boat,C.red,0,.12,0,.62,.16,.22);rod(boat,C.wood,[0,.16,0],[0,.74,0],.016);const sail=cyl(boat,linen,.02,.48,0,.02,.46,.26,3);sail.scale.z=.12
 each(3,i=>book(bedN,-1.72+i*.2,3.07,.3,i+1,.17,.4+i%2*.08));ball(bedN,0x4a8fae,-.95,3.25,.3,.18);box(bedN,linen,-.95,3.25,.3,.37,.035,.37)
 const robe=can(group(bedS,-1.85,0,.62),'wood',.01,'Your old school coat is in here. One sleeve would fit.')
 box(robe,C.wood,0,1.86,0,2.6,3.5,1.1);box(robe,C.oak,0,3.64,.02,2.8,.12,1.26);box(robe,C.dark,0,.12,.02,2.66,.2,1.14)
 for(const j of [-1,1]){box(robe,C.oak,j*.63,1.9,.56,1.18,3.2,.06);for(const [y,h] of [[2.72,1.3],[1.1,1.4]])box(robe,C.wood,j*.63,y,.6,.86,h,.03);ball(robe,C.gold,j*.14,1.86,.63,.055)}
 trunk(robe,-.45,3.7,0,1.3,.46,.7,0x3c6e8f,.12);cyl(robe,rose,.75,3.86,0,.34,.32,.34,18);cyl(robe,linen,.75,4.02,0,.36,.05,.36,18)
 const vanity=can(cupboard(bedE,-1.95,.5,2,1.02,.76,3,1,C.wood,C.oak),'glass',.012,'Three bottles, all empty. They still smell nice.')
 disk(vanity,C.gold,0,2,-.24,.68,.09);disk(vanity,0x9fd0d4,0,2,-.18,.58,.04);box(vanity,C.gold,0,1.2,-.24,.5,.26,.12)
 each(3,i=>{cyl(vanity,[rose,plum,C.teal][i],.55+i*.18,1.18,-.05+i%2*.12,.05,.18,.07,10);ball(vanity,C.gold,.55+i*.18,1.3,-.05+i%2*.12,.035)});box(vanity,C.dark,-.62,1.1,.08,.36,.05,.14)
 const seat=can(group(bedE,-1.95,0,1.35),'cloth',.06,'You used to stand on it to reach the mirror.');cushion(seat,plum,0,.66,0,.86,.2,.6);for(const a of [-1,1])for(const b of [-1,1])rod(seat,C.wood,[a*.32,.58,b*.2],[a*.36,0,b*.24],.04)
 rod(bedE,C.gold,[3.4,2.76,.05],[3.4,2.84,.3],.03);coat(bedE,3.4,2.74,0xb9564a,1.75,linen,'Your dressing gown. The sleeves used to cover your hands.')
 plait(bedroom,1.15,1.15,3.5,3.5,['#f3e6c8','#8d6aa5','#f3e6c8','#5a8f8a','#f3e6c8','#d0705c'])

 // Attic: rough boards, roof timbers and everything nobody could throw away.
 const [atticW,atticN,atticS,atticE]=walls(attic)
 each(7,i=>box(attic,[0x8d6242,0x9a6c49,0x855a3c][i%3],0,.05,(i-3)*1.195,8.34,.04,1.17))
 for(const wall of walls(attic))for(const j of [-1,1]){box(wall,C.dark,j*3.36,3.66,.2,1.75,.2,.24).rotation.z=-j*.86}
 const pile=can(group(atticN,-2.35,0,.72),'wood',.03,'Two trunks and a hat box. Nobody is going anywhere.');trunk(pile,0,0,0,2.2,1,1.1,C.teal);trunk(pile,-.2,1,-.02,1.5,.62,.86,0x8a4a34,.1);cyl(pile,linen,-.25,1.8,-.02,.4,.36,.4,18);cyl(pile,C.red,-.25,1.99,-.02,.43,.07,.43,18)
 const kite=can(group(atticW,2.55,2.75,.2),'cloth',.2,'The kite from the photograph. It is smaller than you remember.');kite.rotation.z=.32
 const cloth=cyl(kite,C.red,0,.12,0,.66,.03,.66,4);cloth.rotation.x=pi/2;cloth.scale.z=1.3
 rod(kite,C.oak,[0,-.74,.03],[0,.98,.03],.022);rod(kite,C.oak,[-.64,.12,.03],[.64,.12,.03],.022);{let from=[0,-.72,.02];each(4,i=>{const at=[.12*sin(i*1.5),-.95-i*.24,.02];rod(kite,C.dark,from,at,.009);from=at;box(kite,i%2?C.gold:linen,...at,.24,.1,.02).rotation.z=i%2?.5:-.5})}
 // The rocking horse.
 const horse=can(group(atticS,-1.7,0,1.35,.35),'toy',.17,'His name is Captain. He has not forgotten you.')
 for(const z of [-.27,.27]){each(5,i=>{const a=(i-2)*.34;if(i<4)rod(horse,C.red,[1.9*sin(a),1.98-1.9*cos(a),z],[1.9*sin(a+.34),1.98-1.9*cos(a+.34),z],.055)});for(const x of [-.46,.46])rod(horse,linen,[x*.8,1.02,z*.6],[x*1.15,.24,z],.07)}
 ball(horse,linen,0,1.1,0,.72,.34,.3);rod(horse,linen,[.48,1.2,0],[.82,1.78,0],.17);ball(horse,linen,.98,1.82,0,.33,.17,.15);for(const z of [-.09,.09]){ball(horse,linen,.78,2.02,z,.05,.11,.04);ball(horse,C.navy,1.06,1.88,z*1.5,.03)}
 each(5,i=>ball(horse,C.oak,.46+i*.09,1.45+i*.13,0,.1,.12,.07));rod(horse,C.oak,[-.66,1.2,0],[-.98,.72,0],.07);box(horse,C.red,-.04,1.42,0,.52,.09,.5);rod(horse,C.gold,[.62,1.5,-.3],[.62,1.5,.3],.03)
 const rolls=can(group(atticS),'cloth',.008,'Carpets that did not fit anywhere.')
 each(3,i=>{const x=-3.5+i*.3,h=2.5-i*.35;rod(rolls,[plum,C.teal,rose][i],[x,.05,.5+i*.14],[x-.05,h,.16+i*.1],.15);rod(rolls,linen,[x-.05,h-.02,.165+i*.1],[x-.05,h+.03,.155+i*.1],.1)})
 // Old frames turned to the wall, and a sledge.
 const spare=can(group(atticE),'wood',.008,'Empty frames, turned to the wall.')
 each(3,i=>{const f=group(spare,-2.5+i*.52,.72+i%2*.14,.28+i*.07);f.rotation.x=-.12;box(f,[C.gold,C.oak,C.wood][i],0,0,0,1.25-i*.1,1.36+i%2*.28,.06);box(f,0xc9b48c,0,0,.035,1.03-i*.1,1.14+i%2*.28,.02);box(f,C.oak,0,0,.05,1.03-i*.1,.06,.02)})
 const sledge=can(group(atticE,-.15,1.55,.24),'wood',.07,'Very fast downhill. No use otherwise.');sledge.rotation.z=.12;for(const x of [-.26,.26]){rod(sledge,C.red,[x,-1.25,0],[x,1,0],.045);rod(sledge,C.red,[x,1,0],[x,1.28,.2],.045)}each(5,i=>box(sledge,C.oak,0,-.85+i*.4,.05,.74,.16,.05))

 // Workshop: tools on their hooks, half a street on the bench, the big cogs up on the wall.
 const [,shopN,shopS,shopE]=walls(shop)
 const pegs=can(group(shopN,-2.55,2.72,.1),'metal',.015,'Every tool is back on its hook.');box(pegs,C.oak,0,0,0,2.6,1.75,.08);box(pegs,0xd9a463,0,0,.03,2.44,1.6,.05)
 rod(pegs,C.wood,[-.95,-.55,.12],[-.95,.35,.12],.05);box(pegs,iron,-.95,.45,.12,.44,.2,.14)
 rod(pegs,iron,[-.45,-.45,.12],[-.45,.35,.12],.05);disk(pegs,iron,-.45,.45,.12,.16,.07);disk(pegs,0xd9a463,-.45,.52,.13,.08,.08);disk(pegs,iron,-.45,-.52,.12,.12,.07)
 box(pegs,C.steel,.2,-.05,.1,.24,1,.03).rotation.z=.12;box(pegs,C.wood,.28,.56,.12,.34,.28,.07).rotation.z=.12
 rod(pegs,C.red,[.75,.1,.12],[.75,.55,.12],.075);rod(pegs,C.steel,[.75,-.5,.12],[.75,.1,.12],.03);rod(pegs,C.gold,[1.05,.1,.12],[1.05,.5,.12],.06);rod(pegs,C.steel,[1.05,-.3,.12],[1.05,.1,.12],.024)
 const work=can(stand(shopS,-1.75,.72,3.4,1.12,1.1,0xd39a5c,C.dark),'wood',.008,'Three more houses for the model. One still needs a roof.');box(work,C.dark,0,.4,0,3.1,.08,.9)
 box(work,iron,-1.35,1.3,.36,.3,.28,.34);box(work,C.steel,-1.35,1.44,.4,.5,.12,.1);box(work,C.steel,-1.35,1.44,.56,.5,.12,.1);rod(work,C.gold,[-1.35,1.32,.5],[-1.35,1.32,.86],.03);rod(work,C.gold,[-1.5,1.32,.84],[-1.2,1.32,.84],.02)
 each(3,i=>{const g=group(work,-.45+i*.62,1.17,-.1,.2-i*.15);box(g,linen,0,.2,0,.46,.4,.42);if(i<2){const r=cyl(g,[C.teal,brick][i],0,.55,0,0,.34,.42,4);r.rotation.y=pi/4}box(g,C.navy,.02,.17,.215,.12,.22,.01)})
 each(4,i=>{const x=.95+i%2*.3,z=.1+Math.floor(i/2)*.28;cyl(work,C.steel,x,1.27,z,.11,.2,.11,12);cyl(work,[C.red,C.gold,C.teal,plum][i],x,1.375,z,.095,.02,.095,12)});rod(work,C.oak,[1.45,1.2,.3],[1.3,1.5,.05],.02)
 each(4,i=>trunk(work,-1.1+i*.75,.44,0,.58,.36-i%2*.08,.6,[C.oak,C.wood,straw,C.wood][i]))
 const cog=(p,x,y,r,n,col,z=.16)=>{const g=group(p,x,y,z);disk(g,col,0,0,0,r,.12);each(n,i=>{const a=i*2*pi/n;box(g,col,(r+.06)*sin(a),(r+.06)*cos(a),0,r*3.3/n,.2,.12).rotation.z=-a});disk(g,C.dark,0,0,.045,r*.62,.05);for(const a of [0,pi/2])box(g,col,0,0,.06,r*1.4,r*.2,.05).rotation.z=a+.4;disk(g,col,0,0,.08,r*.24,.07);disk(g,C.dark,0,0,.12,r*.09,.03);return g}
 // Turn one cog and the others follow, each the opposite way to its neighbour.
 const cogs=[[-2.6,2.95,.72,14,C.gold,1],[-1.38,2.35,.46,10,C.teal,-1],[-1.1,3.35,.52,10,C.oak,-1],[-.18,2.75,.34,8,0xb9564a,1]].map(([x,y,r,n,col,way])=>{const g=can(cog(shopE,x,y,r,n,col),'cogs',0,'Turn one and they all go.');g.userData.poke.step=way*.6/r;return g})
 for(const g of cogs)g.userData.poke.mates=cogs
 each(5,i=>rod(shopE,[C.oak,0xd39a5c,C.wood,0xd39a5c,C.oak][i],[-3.55+i*.24,.02,.62-i*.03],[-3.5+i*.21,2.1+(i*7)%4*.25,.16],.075))
 const bin=can(group(shopE,-1.6,0,.6),'metal',.02,'Spare cogs. There are always a few left over.');box(bin,C.wood,0,.36,0,1.5,.7,.8);each(6,i=>disk(bin,i%2?C.gold:C.steel,-.5+i*.2,.74+i%2*.08,-.15+i%3*.15,.17,.06).rotation.set(1.2,0,i*.5))
 for(const [x,z,r,col] of [[1.9,2.9,.2,C.red],[2.25,2.75,.1,C.red],[1.4,2.35,.13,C.teal],[2.6,2.3,.16,C.gold],[.9,2.85,.09,C.teal],[-2.7,2.2,.1,C.gold]])cyl(shop,col,x,.045,z,r,.02,r,12)

 // Clock tower: louvres to let the bells out, the clock weights and a pipe from the brass ear.
 const [,,towerS,towerE]=walls(tower)
 const vent=(p,x)=>{const g=can(group(p,x,1.45,.05),'wood',.004,'They let the bells out and keep the birds out. Mica gets in anyway.');disk(g,stone,0,1.35,.04,1.12,.14);box(g,stone,0,.62,.04,2.24,1.5,.14);disk(g,0xa8cfe0,0,1.35,.1,.9,.06);box(g,0xa8cfe0,0,.65,.1,1.8,1.4,.06);each(8,i=>{const y=.08+i*.28;box(g,C.wood,0,y,.145,y<1.35?1.78:1.92*Math.sqrt(.81-(y-1.27)**2),.17,.03)})
  box(g,stone,0,-.18,.12,2.5,.14,.36)}
 vent(towerS,-1.9);vent(towerS,1.7);vent(towerE,1.7)
 for(const [x,y] of [[-2.7,1.3],[-1.7,2.05]]){const g=can(group(towerE,x,4.3,.5),'weight',.05,D=>D.dial?'They are on their way down again.':'They stopped halfway down.'),b=y-4.3;rod(g,linen,[0,0,0],[0,b,0],.022);cyl(g,iron,0,b-.42,0,.26,.84,.26,16);for(const e of [.02,.82])cyl(g,C.gold,0,b-e,0,.27,.06,.27,16)}
 const pipe=can(group(towerE,-.35),'horn',.006,'It goes up to the brass ear on the roof.');rod(pipe,C.gold,[0,4.35,.3],[0,1.6,.3],.09);for(const y of [3.7,2.3])box(pipe,C.dark,0,y,.2,.34,.12,.24);cyl(pipe,C.gold,0,1.5,.5,.3,.42,.09,18).rotation.x=pi/2
 const coil=can(group(towerS,-.15,.09,.8),'cloth',.04,'Spare bell rope.');each(3,i=>cyl(coil,i%2?0xc9b48c:linen,0,i*.09,0,.42-i*.03,.085,.42-i*.03,20));cyl(coil,C.dark,0,.24,0,.2,.05,.2,16)
 return {atlas,letters}
}
