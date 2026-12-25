// The station and its waiting room. This is only an example that has one of everything the engine knows, for its tests and for whoever builds an area.
// The words are taken from docs/fairweather.md, the answers from station-rules.js.
import {spots,RAIN,SNOW,WIND,SUN} from './valley.js'
import {stand,fine,late,umbrellas,misted,reading,platform} from './station-rules.js'
import {stander} from '../common/acting.js'
const rules={late,stand,fine}

export const ids=['late','stand','fine']
export const after={stand:['late'],fine:['late']}
// `air` is what gets the weather that hits nothing else in a room: a puzzle that is `afield` and one of its parts.
export const rooms=[
 {name:'The station',exits:[1]},
 {name:'The waiting room',size:[9,6.4,3.6],paper:'board',wall:0x7fa3a8,panel:0x4f7a80,floor:0xb98a5a,air:['fine',3],exits:[0],
  arrive:[['The waiting room','The door falls shut behind you. It has been wanting to for seven years.<br><br>There is a stove that is out, a bench, and five umbrellas in a stand. The other door leads to the valley. At the moment it leads nowhere.','Look around']]}
]
export const roads=[]
export const locations={late:1,stand:1,fine:1},foundAt={ledger:1,pane:1,sender:0,porter:0}
export const quests={late:'Hand in the forecast',stand:'Put the umbrellas back the way they were',fine:'Make it fine in the waiting room'}
export const names={late:'Forecast machine',stand:'Umbrella stand',fine:'Kettle',ledger:'Ledger',pane:'Window',porter:'Tilda',sender:'Postcard',bench:'Bench'}
export const links={stand:['ledger','pane'],fine:[]}
export const clues={
 ledger:['The ledger','<i>Five umbrellas, out of my own cupboard: blue for Wilf, red for Rosa, purple for Edda, green for Nils, and the small yellow one. The stand opens when they stand in it the way their people stood on the platform. U.</i><br><br>Under it in another hand: <i>They won’t need them. I.</i>'],
 pane:['The window',D=>D.stand?'It is only a window again.':'Five people in a row, drawn with a finger. Over their heads stand the letters E R P W N.'],
 porter:['Tilda','“Mind the edge,” says Tilda. “It is only down.”']
}
export const said=['porter']
export const stories={sender:['Return to sender','Mica has a card. It was at the bottom of the mailbag, under seven years of other things. FINE ON THURSDAY, it says.<br><br><i>“It was late,” says Mica. “It was also wrong. I would like a word with somebody.”</i>']}
export const games={
 late:['The machine','Its slot says FORECASTS IN HERE.',null,null,null,'LATE, says the stamp. Under the machine four jars are standing in an open cabinet.'],
 stand:['Five umbrellas','Tap two umbrellas to swap them. Tap a handle to turn it.',null,null,null,'The bar has let go. The small yellow umbrella is yours.'],
 fine:['Unless it is fine','The air in here is damp.',null,null,null,'The little man with the straw hat has come out. The door is open.']
}
export const tips={
 late:['Mica has a card for somebody.','The brass machine on the counter takes cards.','Tap the machine.'],
 stand:['Somebody drew on the window once, with a finger. It only shows when the glass is steamed up.','The letters are the wrong way round, because it was drawn from the platform. So is everything else in the picture.','From the left: green, blue, yellow, red, purple. The handles point right, left, right, right, left.'],
 fine:['Ivo’s hook hangs on the little weather house. The little man only comes out when the air in here is dry.','Stop what makes the steam, then give the steam somewhere to go. Keep it warm.','Take the kettle off the stove and leave the fire on. Thaw the hatch with the sun, open it, and send the wind through the room.']
}
export const waits={stand:'The bar is stuck.'}
export const prizes={stand:['A small yellow umbrella','It opens by itself when you step off an edge.']}
export const scenes={fine:[['Fairweather','It is raining on the left, and behind that it snows. On the right there is a gale, and over the sea the sun is out. None of it is moving.','Look at it',{look:'valley'}],['Fairweather','In the middle, where the weather ought to come from, stands a house with its shutters closed.','Go outside',0]]}
export const opening=[
 ['The last stop',({known})=>known?'Nils oiled the points at Barn on Tuesday. It turns out the line goes on.<br><br>It goes on for an hour and then stops at a place called Fairweather. You have been here once. You were small. You remember a window.'
  :'You are Pip. The bird is Mica, who is the post. Nobody has gone past Barn for seven years, because of a bridge. The bridge is mended now. That was another story.<br><br>Tonight the evening train goes one stop further. You have been there once. You were small. You remember a window.','Get off']
]
export const fresh=Object.fromEntries(ids.map(id=>[id,()=>rules[id].start()]))
export const gifts={jars:'late',glider:'stand'}
export const afield=['late','fine'],takes={fine:[RAIN,SNOW,WIND,SUN]}
export const pours={ledger:['The ink has seen worse.',null,'It turns a page and turns it back.',D=>D.fine?'The corner curls.':null],bench:[['One plank is wet.','All of it is wet.'],null,null,null]}
export const remarks={late:['“I would like a word with somebody,” says Mica.'],stand:['“Five,” says Mica. “I counted.”'],fine:['“I am waterproof,” says Mica. “The door is not.”']}
export const evidence=id=>id==='stand'?'<p>'+platform.map(([u])=>umbrellas[u][1]).join(', ')+'</p>':''

const cloth=[0x3f7fc0,0xcf3f38,0x7d57ad,0x3f9a63,0xffcf33]
export function build(k){
 const {group,box,cyl,ball,art,label,fill,c:C,parts,can}=k,[out,room]=k.zones,[,north,south,east]=k.walls(room)
 // ── Out of doors: a house with a door on each side ──
 const hall=k.world.put(out,spots.hall[0],spots.hall[1]);box(hall,0xdfe6e2,0,1.8,0,9.4,3.6,6.8);box(hall,0x4f7a80,0,3.75,0,10.2,.3,7.6)
 k.door(group(hall,0,0,-3.42,Math.PI),1,0,.02,{by:'valley',when:D=>D.fine,locked:'It is bolted from the inside.'});k.door(group(hall,0,0,3.42),1,0,.02,{by:'platform'})
 const post=k.world.put(out,-4.5,24.6,.4,'sender');box(post,C.oak,0,.7,0,.12,1.4,.12);art(post,0,1.35,.08,.7,.45,c=>{fill(c,'#fff6dd');label(c,'FINE',50,52,34)})
 const porter=k.world.put(out,5,25,-.5,'porter');cyl(porter,C.teal,0,.6,0,.3,1.2);ball(porter,0xf2c39c,0,1.4,0,.2);porter.userData.who='Tilda';k.embody(porter,'tilda',stander);k.people.push(porter)
 const seat=k.world.put(out,-6.5,26.5,.5,'bench');k.bench(seat,1.6);can(seat,'wood',0,'It holds.');seat.userData.poke.name='Bench'
 // ── The room ──
 k.door(north,0,2.6,.05,{by:'valley',when:D=>D.fine,locked:'Both hooks are down.'});k.door(south,0,0,.05,{by:'platform'})
 const counter=group(room,-2.9,0,-1.2,Math.PI/2);box(counter,0x9a6238,0,.45,0,2.4,.9,.7);box(counter,C.oak,0,.93,0,2.5,.07,.8)
 const machine=group(counter,.6,.97,0,0,'late'),slot=parts(machine,'late',0,0,0,0);box(slot,C.gold,0,.22,0,.55,.44,.4);box(slot,C.dark,0,.32,.205,.3,.03,.01);slot.userData.own=true
 const book=group(counter,-.5,.97,.05,.1,'ledger');box(book,C.red,0,.03,0,.5,.06,.36);box(book,C.cream,0,.065,0,.46,.02,.32)
 const frame=group(south,-2.6,1.7,.04,0,'pane');box(frame,C.wood,0,0,0,1.5,1.2,.08);const glass=box(frame,0xbfd8e0,0,0,.05,1.34,1.04,.02);glass.userData.own=true
 const drawn=art(frame,0,0,.07,1.3,1,c=>{fill(c,'#c9d6da');[...'ERPWN'].forEach((l,i)=>label(c,l,14+i*18,34,20,'#6f8790'))})
 const rack=group(room,1.9,0,-2.85,0,'stand');box(rack,C.dark,0,.1,0,1.9,.2,.4);box(rack,C.gold,0,.75,.12,1.9,.04,.04)
 const holes=[0,1,2,3,4].map(i=>{const x=(i-2)*.36,all=cloth.map((color,u)=>{const g=group(rack,x,0,0);cyl(g,color,0,.55,0,.05,.8,.02);g.userData.own=true;return g});return {all,part:parts(rack,'stand',i,x,.5,0),grip:parts(rack,'stand',i+5,x,1.05,0)}})
 for(const {part,grip} of holes){box(part,C.cream,0,0,0,.3,.7,.3).layers.set(1);box(grip,C.oak,0,0,0,.03,.14,.03);box(grip,C.oak,.06,.07,0,.12,.03,.03);box(grip,C.cream,0,.02,0,.3,.24,.26).layers.set(1);grip.userData.own=true}
 const stove=group(room,3.4,0,-.6,-Math.PI/2),fire=parts(stove,'fine',1,0,0,0);box(fire,0x3a3f48,0,.45,0,.8,.9,.7);const glow=box(fire,C.light,0,.4,.36,.4,.24,.02);glow.userData.own=true
 const kettle=parts(stove,'fine',0,0,.92,0);cyl(kettle,C.copper,0,.14,0,.16,.28,.2);kettle.userData.own=true;can(kettle,'metal',.05)
 const flap=parts(north,'fine',2,-.4,1.8,.05);box(flap,0x8a5a3a,0,0,0,.8,.6,.08);flap.userData.own=true
 const dial=group(east,1.4,1.7,.05);box(dial,C.gold,0,0,0,.4,.4,.05);const hand=box(dial,C.dark,0,.07,.03,.02,.16,.01);hand.userData.own=true
 const steam=k.wisp(room,0xf4f6f6,0,2.4,0,1.6,.5);steam.layers.enable(0)
 return {
  spots:[[rack,'stand',0,1.3,.2],[book,'ledger',0,.2,0],[frame,'pane',0,.4,.1],[post,'sender',0,1.8,0],[porter,'porter',0,1.8,0],[slot,'late',0,.6,0],[kettle,'fine',0,.4,0]],
  targets:{stand:[rack,0,.7,0,0,.22,2.2],ledger:[book,0,.05,0,0,.9,.9],pane:[frame,0,0,0,0,0,1.6],sender:[post,0,1.35,0,0,0,1],porter:[porter,0,1.2,0,0,0,1.6]},
  machines:{stand:[rack,0,.68,0,0,.16,1.25,2]},
  drags:{stand:{carry:i=>i<5&&holes[i].all.find(g=>g.visible)}},
  looks:{valley:[k.zones[0],0,0,-8,Math.PI*0+3.1,.2,12]},
  gates:[],
  operate(id,i,a,api){
   const {D,pieces,solve}=api,r=rules[id].tap(a,i,api)
   // The door wants both hooks up, and either of them can come first.
   if(id==='stand'&&r===true&&pieces.fine&&reading(pieces.fine)===4)solve('fine')
   return id==='fine'&&r===true&&!D.stand?'It is dry in here. One of the two hooks would go up now.':r
  },
  paint(ease,now,{room:r,D,pieces,pick,view,still}){
   if(r!==1)return
   const a=pieces.stand||stand.start(),f=pieces.fine||fine.start()
   holes.forEach(({all,grip},i)=>{all.forEach((g,u)=>{g.visible=a[i]===u;g.position.y=ease(g.position.y,view==='stand'&&pick===i?.12:0)});grip.rotation.y=ease(grip.rotation.y,a[i+5]?0:Math.PI)})
   glow.visible=!!f[2];kettle.position.x=ease(kettle.position.x,f[0]?0:.75);flap.rotation.x=ease(flap.rotation.x,f[3]===2?-1.2:0);hand.rotation.z=ease(hand.rotation.z,(2-reading(f))*.6)
   drawn.visible=misted(f);steam.visible=misted(f);if(steam.visible&&!still)steam.position.x=Math.sin(now/1500)*.4
  },
  // Weather on what is neither a puzzle nor a line.
  rain(){}
 }
}
