// Chapter IV, Friday's Post: the post office and the mill. This file holds the words, the
// scenery and how the machines move. The rules and answers live in friday-rules.js.
import {props,titled,talker,shapes,symbol} from './props.js'
import {trainNames} from './puzzles.js'
import {addressed,homes,HOLE,sheet,LETTER,stampOwner,COLS,beside,held,worth,joined,gears,beams,pegs,TEETH,gearAnswer,gearsTouch,touching,gearTurns,driven,SIDE,loaves,ovenDone,nextSlide,reach,stops,slideTo,SQUARE,DOOR,press,done,fresh} from './friday-rules.js'
export {fresh}

export const POST=13,MILL=14,HARBOUR=15
export const ids=['sorting','stamps','gears','oven']
export const rooms=[
 {name:'Post office',part:'Chapter IV',angle:.75,props:['floor'],wall:0xdb8d7c,exits:[0],shown:'name',needs:'name',locked:'The post office is shut. Something is leaning on the door from the inside.',bed:['lowpass',320,.5,.02],arrive:[
  [titled('Chapter IV','Friday’s Post'),'Mica is not late. Mica has never had a Friday before and does not know what one is for.<br><br>You find them at the post office, behind a door that only opens halfway. Seven years of letters are leaning on the other side.<br><br>“Everyone was crossed out except you,” says Mica. “I can’t deliver to nobody. So I kept them dry.”','Squeeze inside']]},
 {name:'The mill',part:'Chapter IV',open:true,angle:.5,shown:'stamps',needs:'stamps',locked:D=>D.name?'The letters have no stamps on them yet.':'Nobody is at home. It smells of yeast round the back.',bed:['lowpass',620,.4,.034],arrive:[
  [titled('The mill','Wilf overslept'),'Wilf slept in his own bed for the first time in seven years and overslept. The dough did not. He left it to prove on a Thursday. It has gone up the stairs, out of the landing window and down over the oven.<br><br>The oven door is behind it. Only the mill is strong enough to move it, and the mill has been taken to bits for cleaning.','Look at the bits','gears']]}
]
export const roads=[{from:POST,to:MILL},{from:POST,to:HARBOUR},{from:MILL,to:POST}]
export const chapters=[{name:'Chapter IV',title:'Friday’s Post',list:ids}]

// ── Words ──────────────────────────────────────────────────────────
// `now` is what the last frame showed. `poked` is when each thing was last touched, so that it can jump.
const now={D:{}},poked={},micaSays=talker(),wilfSays=talker()
export const clues={
 routebook:['Mica’s route book','“The boat is moored halfway down the line. You can see both ends from there.<br><br>The baker and the woman who is usually right are next-door stops. She is nearer the boat.<br><br>The one who counts is as many stops before the boat as the baker is after it.<br><br>Nobody lives at the Well. It is a well. Start is Pip. Home is me.<br><br>Stops go in the order the train calls, not the order the pigeonholes were nailed up in.”'],
 rates:['Rate card','A penny to begin with, and a penny a stop from Home.<br><br>Three stamps to a letter, torn off in one piece. Mica has a small beak.'],
 chalk:['Chalked on the frame','There is a hare by the sails and a snail by the stone.<br><br><i>Sails quick, stone slow. Fast flour is burnt flour.</i>'],
 mica:['Mica',D=>D.stamps?micaSays('“You go,” says Mica. “I have the door.”','“Nobody has posted anything on a Friday before,” says Mica. “You are the record.”')
  :D.sorting?micaSays('“Is this what they are like?” says Mica. “Fridays?”','“Tear them carefully,” says Mica. “I have a small beak.”')
  :micaSays('“I know who they are for,” says Mica. “He asked me not to say. He did not ask my route book.”','“I counted the Thursdays,” says Mica. “There was one.”')],
 drift:['Seven years of letters',D=>D.shadow?'Mica has been delivering. You can see the door again.':'You pull one out. The pile leans a little further.'],
 dough:['The dough','You push it. It gives a little, then takes it back.'],
 wilf:['Wilf',D=>D.oven?wilfSays('“Take one for the walk,” says Wilf.','“I’ll go and tell the others,” says Wilf. “After the bread.”')
  :D.gears?wilfSays('“Eight loaves,” says Wilf. “One oven. I was not thinking.”','“Don’t lift them,” says Wilf. “They slide. Lifting is how you lose a loaf.”')
  :wilfSays('“It was only meant to double,” says Wilf.','“I left it a note,” says Wilf. “It ate the note.”')]
}
// Pages that tell the story and solve nothing. They are kept in the clue book.
export const stories={
 parcel:['A parcel for Pip','It has been returned and posted again so many times that the string has worn through.<br><br>Inside is one child’s mitten. It is the left one.'],
 heights:['Marks on the door post','W, R, E and N, all the same summer, a hand apart.<br><br>Much lower down, in newer pencil, there is a P.']
}
export const games={
 sorting:['Pigeonholes','Four letters in Grandpa’s handwriting. Put each one in the pigeonhole it belongs in.',null,null,null,'The man who snores lives at the Mill. The woman who is usually right is at the Oak. The one who counts things is on the Hill, and the one with the boat is at the Pier.'],
 stamps:['Postage','Share the whole sheet between the four letters. Drag each stamp to a letter, or tap it to pass it along.',null,null,null,'Four letters with three stamps each. The drawer is empty.'],
 gears:['The mill gears','Swap the gears until each one just meets the next, with no gap and no overlap. The number on a beam lights up when its two gears fit.',null,null,null,'The sails go round quickly and the stone goes round slowly. It smells of flour, which is right.'],
 oven:['The oven','Slide the loaves along until the long one can come out of the door.',null,null,null,'The long loaf came out in one piece. Wilf ate the end of it before he read his letter.']
}
const stop=who=>trainNames[homes[who]],list=a=>a.slice(0,-1).join(', ')+' and '+a.at(-1)
const loafNames=['long loaf','plait','rolls','tin loaf','seeded loaf','cottage loaf','flat loaf','striped loaf']
// The next three slides from wherever the loaves are now.
const ovenRoute=()=>{const a=now.oven?.slice()||fresh.oven(),out=[];while(out.length<3&&!ovenDone(a)){const [i,to]=nextSlide(a),n=to-a[i];a[i]=to;out.push('the '+loafNames[i]+' '+(loaves[i][3]?n>0?'right':'left':n>0?'down':'up')+['','',' two',' three'][Math.abs(n)])}return out.join(', then ')}
export const tips={
 sorting:['Count stops in the order the train calls. The railway map numbers them.','Find the boat first, halfway down the line. The baker must be the man who snores, because the other three letters are spoken for.','Put '+list(addressed.map((who,i)=>who.replace('The','the')+' in '+stop(i)))+'.'],
 stamps:['Each letter has its stop written on it. Count the stops from there to Home and add the penny to begin with.','Start with the letter that costs the most. It needs two threes, and only two of them are close enough together.',['Top','Middle','Bottom'].map((row,r)=>row+' row: '+list(stampOwner.slice(r*COLS,(r+1)*COLS).map(stop))+'.').join(' ')],
 gears:['Two gears touch when their sizes add up to the number on the beam between them. A small gear goes round faster than a big one.','Start with the beam marked 11. Only one pair of gears makes it, and it can go two ways round. One way burns the flour.','From the sails down to the stone: '+list(gearAnswer.map(i=>gears[i]))+'.'],
 oven:Object.defineProperty(['The long loaf goes straight out of the door at the front. A loaf only slides along its own length.','The plait lies across the way out. It has to go right, so make room on that side first.'],2,{get:()=>'Slide '+ovenRoute()+'. Press the lamp again when you have done that.'})
}
// How the clues lead to each answer, once it is solved.
export const whys={
 sorting:'The Pier is halfway. If the baker were at the Barn, the one who counts would be down the Well. So the baker is at the Mill, the Oak is next door and the Hill is two stops before the boat.',
 stamps:'It is 3p to the Mill, 4p to the Oak, 5p to the Pier and 7p to the Hill. Only one pair of threes is close enough together to make the 7.',
 gears:'Only 4 and 7 make 11, and the other gears follow from that. The other way round, the sails get the bigger gear and the flour burns.',
 oven:'The plait was the only loaf across the way out. The others had to move until it could go right.'
}
export const links={sorting:['routebook','train'],stamps:['rates','sorting','train'],gears:['chalk']}
// What things out of doors say before the letters have their stamps.
export const early={chalk:'Chalk marks, about sails and stones. Somebody will have to explain them.',dough:'A bowl of dough. Something in it moved.'}
export const related={sorting:'routebook',stamps:'rates',gears:'chalk'}
export const quests={sorting:'Sort Grandpa’s four letters',stamps:'Put stamps on the letters',gears:'Set the mill turning',oven:'Get the bread out of the oven'},objectives=quests
export const lookFor={routebook:'Read Mica’s route book',rates:'Read the rate card',chalk:'Read the chalk on the gear frame'}
export const locations={sorting:POST,stamps:POST,gears:MILL,oven:MILL}
export const foundAt={routebook:POST,rates:POST,chalk:MILL,parcel:POST,heights:MILL}
export const useful={routebook:'Pigeonholes',rates:'Postage',chalk:'Mill gears'}
export const solves={routebook:'sorting',rates:'stamps',chalk:'gears'}
export const prizes={sorting:['Four letters sorted','They need stamps'],stamps:['The post is ready','To the mill'],gears:['The mill is turning','The oven is clear'],oven:['The bread is out','A letter for Wilf']}
export const names={sorting:'Pigeonholes',stamps:'Stamp drawer',routebook:'Route book',rates:'Rate card',parcel:'Parcel',mica:'Mica',drift:'Seven years of letters',gears:'Mill gears',oven:'Oven',chalk:'Chalk marks',heights:'Door post',dough:'The dough',wilf:'Wilf'}
const talk='M6 8h36v24H22l-9 9v-9H6Z'
export const motifs={
 sorting:'M7 8h34v32H7ZM18 8v32M30 8v32M7 19h34M7 29h34',stamps:'M9 8h30v32H9ZM15 14h18v16H15ZM15 35h7M27 35h6',
 routebook:'M10 8h25a4 4 0 0 1 4 4v28H14a4 4 0 0 1-4-4ZM10 35h29M18 15h13M18 22h9',rates:'M9 7h30v34H9ZM15 15h18M15 23h10M31 23h2M15 31h10M31 31h2',
 parcel:'M8 15h32v25H8ZM24 15v25M8 26h32',mica:talk,wilf:talk,drift:'M6 12h36v25H6ZM6 12l18 14 18-14',dough:'M8 40q-5-24 16-29 21 5 16 29ZM18 26h.1M30 26h.1',
 gears:'M18 9a9 9 0 1 0 .1 0M18 9V4M18 32v-5M9 18H4M32 18h-5M36 27a7 7 0 1 0 .1 0',
 oven:'M7 40V26a17 17 0 0 1 34 0v14ZM16 40V30a8 8 0 0 1 16 0v10M4 40h40',chalk:'M8 8h32v25H8ZM14 16h20M14 24h14',
 heights:'M14 5v38M33 5v38M14 12h9M14 19h9M14 26h9M14 38h6'
}
// The four letters after the story file, and what people say when they get them.
export const scenes={
 sorting:[['Thursdays only','Mica looks at the four letters, each in its own hole. You ask who kept sending you the postcards. Mica hides an inky foot.<br><br>“I do Thursdays,” they say. “This is a Friday. You do it. They’ll need stamps.”','Open the stamp drawer',{to:'stamps',look:'mica'}]],
 stamps:[['Next stop, the Mill','Mica holds the door with one foot. You are the post now. The first letter is for the Mill.','To the mill',{to:MILL,look:'sideDoor'}]],
 gears:[['Out of tins','The stone turns and the dough winds round it like wool. Wilf cuts it into loaves until he runs out of tins, and puts every one of them in the oven.<br><br>“That was a mistake,” he says.','Look in the oven',{to:'oven',look:'baking'}]],
 oven:[
  ['The man who snores','Wilf wipes his hands and reads it standing up.<br><br><i>“You never once asked me a question before breakfast, so I will answer one. Yes, I am ill. I have known since Monday. I asked you all onto Thursday’s train so you would be here by Friday and could say whatever it is people say.”</i>','Continue',{look:'letter'}],
  ['The man who snores','<i>“There is a key in this envelope. Keep it where you would keep a key. W.”</i><br><br>He puts it in the flour bin. He thinks again and puts it on a hook.','Continue',{look:'hook'}],
  ['Rosa','Rosa is at the gate with her coat still on. She looks at the envelope and does not take it.<br><br>“My Ines was coming on the Friday boat,” she says. “She was twenty. It has been seven years out there. You know that, Pip, you grew up in it. Does he mention it?”','Continue',{look:'gate'}],
  [titled('End of Chapter IV','Rosa'),'You say you haven’t read it.<br><br>“No. Well. I’m usually right, and I would have liked to be asked.”<br><br>She goes home. You put her letter back in the bag. The next one is for the one with the boat.','To the harbour',{to:HARBOUR,stay:'Stay a while',look:'gate'}]
 ]
}

// Marks for the four friends, added to the symbols every chapter can draw.
const marks=['loaf','acorn','moon','anchor']
Object.assign(shapes,{loaf:'M4 21V12.5A5.2 5.2 0 0 1 7 3H17A5.2 5.2 0 0 1 20 12.5V21Z',acorn:'M11 1h2v3q7 1 8 7H3q1-6 8-7M4 13h16q-1 7-8 11q-7-4-8-11',moon:'M15 2a10 10 0 1 0 7 14A9 9 0 0 1 15 2',anchor:'M12 1a3 3 0 0 0-1.5 5.6V9H7v3h3.5v7.5Q6 19 4.5 13L1 17q3 6 11 6t11-6l-3.5-4Q18 19 13.5 19.5V12H17V9h-3.5V6.6A3 3 0 0 0 12 1'})
const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
// The same scatter every time the room is built.
const noise=n=>{const x=Math.sin(n*91.7+1.3)*4375.85;return x-Math.floor(x)}

export function build(k){
 const {T,group,box,cyl,disk,ball,rod,art,paint,fill,dot,line,label,mesh,parts,mat,c:C}=k
 const pi=Math.PI,sin=Math.sin,cos=Math.cos,[post,mill]=k.zones,[west,north,south,east]=k.walls(post)
 const {plate,friend}=props(k)
 const coats=k.luggage.map(n=>'#'+n.toString(16)),moving=[],hits=[],keep=g=>{moving.push(g);return g},each=(n,f)=>Array.from({length:n},(_,i)=>f(i))
 // A shape from a path: filled, or drawn as a line when it has a width.
 const fig=(c,color,d,w)=>{const p=new Path2D(d);c.strokeStyle=c.fillStyle=color;c.lineWidth=w;w?c.stroke(p):c.fill(p)}
 // Mica's own mark, on the book and on the penny stamps.
 const bird=(c,ink,eye)=>{dot(c,43,44,7,ink);fig(c,ink,'M20 58a13 10-11 1 1 26-4a13 10-11 1 1-26 4M48 41l9 2l-9 4M23 56L15 33L29 49');fig(c,ink,'M31 64l-2 10M37 64v10',1.6);dot(c,45,43,1.4,eye)}
 // Grandpa's handwriting: Fraunces italic, which fits its line.
 const hand=(c,s,x,y,n,color)=>{c.save();c.translate(x,y);c.scale(Math.min(1,1/c.shape),Math.min(1,c.shape));c.font='italic 400 '+n+'px Fraunces,Georgia,serif';c.fillStyle=color;c.fillText(s,0,0);c.restore()}
 // A door leaf is handed to the game, which holds it ajar while the way is open and shut while it is not.
 const door=(leaf,to,turn,more)=>{k.doors.push({leaf,to,turn,...more});return keep(leaf)}
 // Things that answer as a part they are not built into.
 const {can}=k,as=(o,f)=>{o.userData.as=f;return o}
 // What comes and goes is only in the way while it is there.
 const guest=g=>{g.userData.own=true;return keep(g)}
 // What the mill says to a finger: on the long Thursday, on Friday before anybody is up, when the post has come, and once it turns.
 const says=(long,early,open,done)=>D=>D.gears&&done||D.stamps&&open||D.name&&early||long,proving=['A bowl of dough, left to prove.','The dough is up. Nobody else is.'],knock=(o,words)=>{o.userData.poke={sound:'wood',turn:0,words}}
 const linen=0xf3e6c8,brass=C.gold,iron=0x35424d,kraft=0xc9975a,leaf=0x3f7d5c,sun=0xe8b13c
 const paper=[0xfbf1d8,0xf6e6c4,0xecd7ab,0xdcbd8c,0xd3dfe2,0xf1cdb9]

 // ── The post office ────────────────────────────────────────────────
 // On the floor, a rug like an airmail envelope.
 const rug=can(group(post,.75,0,1.35),'cloth',.004,'It is a very large envelope. Nobody has put a stamp on it.')
 box(rug,C.navy,0,.042,0,4.5,.02,3.1)
 art(rug,0,.056,0,4.42,3.02,c=>{
  // Stripes of one width all the way round.
  const stripes=(n,d)=>{for(let i=0;i<n;i++)fig(c,i%2?'#f3e6c8':i%4?'#b94024':'#1c3650',d(i))}
  stripes(13,i=>'M0 '+(8+i*7)+'v7l5.5-2v-7ZM94.5 '+(8+i*7)+'v7l5.5-2v-7Z');stripes(22,i=>'M'+i*5+' 0h5l-1.5 8h-5ZM'+i*5+' 92h5l-1.5 8h-5Z')
  c.fillStyle='#f3e6c8';c.fillRect(5.5,8,89,84)
  fig(c,'#d8b98a','M5.5 92L41 47M94.5 92L59 47',1.3);for(const w of [0,1.3])fig(c,w?'#d8b98a':'#ecd7ab','M5.5 8L50 57L94.5 8',w)
  symbol(c,'circle',50,54,28,'#b94024');symbol(c,'circle',50,54,20,'#96331d');symbol(c,'anchor',50,54,9,'#f1cdb9')
 },true)

 // Nine pigeonholes with brass edges, behind the counter.
 const cab=group(north,-2.1,1.68,0,0,'sorting'),W=1.1,H=.78
 box(cab,C.navy,0,H*1.5+.02,.08,W*3+.18,H*3+.2,.14)
 for(const x of [-1.5,-.5,.5,1.5])box(cab,C.teal,x*W,H*1.5+.02,.29,.1,H*3+.14,.46)
 each(4,r=>box(cab,C.teal,0,.02+r*H,.29,W*3+.16,r%3?.2:.12,.46))
 box(cab,brass,0,H*3+.12,.3,W*3+.34,.07,.56);box(cab,C.teal,0,H*3+.2,.29,W*3+.22,.1,.5)
 const holes=trainNames.map((n,i)=>{
  const x=(i%3-1)*W,y=(2-(i/3|0))*H+.42,g=parts(cab,'sorting',HOLE+i,x,y,.3)
  // Brass round the mouth of the hole, and the name of the stop on the shelf below it.
  for(const j of [-1,1])box(g,brass,j*(W/2-.06),.01,.235,.03,.57,.03)
  box(g,brass,0,.29,.235,W-.1,.03,.03);box(g,brass,0,-.265,.235,W-.1,.03,.03)
  const back=box(g,C.dark,0,.01,-.13,W-.1,.58,.02);keep(back)
  plate(g,n,0,-.4,.236,.94,.165)
  hits.push([g,0,-.02,.12,W-.04,.74,.3]);keep(g)
  return {g,back,at:[-2.1+x,1.68+y]}
 })

 // The counter, with a wide stamp drawer pulled out on its runners.
 const desk=can(group(post,-1.72,0,-1.98),'wood',.003,'String, sealing wax and birdseed.')
 box(desk,C.navy,0,.08,0,4.3,.16,.72);box(desk,C.wood,0,.6,0,4.4,.96,.8)
 box(desk,C.oak,0,1.12,0,4.56,.1,.96);box(desk,brass,0,1.06,0,4.5,.03,.9)
 for(const x of [1.36,-1.98])box(desk,C.teal,x,.58,.41,x>0?1.36:.24,.68,.04)
 // From behind, a row of cubbyholes.
 each(4,i=>{box(desk,C.dark,-1.62+i*1.08,.66,-.4,.94,.62,.02);box(desk,paper[i],-1.7+i*1.08,.52,-.42,.42,.34,.02)})
 const drawer=keep(group(post,-2.15,.74,-.66,0,'stamps')),due=guest(group(drawer)),closed=keep(group(desk,-.43,.79,.44));box(closed,C.wood,0,0,0,2.74,.28,.03);for(const x of [-.75,.75])ball(closed,brass,x,0,.04,.075,.075,.04)
 box(desk,C.dark,-.43,.8,.41,2.6,.34,.03)
 box(due,C.oak,0,-.02,0,2.62,.06,1.82);box(due,C.navy,0,.05,0,2.5,.09,1.72)
 for(const x of [-1.29,1.29])box(due,C.oak,x,.09,0,.06,.22,1.82)
 box(due,C.wood,0,.05,.91,2.74,.28,.07);for(const x of [-.75,.75]){ball(due,brass,x,.05,.99,.075);disk(due,brass,x,.05,.95,.1,.02)}
 for(const x of [-1.05,1.05])box(due,C.wood,x,-.11,-.02,.09,.12,1.7)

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
 const bell=can(group(post,.12,1.17,-1.8),'metal',.12,'Ring for service. That is you.');cyl(bell,C.navy,0,.02,0,.15,.04);ball(bell,brass,0,.05,0,.13);ball(bell,brass,0,.19,0,.03)
 const book=group(post,.02,.62,-1.51,0,'routebook')
 for(const x of [-.17,.17])rod(book,linen,[0,.42,.01],[x,.27,.03],.012);ball(book,brass,0,.43,.02,.035)
 box(book,C.red,0,0,.045,.56,.6,.1);box(book,linen,.02,0,.045,.55,.55,.07);box(book,C.red,0,0,.09,.56,.6,.02)
 art(book,.02,0,.102,.5,.56,c=>{fill(c,'#b94024');c.strokeStyle='#ffd884';c.lineWidth=2;c.strokeRect(6,5,88,90);label(c,'MICA',50,78,17,'#ffd884');c.translate(13,-13);bird(c,'#ffd884','#b94024')})
 book.scale.setScalar(1.3);rod(book,C.oak,[.32,-.26,.06],[.32,.2,.06],.025);rod(book,linen,[.32,.2,.06],[.17,.27,.03],.01)
 const rates=group(north,.06,3.1,.07,0,'rates')
 box(rates,C.wood,0,0,0,.92,1.14,.08);art(rates,0,0,.045,.82,1.04,c=>{
  fill(c,'#fbf1d8');c.fillStyle='#1c3650';c.fillRect(0,0,100,20);label(c,'RATES',50,11,13,'#ffdf92')
  for(const [y,a] of [[31,'to begin'],[43,'each stop']]){c.textAlign='left';label(c,a,9,y,9.5,'#1c3650');c.textAlign='right';label(c,'1p',92,y,11,'#b94024');c.textAlign='center'}
  line(c,'#d8b98a',.8,8,52,92,52)
  for(let i=0;i<3;i++){c.fillStyle='#b94024';c.fillRect(19+i*21,60,20,21);c.fillStyle='#fbf1d8';c.fillRect(21.5+i*21,62.5,15,16);dot(c,29+i*21,70.5,4,'#168883')}
  label(c,'in one piece',50,91,8.5,'#1c3650')})

 // Seven years of letters, stacked as they came. By the door they are low enough to climb over. An umbrella keeps them dry.
 // Once the harbour is lit Mica has brought them down to a low heap, and at the end they are all delivered.
 const envelope=(p,x,y,z,turn,tip,lean,n)=>{
  const g=group(p,x,y,z,turn);g.rotation.set(lean,turn,tip);box(g,paper[n%6],0,0,0,.5,.024,.34);box(g,[C.red,C.teal,C.navy,leaf][n%4],.18,.014,-.1,.075,.006,.085)
  for(const j of [-1,1])box(g,0xb49a6c,-.03+j*.105,.014,.03,.25,.005,.01).rotation.y=-j*.6;return g
 }
 const pile=keep(group(north,0,0,0,0,'drift')),[high,small]=[1,.3].map(share=>{
  const heap=guest(group(pile)),tall=(i,j)=>i<0||i>6||j>5||j<[2,3,3,4][i]?0:share*Math.min(i<3?.4:9,Math.max(0,3.7*smooth((i+.9)/4.6)*(1-j*.165)**1.3+(noise(i*7+j)-.5)*.42))
  each(42,n=>{
   const i=n%7,j=n/7|0,top=tall(i,j);let y=Math.max(0,Math.min(tall(i-1,j),tall(i+1,j),tall(i,j+1))-.2),q=n*50
   while(y<top){
    const h=.055+.05*noise(q),turn=(noise(q+1)-.5)*.34,x=.98+i*.455-y*.035+(noise(q+2)-.5)*.07,z=.37+j*.37+(noise(q+3)-.5)*.06
    box(heap,paper[noise(q+4)*6|0],x,y+h/2,z,.42+.06*noise(q+5),h-.008,.34+.05*noise(q+6)).rotation.y=turn
    if(noise(q+7)>.86)box(heap,[C.red,C.navy,C.teal][q%3],x,y+h/2,z,.045,h+.004,.4).rotation.y=turn
    y+=h;q+=8
   }
  })
  each(16,i=>{const a=i%7,b=i*3%6,y=tall(a,b);if(y>.2*share)envelope(heap,.98+a*.455-y*.035,y+.03,.37+b*.37,noise(i)*3,(noise(i+40)-.5)*.3,.2*noise(i+80),i)})
  return heap
 })
 const dropped=can(group(post),'leaf',.002,'The name has been crossed out.')
 each(15,i=>envelope(dropped,.8+noise(i+3)*3-.4*noise(i),.075+i%3*.02,-1.6+noise(i+9)*1.5*(1-noise(i+3)*.4),noise(i)*6,0,0,i))
 const brolly=can(group(north,3.32,3.36,.95),'cloth',.05,'The roof leaked once, on a Thursday.');brolly.rotation.set(.18,.3,-.1);brolly.scale.setScalar(.74)
 rod(brolly,C.wood,[0,-.9,0],[0,.62,0],.035);ball(brolly,brass,0,.68,0,.06)
 const canopy=mesh(brolly,new T.SphereGeometry(1,8,3,0,pi*2,0,pi/2),sun,0,.08,0);canopy.scale.set(1.18,.56,1.18)
 each(8,i=>ball(brolly,brass,1.18*cos(i*pi/4),.08,1.18*sin(i*pi/4),.045))

 // The side door to the mill, and a half door on the harbour, where the parcels go down to the boat.
 const sky=(c,x,y)=>{const g=c.createLinearGradient(0,0,0,64);g.addColorStop(0,'#86c7e4');g.addColorStop(1,'#fff0d2');fill(c,g);dot(c,x,y,8,'#fdf3df')}
 const out=group(west,-2.72,0,0,0,'to'+MILL),quay=group(west,.22,0,0,0,'to'+HARBOUR)
 box(out,C.navy,0,1.42,.1,2,2.84,.26);box(out,brass,0,1.4,.22,1.76,2.72,.04)
 art(out,0,1.37,.245,1.62,2.64,c=>{
  c.translate(100,0);c.scale(-1,1);sky(c,24,22);fig(c,'#8fb8a8','M0 62Q30 46 62 58T100 56V100H0');fig(c,'#fdf3df','M62 58L66 34H78L82 57');fig(c,'#b94024','M64 35L72 26L80 35');fig(c,'#7c4a2a','M57 25L87 41M57 41L87 25',1.2)
  fig(c,'#80af60','M0 72Q50 56 100 70V100H0');fig(c,'#ecd7ab','M30 100Q40 82 60 76T71 60H74Q82 74 70 80T74 100')
 })
 box(out,C.oak,0,.06,.3,1.9,.12,.5)
 const leafDoor=door(group(out,.8,.12,.3),MILL,1.75,{when:()=>shown('stamps')>.6});box(leafDoor,C.red,-.8,1.29,0,1.64,2.62,.09);box(leafDoor,0x96331d,-.8,.62,.05,1.24,.9,.03);box(leafDoor,0x96331d,-.8,1.88,.05,1.24,.94,.03)
 for(const z of [.07,-.07])ball(leafDoor,brass,-1.42,1.22,z,.075);box(leafDoor,brass,-.8,.12,.06,1.46,.18,.02);box(leafDoor,brass,-.8,1.22,.065,.5,.13,.03);box(leafDoor,C.dark,-.8,1.22,.08,.38,.05,.02)
 for(const [p,s,y,w] of [[out,'THE MILL',3.08,1.4],[quay,'HARBOUR',3.93,1.5]]){box(p,C.wood,0,y,.12,w,.42,.1);plate(p,s,0,y,.175,w-.1,.32)}
 const pane=group(quay,0,2.62,.05)
 box(quay,C.navy,0,.76,.1,2.7,1.5,.2);
 // A post at each hinge and one in the middle, so that light only comes through where a leaf is open.
 for(const [x,z,d] of [[-1.32,.17,.34],[1.32,.17,.34],[0,.2,.04]])box(quay,C.navy,x,.76,z,.09,1.5,d)
 for(const j of [-1,1]){
  const l=door(group(quay,j*1.27,.76,.25),HARBOUR,j*1.2),x=j*-.63
  box(l,C.teal,x,0,0,1.24,1.32,.06);box(l,0x116961,x,0,.035,1,1.08,.03);ball(l,brass,j*-1.14,.04,.08,.06);for(const y of [-.44,.44])box(l,brass,j*-.17,y,.05,.34,.08,.03);disk(l,brass,x,0,.05,.3,.03);art(l,x,0,.07,.52,.52,c=>{fill(c,'#193b46');symbol(c,'anchor',50,50,74,'#ffdf92')},false,true)
 }
 box(pane,C.navy,0,0,0,2.66,2.16,.16);box(pane,brass,0,0,.06,2.5,2,.08)
 art(pane,0,0,.105,2.36,1.86,c=>{
  sky(c,70,30)
  for(const x of [18,46,86])for(let i=0;i<3;i++)dot(c,x+i*4,16-i%2*2,3.5,'#ffffffcc')
  fig(c,'#4f97b4','M0 57H100V100H0');for(let i=0;i<9;i++)fig(c,'#a9d5df','M'+[8+i*37%84,62+i*4]+'h10',.8)
  fig(c,'#578e42','M66 64Q82 47 100 52V66')
  fig(c,'#fdf3df','M83 54L85 30H90L92 54');fig(c,'#b94024','M84.3 38h6.6v5h-6.6M84.5 26h6v5h-6')
  fig(c,'#b94024','M15 78h18l-3 6h-12');fig(c,'#1c3650','M46 70h12l-2 4h-8');fig(c,'#fdf3df','M24 76v-17l8 17M52 68v-12l6 12')
 })
 for(const x of [-.6,0,.6])box(pane,C.wood,x,0,.14,.05,1.86,.05);box(pane,C.wood,0,.3,.14,2.36,.05,.05)
 box(pane,C.oak,0,-1.12,.24,2.86,.1,.5);for(const x of [-1,1])box(pane,C.wood,x,-1.24,.18,.1,.16,.34)
 for(const j of [-1,1])box(pane,sun,j*1.36,.1,.14,.3,2,.12);rod(pane,brass,[-1.62,1.18,.14],[1.62,1.18,.14],.035)
 const sack=(p,x,z,s,turn,col,words)=>{const g=can(group(p,x,0,z,turn),'cloth',.05,words);g.scale.setScalar(s);ball(g,col,0,.42,0,.44,.46,.38);ball(g,col,.03,.14,0,.5,.18,.42);cyl(g,col,.02,.92,0,.21,.2,.1,10);cyl(g,C.red,.02,.84,0,.125,.06,.13,10);box(g,C.navy,0,.44,.372,.34,.05,.03);return g}
 sack(west,-1.44,.6,.78,.2,linen,D=>D.calendar?'An empty sack. Mica got to it.':'A sack that Mica has not got to yet.')

 // By the stove, where the wet ones dry.
 const stove=can(group(south,2.55,0,.85),'fire',.006,'Mica keeps it lit for the wet ones.'),kettle=can(group(stove,0,1.12,.06),'metal',.12,'Still warm.')
 for(const x of [-.26,.26])for(const z of [-.22,.22])rod(stove,iron,[x,.24,z],[x*1.3,0,z*1.3],.05)
 cyl(stove,iron,0,.36,0,.42,.26,.34,14);cyl(stove,iron,0,.76,0,.36,.56,.42,14);cyl(stove,brass,0,.5,0,.44,.05,.44,14);cyl(stove,iron,0,1.09,0,.46,.1,.4,14)
 box(stove,C.dark,0,.76,.37,.38,.34,.1);for(const x of [-.1,0,.1])box(stove,0xe47e46,x,.76,.43,.05,.24,.02);rod(stove,iron,[0,1.1,-.24],[0,4.38,-.24],.11);for(const y of [1.9,3.3])cyl(stove,brass,0,y,-.24,.13,.06,.13,12)
 ball(kettle,C.teal,0,.18,0,.22,.18,.22);ball(kettle,brass,0,.36,0,.05);rod(kettle,C.teal,[.18,.18,0],[.38,.3,0],.04)
 // A line to hang things on. It sags, and the answer is how high it is at any x.
 const cord=(p,x,n,y,z)=>{const at=q=>y-.28*(1-((q-x)*4/n-1)**2);each(n,i=>rod(p,linen,[x+i*.5,at(x+i*.5),z],[x+.5+i*.5,at(x+.5+i*.5),z],.014));return at}
 const sag=cord(south,-2.95,10,3.42,.34);for(const x of [-2.95,2.05])rod(south,brass,[x,sag(x),.02],[x,sag(x),.38],.03)
 const dry=each(8,i=>{const x=-2.55+i*.59,g=keep(can(group(south,x,sag(x)-.02,.35),'leaf',.4,'It is nearly dry.'));g.rotation.z=(noise(i)-.5)*.16;box(g,paper[i%6],0,-.2,0,.48,.34,.02);box(g,[C.red,C.teal,C.navy][i%3],.16,-.11,.01,.08,.09,.01);box(g,0xb49a6c,-.05,-.22,.01,.24,.03,.01);for(const j of [-1,1])box(g,C.oak,j*.15,.01,.012,.04,.13,.04);return g})
 // Mica sleeps in a parcel basket. A cap for every Thursday hangs above it.
 const nest=can(group(south,.75,0,.82),'cloth',.02,'Mica sleeps in a parcel basket. It is a tight fit.');cyl(nest,0xc9975a,0,.3,0,.72,.5,.6,16).scale.z=.7;cyl(nest,C.wood,0,.55,0,.75,.08,.75,16).scale.z=.7;ball(nest,linen,-.32,.62,0,.3,.13,.36);ball(nest,C.teal,.16,.58,.02,.5,.17,.46);for(const x of [.02,.3])box(nest,sun,x,.735,.02,.07,.03,.62)
 const caps=can(group(south,-1.5,2.08,.08),'cloth',.004,'Six caps for Thursday. The one for Friday is out.');box(caps,C.oak,0,0,0,3.04,.5,.08)
 each(7,i=>{const x=-1.29+i*.43,free=i===6;rod(caps,brass,[x,.1,.02],[x,.16,.24],.03);plate(caps,free?'FRI':'THU',x,-.15,.046,.34,.14,false,free?'#1c3650':'#ffdf92',free?'#ffd884':'#193b46');if(free)return
  // Each one hangs by its band, with the top to the room.
  const cap=group(caps,x,.12,.13);cap.rotation.x=1.2;cyl(cap,C.teal,0,.07,0,.15,.1,.19,14);cyl(cap,brass,0,.02,0,.185,.04,.185,14);ball(cap,brass,0,.125,0,.025)})
 const seat=can(group(south,-1.62,0,.6),'wood',.01,'A bench for people who are waiting for a letter.');box(seat,C.oak,0,.5,0,2.6,.1,.6);for(const x of [-1.1,1.1])box(seat,C.wood,x,.24,0,.12,.48,.5);cyl(seat,brass,.9,.63,0,.11,.16,.09,12);box(seat,C.navy,-.7,.6,0,.62,.1,.44)

 // The opening hours, with a correction.
 const hours=can(group(east,-1.9,2.75,0),'wood',.01,'The second line is Mica’s. The ink is still wet.')
 box(hours,C.wood,0,0,.08,1.9,1.3,.1);art(hours,0,0,.14,1.76,1.16,c=>{fill(c,'#193b46');label(c,'OPEN ON',50,26,15,'#ffdf92');label(c,'THURSDAYS',50,50,20,'#ffdf92')})
 const slip=group(hours,.2,-.39,.17);slip.rotation.z=.07;box(slip,linen,0,0,0,1.1,.34,.02);art(slip,0,0,.015,1.08,.32,c=>{fill(c,'#fbf1d8');hand(c,'and Fridays',50,68,52,'#b94024')});disk(slip,brass,0,.12,.02,.035,.03)

 // Parcels nobody called for. Some of them are easy to guess.
 const shelves=can(group(east,1.95,0,.5),'wood',.006,'Parcels nobody called for. One of them is certainly a trumpet.')
 for(const x of [-1.75,1.75])box(shelves,C.wood,x,1.53,0,.1,3.06,.84);each(4,i=>box(shelves,C.oak,0,.1+i*.96,0,3.56,.09,.88));box(shelves,C.dark,0,1.53,-.4,3.5,3,.04)
 box(shelves,C.navy,0,3.24,.34,2.3,.36,.1);plate(shelves,'TO BE CALLED FOR',0,3.24,.395,2.2,.28)
 each(9,i=>{
  if(i===4)return
  const w=.5+.4*noise(i+30),h=.36+.4*noise(i+60),string=[C.red,linen,C.navy][i%3],g=group(shelves,(i%3-1)*1.15,.15+(i/3|0)*.96,.02,.3*noise(i)-.15)
  box(g,[kraft,0xb98249,linen,0x9fc0c9,0xc97a55][i%5],0,h/2,0,w,h,.5);box(g,string,0,h/2,0,.03,h+.01,.51);box(g,string,0,h/2,0,w+.01,h+.01,.03)
  if(i%2)box(g,C.cream,w*.24,h*.65,.26,w*.3,h*.26,.01)
 })
 // One of them is a fish.
 const fish=group(shelves,.2,1.33,.08);ball(fish,kraft,0,0,0,.46,.2,.16);const tail=cyl(fish,kraft,.56,0,0,.03,.3,.24,4);tail.rotation.z=pi/2;tail.scale.z=.4;for(const x of [-.2,.1])cyl(fish,C.red,x,0,0,.185,.03).rotation.z=pi/2

 // Mica, the same finch as in the garden.
 const finch=group(post,.02,.9,-2.98,.3,'mica'),wings=[],body=group(finch)
 finch.scale.setScalar(.64);finch.userData.who='Mica';keep(finch);keep(body)
 ball(body,C.teal,0,.52,0,.46,.5,.43);ball(body,C.navy,0,1,.04,.47)
 for(const j of [-1,1]){ball(body,linen,j*.19,1,.42,.135);ball(body,C.navy,j*.19,1,.53,.058);ball(body,linen,j*.2,1.04,.578,.021)
  const w=keep(group(body,j*.36,.76,0));ball(w,0x116961,j*.06,-.19,0,.15,.34,.19);wings.push(w)}
 ball(body,C.oak,0,.86,.5,.1,.09,.16);cyl(body,C.teal,0,1.39,0,.38,.16,.49);cyl(body,brass,0,1.39,0,.45,.05)
 box(body,C.oak,0,.47,.41,.55,.38,.13);box(body,C.cream,0,.58,.5,.41,.19,.05)
 ball(finch,brass,.19,0,0,.13,.08,.2);const foot=keep(group(finch,-.19,.1,0));ball(foot,brass,0,-.1,0,.13,.08,.2);rod(foot,brass,[0,-.08,-.06],[0,.12,-.03],.045)
 const perch=group(post,.02,0,-2.98);cyl(perch,C.wood,0,.05,0,.3,.1,.36,14);rod(perch,C.oak,[0,.05,0],[0,.8,0],.06);rod(perch,C.oak,[-.34,.82,0],[.34,.82,0],.06)

 // The four letters. A face is drawn again whenever something is stuck on it.
 const lines=[['The man','who snores'],['The woman who','is usually right'],['The one who','counts things'],['The one','with the boat']]
 const redraw=(m,f,shape)=>{m.material.map.dispose();m.material.map=paint(f,shape)}
 const letters=addressed.map((_,i)=>{
  // Once they are sorted, the letters are where the stamps go.
  const g=as(keep(parts(post,'sorting',i,0,0,0)),()=>now.D.sorting&&'part/stamps/tile'+(LETTER+i));g.rotation.x=-.5
  box(g,paper[i%2],0,0,-.012,1,.56,.024)
  return {g,face:art(g,0,0,.002,.98,.54,c=>fill(c,'#fbf1d8')),key:''}
 })
 const address=(who,stuck)=>c=>{
  const coat=coats[who]
  fill(c,who%2?'#f6e6c4':'#fbf1d8');line(c,'#ecd7ab',1,0,0,50,40,100,0)
  if(!stuck)return each(2,j=>hand(c,lines[who][j],50,38+j*28,24,'#2b3f5c'))
  c.fillStyle=coat;c.fillRect(0,0,12,100);symbol(c,marks[who],6,50,20,'#fbf1d8')
  each(2,j=>hand(c,lines[who][j],34,17+j*13,10.5,'#4a5a6c'))
  label(c,trainNames[homes[who]],34,66,31,coat)
  const n=stuck.length,wide=Math.min(14,41/Math.max(3,n)),gap=n<2||joined(stuck)?0:1.5
  for(let j=0;j<3;j++){c.strokeStyle='#d8b98a';c.lineWidth=.8;c.setLineDash([2,2]);c.strokeRect(56+j*14,9,13,25);c.setLineDash([])}
  stuck.forEach((s,j)=>{const x=56+j*wide+gap/2,y=8+gap*(j%2)*2,w=wide-gap;c.fillStyle=coat;c.fillRect(x,y,w-.6,27);c.fillStyle='#fbf1d8';c.fillRect(x+1,y+3,w-2.6,21);label(c,sheet[s],x+w/2,y+14.5,17,'#1c3650')})
  label(c,worth(now.owners,who)+'p',77,68,33,'#1c3650')
 }

 // Twelve stamps with holes along their edges, joined until somebody tears them.
 const [SW,SH]=[.58,.51],edge=new T.PlaneGeometry(SW,SH)
 const printed=new Map,print=(value,who)=>{
  const key=value+'/'+who;if(printed.has(key))return printed.get(key)
  const ink=who<0?'#4a5a6c':coats[who],m=new T.MeshBasicMaterial({map:paint(c=>{
   fill(c,who<0?'#fdf3df':ink);c.fillStyle='#fbf1d8';c.fillRect(12,13,76,74);c.fillStyle=ink;c.globalAlpha=.16;c.fillRect(12,13,76,74);c.globalAlpha=1
   c.fillStyle=ink
   if(value===1)bird(c,ink,'#fbf1d8')
   if(value===2)fig(c,ink,'M15 62h40l-8 12h-24M34 59v-35l19 35M31 59v-27l-13 27')
   if(value===3){fig(c,ink,'M24 76l4-34h14l4 34M25 42l10-18l10 18');dot(c,35,52,5,'#fbf1d8');fig(c,ink,'M35 48v4l3 1',1.4)}
   for(let i=0;i<8;i++)for(const q of [0,100]){dot(c,i*12.5+6.25,q,3.2,'#1c3650');if(i<7)dot(c,q,i*14.3+7.1,3.2,'#1c3650')}
   label(c,value,71,who<0?52:42,who<0?48:40,ink);if(who>=0)symbol(c,marks[who],71,72,22,ink)
  },SW/SH)});printed.set(key,m);return m
 }
 const place=i=>[(i%COLS-1.5)*SW,((i/COLS|0)-1)*SH]
 const stamps=sheet.map((v,i)=>{const [x,z]=place(i),g=keep(parts(due,'stamps',i,x,.1,z)),m=mesh(g,edge,C.cream,0,0,0);m.rotation.x=-pi/2;m.material=print(v,-1);m.castShadow=false;return {g,m,hop:-1e4}})

 // ── The mill ───────────────────────────────────────────────────────
 
 const G=.22,plaster=0xf6e6c4,brick=0xa9573d,stone=0xa39a90,soot=0x2f2622,clay=[0xa64037,0xc44d35,0xdf6442,0xe47e46],greens=[0x257053,0x4f9f51,0x9dca44]
 // Wilf's house, built onto the side of the tower. Its roof runs from left to right.
 const home=group(mill,-1.75,G,-1.95)
 box(home,0x9fc0c9,0,1.45,0,3.7,2.9,2.3);box(home,stone,0,.1,0,3.8,.24,2.4)
 const gable=new T.Shape();gable.moveTo(-1.15,0);gable.lineTo(1.15,0);gable.lineTo(0,1.02)
 mesh(home,new T.ExtrudeGeometry(gable,{depth:3.66,bevelEnabled:false}),0x9fc0c9,1.83,2.9,0).rotation.y=-pi/2
 for(const j of [-1,1]){
  each(36,i=>{const r=i/9|0,s=.2+r*.45+noise(i*j)*.1;box(home,[0xd9a94f,0xc99642,0xe4b961,0xcf9d47][noise(i+j)*4|0],-1.8+i%9*.45,4.06-s*.665-r*.03,j*s*.747,.47,.24,.64).rotation.x=j*.7})
  for(const x of [-1.98,-.02])box(home,C.wood,x*.95,1.45,j*1.16,.13,2.9,.07);box(home,C.wood,0,2.86,j*1.16,3.7,.14,.09)
  for(const z of [-1,1])box(home,C.wood,-1.86,1.45,z*1.12,.08,2.9,.13);box(home,C.wood,-1.9,3.5,j*.6,.07,.13,1.62).rotation.x=j*.727
 }
 rod(home,0xb98249,[-2.02,4.1,0],[1.9,4.1,0],.2);each(7,i=>{for(const j of [-1,1])rod(home,C.wood,[-1.86+i*.6,4.24,-.2*j],[-1.5+i*.6,4.24,.2*j],.025)})
 const glass=(p,x,y,z,turn,w=.72,h=.9,pane=C.light)=>{const g=group(p,x,y,z,turn);box(g,C.navy,0,0,0,w+.14,h+.14,.1);box(g,pane,0,0,.03,w,h,.08);if(pane!==soot){box(g,C.wood,0,0,.08,.05,h,.03);box(g,C.wood,0,.05,.08,w,.05,.03)}box(g,C.wood,0,-h/2-.1,.1,w+.24,.08,.24);return g}
 can(glass(home,-1.86,1.75,-.1,-pi/2,.76,.94),'glass',.006,says('A bed, neatly made.','The blind is down. Somebody is still asleep.','His bed. It has been slept in.'));for(const x of [-.93,.7])can(glass(home,x,1.6,-1.17,pi,1.1,1.1,x<0?C.light:soot),'glass',.006,says('A kitchen. The kettle is cold.',0,'His kitchen. The kettle is on.'))
 // The landing window, with its shutters pushed right back.
 const upstairs=can(group(home,-.25,2.27,1.14),'wood',.004,says('Stairs, going down to a kitchen.',proving[1],'That is how it got out.','There is flour all over the landing.'))
 box(upstairs,C.navy,0,0,0,1.3,1.14,.12);const landing=keep(box(upstairs,soot,0,0,.04,1.12,.96,.08));box(upstairs,C.wood,0,-.59,.1,1.5,.09,.3);for(const j of [-1,1]){box(upstairs,C.teal,j*.92,0,.08,.5,1.08,.06);each(4,i=>box(upstairs,0x116961,j*.92,-.37+i*.24,.12,.38,.05,.03))}
 // The tower: eight sides, a red cap and four cloth sails.
 const tower=can(group(mill,1.2,G,-1.75,pi/8),'weight',.002,says('It is not turning today.','It has not turned since Thursday.',0,'You can feel it turning through the wall.'))
 cyl(tower,stone,0,.16,0,1.58,.32,1.62,8);cyl(tower,plaster,0,2.4,0,1.12,4.2,1.54,8);cyl(tower,C.wood,0,3.14,0,1.27,.1,1.28,8);cyl(tower,C.wood,0,4.5,0,1.34,.16,1.24,8)
 each(4,i=>cyl(tower,clay[i],0,4.72+i*.3,0,1.36-i*.34-.33,.33,1.36-i*.34,8));ball(tower,brass,0,5.88,0,.13)
 for(const at of [[1.2+1.17*sin(pi/4),3.95,-1.75+1.17*cos(pi/4),pi/4,.4,.56],[1.2,1.6,-3.2,pi,.5,.7],[1.2,3.9,-2.94,pi,.4,.56]])can(glass(mill,...at),'glass',.006,'Sacks of flour, all the way up.')
 const axle=[1.2,4.86],SAIL=.72;box(mill,C.wood,1.2,4.86,-.62,.5,.46,.7);rod(mill,C.wood,[1.2,4.86,-1],[1.2,4.86,SAIL+.14],.12);ball(mill,brass,1.2,4.86,SAIL+.16,.16)
 rod(mill,C.wood,[1.2,4.8,-.12],[1.2,2.8,.08],.07);for(const y of [4.4,3.5])cyl(mill,brass,1.2,y,-.01-(y-3.5)*.09,.1,.08,.1,10)
 const sails=keep(parts(mill,'gears',gears.length+beams.length,...axle,SAIL));sails.rotation.z=pi/4
 each(4,i=>{const a=group(sails);a.rotation.z=i*pi/2;box(a,C.wood,0,1.2,0,.12,2.4,.1);box(a,linen,.36,1.4,-.01,.62,1.86,.03).rotation.y=.08;box(a,C.red,.36,2.12,.012,.62,.2,.03);box(a,C.red,.36,1.4,.012,.62,.1,.03);each(5,j=>box(a,C.wood,.34,.5+j*.45,.035,.68,.045,.04));box(a,C.wood,.68,1.4,.035,.045,1.86,.04)})
 // The door and its post, where somebody has been measured.
 const porch=group(mill,2.62,G,-1.75,pi/2,'heights')
 box(porch,C.wood,0,.98,-.12,1.3,1.96,.34);box(porch,C.teal,0,.92,.06,.86,1.78,.06);for(const x of [-.26,0,.26])box(porch,0x116961,x,.92,.095,.03,1.7,.02);ball(porch,brass,.3,.9,.13,.055);box(porch,stone,0,.04,.24,1.4,.1,.5)
 const jamb=group(porch,-.55,0,.08);box(jamb,linen,0,.94,0,.2,1.88,.08)
 art(jamb,0,.94,.045,.19,1.84,c=>{fill(c,'#fbf1d8');for(const [s,y] of [['W',14],['R',21.5],['E',29],['N',36.5],['P',69]]){line(c,s==='P'?'#1c3650':'#8d857c',s==='P'?1:.7,0,y,52,y);label(c,s,76,y,s==='P'?46:40,s==='P'?'#1c3650':'#766e66')}})
 box(porch,clay[1],0,2.02,.16,1.6,.1,.72).rotation.x=.3

 // The gear frame. The pegs hang from the sails at the top down to the stone at the bottom.
 const U=.039,frame=group(mill,1.2,2.82,.3,0,'gears'),turned=[cos(4.852),sin(4.852)]
 const at=pegs.map(([x,y])=>[-(x*turned[0]+y*turned[1])*U,(x*turned[1]-y*turned[0])*U])
 for(const x of [-1.4,.62])box(frame,C.wood,x,-1.13,-.1,.13,3.2,.14);for(const y of [.43,-2.5])box(frame,C.wood,-.39,y,-.1,2.3,.13,.16)
 at.forEach(([x,y],i)=>{rod(frame,brass,[x,y,-.14],[x,y,.05],.05);if(!i)return
  const [a,b]=at[i-1],m=as(box(frame,C.oak,(x+a)/2,(y+b)/2,-.12,Math.hypot(x-a,y-b)+.16,.12,.07),()=>'part/gears/tile'+(gears.length+i-1));m.rotation.z=Math.atan2(y-b,x-a)})
 // Each beam wears its length on an enamel plate, on a stem that holds it clear of the gears.
 // The plate has a light behind it, which comes on when the two gears fit.
 const fits=beams.map((n,i)=>{const [a,b]=at[i],[x,y]=at[i+1],d=Math.hypot(x-a,y-b),j=[-1,1,-1,1,1][i],q=6.4*U*j,[px,py]=[(a+x)/2-(y-b)/d*q,(b+y)/2+(x-a)/d*q],tag=parts(frame,'gears',gears.length+i,px,py,.3);rod(tag,brass,[0,0,-.4],[0,0,0],.02);box(tag,brass,0,0,0,.24,.19,.03);plate(tag,String(n),0,0,.02,.21,.16);hits.push([tag,0,0,0,.3,.26,.03]);const glow=plate(tag,String(n),0,0,.024,.21,.16,false,'#1c3650','#ffd36e');glow.userData.tag='fits';return glow})
 // Chalked on two corner boards, a hare by the sails and a snail by the stone.
 const chalk='#fdf3df',beast=(x,y,w,h,f)=>{const g=group(frame,x,y,0,0,'chalk');box(g,C.dark,0,0,-.04,w,h,.05);art(g,0,0,-.01,w-.03,h-.03,c=>{fill(c,'#2f2622');c.lineCap=c.lineJoin='round';f(c)})}
 beast(-1.02,.17,.6,.36,c=>{fig(c,chalk,'M12 70Q16 44 40 44Q58 42 66 34L58 8L71 27L74 6L78 29Q92 36 88 46Q80 54 70 54L86 82M66 60L74 84M12 70Q24 62 36 68L20 88',2.4);dot(c,80,40,1.8,chalk);fig(c,chalk,'M2 30h10M2 42h10M2 54h10',1.4)})
 beast(.24,-2.14,.6,.36,c=>{fig(c,chalk,'M8 82H76Q92 80 88 52L92 38M88 52L80 40M76 82Q76 66 80 56',2.4);line(c,chalk,2.4,...each(40,i=>{const a=i*.42,r=27-i*.62;return [44+r*cos(a)*.8,54+r*sin(a)]}).flat())})
 for(const x of [-.2,1.82]){box(mill,C.wood,x,2.9,-.28,.1,.1,1)}
 const slate=group(mill,2.24,2,.3,0,'chalk');box(slate,C.oak,0,0,0,.74,.96,.07);art(slate,0,0,.04,.64,.86,c=>{fill(c,'#35424d');for(const [s,y,n] of [['Sails quick,',16,15],['stone slow.',32,15],['Fast flour',62,15],['is burnt flour.',78,13.5]])hand(c,s,50,y,n,chalk);line(c,chalk+'88',1,18,47,82,47)});rod(slate,C.dark,[0,.48,0],[-.14,.66,0],.02);rod(slate,C.wood,[-.42,.68,-.06],[.1,.68,-.02],.035)
 // The stone answers as the gear that turns it.
 const [wx,wy]=at[5],grind=as(group(frame,wx,wy),()=>'part/gears/tile'+now.order[5]);disk(grind,stone,0,0,-.34,.6,.24);disk(grind,0x8d857c,0,0,-.2,.5,.03);each(8,i=>{box(grind,0x766e66,.3*cos(i*pi/4+.2),.3*sin(i*pi/4+.2),-.18,.34,.025,.02).rotation.z=i*pi/4+.45})
 // Six wooden gears. The teeth of one fit the gaps of the next. The hubs stand out far enough that no number is ever covered.
 const cogs=gears.map((n,g)=>{
  const o=keep(parts(frame,'gears',g,0,0,0)),wheel=keep(group(o)),r=n*U,N=n*TEETH,s=new T.Shape()
  for(let i=0;i<N;i++){const t=i*2*pi/N,w=pi/N;for(const [da,dr] of [[-.98,-.55],[-.52,-.55],[-.34,.5],[.34,.5],[.52,-.55]])s.lineTo((r+dr*U)*cos(t+da*w),(r+dr*U)*sin(t+da*w))}
  mesh(wheel,new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false}),C.oak,0,0,-.035);disk(wheel,C.wood,0,0,.036,r*.8,.012);disk(wheel,0xd99350,0,0,.04,r*.74,.016)
  if(n>5)each(n>8?6:5,i=>{const a=i*2*pi/(n>8?6:5);disk(wheel,C.dark,r*.6*cos(a),r*.6*sin(a),.045,r*.1,.014)})
  const hub=Math.max(2.5,n*.42)*U;disk(o,brass,0,0,.105,hub+.014,.21);art(o,0,0,.214,hub*2,hub*2,c=>{fill(c,'#fdf3df');label(c,n,50,54,n>9?56:66,'#1c3650')},false,true)
  hits.push([o,0,0,-.02,Math.max(.4,r*1.6),Math.max(.4,r*1.6),.02])
  return {o,wheel}
 })

 // A ring of light behind the gear in your hand.
 const lit=keep(disk(frame,0xffd36e,0,0,0,1,.02));lit.castShadow=false

 // A round brick oven against the house. Its dome lifts away for a look at the tray.
 const [ox,oz]=[-2.05,.56],oven=group(mill,ox,0,oz,0,'oven'),tray=group(oven,.12,1.03,0),CELL=.31,dome=keep(group(oven,0,.98,0)),baking=group(oven)
 cyl(oven,0x94482f,0,.56,0,1.3,.7,1.36,22);each(42,i=>{const row=i/14|0,a=(i%14+row%2*.5)*pi/7;box(oven,row%2?brick:0xbb6747,1.33*sin(a),.36+row*.2,1.33*cos(a),.5,.15,.08).rotation.y=a})
 cyl(oven,stone,0,.94,0,1.4,.08,1.38,22);cyl(oven,soot,0,.985,0,1.16,.02,1.16,22)
 // The rim is open where the door is.
 each(26,i=>{const a=(i+.5)*pi/13,x=1.23*sin(a);if(cos(a)<0||Math.abs(x+.19)>.24)box(oven,[brick,0xbb6747,0x94482f][i%3],x,1.04,1.23*cos(a),.28,.14,.15).rotation.y=a})
 const shell=mesh(dome,new T.SphereGeometry(1,20,7,0,pi*2,0,pi/2),0x94482f,0,0,0);shell.scale.set(1.3,1.02,1.3)
 each(4,r=>{const e=.17+r*.33,n=16-r*3;each(n,i=>{const a=(i+r%2*.5)*2*pi/n,q=1.27*cos(e);if(r<2&&cos(a)>.86)return;const b=box(dome,[brick,0xbb6747,0xc97a55][(i+r)%3],q*sin(a),1*sin(e),q*cos(a),.36,.2,.1);b.rotation.order='YXZ';b.rotation.set(-e*.9,a,0)})})
 const mouth=group(dome,-.19,0,1.14);box(mouth,soot,0,.2,.02,.6,.44,.2);disk(mouth,soot,0,.42,.02,.3,.2);mesh(mouth,new T.TorusGeometry(.38,.1,4,7,pi),stone,0,.42,.1);for(const j of [-1,1])box(mouth,stone,j*.38,.2,.1,.17,.44,.2)
 // Brick chimney, with the hook Wilf thinks of second.
 const stack=group(mill,-3.3,G,-.42);box(stack,brick,0,2.2,0,.56,4.4,.56);box(stack,stone,0,4.44,0,.72,.12,.72);box(stack,0x94482f,0,4.6,0,.46,.24,.46);each(16,i=>box(stack,0xbb6747,(i%2-.5)*.26,.5+i*.25,.28,.22,.12,.02))
 rod(stack,C.dark,[.02,2.12,.26],[.02,2.08,.4],.025)
 const key=keep(can(group(stack,.02,2.06,.38),'metal',.5,'The hook was his second thought.'));key.userData.mend='key';mesh(key,new T.TorusGeometry(.1,.028,6,14),brass,0,-.1,0);box(key,brass,0,-.34,0,.045,.34,.04);box(key,brass,.06,-.46,0,.1,.08,.04)
 const bin=can(group(mill,3.42,G,-.55),'wood',.04,D=>D.oven?'There is a hole in the flour, the shape of a key.':'The flour bin. The lid never did fit.');cyl(bin,C.oak,0,.4,0,.34,.8,.29,12);cyl(bin,iron,0,.6,0,.34,.06,.34,12);ball(bin,0xfff8ea,0,.8,0,.31,.12,.31);cyl(bin,C.wood,.2,.93,.1,.36,.05,.36,12).rotation.z=-.5
 // Twenty-five squares, and eight loaves that look nothing like each other.
 box(tray,iron,0,-.02,0,1.66,.03,1.66);for(const j of [-1,1]){box(tray,C.steel,j*.81,.03,0,.04,.09,1.66);box(tray,C.steel,0,.03,-.81,1.66,.09,.04)}
 box(tray,C.steel,-.64,.03,.81,.36,.09,.04);box(tray,C.steel,.32,.03,.81,.98,.09,.04)
 const glow=0xe4b961,mark=(n,x,z,d)=>{const g=parts(tray,'oven',n,x,0,z);box(g,0x54433c,0,.004,0,CELL-.02,.02,d);const m=keep(box(g,glow,0,.02,0,CELL-.1,.012,d-.08));m.castShadow=false;return m}
 const squares=[...each(SIDE*SIDE,i=>mark(SQUARE+i,(i%SIDE-2)*CELL,((i/SIDE|0)-2)*CELL,CELL-.02)),mark(DOOR,-CELL,3.05*CELL,.44)]
 const crust=[0xd58a3a,0xc4702b,0xe3a854,0xa85c2a,0xba6b2c,0xd58a3a,0xe9c274,0x7c4a2a],flour=0xfff0d2
 // A row of floured cuts that rides over the top of a loaf of this length.
 const cuts=(g,long,n,gap,w,wide,turn)=>each(n,i=>{const x=(i-(n-1)/2)*gap,q=Math.sqrt(1-(x/long)**2);box(g,flour,x,.093+.1*q,0,w,.022,wide*q).rotation.y=turn})
 const bread=[
  g=>{ball(g,crust[0],0,.09,0,.44,.1,.125);cuts(g,.44,5,.13,.035,.17,.6)},
  g=>each(8,i=>{const b=ball(g,i%2?crust[1]:0xd58a3a,-.2+i*.057,.085,i%2?.05:-.05,.115,.075,.058);b.rotation.y=i%2?.75:-.75}),
  g=>each(6,i=>{const x=(i%3-1)*.175,z=(i/3|0)*.13-.065;ball(g,crust[2],x,.08,z,.093,.085,.075);ball(g,flour,x,.15,z,.045,.02,.04)}),
  g=>{box(g,crust[3],0,.075,0,.54,.13,.22);const t=cyl(g,0xc4702b,0,.13,0,.125,.55,.125,12);t.rotation.z=pi/2;t.scale.x=.62;box(g,flour,0,.212,0,.42,.012,.03)},
  g=>{ball(g,crust[4],0,.09,0,.28,.1,.13);each(17,i=>box(g,i%4?flour:C.dark,.21*sin(i*2.4)*(i/17)**.5,.186-.05*(i/17),.085*cos(i*2.4)*(i/17)**.5,.03,.014,.016).rotation.y=i)},
  g=>{ball(g,crust[5],-.11,.09,0,.165,.1,.135);ball(g,0xe3a854,.14,.1,0,.115,.1,.105);ball(g,C.wood,.14,.19,0,.028,.02,.028);for(const a of [-.5,.5])box(g,flour,-.11,.19,0,.2,.016,.024).rotation.y=a},
  g=>{box(g,crust[6],0,.045,0,.55,.08,.25);each(8,i=>ball(g,i%3?0xc99642:[leaf,C.dark][i%2],-.2+(i%4)*.135,.086,(i/4|0)*.12-.06,.034,.014,.034))},
  g=>{ball(g,crust[7],0,.09,0,.28,.1,.13);cuts(g,.28,5,.09,.028,.17,0)}
 ]
 // Some of them end up on the sill of the landing window, where the dough was.
 const sill=keep(can(group(home,-.25,1.72,1.28),'wood',.01,'Three of them, cooling where the dough got out.'));sill.userData.mend='bread';[3,5,7].forEach((n,i)=>bread[n](group(sill,i*.44-.44,0,0,i-1)))
 const loavesAt=(a,i)=>{const [r,c,l,across]=loaves[i],mid=(l-1)/2;return across?[(a[i]+mid-2)*CELL,(r-2)*CELL]:[(c-2)*CELL,(a[i]+mid-2)*CELL]}
 const buns=loaves.map(([,,l,across],i)=>{const g=keep(parts(tray,'oven',i,0,.02,0)),b=group(g);b.rotation.y=across?0:pi/2;bread[i](b);hits.push([g,0,.05,0,across?l*CELL-.02:CELL-.02,.1,across?CELL-.02:l*CELL-.02]);return {g,shake:-1e4}})
 const peel=as(guest(group(mill,ox+.12-CELL,1.02,oz+1.95)),()=>'part/oven/tile'+DOOR);box(peel,0xd99350,0,0,-.05,.46,.035,.98);box(peel,C.oak,0,0,.9,.08,.05,1.1);for(const j of [-1,1])rod(peel,C.wood,[0,-.02,.72],[j*.28,-.8,.72+j*.05],.03)

 // Wilf, dusted with flour, and Rosa, who only comes as far as the gate.
 const wilf=guest(group(mill,-.5,G,2.2,.5,'wilf')),baker=friend(wilf,'Wilf',0,0,0,1)
 ball(baker,flour,.06,1.33,.04,.09,.03,.08);for(const [a,y,r] of [[.5,.6,.07],[-.4,.4,.08],[1.1,.4,.06]])ball(baker,flour,(.37-.2*y)*sin(a),y,(.37-.2*y)*cos(a),r,r*.8,.02).rotation.y=a
 const note=keep(group(baker,.1,.62,.36));note.rotation.x=-.3;box(note,linen,0,0,0,.3,.22,.02)
 // The fence of the wheat field goes on round the front of the yard. It leaves a way in where the lane comes up.
 const low=(x,z)=>k.world.ground(x-27,z-32)-2.98,fence=(n,x,z,X,Z)=>{let last;each(n+1,i=>{const a=x+(X-x)*i/n,b=z+(Z-z)*i/n,y=low(a,b);box(mill,C.cream,a,y+.4,b,.12,1,.12);if(last)for(const h of [.36,.7])rod(mill,C.cream,[last[0],last[1]+h,last[2]],[a,y+h,b],.04);last=[a,y,b]})}
 fence(7,-9.6,5.4,-.8,4.5);fence(1,1.7,4.5,3.3,4.25);fence(3,4.5,3.1,5,-.6);for(const x of [-.8,1.7]){const y=low(x,4.5);box(mill,C.wood,x,y+.6,4.5,.18,1.4,.18);ball(mill,brass,x,y+1.36,4.5,.11)}
 // The gate in the corner is the short way to the post office for whoever goes out by it. It stands open,
 // and whoever comes in by it sees the whole mill.
 const arch=group(mill,3.9,low(3.9,3.7),3.7,.75+pi,'to'+POST),out14=door(group(arch),POST,0,{bare:true,view:pi});for(const x of [-.74,.74]){box(arch,C.wood,x,1.02,0,.15,2.04,.15);k.lantern(arch,POST,x,2.17,0)}
 box(arch,C.wood,0,1.72,0,1.6,.44,.1);for(const j of [0,pi])plate(group(arch,0,1.72,0,j),j?'THE MILL':'POST OFFICE',0,0,.055,1.36,.34)
 {const g=group(arch,-.66,0,0,1.4);each(5,i=>box(g,linen,.12+i*.27,.5,0,.1,.86,.05));for(const y of [.26,.74])box(g,linen,.65,y,-.03,1.26,.09,.04)}
 const rosa=guest(group(arch,.1,0,.3,.4));friend(rosa,'Rosa',0,0,0,1)
 for(const [x,z,s,turn] of [[2.62,-.18,.86,.6],[3.12,.22,.74,-.3],[2.3,.42,.7,.2]]){const g=sack(mill,x,z,s,turn,linen,says('Flour, for tomorrow.','Flour. There is a lot less of it than there was on Thursday.'));g.position.y=G;plate(g,'FLOUR',0,.52,.385,.44,.14,false,'#1c3650','#f3e6c8')}
 // They start out underground, so that nobody can walk into them, and come up when they are first drawn.
 const hen=(x,z,turn)=>{const g=keep(can(group(mill,x,-9,z,turn),'leaf',.2,says('She lays on Thursdays.','She has seen a Friday now, and thinks nothing of it.'))),h=keep(group(g,.1,.3,0));ball(g,0xfff8ea,0,.2,0,.19,.16,.14);ball(g,0xfff8ea,-.17,.3,0,.09,.12,.05);ball(h,0xfff8ea,.05,.1,0,.09);ball(h,brass,.15,.1,0,.05,.02,.03);ball(h,C.red,.05,.21,0,.05,.05,.02);for(const j of [-1,1])rod(g,brass,[0,.1,j*.05],[0,0,j*.05],.01);k.people.push(g);return {g,h,x,z,turn}}
 const hens=[hen(.75,3.3,.4),hen(1.6,3.42,2.7)];each(9,i=>ball(mill,C.gold,.95+noise(i)*.5,.235,3.2+noise(i+20)*.4,.025))

 // The dough: out of the landing window, over the oven, down to the grass. It is one skin drawn
 // along a lane of [height, depth, half width, half thickness, how far the sides hang down], so it can be
 // reeled in from the top. It has broad facets, like everything else here.
 const lane=[[2.44,-1.1,.5,.4,0],[2.5,-.72,.54,.46,0],[2.42,-.24,.8,.44,.3],[2.26,.32,1.02,.4,.72],[2.06,1.02,1.16,.42,.86],[1.58,1.7,1.2,.42,.86],[.98,2.12,1.2,.42,.8],[.5,2.42,1.3,.36,.5],[.24,2.86,1.24,.22,.06],[.2,3.2,0,0,0]]
 const along=(t,n)=>{const f=t*(lane.length-1),i=Math.min(lane.length-2,f|0),u=f-i,[a,b,c,d]=[-1,0,1,2].map(j=>lane[Math.min(lane.length-1,Math.max(0,i+j))][n]);return b+u*(c-a+u*(2*a-5*b+4*c-d+u*(3*b-a-3*c+d)))/2}
 const skin=new T.MeshLambertMaterial({color:0xfff0d2,flatShading:true}),pale=(p,x,y,z,a,b,d)=>{const m=mesh(p,new T.SphereGeometry(1,11,8),0,x,y,z);m.scale.set(a,b,d);m.material=skin;m.castShadow=false;return m}
 const dough=keep(group(mill,-2.02,0,0,0,'dough')),bulk=keep(can(group(dough),'cloth',.02,says(...proving))),slab=keep(pale(bulk,0,0,0,1,1,1)),head=keep(can(group(dough),'cloth',.06,says(...proving)));slab.geometry=new T.SphereGeometry(1,16,22)
 keep(pale(head,0,.26,0,.9,.66,.64));for(const j of [-1,1])keep(pale(head,j*.68,-.06,.04,.36,.34,.42))
 for(const j of [-1,1]){ball(head,C.dark,j*.27,.42,.6,.07,.08,.04);keep(pale(head,j*.44,.24,.54,.14,.1,.1))}
 const smile=mesh(head,new T.TorusGeometry(.2,.028,6,12,1.9),0xb98249,0,.42,.63);smile.rotation.set(.1,0,-2.52);smile.castShadow=false
 // It is still wearing the bowl it was mixed in.
 const lid=[[-2.16,3.5,-.2],[-2.06,low(-2.06,4.63)+1.02,4.63]],bowl=keep(can(group(mill,...lid[1]),'plates',.15,says(...proving,'It outgrew the bowl. It has kept it on.','The bowl has come down again, with a chip in it. The fence is wearing it now.')))
 cyl(bowl,C.teal,0,.02,0,.25,.32,.43,14);cyl(bowl,C.cream,0,-.03,0,.375,.09,.41,14);cyl(bowl,C.teal,0,-.15,0,.47,.06,.47,14);cyl(bowl,C.teal,0,.2,0,.2,.06,.22,14)
 // It spreads where it reaches the ground.
 const toes=keep(group(bulk,0,.24,2.8));for(const [x,z,r,h] of [[-1.05,-.2,.5,.24],[1.02,-.2,.48,.25],[.35,.2,.6,.2],[-.45,.22,.5,.17]])pale(toes,x,0,z,r,h,r*.8)
 const drape=from=>{
  const g=slab.geometry,p=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<p.count;i++){
   const v=1-uv.getY(i),t=from+(1-from)*v,q=-pi/2-uv.getX(i)*2*pi,[y,z,w,h,o]=[0,1,2,3,4].map(n=>along(t,n)),[b,c]=[0,1].map(n=>along(Math.min(1,t+.02),n)-along(Math.max(0,t-.02),n)),l=Math.hypot(b,c),s=Math.sqrt(1-(1-Math.min(1,v*6))**2)*(1-from*.45)
   const m=s*(1+.13*sin(t*28+2.4)),e=m*h*sin(q)-s*o*cos(q)**4;p.setXYZ(i,m*w*cos(q),y+c/l*e,z-b/l*e)
  }
  p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()
 }
 drape(0)
 // What the stone makes of it: a roll like wool, on a strand, and then eight loaves.
 const roll=keep(group(frame,wx,wy,-.05));each(4,i=>disk(roll,i%2?0xecd7ab:0xfff0d2,.05*cos(i*2.2),.05*sin(i*2.2),i*.025,.72-i*.15,.2))
 const strand=keep(rod(mill,0,[-1.5,.62,2.2],[1.1+wx,3.3+wy,.22],.15)),risen=loaves.map((_,i)=>keep(ball(mill,crust[i],0,0,0,.26,.16,.17)));strand.material=skin
 const smoke=each(6,i=>keep(ball(frame,[0x8d857c,0xa39a90,0x766e66][i%3],0,0,0,.2)))

 // Behind the house: the washing and the wood.
 for(const x of [-3.3,.2]){cyl(mill,C.wood,x,1.1,-3.72,.06,1.8,.08,8);ball(mill,brass,x,2.04,-3.72,.08)}
 const dip=cord(mill,-3.3,7,1.94,-3.72)
 const wash=[-2.4,-.3].map((x,i)=>{
  const g=keep(can(group(mill,x,dip(x),-3.72),'cloth',.15,i?'His green socks. He has the one pair.':says('Somebody’s Sunday shirt.','Wilf’s Sunday shirt.')))
  if(i)for(const j of [-1,1]){box(g,leaf,j*.13,-.2,0,.13,.4,.05);box(g,leaf,j*.13+.05,-.38,0,.22,.12,.05);box(g,linen,j*.13,-.06,0,.135,.06,.056)}
  else{box(g,linen,0,-.5,0,.66,.98,.05);for(const j of [-1,1])box(g,linen,j*.42,-.2,0,.26,.36,.05).rotation.z=j*.5;for(const y of [-.3,-.54,-.78])box(g,0x4f97b4,0,y,0,.67,.05,.056)}
  return g})
 const logs=can(group(mill),'wood',.003,'Enough wood for one Thursday.')
 each(4,r=>each(5-r,c=>{cyl(logs,c%2?C.wood:C.oak,1.05+(c+r*.5)*.27,.36+r*.23,-3.6,.13,.62,.13,8).rotation.x=pi/2}))
 const tree=can(group(mill,3.35,G,-3.2),'leaf',.02,'Somebody has tied a swing here before. The rope has worn a groove.')
 cyl(tree,C.wood,0,.98,0,.14,2.1,.2,8);each(8,i=>ball(tree,greens[i%3],.36*sin(i*2.4),1.74+i*.15,.36*cos(i*2.4),.6,.64,.6))
 const smokeOut=each(4,()=>{const b=keep(ball(mill,0xe9e4da,-3.3,5,-.42,.2));b.userData.mend='smoke';return b})
 knock(frame,'Somebody has taken the mill to bits to clean it.');knock(oven,'The oven is cold.');knock(porch,'Nobody answers.')
 k.batch(T,[post,mill,west,north,south,east,...moving.filter(g=>g.isGroup)],moving)
 // Mica and the dough react when the others do.
 k.people.push(finch,head)
 // Small things get a tap box the size of a finger.
 hits.push([book,0,.1,.1,1,1.1,.2],[rates,0,0,.05,1.1,1.3,.1],[parcel,0,.25,0,.9,.9,.6],[finch,0,.8,0,1.2,1.7,1],[slate,0,0,0,1,1.2,.1],[wilf,0,.7,0,1.1,1.5,.8],[out14,0,.95,0,1.4,1.9,.1])
 for(const [g,...a] of hits)box(g,C.gold,...a).layers.set(1)
 // The light is only worked out when the view changes, so things that move in a puzzle cast no shadow.
 for(const {g,o=g} of [...letters,...buns,...cogs,{o:sails}])o.traverse(m=>{m.castShadow=false})
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,span=(t,from,long)=>Math.min(1,Math.max(0,(t-from)/long))
 // How far a short movement has got, a jump and back, and a shake that dies away.
 const since=(at,ms)=>{const t=still?1:span(now.t,at||-1e4,ms);if(t<1)now.wake();return t}
 const leap=(at,ms)=>sin(pi*since(at,ms)),wobble=(at,ms,n)=>{const t=since(at,ms);return sin(t*pi*n)*(1-t)}
 const rackAt=i=>{const x=(i%2-.5)*1.1,y=i<2?.970:.340;return [-2.15+x,1.17+y*cos(.5)+.05*sin(.5),-1.64-y*sin(.5)+.05*cos(.5)]}
 const RUN=gears[gearAnswer[0]]*4*pi        // twice round for the sails
 let push,last,reel=null,air=0,spin=0
 // How far a film has got. It is over when none is playing.
 const shown=id=>reel?.id===id?reel.t:1
 // Move something to its place. The first time, it is simply there.
 const glide=(ease,o,...to)=>{o.position.set(...o.userData.set?['x','y','z'].map((n,i)=>ease(o.position[n],to[i])):to);o.userData.set=true}

 function paintPost(ease,{D,was,view,look,pieces,pick}){
  finch.visible=!was.keys||!!look           // by then everybody is in the square
  const sorted=D.sorting?homes:pieces.sorting||fresh.sorting(),owners=now.owners=D.stamps?stampOwner:pieces.stamps||fresh.stamps()
  letters.forEach((L,i)=>{
   const {g,face}=L,hole=view==='stamps'?-1:sorted[i],up=view==='sorting'&&pick===i||view==='stamps'&&pick===LETTER+i,[x,y,z]=hole<0?rackAt(i):[...holes[hole].at,-3.47]
   // The pigeonholes go when their wall does, and so does what is in them.
   g.visible=!D.stamps&&(hole<0||north.parent.visible)
   const key=D.sorting?held(owners,i).join()+'!':'-';if(L.key!==key){L.key=key;redraw(face,address(i,D.sorting?held(owners,i):null),1/.560)}
   glide(ease,g,x,y+(up?.12:0),z+(up?.42:0))
   g.rotation.x=ease(g.rotation.x,hole<0||up?-.5:-.05);g.scale.setScalar(ease(g.scale.x,up?1.18:hole<0?1:.89))
  })
  holes.forEach(({back},h)=>{back.material=mat(view==='sorting'&&pick>=0&&!sorted.includes(h)?0xe4b961:C.dark)})
  // Every piece torn from the sheet drifts away from the middle.
  const drift=new Map;owners.forEach((o,i)=>{if(drift.has(i))return;const piece=[i];for(const a of piece)owners.forEach((p,b)=>{if(p===o&&!piece.includes(b)&&beside(a,b))piece.push(b)});const off=[0,1].map(n=>piece.reduce((t,b)=>t+place(b)[n],0)/piece.length*.085);piece.forEach(b=>drift.set(b,off))})
  stamps.forEach(({g,m,hop},i)=>{
   const [x,z]=place(i),[dx,dz]=drift.get(i);g.visible=!D.stamps;m.material=print(sheet[i],owners[i])
   glide(ease,g,x+dx,.1,z+dz);g.position.y+=.16*leap(hop,240)
  })
  closed.visible=!(due.visible=!!D.sorting)
  drawer.userData.mend=D.sorting&&'stamp drawer';finch.userData.mend=D.stamps&&'Mica at the door'
  drawer.position.z=ease(drawer.position.z,D.sorting?-.660:-1.9);drawer.scale.z=ease(drawer.scale.z,D.sorting?1:.4)
  // Mica flies over and holds the door.
  const go=D.stamps?shown('stamps'):0,f=smooth(go*1.35),h=leap(poked.mica,420)
  finch.position.set(.02-2.5*f,.9-.86*f+1.5*sin(pi*f)+.24*h,-2.98+5.18*f);finch.rotation.y=.3+.45*f
  wings.forEach((w,i)=>{w.rotation.z=(i?1:-1)*(f>0&&f<1?.9+.8*sin(go*70):.9*h)})
  foot.rotation.x=go===1?-1.3:0;body.rotation.z=.04*sin(air*1.1)
  dry.forEach((g,i)=>{g.rotation.z=(noise(i)-.5)*.16+.035*sin(air*1.3+i)})
  pile.rotation.z=.02*wobble(poked.drift,700,3);pile.visible=dropped.visible=!D.calendar;high.visible=!D.shadow;small.visible=!high.visible
  brolly.visible=pile.visible;brolly.position.set(...D.shadow?[3.35,1.1,1.75]:[3.32,3.36,.95])
 }
 function paintMill(ease,{D,was,view,look,pieces,pick,shut,far}){
  const px=k.pip.at.x+27,pz=k.pip.at.z+32   // where Pip is
  wilf.visible=!shut&&(!was.shadow||!!look)   // and before that, up the clock tower
  const order=now.order=D.gears?gearAnswer:pieces.gears||fresh.gears(),g=D.gears?shown('gears'):0,burnt=!D.gears&&gearsTouch(order)
  // The sails push the first gear, and it pushes as many more as it can reach.
  const t=since(push,burnt?2400:700),travel=D.gears?RUN*smooth(g)+spin:burnt?gears[order[0]]*8*pi*smooth(t):3*wobble(push,700,2)
  sails.rotation.z=pi/4+.12+travel/gears[order[0]]
  gearTurns(order,at,travel).forEach((turn,i)=>{const {o,wheel,shake}=cogs[order[i]],up=view==='gears'&&pick===order[i];glide(ease,o,...at[i],up?.2:i%2?.09:0);o.scale.setScalar(ease(o.scale.x,up?1.12:1));wheel.rotation.z=turn+.12*wobble(shake,420,5)})
  const hand=order.indexOf(view==='gears'?pick:-1);lit.visible=hand>=0;if(hand>=0){const r=gears[pick]*U*1.12+.07;lit.position.set(...at[hand],.13);lit.scale.set(r,1,r)}
  fits.forEach((m,i)=>{m.visible=touching(order,i)})
  smoke.forEach((b,i)=>{const f=(t*2.4+i/6)%1;b.visible=burnt&&t>i*.08;b.position.set(wx-.34+.22*sin(i*2+f*3),wy+.55+f*1.25,-.12);b.scale.setScalar(.08+.2*sin(pi*f))})
  // The dough is reeled in from the top, wound round the stone, cut up and put in the oven.
  const r=span(g,.06,.52),cut=span(g,.62,.28),puff=.012*sin(air*1.7)+.09*wobble(poked.dough,800,4)
  dough.visible=r<1;oven.name=D.gears?'oven':'dough';baking.visible=!!D.gears;landing.material=mat(r<1?soot:C.light);landing.userData.mend=D.gears&&'landing window';sill.visible=!!D.oven
  if(dough.visible){
   const spot=Math.max(.22,r),small=1-r*.55;if(slab.from!==r){slab.from=r;drape(r)}toes.scale.setScalar(Math.min(1,2-2*r))
   head.position.set(0,along(spot,0)+.12*(1-r),along(spot,1)+.1);head.scale.setScalar(small);dough.scale.set(1+puff,1-puff*.8,1+puff)
  }
  const fall=smooth(r*2.2-.5);bowl.position.set(...lid[0].map((a,n)=>a+(lid[1][n]-a)*fall));bowl.position.y+=.2*leap(poked.dough,400);bowl.rotation.z=.16*(1-fall)
  // On the long Thursday it stands in the open window of the kitchen, round the back, and still fits its bowl.
  // On Friday it has come up the stairs before anybody else, and looks out over the oven.
  bulk.visible=!shut;if(shut){const [x,y,z,s]=D.name?[0,2.24,-.55,.6]:[.97,1.5,-3.24,.42];head.position.set(x,y,z);head.scale.setScalar(s);bowl.position.set(x-2.02,y-.06,z);bowl.rotation.z=pi}
  {const j=shut&&!D.name?-1:1,a=px+2.02-head.position.x,b=pz-head.position.z;head.rotation.y=ease(head.rotation.y,(j<0?pi:0)+Math.min(.6,Math.max(-.6,Math.atan2(j*a,j*b))))}   // it watches Pip
  roll.visible=r>.02&&cut<1;roll.scale.setScalar((.3+.7*r)*(1-cut));roll.rotation.z=travel/gears[order[0]]*.9
  strand.visible=r>.02&&r<1
  risen.forEach((b,i)=>{const u=span(g,.62+i*.03,.12);b.visible=u>0&&u<1;b.position.set(1.2+wx+(ox-.19-1.2-wx)*u,2.82+wy+(-1.62-wy)*u+1.5*sin(pi*u),.3+(oz+1-.3)*u);b.rotation.z=u*9})
  {const a=px+.5,b=pz-2.2;wilf.rotation.y=ease(wilf.rotation.y,!look&&Math.hypot(a,b)<4?Math.atan2(a,b):.5)}
  wilf.position.y=low(-.5,2.2)+(cut>0&&cut<1?.16*Math.abs(sin(cut*pi*4)):0)+.18*leap(poked.wilf,420)
  // The oven. Once it is solved the long loaf is on the peel, wherever the others are.
  const tray=pieces.oven||fresh.oven(),free=view==='oven'&&pick>=0?reach(tray,pick):[]
  dome.visible=view!=='oven'
  squares.forEach((m,i)=>{m.visible=free.includes(i)||i===SIDE*SIDE&&pick===0&&view==='oven'&&slideTo(tray,0,i)>=0})
  buns.forEach((b,i)=>{
   const up=view==='oven'&&pick===i,[x,z]=D.oven&&!i?[-CELL,1.88]:loavesAt(tray,i)
   b.g.visible=view==='oven'||!!D.oven&&!i;glide(ease,b.g,x,up?.14:.02,z);b.g.scale.setScalar(ease(b.g.scale.x,up?1.07:1));b.g.rotation.y=.13*wobble(b.shake,340,5)
  })
  // The key is in its envelope until that page is turned, and Rosa stays as long as hers is open.
  peel.visible=r>.7;note.visible=!!D.oven;key.visible=!!D.oven&&look!=='letter';rosa.visible=look==='gate'
  smokeOut.forEach((b,i)=>{const f=(air*.14+i*.27+.1)%1;b.visible=r===1;b.position.set(-3.3+.75*f*f,4.82+f*.95,-.42);b.scale.setScalar(.05+.22*sin(pi*f**.8))})
  if(far>35)return
  // The hens keep out of Pip's way.
  hens.forEach(({g,h,x,z,turn},i)=>{
   const p=g.position,a=px-x,b=pz-z,d=Math.hypot(a,b)||1,q=Math.max(0,1.5/d-1),X=x-a*q,Z=z-b*q,run=Math.hypot(X-p.x,Z-p.z)>.05
   if(run)g.rotation.y=Math.atan2(p.z-Z,X-p.x);else if(!q)g.rotation.y=ease(g.rotation.y,turn)
   p.set(ease(p.x,X),low(p.x,p.z)+(run?.07*Math.abs(sin(air*24)):0),ease(p.z,Z));h.rotation.z=run?0:-1.1*Math.max(0,sin(air*(1.1+i*.3)+i*2))**6
  })
  wash.forEach((o,i)=>{o.rotation.x=.09*sin(air*1.2+i*.7)})
 }
 return {
  spots:[
   [cab,'sorting',0,2.75,.3],[due,'stamps',0,.2,.4],[book,'routebook',0,.1,.1],[rates,'rates',0,.3,0],[parcel,'parcel',0,.4,0],[finch,'mica',0,1.9,0],[pile,'drift',2.7,2.1,1.9],
   [frame,'gears',-.39,-.3,.3],[baking,'oven',-.1,1.75,.9],[slate,'chalk',0,.3,.1],[jamb,'heights',0,1.2,.1],[dough,'dough',.1,1.3,2.2],[wilf,'wilf',0,1.45,0]
  ],
  targets:{
   mica:[finch,0,.9,0,.5,.18,2.5],drift:[pile,2.2,1.9,.8,.35,.3,5.4],wilf:[wilf,0,.8,0,0,.2,3],dough:[dough,.2,1.7,1,.4,.3,5.6],
   sorting:[cab,0,.9,.5,0,.6,5],stamps:[due,0,.1,-.1,0,.8,3.6],routebook:[book,0,0,.1,.3,.16,1.6],rates:[rates,0,0,.05,0,.06,2],parcel:[parcel,0,.2,0,.4,.45,1.9],
   gears:[frame,-.39,-1.04,0,.1,.12,4],oven:[baking,0,1.2,.2,.2,.5,3.7],chalk:[slate,-.1,0,0,-.2,.1,1.8],heights:[jamb,0,.95,0,pi/2,.1,2.3]
  },
  // What the pages of story look at.
  looks:{reel:[mill,-.5,1.9,1,0,.15,5.6],sideDoor:[post,-2.8,1.15,2.3,.8,.3,3.7],baking:[mill,-1.35,1.1,1.2,.5,.34,4.4],letter:[wilf,0,.8,0,.6,.2,2.6],hook:[stack,.25,1.85,.4,.5,.14,2.4],gate:[arch,.1,1,.3,4.1,.2,3.2]},
  machines:{sorting:[post,-2.15,2.26,-3,0,.6,3.7,3.85],stamps:[post,-2.15,1.56,-1,0,.8,2.98,2.8],gears:[frame,-.39,-1.04,0,0,.1,3.12,2.2],oven:[tray,0,0,.36,0,1.12,2.3,1.95]},
  gates:[[out,0,3.4,.3],[quay,0,4.4,.3],[arch,0,2.5,0]],
  drags:{
   sorting:{carry:(i,a)=>letters[i<HOLE?i:a.indexOf(i-HOLE)]?.g},
   stamps:{carry:i=>stamps[i]?.g,places:[...letters.map(({g})=>[g,0,0,0]),[drawer,0,.1,0]],at:(a,i)=>a[i]<0?letters.length:a[i]},
   gears:{carry:i=>cogs[i]?.o},
   oven:{carry:i=>buns[i]?.g,axis:i=>loaves[i][3]?[1,0,0]:[0,0,1],stops:(i,a)=>stops(a,i).map(([n,to])=>[n*CELL,to])}
  },
  touch(id){poked[id]=performance.now()},
  operate(id,i,a,api){
   const {tone}=api,before=a.join(),had=api.pick(),t=performance.now()
   let hand=press[id](a,i,had);const moved=a.join()!==before,won=done[id](a)
   // Two parts at the same moment is a piece being dropped, and then nothing stays in hand.
   if(t-last<20)hand=-1
   last=t;api.pick(hand)
   if(stamps[i]&&id==='stamps'){stamps[i].hop=t;tone([330,392,440,494,587][a[i]+1],.09)}
   else if(!moved)tone(hand>=0&&hand!==had?523:330,.07)
   if(id==='sorting'&&moved){tone(196,.07);tone(294,.06,.05)}
   if(id==='gears'){
    const beam=i-gears.length
    if(beam>=0&&beam<beams.length)for(const n of [beam,beam+1])cogs[a[n]].shake=t
    else if(moved||beam>=0){
     push=t;each(driven(a),j=>tone(147*1.19**j,.07,j*.07))
     if(moved&&!won&&gearsTouch(a)){each(14,j=>tone(180+j*22,.06,.4+j*.1));return '“That’s toast,” says Wilf. “I asked for flour.”'}
    }
   }
   // A loaf that cannot move shakes. So does one that is asked to go where it cannot.
   if(id==='oven'){if(moved){tone(147,.16);tone(110,.12,.06)}else if(hand<0?had!==i:hand===had){const b=buns[hand<0?i:hand];if(b)b.shake=t;tone(98,.12)}}
   reel=won&&(id==='stamps'||id==='gears')?{id,t:0}:null
   if(moved&&id==='stamps'&&a[i]>=0&&held(a,a[i]).length>3)return '“Three to a letter,” says Mica. “It is a small letter.”'
   // Everything has a place, and it is the wrong one.
   if(moved&&!won&&!a.includes(-1))return {sorting:'“Read them to me again,” says Mica.',stamps:'“One of these is going to come back,” says Mica.'}[id]||false
   return won
  },
  film(id,{tone}){
   if(id==='stamps')each(7,i=>tone(520+i%2*90,.05,i*.09,.04))
   if(id==='gears')each(16,i=>tone(i%2?98:123,.14,i*.3,.05))
   return id==='stamps'||id==='gears'?{time:id==='gears'?6400:1500,look:id==='gears'&&'reel',draw(t){reel=t<1?{id,t}:null}}:null
  },
  // From then on the mill keeps turning, slowly, for as long as somebody is there to see it.
  ambient(t,{D}){if(D.gears&&!reel)spin+=Math.min(.1,t-air)*2.4;air=t},
  paint(ease,time,s){
   now.D=s.D;now.t=time;now.wake=s.again;now.oven=s.pieces.oven;(s.room===POST?paintPost:paintMill)(ease,s)
  }
 }
}
