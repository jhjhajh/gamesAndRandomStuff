// Chapter IV, Friday's Post: the post office and the mill. This file holds the words, the
// scenery and how the machines move. The rules and answers live in friday-rules.js.
import {props,titled} from './props.js'
import {trainNames} from './puzzles.js'
import {addressed,homes,HOLE,sheet,stampOwner,COLS,beside,held,worth,joined,gears,beams,pegs,TEETH,gearAnswer,gearsTouch,gearTurns,driven,SIDE,loaves,ovenMoves,ovenDone,reach,slideTo,SQUARE,DOOR,press,done,fresh} from './friday-rules.js'
export {fresh}

export const POST=13,MILL=14,HARBOUR=15
export const ids=['sorting','stamps','gears','oven']
export const rooms=[
 {name:'Post office',part:'Chapter IV',angle:.75,props:['floor'],wall:0xdb8d7c,exits:[0],shown:'name',needs:'name',sky:'morning',bed:['lowpass',320,.5,.02],arrive:[
  [titled('Chapter IV','Friday’s Post'),'Mica is not late. Mica has never had a Friday before and does not know what one is for.<br><br>You find them at the post office, behind a door that only opens halfway. Seven years of letters are leaning on the other side.<br><br><i>“Everyone was crossed out except you,” says Mica. “I can’t deliver to nobody. So I kept them dry.”</i>','Squeeze inside']]},
 {name:'The mill',part:'Chapter IV',open:true,angle:.5,shown:'stamps',needs:'stamps',locked:'The letters have no stamps on them yet.',sky:'morning',bed:['lowpass',620,.4,.034],arrive:[
  [titled('The mill','Wilf overslept'),'Wilf slept in his own bed for the first time in seven years and overslept. The dough did not. He left it to prove on a Thursday. It has gone up the stairs and is looking out of the landing window.<br><br>The oven door is behind the dough. The only thing strong enough to move it is the mill, and the mill has been taken to bits for cleaning.','Look at the bits']]}
]
export const chapters=[{name:'Chapter IV',title:'Friday’s Post',list:ids}]

// ── Words ──────────────────────────────────────────────────────────
// Something said when a player pokes at a thing. The line can depend on how far they have come, and the thing jumps.
const now={D:{}},poked={},poke=(title,id,line)=>Object.defineProperty([title,''],1,{get(){poked[id]=performance.now();now.wake?.();return line(now.D)}})
export const clues={
 routebook:['Mica’s route book','“The boat is moored halfway down the line. You can see both ends from there.<br><br>The baker and the woman who is usually right are next-door stops. She is nearer the boat.<br><br>The one who counts is as many stops before the boat as the baker is after it.<br><br>Nobody lives at the Well. It is a well. Start is Pip. Home is me.<br><br>Stops go in the order the train calls, not the order the pigeonholes were nailed up in.”'],
 rates:['Rate card','A penny to begin with, and a penny a stop from Home.<br><br>Three stamps to a letter, torn off in one piece. Mica has a small beak.'],
 chalk:['Chalked on the frame','There is a hare by the sails and a snail by the stone.<br><br><i>Sails quick, stone slow. Fast flour is burnt flour.</i>'],
 mica:poke('Mica','mica',D=>D.stamps?'“You go,” says Mica. “I have the door.”':D.sorting?'“Is this what they are like?” says Mica. “Fridays?”':'“I counted the Thursdays,” says Mica. “There was one.”'),
 drift:poke('Seven years of letters','drift',()=>'You pull one out. The pile leans a little further.'),
 dough:poke('The dough','dough',()=>'You push it. It gives a little, then takes it back.'),
 wilf:poke('Wilf','wilf',D=>D.oven?'“Take one for the walk,” says Wilf.':D.gears?'“Eight loaves,” says Wilf. “One oven. I was not thinking.”':'“It was only meant to double,” says Wilf.')
}
// Pages that tell the story and solve nothing. They are kept in the journal.
export const stories={
 parcel:['A parcel for Pip','It has been returned and posted again so many times that the string has worn through.<br><br>Inside is one child’s mitten. It is the left one.'],
 heights:['Marks on the door post','W, R, E and N, all the same summer, a hand apart.<br><br>Much lower down, in newer pencil, there is a P.']
}
export const games={
 sorting:['Pigeonholes','Four letters in Grandpa’s handwriting. Tap one, then the pigeonhole it belongs in.',null,null,null,'The man who snores lives at the Mill. The woman who is usually right is at the Oak. The one who counts things is on the Hill, and the one with the boat is at the Pier.'],
 stamps:['Postage','Tap a stamp to pass it to the next letter. Use up the whole sheet.',null,null,null,'Four letters with three stamps each. The drawer is empty.'],
 gears:['The mill gears','Tap two gears to swap them. Every gear has to touch the next one.',null,null,null,'The sails go round quickly and the stone goes round slowly. It smells of flour, which is right.'],
 oven:['The oven','Tap a loaf, then the space it should slide to. Get the long one out of the door.',null,null,null,'The long loaf came out in one piece. Wilf ate the end of it before he read his letter.']
}
const stop=who=>trainNames[homes[who]],list=a=>a.slice(0,-1).join(', ')+' and '+a.at(-1),far=['','',' two',' three']
const loafNames=['long loaf','plait','rolls','tin loaf','seeded loaf','cottage loaf','flat loaf','striped loaf']
// The known way through the oven, as directions on the tray.
const ovenRoute=()=>{const a=fresh.oven();return list(ovenMoves.map(([i,to])=>{const n=to-a[i];a[i]=to;return 'the '+loafNames[i]+' '+(loaves[i][3]?n>0?'right':'left':n>0?'down':'up')+far[Math.abs(n)]}))}
export const tips={
 sorting:['Mica’s route book hangs from the counter. The railway ticket in your journal numbers the stops in order.','Find the boat first, halfway along the ticket. The baker must be the man who snores, because the other three letters are spoken for.','Put '+list(addressed.map((who,i)=>who.replace('The','the')+' in '+stop(i)))+'.'],
 stamps:['The rate card is on the wall behind Mica. Each letter has its stop written on it.','Count the stops back from Home and add a penny. Start with the letter that costs the most. It needs two threes, and only two of them are close enough together.',['Top','Middle','Bottom'].map((row,r)=>row+' row: '+list(stampOwner.slice(r*COLS,(r+1)*COLS).map(stop))+'.').join(' ')],
 gears:['The size of each gear is painted on it. The number on each beam is how far apart its two pegs are.','Two gears touch when their sizes add up to the number on the beam. Start with the 11 beam. Only one pair makes 11.','From the sails down to the stone: '+list(gearAnswer.map(i=>gears[i]))+'.'],
 oven:['The door is at the front of the tray. A loaf only slides along its own length.','The plait lies across the way out. It has to go right, so make room on that side first.','Slide '+ovenRoute()+'.']
}
export const links={sorting:['routebook','train'],stamps:['rates','sorting','train'],gears:['chalk'],oven:[]}
export const related={sorting:'routebook',stamps:'rates',gears:'chalk'}
export const actions={sorting:'Sort the letters',stamps:'Share out the stamps',gears:'Fit the gears',oven:'Open the oven',routebook:'Read',rates:'Read',chalk:'Read',mica:'Talk',wilf:'Talk',dough:'Give it a push',parcel:'Open it',heights:'Read the marks'}
export const objectives={sorting:'Sort Grandpa’s letters',stamps:'Share out the stamps',gears:'Fit the mill gears',oven:'Get the long loaf out'}
export const quests={sorting:'Sort Grandpa’s four letters',stamps:'Put stamps on the letters',gears:'Set the mill turning',oven:'Get the bread out of the oven'}
export const lookFor={routebook:'Read Mica’s route book',rates:'Read the rate card',chalk:'Read the chalk on the gear frame'}
export const locations={sorting:POST,stamps:POST,gears:MILL,oven:MILL}
export const foundAt={routebook:POST,rates:POST,chalk:MILL}
export const useful={routebook:'Pigeonholes',rates:'Postage',chalk:'Mill gears'}
export const solves={routebook:'sorting',rates:'stamps',chalk:'gears'}
export const prizes={sorting:['Four letters sorted','They need stamps'],stamps:['The post is ready','To the mill'],gears:['The mill is turning','The oven is clear'],oven:['The bread is out','A letter for Wilf']}
export const names={sorting:'Pigeonholes',stamps:'Stamp drawer',routebook:'Route book',rates:'Rate card',parcel:'Parcel',mica:'Mica',drift:'Seven years of letters',gears:'Mill gears',oven:'Oven',chalk:'Chalk marks',heights:'Door post',dough:'The dough',wilf:'Wilf',to13:'Post office',to14:'The mill',to15:'The harbour'}
export const motifs={
 sorting:'M7 8h34v32H7ZM18 8v32M30 8v32M7 19h34M7 29h34',stamps:'M9 8h30v32H9ZM15 14h18v16H15ZM15 35h7M27 35h6',
 routebook:'M10 8h25a4 4 0 0 1 4 4v28H14a4 4 0 0 1-4-4ZM10 35h29M18 15h13M18 22h9',rates:'M9 7h30v34H9ZM15 15h18M15 23h10M31 23h2M15 31h10M31 31h2',
 parcel:'M8 15h32v25H8ZM24 15v25M8 26h32M24 15q-9-9-11-4t11 4q9-9 11-4t-11 4',mica:'M13 30a11 11 0 1 1 21-8l7 3-7 3a11 11 0 0 1-21 2ZM27 18h.1M17 12l-2-6h14l-3 5M20 38v5M27 38v5',
 drift:'M5 30h20v12H5ZM5 30l10 7 10-7M16 18h20v12H16ZM16 18l10 7 10-7M24 7h18v11M24 7l9 6 9-6',
 gears:'M18 11a9 9 0 1 0 .1 0M18 17a3 3 0 1 0 .1 0M18 11V6M18 34v-5M9 20H4M32 20h-5M12 14l-4-4M24 14l4-4M12 26l-4 4M36 29a6 6 0 1 0 .1 0M36 29v-4M36 45v-4M44 35h-2',
 oven:'M7 40V26a17 17 0 0 1 34 0v14ZM16 40V30a8 8 0 0 1 16 0v10M4 40h40',chalk:'M8 8h32v25H8ZM14 27l6-10 5 7 4-5 5 8M18 33l-4 9M30 33l4 9',
 heights:'M14 5v38M33 5v38M14 12h9M14 19h9M14 26h9M14 38h6',dough:'M10 40q-7-9 3-16-2-13 11-13t11 13q10 7 3 16ZM20 22h.1M28 22h.1M19 28q5 5 10 0',wilf:'M24 11a7 7 0 1 0 .1 0M15 13h18M18 8h12v5M10 42V36q0-7 8-7h12q8 0 8 7v6'
}
// The four letters after the story file, and what people say when they get them.
export const scenes={
 sorting:[['Thursdays only','Mica looks at the four letters, each in its own hole.<br><br><i>“I do Thursdays,” they say. “This is a Friday. You do it. They’ll need stamps.”</i>','Open the stamp drawer']],
 stamps:[['Next stop, the Mill','Mica holds the door with one foot. You are the post now. The first letter is for the Mill.','To the mill',MILL]],
 gears:[['Out of tins','The stone turns and the dough winds round it like wool. Wilf cuts it into loaves until he runs out of tins, and puts every one of them in the oven.<br><br><i>“That was a mistake,” he says.</i>','Look in the oven']],
 oven:[
  ['The man who snores',()=>{now.scene='wilf';now.wake?.();return 'Wilf wipes his hands and reads it standing up.<br><br><i>“You never once asked me a question before breakfast, so I will answer one. Yes, I am ill. I have known since Monday. I asked you all onto Thursday’s train so you would be here by Friday and could say whatever it is people say. There is a key in this envelope. Keep it where you would keep a key. W.”</i><br><br>He puts it in the flour bin. He thinks again and puts it on a hook.'}],
  ['Rosa',()=>{now.scene='rosa';now.wake?.();return 'Rosa is at the gate with her coat still on. She looks at the envelope and does not take it.<br><br><i>“My Ines was coming on the Friday boat,” she says. “She was twenty. It has been seven years out there. You know that, Pip, you grew up in it. Does he mention it?”</i><br><br>You say you haven’t read it.<br><br><i>“No. Well. I’m usually right, and I would have liked to be asked.”</i><br><br>She goes home. You put her letter back in the bag.'},'Close the bag']
 ]
}

// Marks for the four friends, drawn in a 24 by 24 box: a loaf, an acorn, a moon and an anchor.
const signs=['M4 21V12.5A5.2 5.2 0 0 1 7 3H17A5.2 5.2 0 0 1 20 12.5V21Z','M11 1h2v3.1Q20.5 5 21 11H3Q3.5 5 11 4.100ZM4.5 12.500h15Q19 20 12 23.500Q5 20 4.5 12.500Z','M15.5 2A10.5 10.5 0 1 0 22 16.500A9.5 9.5 0 0 1 15.5 2Z','M12 1a3.2 3.2 0 0 0-1.5 6V8.800H7v2.500h3.500v8.200q-4.7-.9-5.3-5l1.9.7L4.4 10L1.5 15.300l1.7-.5q1.4 7.2 8.8 8.200q7.4-1 8.8-8.200l1.7.5L19.6 10L16.9 15.200l1.9-.7q-.6 4.1-5.3 5v-8.200H17V8.800h-3.500V7A3.2 3.2 0 0 0 12 1Z']
const coats=['#3c6e8f','#b0483a','#7c5a94','#3f7d5c']
const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
// The same scatter every time the room is built.
const noise=n=>{const x=Math.sin(n*91.7+1.3)*4375.85;return x-Math.floor(x)}

export function build(k){
 const {T,group,box,cyl,disk,ball,rod,art,paint,fill,dot,line,label,mesh,parts,mat,c:C}=k
 const pi=Math.PI,sin=Math.sin,cos=Math.cos,[post,mill]=k.zones,[west,north,south,east]=k.walls(post)
 const {plate,friend}=props(k)
 const moving=[],hits=[],keep=g=>{moving.push(g);return g},each=(n,f)=>Array.from({length:n},(_,i)=>f(i))
 const sign=(c,who,x,y,size,color)=>{c.save();c.translate(x,y);c.scale(size/24*Math.min(1,1/c.shape),size/24*Math.min(1,c.shape));c.translate(-12,-12);c.fillStyle=color;c.fill(new Path2D(signs[who]));c.restore()}
 // Grandpa's handwriting: Fraunces italic, which fits its line.
 const hand=(c,s,x,y,n,color)=>{c.save();c.translate(x,y);c.scale(Math.min(1,1/c.shape),Math.min(1,c.shape));c.font='italic 400 '+n+'px Fraunces,Georgia,serif';c.fillStyle=color;c.fillText(s,0,0);c.restore()}
 const linen=0xf3e6c8,brass=C.gold,iron=0x35424d,kraft=0xc9975a,leaf=0x3f7d5c,sun=0xe8b13c
 const paper=[0xfbf1d8,0xf6e6c4,0xecd7ab,0xdcbd8c,0xd3dfe2,0xf1cdb9]

 // ── The post office ────────────────────────────────────────────────
 // On the floor, a rug like an airmail envelope.
 box(post,C.navy,.75,.042,1.35,4.5,.02,3.1)
 art(post,.75,.056,1.35,4.42,3.02,c=>{
  for(let i=-3;i<24;i++){c.fillStyle=i%2?'#f3e6c8':i%4?'#b94024':'#1c3650';c.beginPath();c.moveTo(i*5,0);c.lineTo(i*5+5,0);c.lineTo(i*5-13,100);c.lineTo(i*5-18,100);c.fill()}
  c.fillStyle='#f3e6c8';c.fillRect(5.5,8,89,84)
  line(c,'#d8b98a',1.3,5.5,92,41,47);line(c,'#d8b98a',1.3,94.5,92,59,47)
  c.fillStyle='#eddab2';c.beginPath();c.moveTo(5.5,8);c.lineTo(50,57);c.lineTo(94.5,8);c.fill();line(c,'#cfae7c',1.3,5.5,8,50,57,94.5,8)
  c.save();c.translate(50,54);c.scale(1/c.shape,1);dot(c,0,0,11,'#b94024');dot(c,0,0,8,'#9c3220');c.restore();sign(c,3,50,54,9,'#f6c9a0')
 },true)

 // Nine pigeonholes with brass edges, behind the counter.
 const cab=group(north,-2.15,1.68,0,0,'sorting'),W=1.16,H=.78
 box(cab,C.navy,0,H*1.5+.02,.08,W*3+.18,H*3+.2,.14)
 for(const x of [-1.5,-.5,.5,1.5])box(cab,C.teal,x*W,H*1.5+.02,.29,.1,H*3+.14,.46)
 each(4,r=>box(cab,C.teal,0,.02+r*H,.29,W*3+.16,r%3?.2:.12,.46))
 box(cab,brass,0,H*3+.12,.3,W*3+.34,.07,.56);box(cab,C.teal,0,H*3+.2,.29,W*3+.22,.1,.5)
 const holes=trainNames.map((n,i)=>{
  const x=(i%3-1)*W,y=(2-(i/3|0))*H+.12,g=parts(cab,'sorting',HOLE+i,x,y,.3)
  // Brass round the mouth of the hole, and the name of the stop on the shelf below it.
  for(const j of [-1,1])box(g,brass,j*(W/2-.06),.31,.235,.03,.57,.03)
  box(g,brass,0,.59,.235,W-.1,.03,.03);box(g,brass,0,.035,.235,W-.1,.03,.03)
  const back=box(g,C.dark,0,.31,-.13,W-.1,.58,.02);keep(back)
  plate(g,n,0,-.1,.236,.94,.165)
  hits.push([g,0,.28,.12,W-.06,.74,.3]);keep(g)
  return {g,back,at:[-2.15+x,1.68+y,-3.47]}
 })

 // The counter, with a wide stamp drawer pulled out on its runners.
 const desk=group(post,-1.72,0,-1.98)
 box(desk,C.navy,0,.08,0,4.3,.16,.72);box(desk,C.wood,0,.6,0,4.4,.96,.8)
 box(desk,C.oak,0,1.12,0,4.56,.1,.96);box(desk,brass,0,1.06,0,4.5,.03,.9)
 for(const x of [1.36,-1.98])box(desk,C.teal,x,.58,.41,x>0?1.36:.24,.68,.04)
 for(const x of [.68,2.04,-1.86,-2.1])box(desk,brass,x,.58,.42,.03,.68,.05)
 rod(desk,brass,[-2.1,.24,.56],[2.1,.24,.56],.035);for(const x of [-2.05,.9,2.05])rod(desk,brass,[x,.24,.4],[x,.24,.56],.028)
 // From behind, a row of cubbyholes.
 each(4,i=>{box(desk,C.dark,-1.62+i*1.08,.66,-.4,.94,.62,.02);if(i%2)box(desk,paper[i],-1.62+i*1.08,.5,-.42,.6,.26,.02);else box(desk,k.luggage[i],-1.7+i*1.08,.52,-.42,.42,.34,.02)})
 const drawer=keep(group(post,-2.15,.74,-.66,0,'stamps')),due=group(drawer)
 box(desk,C.dark,-.43,.8,.41,2.6,.34,.03)
 box(drawer,C.oak,0,-.02,0,2.62,.06,1.82);box(drawer,leaf,0,.05,0,2.5,.09,1.72)
 for(const x of [-1.29,1.29])box(drawer,C.oak,x,.09,0,.06,.22,1.82)
 box(drawer,C.wood,0,.05,.91,2.74,.28,.07);for(const x of [-.75,.75]){ball(drawer,brass,x,.05,.99,.075);disk(drawer,brass,x,.05,.95,.1,.02)}
 for(const x of [-1.05,1.05])box(drawer,C.wood,x,-.11,-.02,.09,.12,1.7)

 // A rack for the four letters.
 const rack=group(post,-2.15,1.17,-1.64,0,'sorting');rack.rotation.x=-.5
 box(rack,C.wood,0,.64,-.06,2.3,1.3,.05);each(2,i=>{box(rack,C.oak,0,.03+i*.63,.03,2.36,.05,.15);box(rack,brass,0,.065+i*.63,.1,2.36,.03,.02)})
 for(const x of [-.9,.9])rod(post,C.wood,[-2.15+x,2.1,-2.22],[-2.15+x,1.17,-2.36],.035)

 // Scales, with a parcel that has been round more than once.
 const scales=group(post,-3.6,1.17,-1.98)
 box(scales,C.navy,0,.09,0,.62,.18,.5);cyl(scales,C.navy,0,.34,0,.11,.36,.17,12);cyl(scales,brass,0,.54,0,.33,.05,.3,20)
 disk(scales,brass,0,.3,.17,.2,.06);disk(scales,linen,0,.3,.21,.16,.02);box(scales,C.red,.03,.33,.225,.02,.12,.01).rotation.z=-.6
 const parcel=group(post,-3.6,1.735,-1.98,.22,'parcel')
 box(parcel,kraft,0,.19,0,.54,.38,.42);box(parcel,linen,0,.19,0,.03,.39,.43);box(parcel,linen,0,.19,0,.55,.39,.03)
 for(const j of [-1,1]){ball(parcel,linen,j*.06,.41,0,.07,.03,.04);rod(parcel,linen,[j*.02,.4,0],[j*.16,.36,.22],.012)}
 art(parcel,-.13,.24,.215,.2,.14,c=>{fill(c,'#fbf1d8');label(c,'PIP',50,54,60,'#1c3650')})
 for(const [x,y,col] of [[.17,.29,C.red],[.09,.3,C.teal],[.18,.12,leaf],[-.2,.08,C.navy]])box(parcel,col,x,y,.216,.07,.08,.01)

 // Mica's things: a bell, a perch and the route book on its string.
 const bell=group(post,.12,1.17,-1.8);cyl(bell,C.navy,0,.02,0,.15,.04,.16,16);ball(bell,brass,0,.05,0,.13,.12,.13);cyl(bell,brass,0,.18,0,.025,.05,.025,8)
 const book=group(post,.02,.62,-1.51,0,'routebook')
 for(const x of [-.17,.17])rod(book,linen,[0,.42,.01],[x,.27,.03],.012);ball(book,brass,0,.43,.02,.035)
 box(book,C.red,0,0,.045,.56,.6,.1);box(book,linen,.02,0,.045,.55,.55,.07);box(book,C.red,0,0,.09,.56,.6,.02)
 art(book,.02,0,.102,.5,.56,c=>{fill(c,'#b94024');c.strokeStyle='#ffd884';c.lineWidth=2;c.strokeRect(6,5,88,90);label(c,'MICA',50,78,17,'#ffd884')
  c.fillStyle='#ffd884';for(const j of [-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(50+j*4,30+i*9);c.quadraticCurveTo(50+j*(38-i*8),16+i*11,50+j*(36-i*8),27+i*11);c.quadraticCurveTo(50+j*20,40+i*9,50+j*4,36+i*9);c.fill()}})
 rod(book,C.oak,[.32,-.26,.06],[.32,.2,.06],.025);rod(book,linen,[.32,.2,.06],[.17,.27,.03],.01)
 const rates=group(north,.06,3.1,.07,0,'rates')
 box(rates,C.wood,0,0,0,.92,1.14,.08);art(rates,0,0,.045,.82,1.04,c=>{
  fill(c,'#fbf1d8');c.fillStyle='#1c3650';c.fillRect(0,0,100,20);label(c,'RATES',50,11,13,'#ffdf92')
  for(const [y,a] of [[31,'to begin'],[43,'each stop']]){c.textAlign='left';label(c,a,9,y,9.5,'#1c3650');c.textAlign='right';label(c,'1p',92,y,11,'#b94024');c.textAlign='center'}
  line(c,'#d8b98a',.8,8,52,92,52)
  for(let i=0;i<3;i++){c.fillStyle='#b94024';c.fillRect(19+i*21,60,20,21);c.fillStyle='#fbf1d8';c.fillRect(21.5+i*21,62.5,15,16);dot(c,29+i*21,70.5,4,'#168883')}
  label(c,'in one piece',50,91,8.5,'#1c3650')})

 // Seven years of letters, stacked as they came, leaning on the door. An umbrella keeps them dry.
 const drift=keep(group(north,0,0,0,0,'drift')),pile=drift
 const tall=(i,j)=>i<0||i>6||j>5?0:Math.max(0,4*smooth((i+.9)/4.6)*(1-j*.165)**1.3+(noise(i*7+j)-.5)*.42)
 each(42,n=>{
  const i=n%7,j=n/7|0,top=tall(i,j);let y=Math.max(0,Math.min(tall(i-1,j),tall(i+1,j),tall(i,j+1))-.2),q=n*50
  while(y<top){
   const h=.055+.05*noise(q),turn=(noise(q+1)-.5)*.34,x=.98+i*.455-y*.035+(noise(q+2)-.5)*.07,z=.37+j*.37+(noise(q+3)-.5)*.06
   box(drift,paper[noise(q+4)*6|0],x,y+h/2,z,.42+.06*noise(q+5),h-.008,.34+.05*noise(q+6)).rotation.y=turn
   if(noise(q+7)>.86)box(drift,[C.red,C.navy,C.teal][q%3],x,y+h/2,z,.045,h+.004,.4).rotation.y=turn
   y+=h;q+=8
  }
 })
 const envelope=(p,x,y,z,turn,tip,lean,n)=>{
  const g=group(p,x,y,z,turn);g.rotation.set(lean,turn,tip);box(g,paper[n%6],0,0,0,.5,.024,.34);box(g,[C.red,C.teal,C.navy,leaf][n%4],.18,.014,-.1,.075,.006,.085)
  for(const j of [-1,1])box(g,0xb49a6c,-.03+j*.105,.014,.03,.25,.005,.01).rotation.y=-j*.6;return g
 }
 each(16,i=>{const a=i%7,b=i*3%6,y=tall(a,b);if(y>.2)envelope(drift,.98+a*.455-y*.035,y+.03,.37+b*.37,noise(i)*3,(noise(i+40)-.5)*.3,.2*noise(i+80),i)})
 each(15,i=>envelope(post,.8+noise(i+3)*3-.4*noise(i),.075+i%3*.02,-1.6+noise(i+9)*1.5*(1-noise(i+3)*.4),noise(i)*6,0,0,i))
 const brolly=group(north,2.7,3.72,.95);brolly.rotation.set(.16,.3,.2)
 rod(brolly,C.wood,[0,-.9,0],[0,.62,0],.035);ball(brolly,brass,0,.68,0,.06)
 const canopy=mesh(brolly,new T.SphereGeometry(1,8,3,0,pi*2,0,pi/2),sun,0,.08,0);canopy.scale.set(1.18,.56,1.18)
 each(8,i=>ball(brolly,brass,1.18*cos(i*pi/4),.08,1.18*sin(i*pi/4),.045))

 // The side door, a window on the harbour, and the sacks that never went out.
 const out=group(west,-2.72,0,0)
 box(out,C.navy,0,1.42,.1,2,2.84,.26);box(out,brass,0,1.4,.22,1.76,2.72,.04)
 art(out,0,1.37,.245,1.62,2.64,c=>{
  const g=c.createLinearGradient(0,0,0,70);g.addColorStop(0,'#8ecbe6');g.addColorStop(1,'#fdeec4');fill(c,g);dot(c,24,22,9,'#fff6d2')
  c.fillStyle='#8fb8a8';c.beginPath();c.moveTo(0,62);c.quadraticCurveTo(30,46,62,58);c.quadraticCurveTo(84,50,100,56);c.lineTo(100,100);c.lineTo(0,100);c.fill()
  c.fillStyle='#fdf3df';c.beginPath();c.moveTo(62,58);c.lineTo(66,34);c.lineTo(78,34);c.lineTo(82,57);c.fill();c.fillStyle='#b94024';c.beginPath();c.moveTo(64,35);c.lineTo(72,26);c.lineTo(80,35);c.fill()
  for(let i=0;i<4;i++){const a=i*pi/2+.6;line(c,'#7a4a2c',1.2,72,33,72+19*cos(a),33+13*sin(a))}
  c.fillStyle='#7fae5c';c.beginPath();c.moveTo(0,72);c.quadraticCurveTo(50,56,100,70);c.lineTo(100,100);c.lineTo(0,100);c.fill()
  c.fillStyle='#f1dcab';c.beginPath();c.moveTo(30,100);c.quadraticCurveTo(40,82,60,76);c.quadraticCurveTo(74,71,71,60);c.lineTo(74,60);c.quadraticCurveTo(82,74,70,80);c.quadraticCurveTo(66,86,74,100);c.fill()
 })
 box(out,C.oak,0,.06,.3,1.9,.12,.5)
 const leafDoor=keep(group(out,.8,.12,.3));box(leafDoor,C.red,-.8,1.29,0,1.64,2.62,.09);box(leafDoor,0x96331d,-.8,.62,.05,1.24,.9,.03);box(leafDoor,0x96331d,-.8,1.88,.05,1.24,.94,.03);box(leafDoor,0x96331d,-.8,1.26,-.05,1.24,2,.03)
 for(const z of [.07,-.07])ball(leafDoor,brass,-1.42,1.22,z,.075);box(leafDoor,brass,-.8,.12,.06,1.46,.18,.02);box(leafDoor,brass,-.8,1.22,.065,.5,.13,.03);box(leafDoor,C.dark,-.8,1.22,.08,.38,.05,.02)
 box(out,C.navy,0,3.05,.12,1.34,.36,.1);plate(out,'POST OUT',0,3.05,.175,1.24,.28)
 const pane=group(west,.22,2.62,.05)
 box(pane,C.navy,0,0,0,2.66,2.16,.16);box(pane,brass,0,0,.06,2.5,2,.08)
 art(pane,0,0,.105,2.36,1.86,c=>{
  const g=c.createLinearGradient(0,0,0,60);g.addColorStop(0,'#7fc3e2');g.addColorStop(1,'#fff0c9');fill(c,g);dot(c,70,30,7,'#fff8dc')
  for(const [x,y,s] of [[18,18,1],[46,11,.7],[86,16,.8]])for(let i=0;i<3;i++)dot(c,x+i*5*s,y-(i%2)*2,4*s,'#ffffffcc')
  c.fillStyle='#8fb0bf';c.beginPath();c.moveTo(0,58);c.quadraticCurveTo(18,40,38,56);c.lineTo(38,64);c.lineTo(0,64);c.fill()
  c.fillStyle='#4f97b4';c.fillRect(0,57,100,43);for(let i=0;i<9;i++)line(c,'#a9d5df',.8,8+i*37%84,62+i*4,18+i*37%84,62+i*4)
  c.fillStyle='#6b8f5c';c.beginPath();c.moveTo(66,64);c.quadraticCurveTo(82,47,100,52);c.lineTo(100,66);c.fill()
  c.fillStyle='#fdf3df';c.beginPath();c.moveTo(83,54);c.lineTo(85,30);c.lineTo(90,30);c.lineTo(92,54);c.fill();c.fillStyle='#b94024';c.fillRect(84.3,38,6.6,5);c.fillRect(84.5,26,6,5)
  for(const [x,y,s,col] of [[24,78,1,'#b94024'],[52,70,.7,'#1c3650']]){c.fillStyle=col;c.beginPath();c.moveTo(x-9*s,y);c.lineTo(x+9*s,y);c.lineTo(x+6*s,y+6*s);c.lineTo(x-6*s,y+6*s);c.fill();c.fillStyle='#fdf3df';c.beginPath();c.moveTo(x,y-2*s);c.lineTo(x,y-19*s);c.lineTo(x+8*s,y-2*s);c.fill()}
 })
 for(const x of [-.6,0,.6])box(pane,C.wood,x,0,.14,.05,1.86,.05);box(pane,C.wood,0,.3,.14,2.36,.05,.05)
 box(pane,C.oak,0,-1.12,.24,2.86,.1,.5);for(const x of [-1,1])box(pane,C.wood,x,-1.24,.18,.1,.16,.34)
 for(const j of [-1,1])box(pane,sun,j*1.36,.1,.14,.3,2,.12);rod(pane,brass,[-1.62,1.18,.14],[1.62,1.18,.14],.035)
 const pot=group(pane,-1.02,-1.07,.24);cyl(pot,0xcc6238,0,.15,0,.17,.3,.12,12);each(6,i=>{const a=i*1.05,r=.04+i%3*.035;rod(pot,leaf,[0,.28,0],[r*2.2*cos(a),.5+i%2*.12,r*2.2*sin(a)],.02);ball(pot,i%2?C.red:0xe8836a,r*2.2*cos(a),.55+i%2*.12,r*2.2*sin(a),.09)})
 const sack=(p,x,z,s,turn,col)=>{const g=group(p,x,0,z,turn);g.scale.setScalar(s);ball(g,col,0,.42,0,.44,.46,.38);ball(g,col,.03,.14,0,.5,.18,.42);cyl(g,col,.02,.92,0,.21,.2,.1,10);cyl(g,C.red,.02,.84,0,.125,.06,.13,10);box(g,C.navy,0,.44,.372,.34,.05,.03);return g}
 sack(west,-.78,.62,.8,.2,linen);sack(west,-1.42,.56,.94,-.25,0xd9c49a)
 const [satchel]=[[2.75,1,C.oak],[3.45,.62,C.teal]].map(([x,s,col])=>{const g=keep(group(west,x,2.75,.2));g.scale.setScalar(s);rod(g,brass,[0,.04,-.14],[0,0,.08],.04);for(const j of [-1,1])rod(g,C.dark,[0,.02,.05],[j*.3,-.72,.02],.03);box(g,col,0,-.98,.06,.82,.62,.26);box(g,C.dark,0,-.86,.2,.84,.38,.03);box(g,brass,0,-1.05,.22,.12,.14,.03);return g})

 // By the stove, where the wet ones dry.
 const stove=group(south,2.55,0,.85)
 for(const x of [-.26,.26])for(const z of [-.22,.22])rod(stove,iron,[x,.24,z],[x*1.3,0,z*1.3],.05)
 cyl(stove,iron,0,.36,0,.42,.26,.34,14);cyl(stove,iron,0,.76,0,.36,.56,.42,14);cyl(stove,brass,0,.5,0,.44,.05,.44,14);cyl(stove,iron,0,1.09,0,.46,.1,.4,14)
 box(stove,C.dark,0,.76,.37,.38,.34,.1);for(const x of [-.1,0,.1])box(stove,0xf07f2e,x,.76,.43,.05,.24,.02);rod(stove,iron,[0,1.1,-.24],[0,4.38,-.24],.11);for(const y of [1.9,3.3])cyl(stove,brass,0,y,-.24,.13,.06,.13,12)
 ball(stove,C.teal,.02,1.3,.06,.22,.18,.22);cyl(stove,brass,.02,1.48,.06,.05,.05,.06,8);rod(stove,C.teal,[.18,1.3,.06],[.38,1.42,.06],.035);rod(stove,C.dark,[-.14,1.44,.06],[.18,1.44,.06],.022)
 cyl(south,brass,3.45,.22,.62,.3,.44,.22,12);each(5,i=>ball(south,C.dark,3.45+.13*cos(i*1.3),.45,.62+.13*sin(i*1.3),.11))
 const sag=x=>3.42-.3*(1-((x+.9)/2.75)**2)
 each(11,i=>rod(south,linen,[-3.65+i*.5,sag(-3.65+i*.5),.34],[-3.15+i*.5,sag(-3.15+i*.5),.34],.014));for(const x of [-3.65,1.85])rod(south,brass,[x,sag(x),.02],[x,sag(x),.38],.03)
 const dry=each(8,i=>{const x=-3.25+i*.630,g=keep(group(south,x,sag(x)-.02,.35));g.rotation.z=(noise(i)-.5)*.16;if(i===5){box(g,C.red,-.06,-.42,0,.17,.84,.03);box(g,C.red,.1,-.33,.01,.16,.66,.03);each(3,j=>box(g,linen,-.06,-.2-j*.2,.02,.175,.05,.02))}else{box(g,paper[i%6],0,-.2,0,.48,.34,.02);box(g,[C.red,C.teal,C.navy][i%3],.16,-.11,.013,.075,.085,.01);for(const y of [-.2,-.27])box(g,0xb49a6c,-.06,y,.013,.24,.018,.004)}for(const j of [-1,1])box(g,C.oak,j*.15,.01,.012,.035,.13,.04);return g})
 // Mica sleeps in a parcel basket. A cap for every Thursday hangs above it.
 const nest=group(south,.75,0,.82);cyl(nest,0xc99a56,0,.3,0,.72,.5,.6,16).scale.z=.7;cyl(nest,C.wood,0,.55,0,.75,.08,.75,16).scale.z=.7;ball(nest,linen,-.32,.62,0,.3,.13,.36);ball(nest,C.teal,.16,.58,.02,.5,.17,.46);for(const x of [.02,.3])box(nest,sun,x,.735,.02,.07,.03,.62)
 box(south,C.oak,-2.25,2.08,.08,3.3,.5,.08)
 each(7,i=>{const x=-3.66+i*.470,free=i===6;rod(south,brass,[x,2.18,.1],[x,2.22,.3],.03);plate(south,free?'FRI':'THU',x,1.93,.126,.36,.15,false,free?'#1c3650':'#ffdf92',free?'#ffd884':'#193b46');if(!free){cyl(south,C.teal,x,2.26,.3,.2,.2,.09,12);cyl(south,brass,x,2.35,.3,.21,.03,.21,12);box(south,C.dark,x,2.17,.42,.24,.03,.16)}})
 const seat=group(south,-2.25,0,.6);box(seat,C.oak,0,.5,0,3,.1,.6);for(const x of [-1.3,1.3])box(seat,C.wood,x,.24,0,.12,.48,.5);cyl(seat,C.gold,.9,.63,0,.11,.16,.09,12);box(seat,C.navy,-.7,.6,0,.62,.1,.44);box(seat,linen,-.7,.67,.02,.5,.03,.36)

 // Parcels nobody called for. Some of them are easy to guess.
 const shelves=group(east,1.95,0,.5)
 for(const x of [-1.75,1.75])box(shelves,C.wood,x,1.53,0,.1,3.06,.84);each(4,i=>box(shelves,C.oak,0,.1+i*.96,0,3.56,.09,.88));box(shelves,C.dark,0,1.53,-.4,3.5,3,.04)
 box(shelves,C.navy,0,3.24,.34,2.3,.36,.1);plate(shelves,'TO BE CALLED FOR',0,3.24,.395,2.2,.28)
 const wrap=(x,y,z,w,h,d,n,turn=0)=>{const g=group(shelves,x,y,z,turn);box(g,[kraft,0xb98249,linen,0x9db4b8,0xd98c74][n%5],0,h/2,0,w,h,d);box(g,n%2?C.red:linen,0,h/2,0,.03,h+.01,d+.01);box(g,n%2?C.red:linen,0,h/2,0,w+.01,h+.01,.03);if(n%3===0)box(g,C.cream,w*.24,h*.62,d/2+.01,w*.3,h*.26,.01);return g}
 for(const [x,y,w,h,d,n,turn] of [[-1.3,.15,.7,.55,.6,0,.1],[-.5,.15,.62,.4,.6,1,-.12],[-.46,.55,.5,.3,.46,2,.2],[.46,.15,.9,.66,.6,3,0],[1.33,.15,.5,.72,.5,4,.15],[-1.36,1.11,.5,.66,.5,3,-.1],[-.76,1.11,.44,.36,.44,1,.2],[1.26,1.11,.66,.3,.5,2,0],[1.2,1.41,.46,.26,.4,0,-.2],[.5,2.07,.6,.46,.5,0,.1],[1.25,2.07,.42,.6,.42,4,0]])wrap(x,y,.02,w,h,d,n,turn)
 // A fish. A wheel. An oar.
 const fish=group(shelves,.2,1.33,.08);ball(fish,kraft,0,0,0,.46,.2,.16);const tail=cyl(fish,kraft,.56,0,0,.03,.3,.24,4);tail.rotation.z=pi/2;tail.scale.z=.4;for(const x of [-.2,.1,.34])cyl(fish,C.red,x,0,0,.205-Math.abs(x)*.25,.03,.205-Math.abs(x)*.25,10).rotation.z=pi/2
 const wheel=group(shelves,-.95,2.5,.05);disk(wheel,0xb98249,0,0,0,.44,.16);disk(wheel,kraft,0,0,.09,.13,.06);each(3,i=>{box(wheel,linen,0,0,0,.9,.03,.175).rotation.z=i*pi/3})
 rod(shelves,kraft,[-1.95,.1,.56],[-2.15,2.7,.1],.06);const blade=ball(shelves,kraft,-2.17,2.95,.05,.17,.46,.07);blade.rotation.z=.07;each(4,i=>cyl(shelves,C.red,-1.99-i*.04,.6+i*.55,.475-i*.096,.075,.04,.075,8))

 // Mica, the same finch as in the garden.
 const finch=group(post,.02,.68,-2.98,.3,'mica'),wings=[],body=group(finch)
 finch.scale.setScalar(.84);keep(finch);keep(body)
 ball(body,C.teal,0,.52,0,.46,.5,.43);ball(body,C.navy,0,1,.04,.47)
 for(const j of [-1,1]){ball(body,linen,j*.19,1,.42,.135);ball(body,C.navy,j*.19,1,.53,.058);ball(body,linen,j*.2,1.04,.578,.021)
  const w=keep(group(body,j*.36,.76,0));ball(w,0x147173,j*.06,-.19,0,.15,.34,.19);wings.push(w)}
 ball(body,C.oak,0,.86,.5,.1,.09,.16);cyl(body,C.teal,0,1.39,0,.38,.16,.49);cyl(body,brass,0,1.39,0,.45,.05)
 box(body,C.oak,0,.47,.41,.55,.38,.13);box(body,C.cream,0,.58,.5,.41,.19,.05)
 ball(finch,brass,.19,0,0,.13,.08,.2);const foot=keep(group(finch,-.19,.1,0));ball(foot,brass,0,-.1,0,.13,.08,.2);rod(foot,brass,[0,-.08,-.06],[0,.12,-.03],.045)
 const perch=group(post,.02,0,-2.98);cyl(perch,C.wood,0,.05,0,.3,.1,.36,14);rod(perch,C.oak,[0,.05,0],[0,.58,0],.06);rod(perch,C.oak,[-.42,.6,0],[.42,.6,0],.06)

 // The four letters. A face is drawn again whenever something is stuck on it.
 const lines=[['The man','who snores'],['The woman who','is usually right'],['The one who','counts things'],['The one','with the boat']]
 const redraw=(m,f,shape)=>{m.material.map.dispose();m.material.map=paint(f,shape)}
 const letters=addressed.map((_,i)=>{
  const g=keep(parts(post,'sorting',i,0,0,0));g.rotation.x=-.5
  box(g,paper[i%2],0,0,-.012,1,.56,.024)
  return {g,face:art(g,0,0,.002,.98,.54,c=>fill(c,'#fbf1d8')),key:''}
 })
 const address=(who,stuck)=>c=>{
  const coat=coats[who]
  fill(c,who%2?'#f6e6c4':'#fbf1d8');line(c,'#e3cfa3',1,0,0,50,40,100,0)
  if(!stuck){hand(c,lines[who][0],50,38,24,'#2b3f5c');hand(c,lines[who][1],50,66,24,'#2b3f5c');return}
  c.fillStyle=coat;c.fillRect(0,0,6,100)
  hand(c,lines[who][0],30.5,17,11.5,'#5d6b80');hand(c,lines[who][1],30.5,31,11.5,'#5d6b80')
  label(c,trainNames[homes[who]],31,66,33,coat)
  const n=stuck.length,wide=Math.min(14,41/Math.max(3,n)),gap=n<2||joined(stuck)?0:1.5
  for(let j=0;j<3;j++){c.strokeStyle='#c9b48a';c.lineWidth=.8;c.setLineDash([2,2]);c.strokeRect(56+j*14,9,13,25);c.setLineDash([])}
  stuck.forEach((s,j)=>{const x=56+j*wide;c.fillStyle=coat;c.fillRect(x+gap/2,8+gap*(j%2)*2,wide-.6-gap,27);c.fillStyle='#fbf1d8';c.fillRect(x+gap/2+1,11+gap*(j%2)*2,wide-2.6-gap,21);label(c,sheet[s],x+wide/2,22.5+gap*(j%2)*2,17,'#1c3650')})
  label(c,worth(now.owners,who)+'p',77,68,33,'#1c3650')
 }

 // Twelve stamps with real edges, joined until somebody tears them.
 const [SW,SH]=[.58,.51],torn=new T.Shape(),bite=(x,y,dx,dy,far,n)=>{for(let i=0;i<n;i++){const t=(i+.5)*far/n,a=Math.atan2(dy,dx);torn.lineTo(x+dx*(t-.021),y+dy*(t-.021));torn.absarc(x+dx*t,y+dy*t,.021,a+pi,a,true)}}
 torn.moveTo(-SW/2,-SH/2);bite(-SW/2,-SH/2,1,0,SW,8);torn.lineTo(SW/2,-SH/2);bite(SW/2,-SH/2,0,1,SH,7);torn.lineTo(SW/2,SH/2);bite(SW/2,SH/2,-1,0,SW,8);torn.lineTo(-SW/2,SH/2);bite(-SW/2,SH/2,0,-1,SH,7)
 const edge=new T.ShapeGeometry(torn,3),uv=edge.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/SW+.5,uv.getY(i)/SH+.5)
 const printed=new Map,print=(value,who)=>{
  const key=value+'/'+who;if(printed.has(key))return printed.get(key)
  const ink=who<0?'#4a5a6c':coats[who],m=new T.MeshBasicMaterial({map:paint(c=>{
   fill(c,who<0?'#fdf6e3':ink);c.fillStyle='#fbf1d8';c.fillRect(12,13,76,74);c.fillStyle=ink;c.globalAlpha=.16;c.fillRect(12,13,76,74);c.globalAlpha=1
   c.fillStyle=ink
   if(value===1){c.beginPath();c.ellipse(33,56,13,10,-.2,0,7);c.fill();dot(c,43,44,7,ink);c.beginPath();c.moveTo(48,41);c.lineTo(57,43);c.lineTo(48,47);c.moveTo(23,56);c.lineTo(15,33);c.lineTo(29,49);c.fill();line(c,ink,1.6,31,64,29,74);line(c,ink,1.6,37,64,37,74);dot(c,45,43,1.4,'#fbf1d8')}
   if(value===2){c.beginPath();c.moveTo(15,62);c.lineTo(55,62);c.lineTo(47,74);c.lineTo(23,74);c.moveTo(34,59);c.lineTo(34,24);c.lineTo(53,59);c.moveTo(31,59);c.lineTo(31,32);c.lineTo(18,59);c.fill()}
   if(value===3){c.beginPath();c.moveTo(24,76);c.lineTo(28,42);c.lineTo(42,42);c.lineTo(46,76);c.moveTo(25,42);c.lineTo(35,24);c.lineTo(45,42);c.fill();dot(c,35,52,5,'#fbf1d8');line(c,ink,1.4,35,52,35,48.5);line(c,ink,1.4,35,52,38,53)}
   label(c,value,71,who<0?52:42,who<0?48:40,ink);if(who>=0)sign(c,who,71,72,22,ink)
  },SW/SH)});printed.set(key,m);return m
 }
 const place=i=>[(i%COLS-1.5)*SW,((i/COLS|0)-1)*SH]
 const stamps=sheet.map((v,i)=>{const [x,z]=place(i),g=keep(parts(drawer,'stamps',i,x,.1,z)),m=mesh(g,edge,C.cream,0,0,0);m.rotation.x=-pi/2;m.material=print(v,-1);m.castShadow=false;return {g,m,hop:-1e4}})
 const tags=homes.map((h,who)=>{const g=keep(group(holes[h].g,.36,.5,.262));disk(g,k.luggage[who],0,0,0,.13,.03);disk(g,brass,0,.14,0,.025,.03);const f=art(g,0,0,.02,.2,.2,c=>{fill(c,coats[who]);sign(c,who,50,51,70,'#fbf1d8')},false,true);f.renderOrder=1;return g})

 // ── The mill ───────────────────────────────────────────────────────
 k.cliff(mill);box(mill,0x80af60,0,.12,0,8.35,.21,8.35)
 const G=.22,plaster=0xf8e6c2,brick=0xa9573d,stone=0xa39a90,soot=0x2f2622,clay=[0xa64037,0xc44d35,0xdf6442,0xe47e46],greens=[0x257053,0x4f9f51,0x9dca44]
 // Wilf's house, built onto the side of the tower. Its roof runs from left to right.
 const home=group(mill,-1.75,G,-1.95)
 box(home,0x9fc0c9,0,1.45,0,3.7,2.9,2.3);box(home,stone,0,.1,0,3.8,.24,2.4)
 const gable=new T.Shape();gable.moveTo(-1.15,0);gable.lineTo(1.15,0);gable.lineTo(0,1.02)
 mesh(home,new T.ExtrudeGeometry(gable,{depth:3.66,bevelEnabled:false}),0x9fc0c9,1.83,2.9,0).rotation.y=-pi/2
 for(const j of [-1,1]){
  each(4,i=>{const s=.2+i*.46;box(home,[0xd9a94f,0xc99642,0xe4b961,0xcf9d47][i],0,4.06-s*.665-i*.03,j*s*.747,4,.24,.6).rotation.x=j*.7})
  for(const x of [-1.98,-.02])box(home,C.wood,x*.95,1.45,j*1.16,.13,2.9,.07);box(home,C.wood,0,2.86,j*1.16,3.7,.14,.09)
  for(const z of [-1,1])box(home,C.wood,-1.86,1.45,z*1.12,.08,2.9,.13);box(home,C.wood,-1.9,3.5,j*.6,.07,.13,1.62).rotation.x=j*.727
 }
 rod(home,0xb9853a,[-2.02,4.1,0],[1.9,4.1,0],.2);each(7,i=>{for(const j of [-1,1])rod(home,C.wood,[-1.86+i*.6,4.24,-.2*j],[-1.5+i*.6,4.24,.2*j],.025)})
 const glass=(p,x,y,z,turn,w=.72,h=.9,pane=C.light)=>{const g=group(p,x,y,z,turn);box(g,C.navy,0,0,0,w+.14,h+.14,.1);box(g,pane,0,0,.03,w,h,.08);box(g,C.wood,0,0,.08,.05,h,.03);box(g,C.wood,0,.05,.08,w,.05,.03);box(g,C.wood,0,-h/2-.1,.1,w+.24,.08,.24);return g}
 glass(home,-1.86,1.3,.1,-pi/2);glass(home,-1.86,2.35,-.2,-pi/2,.6,.7);glass(home,-.9,1.25,-1.17,pi);glass(home,.55,1.25,-1.17,pi);glass(home,-.9,2.3,-1.17,pi,.6,.7);glass(home,.7,2.3,-1.17,pi,.6,.7)
 // The landing window, with its shutters pushed right back.
 box(home,C.navy,-.25,2.27,1.14,1.3,1.14,.12);box(home,soot,-.25,2.27,1.18,1.12,.96,.08);box(home,C.wood,-.25,1.68,1.24,1.5,.09,.3);for(const j of [-1,1]){box(home,C.teal,-.25+j*.92,2.27,1.22,.5,1.08,.06);each(4,i=>box(home,0x116961,-.25+j*.92,1.9+i*.24,1.26,.38,.05,.03))}
 // The tower: eight sides, a red cap and four cloth sails.
 const tower=group(mill,1.2,G,-1.75,pi/8)
 cyl(tower,stone,0,.16,0,1.58,.32,1.62,8);cyl(tower,plaster,0,2.4,0,1.12,4.2,1.54,8);cyl(tower,C.wood,0,3.14,0,1.27,.1,1.28,8);cyl(tower,C.wood,0,4.5,0,1.34,.16,1.24,8)
 each(4,i=>cyl(tower,clay[i],0,4.72+i*.3,0,1.36-i*.34-.33,.33,1.36-i*.34,8));ball(tower,brass,0,5.88,0,.13)
 glass(mill,1.2+1.17*sin(pi/4),3.95,-1.75+1.17*cos(pi/4),pi/4,.4,.56);glass(mill,1.2,1.6,-3.2,pi,.5,.7);glass(mill,1.2,3.9,-2.94,pi,.4,.56)
 const axle=[1.2,4.86],SAIL=.72;box(mill,C.wood,1.2,4.86,-.62,.5,.46,.7);rod(mill,C.wood,[1.2,4.86,-1],[1.2,4.86,SAIL+.14],.12);ball(mill,brass,1.2,4.86,SAIL+.16,.16)
 rod(mill,C.wood,[1.2,4.8,-.12],[1.2,2.8,.08],.07);for(const y of [4.4,3.5])cyl(mill,brass,1.2,y,-.01-(y-3.5)*.09,.1,.08,.1,10)
 const sails=keep(group(mill,...axle,SAIL));sails.rotation.z=pi/4
 each(4,i=>{const a=group(sails);a.rotation.z=i*pi/2;box(a,C.wood,0,1.2,0,.12,2.4,.1);box(a,linen,.36,1.4,-.01,.62,1.86,.03).rotation.y=.08;box(a,C.red,.36,2.12,.012,.62,.2,.03);box(a,C.red,.36,1.4,.012,.62,.1,.03);each(5,j=>box(a,C.wood,.34,.5+j*.45,.035,.68,.045,.04));box(a,C.wood,.68,1.4,.035,.045,1.86,.04)})
 // The door and its post, where somebody has been measured.
 const porch=group(mill,2.62,G,-1.75,pi/2)
 box(porch,C.wood,0,.98,-.12,1.3,1.96,.34);box(porch,C.teal,0,.92,.06,.86,1.78,.06);for(const x of [-.26,0,.26])box(porch,0x116961,x,.92,.095,.03,1.7,.02);ball(porch,brass,.3,.9,.13,.055);box(porch,stone,0,.04,.24,1.4,.1,.5)
 const jamb=group(porch,-.55,0,.08,0,'heights');box(jamb,linen,0,.94,0,.2,1.88,.08)
 art(jamb,0,.94,.045,.19,1.84,c=>{fill(c,'#f8edd6');for(const [s,y] of [['W',14],['R',21.5],['E',29],['N',36.5],['P',69]]){line(c,s==='P'?'#1c3650':'#8b8378',s==='P'?1:.7,0,y,52,y);label(c,s,76,y,s==='P'?46:40,s==='P'?'#1c3650':'#7d756a')}})
 box(porch,clay[1],0,2.02,.16,1.6,.1,.72).rotation.x=.3

 // The gear frame. The pegs hang from the sails at the top down to the stone at the bottom.
 const U=.039,frame=group(mill,1.2,2.82,.3,0,'gears'),turned=[cos(4.852),sin(4.852)]
 const at=pegs.map(([x,y])=>[-(x*turned[0]+y*turned[1])*U,(x*turned[1]-y*turned[0])*U])
 for(const x of [-1.4,.62])box(frame,C.wood,x,-1.13,-.1,.13,3.2,.14);for(const y of [.43,-2.5])box(frame,C.wood,-.39,y,-.1,2.3,.13,.16)
 at.forEach(([x,y],i)=>{rod(frame,brass,[x,y,-.14],[x,y,.05],.05);if(!i)return
  const [a,b]=at[i-1],m=box(frame,C.oak,(x+a)/2,(y+b)/2,-.12,Math.hypot(x-a,y-b)+.16,.12,.07);m.rotation.z=Math.atan2(y-b,x-a)})
 // Each beam wears its length on an enamel plate, out to the side where no gear hides it.
 beams.forEach((n,i)=>{const [a,b]=at[i],[x,y]=at[i+1],d=Math.hypot(x-a,y-b),j=[-1,1,-1,1,1][i],q=6.4*U*j,[px,py]=[(a+x)/2-(y-b)/d*q,(b+y)/2+(x-a)/d*q];rod(frame,C.dark,[(a+x)/2,(b+y)/2,-.08],[px,py,.13],.018);box(frame,brass,px,py,.15,.235,.185,.03);plate(frame,String(n),px,py,.168,.21,.16)})
 // Chalked on two corner boards, a hare by the sails and a snail by the stone.
 const beast=(x,y,w,h,f)=>{box(frame,C.dark,x,y,-.04,w,h,.05);art(frame,x,y,-.01,w-.03,h-.03,c=>{fill(c,'#3b2420');c.strokeStyle='#f3efe4';c.fillStyle='#f3efe4';c.lineWidth=2.4;c.lineCap=c.lineJoin='round';f(c)})}
 beast(-1.02,.17,.6,.36,c=>{c.beginPath();c.moveTo(12,70);c.quadraticCurveTo(16,44,40,44);c.quadraticCurveTo(58,42,66,34);c.lineTo(58,8);c.lineTo(71,27);c.lineTo(74,6);c.lineTo(78,29);c.quadraticCurveTo(92,36,88,46);c.quadraticCurveTo(80,54,70,54);c.lineTo(86,82);c.moveTo(66,60);c.lineTo(74,84);c.moveTo(12,70);c.quadraticCurveTo(24,62,36,68);c.lineTo(20,88);c.stroke();dot(c,80,40,1.8,'#f3efe4');for(const y of [30,42,54])line(c,'#f3efe4',1.4,2,y,12,y)})
 beast(.24,-2.14,.6,.36,c=>{c.beginPath();c.moveTo(8,82);c.lineTo(76,82);c.quadraticCurveTo(92,80,88,52);c.lineTo(92,38);c.moveTo(88,52);c.lineTo(80,40);c.moveTo(76,82);c.quadraticCurveTo(76,66,80,56);c.stroke();c.beginPath();for(let i=0;i<40;i++){const a=i*.42,r=27-i*.62;c.lineTo(44+r*cos(a)*.8,54+r*sin(a))}c.stroke()})
 for(const x of [-.2,1.82]){box(mill,C.wood,x,2.9,-.28,.1,.1,1)}
 const slate=group(mill,2.24,2,.3,.3,'chalk');box(slate,C.oak,0,0,0,.74,.96,.07);art(slate,0,0,.04,.64,.86,c=>{fill(c,'#2c3a40');for(const [s,y,n] of [['Sails quick,',16,15],['stone slow.',32,15],['Fast flour',62,15],['is burnt flour.',78,13.5]])hand(c,s,50,y,n,'#f3efe4');line(c,'#f3efe488',1,18,47,82,47)});rod(slate,C.dark,[0,.48,0],[-.14,.66,0],.02);rod(slate,C.wood,[-.42,.68,-.06],[.1,.68,-.02],.035)
 const [wx,wy]=at[5];disk(frame,stone,wx,wy,-.34,.6,.24);disk(frame,0x8d857c,wx,wy,-.2,.5,.03);each(8,i=>{const r=box(frame,0x766e66,wx+.3*cos(i*pi/4+.2),wy+.3*sin(i*pi/4+.2),-.18,.34,.025,.02);r.rotation.z=i*pi/4+.45})
 // Six wooden gears. The teeth of one fit the gaps of the next.
 const cogs=gears.map((n,g)=>{
  const o=keep(parts(frame,'gears',g,0,0,0)),wheel=keep(group(o)),r=n*U,N=n*TEETH,s=new T.Shape()
  for(let i=0;i<N;i++){const t=i*2*pi/N,w=pi/N;for(const [da,dr] of [[-.98,-.55],[-.52,-.55],[-.34,.5],[.34,.5],[.52,-.55]])s.lineTo((r+dr*U)*cos(t+da*w),(r+dr*U)*sin(t+da*w))}
  const m=mesh(wheel,new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false}),C.oak,0,0,-.035);disk(wheel,C.wood,0,0,.036,r*.8,.012);disk(wheel,0xd99350,0,0,.04,r*.74,.016)
  if(n>5)each(n>8?6:5,i=>{const a=i*2*pi/(n>8?6:5);disk(wheel,C.dark,r*.6*cos(a),r*.6*sin(a),.045,r*.1,.014)})
  const hub=Math.max(2.5,n*.42)*U;disk(o,brass,0,0,.1,hub+.014,.12);art(o,0,0,.164,hub*2,hub*2,c=>{fill(c,'#fdf3dc');label(c,n,50,54,n>9?56:66,'#1c3650')},false,true)
  hits.push([o,0,0,-.02,Math.max(.4,r*1.6),Math.max(.4,r*1.6),.02])
  return {o,wheel,rim:m}
 })

 // A round brick oven against the house. Its dome lifts away for a look at the tray.
 const [ox,oz]=[-2.05,.56],oven=group(mill,ox,0,oz,0,'oven'),tray=group(oven,.12,1.03,0),CELL=.31,dome=keep(group(oven,0,.98,0)),baking=group(oven)
 cyl(oven,0x94482f,0,.56,0,1.3,.7,1.36,22);each(42,i=>{const row=i/14|0,a=(i%14+row%2*.5)*pi/7;box(oven,row%2?brick:0xbb6747,1.33*sin(a),.36+row*.2,1.33*cos(a),.5,.15,.08).rotation.y=a})
 cyl(oven,stone,0,.94,0,1.4,.08,1.38,22);cyl(oven,soot,0,.985,0,1.16,.02,1.16,22)
 // The rim is open where the door is.
 each(26,i=>{const a=(i+.5)*pi/13,x=1.23*sin(a);if(cos(a)<0||Math.abs(x+.19)>.24)box(oven,[brick,0xbb6747,0x94482f][i%3],x,1.04,1.23*cos(a),.28,.14,.15).rotation.y=a})
 const shell=mesh(dome,new T.SphereGeometry(1,20,7,0,pi*2,0,pi/2),0x9c4e34,0,0,0);shell.scale.set(1.3,1.02,1.3)
 each(4,r=>{const e=.17+r*.33,n=16-r*3;each(n,i=>{const a=(i+r%2*.5)*2*pi/n,q=1.27*cos(e);if(r<2&&cos(a)>.86)return;const b=box(dome,[brick,0xbb6747,0xc97a55][(i+r)%3],q*sin(a),1*sin(e),q*cos(a),.36,.2,.1);b.rotation.order='YXZ';b.rotation.set(-e*.9,a,0)})})
 const mouth=group(dome,-.19,0,1.14);box(mouth,soot,0,.22,.02,.6,.46,.2);disk(mouth,soot,0,.45,.02,.3,.2);each(9,i=>{const a=(i-4)*.39;box(mouth,[stone,0xb8aea3][i%2],Math.abs(a)>1.2?Math.sign(a)*.37:.37*sin(a),Math.abs(a)>1.2?.42-(Math.abs(a)-1.17)*.9:.45+.37*cos(a),.08,.17,.17,.22).rotation.z=Math.abs(a)>1.2?0:-a})
 // Brick chimney, with the hook Wilf thinks of second.
 const stack=group(mill,-3.3,G,-.42);box(stack,brick,0,2.2,0,.56,4.4,.56);box(stack,stone,0,4.44,0,.72,.12,.72);box(stack,0x94482f,0,4.6,0,.46,.24,.46);each(16,i=>box(stack,i%3?0xbb6747:0x94482f,(i%2-.5)*.26,.5+i*.25,.285,.22,.12,.02))
 rod(stack,C.dark,[.02,2.12,.26],[.02,2.08,.4],.025)
 const key=keep(group(stack,.02,1.86,.38));mesh(key,new T.TorusGeometry(.1,.028,6,14),brass,0,.1,0);box(key,brass,0,-.14,0,.045,.34,.04);box(key,brass,.06,-.28,0,.1,.045,.04);box(key,brass,.05,-.19,0,.08,.045,.04)
 const bin=group(mill,3.38,G,-.72);cyl(bin,C.oak,0,.4,0,.34,.8,.29,12);for(const y of [.16,.66])cyl(bin,iron,0,y,0,.335+y*.02-.01,.05,.33+y*.02-.01,12);ball(bin,0xfffaf0,0,.8,0,.31,.12,.31);cyl(bin,C.wood,.2,.93,.1,.36,.05,.36,12).rotation.z=-.5
 // Twenty-five squares, and eight loaves that look nothing like each other.
 box(tray,iron,0,-.02,0,1.66,.03,1.66);for(const j of [-1,1]){box(tray,C.steel,j*.81,.03,0,.04,.09,1.66);box(tray,C.steel,0,.03,-.81,1.66,.09,.04)}
 box(tray,C.steel,-.64,.03,.81,.36,.09,.04);box(tray,C.steel,.32,.03,.81,.98,.09,.04)
 const glow=0xe8b45a,mark=(n,x,z,d)=>{const g=parts(tray,'oven',n,x,0,z);box(g,0x54433c,0,.004,0,CELL-.02,.02,d);const m=keep(box(g,glow,0,.02,0,CELL-.1,.012,d-.08));m.castShadow=false;return m}
 const squares=[...each(SIDE*SIDE,i=>mark(SQUARE+i,(i%SIDE-2)*CELL,((i/SIDE|0)-2)*CELL,CELL-.02)),mark(DOOR,-CELL,3.05*CELL,.44)]
 const crust=[0xd58a3a,0xc4702b,0xe3a854,0xa85c2a,0xba6b2c,0xd38a3c,0xe9c274,0x7c4a2a],flour=0xfff3da
 const bread=[
  g=>{ball(g,crust[0],0,.09,0,.44,.1,.125);each(5,i=>{box(g,flour,-.26+i*.13,.183-Math.abs(i-2)*.012,0,.035,.02,.17).rotation.y=.6})},
  g=>each(8,i=>{const b=ball(g,i%2?crust[1]:0xdb8d42,-.2+i*.057,.085,i%2?.05:-.05,.115,.075,.058);b.rotation.y=i%2?.75:-.75}),
  g=>each(6,i=>{const x=(i%3-1)*.175,z=(i/3|0)*.13-.065;ball(g,crust[2],x,.08,z,.093,.085,.075);ball(g,flour,x,.15,z,.045,.02,.04)}),
  g=>{box(g,crust[3],0,.075,0,.54,.13,.22);const t=cyl(g,0xc67a3a,0,.13,0,.125,.55,.125,12);t.rotation.z=pi/2;t.scale.x=.62;box(g,flour,0,.212,0,.42,.012,.03)},
  g=>{ball(g,crust[4],0,.09,0,.28,.1,.13);each(17,i=>box(g,i%4?flour:C.dark,.21*sin(i*2.4)*(i/17)**.5,.186-.05*(i/17),.085*cos(i*2.4)*(i/17)**.5,.03,.014,.016).rotation.y=i)},
  g=>{ball(g,crust[5],-.11,.09,0,.165,.1,.135);ball(g,0xe2a052,.14,.1,0,.115,.1,.105);ball(g,C.wood,.14,.19,0,.028,.02,.028);for(const a of [-.5,.5])box(g,flour,-.11,.186,0,.2,.012,.02).rotation.y=a},
  g=>{box(g,crust[6],0,.045,0,.55,.08,.25);each(8,i=>ball(g,i%3?0xc9973f:[leaf,C.dark][i%2],-.2+(i%4)*.135,.086,(i/4|0)*.12-.06,.034,.014,.034))},
  g=>{ball(g,crust[7],0,.09,0,.28,.1,.13);each(5,i=>box(g,flour,-.18+i*.09,.178-Math.abs(i-2)*.018,0,.028,.02,.16-Math.abs(i-2)*.025))}
 ]
 const loavesAt=(a,i)=>{const [r,c,l,across]=loaves[i],mid=(l-1)/2;return across?[(a[i]+mid-2)*CELL,(r-2)*CELL]:[(c-2)*CELL,(a[i]+mid-2)*CELL]}
 const buns=loaves.map(([,,l,across],i)=>{const g=keep(parts(tray,'oven',i,0,.02,0)),b=group(g);b.rotation.y=across?0:pi/2;bread[i](b);hits.push([g,0,.05,0,across?l*CELL-.02:CELL-.02,.1,across?CELL-.02:l*CELL-.02]);return {g,shake:-1e4}})
 const peel=keep(group(mill,ox+.12-CELL,1.02,oz+1.95));box(peel,0xd9a45e,0,0,-.05,.46,.035,.98);box(peel,C.oak,0,0,.9,.08,.05,1.1);for(const j of [-1,1])rod(peel,C.wood,[0,-.02,.72],[j*.28,-.8,.72+j*.05],.03)

 // Wilf, dusted with flour, and Rosa, who only comes as far as the gate.
 const wilf=keep(group(mill,-.62,G,2.12,.5,'wilf')),baker=friend(wilf,'Wilf',0,0,0,1)
 for(const [x,y,z,r] of [[.12,.64,.2,.07],[-.13,.42,.27,.08],[.05,.24,.31,.07],[-.2,.72,.13,.04],[.06,1.32,.04,.08],[.29,.34,.1,.05]])ball(baker,flour,x,y,z,r,r*.8,r*.5)
 for(const j of [-1,1])ball(baker,0xe9e2d6,j*.07,.95,.2,.08,.035,.04)
 const note=keep(group(baker,.1,.62,.36));note.rotation.x=-.3;box(note,linen,0,0,0,.3,.22,.02)
 const rosa=keep(group(mill,2.55,G,2.85,.35));friend(rosa,'Rosa',0,0,0,1)

 // The gate to the post office, a path, and whatever Wilf left about.
 const arch=group(mill,3.05,G,3.35,pi/2-.5);for(const x of [-.62,.62])box(arch,linen,x,.62,0,.15,1.24,.15),ball(arch,brass,x,1.3,0,.1)
 const swing=group(arch,-.55,0,0,-1.1);each(4,i=>box(swing,linen,.12+i*.27,.5,0,.1,.86,.05));for(const y of [.26,.74])box(swing,linen,.52,y,-.03,1,.09,.04)
 each(9,i=>{const t=i/8,x=2.75-3.2*t,z=2.9-1.15*sin(t*2.4)+t*.5;box(mill,[0xe9c79b,0xdcb686,0xf0d3ab][i%3],x,.235,z,.5,.05,.4).rotation.y=noise(i)*1.2})
 for(const [x,z,s,turn] of [[2.62,-.18,.86,.6],[3.12,.22,.74,-.3],[2.3,.42,.7,.2]]){const g=sack(mill,x,z,s,turn,linen);g.position.y=G;plate(g,'FLOUR',0,.52,.385,.44,.14,false,'#1c3650','#f3e6c8')}
 const hen=(x,z,turn)=>{const g=keep(group(mill,x,G,z,turn)),h=keep(group(g,.1,.3,0));ball(g,0xfff8ea,0,.2,0,.19,.16,.14);ball(g,0xfff8ea,-.17,.3,0,.09,.12,.05);ball(h,0xfff8ea,.05,.1,0,.085,.1,.08);cyl(h,C.gold,.14,.09,0,0,.09,.03,5).rotation.z=-pi/2;ball(h,C.red,.05,.21,0,.05,.05,.02);for(const j of [-1,1]){rod(g,C.gold,[.01,.1,j*.05],[.03,0,j*.06],.014);ball(h,C.navy,.09,.13,j*.06,.014)}return h}
 const hens=[hen(.75,3.3,.4),hen(1.6,3.42,2.7)];each(9,i=>ball(mill,C.gold,.95+noise(i)*.5,.235,3.2+noise(i+20)*.4,.025))

 // The dough: out of the landing window, over the oven, down to the grass. It is one skin drawn
 // along a lane of [height, depth, half width, half thickness], so it can be reeled in from the top.
 const lane=[[2.44,-1.1,.5,.4],[2.5,-.72,.54,.46],[2.42,-.24,.7,.44],[2.24,.32,.8,.4],[2.1,1.02,.98,.42],[1.6,1.7,1.1,.42],[.96,2.12,1.14,.4],[.5,2.4,1.24,.34],[.3,2.84,1,.16],[.24,3.08,0,0]]
 const along=(t,n)=>{const f=t*(lane.length-1),i=Math.min(lane.length-2,f|0),u=f-i,[a,b,c,d]=[-1,0,1,2].map(j=>lane[Math.min(lane.length-1,Math.max(0,i+j))][n]);return b+u*(c-a+u*(2*a-5*b+4*c-d+u*(3*b-a-3*c+d)))/2}
 const skin=new T.MeshLambertMaterial({color:0xfff0d2}),pale=(p,x,y,z,a,b,d)=>{const m=mesh(p,new T.SphereGeometry(1,26,18),0,x,y,z);m.scale.set(a,b,d);m.material=skin;m.castShadow=false;return m}
 const dough=keep(group(mill,-2.02,0,0,0,'dough')),slab=keep(pale(dough,0,0,0,1,1,1)),head=keep(group(dough));slab.geometry=new T.SphereGeometry(1,24,32)
 keep(pale(head,0,.26,0,.9,.66,.64));for(const j of [-1,1])keep(pale(head,j*.68,-.06,.04,.36,.34,.42))
 for(const j of [-1,1]){ball(head,C.dark,j*.27,.42,.6,.07,.08,.04);keep(pale(head,j*.44,.24,.54,.14,.1,.1))}
 const smile=mesh(head,new T.TorusGeometry(.2,.028,6,12,1.9),0xbf8a4c,0,.42,.63);smile.rotation.set(.1,0,-2.52)
 const pan=keep(group(mill)),lid=[[-.14,1.06,-.06],[-1.25,.38,3.25]]
 cyl(pan,C.teal,0,0,0,.33,.3,.36,18);cyl(pan,C.dark,0,-.13,0,.38,.04,.38,18);rod(pan,C.wood,[.3,.02,.1],[.86,.1,.3],.045)
 // It sags over the sides of the oven and spreads where it reaches the grass.
 const blobs=[[-.95,.3,2.55,.5,.2],[1,.3,2.5,.55,.22],[.2,.27,2.95,.62,.13],[-.5,.26,3,.42,.1],[.98,1.66,.86,.42,.44],[-1,1.6,1,.4,.5],[1.02,1.02,1.72,.3,.42],[-1.04,.98,1.7,.32,.4]].map(([x,y,z,a,b])=>keep(pale(dough,x,y,z,a,b,a*.85)))
 const drape=from=>{
  const g=slab.geometry,p=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<p.count;i++){
   const v=1-uv.getY(i),t=from+(1-from)*v,q=-pi/2-uv.getX(i)*2*pi,[y,z,w,h]=[0,1,2,3].map(n=>along(t,n)),[b,c]=[0,1].map(n=>along(Math.min(1,t+.02),n)-along(Math.max(0,t-.02),n)),l=Math.hypot(b,c),s=Math.sqrt(1-(1-Math.min(1,v*6))**2)*(1-from*.45)
   p.setXYZ(i,s*w*cos(q),y+c/l*h*s*sin(q),z-b/l*h*s*sin(q))
  }
  p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()
 }
 drape(0)
 // What the stone makes of it: a roll like wool, on a strand, and then eight loaves.
 const roll=keep(group(frame,wx,wy,-.05));each(4,i=>disk(roll,i%2?0xeacf9e:0xfff0d2,.05*cos(i*2.2),.05*sin(i*2.2),i*.025,.72-i*.15,.2))
 const strand=keep(mesh(mill,new T.CylinderGeometry(.13,.2,1,14),0,0,0,0)),risen=loaves.map((_,i)=>keep(ball(mill,crust[i],0,0,0,.26,.16,.17)));strand.material=skin
 const smoke=each(6,i=>keep(ball(frame,[0x8d8a86,0xa6a29c,0x77736f][i%3],0,0,0,.2)))

 // Behind the house: the washing, the wood, and an alarm clock that was thrown out of the window.
 for(const x of [-3.3,.2]){cyl(mill,C.wood,x,1.1,-3.72,.06,1.8,.08,8);ball(mill,brass,x,2.04,-3.72,.08)}
 const dip=x=>1.94-.22*(1-((x+1.55)/1.75)**2);each(7,i=>rod(mill,linen,[-3.3+i*.5,dip(-3.3+i*.5),-3.72],[-2.8+i*.5,dip(-2.8+i*.5),-3.72],.014))
 const wash=[-2.75,-1.95,-1.35,-.35].map((x,i)=>{
  const g=keep(group(mill,x,dip(x),-3.72))
  if(!i){box(g,linen,0,-.5,0,.66,.98,.05);for(const j of [-1,1])box(g,linen,j*.42,-.2,0,.26,.36,.05).rotation.z=j*.5;for(const y of [-.3,-.54,-.78])box(g,0x6f9ab3,0,y,0,.67,.05,.056)}
  if(i===1){cyl(g,C.red,0,-.24,0,.2,.46,.03,10).rotation.z=pi;ball(g,linen,0,-.5,0,.07);box(g,linen,0,-.03,0,.42,.07,.12)}
  if(i===2)for(const j of [-1,1]){box(g,leaf,j*.13,-.2,0,.13,.4,.05);box(g,leaf,j*.13+.05,-.38,0,.22,.12,.05);box(g,linen,j*.13,-.06,0,.135,.06,.056)}
  if(i===3){box(g,k.luggage[0],0,-.36,0,.6,.7,.04);box(g,0x2f5873,0,-.44,0,.32,.24,.05)}
  return g})
 each(13,i=>{const r=i<5?0:i<9?1:i<12?2:3,c=i-[0,5,9,12][r];const m=cyl(mill,i%2?0x8a5433:C.oak,1.05+(c+r*.5)*.27,.36+r*.23,-3.6,.13,.62,.13,8);m.rotation.x=pi/2})
 const alarm=group(mill,-1.05,.42,-3.4,2.7);alarm.rotation.x=-.6;disk(alarm,C.red,0,0,0,.19,.12);disk(alarm,linen,0,0,.065,.15,.01);for(const [a,b] of [[0,.1],[.07,-.03]])rod(alarm,C.dark,[0,0,.075],[a,b,.075],.014);for(const j of [-1,1]){ball(alarm,brass,j*.12,.2,0,.075,.06,.07);rod(alarm,brass,[j*.1,-.15,0],[j*.15,-.24,0],.02)}
 // Wheat, a tree, and something growing everywhere else.
 each(44,i=>{const x=-3.62+(i%5)*.23+noise(i)*.12,z=2.05+(i/5|0)*.2+noise(i+50)*.1,h=.62+noise(i+90)*.22,a=(noise(i+9)-.5)*.16;rod(mill,0xc9a24a,[x,G-.04,z],[x+a,G+h,z],.016);ball(mill,i%3?0xe9bd55:0xf3d27c,x+a*1.1,G+h+.08,z,.05,.13,.05)})
 cyl(mill,C.wood,3.35,1.2,-3.2,.14,2.1,.2,8);each(8,i=>ball(mill,greens[i%3],3.35+.36*sin(i*2.4),1.96+i*.15,-3.2+.36*cos(i*2.4),.6,.64,.6))
 each(90,i=>{const x=noise(i+200)*7.4-3.7,z=noise(i+300)*7.4-3.7;if(z>-3.3&&z<.7&&x<3.2||Math.hypot(x-ox,z-1.2)<1.8||x<-2.4&&z>1.9)return;const m=cyl(mill,i%2?0x578e42:0xafd25d,x,.34,z,0,.24+noise(i)*.14,.055,3);m.rotation.z=(noise(i+7)-.5)*.8;if(i%4===0)ball(mill,[0xffa537,0xff839b,0xfff0c0][i%3],x+.12,.36,z+.08,.08)})

 const smokeOut=each(3,()=>keep(ball(mill,0xe9e4da,-3.3,5,-.42,.2)))
 k.batch(T,[post,mill,west,north,south,east,...moving.filter(g=>g.isGroup)],moving)
 for(const [g,...a] of hits)box(g,C.gold,...a).layers.set(1)
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,Y=new T.Vector3(0,1,0),span=(t,from,long)=>Math.min(1,Math.max(0,(t-from)/long))
 const settled=fresh.oven();for(const [i,to] of ovenMoves)settled[i]=to
 const rackAt=i=>{const x=(i%2-.5)*1.1,y=i<2?.970:.340;return [-2.15+x,1.17+y*cos(.5)+.05*sin(.5),-1.64-y*sin(.5)+.05*cos(.5)]}
 const RUN=gears[gearAnswer[0]]*4*pi        // twice round for the sails
 let refused=-1e4,reel=null,push=null,air=0,tone=()=>{}
 // How far a film has got. It is over when none is playing.
 const shown=id=>reel?.id===id?reel.t:1
 // Move something to its place. The first time, it is simply there.
 const glide=(ease,o,...to)=>{o.position.set(...o.userData.set?['x','y','z'].map((n,i)=>ease(o.position[n],to[i])):to);o.userData.set=true}

 function paintPost(ease,time,s){
  const {D,view,pieces}=s,sorted=D.sorting?homes:pieces.sorting||fresh.sorting(),owners=now.owners=D.stamps?stampOwner:pieces.stamps||fresh.stamps()
  letters.forEach((L,i)=>{
   const {g,face}=L,hole=view==='stamps'?-1:sorted[i],up=view==='sorting'&&s.pick===i,[x,y,z]=hole<0?rackAt(i):[holes[hole].at[0],holes[hole].at[1]+.3,-3.47]
   g.visible=!D.stamps
   const key=D.sorting?held(owners,i).join()+'!':'-';if(L.key!==key){L.key=key;redraw(face,address(i,D.sorting?held(owners,i):null),1/.560)}
   glide(ease,g,x,y+(up?.12:0),z+(up?.42:0))
   g.rotation.x=ease(g.rotation.x,hole<0||up?-.5:-.05);g.scale.setScalar(ease(g.scale.x,up?1.18:hole<0?1:.89))
  })
  holes.forEach(({back},h)=>{back.material=mat(view==='sorting'&&s.pick>=0&&!sorted.includes(h)?0xe5b765:C.dark)})
  tags.forEach(g=>{g.visible=!!D.sorting})
  // Every piece torn from the sheet drifts away from the middle.
  const drift=new Map;owners.forEach((o,i)=>{if(drift.has(i))return;const piece=[i];for(const a of piece)owners.forEach((p,b)=>{if(p===o&&!piece.includes(b)&&beside(a,b))piece.push(b)});const off=[0,1].map(n=>piece.reduce((t,b)=>t+place(b)[n],0)/piece.length*.085);piece.forEach(b=>drift.set(b,off))})
  stamps.forEach(({g,m,hop},i)=>{
   const [x,z]=place(i),[dx,dz]=drift.get(i),t=still?1:span(time,hop,240);g.visible=!D.stamps;m.material=print(sheet[i],owners[i])
   glide(ease,g,x+dx,.1,z+dz);if(t<1){g.position.y+=.16*sin(pi*t);s.again()}
  })
  due.visible=!!D.sorting;drawer.name=D.sorting?'stamps':''
  drawer.position.z=ease(drawer.position.z,D.sorting?-.660:-1.9);drawer.scale.z=ease(drawer.scale.z,D.sorting?1:.4)
  // Mica flies over and holds the door.
  const go=D.stamps?shown('stamps'):0,f=smooth(go*1.35),t=still?1:span(time,refused,900),h=still?1:span(time,poked.mica||-1e4,420)
  satchel.visible=go<.5;leafDoor.rotation.y=1.75*smooth(go*2-1)
  finch.position.set(.02-1.97*f,.68-.62*f+1.5*sin(pi*f)+(h<1?.24*sin(pi*h):0),-2.98+5.18*f);finch.rotation.y=.3+.45*f
  wings.forEach((w,i)=>{w.rotation.z=(i?1:-1)*(f>0&&f<1?.9+.8*sin(go*70):h<1?.9*sin(pi*h):0)})
  foot.rotation.x=go===1?-1.3:0;body.rotation.y=t<1?.5*sin(t*pi*5)*(1-t):0;body.rotation.z=.04*sin(air*1.1)
  dry.forEach((g,i)=>{g.rotation.z=(noise(i)-.5)*.16+.035*sin(air*1.3+i)})
  const lean=still?1:span(time,poked.drift||-1e4,700);pile.rotation.z=lean<1?.02*sin(lean*pi*3)*(1-lean):0
  if(Math.min(t,h,lean)<1)s.again()
 }
 function paintMill(ease,time,s){
  const {D,view,pieces}=s,order=D.gears?gearAnswer:pieces.gears||fresh.gears(),g=D.gears?shown('gears'):0,burnt=!D.gears&&gearsTouch(order)
  // The sails push the first gear, and it pushes as many more as it can reach.
  let travel=RUN*smooth(g),t=still||!push?1:span(time,push.at,burnt?2400:700)
  if(!D.gears&&t<1){travel=burnt?gears[order[0]]*8*pi*smooth(t):3*sin(t*2*pi)*(1-t);s.again()}
  sails.rotation.z=pi/4+travel/gears[order[0]]
  gearTurns(order,at,travel).forEach((turn,i)=>{const {o,wheel}=cogs[order[i]],up=view==='gears'&&s.pick===order[i];glide(ease,o,...at[i],(i%2?.09:0)+(up?.34:0));o.scale.setScalar(ease(o.scale.x,up?1.08:1));wheel.rotation.z=turn})
  smoke.forEach((b,i)=>{const f=(t*2.4+i/6)%1;b.visible=burnt&&t>i*.08;b.position.set(wx-.34+.22*sin(i*2+f*3),wy+.55+f*1.25,-.12);b.scale.setScalar(.08+.2*sin(pi*f))})
  // The dough is reeled in from the top, wound round the stone, cut up and put in the oven.
  const r=span(g,.06,.52),cut=span(g,.62,.28),w=still?1:span(time,poked.dough||-1e4,800),puff=.012*sin(air*1.7)+(w<1?.09*sin(w*pi*4)*(1-w):0)
  dough.visible=r<1;oven.name=D.gears?'oven':'dough';baking.visible=!!D.gears
  if(dough.visible){
   const spot=Math.max(.22,r),small=1-r*.55;if(slab.from!==r){slab.from=r;drape(r)}
   head.position.set(0,along(spot,0)+.12*(1-r),along(spot,1)+.1);head.scale.setScalar(small);dough.scale.set(1+puff,1-puff*.8,1+puff);blobs.forEach(b=>{b.visible=r<.8})
  }
  const fall=smooth(r*2.2-.5);pan.position.set(...[0,1,2].map(n=>lid[0][n]*(1-fall)+lid[1][n]*fall));pan.position.x+=dough.position.x*(1-fall);pan.position.y+=along(.22,0)*(1-fall)+(w<1?.2*sin(pi*Math.min(1,w*2)):0);pan.rotation.z=-.16*(1-fall)
  roll.visible=r>.02&&cut<1;roll.scale.setScalar((.3+.7*r)*(1-cut));roll.rotation.z=travel/gears[order[0]]*.9
  strand.visible=r>.02&&r<1
  if(strand.visible){const a=new T.Vector3(-1.5,.62,2.2),b=new T.Vector3(1.2+wx-.1,2.82+wy+.62*roll.scale.x,.22),d=b.clone().sub(a);strand.position.copy(a).addScaledVector(d,.5);strand.scale.set(1,d.length(),1);strand.quaternion.setFromUnitVectors(Y,d.normalize())}
  risen.forEach((b,i)=>{const u=span(g,.62+i*.03,.12);b.visible=u>0&&u<1;b.position.set(1.2+wx+(ox-.19-1.2-wx)*u,2.82+wy+(-1.62-wy)*u+1.5*sin(pi*u),.3+(oz+1-.3)*u);b.rotation.z=u*9})
  wilf.position.y=G+(cut>0&&cut<1?.16*Math.abs(sin(cut*pi*4)):0)
  // The oven.
  const tray=D.oven?pieces.oven&&ovenDone(pieces.oven)?pieces.oven:settled:pieces.oven||fresh.oven(),free=view==='oven'&&s.pick>=0?reach(tray,s.pick):[]
  dome.visible=view!=='oven'
  squares.forEach((m,i)=>{m.visible=free.includes(i)||i===SIDE*SIDE&&s.pick===0&&view==='oven'&&slideTo(tray,0,i)>=0})
  buns.forEach((b,i)=>{
   const up=view==='oven'&&s.pick===i,[x,z]=D.oven&&!i?[-CELL,1.88]:loavesAt(tray,i),q=still?1:span(time,b.shake,340)
   glide(ease,b.g,x,up?.14:.02,z);b.g.scale.setScalar(ease(b.g.scale.x,up?1.07:1));b.g.rotation.y=q<1?.13*sin(q*pi*5)*(1-q):0;if(q<1)s.again()
  })
  peel.visible=r>.7;key.visible=note.visible=!!D.oven;rosa.visible=now.scene==='rosa'&&document.querySelector('dialog').open
  const h=still?1:span(time,poked.wilf||-1e4,420);if(h<1)wilf.position.y+=.18*sin(pi*h)
  if(Math.min(w,h)<1)s.again()
  hens.forEach((o,i)=>{o.rotation.z=-1.1*Math.max(0,sin(air*(1.1+i*.3)+i*2))**6})
  wash.forEach((o,i)=>{o.rotation.x=.09*sin(air*1.2+i*.7)})
  smokeOut.forEach((b,i)=>{const f=(air*.16+i/3)%1;b.position.set(-3.3+.25*f*f+.08*sin(f*5),4.8+f*1.3,-.42);b.scale.setScalar(.07+.17*sin(pi*f))})
 }
 return {
  spots:[
   [cab,'sorting',0,2.75,.3],[due,'stamps',0,.2,.4],[book,'routebook',0,.1,.1],[rates,'rates',0,.3,0],[parcel,'parcel',0,.4,0],[finch,'mica',0,1.9,0],[drift,'drift',2.7,2.1,1.9],
   [frame,'gears',-.39,-.3,.3],[baking,'oven',-.1,1.75,.9],[slate,'chalk',0,.3,.1],[jamb,'heights',0,1.2,.1],[dough,'dough',.1,1.3,2.2],[wilf,'wilf',0,1.45,0]
  ],
  targets:{
   sorting:[cab,0,.9,.5,0,.42,5],stamps:[drawer,0,.1,-.1,0,.8,3.6],routebook:[book,0,0,.1,.3,.16,1.6],rates:[rates,0,0,.05,0,.06,2],parcel:[parcel,0,.2,0,.4,.45,1.9],
   gears:[frame,-.39,-1.04,0,.1,.12,4],oven:[oven,0,1.2,.2,.2,.5,3.7],chalk:[slate,0,0,0,.3,.1,1.7],heights:[jamb,0,.95,0,pi/2,.1,2.3]
  },
  machines:{sorting:[post,-2.15,2.26,-3,0,.6,3.7,3.85],stamps:[post,-2.15,1.56,-1,0,.8,2.98,2.8],gears:[frame,-.39,-1.04,0,0,.1,3.12,2.2],oven:[tray,0,0,.36,0,1.12,2.3,1.95]},
  gates:[{parent:out,point:[0,2.5,.4],from:POST,to:MILL},{parent:out,point:[-.4,1.3,.4],from:POST,to:HARBOUR},{parent:arch,point:[0,1.7,0],from:MILL,to:POST}],
  operate(id,i,a,api){
   const before=a.join(),had=api.pick(),hand=press[id](a,i,had),moved=a.join()!==before,won=done[id](a);api.pick(hand);tone=api.tone;push=null
   if(id==='stamps'){stamps[i].hop=performance.now();tone([330,392,440,494,587][a[i]+1],.09)}
   else if(!moved)tone(hand>=0&&hand!==had?523:330,.07)
   if(id==='sorting'&&moved){tone(196,.07);tone(294,.06,.05);if(!won&&!a.includes(-1))refused=performance.now()}
   if(id==='gears'&&moved){push={at:performance.now()};each(driven(a),j=>tone(147*1.19**j,.07,j*.07));if(!won&&gearsTouch(a)){each(14,j=>tone(180+j*22,.06,.4+j*.1));return '“That’s toast,” says Wilf. “I asked for flour.”'}}
   if(id==='oven'){if(moved){tone(147,.16);tone(110,.12,.06)}else if(hand===had&&hand>=0||hand<0&&had!==i){buns[hand<0?i:hand].shake=performance.now();tone(98,.12)}}
   if(won&&(id==='stamps'||id==='gears'))reel={id,t:0}
   return won
  },
  progress:(id,a)=>a.includes(-1)?'':id==='sorting'?'“Read them to me again,” says Mica.':id==='stamps'?'“One of these is going to come back,” says Mica.':'',
  film(id){
   if(id==='stamps')each(7,i=>tone(520+i%2*90,.05,i*.09,.04))
   if(id==='gears')each(16,i=>tone(i%2?98:123,.14,i*.3,.05))
   return id==='stamps'||id==='gears'?{time:id==='gears'?6400:1500,draw(t){reel=t<1?{id,t}:null}}:null
  },
  ambient(t){air=t},
  paint(ease,time,s){now.D=s.D;now.wake=s.again;(s.room===POST?paintPost:paintMill)(ease,time,s)}
 }
}
