// Chapter V, Low Water: the harbour at the Pier and Edda's light on the Hill.
// Words first, then the scenery, then how the machines move. The answers and
// rules are in saturday-rules.js.
import {tone} from '../common/joinery.js'
import {props,titled,talker} from '../common/props.js'
import {finch as winged,scuttle} from '../common/acting.js'
import {stakes,rocks,around,count,buoys,mark,channelOk,rings,ropes,untangle,swap,crossings,slack,stars,lines,firstStar,arrows,finchLine,drawn,trace,refusal,chartOk,brass,brassStart,shaft,carried,turnBrass,shadow,shadowOk,fresh} from './saturday-rules.js'

export {fresh}
export const HARBOUR=15,DOME=16,CLOCKWORKS=17
export const ids=['buoys','ropes','stars','shadow']
// Small sounds, about once a second: gulls, a horn out in the fog until she is in, and the lamp's clockwork.
let beat=0,done={}
// Everybody has a line for each tap. `gone` is true once Rosa, Nils and Edda have left for the tower.
let gone=false
const nilsSays=talker(),eddaSays=talker(),rosaSays=talker(),inesSays=talker(),ottoSays=talker()
const gulls=tone=>{
 if(++beat%11===3)for(const k of [0,1,2])if(k<2||beat%2){tone(1240,.09,k*.34,.01);tone(1060,.17,k*.34+.08,.012)}
 if(beat%17===9){if(done.shadow){tone(1568,.3,0,.007);tone(1865,.25,.3,.005)}else{tone(139,1.8,0,.03);tone(175,1.8,0,.02)}}
}
const clockwork=tone=>{
 beat++
 if(!done.shadow)tone(beat%2?1480:1180,.025,0,.007)
 else if(beat%3===1){tone(98,.12,0,.03);tone(147,.1,.14,.018)}
}
export const rooms=[
 {name:'The harbour',part:'Chapter V',open:true,angle:.5,shown:'oven',needs:'oven',locked:'Nobody here but the gulls. The boats can wait.',sky:D=>D.shadow?'evening':'low',bed:['lowpass',520,.5,.05],tick:gulls,
  arrive:[[titled('Chapter V','Low Water'),'Saturday. The tide has gone out further than anyone remembers. Nils has found three of his own anchors.<br><br>He is standing beside a boat that is lying on its side.','Continue',{look:'berth'}],['Low Water','“The Friday boat’s still out there,” he says. “She got as far as our fog yesterday and stopped. The channel has moved, so she can’t come in. I can’t go and fetch her, because of those.”<br><br>He means his ropes.','Go down to the sand',{look:'fogbound'}]]},
 {name:'The light',part:'Chapter V',round:true,angle:.75,props:['floor'],wall:0xc99287,exits:[HARBOUR],shown:'ropes',needs:'ropes',locked:D=>D.oven?'There is a note from Edda. “Not until the boat is afloat.”':'Locked. A card on the door says “Counting. Come back another day.”',sky:'evening',bed:['lowpass',240,.6,.03],tick:clockwork,
  arrive:[[titled('On the Hill','The light'),'“Three hundred and sixty-five weeks,” says Edda. “One whole year, made entirely of Thursdays. I have been over it twice. Sit down. Don’t touch that.”','Sit down',{look:'counting'}]]}
]
export const roads=[{from:HARBOUR,to:13},{from:HARBOUR,to:DOME}]
export const chapters=[{name:'Chapter V',title:'Low Water',list:ids}]
export const quests={buoys:'Open the channel',ropes:'Free Nils’s boat',stars:'Find north for Edda',shadow:'Light the harbour'}

// ── Pictures inside panels, drawn from the rules ───────────────────
// `beside` sets a picture at the right of the words, so a clue stays short on a phone.
const svg=(box,wide,body,beside)=>'<svg viewBox="'+box+'" aria-hidden="true" style="'+(beside?'float:right;margin:3px 0 5px 14px;width:'+wide+'px':'display:block;margin:8px auto;width:min(100%,'+wide+'px)')+';height:auto;stroke:none">'+body+'</svg>'
const page=html=>'<div style="display:flow-root">'+html+'</div>'
const path=p=>'M'+p.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L')+'Z'
const wren=wide=>svg('-12 -10 124 124',wide,'<circle cx="50" cy="52" r="60" fill="#ffe6a6"/><path fill="#2c3350" d="'+brass.map((_,k)=>path(shadow(k,0))).join('')+'"/>',true)
const finch=names=>svg('-8 6 116 90',230,'<rect x="-8" y="6" width="116" height="90" rx="6" fill="#1b2c48"/>'
 +lines.map(l=>'<path d="M'+l.map(i=>stars[i].join(' ')).join('L')+'" stroke="#ffd884" stroke-width="1.3"/>').join('')
 +stars.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="5.2" fill="#fff3d0"/><text x="'+x+'" y="'+(y+2.6)+'" font-size="7.4" font-weight="600" text-anchor="middle" fill="#1b2c48">'+names[i]+'</text>').join(''))
const sea=(cells,mark,beside)=>svg('0 0 '+cells*20+' '+cells*20,cells*11+45,Array.from({length:cells*cells},(_,i)=>'<rect x="'+(i%cells*20+.7)+'" y="'+(Math.floor(i/cells)*20+.7)+'" width="18.6" height="18.6" rx="3" fill="#a9d3cf"/>'+mark(i,i%cells*20+10,Math.floor(i/cells)*20+10)).join(''),beside)
const buoyMark=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="6" fill="#b94024"/><circle cx="'+x+'" cy="'+y+'" r="3.4" fill="#ffedbe"/>'
const rockMark=(x,y)=>'<path d="M'+(x-7)+' '+(y+5)+'l3-9 6-2 5 6 1 5Z" fill="#48556b"/>'
const number=(x,y,n)=>'<rect x="'+(x-6.5)+'" y="'+(y-7)+'" width="13" height="14" rx="2" fill="#fff6e2"/><text x="'+x+'" y="'+(y+4)+'" font-size="11" font-weight="700" text-anchor="middle" fill="#1c3650">'+n+'</text>'

// ── Words ──────────────────────────────────────────────────────────
export const clues={
 soundings:['Nils’s sounding notes',page('“The channel moves about. The rocks stay put. There are seven rocks and I have met every one.<br><br>'
  +sea(3,(i,x,y)=>i===4?number(x,y,2):i===1||i===6?rockMark(x,y):'',true)
  +'I put a stake in wherever I found clear water. The number on it is how many rocks lie in the squares touching it, corners included.<br><br>Please don’t guess. I had another boat once.”')],
 almanac:['The almanac',page('The Finch has a page to itself. <i>One line, never lifted, never drawn twice. The brightest star rises first. Where there is an arrow, follow it.</i><br><br>Edda has pencilled underneath. <i>There are twenty ways to do it. Any of them will do.</i>')],
 lights:['Harbour lights',page(wren(118)+'Boats know each harbour by the picture in its light.<br><br><b>The Pier.</b> A wren, tail up, looking to the right.')],
 // People. What they say follows the day, a line for each tap.
 nilsPier:['Nils',D=>D.shadow?nilsSays('“I tied her up myself. Please don’t look at the knots.”','“Otto wants to know what the rocks are for. I said I’d find out.”')
  :D.ropes?nilsSays('“She floats! I’d go out for the Friday boat now, but I can’t see the end of this one.”','“I shouted into the fog this morning and something shouted back. It was a cow.”')
  :D.buoys?nilsSays('“I tied every one of those myself. I was very thorough.”','“I tied her up every evening. Nobody told me it was always the same evening.”')
  :nilsSays('“Three anchors! I thought I’d lost them. It turns out I’d only lost the sea.”','“One of those rocks is named after me. I found it with my other boat.”')],
 eddaLight:['Edda',D=>D.stars?eddaSays('“The brass was straight on the Wednesday. Then there was a storm, three hundred and sixty-five times.”','“Nils has steered by this light for thirty years. He thinks it is a duck.”')
  :eddaSays('“Eleven stars and sixteen lines. The sky kept going without me, so the old chart is no use.”','“It is ninety-one steps from the harbour. You stopped twice.”')],
 rosaQuay:['Rosa',()=>rosaSays('“The letter can wait. I did.”','“One suitcase for two people. Does that look like enough socks to you?”')],
 inesQuay:['Ines',()=>gone?inesSays('“Mum’s gone up the tower. She took her reading glasses.”','“Otto is counting the boats. There are two. It is taking a while.”')
  :inesSays('“Seven years, and the first thing she did was button my coat.”','“I came every Friday. After the first year they stopped asking for my ticket.”')],
 ottoQuay:['Otto',()=>gone?ottoSays('“Where does the fog go when it goes?”','“Can the crab come too?”'):ottoSays('“Is that your crab?”','“Has Granny got a cold?”')],
 strokes:['Tally','The chalk counts the crossings.']
}
export const stories={
 wreck:['A piece of the old bridge','The tide has left it on the sand. There is a plate on the beam.<br><br><b>Due for inspection, Friday.</b>'],
 margins:['Edda’s diary','A list of what the sky did without her. Two eclipses and a comet.<br><br>The comet is back in seventy-six years. She has put it in the diary.']
}
export const games={
 buoys:['The channel','Put a buoy over every rock. A second tap marks clear water.',null,null,null,'Seven rocks, seven buoys. The tide has turned.'],
 ropes:['The moorings','Swap the knots round until no rope crosses another.',null,null,null,'Ten ropes, and none of them crosses another. The boat sat up.'],
 stars:['The star chart','Draw the Finch in one line. Start at the brightest star.',null,null,null,'Edda checks the Finch against the sky and writes down where north is. “It was where I left it,” she says.'],
 shadow:['The light','Turn the brass until the shadow matches the book. All three pieces share one shaft.',null,null,null,'A wren with its tail up. Every boat on the coast knows which harbour that is.']
}
// Letters for the stars in the order the known answer reaches them, for the last hint.
const order=[...new Set(finchLine)],letter=i=>'ABCDEFGHIJK'[order.indexOf(i)]
// The other last hints are written out, and the unit test holds them to the rules.
export const tips={
 buoys:['Each number counts the rocks in the squares that touch its stake, corners included. There is never a rock under a stake.','Find a stake with exactly as many open squares touching it as its number. Every one of those has a rock. Then use what you know on the stake next to it.','Row one is the open sea, at the top. Row one, squares 4 and 5. Row two, square 3. Row four, squares 1, 2 and 4. Row five, square 3.'],
 ropes:['A red rope is crossing another one. Each chalk stroke on the slipway is one crossing still to undo.','A knot with only two ropes belongs between the two knots it is tied to. Start with those.','Press Reset. Count the rings clockwise from the top one. Swap 2 and 5, then 3 and 5, then 4 and 6, then 6 and 7.'],
 stars:['One line, never lifted, goes over every dotted line once and none of them twice. An arrow can only be followed the way it points.','Going through a star uses up two of its lines. So a star with an odd number of lines has to be an end, and there are only two of those.',finch(stars.map((_,i)=>letter(i)))+'Tap '+finchLine.map(letter).join(' ')+'.'],
 shadow:['The brass throws one shadow in three parts, a head, a tail and a pair of legs. The bird in the book shows which way each part should point.','Whatever you turn takes the pieces past it round as well. Begin with the one nearest the lamp and work outwards.','Press Reset. Turn the legs three times, then the head twice, then the tail five times.']
}
export const whys={
 buoys:'The stake in the corner says 2 and touches two open squares, so both are rocks. Working up from there gives five. The last two are in the only squares that no stake touches.',
 ropes:'There is only one order round the rings with no crossings. It can start at any ring and run either way.',
 stars:'Only two stars have an odd number of lines. The Finch starts at one of them, so it has to end at the other.',
 shadow:'The wren in the book looks right, with its tail up and its feet down. The legs carry the other two round with them, so they come first.'
}
export const links={buoys:['soundings'],ropes:[],stars:['almanac'],shadow:['lights']}
// In front of the lamp only the picture counts, and all of it has to fit on a phone.
export const recalls={shadow:{lights:['The Pier',wren(92)+'A wren, tail up, looking to the right.']}}
export const related={buoys:'soundings',stars:'almanac',shadow:'lights'}
// What has to happen first, and what they say until then. The boat brings the tide up over the stakes,
// so nobody can be left counting rocks they no longer see.
export const waits={
 ropes:[['buoys'],'“Not yet,” says Nils. “If she floats off now, she’ll find the rocks before I do.”'],
 shadow:[['stars'],'“North first,” says Edda.']
}
export const objectives={buoys:'Mark the rocks in the channel',ropes:'Untangle the moorings',stars:'Redraw the star chart',shadow:'Set the light'}
// Why Edda will not have a star.
const no={first:'“The brightest one rises first,” says Edda.',none:'No line joins those two.',drawn:'You have drawn that line. Once is enough.',arrow:'The arrow points the other way.'}
export const lookFor={soundings:'Read Nils’s sounding notes',almanac:'Read the almanac',lights:'Look up the harbour light'}
export const locations={buoys:HARBOUR,ropes:HARBOUR,stars:DOME,shadow:DOME}
export const foundAt={soundings:HARBOUR,almanac:DOME,lights:DOME,wreck:HARBOUR,margins:DOME}
export const useful={soundings:'The channel',almanac:'The star chart',lights:'The light'}
export const solves={soundings:'buoys',almanac:'stars',lights:'shadow'}
export const prizes={buoys:['The rocks are marked','Now the ropes on the slipway'],ropes:['The boat is afloat','Edda’s light is up the steps'],stars:['North is found','Now the lamp in the middle of the dome'],shadow:['The light is lit','Down at the harbour']}
// What the boat says before anybody is there to ask about it.
export const early={ropes:'A boat, lying on its side. The tide went out and left it there.'}
export const names={buoys:'Channel',soundings:'Sounding notes',ropes:'Moorings',wreck:'Buffer stop',strokes:'Tally',stars:'Star chart',almanac:'Almanac',shadow:'Harbour lamp',lights:'Harbour lights',margins:'Diary',nilsPier:'Nils',eddaLight:'Edda',rosaQuay:'Rosa',inesQuay:'Ines',ottoQuay:'Otto'}
export const motifs={
 buoys:'M16 26h16l5 12H11ZM20 26l2-12h4l2 12M24 14V7M5 42q5-4 10 0t10 0 10 0 8 0',soundings:'M9 7h30v34H9ZM9 18h30M9 30h30M19 7v34M29 7v34',
 ropes:'M12 7a5 5 0 1 0 .1 0M36 7a5 5 0 1 0 .1 0M12 31a5 5 0 1 0 .1 0M36 31a5 5 0 1 0 .1 0M15 16L33 32M33 16L15 32',wreck:'M12 8v33M36 8v33M5 15h38v11H5ZM17 20.5h14',
 stars:'M8 34L20 28 26 12 40 18 32 34 20 28M20 28L14 14M8 34h.1M26 12h.1M40 18h.1M32 34h.1',almanac:'M6 11q9-4 18 1q9-5 18-1v27q-9-4-18 1q-9-5-18-1ZM24 12v27M11 19h8M29 19h8M11 26h8M29 26h8',
 shadow:'M6 18h12v12H6ZM18 20l22-10v28L18 28M10 30v10M14 30v10M30 21a3 3 0 1 0 .1 0',lights:'M10 6h28v36H10ZM24 14a7 7 0 1 0 .1 0M17 34h14',margins:'M12 6h26v36H12ZM17 6v36M23 15h10M23 22h10M23 29h6',
 ...Object.fromEntries(['nilsPier','eddaLight','rosaQuay','inesQuay','ottoQuay'].map(k=>[k,'M24 7a7 7 0 1 0 .1 0M11 42q0-20 13-20t13 20Z']))
}
export const scenes={
 ropes:[['The one with the boat','<i>“Every Thursday I left your rope ready on the quay, in case the clock let go. I never got the knots right. I am sorry about the rope. There is a key in here. You will lose it, so tie it to something. W.”</i>','Continue',{look:'afloat'}],
  ['The one with the boat','Nils laughs. Then he walks up to the bridge to look at the lifebelt. “Those knots are terrible,” he says when he comes back. “He must have done them in the dark.”<br><br>He looks at the fog. “She’ll want a light,” he says. “That’s Edda.”','Go up to the light',{to:DOME,stay:'Stay a while',look:'afloat'}]],
 shadow:[
  ['The one who counts things','<i>“You will have the number by now. I would be glad if you did not tell Rosa. There is one more day than there should be. You will work out where I put it. The key is part of the answer. W.”</i>','Continue',{look:'thrown'}],
  ['The one who counts things','“Rosa told me,” says Edda. “Yesterday, on the stairs.”<br><br>She writes something down. “The tower keeps one day spare, for accidents. He could have used that. He took Friday instead.” She looks across at the clock tower. “So the spare one is still in there.”','Turn the light',{to:HARBOUR,look:'counting',film:'boat'}],
  ['The Friday boat','A horn, close by. The Friday boat comes in on a Saturday with every lamp lit.<br><br>Ines comes up the plank with one suitcase and a small boy asleep on her shoulder.','Continue',{look:'landing'}],
  ['The Friday boat','“You’re late,” says Rosa.<br><br>“I came every Friday,” says Ines. “There was only ever fog. We flashed PIER at it, and this week it flashed back.” She has a proper look at her mother. “You’re exactly the same.”','Continue',{look:'late'}],
  ['The Friday boat','The boy wakes up and wants to know who everybody is. Rosa tells him, out loud, every name. Then she has to ask him his.<br><br>“Otto,” he says.','Continue',{look:'awake'}],
  [titled('End of Chapter V','Rosa’s letter'),'Later Rosa holds out her hand to you without looking round. “Go on, then.”<br><br>Her letter is at the bottom of the bag. She puts it in her coat, unopened, and buttons the pocket.','Climb the tower',{to:CLOCKWORKS,stay:'Stay a while',look:'pocket'}]
 ]
}
// The stakes are under water once the boat floats, so the channel keeps a picture. The rest can be seen where they are.
export const evidence=id=>id==='buoys'?sea(5,(i,x,y)=>rocks.includes(i)?buoyMark(x,y):i in stakes?number(x,y,stakes[i]):''):''

// ── Scenery ────────────────────────────────────────────────────────
export function build(k){
 const {T,group,box,cyl,disk,ball,rod,art,fill,dot,line,label,mesh,parts,mat,zones,can,c:C}=k
 const {sin,cos,max,min,hypot,PI:pi}=Math,[harbour,dome]=zones,moving=[],hits=[],keep=g=>{moving.push(g);return g}
 const {plate,friend,lampPost,fingerpost}=props(k),{facets,quad,tube,hull,hoop,vault:arched}=k
 // The engine draws shadows only when the view changes, so ask for new ones while something large moves.
 const {reshade}=k
 // What a repair leaves behind for good. Tests count these by name.
 const mended=(o,name)=>{o.userData.mend=name;return o}
 const V=T.Vector3,each=(n,f)=>Array.from({length:n},(_,i)=>f(i))
 const basic=c=>new T.MeshBasicMaterial({color:c})
 const smooth=(a,b,v)=>{const t=max(0,min(1,(v-a)/(b-a)));return t*t*(3-2*t)}

 // ── The harbour ──
 // It stands in the bay, and the sea in it is the town's own. LEVEL is how high that lies: far out, on the turn, and in.
 const {world}=k,LEVEL=[-.8,-.5,.2],SAND=-.5,sea=()=>world.tide-harbour.position.y
 // The channel runs along the sand, between it and the open sea. Row one is the one farthest out.
 const CELL=.76,X0=.7,Z0=-1.05,HALF=2.5*CELL,cellX=i=>X0+(4.5-Math.floor(i/5))*CELL,cellZ=i=>Z0+(i%5+.5)*CELL
 // What moves about is no part of the floor. It is taken away while that is laid, and comes back with the first picture.
 const away=[],loose=g=>{away.push([g,g.parent]);return keep(g)}
 // The quay: blocks of stone, green as far up as the sea comes. Its back is in the land.
 const stone=[0xb5a894,0xa89a86,0xc0b39d],weed=[0x6f7a62,0x7d8568,0x66705c]
 box(harbour,0x8c8071,0,0,-3.8,8.3,2.1,2.2)
 each(7,r=>{
  const y=.79-r*.27,col=y<.1?weed:stone;let x=-4.15,i=r;while(x<4.1){const w=min(4.15-x,.62+.31*((i*7+r*3)%4)/3);box(harbour,col[i%3],x+w/2,y,-2.69,w-.03,.25,.06);i++;x+=w}
  for(const x of [-4.16,4.16])each(3,j=>box(harbour,col[(r+j)%3],x,y,-3.05-j*.74,.06,.25,.71))
 })
 box(harbour,0xd8ccb2,0,1.02,-3.8,8.44,.14,2.32);each(26,i=>box(harbour,[0xcfc2a7,0xe0d5bd][i%2],(i%13)*.645-3.87,1.095,i<13?-3.25:-4.36,.6,.02,1.07))

 // On the quay, from the slipway on: Nils's shed, the signpost, the railway halt, and a mast that shows from far off.
 const quay=group(harbour,0,1.1,-3.8),iron=0x44505e,plank=0xd9a463
 lampPost(quay,-.45,-.75);fingerpost(quay,.4,0,-.8,[13,.15,-1],[DOME,-.6,-1])
 const halt=can(group(quay,3,0,-.75),'wood',.008,'The Pier, halfway down the line. You can wait here for a train or for a boat.')
 for(const x of [-.58,.58])box(halt,C.wood,x,.75,0,.1,1.5,.1)
 box(halt,C.gold,0,1.24,0,1.4,.5,.07);plate(halt,'PIER',0,1.24,.04,1.3,.41);plate(halt,'PIER',0,1.24,-.04,1.3,.41).rotation.y=pi
 k.bench(group(halt,0,0,.36),1.3,.44)
 const shed=can(group(quay,-2.95,0,-.55),'wood',.006,'Nils’s shed. It is full of rope.')
 box(shed,0x2f7f78,0,.68,0,1.62,1.36,1.05);each(8,i=>box(shed,0x276d67,i*.22-.77,.68,0,.03,1.34,1.075))
 for(const j of [-1,1]){const r=box(shed,C.navy,0,1.62,j*.33,1.9,.1,.92);r.rotation.set(j*.7,j>0?0:pi,0);r.userData.laid=1;for(const x of [-.815,.815])facets(shed,0x2f7f78,j>0?(x>0?[[[x,1.36,.52],[x,1.36,-.52],[x,1.86,0]]]:[[[x,1.36,-.52],[x,1.36,.52],[x,1.86,0]]]):[])}
 box(shed,C.wood,-.35,.55,.54,.6,1.1,.05);box(shed,C.oak,-.35,.55,.57,.48,.98,.03);ball(shed,C.gold,-.18,.55,.61,.04)
 for(const j of [-1,1])for(const [c,...at] of [[C.cream,.54,.52,.5,.05],[C.light,.57,.42,.4,.02],[C.cream,.585,.42,.04,.02],[C.cream,.585,.04,.4,.02]])box(shed,c,.38,.8,j*at[0],...at.slice(1))
 box(shed,0x8c8071,0,.06,0,1.72,.12,1.15);box(shed,C.navy,0,1.93,0,1.96,.08,.17);for(const s of [-1,1]){ball(shed,C.gold,s*.98,1.96,0,.06);for(const j of [-1,1])box(shed,C.wood,s*.93,1.59,j*.33,.05,.1,.95).rotation.x=j*.7}
 for(const x of [-.55,-.35,-.15])box(shed,tone(C.oak,.8),x,.55,.588,.012,.96,.01);for(const y of [.25,.86]){box(shed,C.wood,-.35,y,.592,.46,.07,.02);box(shed,C.navy,-.52,y,.605,.14,.035,.012)}
 // On the side towards the lamp hang a lifebuoy and a pair of oars.
 {const f=group(shed,.83,0,0,pi/2);hoop(f,C.cream,.24,.92,.04,.19,.055);for(let i=0;i<4;i++)hoop(group(f,.24,.92,.04),C.red,0,0,0,.19,.058,.5).rotation.z=i*pi/2+.5;for(const s of [-1,1]){const o=group(f,-.24,.8,.03);o.rotation.z=s*.16;rod(o,C.oak,[0,-.6,0],[0,.55,0],.018);box(o,C.cream,0,-.5,0,.1,.3,.016);box(o,C.red,0,-.6,0,.102,.07,.018)}}
 const anchor=(p,x,y,z,s,turn=0,lean=0,col=iron)=>{const g=group(p,x,y,z,turn);g.rotation.order='YXZ';g.rotation.z=lean;g.scale.setScalar(s);box(g,col,0,.6,0,.1,1.1,.1);mesh(g,new T.TorusGeometry(.13,.035,6,14),col,0,1.27,0);rod(g,col,[0,1.02,-.34],[0,1.02,.34],.045);const m=mesh(g,new T.TorusGeometry(.5,.06,6,12,pi*.8),col,0,.56,0);m.rotation.z=pi*1.1;for(const j of [-1,1])mesh(g,new T.ConeGeometry(.15,.3,4),col,j*.49,.5,0).rotation.z=-j*.5;return g}
 box(shed,C.wood,0,1.27,.73,.66,.6,.06);box(shed,C.cream,0,1.27,.765,.58,.52,.02);anchor(shed,0,1.07,.79,.3,0,0,C.navy)
 rod(shed,C.oak,[-.5,1.22,-.58],[-.5,.42,-.58],.015);for(const j of [0,1,2,3])ball(shed,[C.gold,C.red,C.cream,C.red][j],-.5,1.12-j*.21,-.61,.1)
 for(const x of [-1.7,.35,3.7]){cyl(quay,C.navy,x,.16,.93,.09,.32,.12,12);cyl(quay,C.navy,x,.34,.93,.14,.08,.14,12)}
 for(const x of [-.18,.18])rod(harbour,C.wood,[x-.3,1.15,-2.6],[x-.3,-1.2,-2.6],.035);each(8,i=>rod(harbour,C.oak,[-.48,.95-i*.25,-2.58],[-.12,.95-i*.25,-2.58],.028))
 {const g=can(group(quay,-3.93,0,-.5),'wood',.05,'Rainwater, and one small fish.');cyl(g,C.wood,0,.32,0,.2,.62,.17,14);for(const y of [.14,.5])cyl(g,C.navy,0,y,0,.205,.05,.205,14)}
 const mast=can(group(quay,3.97,0,-.3),'cloth',.008,'Nils has run out of flags. That one is a handkerchief.');cyl(mast,C.cream,0,2.6,0,.035,5.2,.07,8);ball(mast,C.gold,0,5.24,0,.09);rod(mast,C.cream,[-.6,4,0],[.6,4,0],.03);for(const x of [-.55,.55])rod(mast,iron,[x,4,0],[0,.5,0],.012)
 const flag=keep(group(mast,0,4.86,0));facets(flag,C.red,[...quad([.04,.24,0],[.04,-.24,0],[.7,-.12,.06],[.7,.16,.06]),[[.7,.16,.06],[.7,-.12,.06],[1.4,.03,0]]].flatMap(t=>[t,t.slice().reverse()]))

 // The slipway goes down from the lane to the sand, and anybody can walk down it. Seven iron rings are let into it.
 const slip=group(harbour,-6.1,.2,-2.7,0,'ropes');slip.rotation.x=.28
 each(40,i=>box(slip,[0x72808b,0x66737f,0x7d8a94][(i*7+(i/5|0))%3],(i%5-2)*.72,-.25,((i/5|0)-4.5)*.65,.7,.5,.63))
 box(slip,0x5c6873,0,-.29,-.65,3.66,.5,5.2);for(const x of [-1.88,1.88])box(slip,0x7a4a2e,x,-.2,-.65,.14,.54,5.3)
 const floats=[C.gold,0x2f9a93,C.navy,C.cream,0x7c5a94,0x7fa95a,0x86c0dc]
 rings.forEach(([x,z],i)=>{const g=parts(slip,'ropes',i,x,0,z);cyl(g,iron,0,.015,0,.24,.03,.24,16);const r=mesh(g,new T.TorusGeometry(.19,.04,6,16),iron,0,.06,0);r.rotation.x=pi/2-.25;hits.push([g,0,.2,0,.78,.5,.78])})
 let tied=fresh.ropes()
 const knots=floats.map((col,n)=>{const g=loose(group(slip));g.userData.as=()=>'part/ropes/tile'+tied.indexOf(n);ball(g,0xc99a5f,0,.12,0,.17,.12,.17);cyl(g,col,0,.27,0,.17,.12,.2,12);cyl(g,col,0,.36,0,.09,.07,.17,12);return g})
 // Each rope is a tube of the same few points, laid again whenever a knot moves.
 const SEG=18,AROUND=6,coil=[];each(SEG,i=>each(AROUND,j=>{const a=i*AROUND+j,b=i*AROUND+(j+1)%AROUND;coil.push(a,a+AROUND,b,b,a+AROUND,b+AROUND)}))
 const lineOf=ropes.map(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array((SEG+1)*AROUND*3),3));g.setIndex(coil);const m=loose(mesh(slip,g,C.red,0,0,0));m.frustumCulled=false;m.raycast=()=>{};m.userData.calm=0;return m})
 const lay=(m,A,B,calm,i)=>{
  const now=[A.x,A.y,A.z,B.x,B.y,B.z,calm].join();if(m.userData.now===now)return;m.userData.now=now;reshade()
  const p=m.geometry.attributes.position,at=slack([A.x,A.z],[B.x,B.z],calm),l=hypot(B.x-A.x,B.z-A.z)||1,nx=(A.z-B.z)/l,nz=(B.x-A.x)/l
  for(let j=0;j<=SEG;j++){
   const u=j/SEG,[x,z]=at(u),near=(2*u-1)**6,y=(A.y+(B.y-A.y)*u+.13)*near+(1-near)*(.05+(1-calm)*(.09+i*.013)+max(0,A.y*(1-u)+B.y*u-.02)*.6)
   each(AROUND,k=>{const a=k/AROUND*2*pi;p.setXYZ(j*AROUND+k,x+nx*cos(a)*.047,y+sin(a)*.047,z+nz*cos(a)*.047)})
  }
  p.needsUpdate=true
 }
 // A knot that is being dragged is only in its place while the frame is drawn, so that is when the ropes are laid.
 slip.place=function(){lineOf.forEach((m,i)=>{const [p,q]=ropes[i];lay(m,knots[p].position,knots[q].position,m.userData.calm,i)});T.Object3D.prototype.place.call(this)}
 const strokes=loose(group(slip,0,0,0,0,'strokes')),chalk=[];hits.push([strokes,-.18,.01,1.37,2.2,.04,.4])
 each(18,i=>{const five=i%5===4,m=keep(box(strokes,0xf4efe2,-1.15+(i/5|0)*.62+(five?.17:i%5*.11),.006,1.36,five?.5:.035,.012,five?.035:.26));if(five)m.rotation.y=.5;chalk.push(m)})

 // Nils's boat, lying on the sand until the ropes come clear.
 const boat=loose(group(harbour,-2.9,0,.35,.4)),heel=keep(can(group(boat),'wood',.012,D=>D.ropes?'She is upright, and pulling at her rope.':D.oven?'She is lying on her side until somebody sees to the ropes.':'Nils’s boat. Nobody is aboard.')),LEAN=-1.02
 const rib=hull(heel,3.8,1.5,1.05,[C.red,C.red,C.cream,0x2f7f78,C.oak,C.oak,plank])
 box(heel,C.cream,.3,1.28,0,1.05,.62,.86);box(heel,C.oak,.3,1.01,0,1.13,.06,.94);box(heel,tone(C.oak,.8),.3,1.6,0,1.2,.05,1.02);arched(heel,C.oak,.3,1.62,0,1.26,.13,1.08);for(const a of [-1,1])for(const b of [-1,1])cyl(heel,C.oak,.3+a*.525,1.28,b*.43,.035,.6,.035,8)
 // Windows in front, a door behind, a stove pipe, and a lifebuoy on the roof.
 {const f=group(heel,.83,1.37,0,pi/2),b=group(heel,-.225,0,0,-pi/2);for(let i=-1;i<2;i++){box(f,C.oak,i*.27,0,0,.25,.3,.03);box(f,C.navy,i*.27,0,.01,.2,.25,.03)}box(b,C.wood,0,1.27,0,.42,.56,.04);box(b,C.navy,0,1.39,.015,.26,.2,.03);ball(b,C.gold,.13,1.2,.04,.025)
 cyl(heel,C.navy,0,1.84,-.3,.04,.34,.04,10);cyl(heel,C.navy,0,2.01,-.3,.02,.05,.08,10);const r=group(heel,.52,1.78,0);r.rotation.x=pi/2;hoop(r,C.cream,0,0,0,.17,.045);for(let i=0;i<4;i++)hoop(group(r),C.red,0,0,0,.17,.048,.5).rotation.z=i*pi/2}
 // Rope fenders over the side, lines from the mast to both ends, and a coil on the deck.
 for(const s of [-1,1]){for(const x of [-1.1,-.1,.9]){const [X,y,z]=rib(x/3.8+.5)[4];ball(heel,0xe6c48e,X,y-.2,s*(z+.07),.075,.13,.075);rod(heel,0xe6c48e,[X,y-.1,s*(z+.06)],[X,y+.05,s*(z-.02)],.014)}rod(heel,C.navy,[1,3.05,0],[.8,1.1,s*.66],.009)}
 rod(heel,C.navy,[1,3.1,0],[1.98,1.3,0],.009);rod(heel,C.navy,[1,3.1,0],[-1.86,1.06,0],.009);for(const r of [.2,.13]){const m=hoop(heel,0xe6c48e,-1.1,1.01,.3,r,.035);m.rotation.x=pi/2}
 for(const s of [-1,1]){disk(heel,C.gold,.12,1.34,s*.44,.15,.04);disk(heel,C.navy,.12,1.34,s*.45,.1,.05);box(heel,C.navy,.56,1.36,s*.44,.3,.22,.03)}
 const cabin=mended(keep(group(heel)),'cabin light');for(const j of [-1,1]){disk(cabin,C.light,.12,1.34,j*.468,.11,.03);box(cabin,C.light,.56,1.36,j*.455,.32,.24,.03)}for(let i=-1;i<2;i++)box(cabin,C.light,.858,1.37,i*.27,.02,.25,.2)
 cyl(heel,C.oak,1.0,2.05,0,.055,2.3,.08,10);rod(heel,C.oak,[1.0,1.75,0],[-1.35,1.95,0],.045);ball(heel,C.gold,1.0,3.24,0,.08)
 each(9,i=>{ball(heel,C.cream,.8-i*.245,1.95+i*.019,0,.19,.115,.13);if(i)hoop(group(heel,.922-i*.245,1.94+i*.019,0,pi/2),0xc99a5f,0,0,0,.115,.018)})
 box(heel,C.wood,-1.96,.55,0,.12,.9,.07);rod(heel,C.oak,[-1.96,1,0],[-1.45,1.2,0],.028)
 // How high her keel is when she leans over by `roll` and rests on the sand.
 const rest=roll=>{let low=9;each(9,i=>{for(const [,y,z] of rib(i/8).slice(0,6))for(const j of [-1,1])low=min(low,y*cos(roll)-j*z*sin(roll))});return SAND-.03-low}
 boat.position.y=rest(LEAN);heel.rotation.x=LEAN
 // Three of his ropes go right round her and across to the kerb of the slipway.
 const tether=loose(group(harbour));for(const [x,z] of [[-1.3,1.6],[-.4,.7],[.5,-.3]]){
  const r=rib(x/3.8+.5),at=(o,...v)=>harbour.worldToLocal(o.localToWorld(new V(...v))).toArray()
  tube(tether,0xe6c48e,[...[0,1,2,3,4,5].map(j=>at(heel,r[j][0],r[j][1]+(j>3?.04:-.03),r[j][2]+(j>4?-.05:.05))),at(slip,1.9,.16,z)],.05);cyl(tether,C.navy,...at(slip,1.88,.12,z),.07,.2,.06,10)
 }
 // One rope is enough to hold her once she floats. He has tied it to the bollard himself.
 const moored=mended(loose(can(group(harbour),'cloth',.01,'It is mostly knot.')),'mooring rope')
 for(const pts of [[[-.55,.65,-1.2],[-.9,.7,-1.75],[-1.3,.95,-2.4],[-1.6,1.25,-2.83],[-1.7,1.35,-2.87]],[[-1.7,1.25,-2.87],[-1.9,1.15,-2.66],[-1.9,.7,-2.62]]])tube(moored,0xe6c48e,pts,.05)
 for(const [x,r] of [[-1.7,.12],[-1.8,.1],[-1.6,.1]])ball(moored,0xe6c48e,x,1.15+r,-2.87,r)

 // The channel is marked out in squares with line and cork. All of it floats but the stakes, and those the tide covers.
 const channel=loose(group(harbour,0,0,0,0,'buoys')),net=keep(group(channel)),squares=[],plates=[],reefs=[]
 each(6,i=>{box(net,C.cream,X0+HALF,.012,Z0+i*CELL,5*CELL,.016,.022);box(net,C.cream,X0+i*CELL,.012,Z0+HALF,.022,.016,5*CELL)})
 each(36,i=>cyl(net,C.oak,X0+(i%6)*CELL,.02,Z0+Math.floor(i/6)*CELL,.05,.06,.05,16))
 each(25,i=>{
  const g=parts(channel,'buoys',i,cellX(i),0,cellZ(i)),glow=keep(box(g,0x86cdc6,0,.004,0,CELL-.1,.012,CELL-.1));squares.push(glow);glow.visible=false
  hits.push([g,0,.12,0,CELL-.03,.26,CELL-.03])
  if(i in stakes){
   const post=keep(group(g));cyl(post,C.wood,0,-.25,0,.045,1.34,.045,8)
   const face=group(post,-.03,.46,0,-pi/2);face.rotation.order='YXZ';face.rotation.x=-.75
   plates[i]={post,rim:keep(box(face,C.oak,0,0,0,.5,.5,.05))}
   art(face,0,0,.03,.42,.42,c=>{fill(c,'#fff3d6');label(c,stakes[i],50,56,84,'#1c3650')})
  }
  if(rocks.includes(i)){const r=keep(group(g,0,.01,0));mesh(r,new T.CylinderGeometry(.3,.36,.02,7),0x2b5a66,0,0,0).scale.z=.8;mesh(r,new T.CylinderGeometry(.18,.24,.02,6),0x1f4552,.03,.012,.02);reefs.push(r)}
 })
 // Seven buoys on a raft at the landward end, and small flags for squares known to be clear.
 const raft=keep(group(channel,.34,0,Z0+HALF));each(12,i=>box(raft,[C.wood,0x7a4a35,C.oak][i%3],0,.05,(i-5.5)*.32,.42,.06,.29));for(const x of [-.14,.14])rod(raft,C.dark,[x,-.02,-1.9],[x,-.02,1.9],.07);raft.userData.as=()=>'part/buoys/tile32'
 const floatsAt=[],beacon=k.ember({color:0xffdc6e}),lit=[],buoy=each(7,i=>{const g=keep(group(channel));g.userData.as=()=>'part/buoys/tile'+(floatsAt[i]??25+i);cyl(g,C.navy,0,.03,0,.2,.06,.17);cyl(g,C.red,0,.13,0,.19,.16,.22);cyl(g,C.cream,0,.25,0,.15,.09,.185);cyl(g,C.red,0,.36,0,.06,.14,.145);cyl(g,C.gold,0,.435,0,.07,.025,.07);cyl(g,C.navy,0,.5,0,.018,.16,.018,6);ball(g,C.gold,0,.6,0,.065);const l=mended(keep(mesh(g,k.smooth(18,12),C.light,0,.6,0)),'buoy lamp');l.scale.setScalar(.12);l.material=beacon;lit.push(l);floatsAt.push(null);return g})
 const flags=each(25,i=>{if(i in stakes)return;const g=keep(group(channel,cellX(i),0,cellZ(i)));g.userData.as=()=>'part/buoys/tile'+i;cyl(g,C.oak,0,.03,0,.1,.06,.1,10);cyl(g,C.cream,0,.24,0,.016,.44,.016,6);facets(g,0xf4f0e2,[[[0,.45,.0],[0,.25,0],[.0,.35,-.26]],[[0,.25,0],[0,.45,0],[.0,.35,-.26]]]);return g})
 // His notes lie on a crate. He carries it up to the quay before the sea comes in.
 const crate=loose(group(harbour,0,0,0,0,'soundings')),stow=high=>{const [x,y,z,a]=high?[-1.5,1.1,-4.4,0]:[-.95,SAND,2.9,-1.2];crate.position.set(x,y,z);crate.rotation.y=a}
 crate.scale.setScalar(1.35);hits.push([crate,0,.36,.02,.92,.95,.9])
 box(crate,C.oak,0,.17,0,.62,.4,.46);box(crate,C.wood,-.02,.44,-.12,.5,.2,.05);for(const y of [.06,.27])box(crate,0xd9a463,0,y,.235,.6,.13,.02)
 {const b=group(crate,-.02,.5,.02,.12);b.rotation.order='YXZ';b.rotation.x=.55;box(b,C.wood,0,-.03,.04,.6,.03,.46);box(b,C.wood,0,.0,.27,.6,.06,.03);box(b,0x2f7f78,0,0,0,.5,.03,.36);art(b,0,.02,0,.46,.32,c=>{fill(c,'#fbf1d8');line(c,'#c9a777',1,50,2,50,98);for(let j=0;j<4;j++){line(c,'#6b9aa0',1,8+j*11,14,8+j*11,80);line(c,'#6b9aa0',1,8,14+j*22,41,14+j*22)}label(c,'2',24,46,20,'#a2402c');for(let j=0;j<7;j++)line(c,'#6b5544',1.4,57,16+j*11,92-j*7%19,16+j*11)},true);rod(b,C.gold,[.12,.035,.12],[.3,.035,-.08],.014)}

 // What the sea forgot: pools that catch the sky, three anchors, and the buffer stop off the old bridge, more or less upright.
 const relics=group(harbour);relics.userData.own=true
 const pools=group(relics);pools.userData.own=true;for(const [x,z,r,d,a] of [[-5.4,2.5,.7,.32,.3],[-3.1,3.3,.5,.22,-.3],[-7.4,3.1,.42,.2,1.1],[-1.9,-1.9,.45,.2,.2]])for(const [col,w,y] of [[0x9a8260,1.14,0],[0xa9cdd2,1,.008]]){const p=mesh(pools,new T.CylinderGeometry(1,1,.02,18),col,x,SAND+y,z);p.scale.set(r*w,1,d*w);p.rotation.y=a}
 for(const at of [[relics,-2.1,SAND-.1,3.9,.85,.3,.55],[relics,-7.9,SAND-.05,.9,.95,.3,-.24],[relics,2.05,1.12,-4.6,.55,-.4,.12]])can(anchor(...at),'metal',.05,'One of Nils’s. He had given up looking for it.')
 const nils=loose(friend(harbour,'Nils',-.75,SAND,-.95));nils.name='nilsPier'
 const wreck=group(relics,-9.6,-.4,-2.2,pi-.5,'wreck');wreck.rotation.z=-.05;hits.push([wreck,0,.5,0,1.9,1.1,1])
 for(const j of [-1,1]){box(wreck,0x6f4430,j*.56,.27,-.06,.2,1.3,.2);box(wreck,0x8a553c,j*.56,.16,-.42,.15,1,.15).rotation.x=.7;box(wreck,C.steel,j*.56,.07,.12,.07,.07,.7);disk(wreck,C.steel,j*.62,.62,.16,.09,.14);disk(wreck,C.navy,j*.62,.62,.24,.19,.05);box(wreck,C.cream,j*.86,.62,.08,.09,.41,.15)}
 box(wreck,C.red,0,.62,.08,1.8,.4,.14)
 art(wreck,0,.62,.155,.8,.3,c=>{fill(c,'#1f5a43');label(c,'DUE FOR INSPECTION',50,20,15,'#ffedbe');label(c,'FRIDAY',50,64,58,'#ffedbe')})
 // A gull or two, and a crab with somewhere to be.
 const gull=(p,x,y,z,a)=>{const g=can(group(p,x,y,z,a),'toy',.22,'It has been waiting for a sandwich since Thursday.');ball(g,0,0,.16,0,.12,.13,.22);ball(g,0,0,.33,.13,.09);k.embody(g,'gull',winged);return g}
 k.people.push(gull(quay,-2.4,1.95,-.55,.5),gull(quay,3.7,.38,.93,-.5))
 const crab=loose(can(group(harbour),'wood',.3,'He has somewhere to be.'));ball(crab,0,0,.1,.03,.26,.11,.16);k.embody(crab,'crab',scuttle)
 k.people.push(crab)

 // The Friday boat. Only her funnel and masthead lamp show until the fog lifts.
 const ferry=loose(can(group(harbour,0,0,-1.95,pi),'horn',.012,D=>D.shadow?'The Friday boat, in on a Saturday.':'Only her funnel shows above the fog.')),deck=mended(keep(group(ferry)),'Friday boat'),top=keep(group(ferry))
 const ribs=hull(deck,3.7,1.34,1.05,[C.red,C.red,C.cream,C.navy,C.gold,C.oak,plank])
 // Portholes along her side, and a rail for the people on deck.
 for(const s of [-1,1]){each(6,i=>{const [x,y,z]=ribs(.12+i*.11)[4];disk(deck,C.gold,x,y-.17,s*z*.996,.066,.03);disk(deck,C.light,x,y-.17,s*z,.046,.04)});const top=each(9,i=>{const [x,y,z]=ribs(i/8.2)[4],at=[x,y+.24,s*z*.96];rod(deck,C.cream,[x,y,s*z*.96],at,.014);return at});tube(deck,C.cream,top,.018);tube(deck,C.cream,top.map(([x,y,z])=>[x,y-.11,z]),.01)}
 box(deck,C.cream,-.25,1.25,0,1.95,.58,.86);box(deck,C.navy,-.25,1.56,0,2.1,.05,1.0);arched(deck,C.navy,-.25,1.58,0,2.14,.08,1.02);box(deck,C.cream,.42,1.82,0,.62,.46,.68);box(deck,C.navy,.42,2.07,0,.76,.05,.84);arched(deck,C.navy,.42,2.09,0,.8,.09,.86)
 for(const j of [-1,1]){each(5,i=>box(deck,C.light,i*.36-.97,1.29,j*.435,.24,.26,.03));box(deck,C.light,.42,1.86,j*.345,.4,.22,.03);plate(deck,'FRIDAY',1.12,.86,j*.49,.66,.17).rotation.set(-.06*j,j>0?.3:pi-.3,0)}
 box(deck,C.light,.735,1.86,0,.03,.22,.5)
 cyl(top,C.red,-.42,1.93,0,.2,1.3,.22,16);cyl(top,C.cream,-.42,2.32,0,.212,.16,.214,16);cyl(top,C.navy,-.42,2.6,0,.2,.14,.2,16)
 rod(top,C.oak,[1.1,1.0,0],[1.1,3.0,0],.04);box(top,C.navy,1.1,3.12,0,.2,.05,.2);box(top,C.light,1.1,3.0,0,.15,.2,.15)
 // Lamps on a wire, from the bow to the mast to the funnel to the stern.
 ;[[1.86,1.35],[1.1,2.95],[-.42,2.72],[-1.8,1.35]].reduce(([x,y],to)=>{tube(deck,C.navy,each(8,i=>{const u=i/7,at=[x+(to[0]-x)*u,y+(to[1]-y)*u-.7*u*(1-u),0];ball(deck,C.light,...at,.055);return at}),.012);return to})
 // The plank up to the quay, everyone who came down to meet her, and Ines with Otto and all they have brought.
 const PLANK=1.35,met=mended(keep(group(quay)),'passengers'),rosa=keep(friend(quay,'Rosa',PLANK+.64,0,.12));rosa.name='rosaQuay'
 const gangway=loose(group(quay,PLANK,-.36,1.5));gangway.rotation.x=.76;box(gangway,plank,0,0,0,.42,.05,1.1);each(5,i=>box(gangway,C.oak,0,.04,i*.2-.4,.42,.03,.04))
 // The letter goes into the pocket of her coat on the last page.
 const pocket=keep(rosa.userData.figure.on('hip'));box(pocket,C.cream,-.13,.67,.115,.1,.1,.01).rotation.set(-.1,-.7,.12)
 const ines=friend(met,'Ines',PLANK-.4,0,.1),otto=friend(met,'Otto',PLANK+.1,0,.36);ines.name='inesQuay';otto.name='ottoQuay'
 box(ines,C.wood,-.38,.2,.12,.16,.34,.4);box(ines,C.gold,-.38,.39,.12,.05,.04,.12)

 // Fog lies on the sea past the channel. A line of sight sees as much of each lump as it has to go through, so none has an edge.
 const lumps=[[1.4,.4,0,2.5,1.7,2.3],[.6,.2,2.3,1.8,1,1.7],[2.8,.3,-1.8,2.3,1.5,1.7],[2.1,.2,3.6,2.4,1.1,1.8],[4.2,.4,1,2.6,1.6,2.3],[-.3,.2,-1.6,1.7,1,1.3],[5.2,.2,3.8,2.7,1.1,2],[6,.3,-.8,2.4,1.2,2]]
 const thick=new T.MeshBasicMaterial({transparent:true,depthWrite:false}),puff=new T.SphereGeometry(1.06,16,10)
 thick.look={name:'fog',firm:true,lib:'uniform vec3 skyLow;uniform vec2 tide;',bend:'tint=position;lean=1./(grow.xyz*length(model[0].xyz));at.xy+=.09*sin(time*vec2(.31,.47)+spot.x*3.);',
  skin:'{vec3 d=normalize(near*lean);float b=dot(tint,d),h=b*b-dot(tint,tint)+1.;if(h<0.)discard;base=vec4(mix(skyLow,vec3(1.),.45),opacity*(1.-exp(-2.6*h*h))*smoothstep(-.05,.6,at.y-tide.x)*smoothstep(.5,4.,length(near)));}'}
 puff.setAttribute('spot',new T.Float32BufferAttribute(lumps.flatMap(([x,y,z])=>[x,y,z,0]),4));puff.setAttribute('grow',new T.Float32BufferAttribute(lumps.flatMap(v=>[...v.slice(3),1]),4));puff.boundingSphere={center:new V(3,0,1),radius:8}
 const fog=loose(can(group(harbour,6.4,0,-1.2),'cloth',.02,'It smells of salt and coal smoke.')),bank=new T.Mesh(puff,thick);fog.add(bank);bank.raycast=()=>{}
 // Out there both can be seen and smelled from the quay. Nobody has to go nearer.
 for(const g of [fog,ferry])g.userData.poke.close=14

 // What the light from the Hill does to the water: a bright round, and a wren the size of a church.
 const flat=(p,geo,col,opacity)=>{const m=keep(mesh(p,geo,C.light,0,0,0));m.material=new T.MeshBasicMaterial({color:col,transparent:true,opacity,depthWrite:false,side:T.DoubleSide});m.castShadow=false;m.raycast=()=>{};return m}
 const pool=keep(group(world.wilds));pool.rotation.x=-pi/2
 flat(pool,new T.CircleGeometry(3.2,56),0xffe39c,.6)
 brass.forEach((_,i)=>{const o=new T.Shape(shadow(i,0).map(([x,y])=>new T.Vector2((x-49)*.055,(53-y)*.055))),m=flat(pool,new T.ShapeGeometry(o),0x1d3346,1);Object.assign(m.material,{transparent:false,depthWrite:true});m.position.z=.004+i*.002})
 const ray=flat(world.wilds,new T.ConeGeometry(1,1,40,1,true).translate(0,-.5,0).rotateX(-pi/2),0xffd98a,.16);ray.material.blending=T.AdditiveBlending;ray.position.set(-10,17.15,-70)

 // The way up the Hill begins under an arch with a moon on it, and there are ninety-one steps, as Edda says.
 {
  const {p}=world.land.lanes[8],at=t=>{const i=Math.floor(t),a=p[i],b=p[i+1];return [a.x+(b.x-a.x)*(t-i),a.z+(b.z-a.z)*(t-i),Math.atan2(b.x-a.x,b.z-a.z)]},{form,strew}=world.town
  strew(form(g=>box(g,C.oak,0,0,0,1.2,.16,.2)),each(91,i=>{const [x,z,a]=at(5+i*(p.length-7)/91);return [x,world.ground(x,z)-.03,z,a]}),{cast:false})
  const [x,z,a]=at(3),arch=group(world.wilds,x,world.ground(x,z),z,a)
  for(const s of [-.88,.88]){box(arch,C.wood,s,1.1,0,.14,2.3,.14);k.lantern(arch,DOME,s,1.6,.14,.08);k.lantern(arch,DOME,s,1.6,-.14,.08)}
  mesh(arch,new T.TorusGeometry(.88,.075,6,20,pi),C.wood,0,2.22,0);disk(arch,C.navy,0,2.62,0,.46,.09);disk(arch,C.gold,0,2.62,0,.49,.06)
  for(const j of [0,1]){const g=group(arch,0,2.62,0,j*pi);mesh(g,new T.CircleGeometry(.33,28),C.light,0,0,.05);mesh(g,new T.CircleGeometry(.26,28),C.navy,.12,.06,.055)}
  can(arch,'wood',.008,'Ninety-one steps to the light. Somebody has scratched “nearly” into the post. It is not true.');world.town.pets.push(arch)
  k.batch(T,[arch],[]);world.floor.furnish(arch)
 }

 // ── Edda's dome ──
 // A round vault instead of the engine's four square walls.
 const [west,north,south,east]=k.walls(dome),R=4*Math.SQRT2,RIM=.96,SILL=.42,plum=0x54375a,night=0x2c3563,copper=0xc4703c
 // A point on the vault in a wall's own measure: a is the way round, e the way up.
 const vault=(a,e,r=R)=>[r*cos(e)*sin(a),.5+r*sin(e),4-r*cos(e)*cos(a)],low2=a=>Math.acos(min(1,Math.SQRT1_2/cos(a)))
 const star4=(p,col,at,r,face)=>{const g=group(p,...at);facets(g,col,each(8,i=>{const q=j=>{const s=j%2?r*.3:r;return [s*sin(j*pi/4),s*cos(j*pi/4),0]};return [[0,0,r*.12],q(i+1),q(i)]}));if(face)g.lookAt(face);return g}
 const shells=[],shutters=[],seams=[],bay=(wall4,slit,before,after)=>{
  const g=keep(group(wall4));shells.push(g)
  const inside=[[],[]],outside=[],rim=[],ends=[[],[]],wall=[[[0,0,0],[4,0,0],[4,.5,0]],[[0,0,0],[-4,.5,0],[-4,0,0]]],arc=[]
  each(18,i=>{
   const a=(i-9)*pi/36-(i?0:.006),b=(i-8)*pi/36+(i===17?.006:0),open=slit*(a+b)/2>pi*8/36,top=open?SILL:RIM,rows=open?4:6
   const at=(u,j,r)=>{const l=low2(u);return vault(u,l+(max(l,top)-l)*j/rows,r)}
   each(rows,j=>{inside[(i>>1)%2].push(...quad(at(a,j),at(b,j),at(b,j+1),at(a,j+1)));outside.push(...quad(at(b,j,R+.15),at(a,j,R+.15),at(a,j+1,R+.15),at(b,j+1,R+.15)))
    if(i%17===0){const u=i?b:a,q=[at(u,j),at(u,j+1),at(u,j+1,R+.15),at(u,j,R+.15)];ends[i&1].push(...quad(...q),...quad(...q.reverse()))}})
   rim.push(...quad(at(a,rows),at(b,rows),at(b,rows,R+.15),at(a,rows,R+.15)))
   wall.push([[0,0,0],at(b,0),at(a,0)]);arc.push(at(a,0));if(i===17)arc.push(at(b,0))
  })
  // The cut edges at either end only show while the next wall is out of sight.
  for(const [i,next] of [before,after].entries()){const e=keep(group(g));facets(e,0xd9c3a2,ends[i]);seams.push([e,next])}
  facets(g,night,inside[0]);facets(g,0x353f73,inside[1]);facets(g,0x5b9a88,outside);facets(g,0xd9c3a2,rim);facets(g,0xc99287,wall)
  tube(g,C.gold,arc.map(([x,y,z])=>[x*.992,y-.03,z+.05]),.05);tube(g,C.gold,each(10,i=>vault((i-4.5)*pi/18,RIM,R+.07)),.1)
  if(slit){
   tube(g,C.gold,each(5,i=>vault(slit*pi*8/36,SILL+(RIM-SILL)*i/4,R-.02)),.055);tube(g,C.gold,each(3,i=>vault(slit*(8+i/2)*pi/36,SILL,R-.02)),.055)
   const door=keep(group(g,0,0,4)),slat=[[],[]];door.userData.way=slit;shutters.push(door)
   each(9,j=>each(2,i=>{const e=SILL-.02+j*(RIM-SILL+.02)/9,f=e+(RIM-SILL+.02)/9,[a,b]=[i,i+1].map(v=>slit*(8+v/2)*pi/36),q=(u,v)=>{const [x,y,z]=vault(u,v,R+.06);return [x,y,z-4]};slat[j%2].push(...slit>0?quad(q(a,e),q(b,e),q(b,f),q(a,f)):quad(q(b,e),q(a,e),q(a,f),q(b,f)))}))
   facets(door,0xb5793f,slat[0]);facets(door,0x935c2f,slat[1])
  }
  box(g,plum,0,.5,.05,7.96,1.0,.1);each(9,i=>box(g,0x65456b,(i-4)*.87,.52,.105,.7,.66,.02));box(g,C.gold,0,1.02,.06,7.96,.05,.14);box(g,C.dark,0,.09,.07,7.98,.18,.16)
  for(const j of [-1,1])box(g,0xd9c3a2,j*4.06,.28,-.02,.14,.6,.16)
 }
 bay(west,1,south,north);bay(north,-1,west,east);bay(south,0,east,west);bay(east,0,north,south)
 // The sign over the door hangs from the rim.
 const hung=keep(group(north,1.3,4.15,1.25));box(hung,C.gold,0,0,0,1.4,.44,.05);plate(hung,'TOWN',0,0,.03,1.32,.36,false,'#1f3b4d','#fbf1da');rod(hung,C.gold,[-.5,.2,0],[-.5,1,-.38],.022);rod(hung,C.gold,[.5,.2,0],[.5,1,.06],.022)
 // Gold stars on the inside of the vault, and a moon out in the gap.
 const heavens=[[-28,46],[-18,50],[-8,49],[6,51],[16,48],[26,40],[32,50],[-37,34],[-41,15],[-34,51],[33,31],[38,40],[-24,38],[-32,25]]
 for(const [i,g] of shells.entries())for(const [a,e] of heavens)star4(g,C.light,vault((i%2?-a:a)*pi/180,e*pi/180,R-.05),.075+e%4*.018,g.localToWorld(new V(0,.5,4)))
 const moon=mended(keep(group(shells[0])),'open roof');{const g=group(moon,...vault(.775,.5,R+.1));g.lookAt(g.getWorldPosition(new V).add(new V(5.9,5.2,6.3)));const o=new T.Shape;o.absarc(0,0,.3,-1.2,1.9);o.absarc(.13,.07,.24,2.2,-1.5,true);mesh(g,new T.ShapeGeometry(o,16),0xfff0c2,0,0,0);for(const [x,y,r] of [[-.16,.26,.05],[-.2,-.16,.06]])star4(g,0xfff0c2,[x,y,0],r)}

 // The harbour lamp: a glass lantern as tall as a person, on a stand that turns.
 const Q=.0285,FROM=[1,1.12,0],WALL=-3.93,onWall=(x,y)=>[(x-49)*Q+.25,2.65-(y-53)*Q],toward=(f,x,y)=>{const [a,b]=onWall(x,y);return [FROM[0]+f*(WALL-FROM[0]),FROM[1]+f*(b-FROM[1]),-f*a]}
 const rig=keep(group(dome,0,0,0,0,'shadow')),lamp=group(rig,FROM[0],.03,0)
 cyl(lamp,plum,0,.07,0,1.22,.14,1.26,48);cyl(lamp,C.gold,0,.15,0,1.12,.05,1.12,48);cyl(lamp,C.navy,0,.18,0,1.04,.04,1.04,48)
 each(24,i=>{const a=i*pi/12;box(lamp,C.gold,1.19*sin(a),.145,1.19*cos(a),.035,.02,i%6?.07:.14).rotation.y=a})
 cyl(lamp,C.gold,0,.34,0,.5,.3,.72,24);cyl(lamp,C.wood,0,.52,0,.66,.08,.66,24)
 const glass=keep(group(lamp,0,1.09,0)),panes=keep(mesh(glass,new T.LatheGeometry([[.5,-.53],[.56,-.4],[.52,-.36],[.6,-.2],[.56,-.17],[.62,0],[.56,.17],[.6,.2],[.52,.36],[.56,.4],[.5,.53]].map(v=>new T.Vector2(...v)),20),0xffe29a,0,0,0));panes.material=new T.MeshLambertMaterial({color:0xffe29a,emissive:0xe08a1e,emissiveIntensity:.45,flatShading:true})
 each(6,i=>{const a=(i+.5)*pi/3;tube(lamp,C.gold,[[.6*sin(a),.55,.6*cos(a)],[.69*sin(a),1.09,.69*cos(a)],[.6*sin(a),1.64,.6*cos(a)]],.032)})
 cyl(lamp,C.gold,0,1.67,0,.67,.09,.67,24);cyl(lamp,C.gold,0,1.83,0,.34,.24,.64,24);cyl(lamp,C.navy,0,2.02,0,.2,.14,.2,16);cyl(lamp,C.gold,0,2.13,0,.13,.08,.27,16);mesh(lamp,new T.TorusGeometry(.11,.028,6,14),C.gold,0,2.27,0)
 {const g=group(lamp,-.62,1.02,0,-pi/2);disk(g,C.gold,0,0,0,.36,.16);disk(g,C.wood,0,0,.05,.31,.1)}
 const eye=keep(disk(group(lamp,-.73,1.02,0,-pi/2),0xfff6d8,0,0,0,.27,.03))
 {const w=group(lamp,.72,.36,.72,pi/4);mesh(w,new T.TorusGeometry(.2,.032,6,18),C.wood,0,.02,.12);for(const j of [0,1])box(w,C.gold,0,.02,.12,j?.36:.03,j?.03:.36,.03);rod(w,C.gold,[0,.02,-.25],[0,.02,.12],.035);ball(w,C.gold,0,.2,.17,.04)}
 // Once it is lit it has a glow round it, which faces the player from every side.
 const halo=mended(keep(mesh(rig,new T.PlaneGeometry(4.6,4.6),C.light,FROM[0],1.2,0)),'harbour light')
 halo.material=new T.MeshBasicMaterial({map:k.paint(c=>{const g=c.createRadialGradient(50,50,8,50,50,50);g.addColorStop(0,'rgba(255,206,120,.46)');g.addColorStop(1,'rgba(255,180,90,0)');fill(c,g)}),transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending})
 halo.castShadow=false;halo.raycast=()=>{};halo.onBeforeRender=(r,q,c)=>{halo.quaternion.copy(c.quaternion);halo.updateMatrixWorld()}
 // The three brass pieces, each a plate cut to the shape its shadow has, made smaller the nearer it hangs to the lamp.
 const metal=[0xe5a145,copper,0xd8c07a],tint=[0xa4661b,0x9a4526,0x7c7030],AT=[.5,.62,.38],outline=(k,f)=>{const o=new T.Shape(brass[k].shape.map(([x,y])=>new T.Vector2(x*Q*f,-y*Q*f)));if(!k){const h=new T.Path;h.absarc(7*Q*f,9*Q*f,2.6*Q*f,0,pi*2);o.holes.push(h)}return o}
 for(const z of [-.13,.13])rod(rig,C.gold,[-.1,.1,z],[-2.4,.1,z],.035);for(const x of [-.25,-1.2,-2.3])box(rig,C.wood,x,.06,0,.14,.06,.5)
 const plates3=brass.map(({pivot},k)=>{
  const [x,y,z]=toward(AT[k],...pivot),g=parts(rig,'shadow',k,x,y,z);g.rotation.y=pi/2;const turn=keep(group(g))
  const post=parts(rig,'shadow',k,x-.05,0,z);rod(post,C.steel,[0,.1,0],[0,y,0],.03);cyl(post,C.gold,0,.16,0,.07,.12,.13,12)
  mesh(turn,new T.ExtrudeGeometry(outline(k,AT[k]),{depth:.05,bevelEnabled:false}),metal[k],0,0,0);disk(turn,C.gold,0,0,.06,.055,.05);disk(turn,C.wood,0,0,.09,.025,.03);disk(g,C.steel,0,0,-.04,.09,.06)
  return turn
 })
 // The shaft goes from the lamp through the legs, the head and the tail, and turns whatever hangs further along it.
 shaft.reduce((from,k)=>{const to=toward(AT[k],...brass[k].pivot);rod(rig,C.steel,from,to,.022);ball(rig,C.gold,...to,.06);return to},[FROM[0]-.7,1.05,0])
 // The round of light on the wall, the rays that carry it, and the shadow the three pieces throw together.
 const beam=keep(group(west,0,0,0,0,'shadow'));art(beam,...onWall(49,53),.035,3.42,3.42,c=>{const g=c.createRadialGradient(50,50,8,50,50,50);g.addColorStop(0,'#fff6d6');g.addColorStop(.75,'#ffe9ae');g.addColorStop(.93,'#ffd98a');g.addColorStop(1,'#eab669');fill(c,g)},false,true)
 const dark=basic(0x33263f),tints=tint.map(basic)
 const cast=brass.map(({pivot},n)=>{const g=parts(beam,'shadow',n+3,...onWall(...pivot),.05),m=keep(mesh(g,new T.ShapeGeometry(outline(n,1)),C.navy,0,0,n*.004));m.material=dark;m.castShadow=false;return m})
 {const [cx,cy]=onWall(49,53),at=(i,f)=>{const a=i*pi/20;return [f*(cx+1.71*sin(a)),FROM[1]+f*(cy+1.71*cos(a)-FROM[1]),5-f*4.96]};flat(beam,k.cut(each(40,i=>quad(at(i,.16),at(i+1,.16),at(i+1,1),at(i,1))).flat()),0xffe9ae,.12)}

 // Edda's star chart: a round slate with the Finch chalked behind its own stars.
 const K=.0205,chart=group(north,-1.52,2.5,.09,0,'stars'),spot=i=>[(stars[i][0]-51)*K,(51.5-stars[i][1])*K]
 disk(chart,C.gold,0,0,0,1.32,.12);disk(chart,C.wood,0,0,.04,1.27,.12)
 const u=100/2.4,chalk2=(c,bright)=>{
  c.save();c.translate(50,50);c.scale(K*u,K*u);c.translate(-51,-51.5)
  c.fillStyle=bright?'rgba(158,196,214,.62)':'rgba(140,176,200,.26)';c.beginPath();c.moveTo(99,37);c.quadraticCurveTo(88,30,86,24);c.quadraticCurveTo(80,15,70,18);c.quadraticCurveTo(61,21,56,28);c.quadraticCurveTo(42,34,30,42);c.lineTo(3,28);c.lineTo(8,56);c.lineTo(26,60);c.quadraticCurveTo(28,78,50,85);c.quadraticCurveTo(68,85,74,69);c.quadraticCurveTo(80,58,81,46);c.quadraticCurveTo(90,42,99,37);c.fill()
  c.fillStyle=bright?'rgba(214,232,238,.6)':'rgba(178,212,228,.2)';c.beginPath();c.moveTo(60,34);c.quadraticCurveTo(66,52,51,58);c.quadraticCurveTo(38,62,14,50);c.quadraticCurveTo(36,46,44,38);c.fill()
  c.strokeStyle=bright?'rgba(158,196,214,.62)':'rgba(140,176,200,.3)';c.lineWidth=1.3;for(const x of [44,55]){c.beginPath();c.moveTo(x,83);c.lineTo(x+3,93);for(const q of [-3,1,4.5]){c.moveTo(x+3,92.6);c.lineTo(x+3+q,95.4)}c.stroke()}
  dot(c,82,27,1.9,bright?'#1b2c48':'rgba(220,236,240,.5)');c.restore()
 }
 const slate=(z,bright)=>art(chart,0,0,z,2.4,2.4,c=>{
  fill(c,'#1d2f4d');for(const r of [47,45.6,30,15]){c.strokeStyle=r>40?'#d9a463':'rgba(217,196,150,.18)';c.lineWidth=.5;c.beginPath();c.arc(50,50,r,0,pi*2);c.stroke()}
  for(let i=0;i<72;i++){const a=i*pi/36;line(c,'#d9a463',i%6?.35:.8,50+45.6*sin(a),50-45.6*cos(a),50+47*sin(a),50-47*cos(a))}
  for(let i=0;i<40;i++)dot(c,50+(8+i*17%36)*cos(i*2.4),50+(8+i*17%36)*sin(i*2.4),.35,'rgba(255,240,200,.5)')
  chalk2(c,bright);c.translate(50,50);c.scale(K*u,K*u);c.translate(-51,-51.5);c.setLineDash([2.2,1.8])
  lines.forEach(([a,b],i)=>line(c,'rgba(255,236,190,.55)',.75,...stars[a],...stars[b]));c.setLineDash([])
  for(const i of arrows){const [[x,y],[X,Y]]=lines[i].map(q=>stars[q]);c.save();c.translate(x+(X-x)*.52,y+(Y-y)*.52);c.rotate(Math.atan2(Y-y,X-x));for(const q of [-1.1,1.1])line(c,'#efcf8c',.8,q-1.1,-1.9,q+.7,0,q-1.1,1.9);c.restore()}
 },false,true)
 slate(.105,false);const finished=mended(keep(slate(.108,true)),'star chart');finished.visible=false
 const studs=stars.map((_,i)=>{const g=parts(chart,'stars',i,...spot(i),.13),m=keep(group(g)),r=i===firstStar?.17:.1;disk(m,C.gold,0,0,0,r*.62,.03);star4(m,i===firstStar?0xfff6d8:C.light,[0,0,.02],r);if(i===firstStar)star4(m,C.light,[0,0,.015],r*.8).rotation.z=pi/4;hits.push([g,0,0,.02,.44,.44,.1]);return m})
 const threads=lines.map(()=>{const m=keep(box(chart,C.light,0,0,.125,.1,.034,.03));m.visible=false;m.userData.g=0;return m}),lead=keep(box(chart,C.light,0,0,.125,.1,.022,.02));lead.visible=false
 const ring=keep(mesh(chart,new T.TorusGeometry(.15,.022,6,24),C.light,0,0,.14));ring.visible=false
 // The almanac on its stand, between the chart and the door.
 const stand=group(north,.2,0,.72,0,'almanac');cyl(stand,C.wood,0,.05,0,.3,.1,.36,16);cyl(stand,C.oak,0,.55,0,.06,1,.09,10);hits.push([stand,0,.75,0,1.16,1.5,.95])
 const open2=(p,left,right,s=1)=>{const o=group(p);o.scale.setScalar(s);for(const j of [-1,1]){const g=group(o,j*.155,.02,0);g.rotation.z=j*.1;box(g,C.cream,0,0,0,.31,.05,.42);art(g,0,.028,0,.29,.4,j<0?left:right,true)}box(o,plum,0,-.025,0,.68,.03,.47)}
 const rows4=(c,n,y=20)=>{for(let j=0;j<n;j++)line(c,'#8a7461',2,14,y+j*12,86-(j*23)%30,y+j*12)}
 {const t=group(stand,0,1.1,0);t.rotation.x=.62;box(t,C.wood,0,-.08,0,1.08,.06,.8);box(t,C.gold,0,-.02,.4,1.08,.1,.05);open2(t,c=>{fill(c,'#fbf0d6');lines.slice(0,16).forEach(([a,b])=>line(c,'#7c5a94',2,...stars[a].map(v=>v*.8+10),...stars[b].map(v=>v*.8+10)))},c=>{fill(c,'#fbf0d6');rows4(c,6)},1.45)}

 // Ledgers, thick and thin, all the same height and all square to the edge of the shelf.
 const cloth=[0x7c5a94,C.navy,0x2f7f78,0x8f3f36,0x5d4a86,0xa5793f],ledgers=(p,x,y,z,n,w,h,from=0)=>{
  const end=x+(n-.5)*w;x-=w/2
  for(let i=from*7;end-x>.06;i++){
   const t=min(end-x,[.15,.1,.13,.09,.17,.11,.12][i%7]);x+=t
   box(p,cloth[(i*4+(i/3|0)*5)%6],x-t/2,y+h/2,z,t-.02,h,.3)
   for(const [v,c] of i%3?[[.1,C.gold],[.8,C.gold],[.87,C.gold]]:[[.1,C.gold],[.76,C.light]])box(p,c,x-t/2,y+h*v,z+.15,t-.019,c===C.light?.12:.022,.008)
  }
 }
 const shelf=can(group(west,-.05,0,.32),'wood',.004,'Edda’s ledgers. They are all the same height.');box(shelf,C.wood,0,.05,0,3.9,.1,.46);box(shelf,C.dark,0,.42,-.2,3.8,.7,.05);box(shelf,C.oak,0,.8,0,4.0,.07,.5);for(const x of [-1.92,-.64,.64,1.92])box(shelf,C.wood,x,.42,0,.07,.72,.44)
 for(const [i,x] of [-1.79,-.51,.77].entries())ledgers(shelf,x,.1,.02,9,.128,.56,i*2)
 // The telescope, under the gap in the vault.
 const scope=keep(can(group(west,2.2,0,1.75,-pi/4),'metal',.03,'You were told not to touch that.'));for(const j of [0,1,2]){const q=j*pi*2/3+pi/3;rod(scope,C.wood,[.08*sin(q),1.42,.08*cos(q)],[.62*sin(q),.02,.62*cos(q)],.045)}cyl(scope,C.gold,0,1.42,0,.13,.16,.17,14);cyl(scope,C.gold,0,.62,0,.3,.03,.3,18)
 const barrel=keep(group(scope,0,1.6,0));{const g=group(barrel);g.rotation.x=-pi/2;for(const [col,y,r,h,b] of [[C.navy,.35,.19,1.5,.16],[C.gold,1.08,.215,.12,.215],[C.gold,-.36,.17,.1,.17],[C.gold,.32,.195,.1,.19],[C.wood,-.58,.1,.4,.1],[C.gold,-.8,.12,.08,.08]])cyl(g,col,0,y,0,r,h,b,18);cyl(g,C.gold,.24,.05,0,.04,.7,.04,10)}
 // Edda's desk, with the book of harbour lights on it.
 const bureau=can(group(west,-2.95,0,.62),'wood',.006,()=>gone?'The first new line in her book for a year. Two passengers, one suitcase.':'Edda’s desk. Everything on it is square to the edge.');box(bureau,C.oak,0,.76,0,1.66,.09,.86);for(const j of [-1,1]){box(bureau,C.wood,j*.58,.36,0,.42,.72,.72);each(3,i=>{box(bureau,C.oak,j*.58,.14+i*.23,.37,.34,.18,.03);ball(bureau,C.gold,j*.58,.14+i*.23,.4,.028)})}
 box(bureau,C.wood,-.12,.92,-.13,.9,.24,.05);{const g=can(group(bureau,.66,.8,-.24),'metal',.07,()=>(gone?'You move':'Edda moves')+' it back to where it was.');cyl(g,C.gold,0,.03,0,.14,.05,.16,14);rod(g,C.gold,[0,.03,0],[0,.52,0],.025);const h=cyl(g,0x7c5a94,0,.55,.02,.13,.2,.26,16);h.scale.z=.8;cyl(g,C.light,0,.44,.02,.2,.03,.2,14)}
 cyl(bureau,C.navy,-.73,.88,-.28,.07,.14,.09,12);rod(bureau,0xf4efe2,[-.73,.9,-.28],[-.62,1.24,-.34],.014)
 const lights=group(bureau,-.12,1.0,.1,.1,'lights');lights.rotation.order='YXZ';lights.rotation.x=.5;box(lights,C.wood,0,-.07,.03,1,.05,.72);box(lights,C.wood,0,-.02,.38,1,.1,.04);hits.push([lights,0,.12,0,1.3,.8,1]);open2(lights,c=>{fill(c,'#fbf0d6');rows4(c,5,34);label(c,'The Pier',50,18,15,'#8a4f2b')},c=>{fill(c,'#fbf0d6');dot(c,50,46,33,'#ffe29a');c.fillStyle='#2c3350';for(const k of [0,1,2]){c.beginPath();for(const [x,y] of shadow(k,0))c.lineTo(50+(x-49)*.56,46+(y-53)*.56);c.fill()}rows4(c,1,88)},1.36)
 // One year on one sheet. Every day of it was a Thursday, and every day is crossed through.
 const year=can(group(south,1.38,3.1,.12),'cloth',.02,'One year on one sheet, with every day crossed out.');box(year,C.wood,0,0,0,2.16,.09,.1);art(year,0,-.88,0,2.06,1.7,c=>{
  fill(c,'#f8edd2');c.fillStyle='#8f3f36';c.fillRect(0,0,100,15);label(c,'THURSDAY 28 MARCH',50,8.4,9.5,'#ffe9bd')
  ;[31,28,31,30,31,30,31,31,30,31,30,31].forEach((n,m)=>{const x=4+m%4*24,y=20+(m/4|0)*26.5;c.fillStyle='#ecdcb6';c.fillRect(x-1,y-1.5,21,23.5);for(let d=0;d<n;d++){const a=x+1.4+d%7*2.75,b=y+1.6+(d/7|0)*4.4;line(c,'#b94024',.62,a-1,b-1.5,a+1,b+1.5);line(c,'#b94024',.62,a+1,b-1.5,a-1,b+1.5)}})
 })
 const case4=can(group(south,-1.5,0,.34),'wood',.004,'More ledgers. She has been over them twice.');box(case4,C.wood,0,1.36,-.2,3.1,2.72,.08);for(const x of [-1.52,0,1.52])box(case4,C.wood,x,1.36,0,.09,2.72,.48);for(const y of [.06,.72,1.38,2.04,2.7])box(case4,C.oak,0,y,0,3.14,.08,.5)
 each(8,i=>{const x=i%2*1.52-1.4,y=.1+(i>>1)*.66;i===5?(ledgers(case4,x,y,.02,5,.13,.5,4),cyl(case4,copper,x+.95,y+.15,.04,.16,.3,.12,14)):ledgers(case4,x,y,.02,10,.139,.5,i*2)})
 const frame=can(group(south,1.75,0,.62),'cogs',.01,'An abacus. It has got as far as three hundred and sixty-five.');for(const j of [-1,1]){box(frame,C.wood,j*.66,.62,0,.09,1.24,.12);box(frame,C.wood,j*.66,.04,0,.12,.08,.5)}for(const y of [.24,1.2])box(frame,C.oak,0,y,0,1.42,.08,.12)
 each(5,r=>{const y=.38+r*.17;rod(frame,C.steel,[-.64,y,0],[.64,y,0],.014);each(10,i=>{const m=cyl(frame,[C.red,C.gold,0x2f7f78,0x7c5a94,C.navy][r],(i<[3,6,5,10,0][r]?-.58:.02)+i*.062,y,0,.07,.05,.07,10);m.rotation.z=pi/2})})
 // Plan chest, kettle, one cup, the diary and what the sky did without her.
 const plans=can(group(east,-.7,0,.5),'wood',.005,'The whole sky, a sheet to a drawer.');box(plans,C.wood,0,.46,0,2.7,.92,.84);box(plans,C.oak,0,.95,0,2.84,.08,.96);each(10,i=>{const x=i%2*1.3-.65,y=.13+(i>>1)*.165;box(plans,C.oak,x,y,.43,1.22,.13,.03);box(plans,C.gold,x,y,.455,.26,.035,.03)})
 {const g=can(group(plans,-.95,.99,-.05),'metal',.09,'Tea for one.');cyl(g,C.navy,0,.05,0,.2,.1,.24,14);cyl(g,copper,0,.24,0,.19,.26,.26,18);ball(g,copper,0,.37,0,.19,.1,.19);ball(g,C.wood,0,.49,0,.05);tube(g,copper,[[.2,.22,0],[.34,.3,0],[.4,.44,0]],.035);tube(g,C.wood,[[-.17,.4,0],[-.12,.62,0],[.12,.62,0],[.17,.4,0]],.022)}
 cyl(plans,0x7c5a94,-.42,1.07,.12,.1,.16,.08,14);cyl(plans,0x5b3a28,-.42,1.152,.12,.085,.01,.085,14)
 box(plans,C.wood,.55,1.1,-.14,.86,.22,.05)
 const diary=group(plans,.55,1.17,.06,-.08,'margins');diary.rotation.order='YXZ';diary.rotation.x=.45;box(diary,C.wood,0,-.07,.03,.96,.05,.7);hits.push([diary,0,.12,0,1.3,.8,1]);open2(diary,c=>{fill(c,'#fbf0d6');for(const [y,r] of [[24,0],[50,1],[76,2]]){if(r<2){dot(c,22,y,9,'#e5a145');dot(c,22+(r?5:0),y,8,'#33405f')}else{dot(c,26,y,5,'#e5a145');line(c,'#e5a145',2,24,y,8,y-6);line(c,'#e5a145',2,24,y+2,10,y+4)}line(c,'#8a7461',2,40,y-3,88,y-3);line(c,'#8a7461',2,40,y+6,74,y+6)}},c=>{fill(c,'#fbf0d6');rows4(c,6)},1.32)
 for(const j of [0,1,2]){const g=can(group(east,j*1.16-1.86,2.62,.08),'glass',.06,['The first eclipse she missed.','The second eclipse. She missed that one as well.','The comet. The next one is already in the diary.'][j]);disk(g,C.gold,0,0,0,.52,.1);art(g,0,0,.06,.92,.92,c=>{fill(c,'#1d2744');for(let i=0;i<14;i++)dot(c,8+i*41%86,10+i*29%82,.9,'#f6e6b8')
  if(j<2){const h=c.createRadialGradient(50,50,18,50,50,42);h.addColorStop(0,'#ffd984');h.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=h;c.fillRect(0,0,100,100);dot(c,50,50,25,'#ffc861');dot(c,j?60:50,j?44:50,j?24:23.5,'#141b30')}
  else{c.fillStyle='rgba(168,210,230,.75)';c.beginPath();c.moveTo(68,62);c.quadraticCurveTo(40,46,10,16);c.quadraticCurveTo(34,56,60,70);c.fill();dot(c,65,65,9,'#fff2c8')}},false,true)}
 // On the floor: a brass ring let into the boards, a globe of the sky, Edda, and one pile for every hundred days.
 mesh(dome,new T.RingGeometry(3.02,3.1,72),C.gold,0,.04,0).rotation.x=-pi/2;each(24,i=>{const a=i*pi/12;box(dome,C.gold,2.92*sin(a),.034,2.92*cos(a),.04,.014,i%6?.12:.3).rotation.y=a})
 const globe=can(group(dome,3.05,0,-3.05),'glass',.03,'The sky, as it looks from the outside.');cyl(globe,C.wood,0,.06,0,.34,.12,.4,18);cyl(globe,C.wood,0,.34,0,.07,.5,.09,10);mesh(globe,new T.TorusGeometry(.55,.035,6,32),C.gold,0,1.08,0).rotation.y=pi/4;mesh(globe,new T.TorusGeometry(.55,.045,6,32),C.oak,0,1.08,0).rotation.x=pi/2
 const sky=keep(group(globe,0,1.08,0));ball(sky,0x2f4a78,0,0,0,.46);each(12,i=>{const a=i*2.4,b=(i%5-2)*.42,v=[cos(b)*sin(a),sin(b),cos(b)*cos(a)];star4(sky,C.light,v.map(n=>n*.462),.06,sky.localToWorld(new V(...v).multiplyScalar(9)))})
 for(const [i,n] of [100,200,300,365].entries()){const g=can(group(dome,3.42,.035,1.1+i*.73),'cloth',.03,'A notebook for every Thursday. This pile stops at number '+n+'.'),h=i<3?6:4;each(h,j=>{box(g,cloth[(i*2+(j>>1))%6],0,.06+j*.12,0,.62,.105,.48);box(g,C.cream,.012,.06+j*.12,0,.62,.07,.45)});const t=group(g,0,h*.12,0,-pi/2);box(t,C.wood,0,.03,0,.3,.05,.12);const f=group(t,0,.17,0);f.rotation.x=-.2;for(const q of [0,pi]){const m=plate(f,String(n),0,0,q?-.012:.012,.4,.22,false,'#6a2f2a','#fbf0d6');m.rotation.y=q}}
 const edda=keep(friend(dome,'Edda',-1.95,.03,2.45));edda.rotation.y=1.5;edda.name='eddaLight'
 {const g=can(group(dome,-.25,.03,2.65,-2.2),'cloth',.03,D=>D.keys?'Edda is down in the square. The sky can look after itself.':gone?'Edda has gone up the tower. The chair is still warm.':'A good chair for looking up.');box(g,0x2f7f78,0,.32,0,.86,.26,.8);box(g,0x3a918a,0,.49,.05,.6,.12,.66);box(g,0x2f7f78,0,.78,-.35,.86,.8,.18).rotation.x=-.12;for(const j of [-1,1]){box(g,0x276d67,j*.4,.52,.02,.18,.34,.8);disk(g,C.gold,j*.4,.58,.43,.07,.03);for(const q of [-1,1])cyl(g,C.wood,j*.34,.1,q*.3,.05,.2,.04,8)}ball(g,C.gold,0,.62,-.2,.24,.17,.1)}
 {const g=can(group(dome,-2.55,.03,-3.2),'wood',.06,'Old charts of the harbour. The channel has moved since.');cyl(g,0xb5793f,0,.26,0,.3,.52,.23,12);cyl(g,C.wood,0,.5,0,.32,.06,.32,12);for(const [x,z,l,c] of [[-.12,.05,.55,C.cream],[.1,.1,.42,0xecd9ae],[.02,-.13,.66,C.cream],[.14,-.06,.5,0xecd9ae]]){const r=group(g,x,.42,z);r.rotation.set(z*1.4,0,-x*1.4);cyl(r,c,0,l/2,0,.065,l,.065,10);cyl(r,C.red,0,l*.62,0,.07,.04,.07,10)}}

 k.batch(T,[harbour,dome,west,north,south,east,...moving.filter(g=>g.isGroup)],moving)
 // The boat, the crate and Nils are in the way only where they lie or stand.
 {const {floor}=world,lies=(g,when,on=floor)=>{g.updateWorldMatrix(true,true);g.traverse(m=>{if(m.isMesh&&m.userData.baked)floor.mesh.call(on,m,when)})};
  // A boat on its side is nothing to climb about on, so to the feet it is taller than it looks.
  lies(boat,()=>!done.ropes&&boat.visible,{__proto__:floor,solid:(shape,lo,hi,when)=>floor.solid(shape,lo,hi+2,when,true)});lies(nils,()=>!done.ropes&&nils.visible);lies(raft,()=>!done.ropes&&raft.visible);for(const high of [false,true]){stow(high);lies(crate,()=>!!done.ropes===high&&crate.visible)}}
 // Whoever is still down there when the sea comes in can wade out. Nobody can go in.
 {const {floor}=world,wet=()=>world.common.feet[2]<world.tide-.2;for(let x=10;x<23;x++)for(let z=-53;z<-42;z++){const y=world.ground(x+.5,z+.5);if(y>-.5&&y<.1)floor.solid([[x,z],[x+1,z],[x+1,z+1],[x,z+1]],-3,y,wet,true)}}
 for(const [g] of away)g.parent.remove(g)
 for(const [g,...at] of hits)box(g,C.gold,...at).layers.set(1)
 // Fog has nothing solid in it to poke, so an unseen block stands in for it.
 {const m=box(fog,C.cream,2.6,.5,.6,6,1.4,5);m.layers.set(1);m.userData.baked=m.material}
 for(const g of shells)g.traverse(o=>{o.castShadow=false})

 const spots=[[channel,'buoys',X0+HALF,.9,Z0+HALF],[slip,'ropes',0,.9,0],[crate,'soundings',0,1,0],[wreck,'wreck',0,1,0],[chart,'stars',0,1.5,0],[stand,'almanac',0,1.5,0],[rig,'shadow',FROM[0],2.6,0],[lights,'lights',0,.5,0],[diary,'margins',0,.5,0]]
 // Where some of it is gone up to: on the sand at low water, and from the quay when the tide is in.
 const shores={buoys:[[channel,.72,0,Z0+HALF,-pi/2,.7,5.2],[channel,2.4,0,-1,pi+.4,.75,5.6]],soundings:[[crate,0,.5,0,-1.2,.7,1.9],[crate,0,.5,0,0,.7,1.9]]}
 const targets={strokes:[strokes,0,0,1.37,-pi/2,.8,3],ropes:[slip,-.3,.1,-.6,-pi/2,.6,5.2],buoys:shores.buoys[0].slice(),soundings:shores.soundings[0].slice(),wreck:[wreck,0,.42,0,pi-.5,.42,2.6],stars:[chart,0,0,0,.1,.1,3],almanac:[stand,0,1,0,.25,.62,1.7],shadow:[rig,-1.4,1.7,0,1.05,.5,5.6],lights:[lights,0,0,0,1.35,.72,1.5],margins:[diary,0,0,0,-1.35,.72,1.5]}
 const people={nilsPier:nils,eddaLight:edda,rosaQuay:rosa,inesQuay:ines,ottoQuay:otto},facing={}
 for(const id in people){spots.push([people[id],id,0,1.7,0]);targets[id]=[people[id],0,.9,0,id==='eddaLight'?.4:.3,.3,3]}
 shores.nilsPier=[targets.nilsPier.slice(),[nils,0,.9,0,pi,.3,3]]
 const machines={buoys:[channel,X0+HALF-.22,.1,Z0+HALF,-pi/2,.98,4.05,4.1],ropes:[slip,0,.1,.06,0,1.2,3.5,3.75],stars:[chart,0,0,.1,0,.05,2.95,2.8],shadow:[rig,-2.3,1.98,0,1.17,.58,5.3,4.25]}
 // What the camera looks at while a page is open. The numbers are the same as for `targets`.
 const looks={
  berth:[harbour,-1.9,.35,-.3,.5,.3,4.6],fogbound:[harbour,4.6,.7,-.6,-1.1,.2,7.5],afloat:[harbour,-2.1,.9,-1.6,.35,.26,4.2],
  landing:[harbour,1.4,1.05,-2.9,-.66,.34,4.4],late:[quay,1.5,.7,.12,-.72,.3,2.4],awake:[quay,1.5,.62,.2,-.72,.3,2.2],pocket:[quay,1.99,.62,.12,-.6,.26,1.8],
  righted:[harbour,-3.3,.6,-1,.6,.35,7.5],swept:[harbour,3.2,1,-1.5,-.12,.3,11],
  counting:[edda,.1,.7,.1,.55,.42,2.3],thrown:machines.shadow
 }
 const gates=[[quay,-.5,3.05,-.8],[quay,1.3,3.05,-.8]]

 // ── In motion ──────────────────────────────────────────────────────
 // `film` names the short scene that is running and `reel` says how far it has got.
 const tidy=fresh.ropes();for(let i=0;i<untangle.length;i+=2)swap(tidy,untangle[i],untangle[i+1])
 let look=-1,last=-1,flood,tidal,film='',reel=0,sway=0,taken=-1,came=-1,lifted=0,az=0,fright=0,hand=null,lens,visit,left=false,kept=false
 // Everyone turns to face whoever speaks to them, the shorter way round.
 const turn=(ease,id,rest,posed)=>{const g=people[id],a=(posed??facing[id]??rest)-g.rotation.y;g.rotation.y=ease(g.rotation.y,g.rotation.y+Math.atan2(sin(a),cos(a)))}
 const jolts=stars.map(()=>0),spin=brassStart.slice()
 lineOf[0].onBeforeRender=eye.onBeforeRender=(r,_,c)=>{lens=c}
 // Slower than the engine's own easing, for things with some weight. Settles at once with reduced motion.
 const heavy=(ease,a,b,share)=>{const n=ease(a,b);return Math.abs(n-b)<1e-6?b:a+(n-a)*share}
 // `taken` is the square a buoy is being dragged from. A new touch or key starts clean.
 // `hand` is where the finger is while it is down, and whether it has moved.
 for(const type of ['pointerdown','keydown'])addEventListener(type,e=>{taken=-1;if(e.pointerType)hand={x:e.clientX,y:e.clientY}},true)
 addEventListener('pointermove',e=>{if(hand)hand={x:e.clientX,y:e.clientY,far:hand.far||hypot(e.clientX-hand.x,e.clientY-hand.y)>4}},true)
 for(const type of ['pointerup','pointercancel'])addEventListener(type,()=>{hand=null},true)

 function paintHarbour(ease,now,s){
  const {D,pieces,shut,look:page}=s,home=film==='boat'?reel:D.shadow?1:0,t=s.far<45?sway:0
  // Before the chapter the bay is as it always was, and his boat is afloat in it. Afterwards the sea does what the story says.
  const up=shut?1:film==='ropes'?smooth(.12,.74,reel):D.ropes?1:0,goal=shut?0:LEVEL[D.ropes?2:D.buoys?1:0]
  flood=film==='ropes'?LEVEL[1]+(LEVEL[2]-LEVEL[1])*smooth(0,.6,reel):flood===undefined?goal:heavy(ease,flood,goal,.3)
  world.tide=flood
  const rock=film==='ropes'?.2*sin(reel*21)*smooth(.3,.7,reel)*(1-smooth(.62,1,reel)):0,swell=up*.012*sin(t*1.1),roll=LEAN*(1-up)+rock+swell*2,mix=(a,b)=>a+(b-a)*up
  heel.rotation.x=roll;boat.position.set(mix(-2.9,-2.1),max(rest(roll),sea()-.53+swell),mix(.35,-1.2));boat.rotation.y=mix(.4,.06)
  // Once she floats he is on board, up at the bow, looking for the other boat.
  {const hop=film==='ropes'?smooth(.7,.9,reel):up;nils.position.set(-.75+.05*hop,SAND+(sea()+.5-SAND+swell)*hop+1.3*sin(pi*hop),-.95-.25*hop);turn(ease,'nilsPier',.3+1.2*hop)}
  nils.visible=!shut&&!gone;tether.visible=!shut&&!up;moored.visible=!shut&&up===1;cabin.visible=!shut&&up>.9;relics.visible=channel.visible=crate.visible=ferry.visible=crab.visible=!shut
  for(const l of lit)l.visible=!!D.buoys
  if(film==='ropes')reshade()
  stow(D.ropes)
  // What Pip goes up to when the sand is under water is seen from the quay.
  if(tidal!==!!D.ropes){
   // Whoever is down there when the sea comes in is up on the quay again.
   if(D.ropes&&tidal===false&&k.pip.at.y<harbour.position.y+LEVEL[2]-.2)k.ashore()
   tidal=!!D.ropes;for(const id in shores)targets[id].splice(0,7,...shores[id][+tidal])
  }
  // The channel: buoys fly from the raft to their squares and back.
  channel.position.y=sea();net.visible=raft.visible=pools.visible=!D.ropes
  squares.forEach((m,i)=>{m.visible=s.view==='buoys'&&look>=0&&around(look).includes(i)})
  const a=D.buoys?rocks.reduce((b,i)=>(b[i]=1,b),fresh.buoys()):pieces.buoys||fresh.buoys(),out=buoys(a)
  floatsAt.forEach((sq,n)=>{if(sq!==null&&a[sq]!==1)floatsAt[n]=null})
  for(const i of out)if(!floatsAt.includes(i))floatsAt[floatsAt.indexOf(null)]=i
  // Only the journey and the lift are eased. The bobbing is added on top, so it never asks for a frame of its own.
  buoy.forEach((g,n)=>{const i=floatsAt[n],p=g.position,[x,z]=i===null?[.34,Z0+HALF-1.56+n*.52]:[cellX(i),cellZ(i)],far=hypot(p.x-x,p.z-z);p.x=ease(p.x,x);p.z=ease(p.z,z);g.userData.up=ease(g.userData.up||0,s.view==='buoys'&&s.pick===25+n?.43:0);const y=(i===null?.08:.014*sin(t*1.3+i)-.03)+g.userData.up+(g.userData.flat?0:min(.9,far*.5));if(far>.01||hypot(y-p.y)>.03)reshade();else g.userData.flat=false;p.y=y})
  flags.forEach((g,i)=>{if(g)g.visible=a[i]===2})
  for(const i in plates){const n=count(+i,out)-stakes[i],{post,rim}=plates[i];rim.material=mat(n>0?C.red:n?C.oak:0x2f9a93);post.rotation.z=ease(post.rotation.z,n>0?-.22:0);post.position.y=LEVEL[0]-world.tide;post.visible=up<1}
  reefs.forEach(r=>{const v=heavy(ease,r.scale.x,D.buoys?1:.001,.3);r.scale.setScalar(v);r.visible=v>.01})
  // The moorings.
  const mine=pieces.ropes||fresh.ropes(),at=tied=D.ropes&&crossings(mine).length?tidy:mine,cross=crossings(at),tangled=new Set(cross.flat())
  at.forEach((n,i)=>{const p=knots[n].position,[x,z]=rings[i],far=hypot(x-p.x,z-p.z);p.x=ease(p.x,x);p.z=ease(p.z,z);p.y=ease(p.y,s.view==='ropes'&&s.pick===i?.42:min(.5,far*.6))})
  lineOf.forEach((m,i)=>{const bad=tangled.has(i);m.material=mat(bad&&!shut?C.red:0xe6c48e);m.userData.calm=ease(m.userData.calm,bad?0:1)})
  chalk.forEach((m,i)=>{m.visible=i<cross.length});strokes.visible=!shut&&!!cross.length
  // Startled, the crab jumps twice and turns right round.
  const u=fright&&ease(0,1)<1?min(1,(now-fright)/950):1;if(u===1)fright=0
  {const x=.25*sin(t*.35)-8.4;crab.position.set(x,world.ground(x+22,-51.6)-.12+.5*Math.abs(sin(2*pi*u))*(1-.5*u),-3.6);crab.rotation.y=pi+.12*sin(t*6)+2*pi*u;crab.userData.figure.startled=u<1}
  flag.rotation.y=.3*sin(t*1.3)+.1*sin(t*3.1)
  // The light goes round, the fog lets go, and the Friday boat comes in.
  const sail=smooth(.42,.95,home),lift=smooth(.66,.97,home)
  ferry.position.set(7.5-4.68*sail,sea()-.6+.01*sin(t*.9),-1.95);deck.visible=home>.42
  fog.visible=!shut&&home<1;fog.position.y=sea();fog.scale.setScalar(1+.35*lift);thick.opacity=1-lift
  // Rosa waits on the quay. Ines comes up the plank with Otto asleep on her shoulder, and he is put down when he wakes.
  const asleep=page==='landing'||page==='late',glide=met.visible?ease:(a,b)=>b,put=(g,...to)=>g.position.set(...to.map((v,i)=>glide(g.position.getComponent(i),v)))
  rosa.visible=home>0&&!gone;gangway.visible=home===1;met.visible=home===1&&!left;pocket.visible=kept||=page==='pocket'
  if(met.visible){
   put(ines,...page==='landing'?[PLANK,0,.5]:[PLANK-.4,0,.1]);turn(ease,'inesQuay',.35,{landing:.6,late:.75,awake:.5}[page])
   const a=ines.rotation.y;put(otto,...asleep?[ines.position.x-.2*cos(a),.36,ines.position.z+.2*sin(a)]:[PLANK+.1,0,.36]);otto.rotation.z=glide(otto.rotation.z,asleep?-.35:0)
   turn(glide,'ottoQuay',.2,asleep?a+pi:page==='awake'?.3:undefined)
  }
  turn(ease,'rosaQuay',-.5,{landing:-1,late:-1.3,awake:-.9,pocket:1}[page])
  // The light goes over the bay, and later it does so for good. The bird in it is the right way up for whoever is looking.
  const round=film==='boat'?(home-.03)/.59:D.shadow?sway%17/8:0
  pool.visible=ray.visible=round>0&&round<1
  if(ray.visible){const a=.95-.48*round,r=40+4*round,g=smooth(0,.14,round)*(1-smooth(.88,1,round))+.001;pool.position.set(r*cos(a)-10,world.tide+.03,r*sin(a)-70);pool.rotation.z=s.az;pool.scale.setScalar(g);ray.lookAt(pool.position);ray.scale.set(3.2*g,1.2*g,hypot(r,17.2-world.tide))}
  if(film==='boat')reshade()
 }

 const stretch=(m,[x,y],[X,Y],g=1)=>{m.scale.x=hypot(X-x,Y-y)*g;m.position.set(x+(X-x)*g/2,y+(Y-y)*g/2,.125);m.rotation.z=Math.atan2(Y-y,X-x)}
 function paintDome(ease,s){
  const {D,pieces,view,focus}=s
  // Things that would stand between the player and the chart.
  turn(ease,'eddaLight',1.5);rig.visible=scope.visible=focus!=='stars';hung.visible=!focus;edda.visible=rig.visible&&!gone;if(focus==='stars')west.parent.visible=false
  for(const [g,next] of seams)g.visible=!next.parent.visible
  const path=D.stars?finchLine:pieces.stars||[],used=drawn(path)
  threads.forEach((m,n)=>{
   const k=used.indexOf(n),u=m.userData;if(k>=0)u.ends=[path[k],path[k+1]].map(spot)
   u.g=ease(u.g,k>=0?1:0);m.visible=u.g>.02;if(m.visible)stretch(m,...u.ends,u.g)
  })
  // While the Finch is being drawn, the chalk runs on from the last star to the finger.
  lead.visible=!!(lens&&hand?.far&&view==='stars'&&path.length&&!D.stars)
  if(lead.visible){const [a,b]=[-1,1].map(z=>chart.worldToLocal(new V(2*hand.x/innerWidth-1,1-2*hand.y/innerHeight,z).unproject(lens))),p=a.lerp(b,(.125-a.z)/(b.z-a.z)),r=max(1,hypot(p.x,p.y)/1.14);stretch(lead,spot(path.at(-1)),[p.x/r,p.y/r])}
  studs.forEach((m,i)=>{jolts[i]=ease(jolts[i],0);m.position.x=.05*sin(jolts[i]*22)*jolts[i];m.scale.setScalar(path.includes(i)?1.18:1)})
  finished.visible=!!D.stars;ring.visible=!D.stars&&path.length>0
  if(ring.visible){const [x,y]=spot(path.at(-1));ring.position.set(ease(ring.position.x,x),ease(ring.position.y,y),.14)}
  barrel.rotation.x=heavy(ease,barrel.rotation.x,D.stars?1.12:-.16,.35)
  for(const g of shutters){g.rotation.y=heavy(ease,g.rotation.y,D.stars?g.userData.way*pi/17:0,.25);g.visible=Math.abs(g.rotation.y)<pi/17.1}
  moon.visible=shutters[0].rotation.y!==0&&north.parent.visible // edge on, from round the side
  // The brass and its shadow turn together, always the shorter way round.
  const a=D.shadow?[0,0,0]:pieces.shadow||fresh.shadow()
  a.forEach((v,n)=>{
   spin[n]=ease(spin[n],spin[n]+((v-spin[n])%8+12)%8-4)
   const turn=-spin[n]*pi/4,mine=view==='shadow'&&last>=0&&carried(last).includes(n)&&!D.shadow
   plates3[n].rotation.z=cast[n].rotation.z=turn;plates3[n].position.z=ease(plates3[n].position.z,mine&&last===n?.07:0)
   cast[n].material=mine?tints[n]:dark;cast[n].position.z=mine?.014:n*.004
   if(Math.abs(v-spin[n])%8>.01)reshade()
  })
  if(D.stars)sky.rotation.y=sway*.12
  if(D.shadow)panes.rotation.y=sway*.25
  panes.material.emissiveIntensity=D.shadow?.75:.45;halo.visible=!!D.shadow
 }

 return {
  spots,targets,looks,machines,gates,
  drags:{
   // A buoy goes from the plank to a square, from square to square, or back to the plank.
   buoys:{carry:(i,a)=>{taken=a[i]===1?i:-1;return i>24?buoy[i-25]:taken<0?null:buoy[floatsAt.indexOf(i)]}},
   ropes:{carry:i=>knots[tied[i]]},
   stars:{trace:a=>a.at(-1)??-1,only:(i,a)=>trace(a.slice(),i)},
   shadow:{turn:i=>[i<3?plates3[i]:cast[i-3],0,0,0],steps:8}
  },
  start(){look=last=-1},
  // Edda looks up when somebody goes near her lamp too early. The crab by the buffer stop is easily startled.
  touch(id){const who=id==='shadow'&&!done.stars?'eddaLight':id;if(people[who])facing[who]=az;if(id==='wreck')fright=performance.now()},
  // Returns true when solved, false when not, or a message to refuse the move.
  operate(id,i,a,tools){
   film='';const {tone,pick}=tools
   if(id==='buoys'){
    // Parts 25 to 31 are the buoys and 32 is their plank. Pick one up, then tap its square.
    const held=pick()-25,from=came,quick=performance.now()-lifted<9;came=-1
    const lift=n=>{pick(25+n);lifted=performance.now();tone(330,.1);return false}
    if(taken===i&&a[i]===1){taken=-1;a[i]=0;came=i;return lift(floatsAt.indexOf(i))}
    if(held<0&&i>24){const n=i<32?i-25:floatsAt.indexOf(null);return n<0?false:lift(n)}
    if(held>=0){
     pick(-1);buoy[held].userData.flat=quick
     // A stake or another buoy is in the way: back where it came from.
     if(i>24||i in stakes||a[i]===1){if(from>=0&&i<25){a[from]=1;floatsAt[held]=from}if(i in stakes)plates[i].post.rotation.z=.3;tone(247,.1);return false}
     a[i]=1;floatsAt[held]=i
    }else if(i in stakes){look=look===i?-1:i;plates[i].post.rotation.z=.3;tone(180,.09);return false}
    else mark(a,i)
    look=-1;tone([240,392,620][a[i]],.12);if(a[i]===1)tone(262,.2,.09)
    return channelOk(a)
   }
   if(id==='ropes'){
    const j=pick();if(j<0){pick(i);tone(330,.1);return false}
    pick(-1);if(j===i){tone(247,.1);return false}
    swap(a,i,j);const n=crossings(a).length;tone(196+(18-n)*18,.16);tone(294+(18-n)*18,.2,.08)
    if(n)return false
    film='ropes';reel=0;return true
   }
   if(id==='stars'){
    const n=a.length;if(!trace(a,i)){jolts[i]=1;tone(140,.12);tone(132,.14,.05);return no[refusal(a,i)]}
    tone(a.length>n?220*2**([0,2,4,5,7,9,11,12,14,16,17,19,21,23,24,26,28][n]/12):185,.24)
    return chartOk(a)
   }
   i%=3;turnBrass(a,i);last=i;tone(208,.07);carried(i).forEach((k,n)=>tone([311,277,233][k],.16,.05+n*.06))
   if(!shadowOk(a))return false
   return true
  },
  ambient(t){sway=t},
  // The boat rights herself when the last rope is clear. The page that turns the light asks for the other one: the light
  // goes round, the fog lifts and the Friday boat comes in. With reduced motion a film is over at once, without a sound.
  film(id,{tone}){
   const [time,...notes]={ropes:[3600,[98,.9,.1],[74,1.1,.5],[523,.5,2.5],[659,.7,2.65]],boat:[8600,[262,1.6,.3],[330,1.6,.9],[392,2,1.5],[139,1.5,5.2],[175,1.5,5.2],[139,2,7],[175,2,7]]}[id]||[]
   if(!time)return
   let quiet=true;film=id;reel=0
   return {time,look:id==='boat'?'swept':'righted',draw(t){
    if(t<1&&quiet){quiet=false;for(const [f,d,at] of notes)tone(f,d,at,id==='boat'?.05:.085)}
    reel=t;if(t===1)film=''
   }}
  },
  paint(ease,now,s){
   done=s.D;az=s.az;for(const [g,p] of away.splice(0))p.add(g)
   // Rosa, Nils and Edda go up the tower when nobody is looking, so not in a visit in which a page about them was read.
   if(film==='boat'||s.look in looks)visit=s.was
   gone=!!s.was.shadow&&s.was!==visit;left=!!s.was.keys&&s.was!==visit
   if(harbour.visible)paintHarbour(ease,now,s)
   if(dome.visible)paintDome(ease,s)
  }
 }
}
