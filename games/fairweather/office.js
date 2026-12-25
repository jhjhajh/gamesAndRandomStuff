// The forecast office under the roof: the board for a whole week, two doors that are shut, and between them the beam that only ever lets one of them open.
// The board is looked at from the middle of the room and the beam from the south wall, so nothing tall stands in between.
import {joinery,tone} from '../common/joinery.js'
import {stander} from '../common/acting.js'
import {umbrella} from './folk.js'
import {star,plate,weatherSign,placeSign,ground,pen,ink} from './signs.js'
import {days,far,wishes} from './house-rules.js'
import {BLUE,YELLOW,notice} from './meadow.js'
const {sin,cos,abs,min,sqrt,exp,PI:pi,round}=Math,each=(n,f)=>Array.from({length:n},(_,i)=>f(i)),both=f=>[-1,1].map(f)
// How far the wall is, how high it is, and the tip of the roof. The beam is level at LEVEL and hangs lower at both ends as long as nothing sticks in its gap.
const R=4.5,HIGH=3.2,TIP=5.2,LEVEL=2.17,AWAY=9.5*pi/12
// What everybody has written on their form, two wishes each, and where the form comes from.
const forms=['bells','star','needle','wax'],asks=[['Tilda',['no wind','on Monday'],['snow on one day,','just the one']],['Bruno',['snow','on Saturday'],['sun on one day','and no more']],['Signe',['never wind','two days running'],['no snow','on Monday']],['Otis',['no sun','on Monday'],['no wind','on Saturday']],['Una',['rain on Thursday,','in the garden']],['Ivo',['sun on Thursday,','in the garden']]]

export function office(k,zone,{says,flat,rnd}){
 const {T,group,mesh,box,cyl,disk,ball,rod,hoop,facets,paint,parts,c:C}=k,{gold,dark,oak,wood}=C,{panel,pull}=joinery(k),own=g=>{g.userData.own=true;return g}
 const at=(r,a,y=0)=>[r*sin(a),y,r*cos(a)],side=(p,a,r=R)=>group(p,r*sin(a),0,r*cos(a),a+pi),two=f=>both(s=>f(s,s<0?BLUE:YELLOW)),turns=list=>{let n=0;return()=>list[n++%list.length]}
 // Something that gives light by itself, or lies on top as a shadow. No finger finds it.
 const glow=(p,x,y,z,w,h,f)=>{const m=mesh(p,new T.PlaneGeometry(w,h),0,x,y,z);m.material=new T.MeshBasicMaterial({map:paint(c=>{c.clearRect(0,0,100,100);f(c)},w/h),transparent:true,depthWrite:false});m.castShadow=false;m.raycast=()=>{};return m}
 const fade=(c,...stops)=>{const l=c.createLinearGradient(0,0,0,100);stops.forEach(([t,v])=>l.addColorStop(t,v));c.fillStyle=l;c.fillRect(0,0,100,100)}

 // ── The room ──
 const shell=own(group(zone));for(let z=-R;z<R;z+=.4){const l=sqrt(Math.max(.2,(R+.15)**2-(z+.2)**2));let x=-l;while(x<l-.01){const w=min(l-x,rnd(1.2,2.8));box(shell,tone(0xb98352,rnd(.86,1.12)),x+w/2,-.025,z+.2,w-.012,.05,.388);x+=w}}
 cyl(shell,0x3a2618,0,-.09,0,R+.2,.06,R+.2,30)
 each(24,i=>{const g=side(shell,(i+.5)*pi/12,R+.1),cream=tone(0xf0e2c2,rnd(.97,1.02));if(i===9||i===14)box(g,cream,0,2.75,0,1.24,1.1,.2);else{box(g,cream,0,2.15,0,1.24,2.3,.2);box(g,tone(0x8f5f3e,rnd(.92,1.05)),0,.5,.03,1.24,1,.2);both(s=>panel(g,0x8f5f3e,s*.3,.56,.13,.5,.72));box(g,0x6b4230,0,1.04,.06,1.24,.07,.22);box(g,0x6b4230,0,.08,.06,1.24,.16,.22)}box(g,wood,0,3.24,.05,1.26,.16,.28)})
 each(12,i=>{if(i!==6)box(side(shell,i*pi/6,R+.03),0x5b3a28,0,1.6,0,.13,3.2,.17);rod(shell,0x5b3a28,at(R+.1,(i+.5)*pi/6,HIGH+.04),[0,TIP-.12,0],.075)})
 each(48,i=>facets(shell,tone(0xa9794f,rnd(.8,1.04)),[[at(R+.35,(i+1)*pi/24,HIGH+.02),at(R+.35,i*pi/24,HIGH+.02),[0,TIP,0]]]));ball(shell,gold,0,TIP-.25,0,.16);shell.traverse(o=>{o.castShadow=false})
 two((s,c)=>{const g=group(zone,s*.92,2.72,.5);rod(g,dark,[0,.1,0],[0,1.95,0],.014);mesh(g,new T.ConeGeometry(.27,.22,24),c,0,.06,0);ball(g,0xfff0c4,0,-.05,0,.08);const l=new T.PointLight(0xffdca8,3.1,7.5);l.position.set(0,-.2,0);g.add(l)})
 // A rug in two halves, on the way from one door to the other.
 {const g=says(group(zone,0,.012,-.5),'cloth','Two halves of a rug. From below somebody has sewn them together.'),m=mesh(g,new T.CircleGeometry(1.5,48),0,0,0,0);m.rotation.x=-pi/2;m.material=k.lit(paint(c=>{for(const s of [0,1]){c.fillStyle=s?'#e3a83a':'#3c6ea8';c.fillRect(s*50,0,50,100)}c.lineWidth=3;for(const [r,d] of [[46,'#fbf1d8'],[38,'#8a3d2c'],[20,'#fbf1d8']]){c.strokeStyle=d;c.beginPath();c.arc(50,50,r,0,7);c.stroke()}c.strokeStyle='#4a2c1c';c.lineWidth=.7;for(let i=0;i<24;i++){c.beginPath();c.moveTo(48.6,3+i*4);c.lineTo(51.4,5+i*4);c.stroke()}}))}

 // ── The window ──
 // It shows the table on the meadow. Whatever is still missing there has been drawn on the glass.
 const W=1.9,H=1.66,win=says(group(zone,0,1.72,-R+.13),'glass',D=>{const l=[['pumpkin','a pumpkin'],['bench','a bench'],['bunting','the flags'],['van','an ice cream van']].filter(([n])=>!D[n]).map(v=>v[1]);return D.both?'They are all out there. Somebody has left the light on in here.':l.length?'You can see the table from here. Somebody has drawn on the glass what it still needs: '+l.join(', ').replace(/, ([^,]*)$/,' and $1')+'.':'The table has everything now. Nobody is sitting at it.'},'Window')
 for(const [x,y,w,h] of [[0,H/2+.05,W+.24,.13],[0,-H/2-.05,W+.3,.12],[-W/2-.05,0,.13,H],[W/2+.05,0,.13,H]])box(win,0x5b3a28,x,y,0,w,h,.2);box(win,wood,0,-H/2-.11,.12,W+.4,.05,.24);both(s=>box(win,0x5b3a28,s*.32,0,.03,.045,H,.05))
 two((s,c)=>{const g=group(win,s*(W/2+.02),0,.14);each(5,j=>{box(g,tone(c,j%2?.8:1.05),s*(.1-j*.075),-.03,j%2*.02,.08,H+.18,.03).userData.soft=true});rod(g,gold,[s*.2,H/2+.1,0],[-s*W/2,H/2+.1,0],.016)})
 const line=(c,...l)=>{c.beginPath();l.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))},flags=c=>{c.beginPath();for(let i=0;i<9;i++){const x=12+i*8.6,y=48+7*sin((i+.4)/9*pi);c.moveTo(x,y);c.lineTo(x+6,y+.4);c.lineTo(x+3,y+7);c.closePath()}}
 const things={pumpkin:['#e8862e',c=>{c.beginPath();c.ellipse(47,72,5.6,4.6,0,0,7)}],bench:['#8a5a3a',c=>line(c,[14,82],[34,82],[34,91],[32,91],[32,86],[16,86],[16,91],[14,91],[14,82])],bunting:['#c43f2b',flags],van:['#f3d3dc',c=>line(c,[72,74],[72,60],[84,60],[90,66],[90,74],[72,74])]}
 glow(win,0,0,.02,W,H,c=>{fade(c,[0,'#8fc0e4'],[.42,'#dcecf0'],[.43,'#9fc08a'],[1,'#7fa85a']);c.fillStyle='#86a97c';c.beginPath();c.moveTo(0,46);c.quadraticCurveTo(24,30,50,43);c.quadraticCurveTo(78,33,100,45);c.lineTo(100,56);c.lineTo(0,56);c.fill();c.fillStyle='#ffffff';for(const [x,y,r] of [[18,14,6],[25,12,8],[33,15,6],[70,20,5],[77,18,7]]){c.beginPath();c.ellipse(x,y,r,r*.62,0,0,7);c.fill()}
  c.strokeStyle='#5b4434';c.lineWidth=1.4;for(const x of [9,91]){line(c,[x,46],[x,80]);c.stroke()}c.fillStyle='#fdf8ea';line(c,[27,76],[73,76],[77,85],[23,85]);c.fill();c.fillStyle='#d8cfb8';for(let i=0;i<5;i++){c.fillRect(30+i*9,76.6,4,1.4)}})
 const seen=Object.fromEntries(Object.entries(things).map(([n,[color,path]])=>[n,[glow(win,0,0,.024,W,H,c=>{path(c);c.fillStyle=color;c.fill();c.strokeStyle='#4a2c1c';c.lineWidth=.7;c.stroke();if(n==='van'){c.fillStyle='#4a2c1c';for(const x of [76,86]){c.beginPath();c.ellipse(x,74.5,2.2,2,0,0,7);c.fill()}}}),glow(win,0,0,.026,W,H,c=>{path(c);c.setLineDash([2.2,1.6]);c.lineCap='round';c.strokeStyle='#ffffff';c.lineWidth=1.3;c.stroke()})]]))
 const crowd=glow(win,0,0,.028,W,H,c=>[0x2c62a6,0xc43f2b,0x6d4b86,0xf0b32c,0x3f7f4a,0x8a5a3a,0x1d8ca6,0xe0a02a,0xb8432f,0x24476f].forEach((v,i)=>{const x=28+i*4.9,y=i%2?80:70;c.fillStyle='#'+v.toString(16).padStart(6,'0');c.beginPath();c.ellipse(x,y+4,1.9,3.2,0,0,7);c.fill();c.fillStyle='#e8b68c';c.beginPath();c.arc(x,y-.6,1.5,0,7);c.fill()}))

 // ── Two doors ──
 // Light comes out under both, and now and then somebody stands in it.
 let twins=false,open=null
 const talk=[[D=>D.week?'“We can’t come out,” says the blue door. “Not both. It’s the beam.”':'',turns(['“It is not locked,” says the blue door. “It only doesn’t open.”','“Is he listening?” asks the blue door.','“I have no opinion,” says the blue door. “I have written it down for you.”'])],[D=>D.week?['pumpkin','bench','bunting','van'].every(n=>D[n])?'“There is something on the meadow,” says the yellow door. “I am only saying.”':'“What would we come out for?” says the yellow door.':'',turns(['“Is she still in there?” asks the yellow door.','“I’m not at home,” says the yellow door.','“Tell her I’m not listening,” says the yellow door.'])]]
 const doors=two((s,c)=>{
  const i=s<0?0:1,g=side(zone,s*AWAY),den=own(group(g)),leaf=own(says(group(g,s*.49,0,.03),'knock',D=>D.both?'It stands open. It had forgotten that it could.':talk[i][0](D)||talk[i][1](),s<0?'Blue door':'Yellow door')),m=-s*.49;den.visible=false
  leaf.userData.as=()=>twins==='now'?s<0?'blue':'yellow':'';both(q=>box(g,0x5b3a28,q*.57,1.08,0,.15,2.16,.3));box(g,0x5b3a28,0,2.2,0,1.32,.14,.32);k.plaque(g,s<0?'UNA':'IVO',0,2.42,.03,.5,.15)
  box(den,tone(c,1.1),0,1.15,-1.15,1.5,2.4,.06);both(q=>box(den,tone(c,.85),q*.66,1.15,-.62,.06,2.4,1.1));box(den,tone(c,.7),0,2.24,-.62,1.4,.06,1.1);box(den,0xb98352,0,-.02,-.62,1.4,.05,1.2);box(den,oak,-s*.36,.72,-.95,.5,.05,.3);ball(den,0xfff0c4,-s*.36,1.02,-.95,.12);cyl(den,gold,-s*.36,.84,-.95,.03,.2,.06,12);disk(den,0xfbf1d8,s*.26,1.6,-1.1,.17,.03)
  box(leaf,c,m,1.055,0,.97,2.02,.07);both(q=>{panel(leaf,c,m+q*.225,.6,.035,.37,.8);panel(leaf,c,m+q*.225,1.52,.035,.37,.82)});pull(leaf,m-s*.37,1.02,.05,.045);ball(leaf,gold,m-s*.37,1.02,-.08,.045)
  const gap=box(g,0xffdc94,0,.022,.02,.96,.044,.03),shine=glow(g,0,.016,.32,.98,.5,c=>fade(c,[0,'rgba(255,216,130,.8)'],[1,'rgba(255,216,130,0)'])),feet=own(group(g));gap.material=new T.MeshBasicMaterial({color:0xffdc94});gap.castShadow=false;shine.rotation.x=-pi/2
  both(q=>{glow(feet,q*.12,.02,.24,.13,.36,c=>fade(c,[0,'rgba(58,32,14,.85)'],[1,'rgba(58,32,14,0)'])).rotation.x=-pi/2;box(feet,0x4a2c1a,q*.12,.024,.026,.12,.046,.024)})
  const host=own(group(g,0,0,-.5));host.visible=false;cyl(host,0xffffff,0,.65,0,.2,1.3,.22,10);const f=k.embody(host,s<0?'una':'ivo',stander),hit=parts(g,'both',i+1,0,0,.08);box(hit,0xffffff,0,1.05,0,1.05,2.1,.1).layers.set(1);return {s,g,leaf,den,feet,host,f,hit,x:s*.8}
 })

 // ── The beam ──
 // Two halves with a gap between them, in an iron strap that hangs from the roof. A half that hangs down is in the way of its door.
 const beam=group(zone,0,0,-2.95,0,'both')
 rod(beam,dark,[0,LEVEL+.44,0],[0,4.05,0],.03);for(const y of [LEVEL+.42,LEVEL-.15])box(beam,dark,0,y,0,.46,.05,.24);both(s=>box(beam,dark,s*.21,LEVEL+.135,0,.045,.6,.24));k.plaque(beam,'ONE AT A TIME',0,LEVEL+.56,.03,.72,.13)
 const halves=two((s,c)=>{const g=own(group(beam,0,LEVEL,0));box(g,0xa06a40,s*1.27,0,0,2.38,.17,.17);box(g,0xf0cd98,s*.088,0,0,.014,.172,.172);for(const x of [.5,1.35,1.95])box(g,dark,s*x,0,0,.06,.19,.19);box(g,c,s*2.28,0,0,.32,.18,.18);each(5,i=>ball(g,0x6b4428,s*(.75+i*.24),.01+i%2*.03,.086,.035,.022,.006));const hit=parts(beam,'both',s<0?1:2,0,LEVEL,0);box(hit,0xffffff,s*1.4,0,0,2.1,.5,.3).layers.set(1);return g})
 const gap=parts(beam,'both',0,0,LEVEL,0),wedge=own(group(gap,0,.3,0));box(gap,0xffffff,0,.05,.06,.56,.95,.36).layers.set(1);wedge.visible=false;umbrella(k,wedge,{colour:'yellow'})

 // ── The board ──
 // On a wide screen each day is a column, on a tall one a row. Whoever turns the phone finds it hung the other way.
 const B=group(zone,-3.62,0,0,pi/2,'week'),wide=own(group(B)),high=own(group(B)),felt='#2f4a47',label=(p,x,y,w,h,s,n,color='#fbf1d8',bg=felt,style)=>flat(p,x,y,.034,w,h,c=>{c.fillStyle=bg;c.fillRect(0,0,100,100);notice(c,s,n,color,style)})
 for(const [p,y,w,h] of [[wide,1.735,4.52,2.7],[high,1.58,1.76,2.28]]){box(p,wood,0,y,-.03,w+.14,h+.12,.07);box(p,0x2f4a47,0,y,.01,w,h,.02);both(s=>box(p,wood,s*(w/2-.1),(y-h/2)/2,-.04,.12,y-h/2,.09));box(p,gold,0,y+h/2+.075,-.02,w+.2,.03,.1)}
 const plates=[own(group(wide,0,0,0,0,'quarter')),own(group(high,0,0,0,0,'quarter'))],brass='#d9a044',ivos='italic 600'
 label(plates[0],-.72,2.99,3.02,.15,'NEVER MORE THAN A QUARTER A NIGHT. Think of the cups. U.',59,'#3a2413',brass);label(plates[0],1.5,2.99,1.42,.15,'The cups are fine. I.',72,'#3a2413',brass,ivos);label(plates[1],0,2.665,1.7,.09,'NEVER MORE THAN A QUARTER A NIGHT.',78,'#3a2413',brass);label(plates[1],-.36,2.575,.98,.09,'Think of the cups. U.',78,'#3a2413',brass);label(plates[1],.49,2.575,.72,.09,'The cups are fine. I.',72,'#3a2413',brass,ivos)
 const cx=i=>-1.68+.54*i,ry=i=>2.2-.235*i;days.forEach((d,i)=>{label(wide,cx(i),2.79,.53,.12,d.toUpperCase(),57);label(high,-.745,ry(i),.25,.12,d.slice(0,3).toUpperCase(),76)})
 const face=k.lit(paint(c=>star(c,50,50,49)),1.08),under=k.lit(paint(c=>plate(c,22)),1.05)
 const discs=each(7,i=>{const g=parts(B,'week',i,0,0,.03),turn=own(group(g,0,0,.02));mesh(g,new T.PlaneGeometry(.52,.52),0,0,0,.002).material=under;disk(turn,gold,0,0,0,.22,.03);mesh(turn,new T.CircleGeometry(.212,48),0,0,0,.018).material=face;box(g,0xffffff,0,0,.03,.54,.55,.08).layers.set(1);return {g,turn}})
 // The eight things a place can get: one weather, or two at once. Each small picture shows one of them.
 const PW=.47,PH=.29,sheet=paint(c=>{for(let q=0;q<8;q++){const x=q%4*25,y=(q>>2)*50,a=q>>1,b=(a+1)%4;c.fillStyle=ground[a];c.fillRect(x,y,25,50);if(q%2){c.fillStyle=ground[b];line(c,[x+25,y],[x+25,y+50],[x+8,y+50],[x+17,y]);c.fill()}weatherSign(c,a,x+(q%2?6.6:12.5),y+25,q%2?33:40,pen[a]);if(q%2)weatherSign(c,b,x+18.6,y+25,33,pen[b]);c.strokeStyle='#fbf1d8';c.lineWidth=1;c.strokeRect(x,y,25,50)}},4*PW/PH/2)
 const cells=each(8,q=>{const u=q%4/4,v=1-(q>>2)/2;return new T.BufferGeometry([-PW/2,-PH/2,0,PW/2,-PH/2,0,PW/2,PH/2,0,-PW/2,PH/2,0],[u,v-.5,u+.25,v-.5,u+.25,v,u,v],[0,1,2,0,2,3])}),pics=each(7,()=>each(4,()=>{const m=mesh(B,cells[0],0,0,0,.034);m.material=k.lit(sheet,1.06);return {m,q:-1,s:1,k:1}}))
 const signs=each(4,i=>{const m=mesh(B,new T.CircleGeometry(.09,30),0,0,0,.034);m.material=k.lit(paint(c=>{k.fill(c,'#fbf1d8');placeSign(c,i,50,50,60,ink[i])}),1.05);return m})
 // A pawl between each two discs. It breaks open when they are too far apart.
 const pawls=each(6,()=>{const g=group(B,0,0,.075),fine=own(group(g)),bad=own(group(g));box(fine,gold,0,0,0,.13,.04,.02);both(s=>{ball(fine,dark,s*.05,0,.012,.014);const q=group(bad,s*.045,s*.025,0);q.rotation.z=.85;box(q,0xe0452c,0,0,0,.11,.045,.024)});return {g,fine,bad}})
 // The forms, with a flag at each wish. On a tall screen there is only room for the sign. The words are on the card then.
 const script=(c,s,x,y,n,color,style='600')=>{c.save();c.translate(x,y);c.scale(min(1,1/c.shape),min(1,c.shape));c.fillStyle=color;c.font=style+' '+n+'px "DM Sans",sans-serif';c.textAlign='left';c.fillText(s,0,0);c.restore()},marks=[]
 const notes=asks.map(([who,...l],i)=>{
  const g=own(group(B,0,0,.03)),twin=i>3,dye=twin?i<5?'#24528c':'#9a5f0c':ink[i],y0=twin?52:44,long=own(group(g)),short=own(group(g)),m=mesh(long,new T.PlaneGeometry(.7,.42),0,0,0,.004),q=mesh(short,new T.PlaneGeometry(.275,.18),0,0,0,.004);g.visible=false
  m.material=k.lit(paint(c=>{k.fill(c,twin?i<5?'#d6e4f4':'#fbeab4':'#fbf6e6');c.fillStyle=dye;c.fillRect(0,0,100,4);if(!twin)placeSign(c,i,10,18,21,dye);script(c,who,twin?6:19,19,17,dye,'700');l.forEach((w,j)=>w.forEach((s,n)=>script(c,s,6,y0+j*30+n*14,14.5,'#33291f')))},.7/.42),1.04);ball(long,gold,0,.185,.015,.016)
  q.material=k.lit(paint(c=>{k.fill(c,twin?i<5?'#d6e4f4':'#fbeab4':'#fbf6e6');c.fillStyle=dye;c.fillRect(0,0,100,7);twin?weatherSign(c,i<5?0:3,30,54,62,i<5?'#3d74ad':'#d98a1a'):placeSign(c,i,27,54,62,dye)},.275/.18),1.04)
  l.forEach((_,j)=>{const f=group(g,0,0,.012),up=own(group(f)),down=own(group(f));for(const [q,c] of [[up,twin?i<5?0x2c62a6:0xe39a1c:0x3f8f3a],[down,0xb3a998]]){rod(q,q===up?dark:0x9a9084,[0,0,0],[0,.115,0],.007);facets(q,c,[[[0,.115,.004],[0,.04,.004],[.095,.078,.004]]])}marks.push({f,up,down,at:[.255,.42*(.5-(y0+9+j*30)/100)-.02],then:[twin?.03:j*.068-.012,-.062]})});return {g,long,short}
 })
 const bell=own(parts(B,'week',7,0,0,.1)),clap=own(group(bell));box(bell,0xffffff,0,-.16,.02,.36,.46,.16).layers.set(1);rod(bell,dark,[0,.0,-.1],[0,0,.02],.016);cyl(clap,gold,0,-.13,0,.045,.14,.095,22);cyl(clap,gold,0,-.21,0,.1,.028,.125,22);ball(clap,gold,0,-.055,0,.046,.03,.046);ball(clap,dark,0,-.24,0,.03);rod(clap,0xb8432f,[0,-.25,0],[0,-.34,0],.011);ball(clap,0xb8432f,0,-.35,0,.022)
 const views={week:[B,0,0,.06,pi/2,0,1,1],both:[beam,0,0,0,0,.04,1,1],quarter:[B,0,3.02,.03,pi/2,0,.6,4]}
 const lay=tall=>{
  const place=(o,x,y,s=1)=>{o.position.x=x;o.position.y=y;o.scale.setScalar(s)};wide.visible=!tall;high.visible=tall
  discs.forEach(({g},i)=>tall?place(g,-.5,ry(i),.43):place(g,cx(i),2.44));pics.forEach((l,i)=>l.forEach((c,p)=>{c.k=tall?.638:1;place(c.m,tall?-.215+.305*p:cx(i),tall?ry(i):1.99-.305*p)}));signs.forEach((m,p)=>tall?place(m,-.215+.305*p,2.425):place(m,-2.09,1.99-.305*p));pawls.forEach(({g},i)=>{tall?place(g,-.5,ry(i)-.1175,.78):place(g,cx(i)+.27,2.44);g.rotation.z=tall?pi/2:0})
  tall?place(bell,-.5,2.51,.57):place(bell,2.02,2.62);marks.forEach(({f,at,then})=>{[f.position.x,f.position.y]=tall?then:at;f.scale.setScalar(tall?.95:1)});notes.forEach(({g,long,short},i)=>{long.visible=!tall;short.visible=tall;tall?place(g,(i-2.5)*.288,.55):place(g,(i-2.5)*.74,.66);g.rotation.z=[.012,-.016,.01,-.01,.018,-.014][i]})
  Object.assign(views.week,[B,0,tall?1.58:1.735,.06,pi/2,0,tall?2.42:2.86,tall?1.94:4.68]);Object.assign(views.both,[beam,0,tall?1.55:1.3,0,0,.04,tall?2.7:2.9,tall?4.4:6.7]);Object.assign(views.quarter,[B,0,tall?2.62:3,.03,pi/2,0,.6,tall?1.8:4.6])
 }
 lay(false)

 // ── What else there is two of ──
 // Seven years of cards along the east wall, and books in between.
 two((s,c)=>{const g=says(side(zone,1.57+s*.34,R-.17),'paper','Seven years of cards. Every single one of them says THURSDAY.','Cards');box(g,0x5b3a28,0,1.3,-.12,1.4,2.6,.05);both(q=>box(g,wood,q*.69,1.3,.02,.05,2.6,.32));each(7,j=>box(g,wood,0,.04+j*.425,.02,1.4,.045,.32));each(6,j=>{let x=-.64;while(x<.58){const t=rnd(.05,.1),h=rnd(.24,.33);if(rnd()<.94)box(g,tone(rnd()<.72?c:[0x8a3d2c,0x4f6b4a,0xd8c7a0][rnd()*3|0],rnd(.72,1.08)),x+t/2,.065+j*.425+h/2,.03,t-.008,h,.22);x+=t}});box(g,c,0,2.64,.02,1.46,.05,.36)})
 // Their desks. Neither has to look up.
 {const g=says(group(zone,2.3,0,.95),'wood','Two desks, back to back. The cards between them are as high as the eyes of somebody who sits.','Desks')
  two((s,c)=>{const q=group(g,s*.41,0,0);box(q,oak,0,.74,0,.8,.06,1.2);both(u=>box(q,tone(oak,.8),0,.37,u*.5,.62,.7,.08));box(q,c,0,.775,.12,.46,.01,.5);box(q,0xfdf6e2,s*.05,.785,.1,.24,.012,.32).rotation.y=s*.12;cyl(q,dark,s*.1,.81,-.32,.035,.07,.05,12);rod(q,0xfaf4e4,[s*.1,.82,-.32],[s*.16,1.06,-.38],.006);cyl(q,c,-s*.12,.83,-.42,.05,.12,.045,14)
   const h=says(group(g,s*1.14,0,.05,s*-pi/2),'wood',s<0?'It is worn on the left.':'It is worn on the right.');box(h,c,0,.45,0,.42,.05,.42);both(u=>both(v=>rod(h,wood,[u*.17,0,v*.17],[u*.17,.45,v*.17],.022)));box(h,c,0,.86,-.2,.4,.22,.035);both(u=>rod(h,wood,[u*.17,.45,-.19],[u*.17,.96,-.2],.02))})
  let z=-.52;while(z<.5){const t=rnd(.09,.16);each(3,j=>box(g,tone(j%2?0xd8b27c:0xc79a62,rnd(.9,1.08)),rnd(-.02,.02),.87+j*.17,z+t/2,.26,.165,t-.01));z+=t}}
 // A stove, with a kettle for each of them.
 {const g=says(side(zone,-.52,R-.62),'metal','Two kettles, two people who fill them, and one stove that says nothing.','Stove');cyl(g,0x3a3d42,0,.62,0,.4,.9,.42,24);for(const y of [.2,1.05])cyl(g,0x2b2d31,0,y,0,.45,.07,.45,24);each(3,i=>rod(g,0x2b2d31,[.3*sin(i*2.1),0,.3*cos(i*2.1)],[.27*sin(i*2.1),.2,.27*cos(i*2.1)],.035));box(g,0x2b2d31,0,.62,.4,.36,.36,.05);const m=mesh(g,new T.PlaneGeometry(.28,.26),0,0,.62,.428);m.material=new T.MeshBasicMaterial({map:paint(c=>{fade(c,[0,'#7c2410'],[.6,'#ff8f2e'],[1,'#ffe59a']);c.fillStyle='#2b2d31';for(let i=0;i<4;i++)c.fillRect(20+i*18,0,5,100)})})
  cyl(g,0x3a3d42,0,2.5,-.2,.1,2.9,.1,16);two((s,c)=>{const q=group(g,s*.19,1.09,.08);cyl(q,c,0,.1,0,.1,.18,.14,18);ball(q,c,0,.19,0,.1,.04,.1);ball(q,gold,0,.24,0,.022);rod(q,c,[s*.1,.08,0],[s*.23,.2,0],.02);hoop(q,dark,0,.2,0,.1,.011,pi,14)});const l=new T.PointLight(0xff9a4a,2.2,3.4);l.position.set(0,.7,.9);g.add(l)}
 {const g=says(side(zone,0,R-.02),'cogs','They both say five past seven. One of them got there first.','Clocks');two((s,c)=>{const q=group(g,s*.34,2.05,0);disk(q,c,0,0,0,.26,.09);disk(q,0xfdf6e2,0,0,.05,.215,.012);each(12,i=>box(q,dark,.18*sin(i*pi/6),.18*cos(i*pi/6),.06,.014,.014,.006));rod(q,dark,[0,0,.064],[.1*sin(3.72),.1*cos(3.72),.064],.011);rod(q,dark,[0,0,.066],[.16*sin(.52),.16*cos(.52),.066],.008)})}
 // One plant in water up to its neck, one that has not seen any.
 {const g=says(side(zone,1.02,R-.42),'leaf','Two plants. Each of them waters the other one’s.','Plants');g.name='plants';two((s,c)=>{const q=group(g,s*.3,0,0);cyl(q,c,0,.24,0,.2,.48,.15,20);cyl(q,s<0?0x6fa3cf:0x7a5638,0,.475,0,.185,.02,.185,20);each(9,i=>{const a=i*.7,l=rnd(.35,.6);k.tube(q,s<0?0x4f8a4a:0xc0a060,[[0,.45,0],[.1*sin(a),.45+l*.8,.1*cos(a)],[(.2+l*.3)*sin(a),.45+l*(s<0?.55:.25),(.2+l*.3)*cos(a)]],.014);ball(q,s<0?0x4f8a4a:0xb8924e,(.2+l*.3)*sin(a),.45+l*(s<0?.55:.25),(.2+l*.3)*cos(a),.07,.02,.04)})})}
 // What fell down when the wheel gave.
 {const g=says(group(zone,1.15,0,-1.5),'plates','It used to be one cup. Now they have two.');both(s=>{const q=group(g,s*.12,0,0,s*(pi/2+.5)),l=[],p=(i,r,y)=>[r*sin((i/8-.5)*pi),y,r*cos((i/8-.5)*pi)];each(8,i=>{const [a,b,c,d]=[p(i,.055,0),p(i+1,.055,0),p(i+1,.078,.13),p(i,.078,.13)];l.push([a,b,c],[a,c,d],[a,c,b],[a,d,c])});facets(q,s<0?0xdce7f2:0xfbf0cc,l)})}
 {const g=side(zone,2.5*pi/12);box(g,0x17131a,0,1.02,.02,1.06,2.06,.03);k.door(g,10,0,.05,{wide:1.04,high:2.04,color:0x7c4d33,frame:wood,by:'stairs'});k.plaque(g,'DOWN',0,2.44,.06,.5,.15)}

 // ── How it moves ──
 let tall=false,flown=null,rang=-9e9,last=0
 const shortly=(to,now)=>to+2*pi*round((now-to)/2/pi)
 const stir=(now,{D,a,b,still,ease,view,near,inside,listen})=>{
  const slow=still?1:1-exp(-min(220,now-last)/420),t=still?0:now/1000,narrow=innerHeight>innerWidth*1.05,apart=far(a.slice(0,7)),rung=!!(a[7]||D.week);last=now;if(narrow!==tall)lay(tall=narrow)
  twins=rung?D.week?'done':'now':false;if(rung)flown??=wishes.map(f=>f(a.slice(0,7)))
  discs.forEach(({turn},i)=>{turn.rotation.z=ease(turn.rotation.z,shortly(a[i]*pi/4,turn.rotation.z));pics[i].forEach((c,p)=>{const q=(p*2+a[i])%8;if(q!==c.q){c.s=c.q<0||still?1:.06;c.q=q;c.m.geometry=cells[q]}c.s=ease(c.s,1);c.m.scale.set(c.k,c.k*c.s,1)})})
  pawls.forEach(({fine,bad},i)=>{bad.visible=apart.includes(i);fine.visible=!bad.visible});notes.forEach(({g},i)=>{g.visible=i>3?rung:!!(D[forms[i]]||D.week)})
  marks.forEach(({f,up,down},i)=>{const yes=!!(D.week||flown?.[i]);up.visible=yes;down.visible=!yes;f.rotation.z=ease(f.rotation.z,yes?0:-2.15)})
  const p=(now-rang)/1000;clap.rotation.z=!still&&p<2.6?.6*sin(p*13)*exp(-p*1.7):0
  // Both ends hang down. When one door pushes, its end goes up and the other one lower still.
  const out=D.both?0:b[0];halves.forEach((h,i)=>{h.rotation.z=ease(h.rotation.z,D.both?0:[[.05,-.05],[-.045,-.115],[.115,.045]][out][i])});wedge.visible=!!D.both;wedge.position.y=still?-.4:ease(wedge.position.y,D.both?-.4:.35)
  doors.forEach((d,i)=>{
   const full=D.both?open??1:0,by=d.s*(D.both?1.9*full:out===i+1?.36:0);d.leaf.rotation.y=open===null?ease(d.leaf.rotation.y,by):by;d.den.visible=abs(d.leaf.rotation.y)>.012;d.host.visible=d.den.visible&&(inside||out===i+1);d.host.position.z=D.both?-.5+.62*min(1,full*1.3):-.5;d.host.rotation.y=D.both&&full>.9?-d.s*.35:0;d.hit.visible=view==='both'
   const here=still||listen||near(d.g)||(t*.045+i*.5)%1>.55;d.x+=((here?.07*sin(t*.8+i*2):d.s*.8)-d.x)*slow;d.feet.position.x=d.x;d.feet.visible=abs(d.x)<.42&&!d.den.visible
  })
  for(const n in seen){seen[n][0].visible=!!D[n];seen[n][1].visible=!D[n]}crowd.visible=!!D.both&&!inside
 }
 return {B,beam,doors,discs,views,stir,ring(list){rang=performance.now();if(list)flown=list},part(v){open=v},get twins(){return twins}}
}
