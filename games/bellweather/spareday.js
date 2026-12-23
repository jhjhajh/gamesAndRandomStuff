// Chapter VI: the clockworks behind the tower dial, and the square below it.
// This file holds words, scenery and how things move. The answers live in spareday-rules.js.
import {props,titled,talker} from './props.js'
import {friends,signs,drumNotes,drumStart,drumAnswer,LEVER,drumTap,keyOrder,keySides,TURN_LEFT,TURN_RIGHT,keysTap,keysWrong,posts,spans,spanOf,held,full,powered,inTheWay,lanternStart,lanternAnswer,hang,lanternsDone,windows,calendarStart,calendarAnswer,HANDLE,calendarTap,dayOn} from './spareday-rules.js'

const TOWER=8,CLOCKWORKS=17,SQUARE=18
const pi=Math.PI,sin=Math.sin,cos=Math.cos
const count=(n,f)=>Array.from({length:n},(_,i)=>f(i)),table=(list,f)=>Object.fromEntries(list.map((k,i)=>[k,f(k,i)]))

export const ids=['drum','keys','lanterns','calendar']
export const rooms=[
 {name:'The clockworks',part:'Chapter VI',angle:.75,wall:0xc8b591,exits:[TOWER],shown:'shadow',needs:'shadow',locked:'The keeper’s hatch. It is bolted on the other side.',sky:'spare',bed:['bandpass',260,.8,.03],
  tick(tone){tone(1750,.02,0,.008);tone(1320,.02,.5,.008)},
  arrive:[
   [titled('Chapter VI','The Spare Day'),'On Saturday night the tower strikes twelve, thinks about it, and strikes again. In the morning it is not Sunday.<br><br>Edda says she expected that. Nils has lost his key and found it again. Rosa comes up the stairs last, with her letter open in her hand.','Ask what it says'],
   ['The woman who is usually right','<i>“There is one day left in the tower. I never used it. I was afraid of what I would use it for. It takes four keys, and I have given them to the four people I would trust with it. One of you will say no. Listen to that one.”</i>','Read on',{look:'rosa'}],
   ['About Ines','<i>“I never asked you about Ines. I knew what you would say, and then I would have had to do it. W.”</i><br><br>“I was going to say no,” says Rosa. “Now I’ll have to think about it. Typical.”','Look for the day',{look:'rosa'}]
  ]},
 {name:'The square',part:'Chapter VI',open:true,angle:.6,shown:'keys',needs:'keys',locked:'The stairs go down to the square. You have only just come up.',sky:D=>D.lanterns?'night':'spare',bed:['lowpass',520,.4,.03]}
]
export const roads=[{from:CLOCKWORKS,to:SQUARE},{from:SQUARE,to:CLOCKWORKS}]
export const chapters=[{name:'Chapter VI',title:'The Spare Day',list:ids}]

// A friend's sign, in a 24 by 24 box: the outline, then the lines cut into it.
const signShapes={
 loaf:['M2.5 18V11.5Q2.5 5.5 8.5 5.5H15.5Q21.5 5.5 21.5 11.5V18Q21.5 19.5 20 19.5H4Q2.5 19.5 2.5 18Z','M8 9L6.5 13M12.7 9L11.2 13M17.4 9L15.9 13'],
 acorn:['M11 5V2H13V5Q20 5 20.5 11H3.5Q4 5 11 5ZM5 12.5H19Q19 19 12 22.5Q5 19 5 12.5Z',''],
 moon:['M15.5 2.5A10 10 0 1 0 21.5 15.5A8 8 0 0 1 15.5 2.5Z',''],
 anchor:['M12 2.2a2.9 2.9 0 1 0 .01 0ZM10.8 7.5H13.2V10H17.5V12.2H13.2V19Q17.6 18.4 19 14.6L21.6 16Q19 21.8 12 21.8T2.4 16L5 14.6Q6.4 18.4 10.8 19V12.2H6.5V10H10.8Z','']
}

// ── Words ──────────────────────────────────────────────────────────
const lines=[
 '“Somebody else start. I’ve got flour on my hands.”',
 '“I’ll go last. I want to see that the rest of you have done it properly.”',
 '“Nobody turns a key between Nils and me. I have counted.”',
 '“Don’t start with mine. I’ve only just found it.”'
]
const twoPlugs='“Every post is full,” says Nils. “It would need two plugs, though.”'
const says=friends.map(n=>'key'+n),idle=friends.map(n=>'idle'+n)
// These are spoken where they stand, and go in the clue book as well.
export const said=[...says,'oneplug']
export const clues={
 drumplate:['Plate under the drum','“First note at the left. The way he hummed it, not the way the box plays it.”<br><br>The numbers beside the drum run from 1 at the bottom to 5 at the top, like the keys of the music box.'],
 ...table(says,(_,i)=>[friends[i],lines[i]]),
 oneplug:['Nils, by the ladder','“They all run off one plug, so every string has to join up with the others somewhere. Keep them straight and don’t cross them. Two between the same pair of posts is plenty.”<br><br>He looks at the sky. “It’ll be dark before anyone’s finished eating.”']
}
export const stories={
 ear:['The great brass ear','The great brass ear comes down through the roof here. A scarf has been pushed into it as far as it will go. It is Grandpa’s, from the same wool as yours, and it is still wet from the storm. No name gets past it now.'],
 bill:['Town meeting, Friday','1. The bridge.<br>2. The clock.<br>3. Any other business.<br><br>Seven years of other business has been added underneath in pencil.']
}
const tune=drumAnswer.map(r=>r+1),turns=keyOrder.map(i=>friends[i]+' ('+signs[i]+')').join(', ')
// The answer to the lanterns, drawn from the rules as the square looks from above.
const plan=()=>{
 const at=i=>posts[i].slice(0,2).map(v=>17+v*34),hung=spans.map((pair,k)=>[...pair,lanternAnswer[k]]).filter(([,,n])=>n)
 return '<svg class="line9" style="max-width:220px" viewBox="0 0 170 170" role="img" aria-label="Posts counted from the back left, row by row. '+hung.map(([i,j,n])=>(i+1)+' to '+(j+1)+(n>1?', two strings':'')).join('. ')+'."><path d="'
  +hung.map(([i,j,n])=>{const [[x,y],[u,v]]=[at(i),at(j)];return (n>1?[-4.5,4.5]:[0]).map(o=>x===u?'M'+(x+o)+' '+y+'V'+v:'M'+x+' '+(y+o)+'H'+u).join('')}).join('')+'"/>'
  +posts.map(([,,n],i)=>{const [x,y]=at(i);return '<circle cx="'+x+'" cy="'+y+'" r="13"/><text class="n" x="'+x+'" y="'+(y+5)+'">'+n+'</text>'}).join('')+'</svg>'
}
export const games={
 drum:['Chime drum','Slide the pins up and down. Pull the red lever to hear them.',null,null,null,'From the left, the pins are at '+tune.join(' ')+'.'],
 keys:['Four keys','Turn all four keys, in the right order. The cabinet turns as well.',null,null,null,'Inside was one leaf from a tear-off calendar. Nothing is printed on it.'],
 lanterns:['Lanterns','Pull a string from one post to the next. Tap it to double it, and again to take it down. The number is how many strings a post holds.',null,null,null,'Nine posts and twelve strings, all on one plug.'],
 calendar:['Town calendar','Turn each window, then pull the handle.',null,null,null,'No day, no number and no month. Everybody stayed for supper.']
}
export const tips={
 drum:['The plate under the drum wants the tune the way he hummed it. Your clue book has it the way the music box plays it.','Think of the lid of the music box. It said how to turn one into the other.','Set the pins to '+tune.join(', ')+' from the left. Row 1 is at the bottom. Then pull the lever.'],
 keys:['Each of your four friends says one thing about the order. Rosa is the easiest to place.','Two of the others will not start, so only one person is left to go first. Listen again to what that person said.','Turn the keys in this order. '+turns+'.'],
 lanterns:['The number on a post is how many strings it has to hold. Every string has to join up with the rest.','Suppose no string hangs over the table. The 4 on the right would use up both of its corners, and the 4 at the front would use up the rest. The 3 on the left would come up short. So something does hang over the table.<br><br>After that the numbers fit in two ways. In one of them three posts at the front are only joined to each other.','Hang them like this.<br><br>'+plan()],
 calendar:['The leaf from the cabinet is the day to set. The windows have to match it.','Look at the leaf again. It says nothing at all. See whether the windows can say that too.','Turn all three windows until they are blank, then pull the handle. The blank comes after Sunday, after 31 and after December.']
}
// How the clues lead to each answer, said once it is solved.
export const whys={
 drum:'The music box plays '+tune.slice().reverse().join(' ')+'. He hummed it the other way round, so start with the last note.',
 keys:'Rosa goes last. Wilf and Nils will not start, so Edda does. Nobody comes between her and Nils, which leaves Wilf third.',
 lanterns:'A string has to cross the table, or the 3 on the left comes up short. The numbers then fit in two ways. One of them leaves three posts at the front on their own, and there is only one plug.',
 calendar:'The leaf from the cabinet was the spare day. There was nothing on it.'
}
export const links={drum:['drumplate','music'],keys:says,lanterns:['oneplug'],calendar:['keys']}
// The box played his tune backwards, which is why its numbers are on the card.
export const recalls={drum:{music:['The music box plays','Inside the lid it says “Play backwards”.']}}
// The light on the Hill brings the evening, the drum the spare day, the lamps the night, and the calendar a new morning.
export const sky=D=>D.calendar?'':D.lanterns?'night':D.drum?'spare':D.shadow?'evening':''
export const related={drum:'drumplate',keys:says[0],lanterns:'oneplug',calendar:'keys'}
export const objectives={drum:'Set the chime drum',keys:'Turn the four keys',lanterns:'Hang the lanterns',calendar:'Set the town calendar'}
export const quests={drum:'Find the last day in the tower',keys:'Open the cabinet',lanterns:'Light the square',calendar:'Decide what day it is'}
export const lookFor={drumplate:'Read the plate under the drum',keys:'Open the cabinet',oneplug:'Ask Nils about the lanterns',...table(says,(_,i)=>'Ask '+friends[i])}
export const locations=table(ids,(_,i)=>i<2?CLOCKWORKS:SQUARE)
export const foundAt={drumplate:CLOCKWORKS,ear:CLOCKWORKS,oneplug:SQUARE,bill:SQUARE,...table(says,()=>CLOCKWORKS)}
export const useful={drumplate:'Chime drum',oneplug:'Lanterns',...table(says,()=>'Four keys')}
export const solves={drumplate:'drum',oneplug:'lanterns',...table(says,()=>'keys')}
export const prizes={drum:['The drum plays it the way he hummed it','Something is coming down on a chain'],keys:['The cabinet is open','Down to the square'],lanterns:['Every lamp is lit','The calendar still says Thursday'],calendar:['There is nothing on the calendar','Sit down']}
export const names={drum:'Chime drum',drumplate:'Plate',keys:'Cabinet',lanterns:'Lanterns',calendar:'Town calendar',ear:'Brass ear',bill:'Notice board',oneplug:'Nils',['to'+SQUARE]:'Stairs',...table(says,(_,i)=>friends[i])}
const face='M24 6a9 10 0 1 0 .01 0M8 42Q10 28 24 28T40 42',seat='M14 6V42M14 24H34V42M14 12H20',dialArt='M24 5a19 19 0 1 0 .01 0M24 12V24L33 29'
export const motifs={drum:'M10 10H38V38H10ZM10 10Q24 4 38 10M10 38Q24 44 38 38M17 17h.1M24 25h.1M31 20h.1M17 31h.1M31 32h.1',drumplate:'M6 14H42V34H6ZM13 21H35M13 27H28',keys:'M14 18H34V40H14ZM10 18L24 8L38 18ZM24 8V2M24 26a2.5 2.5 0 1 0 .01 0M24 30V34',
 ear:'M42 6V18Q42 26 32 27L10 40Q4 34 6 22L26 18Q32 17 32 10V6',lanterns:'M6 8V42M42 8V42M6 12Q24 28 42 12M15 19v5M24 22v5M33 19v5',calendar:'M10 6H38V42H10ZM16 12H32V18H16ZM16 22H32V28H16ZM16 32H32V38H16Z',bill:'M8 8H40V32H8ZM14 15H34M14 21H30M14 27H24M14 32V43M34 32V43',
 oneplug:face,...table(says,()=>face)}
export const fresh={drum:()=>drumStart.slice(),keys:()=>[],lanterns:()=>lanternStart.slice(),calendar:()=>calendarStart.slice()}

// What people know that is not in the list of solved puzzles, as of the last frame.
let secret=false,apart=null
// People and things that only have something to say: [name, picture, words], then the words for later on. In the
// clockworks that is once the drum is right, and once the cabinet is open. In the square it is once the lamps are lit,
// and once the calendar is blank. Two lines take turns.
for(const [id,[name,art,...stages]] of Object.entries({
 glassdial:['Tower dial',dialArt,'From in here the numbers run the wrong way round. He must have been used to it.'],
 tallyboard:['Chalk marks','M9 10v28M16 10v28M23 10v28M30 10v28M4 32L36 15','Chalk marks, in bundles of five. Edda has counted them. She has not said how many there are.'],
 sevenclocks:['Clocks',dialArt,'Seven clocks. They all say five past seven.','','Seven clocks. No two of them agree.'],
 longpendulum:['Pendulum','M24 4V32M24 32a6 6 0 1 0 .01 0','It goes down through the floor and comes back. Nils has looked down the hole twice.'],
 highcabinet:['Cabinet',motifs.keys,'A little cabinet, wound right up to the top of its chain.'],
 idleWilf:['Wilf',face,['“You can’t wind a clock on an empty stomach,” says Wilf. He carried the rolls up himself.','“There were thirty at the bottom,” says Wilf. “It’s a long way up.”'],'“I know that one,” says Wilf. “I’ve been baking to it for seven years.”',['“I thought it’d be bigger,” says Wilf. “A whole day.”','“There’s a cart of it downstairs,” says Wilf. He means the bread.']],
 idleRosa:['Rosa',face,['“It’s a good letter,” says Rosa. “That’s what annoys me.”','“He’s spelled Ines right,” says Rosa. “I checked.”'],'“He always hummed it flat,” says Rosa. “That drum is being polite.”',['“Nothing on it,” says Rosa. “For once he left something out.”','“I did think about it,” says Rosa. “I had three keys to do it in.”']],
 idleEdda:['Edda',face,['“Two hundred and eleven steps,” says Edda. “I counted the landings separately.”','“Thirty holes and six pins,” says Edda. “He left himself plenty of room to be wrong.”'],'“Six notes,” says Edda. “I had it down as five and a cough.”',['“One,” says Edda. She counts it again.','“That makes three hundred and sixty-six,” says Edda. “It was a leap year.”']],
 idleNils:['Nils',face,['“I’ve got it,” says Nils. “It’s in the other pocket.” It is not in the other pocket.','“Found it,” says Nils. “It was in my hand.”'],'“Lovely smooth chain, that,” says Nils. “I’d have used rope. We’d still be up here on Tuesday.”',['“I had a quarter of a day in my pocket,” says Nils. “And a sandwich.”','Nils has lost his key again. It is still in the cabinet.']],
 sqWilf:['Wilf',face,['“There’s more in the cart,” says Wilf.','“It’s not too much bread,” says Wilf. “It’s not enough people.”'],['“That’s lovely, that is,” says Wilf. “Now nobody can say they didn’t see the bread.”','“It’s like being inside the oven,” says Wilf. He means it kindly.'],['Wilf is asleep in his chair. There is a roll in his hand.','You try to take the roll. Wilf does not wake up, and he does not let go.']],
 sqRosa:['Rosa',face,['“Nine chairs,” says Rosa. “I can count, thank you.”','“It’s a chair,” says Rosa. “We had one over.”'],['“Take your time,” says Rosa. “I’ve had seven years.”','“Now I can see everybody’s face,” says Rosa. “I’m not sure that was wise.”'],['“I haven’t forgiven him,” says Rosa. “I’ve given him a plate.”','“One o’clock on Thursday,” says Rosa. “Not five past.”']],
 sqEdda:['Edda',face,['“Nine posts and twelve strings,” says Edda. “It comes out even. I checked.”','“Two hundred and eleven steps down,” says Edda. “The same as up. It never feels it.”'],['“The calendar’s still on Thursday,” says Edda. “I haven’t touched it. I didn’t like to.”','“Seventy-six,” says Edda. “One of those was a moth.”'],['“Tomorrow is Sunday,” says Edda. “I’ve looked it up.”','Edda has put it in her book. Five past seven. Nothing.']],
 sqNils:['Nils',face,()=>apart?twoPlugs:'“I’ve got the ladder,” says Nils. “I’ve got the lanterns. I did have a hammer.”',['“I only fell off the once,” says Nils.','“All that off one plug,” says Nils. “Nobody put the kettle on.”'],['Nils has shown Otto a bowline. The butter dish is now tied to the table.','“He’s a natural,” says Nils. “I can’t get that undone at all.”']],
 sqInes:['Ines',face,['“It’s smaller than I remember,” says Ines. “Good.”','“I learned to ride a bicycle in here,” says Ines. “I hit all nine.”'],['“We’d have found you a lot quicker with this lot on,” says Ines.','“I’ve seen eleven harbours lit up,” says Ines. “They had less bread.”'],['“She kept my room exactly as it was,” says Ines. “It’s a bit much. I slept very well.”','“She passed me the salt before I asked,” says Ines. “She always did that.”']],
 sqOtto:['Otto',face,['Otto wants to know if the bird is a postman. Then he wants to know who posts the bird.','Otto asks if he can go up the ladder. Nils says nobody should go up the ladder.'],['Otto is counting the lanterns. He has started again twice.','Otto wants to know who turned the sky off.'],['Otto has eaten four rolls. He asks what day it is. Nobody can tell him.','Otto asks if tomorrow is Thursday. Everybody says no at once.']],
 sqMica:['Mica',face,['“There is no post today,” says Mica. “I looked. There is no today.”','“I have been invited,” says Mica. “I delivered it to myself.”'],['“It has gone dark,” says Mica. “I am usually asleep for this part.”','“Everybody keeps looking up,” says Mica. “That is where I normally am.”'],['“I have never sat down before,” says Mica. “How long do you do it for?”',()=>secret?'“I do remember all of them,” says Mica. “Every Thursday. You always had egg.”':'“There is still something in your postbox,” says Mica. “I am not allowed to say what.”']],
 emptychair:['Empty chair',seat,'Nobody has sat in it. Nobody has moved it either.','','Rosa has given it a plate and a roll. She has buttered the roll.'],
 yourchair:['Your chair',seat,'Yours. Your old satchel has been saving it for you.','','Yours. People keep passing you the bread.'],
 longtable:['Table','M4 16H44V22H4ZM9 22V42M39 22V42M14 16Q24 4 34 16','There is a table under the bread.','','There is still a table under the bread.']
})){
 const next=talker(),[first,second]=id.startsWith('idle')?ids:ids.slice(2)
 names[id]=name;motifs[id]=art
 clues[id]=[name,D=>{const line=next(...[stages[D[second]?2:D[first]?1:0]||stages[0]].flat());return typeof line==='function'?line():line}]
}

// ── Scenes ─────────────────────────────────────────────────────────
// The calendar has something to say the first time it is touched, and it says it best in the dark.
export const waits={calendar:[['lanterns'],'It still says Thursday. There is a handle.<br><br>“Lamps first,” says Nils. “We’d be eating in the dark.”']}
export const scenes={
 drum:[['Four pockets','The drum goes round once and plays it the way he hummed it. The brake lets go in the roof, and a small cabinet comes down on its chain.<br><br>It has a keyhole on every side. All four of them are going through their pockets.','Look at the cabinet',{to:'keys',look:'lowering'}]],
 keys:[['The spare day','Inside is one leaf from a tear-off calendar. Nothing is printed on it.<br><br>Nobody says anything. He would be in the kitchen. The kettle would be on.<br><br>“No,” says Rosa. “Before anybody asks.”<br><br>“Well,” says Wilf, after a while. “I’ve made far too much bread.”','Go down to the square',{to:SQUARE,stay:'Stay a minute',look:'leaf'}]],
 calendar:[
  ['Supper','All three windows are blank. Wilf hangs his coat on the handle and goes back for the rest of the bread.<br><br>He says Grandpa owed him for about nine hundred loaves. Edda says three hundred and sixty-five. Nils shows Otto a knot.','Sit down',{look:'supper'}],
  ['The empty chair','Otto asks who the empty chair is for.<br><br>“Wren,” says Rosa. “I’m still cross with him.” She puts a plate down in front of it.','Look at the clock',{look:'chair'}],
  ['Five past seven','At five past seven nothing happens. Everyone stops talking to listen to it.<br><br>Then somebody asks for the butter.','Pass the butter',{look:'minute'}],
  ['The post','The next day is Sunday, and the one after that is Monday, and nobody remarks on it.<br><br>On Thursday there is a card on the mat. It is not in Grandpa’s writing, and it is not in yours.','Turn it over',{look:'post'}],
  ['<div style="position:relative;padding:18px 20px;transform:rotate(-1.5deg);background:#fffdf4;border:7px solid;border-image:repeating-linear-gradient(135deg,#b94024 0 9px,#f8ecd0 0 18px,#315677 0 27px,#f8ecd0 0 36px) 7;box-shadow:0 4px 14px #0003;font-style:italic"><svg viewBox="0 0 24 24" style="position:absolute;right:14px;top:14px;width:46px;height:54px;padding:6px;background:#168883;outline:3px dotted #fffdf4;fill:#fffdf4;stroke:none"><path d="'+signShapes.acorn[0]+'"/></svg>Lunch is at one.<br>Bring the bird.<br><br>Rosa</div>',
   ({state,pages,total})=>'<h2 style="text-align:center;margin:22px 0 8px">The End</h2><small style="display:block;text-align:center">You found '+pages+' of '+total+' story pages'+(state.delivered?' and the secret delivery':'')+'.'+(state.hints?'':' You never asked for a hint.')+'</small>','Stay a while',{look:'whole'}]
 ]
}
// The camera goes to each of the last pages in turn, and things happen there in the same order.
const lastLooks=scenes.calendar.map(page=>page[3].look)

// ── Scenery ────────────────────────────────────────────────────────
const ink='#38405a',brass=0xc98a35
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches

export function build(k){
 const {T,group,box,cyl,disk,ball,rod,art,paint,fill,line,label,mesh,parts,mat,zones,cliff,c:C}=k
 const [works,square]=zones,moving=[],hits=[],keep=g=>{moving.push(g);return g},mend=(o,what)=>{o.userData.mend=what;return o},V=(...a)=>new T.Vector3(...a)
 const {plate,friend}=props(k),{can}=k
 const sign=(c,name,x,y,size,color,cut)=>{const [d,lines]=signShapes[name];c.save();c.translate(x-size/2,y-size/2);c.scale(size/24,size/24);c.fillStyle=color;c.fill(new Path2D(d));c.strokeStyle=cut;c.lineWidth=1.5;c.lineCap='round';c.stroke(new Path2D(lines));c.restore()}
 const arrow=(p,right,r)=>{disk(p,C.gold,0,0,0,r,.05);cyl(p,C.navy,0,0,.03,r*.56,.02,r*.56,3).rotation.set(pi/2,right?pi/2:-pi/2,0)}
 // A clock wheel, cut from one sheet: square teeth round the rim, air between the spokes.
 function wheel(p,c,x,y,z,r,{teeth=Math.round(r*20),spokes=5,depth=.12}={}){
  const g=group(p,x,y,z),s=new T.Shape(),step=2*pi/teeth
  for(let i=0;i<teeth;i++)for(const [t,q] of [[0,r-.07],[.24,r-.07],[.32,r+.05],[.68,r+.05],[.76,r-.07]])s.lineTo(q*cos((i+t)*step),q*sin((i+t)*step))
  for(let i=0;i<spokes;i++){
   const a=i*2*pi/spokes,b=a+2*pi/spokes,o=.075/r,q=.075/(r*.24),h=new T.Path()
   h.absarc(0,0,r*.74,a+o,b-o,false);h.absarc(0,0,r*.24,b-q,a+q,true);h.closePath();s.holes.push(h)
  }
  const geo=new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:5});geo.translate(0,0,-depth/2)
  mesh(g,geo,c,0,0,0);disk(g,C.dark,0,0,0,.07,depth+.1);disk(g,C.gold,0,0,0,r*.15,depth+.05)
  return g
 }
 // Light you can see through. It is only drawn where there is a graphics card.
 const shine=(p,geo,o)=>{const m=new T.Mesh(geo,new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,...o}));m.raycast=()=>{};p.add(m);return m}

 // ── The clockworks ─────────────────────────────────────────────────
 const [wallW,,wallS,wallE]=k.walls(works)
 // The floor has a real stairwell in it, so it is laid round the hole.
 const hole=[-3.6,-2.45,1.5,3.2]
 const slab=(c,y,h,e)=>{const [a,b,f,g]=hole,L=-4.21-e,R=4.21+e;box(works,c,(L+a)/2,y,0,a-L,h,R*2);box(works,c,(b+R)/2,y,0,R-b,h,R*2);box(works,c,(a+b)/2,y,(L+f)/2,b-a,h,f-L);box(works,c,(a+b)/2,y,(g+R)/2,b-a,h,R-g)}
 slab(C.navy,-.32,.42,0);slab(C.gold,-.18,.055,.015);slab(C.dark,-.075,.16,.03)
 const planks=[0x8a6a55,0x94735c,0x7f604d,0x9c7b62]
 for(let i=0;i<14;i++){
  const z=(i-6.5)*.594,cut=z>hole[2]-.1&&z<hole[3]+.1
  for(let x=cut?hole[1]:-4.16;x<4.15;){const w=Math.min(4.16-x,1.7+k.rand()*2.2);box(works,planks[Math.floor(k.rand()*4)],x+w/2,.005,z,w-.014,.06,.58);x+=w}
  if(cut)box(works,planks[0],-3.88,.005,z,.54,.06,.58)
 }
 // Stairs down to the square, in a little shaft of their own under the floor.
 const stairs=group(works,-3.025,0,2.35,0,'to'+SQUARE)
 for(let i=0;i<8;i++)box(stairs,i%2?C.wood:C.oak,0,-.12-i*.2,.74-i*.22,1.12,.1,.27)
 for(const x of [-.62,.62])box(stairs,C.teal,x,-1.28,0,.1,1.55,1.76);for(const z of [-.88,.88])box(stairs,C.teal,0,-1.28,z,1.34,1.55,.1)
 box(stairs,C.navy,0,-2.1,0,1.5,.12,1.92);box(stairs,C.gold,0,-2.02,0,1.42,.04,1.84)
 for(const [x,z,a] of [[0,.93,0],[.67,0,pi/2]]){const w=group(stairs,x,-1.36,z,a);disk(w,C.gold,0,0,0,.29,.06);disk(w,C.light,0,0,.02,.22,.05);box(w,C.gold,0,0,.05,.04,.44,.02);box(w,C.gold,0,0,.05,.44,.04,.02)}
 for(const [x,z] of [[.62,.86],[.62,-.9],[-.62,-.9]]){cyl(stairs,C.navy,x,.5,z,.05,1,.07,10);ball(stairs,C.gold,x,1.04,z,.085)}
 for(const [y,r,c] of [[.9,.035,C.gold],[.5,.025,C.navy]]){rod(stairs,c,[.62,y,.86],[.62,y,-.9],r);rod(stairs,c,[.62,y,-.9],[-.62,y,-.9],r)}
 // Stairs have no door to stand ajar, so a lamp burns on the first post.
 k.lantern(stairs,SQUARE,.62,1.2,.86);cyl(stairs,C.navy,.62,1.06,.86,.13,.06,.13,10);cyl(stairs,C.navy,.62,1.35,.86,.03,.12,.17,8)

 // The back of the great glass dial. From in here the numbers run the wrong way round.
 const R=2.3,DIAL=[.15,2.72]
 const face=back=>c=>{
  if(back){c.translate(100,0);c.scale(-1,1)}
  const g=c.createRadialGradient(50,46,4,50,50,52);g.addColorStop(0,'#fffef2');g.addColorStop(.55,'#fff0c4');g.addColorStop(1,'#f4cd86');fill(c,g)
  c.strokeStyle=ink;for(const [r,w] of [[48.6,2.6],[33,1.1],[9,1]]){c.lineWidth=w;c.beginPath();c.arc(50,50,r,0,pi*2);c.stroke()}
  for(let i=0;i<12;i++){const a=i*pi/6,b=a+pi/12;line(c,ink,.8,50+33*sin(b),50+33*cos(b),50+48*sin(b),50+48*cos(b));if(i%2)line(c,ink,.6,50+9*sin(b),50+9*cos(b),50+33*sin(b),50+33*cos(b));label(c,i||12,50+40.5*sin(a),50.6-40.5*cos(a),12.5,ink)}
 }
 const glass=group(wallW,DIAL[0],DIAL[1],0,0,'glassdial')
 for(const [r,c,z,d] of [[R+.36,C.navy,.2,.36],[R+.22,C.gold,.24,.36],[R+.12,C.dark,.27,.34]])disk(glass,c,0,0,z,r,d)
 art(glass,0,0,.45,R*2,R*2,face(true),false,true)
 const pointer=(p,c,len,w,z)=>{const g=keep(group(p,0,0,z));box(g,c,0,len*.42,0,w,len*.84,.03);const tip=cyl(g,c,0,len*.86,0,w*1.5,.03,w*1.5,4);tip.rotation.x=pi/2;tip.scale.z=1.9;return g}
 const backHands=[pointer(glass,0x565d74,1.15,.13,.48),pointer(glass,0x565d74,1.75,.09,.5)]
 // The motion work stands in front of the light.
 box(glass,C.navy,0,0,.62,R*2+.5,.13,.12);for(const x of [-R-.2,R+.2])box(glass,C.navy,x,0,.5,.18,.4,.36)
 const dialWheels=[wheel(glass,C.gold,0,0,.76,.78,{teeth:18}),wheel(glass,brass,.98,.5,.74,.36,{teeth:9,spokes:4}),wheel(glass,brass,-.62,-.83,.74,.3,{teeth:8,spokes:4})].map(keep)
 box(glass,C.navy,.98,.25,.66,.1,.6,.06);box(glass,C.navy,-.62,-.42,.66,.1,.84,.06)
 // Daylight comes through the glass, down across the room and lies on the boards. It falls the way the shadows do.
 const fall=(x,y,lift=.05)=>{const Y=y+DIAL[1];return [-3.7+(Y-lift)*.6,lift,-x-DIAL[0]-(Y-lift)*.5]}
 const pool=new T.CircleGeometry(R-.06,48),spot=pool.attributes.position;for(let i=0;i<spot.count;i++)spot.setXYZ(i,...fall(spot.getX(i),spot.getY(i)))
 shine(works,pool,{map:paint(c=>{face(true)(c);c.globalCompositeOperation='multiply';fill(c,'#e8a94e')}),opacity:.5})
 const beam=new T.BufferGeometry(),edge=[],tint=[]
 for(let i=0;i<=48;i++){const x=(R-.06)*cos(i*pi/24),y=(R-.06)*sin(i*pi/24);edge.push(-3.5,y+DIAL[1],-x-DIAL[0],...fall(x,y));tint.push(1,.86,.6,0,0,0)}
 beam.setAttribute('position',new T.Float32BufferAttribute(edge,3));beam.setAttribute('color',new T.Float32BufferAttribute(tint,3));beam.setIndex(count(48,i=>[0,1,2,2,1,3].map(j=>j+i*2)).flat())
 const haze=shine(works,beam,{vertexColors:true,opacity:.17})

 // The movement: the chime drum on its table, and the wheels that turn it.
 const engine=group(works,1.45,0,-.75,.45,'drum')
 const table0=group(engine,0,0,0,0,'drumplate');box(table0,C.navy,0,.08,0,3.56,.16,2.36);box(table0,C.teal,0,.46,0,3.3,.64,2.1);box(table0,C.navy,0,.8,0,3.46,.08,2.26);for(const y of [.18,.75])box(table0,C.gold,0,y,0,3.36,.04,2.16)
 for(const x of [-1.5,1.5]){box(engine,C.navy,x,2.55,-.82,.2,3.5,.24);box(engine,C.gold,x,2.55,-.69,.05,3.3,.02);box(engine,C.navy,x,.94,-.82,.34,.2,.4);ball(engine,C.gold,x,4.52,-.82,.13)}
 box(engine,C.navy,0,4.3,-.82,3.5,.22,.3);box(engine,C.gold,0,4.3,-.66,3.3,.05,.02);box(engine,C.navy,0,3.1,-.86,3,.1,.12)
 const train=[wheel(engine,C.gold,-.55,3.46,-.62,.74,{teeth:16}),wheel(engine,brass,.6,3.62,-.6,.46,{teeth:10,spokes:4}),wheel(engine,C.gold,1.3,3.2,-.62,.36,{teeth:8,spokes:4})].map(keep)
 // Twenty-one staves. The six at the front have the holes.
 const DR=1.2,STAVE=2*pi/21,rowY=r=>1.22+r*.37,angleOf=c=>(c-2.5)*STAVE
 const drum=keep(group(engine,0,0,.06))
 for(let i=0;i<21;i++){const a=(i-9.5)*STAVE;box(group(drum,sin(a)*(DR-.05),1.96,cos(a)*(DR-.05),a),i%2?C.wood:0x9c5534,0,0,0,.355,1.96,.1)}
 cyl(drum,C.dark,0,1.96,0,DR-.08,1.94,DR-.08,21);for(const y of [1.03,2.9])cyl(drum,C.gold,0,y,0,DR+.05,.1,DR+.05,42);cyl(drum,C.wood,0,2.945,0,DR-.06,.03,DR-.06,42)
 wheel(drum,C.gold,0,2.99,0,.8,{teeth:14,depth:.07}).rotation.x=pi/2;cyl(drum,C.navy,0,3.14,0,.1,.3,.12,12)
 wheel(drum,C.gold,0,.92,0,1.36,{teeth:34,depth:.1,spokes:6}).rotation.x=pi/2
 const stud=(p,c,z,r)=>{cyl(p,c,0,0,z,r,.03,r,8).rotation.x=pi/2}
 for(let c=0;c<6;c++)for(let r=0;r<5;r++){
  const a=angleOf(c),h=group(drum,sin(a)*DR,rowY(r),cos(a)*DR,a);stud(h,C.gold,.005,.105);stud(h,C.dark,.02,.07)
  hits.push([parts(engine,'drum',c*5+r,sin(a)*DR,rowY(r),1.5),0,0,0,[.35,.32,.36][Math.floor(Math.abs(c-2.5))],.37,.02])
 }
 const pins=drumStart.map((row,c)=>{const g=keep(group(group(drum,0,0,0,angleOf(c)),0,rowY(row),DR));cyl(g,C.steel,0,0,.1,.04,.24,.04,8).rotation.x=pi/2;ball(g,C.red,0,0,.24,.095);g.userData.as=()=>'part/drum/tile'+(c*5+now9.pieces.drum?.[c]);return g})
 // A bell and a hammer for each row, lowest at the bottom.
 box(engine,C.navy,-1.4,1.96,.86,.12,2.24,.12);ball(engine,C.gold,-1.4,3.14,.86,.09)
 const bells=drumNotes.map((_,r)=>{
  const y=rowY(r),size=.18-r*.015,p=parts(engine,'drum',LEVER+1+r,0,0,0);plate(p,String(r+1),-1.4,y,.93,.2,.24);rod(p,C.navy,[-1.4,y+.17,.86],[-1.6,y+.17,.86],.025)
  hits.push([p,-1.5,y,1,.5,.36,.1])
  const g=keep(group(p,-1.6,y+.17,.86));cyl(g,C.gold,0,-.05-size*.5,0,size*.42,size,size,12);cyl(g,C.light,0,-.05-size,0,size*1.04,.03,size*1.04,12);ball(g,C.navy,0,-.09-size,0,.04);return g
 })
 const hammers=drumNotes.map((_,r)=>{const g=keep(group(engine,-1.3,rowY(r),.8));rod(g,C.steel,[.02,0,0],[.2,0,-.16],.022);rod(g,C.steel,[0,0,0],[-.18,.02,.02],.022);ball(g,C.red,-.2,.02,.02,.05);g.userData.as=()=>'part/drum/tile'+(LEVER+1+r);return g})
 const pull=parts(engine,'drum',LEVER,1.4,.84,.8),pullArm=keep(group(pull));box(pull,C.navy,0,.06,0,.3,.12,.36);rod(pullArm,C.steel,[0,.05,0],[0,.9,0],.05);ball(pullArm,C.red,0,1,0,.16)
 hits.push([pull,0,.62,.1,.5,1.35,.6])
 box(table0,C.gold,0,.46,1.06,2.3,.55,.03)
 art(table0,0,.46,1.08,2.22,.49,c=>{fill(c,'#f6e9cb');['First note at the left.','The way he hummed it,','not the way the box plays it.'].forEach((t,i)=>label(c,t,50,20+i*31,29,'#4b3323'))})
 // The pendulum goes down through a slot in the floor.
 const PEN=[2.15,-.6];box(engine,C.navy,1.86,4.3,-.7,.7,.16,.2);box(engine,C.gold,PEN[0],.05,PEN[1],1.14,.03,.36);box(engine,0x241712,PEN[0],.06,PEN[1],1,.03,.22)
 const pendulum=keep(group(engine,PEN[0],4.26,PEN[1],0,'longpendulum'));ball(pendulum,C.gold,0,0,0,.1);rod(pendulum,C.steel,[0,0,0],[0,-6.7,0],.035);disk(pendulum,brass,0,-6.95,0,.46,.14);disk(pendulum,C.gold,0,-6.95,0,.36,.2);disk(pendulum,C.light,0,-6.95,0,.12,.26)

 // A jib off the frame holds the cabinet of four keys, high up until the drum is right.
 const HOOK=[-.85,1.3],from=[-.26,-.84],reach=Math.hypot(HOOK[0]-from[0],HOOK[1]-from[1])
 const jib=keep(group(works,from[0],4.3,from[1],Math.atan2(from[1]-HOOK[1],HOOK[0]-from[0])))
 box(jib,C.navy,reach/2,0,0,reach+.2,.18,.18);rod(jib,C.navy,[.05,-1,0],[reach*.6,-.05,0],.06);for(const z of [-.14,.14])disk(jib,C.gold,reach,-.04,z,.2,.06);disk(jib,C.navy,reach,-.04,0,.15,.24)
 const HIGH=3.02,LOW=1.42,links=count(15,i=>mend(keep(box(works,C.steel,HOOK[0],4.14-i*.14,HOOK[1],i%2?.04:.1,.17,i%2?.1:.04)),'chain'))
 const cabinet=keep(group(works,HOOK[0],HIGH,HOOK[1],0,'keys')),spin=keep(group(cabinet))
 box(spin,C.navy,0,-.5,0,1.04,.1,1.04);box(spin,C.gold,0,-.44,0,.98,.04,.98);box(spin,C.navy,0,.48,0,1,.08,1);for(const x of [-.43,.43])for(const z of [-.43,.43])box(spin,C.gold,x,0,z,.07,.9,.07)
 cyl(spin,C.navy,0,.74,0,.05,.46,.8,4).rotation.y=pi/4;ball(spin,C.gold,0,1,0,.09);mesh(spin,new T.TorusGeometry(.08,.025,6,12),C.steel,0,1.12,0)
 const lamps=count(4,i=>keep(ball(spin,C.dim,.47*(i%3?1:-1),.55,.47*(i>1?1:-1),.075)))
 const keys=[],locks=[],sideParts=[]
 const sides=keySides.map((who,s)=>{
  const hinge=keep(group(group(spin,0,0,0,s*pi/2),0,-.43,.42)),side=parts(hinge,'keys',who,0,.43,0)
  box(side,k.luggage[who],0,0,0,.8,.86,.06);box(side,C.gold,0,.39,.02,.8,.05,.05);box(side,C.gold,0,-.39,.02,.8,.05,.05)
  art(side,0,.17,.035,.4,.4,c=>{fill(c,'#fbf1d8');sign(c,signs[who],50,50,64,ink,'#fbf1d8')},false,true)
  const lock=keep(group(side,0,-.19,0));disk(lock,C.gold,0,0,.03,.16,.03);locks[who]=lock
  const key=keep(group(lock,0,0,.05));rod(key,C.steel,[0,0,0],[0,0,.13],.028);mesh(key,new T.TorusGeometry(.085,.028,6,14),C.steel,0,.08,.15);box(key,C.steel,0,-.01,.15,.03,.08,.03)
  keys[who]=key;sideParts.push(side);return hinge
 })
 const leaf=keep(group(spin,0,-.4,0,.75));box(leaf,C.oak,0,.03,0,.5,.06,.2);const sheet=group(leaf,0,.36,0);sheet.rotation.x=-.12;box(sheet,0xfff8e8,0,0,0,.46,.6,.02);for(const x of [-.1,.1])disk(sheet,C.dark,x,.23,.008,.025,.01)
 // The handle under it, which turns the cabinet to its next side.
 const turner=keep(group(cabinet,0,-.86,0,.75));rod(turner,C.steel,[0,.34,0],[0,0,0],.03);rod(turner,C.steel,[-.6,0,0],[.6,0,0],.03)
 for(const i of [0,1]){const g=parts(turner,'keys',i?TURN_RIGHT:TURN_LEFT,i?.68:-.68,0,.05);arrow(g,i,.24);hits.push([g,0,0,.1,.6,.46,.02])}

 // The great brass ear comes down through a corner of the roof. Somebody has stuffed a scarf in it.
 const loft=group(works),ear=group(loft,-2.95,3.05,-2.62,0,'ear'),axis=V(.62,.06,.78).normalize(),aim=new T.Quaternion().setFromUnitVectors(V(0,1,0),axis)
 const flare=[[.17,-1.2],[.2,-.95],[.27,-.68],[.4,-.4],[.6,-.17],[.84,-.03],[.94,0]]
 // Brass outside and gold inside, opening upwards until it is turned to where it listens.
 const horn=g=>{for(const [c,list] of [[brass,flare.slice().reverse()],[C.gold,flare.map(([r,y])=>[Math.max(.02,r-.035),y+.015])]])mesh(g,new T.LatheGeometry(list.map(q=>new T.Vector2(...q)),14),c,0,0,0)}
 const mouth=group(ear);mouth.quaternion.copy(aim);horn(mouth)
 mesh(ear,new T.TubeGeometry(new T.CatmullRomCurve3([axis.clone().multiplyScalar(-1.14),V(-.82,.06,-1.02),V(-.8,.5,-1.12),V(-.8,1.75,-1.12)]),14,.17,10),C.gold,0,0,0);cyl(ear,C.navy,-.8,.75,-1.12,.22,.1,.22,14)
 const corner=new T.Shape([[0,0],[2,0],[0,2]].map(q=>new T.Vector2(...q)));for(const [c,y,h] of [[0x182c43,4.54,.12],[C.gold,4.5,.05]])mesh(loft,new T.ExtrudeGeometry(corner,{depth:h,bevelEnabled:false}),c,-4.2,y,-4.2).rotation.x=pi/2
 cyl(loft,C.gold,-3.75,4.62,-3.74,.3,.14,.36,14);cyl(loft,C.gold,-3.75,4.78,-3.74,.2,.2,.2,14)
 // The scarf, folded back and forth and pushed in. One end hangs down inside the mouth, with its fringe on.
 const scarf=group(ear,0,.06,0,.67),knit=i=>i%2?C.cream:C.red
 for(let i=0;i<4;i++){for(let j=0;j<5;j++)box(scarf,knit(j),(j-2)*.15,.27-i*.15,-.05,.15,.13,.24);if(i<3)cyl(scarf,C.red,i%2?-.37:.37,.195-i*.15,-.05,.143,.236,.143,12).rotation.x=pi/2}
 for(let i=0;i<4;i++)box(scarf,knit(i),-.2,-.14-i*.11,.1,.3,.11,.05);for(let i=0;i<6;i++)rod(scarf,C.cream,[-.325+i*.05,-.52,.1],[-.325+i*.05,-.64,.1],.012)
 const bucket=group(works,-3.04,.03,-2.42,0,'ear');cyl(bucket,C.steel,0,.2,0,.27,.4,.2,14);cyl(bucket,0x6fa3b8,0,.37,0,.24,.03,.24,14);mesh(bucket,new T.TorusGeometry(.27,.02,6,16),C.steel,0,.4,0).rotation.x=pi/2
 const drop=keep(ball(works,0x8fc4d8,-3.04,1,-2.42,.045,.08,.045))

 // What Grandpa left up here, on the two walls you find by turning round.
 const tally=group(wallS,1.4,2.75,.12,0,'tallyboard');box(tally,C.wood,0,0,0,5,2.5,.1);box(tally,C.oak,0,-1.32,.12,5,.08,.26)
 for(const [x,first] of [[-1.21,0],[1.21,39]])art(tally,x,0,.06,2.4,2.36,c=>{fill(c,'#2a3a40')
  // A bundle of five for every five Thursdays. Seventy-three of them.
  for(let n=first;n<Math.min(73,first+39);n++){const i=n-first,X=5+(i%6)*15.6,Y=6+Math.floor(i/6)*13.4;for(let j=0;j<4;j++)line(c,'#dfe6dd',.9,X+j*2.5+(n*j)%3*.2,Y+(n+j)%3*.4,X+j*2.5,Y+8.4);line(c,'#dfe6dd',.9,X-2,Y+7,X+10,Y+1.6+n%2)}})
 // Seven clocks, all stopped at the same minute.
 const clocks=[[3.1,3.35,.46,C.red],[1.95,3.55,.34,C.navy],[.92,3.2,.52,C.teal],[2.45,2.3,.38,C.gold],[1.3,2.1,.32,0xb0483a],[3.5,2.1,.3,C.teal],[-.1,2.35,.36,C.wood]].map(([x,y,r,c],i)=>{
  const g=group(wallE,x,y,.1,0,'sevenclocks');i%3?disk(g,c,0,0,0,r,.16):box(g,c,0,-.05,0,r*2,r*2.1,.18)
  if(i%3===0){const top=cyl(g,c,0,r*1.2,0,r*1.35,.2,r*1.35,3);top.rotation.x=-pi/2;top.scale.z=.45}
  disk(g,C.gold,0,0,.08,r*.86,.03);art(g,0,0,.1,r*1.56,r*1.56,c=>{fill(c,'#fbf1d8');for(let j=0;j<12;j++)line(c,ink,j%3?2.5:5,50+38*sin(j*pi/6),50+38*cos(j*pi/6),50+45*sin(j*pi/6),50+45*cos(j*pi/6))},false,true)
  return [[r*.42,.05,.12],[r*.62,.035,.135]].map(([len,w,z])=>{const h=keep(group(g,0,0,z));box(h,C.navy,0,len*.42,0,w,len,.015);return h})
 })

 // Everyone has climbed up to see. Once the cabinet is down they stand round it, and they step back when it opens.
 const crowd=group(works),stood=[[.2,3.05,.35],[-2.75,3.72,1.1],[3.1,2,-.2],[3.55,-1.15,.2]],gathered=[[-1.93,1.82,1.35],[-.29,.37,.1],[-1.95,1.03,1.05],[-1.04,.185,.45]],gazing=[[-2.07,1.55,1.35],[-.7,-.25,.05],[-3.36,.94,1.3],[-2.6,.37,1.05]]
 const people=friends.map((name,i)=>keep(friend(crowd,name,stood[i][0],.03,stood[i][1])))
 for(const x of [-.27,.27])ball(people[0],C.cream,x,.36,.12,.09);const letter=box(people[1],C.cream,.1,.62,.36,.3,.22,.02);letter.rotation.x=-.6
 const basket=group(people[0],.78,0,.2);cyl(basket,C.oak,0,.16,0,.4,.32,.32,14);cyl(basket,C.wood,0,.3,0,.42,.06,.42,14);for(let i=0;i<7;i++)ball(basket,i%2?0xd9a05b:0xe6b775,i?.22*cos(i):0,i?.38:.46,i?.22*sin(i):0,.15,.11,.13)

 // ── The square ─────────────────────────────────────────────────────
 cliff(square)
 const at=i=>[(posts[i][0]-2)*1.4,(posts[i][1]-2)*1.4],TOP=3,CREAM=0xf3e4c6,SLATE=0x2f4a66,CORAL=0xd07a58,ROSE=0xe2ab93,SAND=0xe3d2ae,LEAF=0x5f9a4a
 const tiles=[0xa64037,0xc44d35,0xb8452f,0xd0583a],slates=[SLATE,0x35536f,0x294158,0x3b5a77],shingle=[0x7a4a35,0x8a553c,0x6b4030,0x80503a]
 // Paving. A warmer stone runs from post to post, wherever a string could go.
 box(square,0x7d7a88,0,-.14,0,8.6,.3,8.6)
 for(let i=-5;i<6;i++)for(let j=-5;j<6;j++){
  const x=i*.7,z=j*.7,warm=spans.some(([p,q])=>{const [a,b]=at(p),[c,d]=at(q);return x>a-.1&&x<c+.1&&z>b-.1&&z<d+.1})
  box(square,(warm?[0xc79a78,0xbd8f6e]:[0xd9cdbc,0xcfc2b0,0xe0d6c7])[Math.floor(k.rand()*(warm?2:3))],x,.005,z,.675,.05,.675)
 }
 // Panes of glass in one piece, so a whole street can light up at once.
 const panes=(p,list,m)=>{const v=[];for(const [x,y,z,w,h] of list)for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])v.push(x+a*w/2,y+b*h/2,z);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(v.map((_,i)=>i%3===2?1:0),3));p.add(keep(new T.Mesh(g,m)))}
 const lit=new T.MeshBasicMaterial({color:0x7d9fb4}),unlit=new T.MeshBasicMaterial({color:0x6f90a8})
 const rows=[[0,-3.45,0],[-3.45,0,pi/2],[0,3.45,pi],[3.45,0,-pi/2]].map(([x,z,a])=>({g:keep(can(group(square,x,0,z,a),'wood',0,D=>D.calendar?'They have got to the sixth year of their post. It is mostly bills.':D.lanterns?'The lights are on. They have got to the fourth year of their post.':'You knock. “In a minute,” says somebody. They have seven years of post to read.')),lit:[],dark:[]}))
 // One house front, about as deep as a bookshelf. `g` turns the gable to the square, `n` is how many windows across.
 function house(row,x,w,h,c,roof,{g=0,n=2,door=0,colour=C.teal,awning,mark,shut}){
  const p=row.g,trim=c===CREAM?C.wood:CREAM,edge=(cx,cy,ww,hh,t=trim)=>{for(const s of [-1,1]){box(p,t,cx,cy+s*hh/2,.03,ww+.1,.05,.08);box(p,t,cx+s*ww/2,cy,.03,.05,hh,.08)}}
  box(p,c,x,h/2,-.42,w,h,.84);box(p,0x9a94a0,x,.11,0,w+.02,.22,.07);box(p,trim,x,h-.03,.02,w+.04,.1,.1);box(p,trim,x,1.62,.01,w,.06,.06)
  // The roof is laid in courses, so its edge steps down like tiles.
  const rise=g?w*.56:.62,run=g?w/2:.42,tilt=Math.atan2(rise,run),L=Math.hypot(rise,run)+.14
  const prism=new T.ExtrudeGeometry(new T.Shape([[-run,0],[run,0],[0,rise]].map(q=>new T.Vector2(...q))),{depth:g?.84:w,bevelEnabled:false})
  if(g)mesh(p,prism,c,x,h,-.84);else mesh(p,prism,c,x-w/2,h,-.42).rotation.y=pi/2
  for(const s of [-1,1])for(let i=0;i<4;i++){
   const u=(i+.5)/4*L,o=.05-i*.008,m=g?box(p,roof[(i+s+4)%4],x+s*(u*cos(tilt)+o*sin(tilt)),h+rise-u*sin(tilt)+o*cos(tilt),-.4,L/4+.05,.09,1.04):box(p,roof[(i+s+4)%4],x,h+rise-u*sin(tilt)+o*cos(tilt),-.42+s*(u*cos(tilt)+o*sin(tilt)),w+.12,.09,L/4+.05)
   if(g)m.rotation.z=-s*(tilt-.05);else m.rotation.x=s*(tilt-.05)
  }
  g?box(p,roof[2],x,h+rise+.07,-.4,.16,.1,1.06):box(p,roof[2],x,h+rise+.07,-.42,w+.14,.1,.16)
  const chimney=x+w*.28;if(!g){box(p,shingle[1],chimney,h+rise+.05,-.6,.26,.7,.26);box(p,CREAM,chimney,h+rise+.42,-.6,.34,.08,.34)}
  const window=(cx,cy,ww=.32,hh=.46)=>{
   (k.rand()<.62?row.lit:row.dark).push([cx,cy,.045,ww,hh]);edge(cx,cy,ww,hh);box(p,trim,cx,cy,.05,.025,hh,.02);box(p,trim,cx,cy+.02,.05,ww,.025,.02)
   if(shut)for(const s of [-1,1])box(p,shut,cx+s*(ww/2+.11),cy,.03,.13,hh+.06,.05)
   // On the sill: nothing, flowers of one colour, something that trails, or two pots.
   const sill=cy>1.7&&[0,1,2,0,0,0,3,0,1][sills++%9],y=cy-hh/2;if(!sill)return
   box(p,[C.wood,C.navy,trim][sill-1],cx,sill>2?y-.05:y-.1,.1,ww+.12,sill>2?.04:.12,.14)
   if(sill>2)for(const s of [-1,1]){cyl(p,0xc0623f,cx+s*.1,y+.02,.11,.065,.11,.045,8);ball(p,s>0?LEAF:0xf6776b,cx+s*.1,y+.12,.11,.08)}
   else for(let i=0;i<5;i++)ball(p,sill>1?[LEAF,0x7fb04f][i%2]:i%2?LEAF:[0xf6776b,0xffdc61,CREAM][sills%3],cx+(i-2)*.09,y-.02-(sill>1&&i%3*.09),.13,.075)
  }
  for(let i=0;i<n;i++)window(x+(i-(n-1)/2)*w/(n+.25),2.06+(h>2.7?.1:0))
  if(g){const r=Math.min(.17,w*.12);row.lit.push([x,h+rise*.34,.045,r*1.5,r*1.7]);edge(x,h+rise*.34,r*1.5,r*1.7)}
  // Ground floor: a door, and a window or a shop beside it.
  const d=x+door*(w/2-.36);box(p,trim,d,.72,.02,.56,1.44,.1);box(p,colour,d,.69,.06,.44,1.32,.06);row.lit.push([d,1.12,.095,.26,.24]);ball(p,C.gold,d+.14,.62,.11,.03);box(p,0xb9b2ae,d,.05,.12,.62,.1,.26);box(p,C.light,d,1.53,.12,.1,.12,.1);box(p,C.navy,d,1.61,.1,.14,.04,.16)
  const wide=w-.95;if(door){const cx=x-door*(w/2-.12-wide/2-.04);window(cx,.82,wide,.62)
   if(awning)for(let i=0;i<5;i++){const m=box(p,i%2?CREAM:awning,cx+(i-2)*(wide+.16)/5,1.36,.26,(wide+.16)/5,.04,.5);m.rotation.x=.55}}
  if(mark){const X=x+door*w*.3;rod(p,C.navy,[X,1.72,.05],[X,1.72,.62],.025);const s=group(p,X,1.44,.42,pi/2);disk(s,C.gold,0,0,0,.24,.06);for(const a of [0,pi]){const f=group(s,0,0,0,a);dimmed.push(art(f,0,0,.04,.42,.42,c=>{fill(c,'#fbf1d8');mark(c)},false,true).material)}}
 }
 let sills=0;const dimmed=[],loafSign=c=>sign(c,'loaf',50,50,62,ink,'#fbf1d8'),anchorSign=c=>sign(c,'anchor',50,50,62,ink,'#fbf1d8'),post=c=>{c.fillStyle=ink;c.fillRect(22,32,56,38);line(c,'#fbf1d8',4,22,33,50,55,78,33)}
 const [north,west,south,east]=rows
 house(north,-3.48,1.56,2.5,CORAL,slates,{door:-1})
 house(north,.73,1.62,2.72,C.teal,tiles,{g:1,n:2,door:1,colour:C.wood,awning:C.red,mark:loafSign})
 house(north,2.22,1.32,2.4,CREAM,tiles,{door:-1,shut:C.teal})
 house(north,3.58,1.36,2.9,0x4a7aa0,shingle,{g:1,n:2,door:1,colour:C.red})
 house(west,2.68,1.5,2.8,0xdda550,slates,{g:1,door:1,colour:C.navy})
 house(west,-.12,1.5,2.42,ROSE,tiles,{door:1,shut:C.navy})
 house(west,-1.72,1.62,2.6,C.blue,shingle,{g:1,door:-1,colour:C.red,mark:post})
 house(west,-3.02,.92,3.05,0x7fb3ab,tiles,{g:1,n:1,colour:C.wood})
 house(south,-3.35,1.8,2.5,0xb0483a,slates,{door:1})
 house(south,-1.68,1.48,2.8,0x7fb3ab,tiles,{g:1,door:-1,colour:C.wood})
 house(south,-.2,1.42,2.4,CREAM,shingle,{door:1,awning:C.teal,shut:C.blue})
 house(south,1.3,1.5,2.75,0xdda550,slates,{g:1,door:-1,colour:C.navy})
 house(south,3.15,2.1,2.5,C.teal,tiles,{n:3,door:-1,colour:C.wood})
 house(east,-2.62,1.62,2.72,ROSE,slates,{g:1,door:-1})
 house(east,.12,1.58,2.45,0x4a7aa0,tiles,{door:-1,colour:C.red,mark:anchorSign})
 house(east,1.66,1.42,2.85,CREAM,slates,{g:1,door:1,shut:C.red})
 house(east,2.92,1,2.5,CORAL,shingle,{g:1,n:1})
 // A weather vane, seen from every side but never two at once. A tap sends it round.
 for(const [p,x] of [[north.g,.73],[south.g,-1.68]]){
  const g=can(group(p,x,3.62,-.4),'metal',0,'The weather vane is a sheep with a bell on. It says the wind is coming from the bakery.');g.rotation.x=-pi/2;g.userData.poke.step=2.2
  rod(g,C.navy,[0,0,0],[0,0,.62],.022);rod(g,C.gold,[-.34,0,.44],[.3,0,.44],.02);cyl(g,C.gold,.36,0,.44,.1,.03,.1,3).rotation.z=-pi/2;box(g,C.gold,-.34,0,.44,.12,.03,.14)
  ball(g,CREAM,0,0,.68,.19,.07,.13);ball(g,C.navy,.2,0,.76,.075,.05,.06);ball(g,C.gold,.2,0,.64,.035);for(const s of [-1,1])box(g,C.navy,s*.09,0,.54,.03,.03,.16)
 }
 // Two gardens squeezed in between the houses.
 for(const [row,x,w] of [[west,1.28,1.2],[east,-1.24,1.12]]){
  const p=can(group(row.g,x),'leaf',.02,'Somebody has kept this watered for seven years.');box(p,0x9a94a0,0,.3,-.06,w,.6,.16);box(p,CREAM,0,.62,-.06,w+.02,.07,.22);box(p,LEAF,0,.2,-.5,w,.4,.7);cyl(p,C.wood,0,1.1,-.5,.09,1.7,.13,8)
  for(const [a,b,d,r,c] of [[0,2.35,-.5,.62,0x3f7d45],[-.3,1.95,-.3,.42,LEAF],[.32,2,-.42,.44,0x4d8c48],[.06,2.72,-.42,.4,0x7fb04f]])ball(p,c,a,b,d,r,r*.95,r*.9)
  for(let i=0;i<6;i++)ball(p,[0xf6776b,0xffdc61,CREAM][i%3],(i-2.5)*w/6.5,.72,-.04,.07)
 }

 for(const r of rows)for(const s of [-1,1]){
  const w=group(r.g,s*(r===north||r===south?4.262:3.482),0,-.42,s*pi/2);box(w,CREAM,0,1.95,.02,.42,.58,.05);box(w,0x6f90a8,0,1.95,.04,.32,.48,.04);box(w,CREAM,0,1.95,.06,.32,.03,.02);box(w,CREAM,0,1.95,.06,.03,.48,.02);box(w,C.wood,0,1.6,.08,.5,.12,.16)
  for(let i=0;i<11;i++)ball(w,[0x3f7d45,LEAF,0x7fb04f][i%3],(i%2-.5)*.34+(i%3-1)*.1,i<4?1.7:.18+(i-4)*.2,.05,.15,.14,.06)
 }
 for(const r of rows){panes(r.g,r.lit,lit);panes(r.g,r.dark,unlit)}

 // The clock tower, seen from the front at last.
 const tower=can(group(north.g,-1.4,0,0),'horn',0,D=>D.calendar?'It is telling the right time. You can check.':D.lanterns?'Ten to seven. It has made up the whole afternoon in one go.':'Twelve o’clock. It has been twelve o’clock since Saturday night.')
 box(tower,SAND,0,1.05,-.4,2.6,2.1,1.1);box(tower,0x9a94a0,0,.12,-.4,2.68,.24,1.18);box(tower,C.navy,0,2.16,-.4,2.76,.14,1.24);box(tower,C.gold,0,2.07,-.4,2.68,.05,1.16)
 box(tower,SAND,0,3.08,-.45,1.66,1.76,.95);for(const x of [-.8,.8])for(const z of [0,-.9])box(tower,C.navy,x,3.08,z,.16,1.76,.12)
 const top=group(tower,0,-.36,0)
 box(top,C.navy,0,4.36,-.45,1.92,.14,1.2);box(top,C.gold,0,4.27,-.45,1.84,.05,1.12)
 for(const x of [-.62,.62])for(const z of [0,-.9])box(top,C.navy,x,4.66,z,.14,.5,.14);cyl(top,C.gold,0,4.68,-.45,.14,.36,.3,12);ball(top,C.navy,0,4.48,-.45,.07)
 box(top,C.gold,0,4.93,-.45,1.6,.07,1.2);const spire=group(top,0,5.4,-.45);spire.scale.z=.77;cyl(spire,SLATE,0,0,0,.04,.9,1.2,4).rotation.y=pi/4;ball(top,C.gold,0,5.85,-.45,.09);rod(top,C.gold,[0,5.8,-.45],[0,6.12,-.45],.025)
 // The great brass ear stands clear of the roof. Its pipe goes in beside the bell.
 const out=group(top,-1.25,5.3,.35);out.quaternion.setFromUnitVectors(V(0,1,0),V(-.5,.3,.8).normalize());out.scale.setScalar(.62);horn(out);ball(top,C.navy,-.87,5.08,-.26,.13)
 mesh(top,new T.TubeGeometry(new T.CatmullRomCurve3([V(-.4,4.4,-.3),V(-.55,4.62,-.35),V(-.9,4.7,-.48),V(-.97,4.9,-.44),V(-.87,5.08,-.26)]),16,.085,8),C.gold,0,0,0)
 const clock=group(tower,0,3.09,.03);disk(clock,C.navy,0,0,.02,.8,.1);disk(clock,C.gold,0,0,.05,.74,.1);art(clock,0,0,.11,1.34,1.34,face(false),false,true)
 const frontHands=[pointer(clock,C.navy,.36,.06,.13),pointer(clock,C.navy,.54,.04,.15)]
 const gate=group(tower,-.88,0,.16,0,'to'+CLOCKWORKS);box(gate,C.navy,0,.76,0,.74,1.52,.08);disk(gate,C.navy,0,1.5,0,.37,.08);box(gate,0xb9b2ae,0,.05,.1,.86,.1,.34)
 const door=keep(group(gate,-.28,.1,.1));box(door,C.teal,.28,.67,0,.56,1.34,.06);disk(door,C.teal,.28,1.34,0,.28,.06);for(const y of [.35,1.05])box(door,C.gold,.28,y,.035,.54,.05,.02);ball(door,C.gold,.46,.65,.06,.04);k.doors?.push({leaf:door,to:CLOCKWORKS,turn:-1.2,arch:true})

 // The town calendar at the foot of it. TODAY IS, and then three windows that turn.
 const cal=group(tower,.36,0,.15,0,'calendar')
 box(cal,C.gold,-.12,1.06,.01,1.48,1.82,.06);box(cal,C.navy,-.12,1.06,.03,1.4,1.74,.06);plate(cal,'TODAY IS',-.12,1.77,.065,1.02,.22,false,'#ffdf92','#1c3650')
 const flaps=count(3,w=>{
  const y=1.42-w*.42,frame=parts(cal,'calendar',w*2+1,-.12,y,.08);for(const s of [-1,1]){box(frame,C.gold,0,s*.17,0,.8,.045,.1);box(frame,C.gold,s*.385,0,0,.045,.34,.1)}
  const g=keep(group(frame));box(g,C.cream,0,0,0,.71,.28,.05)
  for(const s of [0,1]){const a=parts(cal,'calendar',w*2+s,s?.42:-.66,y,.07);arrow(a,s,.135);hits.push([a,s?.03:-.03,0,.1,.36,.4,.03])}
  // Two sides to each one. The hidden side gets the next word, then it turns round.
  return {g,at:0,sides:[0,1].map(i=>{const m=keep(new T.Mesh(new T.PlaneGeometry(.68,.26),new T.MeshBasicMaterial)),f=group(g);f.rotation.x=i*pi;m.position.z=.027;f.add(m);dimmed.push(m.material);return m})}
 })
 const write=(m,text)=>{m.material.map?.dispose();m.material.map=paint(c=>{fill(c,'#fbf1d8');if(text)label(c,text,50,54,text.length<3?82:text.length>8?46:52,ink)},2.6);m.material.needsUpdate=true}
 const handle=parts(cal,'calendar',HANDLE,.78,.86,.04);box(handle,C.gold,0,0,0,.24,.62,.06);box(handle,C.dark,0,.02,.02,.08,.5,.04);hits.push([handle,0,.12,.24,.42,.95,.1])
 const bar=keep(group(handle,0,-.12,.02));rod(bar,C.steel,[0,0,0],[0,.4,.16],.035);ball(bar,C.red,0,.44,.18,.09)
 const nail=group(cal,.78,1.55,.03);dimmed.push(art(nail,0,0,.02,.28,.38,c=>{fill(c,'#fffaf0');line(c,'#d9cdb4',2,0,12,100,12)}).material);nail.children[0].rotation.z=-.06;ball(nail,C.gold,0,.16,.03,.02)

 // Everything that has to step aside when you look at the calendar or the notice board.
 const yard=keep(group(square))
 // Nine posts. The number on top is how many strings each one holds.
 // It is dark until the post is full, red when it has too many, and grey when it is full and no power gets to it.
 const digits={},digit=(state,n)=>digits[state+'/'+n]??=paint(c=>{fill(c,['#1c3650','#ffdf92','#b94024','#6d7780'][state]);label(c,n,50,55,74,['#ffedbe','#1c3650','#ffedbe','#c4ccd2'][state])})
 const caps=posts.map(([,,n],i)=>{
  const [x,z]=at(i),q=parts(i<3?square:yard,'lanterns',i,x,TOP,z),p=group(q,0,-TOP,0);if(i===5||i>6)keep(q)
  cyl(p,C.navy,0,.11,0,.13,.2,.2,10);cyl(p,C.gold,0,.25,0,.1,.06,.12,10);cyl(p,C.navy,0,1.5,0,.045,2.8,.065,10);cyl(p,C.gold,0,2.72,0,.075,.06,.055,10)
  const g=keep(group(p,0,TOP,0)),reach=group(q);cyl(g,C.gold,0,-.02,0,.4,.07,.3,24);cyl(g,C.navy,0,.03,0,.36,.07,.36,24)
  const f=mesh(g,new T.CircleGeometry(.345,40),digit(0,n),0,.07,0);f.rotation.x=-pi/2;hits.push([reach,0,-.02,0,.98,.34,.98]);return {q,g,f,reach}
 })
 // Two possible strings between every pair of posts in line. Each hangs from its own axis, so it can swing.
 const glowing=new T.MeshBasicMaterial({vertexColors:true}),lamps3=[]
 const strands=[],strings=spans.map(([p,q],k)=>{
  const [x,z]=at(p),[u,v]=at(q),len=Math.hypot(u-x,v-z),n=Math.round(len/.46),sag=.1+len*.085,drop=t=>-sag*(1-(2*t-1)**2),strand=keep(parts(square,'lanterns',posts.length+k,(x+u)/2,TOP-.4,(z+v)/2))
  strands.push(strand);hits.push([strand,0,0,0,...u>x?[len-1,.5,.4]:[.4,.5,len-1]])
  return [0,1].map(side=>{
   const g=keep(group(square,(x+u)/2,TOP-.16,(z+v)/2,u>x?0:-pi/2)),inner=keep(group(g));g.rotation.order='YXZ'
   for(let j=0;j<n*2;j++){const a=j/n/2,b=(j+1)/n/2;rod(g,C.navy,[(a-.5)*len,drop(a),0],[(b-.5)*len,drop(b),0],.016)}
   for(let j=0;j<n-side;j++){const t=(j+.5+side/2)/n,X=(t-.5)*len,Y=drop(t)-.17;ball(inner,[0xffd36e,0xf08360,0xfff0c8][(j+side*2+p)%3],X,Y,0,.125,.14,.125);cyl(g,C.navy,X,Y+.14,0,.05,.06,.05,6);lamps3.push([g,X,Y])}
   g.visible=false;return {g,inner,len}
  })
 })

 const lead=keep(group(square)),rope=keep(group(lead)),wire=keep(box(rope,C.navy,0,0,0,1,.035,.035)),anchor=V(),aimed=V(1,0,0)
 ball(lead,0xffd36e,0,-.04,0,.17,.19,.17);cyl(lead,C.gold,0,.14,0,.06,.09,.09,8)
 const paid=count(12,i=>{const g=keep(group(rope,(i+1)*.46));ball(g,[0xf08360,0xfff0c8,0xffd36e][i%3],0,-.17,0,.125,.14,.125);cyl(g,C.navy,0,-.03,0,.05,.06,.05,6);return g})
 lead.visible=false;lead.updateMatrixWorld=function(force){
  const v=anchor.clone().sub(this.position),len=v.length();rope.quaternion.setFromUnitVectors(aimed,len?v.divideScalar(len):aimed)
  wire.position.x=len/2;wire.scale.x=len;paid.forEach((g,i)=>g.visible=(i+1.3)*.46<len);T.Object3D.prototype.updateMatrixWorld.call(this,force)
 }

 // One long table with a white cloth, and far too much bread.
 const feast=group(yard,0,0,0,0,'longtable'),D0=.56
 for(const x of [-1.62,1.62])for(const z of [-.36,.36])box(feast,C.oak,x,.24,z,.1,.48,.1)
 box(feast,0xfff8ea,0,D0,0,3.6,.05,.98);box(feast,0xf6ecd8,0,D0-.13,0,3.63,.24,1.01);box(feast,C.red,0,D0-.215,0,3.64,.025,1.02)
 const crust=[0xc98744,0xb97436,0xd99d55]
 const loaf=(p,x,y,z,a,l=.2,c=0)=>{const g=group(p,x,y,z,a);ball(g,crust[c%3],0,0,0,l,.095,.105);for(let i=-1;i<2;i++)box(g,0xf0cf94,i*l*.45,.085,0,.028,.03,.12).rotation.y=.5}
 const cob=(p,x,y,z,r=.16,c=1)=>{ball(p,crust[c%3],x,y,z,r,r*.66,r);for(const a of [.4,2])box(p,0xf0cf94,x,y+r*.62,z,r*1.1,.025,.03).rotation.y=a}
 const stick=(p,x,y,z,a,l=.62)=>{const g=group(p,x,y,z,a),m=cyl(g,crust[2],0,0,0,.055,l,.055,8);m.rotation.z=pi/2;for(const s of [-1,1])ball(g,crust[2],s*l/2,0,0,.07,.055,.055);for(let i=-2;i<3;i++)box(g,0xf0cf94,i*l*.17,.05,0,.03,.02,.07).rotation.y=.5}
 const T0=D0+.025
 // The big heap in the middle, then whatever fits round it.
 for(const [x,z,r] of [[-.28,-.06,.19],[.05,.08,.2],[.34,-.08,.18],[-.1,-.2,.17],[.2,.2,.16]])cob(feast,x,T0+.12,z,r,Math.round(r*100))
 for(const [x,z,a] of [[-.12,.02,.5],[.2,0,-.4],[.05,-.12,1.3]])loaf(feast,x,T0+.31,z,a,.22,Math.round(a*3+4))
 loaf(feast,.04,T0+.46,-.02,.2,.2,2)
 for(const [x,z,a] of [[-.95,-.05,.3],[-.92,.09,.12],[.98,.02,-.35],[1.0,-.13,-.1]])stick(feast,x,T0+.06,z,a)
 for(const [x,z,a,c] of [[-1.36,.05,1.2,0],[1.45,.03,.9,1],[.68,.06,1.1,2],[-.62,-.02,1.4,1]])loaf(feast,x,T0+.095,z,a,.19,c)
 const plateAt=(p,x,z,y=T0)=>{cyl(p,0xfffdf6,x,y+.015,z,.155,.03,.1,20);cyl(p,0x6f97b8,x,y+.029,z,.13,.006,.13,20);cyl(p,0xfffdf6,x,y+.032,z,.11,.006,.11,20)}
 const mug=(p,x,z,c)=>{cyl(p,c,x,T0+.07,z,.05,.13,.045,10);cyl(p,0x6b4030,x,T0+.13,z,.04,.012,.04,10)}
 const northX=[-.42,.38,1.18],southX=[-.45,.35,1.15],YOURS=-1.25
 northX.forEach((x,i)=>{plateAt(feast,x,-.34);mug(feast,x+.23,-.36,[C.teal,C.red,C.blue][i])});[YOURS,...southX].forEach((x,i)=>{if(i!==1)plateAt(feast,x,.34);mug(feast,x-.23,.36,[C.red,0xdda550,C.teal,C.red][i])});plateAt(feast,1.62,.0)
 // Jam, a jug, a teapot and two candles.
 cyl(feast,C.blue,-.94,T0+.14,-.3,.07,.26,.1,12);cyl(feast,CREAM,-.94,T0+.275,-.3,.06,.01,.06,12);ball(feast,C.red,-1.3,T0+.11,-.27,.13,.11,.12);rod(feast,C.red,[-1.2,T0+.1,-.27],[-1.06,T0+.19,-.27],.025);ball(feast,C.gold,-1.3,T0+.23,-.27,.03)
 for(const [x,z,c] of [[.62,.36,0xa8324a],[.76,.28,0xe08a3a],[.86,-.32,0xa8324a]]){cyl(feast,c,x,T0+.06,z,.055,.1,.055,10);cyl(feast,CREAM,x,T0+.12,z,.06,.03,.06,10)}
 const CANDLES=[[-.73,-.27],[.9,.18]],flames=CANDLES.map(([x,z])=>{cyl(feast,C.gold,x,T0+.03,z,.05,.05,.08,10);cyl(feast,0xfffdf6,x,T0+.16,z,.028,.24,.03,8);const f=keep(ball(feast,0xffc65c,x,T0+.33,z,.03,.06,.03));return f})
 const butter=keep(group(feast,-.86,T0,.3,.2));box(butter,0x6f97b8,0,.015,0,.3,.03,.2);box(butter,0xffe07a,-.02,.065,0,.19,.08,.1);box(butter,C.steel,.12,.045,0,.02,.015,.18)
 const wrenPlate=mend(keep(group(feast,-1.62,T0,0)),'plate');plateAt(wrenPlate,0,0,0);cob(wrenPlate,0,.075,0,.085,2);box(wrenPlate,0xffe07a,0,.135,0,.06,.025,.05)
 // Mica has the smallest plate there is. When they go, the napkin is left on it. The plate and the chair both know.
 const unless=words=>()=>napkin.visible?'Mica has gone back to the postbox. They have folded the napkin into an envelope. It says Wren on it.':words
 const place=can(group(yard,southX[0],T0,.34),'plates',.02,unless('It is the smallest plate anybody had.'));cyl(place,0xfffdf6,0,.012,0,.09,.024,.06,16);cyl(place,C.gold,0,.026,0,.07,.004,.07,16)
 const napkin=keep(group(place,0,.04,0,.3));box(napkin,0xfffdf6,0,0,0,.17,.02,.11);for(const j of [-1,1])box(napkin,0x9fb6c8,j*.04,.011,-.018,.1,.006,.012).rotation.y=j*.6

 // No two chairs match.
 const lent='It has come out of somebody’s kitchen.'
 const chair=(x,z,a,c,kind=0,name='',words=x===southX[0]?unless(lent):lent)=>{
  const g=can(group(yard,x,0,z,a,name),'wood',.05,words);box(g,c,0,.33,0,.46,.06,.42);for(const i of [-.19,.19])for(const j of [-.17,.17])box(g,c,i,.16,j,.05,.32,.05)
  if(kind===0){for(const i of [-.19,.19])box(g,c,i,.6,-.19,.05,.52,.05);for(const y of [.56,.76])box(g,c,0,y,-.19,.4,.1,.035)}
  if(kind===1){box(g,c,0,.6,-.19,.44,.44,.05);disk(g,CREAM,0,.62,-.16,.07,.03)}
  if(kind===2){for(let i=-1;i<2;i++)box(g,c,i*.14,.54,-.19,.045,.4,.045);const t=cyl(g,c,0,.76,-.19,.23,.05,.23,16);t.rotation.x=pi/2;t.scale.z=.6}
  return g
 }
 northX.forEach((x,i)=>chair(x,-.84,[.06,-.05,-.08][i],[C.red,C.oak,C.navy][i],[2,0,0][i]));southX.forEach((x,i)=>chair(x,.84,pi+[-.05,.04,.06][i],[C.wood,0x7fb3ab,0xdda550][i],[2,1,1][i]))
 const high=chair(2.16,0,-pi/2,C.teal,0,'','Two books on a chair. It is for somebody small.');for(const [y,c] of [[.41,C.red],[.5,C.blue]])box(high,c,0,y,.02,.36,.08,.32)
 // Your chair. It has been turned round for you, and the orange case from seat five is keeping it.
 const mine=chair(YOURS,.98,1.1,0xfffaf0,0,'yourchair');const seat=keep(group(mine,0,.36,.02));box(seat,k.luggage[4],0,.17,0,.42,.32,.2);box(seat,C.gold,0,.18,.105,.08,.09,.02);box(seat,C.gold,0,.35,0,.14,.03,.03)
 // The empty one, with arms and a cushion.
 const wren=group(yard,-2.2,0,0,pi/2,'emptychair')
 box(wren,C.oak,0,.34,0,.6,.08,.52);box(wren,C.blue,0,.42,.02,.5,.09,.44);for(const x of [-.27,.27]){for(const z of [-.22,.22])box(wren,C.oak,x,.16,z,.07,.34,.07);box(wren,C.oak,x,.82,-.23,.07,.96,.07);box(wren,C.oak,x,.64,0,.08,.06,.5);box(wren,C.oak,x,.5,.21,.06,.26,.06);ball(wren,C.gold,x,1.33,-.23,.055)}
 box(wren,C.oak,0,1.16,-.23,.5,.16,.06);for(let i=-1;i<2;i++)box(wren,C.oak,i*.15,.78,-.23,.07,.62,.04)

 // Somebody has brought more bread.
 const cart=can(group(yard,-2.1,0,1.85,pi-.3),'wood',.01,D=>D.calendar?'There was more of this before supper.':'This is the bread that didn’t fit on the table.');box(cart,C.teal,0,.5,0,1.06,.34,.66);box(cart,C.gold,0,.68,0,1.12,.05,.72);for(const s of [-1,1]){disk(cart,C.navy,.12,.3,s*.4,.3,.05);disk(cart,C.gold,.12,.3,s*.42,.24,.03);disk(cart,C.navy,.12,.3,s*.43,.07,.05);rod(cart,C.wood,[-.5,.55,s*.24],[-1.02,.72,s*.24],.03)}rod(cart,C.wood,[-1.02,.72,-.26],[-1.02,.72,.26],.03);box(cart,C.navy,-.4,.16,0,.06,.32,.06)
 const heap=group(cart);for(let i=0;i<9;i++){const x=(i%3-1)*.32,z=(Math.floor(i/3)-1)*.2;i%4?cob(heap,x,.8,z,.15,i):loaf(heap,x,.8,z,i,.17,i)}for(let i=0;i<4;i++)loaf(heap,(i%2-.5)*.36,.95,(i>1?.12:-.12),i*.8,.18,i+1);cob(heap,0,1.07,0,.16,2);for(const [x,a] of [[.42,1.1],[.5,1.5]])stick(heap,x,.98,-.05,a,.7)
 // A step ladder and a crate for the lanterns, by the last post.
 const steps=group(yard,1.95,0,-1.95,-.5,'lanterns');for(const s of [-1,1]){rod(steps,C.oak,[s*.26,0,.34],[s*.17,1.5,0],.035);rod(steps,C.wood,[s*.24,0,-.36],[s*.17,1.5,0],.03)}for(let i=0;i<4;i++)box(steps,C.oak,0,.3+i*.34,.27-i*.078,.5-i*.035,.05,.17);box(steps,C.red,0,1.53,0,.42,.06,.24)
 const crate=group(yard,1.02,0,-1.95,.2,'lanterns');box(crate,C.wood,0,.06,0,.8,.1,.6);for(const s of [-1,1]){box(crate,C.oak,0,.26,s*.28,.8,.34,.05);box(crate,C.oak,s*.38,.26,0,.05,.34,.6)}
 const spare=keep(group(crate));for(let i=0;i<9;i++){const x=(i%3-1)*.23,z=(Math.floor(i/3)-1)*.17;ball(spare,[0xffd36e,0xf08360,0xfff0c8][i%3],x,.42+(i%2)*.05,z,.125,.14,.125)}
 // The notice board.
 const board=group(square,-3.12,0,1.42,1.18,'bill');for(const x of [-.5,.5]){box(board,C.navy,x,.8,0,.09,1.6,.09);ball(board,C.gold,x,1.64,0,.065)}box(board,C.wood,0,1.08,0,1.16,.86,.07);box(board,C.navy,0,1.56,0,1.3,.07,.22);dimmed.push(art(board,0,1.08,.045,.7,.76,c=>{fill(c,'#f8ecd0');label(c,'TOWN MEETING',50,12,11,'#a2402c');line(c,'#a2402c',1,14,20,86,20);['1. The bridge.','2. The clock.','3. Any other','business.'].forEach((t,i)=>label(c,t,48,29+i*8.6,9,ink));for(let i=0;i<9;i++)line(c,'#8d929c',.8,9+(i*7)%5,65+i*3.7,70+(i*17)%22,65+i*3.7+(i%2?-.8:.6))}).material)
 ball(board,C.red,0,1.42,.06,.025)
 // The back of it is where Nils puts his.
 const back=art(board,.06,1.1,-.045,.56,.62,c=>{fill(c,'#fffaf0');['LOST','One key.','One hammer.','Nils'].forEach((t,i)=>label(c,t,50,20+i*21,i?14:22,i?ink:'#a2402c'))});back.rotation.set(0,pi,.05);dimmed.push(back.material)

 // Everyone. They stand about until there is something to sit down for. Nobody sits beside the empty chair but you.
 const guests={},guest=(name,g,before,after)=>{keep(g);g.name='sq'+name;guests[name]={g,before,after};return g}
 friends.forEach((n,i)=>guest(n,friend(square,n,0,0,0),[[-.85,2.28,.3],[.12,-1.62,-.2],[-.95,-1.75,.3],[2.45,-1.3,.35]][i],[[northX[1],-.76,-.1],[northX[0],-.76,-.35],[southX[1],.76,pi+.12],[northX[2],-.76,.5]][i]))
 // Wilf takes his coat off for supper. Once nobody is reading about him he shuts his eyes and keeps hold of a roll.
 const roll=keep(group(guests.Wilf.g));cob(roll,-.2,.83,.25,.1,2);ball(roll,0xe9b48c,-.22,.75,.2,.07)
 const [body,,...bits]=guests.Wilf.g.children,blues=[body,bits[1],bits[3]].map(keep),lids=[bits[0],bits[2]].map(keep),PEG=[-.35,-2.4,pi]
 guest('Ines',friend(square,'Ines',0,0,0),[1.75,1.85,.25],[southX[2],.76,pi-.3]);guest('Otto',friend(square,'Otto',0,0,0),[1.15,2.25,-.75],[2.12,0,-pi/2])
 let scene=square;while(scene.parent)scene=scene.parent
 const bird=scene.getObjectByName('bird'),finch=bird.clone(true);finch.remove(...finch.children.filter(o=>o.material?.vertexColors));square.add(finch);finch.scale.setScalar(.64);finch.userData.own=true;k.people?.push(finch);guest('Mica',finch,[.45,2.15,.45],[southX[0],.8,pi])
 // The blue feather is only there if it has been earned.
 const [plume,earned]=[finch,bird].map(g=>g.children.find(o=>o.userData.mend==='feather'));if(plume)keep(plume)
 const bag=can(group(yard,2.2,0,1.2,-.3),'cloth',.02,D=>D.calendar?'Ines has undone the straps.':'Ines has not unpacked. She has not said she won’t.');box(bag,0x9a6a3c,0,.27,0,.56,.46,.24);for(const x of [-.16,.16])box(bag,C.dark,x,.27,0,.05,.48,.26);box(bag,C.gold,0,.52,0,.2,.05,.04)
 // Wilf's coat, once he has hung it on the handle. It hangs from the knob by its collar, flat and empty.
 const coat=mend(keep(group(handle,0,.2,.17)),'coat'),cut=(c,list,z,d)=>mesh(coat,new T.ExtrudeGeometry(new T.Shape(list.map(q=>new T.Vector2(...q))),{depth:d,bevelEnabled:false}),c,0,0,z)
 cut(k.luggage[0],[[0,.05],[.06,0],[.17,-.16],[.15,-.4],[.2,-.78],[-.2,-.78],[-.15,-.4],[-.17,-.16],[-.06,0]],0,.05);cut(0x244a63,[[-.05,0],[.05,0],[.012,-.3],[.012,-.76],[-.012,-.76],[-.012,-.3]],.05,.01)
 for(const j of [-1,1]){const sleeve=box(coat,0x4a80a0,j*.185,-.4,.045,.085,.52,.045);sleeve.rotation.z=j*.05;for(const y of [-.36,-.5])ball(coat,C.gold,j*.05,y,.055,.014)}

 // Light from the lanterns: five lamps the scene can feel, and a soft halo round each one you can see.
 const glows=[[0,2.3,0,9],[-2.3,2.4,-2.1,6],[2.2,2.4,-1.9,6],[-2.3,2.4,1.7,6],[2.1,2.4,2,6]].map(([x,y,z,power])=>{const l=new T.PointLight(0xffb662,0,0,1.8);l.position.set(x,y,z);square.add(l);l.power0=power;return l})
 // A halo is one point for every lantern on a string, sized by hand because this camera has no distance.
 const haloMap=paint(c=>{const g=c.createRadialGradient(50,50,0,50,50,50);g.addColorStop(0,'#ffecbd80');g.addColorStop(.25,'#ffdda029');g.addColorStop(1,'#ffd59800');fill(c,g)})
 const halo=(p,list,size)=>{
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(list.flat(),3))
  const m=new T.Points(g,new T.PointsMaterial({map:haloMap,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:0xffffff,size}));m.raycast=()=>{};m.visible=false;p.add(m);return m
 }
 strings.forEach((pair,n)=>pair.forEach((s,side)=>{s.g.traverse(o=>{o.raycast=()=>{}});if(lanternAnswer[n]>side)s.halo=mend(halo(s.g,lamps3.filter(l=>l[0]===s.g).map(([,x,y])=>[x,y,0]),1),'lanterns')}))
 // The cabinet keeps a light on once it is open.
 const within=mend(halo(spin,[[0,.1,0]],3.2),'open cabinet')
 const sparks=[halo(feast,CANDLES.map(([x,z])=>[x,.93,z]),.8),shine(clock,new T.PlaneGeometry(4.6,4.6),{map:haloMap})];sparks[1].position.z=.104
 // A few stars, kept in front of the camera and behind everything else.
 const stars=[.05,.08].map(size=>{
  const m=halo(square,count(44,()=>[k.rand()*4.4-2.2,k.rand()*1.05-.05,-60]),1);m.frustumCulled=false
  m.onBeforeRender=(r,_,cam,_g,mat)=>{mat.size=size*(cam.top-cam.bottom)/9;m.matrixWorld.copy(cam.matrixWorld).scale(V(cam.top,cam.top,1))};return m
 })

 k.batch(T,[works,...k.walls(works),loft,crowd,square,...moving.filter(g=>g.isGroup)],moving)
 // Larger, unseen shapes that catch taps.
 for(const [g,...at] of hits)box(g,C.gold,...at).layers.set(1)
 const paper=strings.map(pair=>pair.map(s=>s.inner.children.findLast(o=>o.material.vertexColors))),plain=paper[0][0].material

 // ── What can be looked at, and from where ──────────────────────────
 const spots=[],targets={},tags={}
 const look=(o,id,x,y,z,yaw,tilt,width,up=.9)=>{spots.push([tags[id]=group(o,x,y+up,z),id,0,0,0]);targets[id]=[o,x,y,z,yaw,tilt,width]}
 look(engine,'drum',0,1.9,0,.5,.3,4.8,2.6);look(table0,'drumplate',0,.46,1.06,.45,.1,2.6,.1);look(ear,'ear',.3,-.4,.3,.36,.1,3.8,1);look(cabinet,'keys',0,-.1,0,.75,.2,3.4,1.2);look(cabinet,'highcabinet',0,-.1,0,.75,.1,3.6,1.2)
 look(glass,'glassdial',0,0,.5,1.2,.12,5.8);look(tally,'tallyboard',0,0,0,pi+.35,.1,5.6);look(wallE,'sevenclocks',1.7,2.75,.1,-.95,.1,4.6);look(engine,'longpendulum',PEN[0],1.4,PEN[1],.75,.25,3.6)
 people.forEach((g,i)=>{look(g,idle[i],0,.7,0,.75,.15,2.5);look(g,says[i],0,.7,0,.75,.15,2.5)})
 look(feast,'lanterns',0,1.6,0,.5,.6,8.6,1.4);look(cal,'calendar',0,1.1,0,.12,.25,3,1);look(board,'bill',0,1,0,1.12,.22,2.3)
 look(feast,'longtable',0,.6,0,.4,.6,4.4,.5);look(wren,'emptychair',0,.7,0,1.25,.45,2.6);look(mine,'yourchair',0,.45,0,.35,.5,2.4)
 for(const n of [...friends,'Ines','Otto','Mica'])look(guests[n].g,'sq'+n,0,.7,0,.5,.5,2.7)
 look(guests.Nils.g,'oneplug',0,.7,0,.5,.5,2.7)

 // ── Machines in motion ─────────────────────────────────────────────
 const hushed=()=>{}
 let note='',sing=hushed                             // the game's tone(), kept from the last tap
 const chimeAt=(row,lag)=>{const f=drumNotes[row];sing(f,1.1,lag,.07);sing(f*2,.7,lag,.02);sing(f*2.76,.3,lag,.014)}
 // The drum turns once. Each pin meets its hammer as it comes round to the bells.
 const BEAT=.4,OMEGA=STAVE/BEAT,meets=c=>(angleOf(c)+1.08)/OMEGA,ROUND=meets(5)+1.5
 const turnAt=t=>{const u=Math.max(0,Math.min(1,(t-meets(5)-.2)/1.3));return -OMEGA*t-(2*pi-OMEGA*ROUND)*u*u*(3-2*u)}
 // The drum plays what is on it. Without motion only the sound is left.
 const perform=(rows,wait)=>{if(calm())rows.forEach((r,c)=>chimeAt(r,wait/1000+c*BEAT));else playing={from:performance.now()+wait,next:0}}
 let known={},told=''                         // the solved puzzles, as of the last frame, and who or what was touched last
 const touched={},call=(g,id,...ids)=>{g.name=id;for(const i of ids)tags[i].visible=i===id}
 let playing=null,lowerAt=-Infinity,landed=-Infinity,clockwork=0,last=0,spring=0,turn=0,opened=-Infinity,lastTick=0
 const struck=Array(5).fill(-1e9),knew={}
 const canvas=document.querySelector('#world'),dlg=document.querySelector('dialog'),aside=document.getElementById('note')
 let now9={view:'',pieces:{}}                 // what the last frame was given

 // ── By hand ────────────────────────────────────────────────────────
 // `hand` is the finger. Over the cabinet it swings the whole thing round, unless it has hold of a key.
 let hand={}
 // Keys and the handle only go once for each time you take hold of them, however far you pull.
 const spent=()=>hand.down&&(hand.spent||!(hand.spent=true))
 const drags={
  // A pin comes to the finger, then keeps to its own column.
  drum:{carry(i,a){if(i>=LEVER)return null;const c=Math.floor(i/5);a[c]=i%5;hand.column=c;pins[c].position.y=rowY(i%5);return pins[c]},axis:()=>[0,1,0],stops:i=>count(5,r=>[(r-i%5)*.37,i-i%5+r])},
  keys:{steps:7,turn(i,o){for(;o;o=o.parent)if(o===locks[i]){hand.key=true;return [o,0,0,0]}}},
  lanterns:{carry(i){if(i>=posts.length)return null;hand.held=i;const [x,z]=at(i);anchor.set(x,TOP,z);lead.position.copy(anchor);lead.visible=true;return lead}},
  calendar:{roll:i=>i<HANDLE?windows[i>>1].length:1}
 }
 window.addEventListener('pointerdown',e=>{hand={down:e.target===canvas,x:e.clientX,from:turn}},true)
 window.addEventListener('pointermove',e=>{const by=e.clientX-hand.x;if(now9.view==='keys'&&hand.down&&!hand.key&&(hand.by||Math.abs(by)>8)){hand.by=by/110;turn=hand.from-hand.by}},true)
 for(const type of ['pointerup','pointercancel'])window.addEventListener(type,()=>{
  const {by,down}=hand;hand.down=false;setTimeout(()=>{hand.column=-1})
  if(by&&down){turn=hand.from-(Math.abs(by)>.3?Math.sign(by)*Math.max(1,Math.round(Math.abs(by))):0);sing(110,.12,0,.05)}
 },true)
 const wheels=a=>{train[0].rotation.z=a*1.5;train[1].rotation.z=-a*2.4+.2;train[2].rotation.z=a*3;dialWheels[0].rotation.z=-a;dialWheels[1].rotation.z=a*2+.1;dialWheels[2].rotation.z=a*2.25}
 const solved={drum:drumAnswer,keys:keyOrder,lanterns:lanternAnswer,calendar:calendarAnswer}
 const handsTo=([h,m],minutes,way=-1)=>{h.rotation.z=way*minutes/720*2*pi;m.rotation.z=way*minutes/60*2*pi}
 const today=()=>{const d=new Date;return d.getHours()%12*60+d.getMinutes()},LIT=410         // ten to seven

 function paintWorks(ease,now,s,dt,since,P,hush){
  const {D,was,focus,look,az}=s
  loft.visible=cos(az)>-.02||sin(az)>-.02;haze.visible=wallW.parent.visible
  jib.visible=cabinet.visible=!['ear','tallyboard'].includes(focus)
  // The drum has just been set right, so it plays, and then it lets the cabinet down.
  if(knew.drum===false&&D.drum){perform(drumAnswer,1300);if(!hush)lowerAt=now+1300+ROUND*1000+150}
  if(knew.keys===false&&D.keys)opened=now
  knew.drum=!!D.drum;knew.keys=!!D.keys
  // Once you have been out, all four of them have gone down to the square, and so has the leaf.
  const here=!was.keys||!!look
  crowd.visible=here&&!['drum','drumplate','ear','glassdial','tallyboard'].includes(focus)
  const rows=P('drum')
  pins.forEach((g,c)=>{const to=rowY(rows[c]);g.position.y=ease(g.position.y,to);g.position.z=ease(g.position.z,hand.down&&c===hand.column||Math.abs(g.position.y-to)>.04?DR+.2:DR)})
  let pulled=false
  if(playing){
   const t=(now-playing.from)/1000,n=playing.next;s.again()
   if(n<6&&t>meets(n)-.06){chimeAt(rows[n],Math.max(0,meets(n)-t));struck[rows[n]]=playing.from+meets(n)*1000;playing.next++}
   pulled=t>-.1&&t<1.2;drum.rotation.y=turnAt(Math.max(0,t))
   if(t>=ROUND){playing=null;drum.rotation.y=0}
  }else{if(drum.rotation.y<-pi)drum.rotation.y+=2*pi;drum.rotation.y=ease(drum.rotation.y,0)}
  pullArm.rotation.x=ease(pullArm.rotation.x,pulled?.85:-.3)
  struck.forEach((at,r)=>{const t=(now-at)/1000,on=t>0&&t<1.6;if(on)s.again();bells[r].rotation.z=on?.6*Math.exp(-t*3)*sin(t*17):0;hammers[r].rotation.y=on?-.7*Math.exp(-t*8):0})
  wheels(clockwork+drum.rotation.y+since('glassdial',700))
  // The cabinet of four keys.
  const low=D.drum&&now>=lowerAt,y=cabinet.position.y
  if(D.drum&&!low)s.stir()
  if(low&&y>LOW){cabinet.position.y=hush||lowerAt<0?LOW:Math.max(LOW,y-dt*.8);if(Math.floor(y*7)!==Math.floor(cabinet.position.y*7))sing(1250,.025,0,.02);if(cabinet.position.y===LOW){sing(131,.35,0,.05);if(!hush)landed=now}s.again()}
  if(now-landed<1000)s.again()
  cabinet.rotation.y=3*since('highcabinet',1300)
  links.forEach((m,i)=>m.visible=jib.visible&&4.14-i*.14>cabinet.position.y+1.12)
  if(!D.drum)turn=0
  const face=1.02-turn*pi/2;while(spin.rotation.y>face+pi)spin.rotation.y-=2*pi;while(spin.rotation.y<face-pi)spin.rotation.y+=2*pi
  spin.rotation.y=hand.down&&hand.by?face:ease(spin.rotation.y,face)
  for(const g of [cabinet,jib,...links])g.name=D.drum?'keys':'highcabinet';sideParts.forEach((g,i)=>g.name=D.drum?'part/keys/tile'+keySides[i]:'');tags.keys.visible=!!D.drum;tags.highcabinet.visible=!D.drum
  turner.visible=focus==='keys'&&!D.keys
  const turned=P('keys')
  if(!D.keys&&keysWrong(turned)){
   // A wrong fourth key. They all spring back together.
   spring||=now+650;s.again()
   if(now>spring){turned.length=0;spring=0;sing(98,.3,0,.09);for(let i=0;i<4;i++)sing(420-i*40,.05,i*.03,.03)}
  }else spring=0
  keys.forEach((g,i)=>g.rotation.z=ease(g.rotation.z,turned.includes(i)?-pi/2:0));lamps.forEach((m,i)=>m.material=mat(i<turned.length?C.light:C.dim))
  const o=D.keys?(hush?9:(now-opened)/1000):0;if(D.keys&&o<2)s.again()
  sides.forEach((g,i)=>{const u=Math.max(0,Math.min(1,o*2.4-i*.6));g.rotation.x=1.95*u*u*(3-2*u)});leaf.visible=!!D.keys&&here;leaf.rotation.y=.75-spin.rotation.y;within.visible=o>.4
  // Four friends, who come and stand round it. Ask one of them twice, and the second time they talk about something else.
  people.forEach((g,i)=>{
   const [x,z,a]=(D.keys?gazing:focus==='keys'?gathered:stood)[i],gap=Math.hypot(x-g.position.x,z-g.position.z)
   // They turn towards the cabinet as it comes down (whoever is right under it stays put), and jump one after another when it lands.
   const to=low&&!D.keys&&focus!=='keys'?Math.atan2(HOOK[0]-x,HOOK[1]-z)-a:0,u=(now-landed)/400-i*.35
   g.position.x=ease(g.position.x,x);g.position.z=ease(g.position.z,z);g.rotation.y=ease(g.rotation.y,a+.5*sin(to))
   g.position.y=.03+(gap>.05?.14*Math.abs(sin(gap*5)):0)+Math.max(since(idle[i]),since(says[i]),u>0&&u<1?.16*sin(pi*u):0)
   call(g,D.drum&&!D.keys&&told!==says[i]?says[i]:idle[i],says[i],idle[i])
  })
  const spun=since('sevenclocks',1100,1),day=today()
  clocks.forEach((hands,i)=>handsTo(hands,D.calendar?day+[-3,0,2,5,-1,1,-6][i]:19*60+5+spun*720))
  handsTo(backHands,D.calendar?day:D.lanterns?LIT:0,1)
 }

 // ── The square in motion ───────────────────────────────────────────
 let night=0,litAt=-Infinity,rung=0,pulledAt=-1e9,heard=0,served=0,handed=0,clockAt,moved=false
 let shown='',shotAt=-1e9,ended=false,clear=false   // the page that is open, since when, whether they have all been read, and whether the table is clear
 const hungAt=strings.map(()=>[-1e9,-1e9]),shookAt=strings.map(()=>-1e9)
 // The day's sky, kept to one side while it gets dark.
 const veil=document.createElement('div');veil.style.cssText='position:fixed;inset:0;z-index:-1;opacity:0';document.body.prepend(veil)
 const mix=(m,a,b,t)=>m.color.set(a).lerp(new T.Color(b),t)
 const [hemi,sun]=['isHemisphereLight','isDirectionalLight'].map(t=>scene.children.find(o=>o[t]))
 // The lights belong to the whole town. They are only borrowed while the square is being drawn.
 let borrowed=null
 const before=scene.onBeforeRender,after=scene.onAfterRender
 scene.onBeforeRender=function(...a){
  before.apply(this,a);if(!square.visible)return
  if(moved)k.reshade()
  if(!night||!hemi)return
  borrowed=[hemi,sun].map(l=>[l,l.intensity,l.color.getHex()])
  hemi.intensity*=1-.62*night;mix(hemi,hemi.color.getHex(),0x9aa8ea,night);sun.intensity*=1-.74*night;mix(sun,sun.color.getHex(),0xa9bcff,night)
 }
 scene.onAfterRender=function(...a){borrowed?.forEach(([l,i,c])=>{l.intensity=i;l.color.set(c)});borrowed=null;after.apply(this,a)}

 function paintSquare(ease,now,s,dt,since,P,hush){
  const {D,was,view,focus,look,az,pick}=s
  // For the last pages the two posts in front of the table step aside, the way the near houses do. The one on the corner
  // goes as well while the page is about the chair, because from there it hides Nils.
  if(look!==shown){ended||=!!shown&&!look;shown=look;shotAt=now}
  ended||=!!was.calendar
  const page=lastLooks.indexOf(shown)+1
  clear=!!page||clear&&cos(az)>.97
  const aside=i=>clear&&(i===5||i===7||i===8&&page===2)
  north.g.visible=cos(az)>-.02;west.g.visible=sin(az)>-.02;south.g.visible=cos(az)<.02;east.g.visible=sin(az)<.02
  if(knew.lanterns===false&&D.lanterns&&!hush){litAt=now+900;rung=0}
  knew.lanterns=!!D.lanterns
  const L=D.lanterns?(now-litAt)/1000:-1,a=P('lanterns');if(D.lanterns&&L<6)s.again()
  night=Math.max(0,Math.min(1,L/3.2))
  // Strings swing when they are hung, and shake when one is in the way.
  let n=0;strands.forEach((g,i)=>g.visible=view==='lanterns'&&a[i]>0)
  // Every post is full, but some of the strings go nowhere near the plug. The rest of them light up.
  apart=!D.lanterns&&full(a)?powered(a):null
  strings.forEach((pair,i)=>pair.forEach(({g,halo},side)=>{
   const on=a[i]>side,[p,q]=spans[i],[x,z]=at(p),[u,v]=at(q),off=a[i]===2?side*.26-.13:0
   if(on&&!g.visible&&view==='lanterns')hungAt[i][side]=now
   g.visible=on&&(yard.visible||q<3)&&!aside(p)&&!aside(q);if(!on)return
   g.position.x=ease(g.position.x,(x+u)/2+(u>x?0:off));g.position.z=ease(g.position.z,(z+v)/2+(u>x?off:0))
   const t=(now-hungAt[i][side])/1000,w=(now-shookAt[i])/1000;if(!hush&&(t<1.8||w<.6))s.again()
   g.rotation.x=hush?0:(t<1.8?.75*Math.exp(-t*2.6)*cos(t*9):0)+(w<.6?.3*Math.exp(-w*5)*sin(w*40):0)
   const glow=D.lanterns?L>n*.24:!!apart?.has(p);paper[i][side].material=glow?glowing:plain;if(halo)halo.visible=glow&&!apart
   if(glow&&n===rung&&D.lanterns&&L<9){rung++;chimeAt(drumAnswer[n%6],0)}
   n++
  }))
  caps.forEach(({q,g,f,reach},i)=>{const got=held(a,i),want=posts[i][2];q.visible=!aside(i);reach.visible=view==='lanterns';g.scale.setScalar(1-.55*night);f.material=mat(digit(got>want?2:got<want?0:apart&&!apart.has(i)?3:1,night>.5?'':want));g.position.y=ease(g.position.y,TOP+(pick===i&&view==='lanterns'?.3:0));g.rotation.y=az})
  // A string that was let go of goes back into its post.
  if(lead.visible){s.again();if(!hand.down&&anchor.distanceTo(V().setFromMatrixPosition(lead.matrixWorld))<.2)lead.visible=false}
  // Night comes down as the lanterns come up.
  glows.forEach(l=>l.intensity=l.power0*night);for(const m of [...sparks,...stars])m.visible=night>.4;veil.style.opacity=D.lanterns?1-night:0;flames.forEach(f=>f.visible=night>.4)
  mix(lit,0x7d9fb4,0xffc661,night);mix(unlit,0x6f90a8,0x2c3b5e,night);dimmed.forEach(m=>m.color.setRGB(1-.12*night,1-.28*night,1-.5*night))
  // The town calendar.
  P('calendar').forEach((v,w)=>{
   const f=flaps[w],size=windows[w].length
   if(f.value!==v){const back=(v-(f.value??v)+size)%size===size-1;if(f.value!==undefined)f.at+=back?-1:1;f.value=v;write(f.sides[f.at&1],windows[w][v])}
   f.g.rotation.x=ease(f.g.rotation.x,f.at*pi)
  })
  const h=(now-pulledAt)/1000;if(h<1)s.again();bar.rotation.x=h<1?1.3*sin(pi*Math.min(1,h*1.4)):ease(bar.rotation.x,0)
  yard.visible=!['calendar','bill'].includes(focus);spare.visible=!D.lanterns
  // The small things in the last pages happen in order, each once the picture has got there: a plate, a minute, the butter.
  const happened=(n,ms)=>!!D.calendar&&(ended||page>n||page===n&&now-shotAt>ms)
  if(page&&now-shotAt<2900)s.again()
  // While you were busy with the windows, everybody sat down. Only Wilf is still up. He hangs up his coat once somebody is reading about it.
  const nap=ended&&!look,S=!D.calendar?0:hush||ended||page>1?9:page&&(now-shotAt)/1000,walk=Math.max(0,Math.min(1,(S-1.3)/1.4)),hung=S>1
  moved=!!D.calendar&&(S<4||now-shotAt<200);if(S>0&&S<4)s.again()
  for(const [name,{g,before,after}] of Object.entries(guests)){
   const wilf=name==='Wilf',u=wilf?walk:1,from=wilf?PEG:before,[x,z,a]=D.calendar?from.map((v,i)=>v+(after[i]-v)*u):before,sat=D.calendar&&u===1
   // By the next time you come here, Mica has gone back to the postbox.
   g.visible=!['calendar','bill'].includes(focus)&&(name!=='Mica'||!was.calendar||!!look)
   g.position.set(x,(sat?{Otto:.42,Mica:.2}[name]??-.1:.03+.14*Math.abs(sin(u*12)))+since(g.name),z);g.rotation.y=a
  }
  for(const m of blues)m.material=mat(hung?0xf3e9d6:k.luggage[0]);for(const m of lids)m.scale.set(nap?.045:.024,nap?.007:.024,.024);roll.visible=nap
  call(guests.Nils.g,D.lanterns||told==='oneplug'||apart&&told!=='sqNils'?'sqNils':'oneplug','sqNils','oneplug')
  if(plume)secret=plume.visible=earned.visible
  coat.visible=hung;napkin.visible=!guests.Mica.g.visible&&!!was.calendar;const minute=happened(3,1800)
  // Rosa's plate goes across to the empty place. The butter goes to whoever asked for it. Both take as long on a slow machine.
  const pace=hush?1:1-Math.exp(-3.5*dt);served=ease(served,happened(2,1500)?1:0,pace);wrenPlate.visible=served>0;wrenPlate.position.set(-.8-.82*served,T0+.4*sin(pi*served),.3*served-.3)
  handed=ease(handed,happened(4,1300)?1:0,pace);butter.position.set(-.86+1.6*handed,T0+.55*sin(pi*handed),.3-.12*handed);seat.position.y=.36+since('yourchair')
  // It has been twelve since Saturday night. The afternoon goes by in one go when the lamps come on.
  const q=Math.min(1,S/3),time=!D.lanterns?0:!D.calendar?LIT*night:nap?today():LIT+14*q*(2-q)+minute
  clockAt??=time;if(time<clockAt-1)clockAt-=720;clockAt=ease(clockAt,time,pace);handsTo(frontHands,clockAt)
  const cue=hung+wrenPlate.visible+minute;if(cue>heard)cue===1?sing(110,.12,0,.06):cue===2?sing(1760,.12,0,.03):sing(196,.16,0,.06);heard=cue
 }

 // What the handle gets for a day they have had already.
 const pulls={Thursday:'No.',Friday:'“We have had that one,” says Wilf. “I overslept.”',Saturday:'“That was yesterday,” says Edda.'}
 // What a close-up of the calendar takes in: where its middle is, which way it faces, and how tall and how wide a piece to show.
 const closeUp=[cal,.08,1.02,.1,0,.2,2.15,1.98]

 return {
  spots,targets,
  looks:{lowering:[works,.1,2.3,.4,.75,.2,4.6,5],rosa:[works,-2.5,.75,3.4,.75,.3,2.9],leaf:[works,HOOK[0]-.1,LOW,HOOK[1],.75,.2,1.4,2.5],supper:[feast,-.2,.9,-1.2,.05,.62,4.1,5.6],chair:[feast,-.2,.6,0,.45,.5,3,5],minute:[feast,-.25,1.4,-2.6,.08,.4,5.6,5.6],post:[feast,-.1,.7,-.1,.12,.58,2.5,3.9],whole:[square,0,1.9,-.9,.1,.5,9.4,9]},
  machines:{drum:[engine,-.08,1.7,.3,.45,.12,3.55,3.5],keys:[cabinet,0,-.14,0,.75,.15,2.7,3.6],lanterns:[square,0,2.55,0,0,1.15,6.1,6.7],calendar:closeUp},
  gates:[[stairs,0,1.15,0],[gate,0,1.95,.1]],
  drags,
  busy:()=>hand.down&&!!hand.by,
  start(id,{tell}){
   if(id==='keys')turn=0
   if(id==='lanterns')veil.style.backgroundImage=getComputedStyle(document.body).backgroundImage
   // The first time anyone touches the calendar, there is something to read before it opens. The puzzle's own paper is put
   // aside for it, so that the picture makes room for the page. On a tall screen that room is for the day and the handle.
   if(id==='calendar'&&!now9.pieces.thursday){
    now9.pieces.thursday=true;if(innerWidth<innerHeight*1.1){closeUp[2]=1.3;closeUp[6]=1.1}
    queueMicrotask(()=>{aside.hidden=true;tell([['The town calendar','It still says Thursday. The handle is not stiff. You could.<br><br>He would be at the kitchen table. He would not know you until you told him, and then it would be evening, and then it would be five past seven.<br><br>He had three hundred and sixty-five of them. You take your hand off the handle.','Look at the leaf']])})
    dlg.addEventListener('close',()=>{closeUp[2]=1.02;closeUp[6]=2.15;aside.hidden=!document.body.classList.contains('working')},{once:true,capture:true})
   }
  },
  operate(id,i,a,api){
   sing=api.tone
   if(id==='drum'){
    // The bells can be rung by hand.
    if(i>LEVER){struck[i-LEVER-1]=performance.now();chimeAt(i-LEVER-1,0);return false}
    // The first tap after a pin was carried only picks it up. The second says where it went.
    if(hand.column>=0&&api.pick()<0&&i<LEVER){hand.column=-1;api.pick(i);return false}
    api.pick(-1);const right=drumTap(a,i)
    if(i<LEVER){playing=null;sing(620,.03,0,.04);sing(drumNotes[i%5],.5,.03,.05)}
    else{sing(150,.09);sing(95,.16,.05);if(!right){note='It plays '+a.map(r=>r+1).join(', ')+'.';perform(a,200)}}
    return right
   }
   if(id==='keys'){
    // A swipe that starts on a side swings the cabinet. It does not turn the key.
    if(hand.down&&(!hand.key||spent()))return false
    if(i===TURN_LEFT||i===TURN_RIGHT){turn+=i===TURN_RIGHT?1:-1;sing(110,.12,0,.05);sing(147,.1,.09,.03);return false}
    if(keysWrong(a))return false
    const right=keysTap(a,i),on=a.includes(i);sing(on?294:220,.09);sing(on?440:165,.14,.07);return keysWrong(a)?'':right
   }
   if(id==='lanterns'){
    // A string that is already up answers for the two posts it hangs from.
    const [start,to]=i<posts.length?[api.pick(),i]:spans[i-posts.length],pulled=hand.held===start
    if(start<0||start===to){api.pick(start===i?-1:i);sing(start===i?330:494,.12,0,.06);return false}
    const n=hang(a,start,to);hand.held=-1
    if(n===-1&&!pulled){api.pick(i);sing(494,.12,0,.06);return false}
    if(n<0){if(n<-1)shookAt[inTheWay(a,spanOf(start,to))]=performance.now();if(pulled)api.pick(-1);sing(110,.22,0,.12);sing(104,.22,.02,.1);return false}
    api.pick(-1);lead.visible=false;if(a[n])for(let j=0;j<4;j++)sing([392,494,587,784][j]*(a[n]===2?1.122:1),.18,j*.045,.04);else{sing(392,.14,0,.05);sing(262,.2,.08,.05)}
    // There is one way to fill every post that is not the answer. The strings end up in two halves.
    return lanternsDone(a)||full(a)&&twoPlugs
   }
   if(i<HANDLE){calendarTap(a,i);sing(i%2?520:470,.05,0,.05);sing(i%2?390:350,.08,.06,.05);return false}
   if(spent())return false
   const right=calendarTap(a,i);pulledAt=performance.now();sing(98,.2,.12,.14);sing(65,.3,.16,.12)
   return right||pulls[dayOn(a)]||'The handle goes down and comes back up. Nobody looks round.'
  },
  progress(){const words=note;note='';return words},
  touch(id){touched[told=id]=performance.now();if(id==='drum'&&known.drum&&sing!==hushed)perform(drumAnswer,300)},
  ambient(t,s){
   if(s.room!==CLOCKWORKS)return
   const step=Math.min(.1,Math.max(0,t-lastTick));lastTick=t
   pendulum.rotation.z=.085*sin(t*2.4)
   // Before the drum is right the wheels only rock on one tooth. The town is stuck on the same minute.
   if(s.D.drum)clockwork-=step*.3;else clockwork=.05*Math.max(0,sin(t*2.4))**3
   const f=t%2.7;drop.visible=f<.64;drop.position.y=2.3-4.6*f*f
  },
  paint(ease,now,s){
   const dt=Math.min(.1,(now-last)/1000);last=now;now9=s;known=s.D
   // How far something that was just touched is off the ground. With `flat` it runs from 0 to 1 instead.
   const since=(id,ms=460,flat)=>{const u=(now-(touched[id]??-1e9))/ms;if(u<0||u>=1)return 0;s.again();return flat?u*u*(3-2*u):.2*sin(pi*u)}
   const P=id=>s.D[id]?solved[id]:s.pieces[id]||fresh[id]()
   ;(s.room===CLOCKWORKS?paintWorks:paintSquare)(ease,now,s,dt,since,P,calm())
  }
 }
}
