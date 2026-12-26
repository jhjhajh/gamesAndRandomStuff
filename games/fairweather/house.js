// The meadow, the Weather House and what is in it. This file holds the rooms, the words and how the puzzles move. The house itself stands in abode.js, the table
// in meadow.js, the hedge and the gate in gate.js, the two rooms in cellar.js and office.js, and the end of the story in thursday.js. The answers live in house-rules.js.
import {abode} from './abode.js'
import {meadow} from './meadow.js'
import {mound,within,RING,GATE} from './gate.js'
import {cellar} from './cellar.js'
import {office} from './office.js'
import {thursday} from './thursday.js'
import {gate,wheel,week,both,pipe,wishes} from './house-rules.js'
import * as garden from './garden.js'
import * as hill from './hill.js'
import * as ridge from './ridge.js'
import * as cove from './cove.js'
const {sin,min,max,atan,tan,PI:pi,round}=Math
// The diaries and the forms come from the neighbours. Only what is there already can be laid beside a puzzle.
const told={...garden.clues,...hill.clues,...ridge.clues,...cove.clues},there=(...l)=>l.filter(id=>id in told)
const MEADOW=9,WHEEL=10,OFFICE=11,rules={gate,wheel,week,both}

export const ids=['gate','wheel','week','both']
export const after={gate:['fine'],wheel:['gate'],week:['wheel','bells','star','needle','wax'],both:['week','pumpkin','bench','bunting','van']}
export const rooms=[
 {name:'The meadow',needs:'fine',exits:[WHEEL],arrive:[
  ['The meadow','A table, laid for eleven. Nobody has sat down.<br><br>No rain has fallen on it, and no leaf. Nothing has happened here for seven years, not even dust.','Look around',{look:'spread'}]
 ]},
 {name:'The wheel room',needs:'gate',locked:'The gate is shut. It has four discs on it.',exits:[MEADOW,OFFICE],round:true,size:[11.2,11.2,5.9],arrive:[
  ['The wheel room','The whole house rests on one wooden wheel. It has not gone round since that Thursday.<br><br>Four pipes come down from above. Out of each comes one weather, day and night, and nobody has come down to look.','Look around']
 ]},
 {name:'The forecast office',needs:'wheel',locked:'The stairs end under a hatch. The brake has hold of that as well.',exits:[WHEEL],round:true,size:[9,9,4.6],arrive:[
  ['The forecast office','<i>“We don’t do forecasts any more,” says the blue door.</i><br><br><i>“She doesn’t,” says the yellow one. “Nor do I.”</i><br><br>On the wall is a board with seven discs. Somebody has dusted it.','Look around']
 ]}
]
export const roads=[]
export const locations={gate:MEADOW,wheel:WHEEL,week:OFFICE,both:OFFICE},foundAt={stood:MEADOW,brake:WHEEL,quarter:OFFICE,blue:OFFICE,yellow:OFFICE}
export const quests={gate:'Open the gate',wheel:'Make the house turn',week:'Write the forecast for a week',both:'Send them both out'}
export const names={gate:'Gate',stood:'Brass plate',wheel:'Buckets',brake:'Plate on the brake',week:'Board',quarter:'Frame of the board',blue:'Blue door',yellow:'Yellow door',both:'Beam'}
export const links={gate:['stood',...there('tildaDiary','brunoDiary','signeDiary','otisDiary')],wheel:['brake'],week:['quarter',...there('tilda','bruno','signe','otis')],both:[]},solves={blue:'week',yellow:'week'}
export const legible={gate:'stood',wheel:'brake',week:['quarter',...there('tilda','bruno','signe','otis')]}
export const clues={
 stood:['On the gate','THE HOUSE AS IT STOOD.<br><i>For observers.</i>'],
 brake:['On the brake','LIKE THIS AND I LET GO.'],
 quarter:['On the frame','NEVER MORE THAN A QUARTER A NIGHT. Think of the cups. U.<br><br><i>The cups are fine. I.</i>'],
 blue:['The blue door','“Rain on Thursday. In the garden, where they come in. I said so then.”'],
 yellow:['The yellow door','“Sun on Thursday. In the garden. I wrote it down.”']
}
export const said=['blue','yellow']
export const games={
 gate:['Four days','Each disc is the house from above. A tap turns it by a quarter.',null,null,null,'The house stood another way on each of the four days. The gate knows it now, and is open.'],
 wheel:['Four buckets','Each turn of the crank moves all four on by one pipe.','Tip them out',null,null,'The brake has let go. The house can turn again, by the width of a finger.'],
 week:['The forecast','Turn the seven discs, then ring the bell.','Clear the week',null,null,'Rain and sun on Thursday. Everybody gets what they asked for.'],
 both:['The beam','When one end of it goes out, the other one comes in.',null,null,null,'A small yellow umbrella keeps the beam level. Both doors are open.']
}
export const tips={
 gate:['Four neighbours wrote down what they got on those days. Their diaries lie in the garden, in the tea hut, on the ridge and by the sea. Where one page is spoilt, another is not.','The four signs always go round the house in the same order. Whoever knows what one place got knows how the house stood.','In the garden: wind on Sunday, sun on Monday and Tuesday, rain on Wednesday. The rest follows.'],
 wheel:['The plate on the brake shows how the four have to hang. Each turn of the crank moves all four at once.','Ice does not mind the rain or the wind. Whatever has to stay should be frozen early.','Start again. Right six times, left once, right three times, left once, right once.'],
 week:['Four forms hang beside the board, two wishes each. The two behind the doors want something as well. Ring the bell to hear it.','Without Thursday the week comes out in one way only. Thursday is the trouble. Look at the little weather house in the waiting room: both of them were half out.','In the garden: snow, wind, sun, rain and sun together, sun, rain, sun. A disc can stop between two quarters.'],
 both:['The beam only ever lets one of them out. It would have to stay in the middle.','There is a gap in it. You have been carrying something of that size since the first room.','Put the yellow umbrella into the gap in the beam.']
}
export const whys={gate:'The garden had wind, sun, sun and rain. That is two quarters, three, three and none.',wheel:'What was frozen in time could not be tipped out.',week:'Between two quarters the garden gets both.',both:'The gap was a hand wide. So is a small yellow umbrella.'}
// What is said about a puzzle that is not open yet.
const nails=D=>['bells','star','needle','wax'].filter(n=>!D[n]).length
export const waits={
 wheel:'The buckets hang there and drip. There is no getting at them from here.',
 week:D=>nails(D)?'The board has been dusted. '+['','One of the four nails under it has','Two of the four nails under it have','Three of the four nails under it have','The four nails under it have'][nails(D)]+' nothing to hold yet.':'The board has been dusted. It is not moving, though. Something further down holds it.',
 both:D=>D.week?'“What would we come out for?” says the yellow door.':'It hangs at the height of a forehead. There is a row of dents in it on the left, and another one on the right.'
}
export const remarks={
 gate:['“Seven years of post,” says Mica. “In a box for three weeks of it.”','“I deliver on all four sides,” says Mica. “It is all the same to me which one is in front.”'],
 wheel:['“It is raining in a cellar,” says Mica. “I only want to have said it.”','“They could have asked for a bigger bucket,” says Mica.'],
 week:['“Somebody will have to deliver that,” says Mica.','“They have two of everything,” says Mica. “I would not know where to put the letters.”'],
 both:['“In my experience a door has a front and a back,” says Mica. “These two are both in the way.”']
}
export const scenes={
 gate:[['Behind the hedge','Behind the gate the ground is warm. The house breathes out through a grating, hard enough to lift a hat. A few steps on, under a roof of grass, a door leads down.<br><br>Upstairs on the left a curtain moves. Then one on the right.','Look around',{look:'windows'}]],
 wheel:[['The width of a finger','The house lets go of the ground. It moves by the width of a finger and stops, as if it had startled itself.<br><br>Upstairs a cup falls. <i>“What was that?” says somebody on the left.</i><br><br><i>“What was what?” says somebody on the right.</i> It is the first thing they have said to each other in seven years.','Go upstairs',{to:OFFICE,stay:'Stay here'}]],
 week:[
  ['Both','<i>“Rain and sun,” says the blue door. “That isn’t a forecast. That’s both.”</i><br><br><i>“It is both,” says the yellow one.</i><br><br>It is quiet for a while.','Wait',{look:'doors'}],
  ['I signed it','<i>“I signed it,” says the blue door.</i><br><br><i>“You were asleep.”</i><br><br><i>“I was cross, and I wanted my supper. I said storm, and then I signed it.”</i><br><br><i>“I thought that was me,” says the yellow door.</i>','Go on',{look:'doors'}]
 ],
 both:[
  ['A hand wide','The gap in the beam is as wide as a hand. So is a small yellow umbrella, and you have carried one since the waiting room.<br><br>It fits. The beam lies level. For the first time nobody has to go in so that somebody can come out.','Go outside',{look:'doors'}],
  [,,,{to:MEADOW,film:'thursday'}],
  ['Outside','They have lived in one house for sixty years and never once stood in front of it together.<br><br><i>“You’ve got old,” says Una.</i><br><br><i>“So have you,” says Ivo. “It suits you.”</i>','Go on',{look:'corner',film:'river'}],
  ['The river','On the hill something gives way. The river comes down the valley with a noise like applause and stops being a joke on a sign.<br><br>Tilda is standing at the hedge with Gerald. It is two hundred steps from the garden to the hill. She has never been.','Go on',{look:'hedge',film:'train'}],
  ['Five past seven','On Thursday the evening train comes in at five past seven. It is on time.<br><br>Rosa gets off first. She looks at the sky, and at the red umbrella Una is holding out to her, and takes it.<br><br><i>“I’m usually right,” she says. “I told them to bring a coat.”</i>','Go on',{look:'platform',film:'picnic'}],
  ['The picnic','The table is laid for eleven, and there are fourteen of you. Otis finds spoons.<br><br>Bruno’s scarf goes once round everybody and is tied behind Otto.<br><br>There were five umbrellas, and one of them is holding up a house. You stand under Una’s.','Read the card',{look:'party'}],
  ['The card','<i>THURSDAY. Rain and sun. Bring something to sit on.</i> It has two signatures.<br><br><i>“It was fine,” says Ivo.</i><br><br><i>“It took seven years,” says Una.</i><br><br>The End','Stay a while',{look:'card'}]
 ]
}
// What the table and the things round it say to weather. Rain, snow, wind, sun.
export const pours={
 table:['It is the first rain on this cloth. You feel you ought to say something.','Eleven plates of snow. Nobody touches theirs.','The cloth lifts at one corner, and for a moment it looks as if somebody had come.','The knives light up, one after the other.'],
 gate:['The house as it stood in the wet.',null,'It rattles. It does not count that as an answer.',null],
 hat:['It is heavier now, and hangs a little lower.','Somebody will get a cold head.','It goes round once and is back.',null],
 bubbles:['One of them bursts. The others pretend not to have seen it.','A bubble with ice ferns. It would be a pity to breathe.','They sway and stay where they are. They have got used to it here.','You can see the whole valley in the largest, upside down.'],
 postbox:['“That was sorted,” says Mica.',null,null,null],
 gramophone:['It gurgles in the horn.','It is very quiet in there now.','One long, low note. It might have been the tune.','The record has a wave in it. That will be the chorus.'],
 croquet:[null,'Three white hoops in the snow. That makes it harder.','The yellow ball rolls by the width of a ball, and stops. Nobody has seen anything.',null],
 basket:['The list runs. SPOONS, it might have said.',null,null,'It smells of cake, very far away.'],
 shoes:['Now they are wet as well.','Two small footprints in the snow, with nobody in them.',null,'They are dry. They have been dry for seven years.'],
 outlook:['The blue half likes it.',null,null,'The yellow half creaks with pleasure.'],
 plants:['The blue one lifts its last leaf out of the way. The yellow one drinks it in one go.','They both hold still. Snow is new to them.','The dry one rattles. The wet one only waves.','The blue one steams a little.']
}
export const fresh=Object.fromEntries(ids.map(id=>[id,was=>rules[id].start(was)]))

export function build(k){
 const {T,world,mesh,paint,fill,caption,batch}=k,[out,below,top]=k.zones,kept=new Map
 // A picture that takes the light like everything else, and a small sign of brass.
 k.lit=(t,light=1)=>{if(!kept.has(t)){const m=new T.MeshLambertMaterial({map:t});m.color.setRGB(light,light,light);kept.set(t,m)}return kept.get(t)}
 k.plaque=(p,s,x,y,z,w,h,ink='#3a2413',bg='#e0a851')=>{const m=mesh(p,new T.PlaneGeometry(w,h),0,x,y,z);m.material=k.lit(paint(c=>{fill(c,bg);caption(c,s,ink,80)},w/h));return m}
 const home=abode(k),field=meadow(k,out),yard=mound(k,out,field),engine=cellar(k,below,field),study=office(k,top,field),end=thursday(k,out,{field,home})
 batch(T,[out,world.house,below,top],[])
 let peep=null,swing=null,ajar=false,quake=null,calm=false,came=null,listens=false
 const soft=(t,a=0,b=1)=>{const e=min(1,max(0,(t-a)/(b-a)));return e*e*(3-2*e)}
 // Indoors the camera has to stay between the walls: `d` is how far back it may stand. The lens opens until everything fits, and if that is not enough there is less to see.
 const near=(x,y,z,yaw,tilt,width,d)=>{const tall=max(1,innerHeight/innerWidth*1.08),lens=min(80,atan(width*tall/2/d)*360/pi);return [x,y,z,yaw,tilt,2*d*tan(lens*pi/360)/tall,lens]},blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
 // What is heard at which moment of a film. Whoever skips it does not hear all of it at once.
 const cues=list=>{let from=-1;return t=>{if(t<1)for(const [at,f] of list)if(at>from&&at<=t)f();from=t}}
 // The four buckets. A finger that turns the crank or the ring is counted first: once round the clock is three steps one way, or one the other way.
 let hushed=0
 const amount=b=>!b?'It is empty.':(b%10>1?'It is full':'It is half full')+(b>=10?' of ice.':'.')
 const buckets=(a,i,api)=>{
  if(api.jar>=0)return i>2?['A jarful. The bucket does not notice.','It settles on the rim, and is gone.','The bucket sways a little.','The number shines for a moment.'][api.jar]:undefined
  if(api.drag&&!api.D){hushed++;return}
  const n=hushed+1;hushed=0
  if(i>2&&!api.drag)return 'Number '+['one','two','three','four'][i-3]+'. '+amount(a[i-2])
  if(i===2){engine.tip(performance.now());[0,1,2].forEach(j=>api.tone(150-j*22,.2,j*.08,.05));[0,1,2,3].forEach(j=>api.tone(300-j*40,.16,.3+j*.07,.03));const any=a.slice(1).some(b=>b);wheel.tap(a,2);return any?'All four tip over at once. It gurgles in the drain for a while.':'All four tip over at once. There was nothing in them.'}
  let left=api.drag?n===3:i===1,done=false;if(i>2)left=!left
  for(let j=0;j<(api.drag&&n===2?2:1);j++){const was=a.slice();done=wheel.tap(a,left?1:0);engine.turned(left?-1:1);heard(api,was,a);if(done)break}
  if(done&&!calm)quake=0
  return done
 }
 // Seven discs and a bell.
 const count=['No','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'],flags=n=>count[n]+(n===1?' flag goes':' flags go')+' up. '+count[10-n]+(n===9?' stays':' stay')+' down.'
 const forecast=(a,i,api)=>{
  if(api.jar>=0)return i<7?['The drop on the disc has seen one like that before.','It lies on the brass for a moment. That is not how it is done here.','The disc hums. It stays where it is.','The brass gets warm.'][api.jar]:'The bell sounds the same in all four weathers.'
  const spoken=a[7],r=week.tap(a,i,api);if(api.drag&&!api.D)return
  if(i<7){[0,1].forEach(j=>api.tone(240+a[i]*22+j*50,.05,j*.05,.035));return}
  if(r!==true&&r!==false){study.ring();[196,147].forEach((f,j)=>api.tone(f,.12,j*.09,.06));return {no:r}}
  const up=wishes.map(f=>f(a.slice(0,7))),n=up.filter(Boolean).length;study.ring(up);[1568,2093,2637].forEach((f,j)=>api.tone(f,1.1-j*.3,0,.05-j*.014));for(let j=0;j<n;j++)api.tone(523+j*42,.09,.35+j*.06,.022)
  return r||(spoken?flags(n):'“Rain on Thursday,” says the blue door. “Sun on Thursday,” says the yellow one. Both have put up a note.')
 }
 const heard=(api,was,a)=>{[0,1,2].forEach(j=>api.tone(180+j*12,.05,j*.09,.04));a.slice(1).forEach((b,i)=>{const o=was[i+1];if(b===o)return;const [f,d]=b>=10&&o<10?[1180+i*60,.3]:b>o&&b<10?[330+b*70,.22]:o>=10?[520,.35]:[230,.28];api.tone(f,d,.36+i*.03,.04)})}
 // Where something round is going, by the shorter way.
 const shortly=(to,now)=>to+2*pi*round((now-to)/2/pi)
 return {
  spots:[[yard.G,'gate',0,1.5,.4]],
  targets:{gate:[yard.G,0,1.2,0,0,.05,3.6],stood:[yard.G,0,2.23,.14,0,0,2.9],wheel:[below,0,1.6,0,0,.45,4.4],brake:[engine.slope,0,0,0,0,.72,2.6],week:[study.B,0,1.7,.06,pi/2,0,3,4.4],quarter:study.views.quarter,both:[study.beam,0,1.7,0,0,.02,2.4,4],blue:[study.doors[0].leaf,.49,1.2,0,.62,0,2.4],yellow:[study.doors[1].leaf,-.49,1.2,0,-.62,0,2.4]},
  looks:{...end.looks,doors:[study.beam,0,1.3,0,0,.04,2.9,6.6],spread:[field.table,0,.6,0,0,.5,9,9.6],windows:[world.house,0,4.55,1.7,.2,.3,3.4,3.4]},
  machines:{gate:[yard.G,0,1.5,0,0,.05,2.9,3.72],wheel:[below,0,1.27,.35,0,.5,4.8,3.66],...study.views},
  // The ring is seen from the side, so the way from one bucket to the next is short on two sides and long on the other two. The finger is counted round a point that makes them even.
  drags:{gate:{turn:i=>[yard.discs[i],0,0,0],steps:4},wheel:{turn:i=>i===2?null:i>2?[below,...[[.5,1.85],[.5,1.17],[-.4,1.68],[-.6,2.36]][pipe(k.pieces.wheel||wheel.start(),i-3)],0]:[engine.crank,0,0,0],steps:4},week:{turn:i=>i<7?[study.discs[i].g,0,0,0]:null,steps:8}},
  gates:[],
  film(id,{tone:beep}){
   // The gate swings open, and somebody upstairs has seen it. So has somebody else.
   if(id==='gate'){const hear=cues([[.02,()=>{beep(196,.5,0,.05);beep(147,.7,.12,.05)}],[.56,()=>beep(880,.06,0,.02)],[.74,()=>beep(988,.06,0,.02)]]);return {time:5200,draw(t){hear(t);swing=t<1?t:null;peep=t<1?[soft(t,.56,.68),soft(t,.74,.86)]:null},
    fly(t){const e=soft(t,.12,.66);return [-1+e,5.9+e*4.65,-10.8-e*7.5,.12+.08*e,.1+.2*e-.35*e*(1-e),5.6-e*2.2,46]}}}
   // The lever falls, the big wheel groans and gives by the width of a finger, and something breaks upstairs.
   if(id==='wheel'){const hear=cues([[.09,()=>{beep(262,.09,0,.06);beep(131,.3,.05,.07)}],[.4,()=>{beep(62,1.5,0,.09);beep(78,1.2,.18,.07);beep(55,1.1,.6,.08)}],[.8,()=>{beep(1480,.12,0,.04);beep(1975,.1,.07,.04);beep(1245,.16,.13,.04);beep(2349,.08,.2,.03)}]]),from=near(0,1.3,.4,0,.46,4.5,4.7),to=near(.3,4.35,-1.2,.45,-.2,5.4,4.6)
    return {time:5600,draw(t){hear(t);quake=t<1?t:null;engine.fall(t<.42?0:(t-.42)/.58)},fly(t){const s=t>.42&&t<.66?.018*sin(t*260)*(1-(t-.42)/.24):0,v=blend(from,to,soft(t,.16,.42));v[0]+=s;v[1]+=s*.7;return v}}}
   // Nobody says anything. Behind both doors somebody has come up to listen.
   if(id==='week'){const hear=cues([[.45,()=>beep(110,.12,0,.05)],[.55,()=>beep(104,.12,0,.05)],[.68,()=>beep(116,.12,0,.05)],[.78,()=>beep(108,.12,0,.05)]]),a=near(-3.56,1.72,0,pi/2,0,4.6,3.9),b=near(0,1.3,-2.95,0,.05,6.6,5.7);return {time:3400,draw(t){hear(t);listens=t<1},fly:t=>blend(a,b,soft(t,.05,.6))}}
   // The umbrella holds the beam, and two doors open that have not been open together since the house was built.
   if(id==='both'){const hear=cues([[.02,()=>{beep(392,.08,0,.05);beep(523,.1,.09,.05)}],...[...Array(9)].map((_,i)=>[.2+i*.065,()=>{beep(96+i*9,.3,0,.05);beep(128+i*12,.3,.1,.04)}]),[.86,()=>[523,659].forEach((f,i)=>beep(f,.8,i*.2,.035))]]),a=near(0,2,-2.95,0,.03,2.3,3.2),b=near(0,1.3,-2.95,0,.05,6.2,4.3);return {time:6200,draw(t){hear(t);came=t<1?soft(t,.16,.82):null;study.part(came)},fly:t=>blend(a,b,soft(t,.06,.6))}}
   return end.film(id,beep)
  },
  operate(id,i,a,api){
   if(id==='wheel')return buckets(a,i,api)
   if(id==='week')return forecast(a,i,api)
   if(id==='both'){
    if(api.jar>=0)return i?undefined:['It runs down the beam, half to the left and half to the right.','It lies on the beam and does not take sides.','It whistles in the gap. It is a gap a hand wide.','A strip of sun falls through the gap.'][api.jar]
    ;[0,1,2].forEach(j=>api.tone(i?130-j*14:330+j*90,.18,j*.1,.05))
   }
   const done=rules[id].tap(a,i,api);if(id==='gate'&&done===true&&!calm)swing=0
   return done
  },
  paint(ease,now,s){
   const {D,pieces,still}=s,at=k.pip.at,a=pieces.gate||gate.start(),t=still?0:now/1000
   calm=still;engine.stir(now,{a:pieces.wheel||wheel.start(),still,ease,done:D.wheel&&(quake===null||quake>.09),shake:quake===null?null:-.035*soft(quake,.42,.6)+(quake>.42&&quake<.7?.004*sin(quake*300):0)})
   yard.discs.forEach((d,i)=>{d.rotation.z=ease(d.rotation.z,shortly(a[i]*pi/2,d.rotation.z))})
   // It opens inwards. From the inside it was never locked.
   const wide=D.gate||within(at.x,at.z,RING-.3)&&Math.hypot(at.x-GATE[0],at.z-GATE[1])<4;if(wide&&!D.gate&&!ajar){ajar=true;k.soon(400,()=>k.say('“From this side it was never locked,” says Mica. “It only wants something from people who come in.”',5200))}yard.leaves.forEach((l,i)=>{const q=i?-1.9:1.9;l.rotation.y=swing===null?ease(l.rotation.y,wide?q:0):q*soft(swing,.02,.4)})
   yard.lift.on=!!D.gate;yard.hat.position.y=1.45+.09*sin(t*1.7)+.04*sin(t*4.1);yard.hat.rotation.y=.3*sin(t*.6);yard.hat.rotation.x=.08*sin(t*2.3)
   for(const [n,g] of Object.entries(field.stage))g.visible=!!D[n]
   field.down.visible=!D.bench;field.up.visible=!!D.bench
   home.stir(now,{still,rung:yard.rung(),peep:s.look==='windows'?[1,1]:peep,awake:D.both})
   const p=pieces.week||week.start(),in_=s.room===OFFICE;study.stir(now,{D,a:p,b:pieces.both||both.start(),still,ease,view:s.view,listen:listens||s.look==='doors',inside:in_&&end.act<1,near:g=>in_&&Math.hypot(at.x-g.position.x,at.z-g.position.z)<2.4})
   if(study.twins&&!links.week.includes('blue'))links.week.push('blue','yellow')
   end.stir(now,{D,still,show:s.show,busy:!!s.look,week:D.week&&p.slice(0,7)});if(!still&&s.room!==MEADOW)s.stir?.()
  }
 }
}
