// Chapters II and III: the station, the carriage, the signal box and the bridge.
// This file holds their words, their scenery and how their machines move. The
// rules and answers live in puzzles.js, and game.js runs taps, saves and panels.
import {joinery,tone} from './joinery.js'
import {props,symbol,glyph} from './props.js'
import {routeOrder,trainNames,stamped,ticketHoles,passengers,letters,morse,signalWord,leverLocks,leverStops,leverFree,cases,span,lean,turnRing,journeyOk,freshPieces,keeperName,shown} from './puzzles.js'

export const STATION=9,CARRIAGE=10,BOX=11,BRIDGE=12
export const ids=['ticket','seats','lamp','levers','weights','rings','name']
// See chapters.js for what each field means.
export const rooms=[
 {name:'Station',part:'Chapter II',open:true,angle:.5,shown:'dial',needs:'dial',locked:'No trains today. The timetable goes by the tower clock, and the tower clock has stopped.',bed:['lowpass',420,.4,.026]},
 {name:'Carriage',cosy:true,deep:1.8,part:'Chapter II',open:true,angle:.42,needs:'ticket',locked:'The carriage door is locked. You need a punched ticket.',bed:['lowpass',170,.8,.050]},
 {name:'Signal box',part:'Chapter II',angle:.75,props:['floor','win'],wall:0x7a3f37,exits:D=>[D.levers?BRIDGE:CARRIAGE],needs:'lamp',locked:D=>D.dial?'Nothing out there but dark, and a light that keeps blinking.':'It is shut. Nobody has pulled a lever in there since Thursday.',bed:['bandpass',380,.9,.024]},
 {name:'The bridge',part:'Chapter III',open:true,angle:.5,needs:'levers',bed:['lowpass',640,.5,.058]}
]
// Where the signs lead. build() says where each of them stands, in the same order. Once the line is clear the train stands at the bridge.
export const roads=[{from:STATION,to:CARRIAGE,train:true},{from:STATION,to:0},{from:CARRIAGE,to:STATION},{from:CARRIAGE,to:BOX,when:D=>!D.levers},{from:CARRIAGE,to:BRIDGE,when:D=>D.levers},{from:BRIDGE,to:BOX}]
export const chapters=[
 {name:'Chapter II',title:'The Evening Local',list:['ticket','seats','lamp','levers']},{name:'Chapter III',title:'Tomorrow',list:['weights','rings','name']}
]
export const quests={ticket:'Board the evening local',seats:'Help the passengers remember',lamp:'Answer the light on the line',levers:'Clear the road to the bridge',weights:'Mend the bridge',rings:'Turn the engine',name:'Remember his name'}

const code=c=>[...morse[c]].map(k=>glyph(k==='.'?'circle':'dash').replace(/label="\w+/,'label="'+(k==='.'?'short':'long'))).join(' ')
const strip=a=>'<div class="marks10">'+a.map(n=>'<b>'+n+'</b>').join('')+'</div>'
const word=w=>strip([...w])

// ── Words ──────────────────────────────────────────────────────────
export const clues={
 notice:['Notice to passengers','<b>The evening local</b><br>Board at Start. Leave at Home. In between, the train calls wherever the railway map carries a stamp.<br><br><i>Punch every stop on your ticket. The conductor cannot see you otherwise.</i>'],
 seating:['The conductor’s clipboard','“They have forgotten where they sit, and we cannot leave until they are settled.<br><br>Rosa and Nils always keep one seat between them, Rosa in the lower number. Edda takes that seat, so they can all talk.<br><br>Wilf snores. Never put him beside the child.<br><br>The child has seat five, next to the door.”'],
 codecard:['Lamp code','Pinned beside the repeater.<div class="ticket9 four">'+[...letters].map(c=>'<span><b>'+c+'</b><br>'+code(c)+'</span>').join('')+'</div>'],
 signalplan:['The signalman’s orders','“Pull a lever for every place the train will stop. Leave the rest standing.<br><br>Look at the brass plate before you pull. It names the levers that hold this one, and which way each must lean. '+glyph('up')+' is standing, '+glyph('down')+' is pulled.”'],
 tally:['Chalked on the scale','“The span weighs nine. Balance it and it will come down.<br><br>Every case goes on one tray or the other. Nobody’s things are left behind.”<br><br><i>The child’s satchel weighs eleven. It is full of postcards.</i>'],
 grandpa:['The driver','He has soot on his cuffs and the same way of standing. He looks at you for a long time.<br><br>“I know you kept my clock. I don’t know what they called me. I said my own name out loud in the tower, once, to see what would happen.”<br><br>He nods at the engine. There is a plate on her side with nothing on it. “She was named for me. I used to ride with four friends, and they had a joke about it. You could read me along the seats.”']
}
// Pages that tell the story and solve nothing. They are kept in the clue book.
export const stories={
 paper:['A folded newspaper','<b>The Bellweather Post</b>, Thursday. The front page says a storm is expected by evening and the bridge will be inspected on Friday. Someone has filled in the crossword. Every answer is <i>Thursday</i>.'],
 logbook:['The signalman’s log','19:05. Evening local on the bridge. Line clear.<br>19:05. Evening local on the bridge. Line clear.<br>19:05. Evening local on the bridge. Line clear.<br><br>It goes on like this for three hundred and sixty-five lines. The last one says <i>19:06.</i>'],
 buoy:['A lifebelt','The rope has been cut and tied again so many times that it is mostly knots. A child’s mitten is caught in one of them. It fits nobody here any more. It used to fit you.']
}
export const games={
 ticket:['Evening ticket','Punch every stop the train will make.',null,null,null,'The ticket is good for one journey. On the back, in pencil, “Seat five. I kept it for you.”'],
 seats:['The passengers','Move people from seat to seat until everyone is where the clipboard wants them.',null,null,null,'One by one they look up and say hello, as if you had only stepped out for a moment. Wilf, Rosa, Edda, Nils. The train begins to move.'],
 lamp:['The signal repeater','Somebody down the line keeps sending four letters. The small light under a wheel shows which one is coming.',null,null,null,'You send the word back. A long pause, then one short flash. The brakes sigh and the train stops beside a signal box.'],
 levers:['The lever frame','Set the road for this train. The plate on each lever shows what is holding it.',null,null,null,'The last signal drops to green, all the way to the bridge.'],
 weights:['The bridge scale','Move the cases between the trays. Balance the span with every case aboard.',null,null,null,'The span comes down as gently as a lid.'],
 rings:['The turntable','Join the rails from the engine to the bridge. Turn a ring, and the one just inside it turns too.',null,null,null,'The table locks. The engine rolls round to face the water.'],
 name:['The nameplate','Give the engine back its name.',null,null,null,'It says Wren. The plate was always the right length.']
}
export const tips={
 ticket:['The notice on the platform says where the train calls. The line shows which stations carry a stamp.','The stamped stations are the sun, the star and the moon. Add the first and last stops.','Punch '+ticketHoles.map(i=>trainNames[i]).join(', ')+'.'],
 seats:['The child has seat five. The other four have to share what is left.','Rosa, Edda and Nils sit in a row in that order. Try the row in each place and see where it leaves Wilf and the child.','From seat one: '+passengers.join(', ')+'.'],
 lamp:['Start with the third letter. It is the quickest one: a single short flash, and nothing after it.','The whole message, written down.<div class="marks10">'+[...signalWord].map(c=>'<b>'+code(c)+'</b>').join('')+'</div>','The word is '+signalWord+'.'],
 levers:['Your ticket shows which places the train will stop.','Hill, Pier and Mill end pulled. Barn has to be pulled for a while to free Pier, then put back.','Pull or return, in order: Hill, Well, Hill, Barn, Pier, Barn, Hill, Mill, Well.'],
 weights:['Read the chalk on the scale. The number on each case is its weight.','The span and the cases weigh forty-two together, so each side must come to twenty-one.','Hang Wilf’s and Nils’s cases with the span. Put Rosa’s, Edda’s and the child’s on the far tray.'],
 rings:['Work from the outside in.','The outer ring moves the middle one, and the middle moves the inner. The inner ring moves alone, so finish with it.','From reset: outer twice, middle once, inner three times.'],
 name:['Talk to the driver, then look at who sat where.','Read the first letters of the passengers from seat one to seat four. You have seen the word before, on the front of the house.','His name is '+keeperName[0]+keeperName.slice(1).toLowerCase()+'.']
}
// How the clues lead to each answer, said once it is solved.
export const whys={
 ticket:'The train starts at Start, calls at the three stamped stops and ends at Home.',
 seats:'Rosa, Edda and Nils sit in a row. Seats 2, 3 and 4 are the only place for it that keeps Wilf away from the child.',
 lamp:'Short long long short, short short, short, short long short.',
 levers:'The train stops at Hill, Pier and Mill. Barn had to be pulled for a while to free Pier.',
 weights:'Nine and thirty-three make forty-two, so each side comes to twenty-one.',
 rings:'The outer ring moves the middle one, and the middle moves the inner. Working inwards undoes nothing.',
 name:'Wilf, Rosa, Edda, Nils. The name was on the front of the house.'
}
export const links={ticket:['notice','train'],seats:['seating'],lamp:['codecard'],levers:['signalplan','ticket'],weights:['tally'],rings:[],name:['grandpa','seats']}
export const related={ticket:'notice',seats:'seating',lamp:'codecard',levers:'signalplan',weights:'tally',name:'grandpa'}
// What has to happen before these will start, and what they say until then.
export const waits={
 lamp:[['seats'],'The lamp is dark. Nobody signals a train that is standing still.'],
 name:[['weights','rings'],D=>D.rings?'She is ready to go. The bridge is not.':'She is facing the wrong way. Turn her round first.']
}
export const objectives={ticket:'Punch your ticket',seats:'Settle the passengers',lamp:'Answer the light on the line',levers:'Set the levers',weights:'Balance the bridge',rings:'Line up the turntable',name:'Name the engine'}
// What things out of doors say before their chapter has come. A number stands for everything in that place.
export const early={
 notice:'It is about the evening train. There is no evening train today.',ticket:'No train, no tickets. It has switched itself off.',paper:'Thursday’s paper. It will do for the next time you have to wait for a train.',
 grandpa:'Somebody is standing by the engine. He does not look round.',[BRIDGE]:'It is on the far side of the barrier.'
}
export const lookFor={notice:'Read the station notice',seating:'Find the conductor’s clipboard',codecard:'Find the lamp code',signalplan:'Read the signalman’s orders',tally:'Read the chalk on the scale',grandpa:'Talk to the driver'}
export const locations={ticket:STATION,seats:CARRIAGE,lamp:CARRIAGE,levers:BOX,weights:BRIDGE,rings:BRIDGE,name:BRIDGE}
export const foundAt={notice:STATION,seating:CARRIAGE,codecard:CARRIAGE,signalplan:BOX,tally:BRIDGE,grandpa:BRIDGE,paper:STATION,logbook:BOX,buoy:BRIDGE}
export const useful={notice:'Evening ticket',seating:'The passengers',codecard:'Signal repeater',signalplan:'Lever frame',tally:'Bridge scale',grandpa:'Nameplate'}
export const solves={notice:'ticket',seating:'seats',codecard:'lamp',signalplan:'levers',tally:'weights',grandpa:'name'}
export const prizes={ticket:['Ticket punched','The carriage door is open'],seats:['Everyone is settled','The train is moving'],lamp:['Message answered','Signal box ahead'],levers:['Line clear','To the bridge'],weights:['The span is down','The bridge'],rings:['The engine is turned','The bridge'],name:['The engine has a name','Tomorrow']}
export const names={notice:'Notice',ticket:'Ticket machine',paper:'Newspaper',seats:'Passengers',seating:'Clipboard',lamp:'Signal repeater',codecard:'Lamp code',levers:'Lever frame',signalplan:'Signal plan',logbook:'Logbook',weights:'Bridge scale',tally:'Chalk marks',rings:'Turntable',name:'Nameplate',grandpa:'The driver',buoy:'Lifebelt'}
export const motifs={
 ...Object.fromEntries(['letters','atlas','window','shelf','frame'].map(id=>[id,'M10 7h20l8 8v26H10ZM30 7v8h8M16 22h16M16 28h16M16 34h10'])),
 notice:'M8 8h32v26H8ZM14 15h20M14 21h20M14 27h12M24 34v8',ticket:'M5 14h38v7a4 4 0 0 0 0 7v7H5v-7a4 4 0 0 0 0-7ZM18 21h1M24 21h1M30 21h1M18 28h1M24 28h1M30 28h1',
 paper:'M7 9h28v31H11a4 4 0 0 1-4-4ZM35 16h6v20a4 4 0 0 1-8 0M13 16h16M13 23h16M13 30h9',seats:'M16 12a5 5 0 1 0 .1 0M33 12a5 5 0 1 0 .1 0M6 40V30q0-6 6-6h8q6 0 6 6v10M26 25q3-2 7-1h3q6 0 6 6v10',
 seating:'M10 9h28v33H10ZM18 5h12v7H18ZM16 20h16M16 27h16M16 34h10',lamp:'M24 8a10 10 0 1 0 .1 0M24 28v13M15 41h18M6 18h3M39 18h3',codecard:'M7 10h34v28H7ZM13 19h2M20 19h14M13 29h14M33 29h2',
 levers:'M8 40h32M13 40L9 14M24 40V10M35 40l5-26',signalplan:'M6 24h36M14 24V12h10M34 24v12H22M14 12h.1M34 36h.1',logbook:'M8 9h32v31H8ZM15 9v31M21 18h13M21 25h13',
 weights:'M24 7v34M14 41h20M7 14h34M7 14l-4 13h9ZM41 14l-4 13h9Z',tally:'M9 10v28M16 10v28M23 10v28M30 10v28M4 32L36 15',rings:'M24 5a19 19 0 1 0 .1 0M24 13a11 11 0 1 0 .1 0M24 21a3 3 0 1 0 .1 0',
 name:'M5 15h38v18H5ZM12 24h3M20 24h3M28 24h3M36 24h1',grandpa:'M24 13a7 7 0 1 0 .1 0M15 14h18M18 9h12v5M10 42V36q0-7 8-7h12q8 0 8 7v6',buoy:'M24 6a18 18 0 1 0 .1 0M24 16a8 8 0 1 0 .1 0M11 11l7 7M37 11l-7 7M11 37l7-7M37 37l-7-7'
}

export function evidence(id){
 if(id==='ticket')return strip(routeOrder.filter(i=>ticketHoles.includes(i)).map(i=>trainNames[i]))
 if(id==='seats')return strip(passengers.map((n,i)=>(i+1)+' '+n))
 if(id==='lamp')return word(signalWord)
 if(id==='name')return word(keeperName)
 return ''
}

// The lamp's message as [start, end] beats, with one long rest before it repeats.
export const message=(()=>{
 const on=[];let t=0
 for(const [i,c] of [...signalWord].entries()){for(const k of morse[c]){const n=k==='.'?1:3;on.push([t,t+n,i]);t+=n+1}t+=2}
 return {on,beats:t+6}
})()
const BEAT=300

// ── Scenery ────────────────────────────────────────────────────────
export function build(k){
 const {T,group,box,cyl,disk,ball,rod,art,paint,fill,dot,line,label,mesh,parts,mat,zones,c:C}=k
 const pi=Math.PI,[station,carriage,cabin,bridge]=zones,moving=[],hits=[],keep=g=>{moving.push(g);return g}
 const {plate,board,written,person,friend,lampPost,fingerpost,letterFaces,wheels}=props(k),{can,vault,hoop,wheel,suitcase,bench:seat,hood}=k,{panel}=joinery(k)
 // Things that move together when one of them is touched.
 const together=list=>{for(const g of list)g.userData.poke.mates=list;return list}
 const answers=(m,sound,words)=>{m.userData.poke={sound,turn:0,words};return m}

 // Station: a platform on its own small cliff, with the line behind it.
 box(station,0xd8c7a8,0,.17,.5,8.3,.3,5.2);box(station,0xefe0c2,0,.33,-1.98,8.3,.05,.22);box(station,C.gold,0,.335,-1.7,8.3,.04,.07)
 for(let i=0;i<9;i++)for(let j=0;j<5;j++)if((i+j)%2)box(station,0xcdbb99,i*.92-3.68,.325,j*.96-1.1,.9,.01,.94)
 box(station,0x6d6a72,0,.1,-3,8.4,.2,1.9)
 for(let i=-9;i<=9;i++)box(station,C.wood,i*.45,.22,-3,.2,.07,1.6)
 for(const z of [-.5,.5])box(station,C.navy,0,.3,-3+z,8.4,.08,.1)
 for(const x of [-3.5,3.5])lampPost(station,x,-1.1)
 const sign=can(group(station,-2.3,.32,-1.35),'wood',.02,D=>D.name?'Wren Lane. It is named after your grandfather.':'Wren Lane. It is named after somebody. Nobody has ever said who.');for(const x of [-.95,.95]){box(sign,C.wood,x,.85,0,.1,1.7,.1);box(sign,C.dark,x,.06,0,.16,.12,.16);cyl(sign,C.gold,x,1.72,0,.05,.05,.07,10);ball(sign,C.gold,x,1.79,0,.07)}
 // The lane arrives from behind the platform, so what there is to read stands on both sides.
 box(sign,C.gold,0,1.55,0,2.24,.56,.09);for(const a of [0,pi])plate(group(sign,0,1.55,0,a),'WREN LANE',0,0,.05,2.14,.47)
 const machine=group(station,1.9,.32,.6,.12,'ticket')
 box(machine,C.red,0,.75,0,1.86,1.5,.66);box(machine,C.navy,0,.06,0,2.02,.12,.8);box(machine,C.gold,0,.135,0,1.95,.03,.74);box(machine,C.gold,0,1.485,0,1.95,.03,.74);box(machine,C.navy,0,1.54,0,2.04,.09,.84);box(machine,tone(C.red,.85),0,1.61,0,1.8,.06,.6)
 for(const x of [-.93,.93])for(const z of [-.33,.33]){cyl(machine,tone(C.red,.8),x,.8,z,.05,1.36,.05,12);for(const y of [.2,.5,1.42])cyl(machine,C.gold,x,y,z,.066,.045,.066,12);ball(machine,C.gold,x,1.64,z,.07)}
 for(const s of [-1,1])panel(group(machine,s*.93,0,0,s*pi/2),C.red,0,.8,0,.5,1.1)
 // A round crest, and a clock in it that waits for the evening local: five past seven.
 const crest=group(machine,0,1.6,0);cyl(crest,C.red,0,.1,0,.6,.5,.6,28).rotation.x=pi/2;for(const s of [-1,1]){const f=group(crest,0,.1,s*.25,s>0?0:pi);hoop(f,C.gold,0,0,0,.57,.035,2*pi,36);const o=group(f,0,.23,0);disk(o,C.navy,0,0,.01,.3,.03);disk(o,C.gold,0,0,.02,.265,.03);disk(o,C.cream,0,0,.03,.235,.03);for(let i=0;i<12;i++){const m=box(o,C.navy,.195*Math.sin(i*pi/6),.195*Math.cos(i*pi/6),.048,.012,i%3?.02:.042,.01);m.rotation.z=-i*pi/6}rod(o,C.navy,[0,0,.052],[-.062,-.098,.052],.012);rod(o,C.navy,[0,0,.056],[.084,.146,.056],.008);disk(o,C.gold,0,0,.058,.02,.016)}
 plate(machine,'TICKETS',0,1.4,.36,.9,.15)
 box(machine,C.cream,0,.72,.36,1.62,1.14,.03)
 board(group(machine,0,.74,0,pi),0,0,.35,1.3,1,c=>{fill(c,'#f0b98a');['#8b7aa0','#4b5485'].forEach((h,i)=>{c.fillStyle=h;c.beginPath();c.moveTo(0,100);for(let x=0;x<=100;x+=4)c.lineTo(x,54+i*13+7*Math.sin(x*.06+i*2));c.lineTo(100,100);c.fill()});c.fillStyle='#a63a2c';for(const x of [16,40])c.fillRect(x,68,22,11);c.fillStyle='#24384a';c.fillRect(64,66,19,13);c.fillRect(76,58,4,9);for(const x of [21,33,45,57,69,79])dot(c,'#24384a',x,80,2.6);label(c,'THE EVENING LOCAL',50,20,9.5,'#4b3323');label(c,'Once a day, after tea.',50,35,8,'#4b3323')})
 const holes=trainNames.map((n,i)=>{
  const g=parts(machine,'ticket',i,(i%3-1)*.53,.72+(1-(i/3|0))*.37,.385)
  box(g,0xf3e4c0,0,0,0,.5,.34,.02);plate(g,n,0,.075,.012,.44,.15,false,'#5b3420','#f3e4c0')
  keep(g);return keep(disk(g,C.navy,0,-.075,.012,.07,.02))
 })
 const notice=group(station,-.3,.32,-1.1,0,'notice');for(const x of [-.62,.62]){box(notice,C.wood,x,.95,0,.09,1.9,.09);box(notice,C.dark,x,.06,0,.15,.12,.15)}hood(notice,1.93,0,1.46);board(notice,0,1.3,.04,1.2,.95,c=>written(c,'NOTICE'));art(group(notice,0,1.3,.04,pi),0,0,.05,1.2,.95,c=>written(c,'NOTICE'))
 const bench=group(station,-2.2,.32,1.3,.35,'paper')
 seat(bench,2,.48)
 const news=group(bench,.35,.5,0,.3);box(news,C.cream,0,0,0,.52,.03,.4);art(news,0,.018,0,.5,.38,c=>written(c,'THE POST',7),true)
 // Luggage waiting to be loaded. The train takes it along, and the cases come back at the bridge.
 const trolley=can(group(station,-.7,.32,2.5,-.5),'wood',.03,D=>D.seats?'An empty trolley. Everything went on the train.':'Three cases, each packed for one night.');box(trolley,C.navy,0,.23,0,1.36,.05,.7);for(let i=0;i<5;i++)box(trolley,C.oak,0,.275,i*.15-.3,1.34,.035,.135);for(const x of [-.46,.46])for(const z of [-.39,.39])wheel(trolley,x,.15,z,.15);for(const z of [-.27,.27])rod(trolley,C.navy,[-.68,.27,z],[-.95,.98,z],.022);rod(trolley,C.gold,[-.95,.98,-.32],[-.95,.98,.32],.03)
 const packed=keep(group(trolley))
 for(const [i,x,y,w] of [[0,-.35,.47,.5],[1,.28,.45,.6],[2,-.05,.78,.7]])suitcase(packed,k.luggage[i],x,y-.177,0,w,.31,.5)

 // Carriage: two long walls. From outside only the far one is drawn.
 box(carriage,C.dark,0,-.2,0,9,.34,4.5);box(carriage,C.gold,0,-.02,0,9.04,.05,4.54);box(carriage,0x8c3f36,0,.03,0,8.9,.06,4.4);box(carriage,0xb35a45,0,.065,.45,8.7,.02,1.1);for(const z of [-.04,.94])box(carriage,C.gold,0,.077,z,8.7,.006,.035)
 const running=together([-3.2,3.2].flatMap(x=>[-1.6,1.6].map(z=>{
  const g=can(group(carriage,x,-.55,z),'cogs',0,D=>D.seats&&!D.lamp?'Round and round they go.':'Four wheels. All present.'),out=Math.sign(z);g.userData.poke.step=1.6
  disk(g,C.navy,0,0,0,.5,.3);for(const i of [0,1,2])box(g,C.gold,0,0,out*.16,.82,.07,.02).rotation.z=i*pi/3
  disk(g,C.gold,0,0,out*.19,.2,.06);return g
 })))
 const views=[0,1].map(()=>{const view=paint(c=>{
  const g=c.createLinearGradient(0,0,0,100);g.addColorStop(0,'#33406a');g.addColorStop(.6,'#a88296');g.addColorStop(1,'#f0b98a');fill(c,g)
  for(let i=0;i<3;i++){c.fillStyle=['#5e6288','#414a72','#262f50'][i];c.beginPath();c.moveTo(0,100);for(let x=0;x<=100;x+=2)c.lineTo(x,58+i*11+(9-i*2)*Math.sin((x/100*(i+1)+i*.3)*pi*2));c.lineTo(100,100);c.fill()}
 })
 view.wrapS=T.RepeatWrapping;return view})
 const wall=(z,face,seats)=>{
  const w=group(carriage,0,0,z,face)
  box(w,0x23595a,0,.72,0,8.9,1.36,.12);box(w,C.teal,0,3.1,0,8.9,.6,.12);box(w,C.wood,0,1.43,.06,8.9,.1,.16);box(w,C.gold,0,2.82,.05,8.9,.05,.12);box(w,C.wood,0,3.42,.02,9,.14,.22)
  together([0,1,2,3,4,5].map(i=>{
   const x=(i-2.5)*1.66,g=can(group(w,x,2.8,.13),'cloth',.09,'Somebody has ironed these.');box(w,C.teal,x,2.12,0,.34,1.4,.12)
   for(const [y,top,h,foot,color] of [[-.3,.29,.6,.11,C.cream],[-.6,.12,.07,.12,C.gold],[-.8,.11,.4,.2,C.cream]])cyl(g,color,0,y,0,top,h,foot,8).scale.z=.4
   return g
  }))
  for(let i=0;i<5;i++){const m=mesh(w,new T.PlaneGeometry(1.34,1.36),views[+!seats],(i-2)*1.66,2.12,.01);if(seats){box(w,C.gold,(i-2)*1.66,3.1,.07,.5,.44,.03);plate(w,String(i+1),(i-2)*1.66,3.1,.09,.43,.37).userData.as=()=>'part/seats/tile'+i}m.name='';answers(m,'glass',D=>D.seats&&!D.lamp?'The hills go by, one after another.':'The hills are standing still, and so is the train.')}
  // A thin gold frame round every window. Where nobody sits there are panels below, and a rack for the bags above.
  for(let i=0;i<5;i++){const x=(i-2)*1.66;for(const s of [-1,1])box(w,C.gold,x+s*.645,2.12,.03,.026,1.3,.03);box(w,C.gold,x,1.52,.03,1.3,.03,.03);box(w,C.wood,x,2.36,.025,1.3,.045,.03);if(!seats)panel(w,0x23595a,x,.76,.06,1.46,1.06)}
  if(!seats){for(const z of [.18,.32,.46])rod(w,C.gold,[-4.4,2.98,z],[4.4,2.98,z],.016);for(let i=0;i<6;i++){const x=(i-2.5)*1.66;rod(w,C.gold,[x,2.98,.06],[x,2.98,.5],.022);rod(w,C.gold,[x,2.7,.07],[x,2.97,.42],.018);ball(w,C.gold,x,2.98,.5,.035)}
   for(const [x,n,a,h] of [[-3.4,0,.7,.3],[-2.55,3,.5,.36],[.9,1,.8,.26],[2.5,2,.56,.34]])suitcase(w,k.luggage[n],x,3,.3,a,h,.3)}
  return w
 }
 const far=wall(-2.1,0,true),near=wall(2.1,pi,false)
 // Its roof and its ends are there for whoever stands inside.
 const shell=group(carriage);box(shell,0xefe0c0,0,3.56,0,9,.1,4.4);for(let i=-3;i<4;i++)box(shell,C.oak,i*1.44,3.47,0,.14,.12,4.2)
 for(const x of [-3.6,-2.16,-.72,.72,2.16,3.6]){disk(shell,C.gold,x,3.49,0,.2,.03).rotation.x=0;ball(shell,C.light,x,3.4,0,.13,.11);cyl(shell,C.gold,x,3.45,0,.15,.03,.15,20)}
 for(const x of [-4.46,4.46])for(const [z,d] of [[-1.8,.62],[1.2,1.86],[-.62,1.8]]){const low=z===-.62;box(shell,C.teal,x,low?3:2.4,z,.12,low?1.1:2.2,d);if(!low){box(shell,0x23595a,x,.7,z,.12,1.4,d);box(shell,C.wood,x,1.43,z,.2,.1,d);const side=group(shell,x-Math.sign(x)*.06,0,z,-Math.sign(x)*pi/2);panel(side,0x23595a,0,.76,0,d-.2,1.06);panel(side,C.teal,0,2.42,0,d-.2,1.6)}}
 for(const x of [-2.5,0,2.5]){const l=new T.PointLight(0xffc88a,2.1,6);l.position.set(x,2.7,.3);carriage.add(l)}
 // A carriage is too narrow to step back in. It goes on as far as the eye has to.
 const spare=keep(group(carriage))
 for(const z of [-6.22,6.22]){
  box(spare,0x8c3f36,0,.02,z,18,.04,8);box(spare,0xefe0c0,0,3.56,z,9,.1,8.1);for(let i=-3;i<4;i++)box(spare,C.oak,i*1.44,3.47,z,.14,.12,8.2)
  for(const x of [-4.46,4.46]){box(spare,C.teal,x,2.4,z,.12,2.2,8.1);box(spare,0x23595a,x,.7,z,.12,1.4,8.1);box(spare,C.wood,x,1.43,z,.2,.1,8.1)}
 }
 for(const o of spare.children)o.castShadow=false
 spare.userData.beyond=shell.userData.beyond=true
 // The gates at each end of the carriage say where they lead. Once the line is clear the train stands at the bridge.
 const before=D=>!D.levers,after=D=>!!D.levers
 for(const [side,to,when] of [[1,STATION],[-1,BOX,before],[-1,BRIDGE,after]]){
  const end=group(carriage,side*4.32,0,-.62,-side*pi/2,'to'+to);if(when){end.userData.own=true;k.ways.push({arm:end,to,when})}
  for(const x of [-.79,.79]){box(end,C.wood,x,.78,0,.09,1.5,.12);k.lantern(end,to,x,1.62,0)}
  const leaf=keep(group(end,-.74,0,0));box(leaf,C.navy,.74,.66,0,1.46,1.2,.07);box(leaf,C.gold,.74,1.3,0,1.5,.07,.12)
  for(const face of [0,pi])plate(group(leaf,.74,.92,0,face),k.rooms[to].toUpperCase(),0,0,.045,1.34,.32)
  k.doors.push({leaf,to,when,turn:-1.1,bare:true})
 }
 fingerpost(station,-3.25,.33,2.55,[0,.75,-1]);fingerpost(bridge,-3.2,.12,-.35,[BOX,.75,-1])
 const bench5=group(carriage,0,0,-2.1,0,'seats'),seatParts=[],riders=[]
 // Whoever sits in a seat answers for it, name plate and all.
 let seated=[0,1,2,3,4],settled=false
 // Once everybody has a seat, they have time to talk.
 const small=['“I was not asleep. I was listening to the wheels.”','“Seat two. I did say seat two.”','“Sixty-one lamps so far. I count them so that nobody else has to.”','“A boat is slower. But you can get off a boat.”','Your own satchel. It has kept the seat for you.']
 for(let i=0;i<5;i++){box(bench5,0xa54423,(i-2)*1.66,.4,.455,1.46,.4,.67);box(bench5,0xc9562f,(i-2)*1.66,.98,.2,1.46,.86,.2)
  // Buttons in the back, a roll along every edge, and an arm between two seats.
  const x=(i-2)*1.66;rod(bench5,0xb74a27,[x-.72,1.42,.22],[x+.72,1.42,.22],.085);rod(bench5,0x93381d,[x-.71,.56,.785],[x+.71,.56,.785],.048);for(let j=0;j<5;j++)for(const y of [.84,1.16])ball(bench5,0x7e2f18,x+(j-2)*.28+(y>1?.07:-.07),y,.305,.026,.026,.016);for(const y of [.7,1,1.3])box(bench5,0xb14625,x,y,.303,1.4,.012,.012)}
 for(let i=0;i<6;i++){const x=(i-2.5)*1.66;box(bench5,C.wood,x,.42,.42,.12,.84,.56);box(bench5,C.oak,x,.87,.5,.16,.06,.74);cyl(bench5,C.oak,x,.87,.87,.08,.06,.08,16);box(bench5,C.wood,x,.44,.83,.08,.8,.08)}
 for(let i=0;i<5;i++){const g=parts(bench5,'seats',i,(i-2)*1.66,.6,.62);box(g,C.gold,0,-.22,.47,1.24,.41,.03);seatParts.push(keep(g));hits.push([g,0,.5,0,1.2,1.5,.5])}
 for(const [i,name] of passengers.entries()){
  const g=group(bench5,(i-2)*1.66,.6,.62,0)
  // The seats are high. Their feet do not reach the floor.
  if(i<4)friend(g,name,0,-.55,-.1).userData.figure.sits=0
  else{suitcase(g,k.luggage[4],0,.01,0,.62,.46,.3,true);box(g,C.gold,0,.31,.16,.12,.12,.03);box(g,C.cream,.05,.5,-.04,.3,.2,.02).rotation.z=.2}
  plate(g,name.toUpperCase(),0,-.22,.49,1.17,.34);g.userData.as=()=>settled?'rider':'part/seats/tile'+seated.indexOf(i);g.userData.poke={sound:'cloth',turn:0,words:small[i],who:g};riders.push(keep(g))
 }
 const clip=group(carriage,3.95,0,.55,-.5,'seating');cyl(clip,C.gold,0,.6,0,.04,1.2,.16,10);const clipTop=group(clip,0,1.3,0);clipTop.rotation.x=-.35;board(clipTop,0,0,0,.62,.8,c=>written(c,'SEATS'))
 const cardFace=group(carriage,-3.95,0,1.75,.6,'codecard');cyl(cardFace,C.gold,0,.6,0,.04,1.2,.16,10);board(cardFace,0,1.5,0,.84,.7,c=>{fill(c,'#f6e9cb');label(c,'LAMP CODE',50,13,10,'#8a5a31');[...letters].forEach((l,i)=>{const x=i%2?53:8,y=34+(i>>1)*18;label(c,l,x+4,y,13,'#a2402c');[...morse[l]].reduce((o,s)=>{s==='.'?dot(c,x+o+2,y,2.4,'#193b46'):line(c,'#193b46',4.4,x+o,y,x+o+7,y);return o+(s==='.'?6.5:9)},13)})})
 const repeater=group(carriage,-2.55,0,1.05,.35,'lamp')
 for(const x of [-.7,.7])box(repeater,C.wood,x,.4,0,.12,.8,.5)
 box(repeater,C.wood,0,.82,0,1.8,.1,.8);box(repeater,C.navy,0,1.42,0,1.7,1.12,.5);box(repeater,C.gold,0,2,0,1.78,.06,.58)
 disk(repeater,C.gold,0,1.7,.26,.25,.08);const eye=keep(disk(repeater,C.dim,0,1.7,.31,.2,.04))
 const faces=letterFaces(letters)
 const lampWheels=wheels(repeater,'lamp',faces,1.17,.27,.4,.34,keep),pips=[0,1,2,3].map(i=>keep(disk(repeater,C.dim,(i-1.5)*.4,.905,.26,.034,.03)))

 // Signal box: five levers, a plan of the line and the signalman's log.
 const frame=group(cabin,-.35,0,.25,.35,'levers')
 box(frame,C.navy,0,.16,0,3.9,.3,1.5);box(frame,C.gold,0,.32,0,3.94,.04,1.54);box(frame,C.navy,0,.62,.62,3.9,.62,.1)
 const levers=leverStops.map((stop,i)=>{
  const g=parts(frame,'levers',i,(i-2)*.75,.3,0)
  box(g,C.dark,0,.05,0,.2,.05,1.1)
  const arm=group(g,0,.05,0);rod(arm,C.steel,[0,0,0],[0,1.25,0],.045);const grip=keep(cyl(arm,C.red,0,1.32,0,.075,.34,.075,12));keep(arm)
  plate(g,trainNames[stop].toUpperCase(),0,.47,.68,.66,.2)
  art(g,0,.22,.68,.66,.26,c=>{fill(c,'#e5a145');const l=leverLocks[i];l.forEach(([j,v],n)=>{const x=50+(n-(l.length-1)/2)*46;label(c,j+1,x-9,54,70,'#1c3650');symbol(c,v?'down':'up',x+9,51,44,'#1c3650')})})
  plate(g,String(i+1),0,-.145,.765,.36,.23);const free=keep(disk(g,C.navy,.0,.66,.68,.05,.03))
  hits.push([g,0,.75,.3,.66,1.6,.7]);keep(g)
  return {arm,free,grip}
 })
 const plan=group(k.walls(cabin)[1],-2.1,2.35,.18,0,'signalplan')
 board(plan,0,0,0,2.3,1.3,c=>{fill(c,'#f4e6c6');label(c,'THE LINE',50,15,13,'#8a5a31');line(c,'#193b46',2,8,58,92,58)
  leverStops.forEach((s,i)=>{const x=14+i*18;dot(c,x,58,4,'#193b46');dot(c,x,58,2,'#f4e6c6');label(c,trainNames[s],x,78,11,'#193b46');label(c,i+1,x,40,13,'#a2402c')})})
 const log=group(cabin,2.7,0,1.5,-.6,'logbook');box(log,C.wood,0,.5,0,1.2,1,.8);box(log,C.oak,0,1.03,0,1.3,.08,.9)
 const book=group(log,0,1.1,0,.15);box(book,C.red,0,0,0,.86,.06,.6);art(book,0,.035,0,.8,.55,c=>{fill(c,'#f3e2bd');line(c,'#8a5a31',.8,50,4,50,96);for(let j=0;j<8;j++)for(const x of [8,56])label(c,'19:05',x+16,12+j*11,8,'#5b4636')},true)
 const stove=can(group(cabin,3.15,0,-1.2),'metal',.008,D=>D.name?'The kettle has boiled at last.':'The kettle has been about to boil for a long time.');cyl(stove,C.navy,0,.6,0,.38,1.1,.42,14);cyl(stove,C.navy,0,2.6,0,.1,3,.1,10);box(stove,C.light,0,.5,.37,.3,.2,.06)
 ball(stove,C.steel,.02,1.33,.1,.2,.17,.2);cyl(stove,C.navy,.02,1.5,.1,.06,.06,.09,10);rod(stove,C.steel,[.18,1.33,.16],[.36,1.48,.24],.035)
 for(let i=0;i<5;i++)box(cabin,C.oak,-.75,.06,1.45+i*.22,3.3,.05,.15).rotation.y=.35
 // A signal box is mostly windows. Two of its walls look down the line at night.
 const boxWalls=k.walls(cabin),[,,boxS,boxE]=boxWalls
 const nights=[],days=[]
 function outlook(p,x,w,panes,lamps,words){
  box(p,C.navy,x,2.62,.08,w+.3,2.36,.12);box(p,C.oak,x,1.4,.24,w+.44,.1,.42)
  for(const day of [0,1])(day?days:nights).push(keep(answers(art(p,x,2.62,.15,w,2.06,c=>{
   const g=c.createLinearGradient(0,0,0,100);g.addColorStop(0,day?'#7fbfdd':'#3d4266');g.addColorStop(.75,day?'#ffe9b8':'#b7838d');fill(c,g)
   if(!day)for(let i=0;i<26;i++)dot(c,(i*37+9)%100,(i*23)%52,.28+i%3*.12,'#fbeedd')
   for(let i=0;i<2;i++){c.fillStyle=(day?['#a3bd7c','#6f9f60']:['#5b5279','#34385c'])[i];c.beginPath();c.moveTo(0,100);for(let j=0;j<=12;j++)c.lineTo(j*8.4,62+i*17+9*Math.sin(j*(1.7+i)+x));c.lineTo(100,100);c.fill()}
   if(!day)lamps.forEach(([a,b,s])=>{c.fillStyle=s;c.beginPath();c.ellipse(a,b,1.7/Math.max(1,c.shape),1.7,0,0,pi*2);c.fill()})}),'glass',words)))
  for(let i=1;i<panes;i++)box(p,C.wood,x-w/2+i*w/panes,2.62,.18,.09,2.06,.06)
  box(p,C.wood,x,2.62,.18,w,.08,.06)
 }
 // It covers the red light painted on the window. A tap goes through it, to the window.
 const allClear=keep(art(boxS,1.35,2.41,.165,.46,.46,c=>{const g=c.createRadialGradient(50,50,0,50,50,50);for(const [at,color] of [[0,'#eafff0'],[.17,'#62ee95'],[.22,'#4fdc8680'],[1,'#4fdc8600']])g.addColorStop(at,color);fill(c,g)}))
 allClear.material.transparent=true;allClear.raycast=()=>{};allClear.userData.mend='signal'
 outlook(boxS,-.1,6.6,5,[[16,86,'#ffd884'],[21,89,'#ffd884'],[25,85,'#ffd884'],[72,60,'#e8563a']],D=>D.name?'By daylight you can see the whole line.':D.levers?'The light at the far end has gone green.':'A red light, a long way down the line.')
 outlook(boxE,1.45,3.9,3,[[58,58,'#6fd08c'],[30,90,'#ffd884']],D=>D.name?'The river, and then the town.':'Somebody has left a lamp on out there.')
 box(boxE,C.oak,-2.55,2.5,.3,1.6,.08,.44)
 const shelf=can(group(boxE,-2.55,2.54,.32),'metal',.05,'Three lamps, all of them polished.');for(let i=0;i<3;i++){const x=(i-1)*.5;box(shelf,C.navy,x,.19,0,.26,.36,.26);disk(shelf,[C.red,0x4fae72,C.light][i],x,.19,.14,.09,.03);cyl(shelf,C.navy,x,.44,0,.02,.14,.15,4)}
 together([C.red,0x4fae72].map((color,i)=>{const g=can(group(boxE,-2.84+i*.62,2.46,.28),'cloth',.2,D=>D.levers?'Green is for go. At last.':'Red is for stop. It has been red for a while.');rod(g,C.oak,[-.06,-1.16,.04],[0,-.1,0],.025);box(g,color,.18,-.38,.02,.4,.42,.02);return g}))
 const bracket=group(boxWalls[1],-.1,2.95,.12);box(bracket,C.wood,0,0,0,.3,.42,.06);box(bracket,C.navy,0,.08,.16,.07,.07,.34)
 const bell=can(group(bracket,0,.04,.28),'bell',.34,D=>D.levers?'Two rings. The line is clear.':'One ring means “is anybody there?”');cyl(bell,C.gold,0,-.2,0,.1,.26,.2,16);ball(bell,C.gold,0,-.07,0,.1);ball(bell,C.navy,0,-.35,0,.05);rod(bell,C.cream,[0,-.36,0],[0,-.72,0],.018);ball(bell,C.red,0,-.74,0,.05)

 // The bridge: a quay, a gap in the rails, and an engine with no name.
 for(let i=0;i<13;i++)box(bridge,[0x7a4a35,0x8a553c,0x6f4231][i%3],i*.65-3.9,.02,1.72,.63,.2,4.9)
 box(bridge,C.navy,0,-.2,1.72,8.46,.26,4.96)
 for(const x of [-3.9,-2,0,2,3.9])for(const z of [-.5,4])cyl(bridge,C.dark,x,-2.9,z,.14,5.6,.16,8)
 // Two piers of the old bridge, and the gap between them.
 box(bridge,0xa8988c,-1.5,-2.9,-2.1,5.5,6.06,2.15);box(bridge,0xa8988c,4.05,-2.9,-2.1,.9,6.06,2.15);for(const x of [-1.5,4.05])for(const z of [-3.2,-1])box(bridge,0x8f8079,x,-.02,z,x<0?5.5:.9,.2,.16)
 const track=(p,x,w)=>{for(const z of [-.5,.5])box(p,C.steel,x,.2,z,w,.08,.08);for(let i=0;i<w/.42-.5;i++)box(p,C.dark,x-w/2+.2+i*.42,.14,0,.18,.06,1.1)}
 const rails=group(bridge,0,0,-2.1);track(rails,-3.82,.86);track(rails,.76,.98);track(rails,4.05,.9)
 cyl(bridge,0x988880,-1.55,-2.9,-2.1,1.86,6.06,1.86,40)
 const turner=keep(group(bridge,-1.55,0,-2.1));cyl(turner,C.navy,0,.13,0,1.8,.05,1.8,40);cyl(turner,C.gold,0,.115,0,1.86,.04,1.86,40);track(turner,0,3.5)
 const draw=keep(can(group(bridge,3.6,.12,-2.1),'wood',.03,D=>D.weights?'The bridge is down, and it means to stay down.':'The bridge is up. It will not come down for a guess.'));box(draw,C.wood,-1.18,-.06,0,2.36,.16,1.5);const deck=group(draw,0,-.1,0);track(deck,-1.18,2.36)
 const engine=keep(can(group(bridge,-1.55,.24,-2.1),'horn',.01,D=>D.name?'She answers to Wren now.':'A good engine. All she needs is a name.'))
 const barrel=cyl(engine,C.teal,.35,.92,0,.46,2.1,.46,20);barrel.rotation.z=pi/2
 box(engine,C.navy,0,.42,0,3.3,.16,.96);box(engine,C.gold,0,.51,0,3.32,.025,.98);box(engine,C.teal,-1.12,1.02,0,1,1.2,1)
 // Bands round the boiler, a door for the soot in front, a rail along each side, and a roof that keeps the rain off the driver.
 for(const [x,r,h,c] of [[-.44,.475,.05,C.gold],[.12,.47,.035,C.gold],[.68,.47,.035,C.gold],[1.2,.48,.5,C.navy],[.96,.49,.04,C.gold]])cyl(engine,c,x,.92,0,r,h,r,28).rotation.z=pi/2
 const face=group(engine,1.45,.92,0,pi/2);disk(face,C.navy,0,0,0,.44,.05);hoop(face,C.gold,0,0,.02,.36,.02,2*pi,30);for(const y of [-.15,.15])box(face,C.gold,-.06,y,.035,.52,.035,.02);disk(face,C.gold,0,0,.05,.07,.05);hoop(face,C.gold,0,0,.09,.08,.014);disk(face,C.gold,0,.62,-.1,.15,.2);disk(face,C.light,0,.62,.01,.12,.03);hoop(face,C.gold,0,.62,.02,.135,.02)
 box(face,C.red,0,-.5,.15,1.24,.2,.08);for(const x of [-.42,.42]){disk(face,C.navy,x,-.5,.24,.05,.14);disk(face,C.steel,x,-.5,.32,.11,.03)}for(let i=0;i<7;i++)rod(face,C.navy,[(i-3)*.17,-.6,.16],[(i-3)*.13,-.78,.4],.018)
 cyl(engine,C.navy,1.18,1.42,0,.13,.12,.17,18);cyl(engine,C.navy,1.18,1.68,0,.115,.5,.1,18);cyl(engine,C.copper,1.18,1.92,0,.2,.1,.13,20);cyl(engine,C.copper,1.18,1.98,0,.17,.03,.2,20);cyl(engine,C.gold,.4,1.42,0,.16,.12,.2,20);cyl(engine,C.gold,.4,1.52,0,.16,.12,.16,20);ball(engine,C.gold,.4,1.58,0,.16,.12);cyl(engine,C.gold,-.3,1.46,0,.03,.18,.05,10);cyl(engine,C.gold,-.3,1.57,0,.055,.06,.03,10)
 for(const z of [-1,1]){rod(engine,C.gold,[-.6,1.16,z*.44],[1.4,1.16,z*.44],.018);for(const x of [-.4,.3,1.1])ball(engine,C.gold,x,1.16,z*.44,.034);const f=group(engine,-1.12,0,z*.5,z>0?0:pi);panel(f,C.teal,0,.72,-.012,.86,.36);box(f,C.wood,0,1.32,.005,.6,.46,.03);box(f,C.light,0,1.32,.015,.48,.34,.02);box(f,C.wood,0,1.32,.025,.03,.34,.02);for(const y of [.955,1.6])box(f,C.gold,0,y,.01,1.02,.03,.04)
  for(const x of [-.47,.23,.93])wheel(engine,x,.29,z*.53,.29,C.red);rod(engine,C.steel,[-.56,.24,z*.6],[1.02,.24,z*.6],.03);cyl(engine,C.navy,1.22,.33,z*.58,.1,.4,.1,14).rotation.z=pi/2;for(const x of [1.03,1.41])cyl(engine,C.gold,x,.33,z*.58,.11,.03,.11,14).rotation.z=pi/2}
 for(const [x,a,z] of [[-1.62,-pi/2,.24],[-.62,pi/2,.36]]){const f=group(engine,x,0,0,a);for(const s of [-1,1]){disk(f,C.gold,s*z,1.4,0,.125,.03);disk(f,C.light,s*z,1.4,.01,.095,.03)}if(x<-1)panel(f,C.teal,0,.78,-.012,.84,.4)}
 box(engine,C.navy,-1.12,1.66,0,1.2,.06,1.2);vault(engine,C.navy,-1.12,1.68,0,1.24,.17,1.18)
 const nameplate=group(engine,.28,.98,.5,0,'name');box(nameplate,C.gold,0,0,-.01,1.36,.42,.05);box(nameplate,C.navy,0,0,.015,1.28,.35,.03)
 const nameWheels=wheels(nameplate,'name',faces,0,.03,.3,.25,keep)
 // Grandpa: a grey coat with brass buttons, soot on the cuffs, a cap and a beard. He is not dressed like any of the others.
 const driver=keep(person(bridge,'grandpa',-1.05,.12,-.12));driver.name='grandpa';driver.rotation.y=.3
 const table=group(bridge,-2.35,.14,1.55,0,'rings')
 cyl(table,C.dark,0,0,0,1.55,.06,1.55,40)
 // The way in comes from the engine, the way out leads to the bridge.
 const stub=(p,a,r0,r1,y)=>{const arm=group(p,0,y,0,a);for(const z of [-.09,.09])box(arm,C.light,(r0+r1)/2,0,z,r1-r0,.05,.045);return arm}
 stub(table,pi,1.3,1.55,.05);stub(table,pi/3,1.3,1.55,.05)
 const rings=[[1.28,.88,0x315677],[.86,.47,0x23595a],[.45,0,0xa54423]].map(([r,inner,color],i)=>{
  const g=parts(table,'rings',i,0,.06+i*.05,0);cyl(g,C.gold,0,0,0,r,.05,r,40);cyl(g,color,0,.01,0,r-.03,.05,r-.03,40)
  stub(g,pi,inner,r,.05);stub(g,pi/3,inner,r,.05)
  // All the slices of a disc meet at its centre, where a tap could slip through.
  if(i===2)hits.push([g,.03,.04,.02,.46,.05,.42])
  return keep(g)
 })
 const scale=group(bridge,2,.12,1.7,0,'weights')
 box(scale,C.wood,0,.08,-.5,1.1,.16,.7);box(scale,C.wood,0,1.35,-.5,.2,2.5,.2);disk(scale,C.gold,0,2.55,-.36,.16,.08)
 const arm=keep(group(scale,0,2.55,-.5));box(arm,C.gold,0,0,0,3.1,.11,.13)
 const trays=[-1,1].map(s=>{const g=keep(group(scale,s*1.4,.5,-.5));box(g,C.navy,0,0,0,1.26,.08,.86);box(g,C.gold,0,1.92,0,1.26,.05,.06);for(const x of [-.6,.6])rod(g,C.steel,[x,0,0],[x,1.92,0],.014);rod(g,C.steel,[0,1.92,0],[0,2.05,0],.02);return g})
 box(trays[0],0x7d8493,0,.17,0,1.1,.26,.6);plate(trays[0],'SPAN '+span,0,.17,.31,.9,.2)
 const bags=cases.map((n,i)=>{const g=parts(scale,'weights',i,0,0,0);suitcase(g,k.luggage[i],0,0,0,.5,.3,.36,true);plate(g,String(n),0,.14,.196,.3,.22);return keep(g)})
 const chalk=group(bridge,3.8,.12,.35,.4,'tally');for(const j of [-1,1])rod(chalk,C.wood,[j*.36,0,0],[j*.3,1.3,0],.03);box(chalk,C.wood,0,.85,.03,.86,.94,.05);art(chalk,0,.85,.06,.76,.84,c=>{fill(c,'#26343a');label(c,'SPAN '+span,50,24,15,'#eef0e6');for(let j=0;j<4;j++)line(c,'#c9d0c8',2,24+j*12,46,24+j*12,76);line(c,'#c9d0c8',2,16,70,68,50)})
 const belt=group(bridge,-3.9,1,3.6,-.35,'buoy');box(belt,C.wood,0,-.3,-.08,.1,1.3,.08);const life=mesh(belt,new T.TorusGeometry(.32,.1,10,24),C.cream,0,.1,.05);life.name='';for(let i=0;i<4;i++)box(belt,C.red,.32*Math.cos(i*pi/2),.1+.32*Math.sin(i*pi/2),.05,.2,.2,.22)
 // The rope is mostly knots, and a small mitten hangs in it.
 k.hoop(belt,0xd2b184,0,.1,.05,.445,.013);for(let i=0;i<11;i++){const a=i*.57+.3;ball(belt,0xc29c6c,.445*Math.cos(a),.1+.445*Math.sin(a),.05,.03,.026,.03)}
 {const g=group(belt,.36,-.24,.1);g.rotation.z=.35;ball(g,0xe0792b,0,-.07,0,.052,.075,.032);ball(g,0xe0792b,.052,-.05,0,.02,.036,.02);cyl(g,C.cream,0,.005,0,.042,.045,.038,14)}
 lampPost(bridge,-3.95,-.35)
 // Nobody goes over on foot either, until it has been looked at.
 const closed=[4.35,-16.4].map(x=>{
  const g=keep(can(group(bridge,x,.12,-.45,x>0?-pi/2:-pi/2),'wood',.02,'“Closed. The bridge will be inspected on Friday.”'))
  for(const x of [-.58,.58])box(g,C.wood,x,.55,0,.1,1.1,.12);for(let i=0;i<5;i++)box(g,i%2?C.cream:C.red,(i-2)*.24,.86,.02,.24,.2,.07);plate(g,'CLOSED',0,.52,.04,.9,.3);return g
 })

 k.batch(T,[station,far,near,shell,carriage,repeater,cardFace,clip,cabin,...boxWalls,log,stove,bridge,scale,table,chalk,...moving.filter(g=>g.isGroup)],moving)
 // Larger, unseen shapes that catch taps.
 for(const [g,...at] of hits)box(g,C.gold,...at).layers.set(1)

 // ── Where the camera looks ────────────────────────────────────────
 const spots=[
  [notice,'notice',0,1.95,0],[machine,'ticket',0,1.9,0],[bench,'paper',.3,1.15,0],
  [bench5,'seats',0,2.2,.6],[clip,'seating',0,1.9,0],[cardFace,'codecard',0,2.05,0],[repeater,'lamp',0,2.15,0],
  [frame,'levers',0,2.1,0],[plan,'signalplan',0,.85,0],[log,'logbook',0,1.4,0],
  [table,'rings',0,.45,0],[scale,'weights',0,2.85,-.5],[chalk,'tally',0,1.4,0],[belt,'buoy',0,.6,0],[driver,'grandpa',0,1.55,0],[nameplate,'name',0,.5,.1]
 ]
 const targets={
  notice:[notice,0,1.25,0,.05,.08,2.4],ticket:[machine,0,.85,.3,.16,.12,2.7],paper:[bench,.3,.5,0,.5,.7,2.4],
  seats:[bench5,0,1,.6,.02,.16,5.4],seating:[clip,0,1.3,0,-.4,.25,1.9],codecard:[cardFace,0,1.5,0,.7,.06,1.9],lamp:[repeater,0,1.4,.2,.4,.12,2.6],
  levers:[frame,0,.9,.3,.36,.2,4.6],signalplan:[plan,0,0,0,.02,.05,3.2],logbook:[log,0,1.1,0,-.45,.8,2.2],
  rings:[table,0,0,0,.02,1.3,3.9],weights:[scale,0,1.35,0,.02,.1,4.6],tally:[chalk,0,.85,0,.55,.1,2],buoy:[belt,0,.1,0,-.35,.1,2],grandpa:[driver,0,.8,0,.3,.1,2.6],name:[engine,.1,.95,.5,.02,.08,3.6]
 }
 const machines={
  ticket:[machine,0,.74,.38,.12,.2,1.86],seats:[bench5,0,1.05,.6,0,.05,5,8.5],lamp:[repeater,0,1.45,.3,.35,.03,1.95],levers:[frame,0,1.22,.5,.35,.12,4.6,4.2],
  weights:[scale,0,1.3,0,0,.06,4.2],rings:[table,0,.1,0,0,1.42,3.3],name:[nameplate,0,0,.05,0,.03,1.55]
 }
 const gates=[[station,0,3.05,-3],[station,-3.25,3.1,2.55],[carriage,4.32,2.1,-.62],[carriage,-4.32,2.1,-.62],[carriage,-4.32,2.1,-.62],[bridge,-3.2,2.9,-.35]]

 // ── Machines in motion ────────────────────────────────────────────
 let watch=0,beepOn=false,down=-Infinity,green=true,turned=null,turnAt=0
 // A case that is already on a tray stays where it is. The next one goes beside it, or on top.
 const order=[0,1,2,3,4],lies=[]
 const slot=(tray,i,a)=>{const n=order.filter(j=>a[j]===tray).indexOf(i);return tray?[(n%2?.29:-.29),(tray===1?.31:.05)+(n>>1)*.34]:[(i-2)*.74,0]}
 // What a finger can do besides tapping.
 const drags={
  seats:{carry:i=>riders[seated[i]]},lamp:{roll:8},name:{roll:8},rings:{turn:()=>[table,0,.15,0],steps:6},
  weights:{carry:i=>bags[i],places:[[scale,0,.2,.62],[trays[0],0,.25,0],[trays[1],0,.25,0]],at:(a,i)=>a[i]}
 }
 // The signal box is at the far left, so that is the way she goes, from whichever side you look.
 function roll(t,{room,D}){if(room===CARRIAGE&&D.seats&&!D.lamp){views.forEach((v,i)=>{v.offset.x=(i?t:-t)*.09%1});for(const g of running)g.rotation.z=t*1.6}}
 return {
  spots,targets,machines,gates,drags,looks:{driver:[driver,.5,.95,0,.34,.2,4.4]},
  start(id){if(id==='lamp'){watch=performance.now()+700;beepOn=false}},
  // What is different after a repair, where that is not the thing itself.
  shows:{weights:[draw,-1.2,0,0],rings:[engine,0,.9,0]},
  // She leaves the turntable for good once she has her name.
  engine,
  signal:{at:allClear,yaw:pi,tilt:.1,width:4.4,clear(v){green=v}},
  // The hills go by while somebody is bent over the lamp or the code.
  busy:(view,D,still)=>!D.lamp&&(view==='lamp'||D.seats&&!still),
  // Returns true when solved, false when not, or a message to refuse the move.
  operate(id,i,a,api){
   if(id==='ticket'){a[i]^=1;api.tone(a[i]?160:240,.07)}
   else if(id==='seats'){if(api.pick()<0){api.pick(i);return false}const j=api.pick();[a[i],a[j]]=[a[j],a[i]];api.pick(-1)}
   else if(id==='lamp'||id==='name')a[i]=(a[i]+1)%8
   else if(id==='levers'){
    if(!leverFree(a,i)){down=performance.now();return 'Lever '+(i+1)+' is held. '+leverLocks[i].filter(([j,v])=>a[j]!==v).map(([j,v],n)=>(v?n?'pull ':'Pull ':n?'return ':'Return ')+(j+1)).join(' and ')+' first.'}
    a[i]^=1;api.tone(98,.18);api.tone(147,.12,.05)
   }
   else if(id==='weights')a[i]=(a[i]+1)%3
   else if(id==='rings'){turnRing(a,i);api.tone(130,.12);if(journeyOk(id,a))for(let n=0;n<7;n++)api.tone(74+n%2*8,.42,1.3+n*.36,.05)}
   return journeyOk(id,a)
  },
  progress(id,a){
   if(id==='weights'){const n=lean(a);return a.includes(0)&&n===0?'Level, but there are cases left on the deck.':a.includes(0)?'':n>0?'The far tray is too heavy.':'The span is still too heavy.'}
   if(id==='ticket')return a.filter(Boolean).length+' punched'
   return ''
  },
  ambient:roll,
  paint(ease,now,s){
   const {room,D,view:open,focus,pieces,pick,az}=s,P=id=>D[id]?solved[id]:pieces[id]||freshPieces(id)
   allClear.visible=!!D.levers&&green;allClear.scale.setScalar(D.name?.5:1)
   if(room===STATION){packed.visible=!D.seats;const a=P('ticket');holes.forEach((m,i)=>m.material=mat(a[i]?C.navy:C.cream))}
   if(room===CARRIAGE){
    if(focus&&!s.still)roll(now*.001,s)
    const {x,y,z}=s.eye||{};far.visible=s.eye?z>-2.1:Math.cos(az)>-.02;near.visible=s.eye?z<2.1:!far.visible;shell.visible=!!s.eye&&y<3.4&&Math.abs(x)<4.4;spare.visible=!!s.eye&&Math.abs(z)>2.1
    repeater.visible=!['seats','codecard'].includes(focus);cardFace.visible=focus!=='seats'&&focus!=='lamp';clip.visible=focus!=='seats'
    settled=!!D.seats;const a=seated=P('seats');a.forEach((who,i)=>{const g=riders[who];g.visible=!D.name||who>3;g.position.x=ease(g.position.x,(i-2)*1.66);g.position.y=ease(g.position.y,open==='seats'&&pick===i?.78:.6)})
    const w=P('lamp');lampWheels.forEach((m,i)=>m.material=faces[shown(w[i])+1])
    let lit=!!D.lamp,letter=-1
    if(open==='lamp'&&!D.lamp){
     const beat=(now-watch)/BEAT,b=beat%message.beats
     lit=beat>0&&message.on.some(([p,q])=>b>=p&&b<q)
     if(lit&&!beepOn)s.beep(message.on.find(([p,q])=>b>=p&&b<q))
     beepOn=lit
     letter=beat>0?message.on.findLast(([p])=>b>=p)[2]:-1;if(b>message.beats-5)letter=-1
    }
    eye.material=mat(lit?C.light:C.dim);eye.scale.setScalar(lit?1.12:1);pips.forEach((m,i)=>m.material=mat(i===letter||D.lamp?C.light:C.dim))
   }
   if(room===BOX){for(const m of nights)m.visible=!D.name;for(const m of days)m.visible=!!D.name;log.visible=stove.visible=focus!=='levers';const a=P('levers');levers.forEach(({arm,free,grip},i)=>{arm.rotation.x=ease(arm.rotation.x,a[i]?.62:-.3);free.material=mat(leverFree(a,i)?C.light:C.navy);grip.material=mat(a[i]?C.teal:C.red)});if(now-down<200)s.again()}
   if(room===BRIDGE){
    const a=P('weights'),tip=D.weights?0:Math.max(-.24,Math.min(.24,lean(a)*.018))
    arm.rotation.z=ease(arm.rotation.z,-tip)
    trays.forEach((g,i)=>{g.position.y=ease(g.position.y,.5+(i?-1:1)*Math.sin(tip)*1.4)})
    // The child’s satchel is needed once more, in the square.
    bags[4].visible=!D.keys
    a.forEach((t,i)=>{if(lies[i]!==t){lies[i]=t;order.push(...order.splice(order.indexOf(i),1))}})
    bags.forEach((g,i)=>{const t=a[i],[x,y]=slot(t,i,a);g.position.x=ease(g.position.x,t?(t===1?-1.4:1.4)+x:x);g.position.y=ease(g.position.y,t?trays[t-1].position.y+y:0);g.position.z=ease(g.position.z,t?-.42:.62)})
    const r=P('rings');rings.forEach((g,i)=>{const want=-r[i]*pi/3;g.rotation.y=ease(g.rotation.y,g.rotation.y+Math.atan2(Math.sin(want-g.rotation.y),Math.cos(want-g.rotation.y)))})
    draw.rotation.z=ease(draw.rotation.z,D.weights?0:-1.05)
    const n=P('name');nameWheels.forEach((m,i)=>m.material=faces[shown(n[i])+1])
    // She swings round slowly once the rings are set, and the plate under her with her.
    if(!!D.rings!==turned){turnAt=turned===null||s.still?-1e9:now+1100;turned=!!D.rings}
    const t=Math.min(1,Math.max(0,(now-turnAt)/2600));if(t<1)s.again()
    turner.rotation.y=turned?pi*(1-t*t*(3-2*t)):pi;if(engine.parent===bridge)engine.rotation.y=turner.rotation.y
    for(const g of closed)g.visible=!D.name
    // While Grandpa is on his way with the evening local, nobody stands here.
    driver.visible=focus!=='name'&&focus!=='weights'&&!D.name&&!s.show&&(!D.dial||!!D.levers)
    scale.visible=focus!=='rings'&&focus!=='name';table.visible=focus!=='name';chalk.visible=focus!=='weights'
   }
  }
 }
}
const spellOut=w=>[...w].map(c=>letters.indexOf(c))
const solved={ticket:trainNames.map((_,i)=>Number(ticketHoles.includes(i))),seats:[0,1,2,3,4],lamp:spellOut(signalWord),levers:leverStops.map(i=>Number(stamped.includes(i))),weights:[1,2,2,1,2],rings:[0,0,0],name:spellOut(keeperName)}
