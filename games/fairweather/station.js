// The station on its ledge and the waiting room: the first ten minutes. The story stands in docs/fairweather.md, the answers in station-rules.js.
import {RAIN,SNOW,WIND,SUN} from './valley.js'
import {stand,fine,late,umbrellas,platform,reading,boiling,airs} from './station-rules.js'
import {umbrella} from './folk.js'
import {jars,jarIcon} from './jars.js'
import {joinery,tone} from '../common/joinery.js'
const {sin,cos,min,max,abs,round,hypot,atan2,asin,tan,PI:pi}=Math,tau=2*pi
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)),both=f=>{f(-1);f(1)},clamp=v=>max(0,min(1,v)),soft=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)},mix=(a,b,t)=>a+(b-a)*t
const STATION=0,ROOM=1,rules={late,stand,fine}

export const ids=['late','stand','fine']
export const after={stand:['late'],fine:['late']}
// Whether something with an answer of its own is near a point in the room. Everything else is the room itself. Wind goes round it, whatever it is meant for.
let touches=()=>false,hand=-1
export const rooms=[
 {name:'The station',exits:[ROOM]},
 {name:'The waiting room',size:[9,7,3.6],round:true,exits:[STATION],air:(p,jar=hand,key='')=>jar===WIND?/^fine/.test(key)?null:['fine',3]:key||touches(p)?null:['fine',3],
  arrive:[['The waiting room','The door falls shut behind you. It has been wanting to for seven years.<br><br>There is a stove that is out, a bench, and five umbrellas in a stand. The other door leads to the valley. At the moment it leads nowhere.','Look around']]}
]
export const locations={late:ROOM,stand:ROOM,fine:ROOM},foundAt={ledger:ROOM,pane:ROOM,signs:ROOM}
export const quests={late:'Give a forecast back to whoever wrote it',stand:'The upper hook on the door hangs on the umbrella stand',fine:'The lower hook on the door hangs on the little weather house'}
export const names={late:'Brass machine',stand:'Umbrella stand',fine:'Weather house',ledger:'Ledger',pane:'Window',signs:'Two signs and two hooks',scope:'Coin telescope','late/tile0':'Slot','late/tile1':'Your card','fine/tile0':'Kettle','fine/tile1':'Stove','fine/tile2':'Hatch'}
export const links={stand:['ledger','pane'],fine:['signs']}

// ── The drawing on the glass ───────────────────────────────────────
// Drawn with a finger on the platform, in a frame of 100 by 40, the way it looked from there. In the room it is seen from behind.
const signs={N:'M-3 4V-4L3 4V-4',W:'M-4-4L-2 4L0-2L2 4L4-4',P:'M-2.5 4V-4H0A2.300 2.3 0 0 1 0 .600H-2.5',R:'M-2.5 4V-4H0A2.300 2.3 0 0 1 0 .600H-2.500M-.500.600L3 4',E:'M3-4H-2.500V4H3M-2.5 0H1.800'}
const move=(d,x,y,k=1)=>d.replace(/([MLHVA])([^MLHVA]*)/g,(_,c,rest)=>{
 const n=rest.match(/-?(?:\d+\.\d+|\.\d+|\d+)/g).map(Number)
 return c+(c==='A'?[n[0]*k,n[1]*k,...n.slice(2,5),n[5]*k+x,n[6]*k+y]:c==='H'?[n[0]*k+x]:c==='V'?[n[0]*k+y]:n.map((v,i)=>v*k+(i%2?y:x))).map(v=>+v.toFixed(2)).join(' ')
})
const five=platform.map(([u,side],i)=>{
 const x=10.5+i*18.6,k=u===4?.72:1,s=side?1:-1,foot=37.5,top=foot-18.5*k,U=x+8.4,r=2.1
 return move(signs[umbrellas[u][1][0]],x-1,top-7.2*k-5.6)
  +`M${x-1-3.6*k} ${top-3.6*k}A${3.6*k} ${3.6*k} 0 1 1 ${x-1+3.6*k} ${top-3.6*k}A${3.6*k} ${3.6*k} 0 1 1 ${x-1-3.6*k} ${top-3.6*k}`
  +`M${x-1} ${top}L${x-1-5*k} ${top+13*k}H${x-1+5*k}ZM${x-1-2*k} ${top+13*k}V${foot}M${x-1+2*k} ${top+13*k}V${foot}M${x} ${top+4*k}L${U} ${foot-13*k}`
  // The umbrella stands on its tip. The small one has a duck instead of a crook.
  +(u===4?`M${U} ${foot}V${foot-12}A2.1 2.1 0 1 ${side?1:0} ${U+s*.1} ${foot-12.1}M${U+s*1.9} ${foot-15}L${U+s*4.6} ${foot-14}L${U+s*1.9} ${foot-13}`
   :`M${U} ${foot}V${foot-17}A${r} ${r} 0 0 ${side?1:0} ${U+s*2*r} ${foot-17}V${foot-15}`)
}).join('')
const drawing='<svg viewBox="0 0 100 42" role="img" aria-label="Five people in a row. From the left: E, R, P, W, N, all of it the wrong way round." style="display:block;width:100%;height:auto;margin-top:12px;border-radius:10px;background:#c3ced1"><g transform="translate(100)scale(-1 1)"><path d="'+five+'" fill="none" stroke="#2c4456" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></g></svg>'
export const clues={
 ledger:['The ledger','<i>Thursday 28 March. Five on the evening local. Five umbrellas, out of my own cupboard: blue for Wilf, red for Rosa, purple for Edda, green for Nils, and the small yellow one. The stand opens when they stand in it the way their people stood on the platform. That way nobody takes the wrong one. U.</i><br><br>Under it in another hand: <i>They won’t need them. I.</i>'],
 pane:['The window','Somebody drew on it once, with a finger. Five people in a row, each with a letter over the head and an umbrella in one hand.'+drawing],
 signs:['Two signs and two hooks','NOBODY LEAVES WITHOUT AN UMBRELLA.<br><i>Nobody leaves unless it is fine.</i><br><br>Under them two hooks hold the latch. A blue cord runs from the upper one to the umbrella stand, and a yellow one from the lower one to the little weather house.']
}
export const recalls={stand:{ledger:['The ledger','Blue for Wilf, red for Rosa, purple for Edda, green for Nils, and the small yellow one. <i>The stand opens when they stand in it the way their people stood on the platform.</i>'],pane:['The window',drawing]}}
export const games={
 late:['The brass machine','Its slot says FORECASTS IN HERE. Mica holds out the card.',false,null,null,'It thought about the card and gave it back. LATE, says the stamp. The cabinet under it was full of weather.'],
 stand:['Five umbrellas','Tap or drag an umbrella on to another and they change places. Tap a handle and it turns.',null,null,null,'They stand the way their people stood on the platform. The bar has let go, and the small yellow one is yours.'],
 fine:['Unless it is fine','The hook hangs on the little weather house. Everything in this room makes the air wetter or drier.',null,null,null,'The little man in the straw hat has come out. Both hooks are up, and the door is open.']
}
export const tips={
 late:['Mica has a card for somebody here. It was at the bottom of the mailbag.','It is a forecast. There is a slot for those on the counter.','Tap the brass machine, and then its slot.'],
 stand:['Somebody drew on the window once, with a finger. It only shows when the glass is steamed up.','The letters are the wrong way round, because it was drawn from the platform. So is everything else in the picture.','From the left: green, blue, yellow, red, purple. The handles point right, left, right, right, left.'],
 fine:['Ivo’s hook hangs on the little weather house. The little man only comes out when the air in here is dry.','Stop what makes the steam, then give the steam somewhere to go. Keep it warm.','Take the kettle off the stove and leave the fire on. Thaw the hatch with the sun, open it, and send the wind through the room.']
}
export const whys={stand:'It was drawn from the platform. In here everything in it is the wrong way round.'}
export const waits={stand:'The bar is down, and all five handles point the same way. Somebody has been tidying.',fine:'Two small people on one beam. Both of them stand half in their doors.'}
export const prizes={late:['Four jars of weather','They fill up again by themselves.'],stand:['A small yellow umbrella','It opens by itself when you step off an edge.'],fine:['The door to the valley','Down the steps, or over the edge.']}
const label=(name,does)=>'<b>'+name+'</b> '+does
export const scenes={
 late:[
  ['Late','The machine takes it, thinks about it and gives it back. LATE, says the stamp.<br><br><i>“That is not what I meant by a word,” says Mica.</i>','Look below',{look:'samples',film:'samples'}],
  ['Samples','<div class="four" style="display:grid;grid-template-columns:auto 1fr;gap:6px 14px;align-items:center">'+jars.map(({name,does},i)=>jarIcon(i)+'<span>'+label(name,does)+'</span>').join('')+'</div><br>They fill up again by themselves. Take one in the hand, then tap whatever is to get it.','Try them',{look:'samples'}]
 ],
 stand:[['The small yellow one','The bar lets go. The yellow one has a 5 on its tag and a duck for a handle.<br><br>You know the duck.<br><br><i>“It is seven years too small,” says Mica. It opens anyway, with some force.</i>','Take it along',{look:'yellow'}]],
 fine:[
  [,,,{to:STATION,film:'fairweather'}],
  ['Fairweather','It is raining on the left, and behind that it snows. On the right there is a gale, and over the sea the sun is out. None of it is moving.<br><br>In the middle, where the weather ought to come from, stands a house with its shutters closed.','Go down',{look:'valley'}]
 ]
}
export const opening=[
 ['The last stop',({known})=>known?'Nils oiled the points at Barn on Tuesday. It turns out the line goes on.<br><br>It goes on for an hour and then stops at a place called Fairweather. You have been here once. You were small. You remember a window.'
  :'You are Pip. The bird is Mica, who is the post. Nobody has gone past Barn for seven years, because of a bridge. The bridge is mended now. That was another story.<br><br>Tonight the evening train goes one stop further. You have been there once. You were small. You remember a window.','Get off',{look:'arrival'}],
 ['Return to sender','Mica has a card. It was at the bottom of the mailbag, under seven years of other things. FINE ON THURSDAY, it says.<br><br><i>“It was late,” says Mica. “It was also wrong. I would like a word with somebody.”</i>','Find somebody',{look:'card'}]
]
export const fresh=Object.fromEntries(ids.map(id=>[id,()=>rules[id].start()]))
export const gifts={jars:'late',glider:'stand'}
export const afield=['fine'],takes={fine:[RAIN,SNOW,WIND,SUN]}
export const pours={
 crane:['It has more than it knows what to do with.','An icicle, at once. It has always wanted one.','It swings out over the line and has a look.','It ticks, the way metal does.'],
 ledger:['The ink has seen worse.','A page turns stiff and white, and thaws again. She pressed hard.','It turns a page and turns it back.','The corners curl. The ink does not.'],
 pane:['It runs down on the wrong side.','Ferns, in a second. Then they are gone again.','It rattles in its putty.','A patch of light, a long way off.'],
 signs:['Hers is varnished. His is not.','A hook that is frozen is still a hook.','The two signs knock together.','His has faded. He would say it has not.'],
 late:['It puts up a small shutter over the slot.','LATE, says the machine, to be on the safe side.','It hums one note, and it is the wrong one.','A wheel turns round to have a look.'],
 stand:['That is what they are for.','They have waited for this, and then it is only a little.','Five straps flutter.','It is the first sun they have had.']
}
export const remarks={
 late:['“It says forecasts,” says Mica. “This is one.”','“Seven years,” says Mica. “I have looked it up. That is late.”'],
 stand:['“Five,” says Mica. “I counted.”','“I do not have an umbrella,” says Mica. “I have feathers.”'],
 fine:['“The air in here is second hand,” says Mica.','“I would not call this fine,” says Mica. “I would call it a room.”']
}
// What the coin telescope shows, one place after the other.
const sights=[
 ['Coin telescope','It takes a coin and gives it back afterwards. It is that kind of place.<br><br>First it looks at the garden. It is raining there, and a green hat goes from one bed to the next.','Turn it',{look:'far0'}],
 ['The snow hill','Snow, straight down. There is a hut with a light in it.','Turn it',{look:'far1'}],
 ['The windy ridge','A gale. Somebody tall is holding on to a pole and shouting at it.','Turn it',{look:'far2'}],
 ['The sunny cove','Sun, and an ice cream van. There is no queue.','Give it back',{look:'far3'}]
].map(([a,b,...c])=>[a,({D})=>D.both?'It is somebody else’s turn over there now.':b,...c])
export const strays={nap:[STATION,'tap','It was asleep. It had a ticket.'],flue:[STATION,WIND,'It was stuck. It says it was thinking.']}
export const evidence=id=>id==='stand'?'<p>From the platform: '+platform.map(([u])=>umbrellas[u][1]).join(', ')+'.</p>':''
export const motifs={
 late:'M8 20h32v20H8ZM15 27h18M14 20v-6h20v6M20 14V9h8v5M14 34h20',stand:'M9 22h30M9 40h30M14 40V16a4 4 0 0 1 8 0M26 40V16a4 4 0 0 1 8 0',fine:'M8 24L24 10L40 24V40H8ZM15 40V31a3.500 3.5 0 0 1 7 0V40M26 40V31a3.500 3.5 0 0 1 7 0V40',
 ledger:'M24 14Q16 9 7 12V37Q16 34 24 39Q32 34 41 37V12Q32 9 24 14V39',pane:'M8 9H40V38H8ZM24 9V38M8 24H40M5 41H43',signs:'M9 10H39V20H9ZM12 26H36V36H12ZM17 20V26M31 20V26',scope:'M9 25L34 13L38 21L13 33ZM22 29L15 42M25 28L32 42'
}

export function build(k){
 const {T,group,box,cyl,disk,ball,rod,mesh,art,fill,label,line,dot,wisp,parts,rand,tube,facets,quad,hoop,wheel,suitcase,bench,mast,bell,vault,car,plants,world,who,pip,c:C}=k,V=T.Vector3
 const {panel,nose}=joinery(k),[out,room]=k.zones,[west,north,south,east]=k.walls(room),UP=new V(0,1,0)
 // Several answers come one after the other.
 const can=(g,sound,turn,said)=>k.can(g,sound,turn,Array.isArray(said)?(n=>()=>said[n++%said.length])(0):said)
 const own=g=>{g.userData.own=true;return g},lit=(m,c)=>{m.material=new T.MeshBasicMaterial({color:c});m.castShadow=m.receiveShadow=false;return own(m)},clear=(m,opacity=1)=>{m.material=new T.MeshBasicMaterial({map:m.material.map,transparent:true,opacity,depthWrite:false});m.renderOrder=2;return own(m)}
 // Several lines on a sign, as large as fits.
 const words=(c,list,color,most=80/list.length)=>{c.font='600 100px Fraunces,Georgia,serif';const n=min(most,...list.map(s=>90*max(1,c.shape)/c.measureText(s).width*100));list.forEach((s,i)=>label(c,s,50,50+(i-(list.length-1)/2)*n*1.14+n*.04,n,color))}
 const sign=(p,x,y,z,w,h,list,ink,bg,edge)=>{box(p,edge,x,y,z,w+.06,h+.06,.04);return art(p,x,y,z+.022,w,h,c=>{fill(c,bg);words(c,list,ink)})}
 const una=(p,x,y,z,w,h,...list)=>sign(p,x,y,z,w,h,list,'#fff4d8','#24508a',0x17355f),ivo=(p,x,y,z,w,h,...list)=>sign(p,x,y,z,w,h,list,'#5b3a12','#f7d98a',0xc98a2c)
 // A cord, a little wheel it runs over, and the piece of it that moves.
 const BLUE=0x2f62ab,YOLK=0xf0b02c
 const pulley=(p,x,y,z)=>{const g=group(p,x,y,z);disk(g,C.gold,0,0,0,.055,.03);disk(g,C.dark,0,0,.01,.022,.04);box(g,C.gold,0,.06,-.03,.03,.09,.03)},free=m=>{const g=own(group(m.parent));g.position.copy(m.position);m.position.set(0,0,0);g.add(m);return g},cord=(p,c)=>free(cyl(p,c,0,0,0,.011,1,.011,6))
 const stretch=(m,a,b)=>{const v=new V(...a),w=new V(...b);m.position.copy(v).lerp(w,.5);m.scale.y=max(.01,v.distanceTo(w));m.quaternion.setFromUnitVectors(UP,w.sub(v).normalize())}

 // ── The waiting room: boards, beams and a worn path from one door to the other ──
 const WALL=0xe2c48e,LOW=0x8a5a3a,TRIM=0x6e4428,shell=group(room)
 const boards=(p,long,holes)=>{
  const g=group(p),n=round(long/.3),cuts=[...each(n+1,i=>i*long/n-long/2),...holes.flatMap(h=>h.slice(0,2))].sort((a,b)=>a-b)
  cuts.slice(1).forEach((r,i)=>{const l=cuts[i],x=(l+r)/2,shade=.93+.11*rand();let y=0;if(r-l<.01)return
   for(const [,,low,high] of [...holes.filter(h=>x>h[0]&&x<h[1]),[0,0,3.6]]){for(const [a,b,c,z] of [[0,.97,LOW,-.03],[.97,3.6,WALL,-.055]]){const from=max(y,a),to=min(low,b);if(to>from)box(g,tone(c,shade),x,(from+to)/2,z,r-l-.012,to-from,.1)}y=high}
  })
  const wide=[-long/2-.15,...holes.flatMap(h=>h.slice(0,2)),long/2+.15].sort((a,b)=>a-b);wide.slice(1).forEach((r,i)=>{const l=wide[i],x=(l+r)/2;let y=0;for(const [,,low,high] of [...holes.filter(h=>x>h[0]&&x<h[1]),[0,0,3.6]]){if(low>y)box(g,0x4a3120,x,(y+low)/2,-.13,r-l,low-y,.06);y=high}})
  let from=-long/2;for(const [l,r] of [...holes.filter(h=>!h[2]).sort((a,b)=>a[0]-b[0]),[long/2]]){const x=(from+l)/2;for(const [y,h,d,c] of [[.08,.16,.08,TRIM],[.93,.08,.1,TRIM],[.985,.03,.13,0x9a6a42]])box(g,c,x,y,d/2,l-from,h,d);from=r}
  box(g,TRIM,0,3.5,.06,long,.2,.14);box(g,0x9a6a42,0,3.38,.04,long,.04,.09)
 }
 boards(west,7,[]);boards(east,7,[]);boards(north,9,[[-3.95,-2.95,1.25,2.15],[-.5,.7,0,2.02]]);boards(south,9,[[1.1,3.9,.97,2.5],[-1.35,-.15,0,2.05]]);both(a=>both(b=>box(shell,TRIM,a*4.47,1.8,b*3.47,.12,3.6,.12)))
 each(28,i=>{const x=(i+.5)*9/28-4.5;let z=-3.5;while(z<3.49){const l=min(3.5-z,1.2+rand()*2.4),m=z+l/2,path=x-mix(.1,.75,(m+3.5)/7);box(shell,tone(0x94633b,(.86+.2*rand())*(1+.24*2.718**(-path*path*2.5))),x,.01,m,9/28-.012,.06,l-.012);z+=l}})
 box(shell,0x3a2618,0,-.05,0,9,.08,7)
 {const top=mesh(shell,new T.PlaneGeometry(9,7),0xd2ba8c,0,3.59,0);top.rotation.x=pi/2;for(const z of [-2.3,-.8,.8,2.3]){box(shell,0x5d3a24,0,3.47,z,9,.24,.2);box(shell,0x7a5133,0,3.34,z,9,.03,.22)}each(9,i=>box(shell,0xb99d6e,i-4,3.58,0,.03,.02,7))}
 shell.traverse(o=>{o.castShadow=false});for(const g of [west,north,south,east])g.traverse(o=>{o.castShadow=false})

 // ── The door to the valley, and what holds it ──
 const valley=k.door(north,STATION,.1,.05,{wide:1.2,high:2.02,color:0x35606b,frame:TRIM,by:'valley',depth:0,when:D=>D.fine})
 k.door(south,STATION,-.75,.05,{wide:1.2,high:2.05,color:0x7d4c30,frame:TRIM,by:'platform'})
 Object.defineProperty(valley,'locked',{get:()=>last.D.stand?'One hook is up. The other one holds.':'Two hooks hold the latch, and neither of them has been asked.'})
 box(north,0x2a1b14,.1,1,-.22,1.4,2.2,.05);box(south,0x2a1b14,-.75,1,-.22,1.4,2.2,.05)
 const latch=group(north,0,0,0,0,'signs')
 una(latch,.1,3.13,.05,2.2,.38,'NOBODY LEAVES','WITHOUT AN UMBRELLA.');const his=group(latch,.12,2.755,.06);his.rotation.z=.022;ivo(his,0,0,0,1.85,.29,'Nobody leaves','unless it is fine.')
 // Each hook is an arm on the door post. Down, it holds a ring on the leaf. Up, it can be seen from the train.
 const hook=(y,c,band,z)=>{
  box(latch,TRIM,.79,y,.2,.12,.26,.08);disk(latch,C.gold,.79,y,.25,.075,.03)
  const g=own(group(latch,.79,y,z));disk(g,C.gold,0,0,.02,.045,.05);box(g,c,-.2,0,0,.44,.12,.028);box(g,band,-.27,0,.002,.08,.122,.03);const claw=hoop(g,c,-.44,-.02,0,.05,.018,pi*1.3,14);claw.rotation.z=.6
  const lamp=ball(group(latch,.79,y+.115,.25),C.dark,0,0,0,.034);disk(latch,C.gold,.79,y+.115,.235,.046,.02);return {g,lamp:lit(lamp,0x5a3a26),up:0}
 }
 const hooks=[hook(1.64,BLUE,0xfff4d8,.29),hook(1.18,YOLK,0x7a4a1c,.33)]
 for(const y of [1.64,1.18]){box(valley.leaf,C.gold,.86,y,.05,.07,.12,.03);const r=hoop(valley.leaf,C.gold,.85,y-.03,.09,.036,.012,tau,14);r.rotation.y=.6}
 // The blue cord goes over the door to the umbrella stand, the yellow one the other way to the weather house.
 const A=[.63,2.34,.3],B=[1.08,2.34,.3],E=[.52,2.44,.35],F=[-1.82,2.44,.35];for(const at of [A,B,E,F])pulley(latch,...at)
 rod(latch,BLUE,[A[0],A[1]+.045,.3],[B[0],B[1]+.045,.3],.011);rod(latch,YOLK,[E[0],E[1]+.045,.35],[F[0],F[1]+.045,.35],.011)
 const lines=[cord(latch,BLUE),cord(latch,BLUE),cord(latch,YOLK),cord(latch,YOLK)],beads=[free(ball(latch,BLUE,0,A[1]+.045,.3,.032)),free(ball(latch,YOLK,0,E[1]+.045,.35,.032))]

 // ── The little weather house, with two people on one beam, and the barometer ──
 const chalet=group(north,-1.82,1.28,.12,0,'fine')
 {const g=chalet,H=.56,W=.88;box(g,TRIM,0,-.05,.09,W+.14,.06,.42);for(const s of [-1,1])facets(g,TRIM,quad([s*.3,-.08,-.11],[s*.3,-.08,.2],[s*.3,-.3,-.11],[s*.3,-.3,-.11]))
  box(g,0x2a1b14,0,H/2,-.09,W-.06,H,.03);box(g,0x3a271b,0,.004,.03,W,.02,.28)
  // The front, with a doorway on either side of a thermometer.
  for(const x of [-.41,0,.41])box(g,0xf1dfb4,x,H/2,.14,x?.06:.12,H,.05);box(g,0xf1dfb4,0,H-.045,.14,W,.11,.05);both(s=>{box(g,0xf1dfb4,s*.425,H/2,.03,.03,H,.26);hoop(g,s<0?BLUE:YOLK,s*.22,.34,.172,.15,.022,pi,16);for(const q of [-1,1])box(g,s<0?BLUE:YOLK,s*.22+q*.15,.17,.172,.044,.34,.024)
   const lean=group(g,s*.255,H+.17,.04);lean.rotation.z=-s*.8;for(let i=0;i<5;i++)box(lean,i%2?0xb5472f:0xa03c28,(i-2)*s*.14,.012*(i%2),0,.15,.034,.44)
   box(g,0xc65a3c,s*.3,.5,.172,.05,.03,.02)})
  facets(g,0xf1dfb4,[[[-.44,H,.15],[.44,H,.15],[0,H+.4,.15]]]);disk(g,C.dark,0,H+.15,.155,.06,.02);disk(g,0xffe9a8,0,H+.15,.162,.045,.02)
  box(g,0xfff8e4,0,.26,.17,.05,.32,.016);box(g,C.red,0,.2,.182,.012,.18,.008);ball(g,C.red,0,.11,.18,.018)
  box(g,0x8a5a3a,.26,H+.36,-.02,.07,.18,.07);rod(g,C.dark,[0,H+.38,.04],[0,H+.56,.04],.008);const cock=group(g,0,H+.56,.04);box(cock,C.gold,0,0,0,.16,.012,.012);facets(cock,C.gold,[[[.03,.01,0],[.12,.01,0],[.1,.08,0]],[[.12,.01,0],[.03,.01,0],[.1,.08,0]],[[-.08,.01,0],[.03,.01,0],[-.05,.07,0]],[[.03,.01,0],[-.08,.01,0],[-.05,.07,0]]])}
 const beam=own(group(chalet,0,.024,.06));box(beam,0x8a5a3a,0,0,0,.5,.018,.05);cyl(beam,C.gold,0,.012,0,.018,.03)
 for(const [x,name] of [[-.22,'woodenUna'],[.22,'woodenIvo']]){const g=group(beam,x,.01,.01),f=k.embody(g,name);f.group.scale.setScalar(2.3);ball(g,C.wood,0,.02,0,.01).layers.set(1)}
 const barometer=group(north,-1.06,1.64,.05),needle=own(group(barometer,0,0,.05))
 {const g=barometer;box(g,0x5b3520,0,0,0,.56,1.26,.07);box(g,0x8a5a3a,0,0,.02,.5,1.2,.06);box(g,0x5b3520,0,.66,.01,.64,.07,.11);ball(g,C.gold,0,.73,.02,.04);box(g,0x5b3520,0,-.66,.01,.48,.06,.09)
  art(g,.03,0,.053,.42,1.12,c=>{fill(c,'#fbf0d3');[...airs].reverse().forEach((s,i)=>{const y=10+i*20;words2(c,s,56,y);if(i)line(c,'#b99b68',.6,6,y-10,94,y-10)})})
  rod(g,0xf3f6f4,[-.205,-.52,.062],[-.205,.52,.062],.012);ball(g,C.red,-.205,-.535,.062,.024)}
 function words2(c,s,x,y){c.font='600 100px Fraunces,Georgia,serif';label(c,s,x,y+.5,min(25,84/c.measureText('CHANGE').width*100),s==='WET'||s==='DAMP'?'#24508a':s==='CHANGE'?'#5a4632':'#a5641a')}
 // A brass frame rides up and down over the word that holds, with a thread of red beside it.
 for(const s of [-1,1]){box(needle,C.gold,.03,s*.106,.008,.44,.016,.022);box(needle,C.gold,.03+s*.218,0,.008,.016,.228,.022)}facets(needle,C.red,[[[-.245,.04,.02],[-.245,-.04,.02],[-.19,0,.02]]]);disk(needle,C.gold,-.265,0,.01,.03,.03)
 const red=free(cyl(barometer,C.red,-.205,0,.062,.0145,1,.0145,8))

 // ── The hatch to the valley side ──
 const hatch=own(parts(north,'fine',2,-3.45,1.7,0)),flap=own(group(hatch,0,.44,-.02)),ice=own(group(hatch)),skies=(p,z,w,h)=>art(p,0,0,z,w,h,c=>{const g=c.createLinearGradient(0,0,0,100);g.addColorStop(0,'#b9cbd6');g.addColorStop(.62,'#eef0e4');c.fillStyle=g;c.fillRect(0,0,100,100);for(const [y,a,color] of [[60,9,'#a9b9bd'],[68,6,'#93a795'],[78,4,'#7f9672']]){c.fillStyle=color;c.beginPath();c.moveTo(0,100);for(let x=0;x<=100;x+=4)c.lineTo(x,y-a*sin(x*.071+y)-a*.4*sin(x*.19+y));c.lineTo(100,100);c.fill()}})
 {const g=hatch;skies(g,-.7,2.6,1.9);for(const [x,y,w,h] of [[0,.52,1.24,.12],[0,-.52,1.3,.1],[-.56,0,.12,1],[.56,0,.12,1]])box(g,TRIM,x,y,.02,w,h,.14);box(g,0x9a6a42,0,-.49,.1,1.2,.05,.2)
  for(const [x,y,w,h] of [[0,.45,1,.02],[0,-.45,1,.02],[-.5,0,.02,.9],[.5,0,.02,.9]])box(g,0x7a5133,x,y,-.12,w,h,.2)
  each(4,i=>box(flap,tone(0x35606b,.92+i%2*.14),0,-.11-i*.22,0,.98,.212,.05));both(s=>{box(flap,C.gold,s*.34,-.44,.03,.05,.82,.016);cyl(flap,C.gold,s*.34,0,.03,.024,.09).rotation.z=pi/2});const grip=hoop(flap,C.gold,0,-.74,.04,.07,.014,pi,12);grip.rotation.z=pi
  // Ice in the hinges, a rim of it all round, and icicles of every length.
  const pale=0xe4f3f8,cold=0xbfe0ec;each(13,i=>{const l=.12+.2*abs(sin(i*2.7+1));const m=cyl(ice,i%3?pale:cold,(i-6)*.082,.47-l/2,.1+.02*sin(i*5),.03,l,.004,7);m.rotation.z=.04*sin(i*3)})
  each(16,i=>{const t=i/16*tau,x=abs(cos(t))>abs(sin(t))?Math.sign(cos(t))*.5:cos(t)*.62,y=abs(cos(t))>abs(sin(t))?sin(t)*.56:Math.sign(sin(t))*.46;ball(ice,i%4?0xf4fbfd:pale,x,y,.07,.085+.03*sin(i*7),.06+.03*cos(i*4),.05)})
  each(5,i=>{const a=i*1.256+.5;rod(ice,0xf4fbfd,[-.16,-.12,.012],[-.16+.17*cos(a),-.12+.17*sin(a),.012],.006)})
  box(g,C.cream,0,0,.05,1.2,1.1,.3).layers.set(1)}

 // ── Five umbrellas in five holes, in front of tiles that have been dripped on ──
 const rack=group(room,2.05,0,-3.05,0,'stand'),GAP=.35,X=i=>(i-2)*GAP,sizes=[1.24,1.24,1.24,1.24,.88]
 {const g=rack;box(g,0xc9b98e,0,.72,-.3,1.96,1.3,.05);each(6,i=>each(4,j=>box(g,tone(0xf3ead0,.97+.05*((i*3+j*5)%2)),(i-2.5)*.318,.245+j*.318,-.27,.308,.308,.02)));box(g,0x35606b,0,1.4,-.32,2.02,.06,.16);both(s=>box(g,0x35606b,s*.98,.72,-.32,.06,1.34,.14))
  box(g,0x5b6a72,0,.05,0,1.86,.06,.42);both(s=>{box(g,C.steel,0,.09,s*.21,1.9,.07,.03);box(g,C.steel,s*.94,.09,0,.03,.07,.42)})
  both(s=>{box(g,TRIM,s*.96,.36,.02,.07,.72,.34);box(g,0x8a5a3a,s*.96,.74,.02,.11,.04,.4);box(g,0x2a1b14,s*.96,.34,.2,.02,.44,.02);ball(g,C.gold,s*.96,.79,.14,.035)})
  // The board with the holes, and the number of each on its edge.
  for(const [z,d] of [[-.135,.07],[.135,.07]])box(g,0x8a5a3a,0,.56,z+.02,1.88,.05,d);each(6,i=>box(g,0x8a5a3a,(i-2.5)*GAP,.56,.02,GAP-.18,.05,.24));each(5,i=>{const r=hoop(g,C.gold,X(i),.59,.02,.094,.014,tau,20);r.rotation.x=pi/2;})}
 const holders=umbrellas.map(([colour],u)=>{const g=own(group(rack,0,.07,.02)),turned=own(group(g));const f=umbrella(k,turned,{colour,size:sizes[u]}),tag=own(group(g,0,.605,.09));rod(tag,0xf4ead0,[0,.09,-.04],[0,.05,-.005],.004);art(tag,0,0,0,.105,.115,c=>{fill(c,'#fbf2da');dot(c,50,12,5,'#7a5a3a');label(c,''+(u+1),50,60,84,'#3a2618')});return {g,turned,f,tag}})
 const spots5=each(5,i=>{const p=parts(rack,'stand',i,X(i),.36,.02),h=own(parts(rack,'stand',i+5,X(i),0,.02));box(p,C.cream,0,.02,0,GAP-.01,.7,.34).layers.set(1);box(h,C.cream,0,0,0,GAP-.01,.38,.34).layers.set(1);return h})
 const bar=own(group(rack,0,.36,.24));rod(bar,C.gold,[-1.06,0,0],[1.02,0,0],.021);for(const x of [-.97,.97])disk(bar,C.gold,x,0,.01,.045,.03);each(5,i=>{const r=hoop(bar,C.gold,X(i),-.004,-.06,.062,.012,pi,12);r.rotation.x=-pi/2});ball(bar,BLUE,-1.06,0,0,.034)

 // ── The counter: the ledger, a bell, and the machine that takes forecasts ──
 const counter=group(room,3.4,0,-.6,-pi/2),TOP=1.02
 {const g=counter;for(const [x,y,z,w,h,d] of [[-.635,.5,0,2.09,.94,.62],[1.58,.5,0,.2,.94,.62],[.95,.09,0,1.08,.14,.62],[.95,.93,0,1.08,.08,.62],[.95,.5,-.29,1.08,.94,.04]])box(g,0x7a4a2e,x,y,z,w,h,d);box(g,TRIM,0,.06,0,3.42,.12,.68);box(g,0xa06a3c,0,TOP-.03,0,3.6,.06,.86);nose(g,0xa06a3c,0,TOP-.03,0,3.6,.86,.03);for(const x of [-1.3,-.6,.05])panel(g,0x8a5a3a,x,.52,.31,.6,.66);for(const y of [.96,.14])box(g,C.gold,0,y,.33,3.4,.02,.02);rod(g,C.gold,[-1.7,.2,.44],[.3,.2,.44],.018);for(const x of [-1.6,-.7,.25])rod(g,C.gold,[x,.2,.44],[x,.2,.3],.014)}
 const book=group(counter,-1.2,TOP,.06,.08,'ledger')
 {const g=book,lean=group(g,0,.02,0);box(g,0x5b3520,0,.05,-.1,.72,.1,.3);lean.rotation.x=.24;box(lean,0x7d2f2a,0,.075,0,.76,.03,.52);both(s=>{box(lean,0xfaf0d4,s*.18,.1,0,.345,.035,.48);box(lean,0xe8d8b0,s*.355,.095,0,.006,.03,.47)});art(lean,-.18,.1185,0,.335,.47,c=>{fill(c,'#fbf2da');each(9,i=>line(c,'#8794a5',.8,9,16+i*8.6,90-(i*13)%24,16+i*8.6))},true)
  art(lean,.18,.1185,0,.335,.47,c=>{fill(c,'#fbf2da');label(c,'Thursday',50,11,10,'#3a4a66');['#3f7fc0','#cf3f38','#7d57ad','#3f9a63','#e9b21f'].forEach((color,i)=>{dot(c,17,25+i*11,4,color);line(c,'#5b6a80',1,27,25+i*11,60+(i*17)%25,25+i*11)});line(c,'#8a4a2a',1.2,22,88,76,86)},true);box(lean,C.red,.02,.121,.12,.022,.004,.3)
  const pen=group(g,.5,0,.02,.5);cyl(pen,0x24364a,0,.05,0,.05,.1,.06,14);rod(pen,0xf3ead0,[0,.08,0],[.09,.36,-.03],.007)}
 const dinger=can(group(counter,-.35,TOP,.16),'bell',.02,['Nobody comes. It was worth a try.','Still nobody.']);cyl(dinger,C.dark,0,.012,0,.085,.024);{const m=ball(dinger,C.gold,0,.03,0,.07,.062,.07);cyl(dinger,C.gold,0,.1,0,.012,.03);m.castShadow=true}
 // The machine. The card goes in on the left, the wheels turn behind the round pane, and the tray is on the right.
 const engine=group(counter,.95,TOP,-.04,0,'late'),slot=own(parts(engine,'late',0,0,0,0)),cogs=[],GOLDEN=0xd99a42
 {const g=engine;box(g,0x5b3520,0,.03,0,.98,.06,.56);box(g,GOLDEN,0,.42,0,.88,.72,.46);both(s=>{box(g,C.gold,s*.44,.42,.02,.05,.76,.5);ball(g,C.gold,s*.44,.83,.02,.04)});for(const y of [.07,.79])box(g,C.gold,0,y,.02,.96,.04,.52)
  vault(g,C.copper,0,.8,0,.78,.13,.4);cyl(g,C.copper,-.24,.98,0,.045,.16,.06,14);cyl(g,C.gold,-.24,1.07,0,.075,.03,.05,14)
  art(g,0,.69,.234,.8,.13,c=>{fill(c,'#24364a');words(c,['FORECASTS IN HERE'],'#ffe2a0',88)})
  disk(g,C.gold,.18,.4,.236,.205,.03);disk(g,0x2a1b14,.18,.4,.246,.175,.02);each(8,i=>{const a=i*pi/4;ball(g,C.copper,.18+.19*cos(a),.4+.19*sin(a),.256,.011)})
  for(const [x,y,r,n] of [[.12,.36,.085,10],[.255,.45,.062,8],[.245,.31,.05,7]]){const w=own(group(g,x,y,.268));disk(w,n===8?C.copper:C.gold,0,0,0,r*.84,.016);disk(w,C.dark,0,0,.006,r*.3,.016);each(n,i=>{const a=i*tau/n;box(w,n===8?C.copper:C.gold,r*.9*cos(a),r*.9*sin(a),0,r*.36,r*.26,.016).rotation.z=a});each(3,i=>{const a=i*tau/3+.4;disk(w,0x4a3120,r*.55*cos(a),r*.55*sin(a),.004,r*.13,.018)});cogs.push([w,r])}
  box(g,C.gold,-.24,.44,.236,.36,.2,.03);box(g,0x17110e,-.24,.46,.25,.3,.03,.016);box(g,C.dark,-.24,.405,.252,.3,.012,.02);facets(g,C.red,[[[-.27,.56,.256],[-.21,.56,.256],[-.24,.51,.256]]])
  box(g,0x4a3120,-.1,.14,.25,.5,.13,.02);box(g,C.gold,-.1,.075,.33,.56,.02,.2);both(s=>box(g,C.gold,-.1+s*.28,.1,.33,.015,.06,.2));box(slot,C.cream,0,.44,.2,1,.86,.3).layers.set(1)}
 const lid=own(group(engine,-.1,.205,.262));box(lid,C.copper,0,-.065,0,.48,.13,.012);ball(lid,C.gold,0,-.1,.014,.016)
 const gong=own(bell(engine,C.gold,.3,1.09,0,.075));rod(engine,C.gold,[.3,.8,-.05],[.3,1.13,-.05],.012);rod(engine,C.gold,[.3,1.13,-.05],[.3,1.13,.02],.012)
 const card=own(parts(engine,'late',1,0,0,0));box(card,0xfaf0d4,0,0,0,.27,.17,.006);const front=late=>(p,w,h)=>art(p,0,0,.0045,w,h,c=>{fill(c,'#fbf2da');c.save();if(late){c.translate(0,-17);c.globalAlpha=.75}words(c,['FINE','ON THURSDAY'],'#2c4a63',late?27:34);c.restore();c.strokeStyle='#c9a26a';c.lineWidth=1.6;c.strokeRect(4,6,92,88);if(late){c.translate(52,70);c.rotate(-.1);c.strokeStyle=c.fillStyle='#b3261e';c.lineWidth=3.4;c.strokeRect(-37,-20,74,40);c.font='600 40px Fraunces,Georgia,serif';c.scale(.66,1.06);c.fillText('LATE',0,2)}}),plain=own(front()(card,.262,.162)),stamped=own(front(true)(card,.262,.162))
 // Under it the cabinet with the samples.
 const smoked=new T.MeshLambertMaterial({transparent:true,depthWrite:false}),samples=group(counter,.95,0,.33),wings=[-1,1].map(s=>own(group(samples,s*.505,.5,.03)))
 {const g=samples;box(g,0x4a3020,0,.5,-.58,1.06,.7,.02);both(s=>box(g,0x5b3a26,s*.53,.5,-.3,.02,.7,.58));box(g,0x5b3a26,0,.175,-.3,1.06,.02,.58);for(const [x,y,w,h] of [[0,.875,1.12,.11],[0,.15,1.12,.05],[-.535,.5,.05,.7],[.535,.5,.05,.7]])box(g,C.gold,x,y,.02,w,h,.07);box(g,0x9a6a42,0,.21,-.24,1.04,.03,.3)
  art(g,0,.875,.057,.62,.085,c=>{fill(c,'#24364a');words(c,['SAMPLES'],'#ffe2a0',90)});both(s=>{const w=wings[s<0?0:1];for(const [x,y,a,b] of [[.25,.3,.5,.03],[.25,-.3,.5,.03],[.015,0,.03,.62],[.485,0,.03,.62]])box(w,C.gold,-s*x,y,0,a,b,.025);const glass=box(w,0,-s*.25,0,0,.46,.58,.008);glass.material=smoked;glass.castShadow=false;ball(w,C.gold,-s*.455,0,.03,.02)})}
 // The four samples. Every glass has its own weather in it, and it moves.
 const glassy=new T.MeshLambertMaterial({color:0xe6f3f6,transparent:true,opacity:.3,depthWrite:false}),bottle=(p,i,x,y,z)=>{
  const g=own(group(p,x,y,z)),m=mesh(g,new T.LatheGeometry([[0,0],[.07,0],[.082,.015],[.085,.05],[.085,.15],[.07,.185],[.05,.2],[.05,.225],[.056,.23]].map(([a,b])=>new T.Vector2(a,b)),20),C.cream,0,0,0);m.material=glassy;m.castShadow=false;m.renderOrder=3
  cyl(g,0xb98a5a,0,.24,0,.047,.05,.04,14);const r=hoop(g,0xf4fbfc,0,.225,0,.053,.006,tau,18);r.rotation.x=pi/2
  const live=own(group(g));if(i===0){for(const [a,b,s] of [[-.025,.155,.036],[.028,.15,.034],[0,.17,.036]])ball(g,0x8d9db4,a,b,0,s,s*.8,s);each(6,j=>box(live,0x7fb4e6,(j%3-1)*.03,j*.02,(j%2-.5)*.04,.004,.022,.004));cyl(g,0x5f97cf,0,.018,0,.078,.028)}
  if(i===1){each(9,j=>ball(live,0xffffff,.055*sin(j*2.4),j*.016,.055*cos(j*2.4),.0065));ball(g,0xffffff,-.02,.02,0,.06,.026,.05);ball(g,0xf0f6fa,.03,.018,.01,.045,.022,.045)}
  if(i===2){for(const t of [0,2.1,4.2])tube(live,0xc9dce4,each(7,j=>{const a=t+j*.7,l=.062-.003*j;return [l*sin(a),.03+j*.02,l*cos(a)]}),.0035);facets(live,0x8fb85a,quad([.02,.09,.03],[.045,.1,.04],[.03,.115,.05],[.012,.105,.04]))}
  if(i===3){lit(ball(g,0,0,.095,0,.034),0xffd34d);each(8,j=>{const a=j*pi/4;lit(box(live,0,.055*cos(a),.055*sin(a),0,.02,.006,.006),0xffe48a).rotation.z=a});live.position.y=.095}
  return {g,live}
 }
 const glasses=each(4,i=>bottle(samples,i,(i-1.5)*.235,.225,-.19)),shelf=glasses.map(({g})=>g.position.clone())

 // ── The stove, and a kettle that can stand on it or beside it ──
 const stove=group(room,-3.72,0,-.55,pi/2),IRON=0x3b444c
 {const g=stove;box(g,0x6f665c,0,.03,.14,1.7,.06,1.3);each(7,i=>each(4,j=>box(g,(i+j)%2?0xdfe8ea:0x8fb0c8,(i-3)*.23,.07,-.25+j*.27,.215,.03,.25)))
  const tiles=group(g,0,0,-.72);each(7,i=>each(6,j=>{const x=(i-3)*.24,y=.2+j*.24;box(tiles,(i+j)%2?0xf0ead8:0xe4e6df,x,y,0,.23,.23,.03);if((i*2+j)%3===0){ball(tiles,0x3f6f9f,x,y,.014,.05,.05,.006)}}));box(tiles,0x35606b,0,1.6,.01,1.76,.06,.08);both(s=>box(tiles,0x35606b,s*.87,.8,.01,.05,1.6,.06))
  box(g,IRON,0,.56,0,.84,.74,.56);box(g,tone(IRON,.8),0,.16,0,.9,.08,.62);box(g,tone(IRON,1.15),0,.955,0,.94,.05,.66);nose(g,tone(IRON,1.15),0,.955,0,.94,.66,.022);both(a=>both(b=>{cyl(g,tone(IRON,.8),a*.36,.07,b*.22,.035,.12,.05,8);cyl(g,IRON,a*.4,.55,b*.26,.05,.72,.05,10)}))
  box(g,tone(IRON,1.2),0,.6,.29,.56,.46,.04);box(g,0x14100e,0,.62,.312,.42,.3,.01);for(let i=-1;i<2;i++)box(g,IRON,i*.105,.62,.335,.018,.3,.02);box(g,C.gold,0,.62,.3,.46,.34,.02);ball(g,C.gold,.24,.6,.34,.022);box(g,tone(IRON,1.2),0,.28,.29,.56,.12,.04);ball(g,C.gold,0,.28,.325,.02);rod(g,C.gold,[-.44,.86,.36],[.44,.86,.36],.013);both(s=>rod(g,C.gold,[s*.4,.86,.36],[s*.4,.86,.28],.01))
  cyl(g,tone(IRON,1.1),0,1.95,-.16,.085,1.96,.085,16);for(const y of [1.02,1.6,2.3,2.9])cyl(g,C.gold,0,y,-.16,.1,.035);const bend=cyl(g,tone(IRON,1.1),0,2.96,-.42,.085,.6,.085,16);bend.rotation.x=pi/2;ball(g,tone(IRON,1.1),0,2.95,-.16,.095)
  box(g,tone(IRON,1.1),-.72,.6,.06,.44,.035,.42);both(s=>rod(g,IRON,[-.52,.58,.06+s*.16],[-.42,.36,.06+s*.16],.014))}
 const fire=own(parts(stove,'fine',1,0,0,0)),flames=each(3,i=>lit(ball(fire,0,(i-1)*.12,.56,.29,.07,.1,.03),i===1?0xffc04a:0xf08a2c)),embers=lit(box(fire,0,0,.62,.306,.42,.3,.012),0x2a1a14);box(fire,C.cream,0,.5,.12,.94,.92,.62).layers.set(1)
 const hearth=new T.PointLight(0xff9a4a,0,5.5);stove.add(hearth);hearth.position.set(.1,.7,.95)
 const kettle=own(parts(stove,'fine',0,0,.98,.05)),pot=own(group(kettle)),cap=own(group(pot,0,.245,0))
 {const g=pot;mesh(g,new T.LatheGeometry([[0,0],[.19,0],[.205,.02],[.2,.09],[.165,.17],[.11,.225],[.1,.24]].map(([a,b])=>new T.Vector2(a,b)),26),C.copper,0,0,0);cyl(cap,C.copper,0,.006,0,.095,.02,.105);cyl(cap,C.copper,0,.022,0,.05,.02,.09);ball(cap,C.dark,0,.052,0,.024)
  tube(g,C.copper,[[.17,.07,0],[.25,.1,0],[.285,.17,0],[.33,.225,0]],.024);const loop=hoop(g,C.dark,0,.2,0,.15,.014,pi,20);loop.scale.y=1.2;both(s=>ball(g,C.gold,s*.15,.2,0,.022));box(g,C.gold,0,.1,.196,.06,.17,.012)}
 // The glass on its front tells what is in it.
 lit(box(pot,0,0,.1,.206,.03,.14,.01),0x4a3a30);const water=lit(box(pot,0,0,.1,.213,.032,1,.01),0x7ec8f2),frost=own(group(pot));each(9,i=>ball(frost,0xf2fafd,.13*sin(i*2.3),.235+.01*sin(i*3),.1*cos(i*2.3),.05,.035,.05));each(6,i=>{const a=i*1.05;ball(frost,0xe2f1f7,.19*sin(a),.05+.06*(i%2),.19*cos(a),.045,.05,.03)});box(frost,0xd5edf6,0,.27,0,.16,.09,.12).rotation.y=.4
 box(kettle,C.cream,.03,.17,0,.62,.42,.5).layers.set(1)
 const scuttle=can(group(room,-3.75,0,-1.55,.7),'metal',.03,'Coal. Seven years old, which is nothing for coal.');cyl(scuttle,IRON,0,.2,0,.24,.36,.17,18);cyl(scuttle,C.gold,0,.39,0,.25,.03);each(9,i=>ball(scuttle,0x23262b,.13*sin(i*2.4),.39+.02*(i%3),.13*cos(i*2.4),.07,.055,.065));hoop(scuttle,C.dark,0,.4,0,.24,.012,pi,18).rotation.x=.5;rod(scuttle,C.gold,[.1,.4,.05],[.36,.78,-.1],.014);ball(scuttle,C.dark,.36,.78,-.1,.026)

 // ── The window: the train outside, and a drawing that only steam brings up ──
 const pane=group(south,2.5,1.735,0),view=group(pane,0,0,-.1)
 {const g=pane;pane.userData.as=()=>glassed()?'pane':'';can(g,'glass',.004,['The evening train. It is in no hurry.','It has not been cleaned from this side.']);g.userData.poke.name='Window'
  for(const [x,y,w,h] of [[0,.83,3.06,.13],[0,.42,2.8,.07],[0,-.79,3.1,.08],[-1.46,0,.13,1.6],[1.46,0,.13,1.6]])box(g,TRIM,x,y,.03,w,h,.16);box(g,0x9a6a42,0,-.735,.13,3.1,.05,.3);for(let i=0;i<4;i++){const m=box(g,0,-1.03+i*.687,.6,-.03,.62,.28,.012);m.material=new T.MeshBasicMaterial({color:[0x9ec7c0,0xe7b96a,0xb9869a,0x8fb0cc][i],transparent:true,opacity:.86});m.castShadow=false;if(i<3)box(g,TRIM,-.687+i*.687,.6,0,.05,.32,.09)}
  // Out there: the platform, the last carriage with its lamps on, and a sky that has not made up its mind.
  const o=group(view,2.5,-1.735,-.05,pi),panes=[];box(o,0x8d857a,0,.06,1.6,18,.2,3);box(o,0xd9cfb4,0,.17,3.02,18,.03,.12);box(o,0x5a5148,0,-.12,6,24,.1,6);for(const [x,j] of [[-1.45,1],[2.7,1],[6.85,1]]){car(group(o,0,0,4.45),x,j);panes.push(...each(4,i=>{const X4=x+(i-1.5)*.92;return quad([X4+.33,1.02,3.68],[X4-.33,1.02,3.68],[X4-.33,1.7,3.68],[X4+.33,1.7,3.68])}).flat())}
  const sky=art(o,-1,3.4,11,34,8,c=>{const l=c.createLinearGradient(0,0,0,100);l.addColorStop(0,'#8fa6bf');l.addColorStop(.55,'#d6d3cf');l.addColorStop(.8,'#f0d9b4');c.fillStyle=l;c.fillRect(0,0,100,100);for(const [y,a,color] of [[78,5,'#8e9aa8'],[86,4,'#6f7f7c']]){c.fillStyle=color;c.beginPath();c.moveTo(0,100);for(let x=0;x<=100;x+=2)c.lineTo(x,y-a*sin(x*.13+y)-a*.5*sin(x*.31));c.lineTo(100,100);c.fill()}});sky.rotation.y=pi;lit(facets(o,0,panes),0xffcf7e);const veil=mesh(o,new T.PlaneGeometry(26,9),0,0,3,3.3);veil.rotation.y=pi;veil.castShadow=false;veil.material=new T.MeshBasicMaterial({color:0x3d4f74,transparent:true,opacity:.36,depthWrite:false})}
 const glass=box(pane,0,0,-.185,0,2.72,1.14,.008);glass.material=new T.MeshLambertMaterial({color:0xcfdfe4,transparent:true,opacity:.1,depthWrite:false});own(glass)
 // As a finger sees it from outside, and so the wrong way round in here.
 const steamy=side=>c=>{
  const l=c.createLinearGradient(0,0,0,100);l.addColorStop(0,'rgba(196,208,213,.96)');l.addColorStop(1,'rgba(176,192,200,.9)');c.fillStyle=l;c.fillRect(0,0,100,100);each(260,()=>{c.fillStyle='rgba(235,243,245,'+(.1+.25*rand())+')';c.beginPath();c.ellipse(rand()*100,rand()*100,.12+rand()*.28,.3+rand()*.6,0,0,tau);c.fill()})
  c.save();if(side<0)c.translate(100,0);c.scale(side,2.5);c.lineCap=c.lineJoin='round';for(const [w,color] of [[2.1,'rgba(232,240,243,.55)'],[1.25,'#2b4459']]){c.lineWidth=w;c.strokeStyle=color;c.stroke(new Path2D(five))}
  each(15,i=>{const x=6+i*6.3+3*rand(),y=12+rand()*20;c.lineWidth=.34;c.strokeStyle='rgba(43,68,89,.5)';c.beginPath();c.moveTo(x,y);c.lineTo(x+.2,y+3+rand()*7);c.stroke();dot(c,x+.2,y+3+7*rand(),.4,'rgba(43,68,89,.55)')});c.restore()
 }
 const mist=clear(art(pane,0,-.185,.012,2.72,1.14,steamy(-1)),0)
 const drops=each(7,i=>{const m=ball(pane,0xf2f8fa,-1.2+i*.4,0,.02,.012,.02,.008);m.castShadow=false;return free(m)})

 // ── What else a waiting room has ──
 // The clock has stopped at five past seven. A poke gets it as far as six past.
 const dial=(p,x,y,z,r,fixed)=>{const g=group(p,x,y,z);disk(g,TRIM,0,0,.02,r*1.16,.07);disk(g,C.gold,0,0,.05,r*1.05,.03);art(g,0,0,.067,r*2,r*2,c=>{dot(c,50,50,50,'#fff8e6');each(12,i=>{const a=i*pi/6;line(c,'#33302c',i%3?1.6:3.4,50+45*sin(a),50-45*cos(a),50+(i%3?39:36)*sin(a),50-(i%3?39:36)*cos(a))});for(const [s,x,y] of [['12',50,24],['3',78,52],['6',50,80],['9',22,52]])label(c,s,x,y,15,'#33302c');if(fixed)for(const [l,w,h] of [[24,5,7+5/60],[37,3.4,1]])line(c,'#24303c',w,50,50,50+l*sin(h*pi/6),50-l*cos(h*pi/6))},false,true)
  const hands=(fixed?[]:[[.5,.034,7+5/60],[.76,.02,1]]).map(([l,w,at])=>{const h=own(group(g,0,0,.075));box(h,0x24303c,0,r*l*.42,0,r*w*2.4,r*l,.008);h.rotation.z=-at*pi/6;return h});disk(g,C.gold,0,0,.082,r*.07,.02);return {g,hands}}
 const clock=dial(west,-1.9,2.42,0,.3);can(clock.g,'cogs',.01,['Five past seven. It has been right twice a day.','It would rather not.']);box(clock.g,TRIM,0,-.47,.03,.2,.3,.1);const bob=own(group(clock.g,0,-.36,.09));rod(bob,C.gold,[0,0,0],[0,-.17,0],.006);disk(bob,C.gold,0,-.19,0,.04,.012)
 const seat=can(group(room,-4.08,0,2.15,pi/2),'wood',0,'');bench(seat,1.9);Object.assign(seat.userData.poke,{name:'Bench',close:1.6,sit:()=>{const p=seat.localToWorld(new V(-.35,.47,.02));return [p.x,p.y,p.z,pi/2,-.06,.75]}});each(5,i=>box(seat,0xb98a4a,-.9+i*.4,.496,-.02,.012,.006,.3));box(seat,0xc9473c,.62,.51,0,.42,.05,.4).userData.soft=true
 // A fern that has had nothing for seven years. Rain does it good.
 const stand5=group(room,-.45,0,3.02);can(stand5,'leaf',.05,'It is still alive. It does not make a fuss about it.');{const g=stand5;cyl(g,C.wood,0,.7,0,.2,.04);for(let i=0;i<3;i++){const a=i*tau/3;rod(g,C.wood,[.06*sin(a),.68,.06*cos(a)],[.2*sin(a),0,.2*cos(a)],.018)}cyl(g,0xb5603c,0,.82,0,.15,.2,.11,18);cyl(g,0xc97048,0,.92,0,.165,.05);cyl(g,0x3a2618,0,.94,0,.13,.02)}
 const leaves=own(group(stand5,0,.93,0));plants.fern(leaves,0,0,0,.52,22)
 const pail=can(group(north,-2.55,.02,.42),'metal',.05,'FIRE, it says. It is full of sand and one biscuit.');cyl(pail,0xb3392e,0,.16,0,.16,.3,.12,18);const brim=hoop(pail,0xd9574a,0,.31,0,.16,.014,tau,20);brim.rotation.x=pi/2;hoop(pail,C.dark,0,.31,.02,.155,.009,pi,16).rotation.x=1.2;cyl(pail,0xd9c48a,0,.28,0,.148,.03);art(pail,0,.18,.153,.2,.08,c=>{fill(c,'#b3392e');words(c,['FIRE'],'#ffeccc',96)}).rotation.x=.13
 // Two notices, a book for visitors, and a shelf for what people leave behind.
 const notice=can(group(south,-2.55,1.72,.03),'paper',.012,['A picnic. Saturday. It does not say which one.','Somebody has signed up. It is the same person three times.']);{const g=notice;box(g,TRIM,0,0,0,1.28,.98,.05);box(g,0xb98a5a,0,0,.02,1.16,.86,.04);art(g,-.27,.02,.045,.52,.72,c=>{fill(c,'#f7e7a8');label(c,'PICNIC',50,16,15,'#a03b2c');label(c,'Saturday',50,33,12,'#3d5a3a');c.fillStyle='#6fa05a';c.fillRect(8,64,84,30);c.fillStyle='#d8473c';c.beginPath();c.moveTo(32,68);c.lineTo(68,68);c.lineTo(80,88);c.lineTo(20,88);c.fill();for(let i=0;i<4;i++)line(c,'#fff4d8',2,36+i*10,68,27+i*16,88);label(c,'bring something',50,46,9,'#5a4632');label(c,'to sit on',50,54,9,'#5a4632')}).rotation.z=.02
  art(g,.27,.16,.045,.44,.34,c=>{fill(c,'#fbf4e0');label(c,'LOST',50,24,24,'#24508a');label(c,'One glove, left.',50,54,13,'#5a4632');label(c,'The right one is not lost.',50,78,10.5,'#5a4632')}).rotation.z=-.03;art(g,.29,-.24,.045,.4,.26,c=>{fill(c,'#dfeaf0');label(c,'FOUND',50,30,26,'#a5641a');label(c,'Good weather. See counter.',50,66,11,'#5a4632')}).rotation.z=.04;for(const [x,y] of [[-.27,.34],[.27,.3],[.29,-.14]])ball(g,C.red,x,y,.055,.016)}
 const table=can(group(south,-3.85,1.85,.03),'paper',.01,'It is a short timetable. Every train on it is the last one.');box(table,TRIM,0,0,0,.8,.94,.05);art(table,0,0,.03,.7,.84,c=>{fill(c,'#fff8e6');c.fillStyle='#24364a';c.fillRect(0,0,100,24);label(c,'TIMETABLE',50,13,13,'#ffe2a0');label(c,'arr.',24,33,7,'#5a4632');label(c,'dep.',76,33,7,'#5a4632');label(c,'19.05',24,46,15,'#24364a');label(c,'if fine',76,46,12,'#24364a');for(let i=0;i<4;i++)line(c,'#c9b98e',.8,8,60+i*9,92,60+i*9);label(c,'Barn, and everything after it',50,95,6,'#5a4632')})
 const guests=can(group(room,3.75,0,2.75,-2.3),'paper',.01,['Wilf. Rosa. Edda. Nils. Then Pip, and it goes over the edge of the page.','Nobody has written anything since. There are pages left.']);{const g=guests;cyl(g,C.wood,0,.03,0,.24,.06,.27,20);cyl(g,C.wood,0,.55,0,.04,1,.05,12);const t=group(g,0,1.08,0);t.rotation.x=.42;box(t,C.wood,0,0,0,.66,.03,.46);box(t,C.wood,0,.03,.22,.66,.05,.03);box(t,0x35606b,0,.03,0,.6,.03,.42);both(s=>box(t,0xfaf0d4,s*.145,.05,0,.28,.03,.39));art(t,-.145,.067,0,.27,.38,c=>{fill(c,'#fbf2da');label(c,'Visitors',50,10,13,'#24364a');for(const [i,s] of ['Wilf','Rosa','Edda','Nils'].entries())label(c,s,28+i*7,26+i*13,13,['#3f7fc0','#cf3f38','#7d57ad','#3f9a63'][i]);label(c,'PIP',62,86,30,'#d9971c')},true)}
 {const g=group(east,-.62,1.72,.02);box(g,TRIM,0,0,0,1.5,1,.04);for(let i=0;i<5;i++)box(g,0x8a5a3a,0,-.5+i*.25,.09,1.5,.02,.18);for(let i=0;i<7;i++)box(g,0x8a5a3a,-.75+i*.25,0,.09,.02,1,.18);for(let i=0;i<20;i++)if((i*7)%5)box(g,tone([0xe9c9a0,0xb9d3c4,0xe6a48c,0xc9c3e0][i%4],1),-.625+i%6*.25,-.4+(i%4)*.25,.09,.16,.12+.05*((i*3)%3),.1);const s=can(group(g,0,.66,.08),'paper',.01,'LAST TICKETS. There are plenty of them.');box(s,0x24364a,0,0,0,.9,.2,.02);art(s,0,0,.013,.86,.17,c=>{fill(c,'#24364a');words(c,['LAST TICKETS'],'#ffe2a0',86)})}
 const lost=can(group(east,1.35,1.62,.02),'wood',.012,['Lost property. One glove, one shoe, one ball. None of them belong together.','The ball has been here longest. It has stopped hoping.']);{const g=lost;for(const y of [0,.42])box(g,0x8a5a3a,0,y,.14,1.3,.035,.28);both(s=>box(g,TRIM,s*.63,.2,.13,.035,.76,.27));art(g,0,.56,.03,1.1,.16,c=>{fill(c,'#fff4d8');words(c,['LOST PROPERTY'],'#24364a',84)});ball(g,C.red,.36,.13,.15,.11);for(let i=0;i<3;i++)hoop(g,C.cream,.36,.13,.15,.108,.008).rotation.y=i*pi/3
  box(g,0x3f6a8a,-.32,.05,.14,.12,.05,.2);ball(g,0x3f6a8a,-.32,.05,.23,.06,.045,.05);box(g,0x3f6a8a,-.32,.1,.07,.1,.1,.07);const glove=group(g,.02,.03,.15);ball(glove,0xb5472f,0,.08,0,.06,.09,.025);for(let i=0;i<3;i++)rod(glove,0xb5472f,[(i-1)*.035,.13,0],[(i-1)*.045,.21,0],.016);rod(glove,0xb5472f,[.05,.08,0],[.095,.12,0],.016);}
 // Two lamps on chains. Steam makes them small.
 const lamps=[[-.7,.2],[2.75,-.9]].map(([x,z])=>{const g=group(room,x,2.62,z);rod(g,C.dark,[0,.16,0],[0,.9,0],.009);cyl(g,0x35606b,0,.13,0,.05,.12,.24,20);cyl(g,C.gold,0,.065,0,.245,.018);cyl(g,C.gold,0,.2,0,.03,.05);const m=lit(ball(g,0,0,.02,0,.085),0xffe2a0),l=new T.PointLight(0xffc987,3,7.5);g.add(l);l.position.y=-.12;return {m,l}})
 // Water on the floor has the window in it.
 const puddle=clear(art(room,-1.7,.047,-.35,1.9,1.35,c=>{const r=[[42,52,30,27],[63,45,24,22],[33,38,17,15],[70,64,15,13],[24,66,12,11]];for(const [grow,color] of [[3,'rgba(70,46,28,.55)'],[0,'rgba(120,132,140,.82)']]){c.fillStyle=color;for(const [x,y,a,b] of r){c.beginPath();c.ellipse(x,y,a+grow,b+grow,0,0,tau);c.fill()}}c.save();c.beginPath();for(const [x,y,a,b] of r){c.moveTo(x+a,y);c.ellipse(x,y,a-2,b-2,0,0,tau)}c.clip();const g=c.createLinearGradient(0,20,0,85);g.addColorStop(0,'rgba(226,238,244,.95)');g.addColorStop(1,'rgba(160,180,192,.2)');c.fillStyle=g;c.fillRect(0,0,100,100);c.fillStyle='rgba(255,250,232,.75)';c.beginPath();c.moveTo(36,34);c.lineTo(50,32);c.lineTo(47,66);c.lineTo(30,66);c.fill();c.beginPath();c.moveTo(54,31);c.lineTo(68,30);c.lineTo(68,64);c.lineTo(51,66);c.fill();c.restore()},true),0);puddle.castShadow=false
 // Steam: a few clouds under the ceiling, and what comes out of the spout.
 const clouds=each(9,i=>{const m=wisp(room,0xf6f8f8,0,0,0,1,.42);m.material=m.material.clone?.()||m.material;return own(m)}),puffs=each(4,()=>own(wisp(room,0xffffff,0,0,0,.1,.7)))
 // What falls in from the valley once the door is open.
 const day=new T.PointLight(0xdce8f4,0,6),ray=clear(art(room,.1,.048,-1.1,3.2,4.7,c=>{const l=c.createLinearGradient(0,0,0,100);l.addColorStop(0,'rgba(244,248,250,.95)');l.addColorStop(.6,'rgba(236,242,240,.5)');l.addColorStop(1,'rgba(230,238,236,0)');c.fillStyle=l;c.beginPath();c.moveTo(32,0);c.lineTo(68,0);c.lineTo(100,100);c.lineTo(0,100);c.fill()},true));room.add(day);day.position.set(.1,1.3,-3)
 const lamp4=lit(ball(samples,0,0,.8,-.2,.03),0x3a2a1c),glow4=new T.PointLight(0xffd890,0,2.6);samples.add(glow4);glow4.position.set(0,.68,-.12);for(const {g} of glasses)g.scale.setScalar(1.28)

 // ── What moves in there ──
 // `went` is how far the film of a puzzle has come, from 0 to 1. Until it has been seen, everything waits.
 let last={D:{},pieces:{}},here=STATION,fog=0,halfway=-1e9,lit4=0,wetAt=null
 touches=p=>!!nearest(p)
 const went={late:0,stand:0,fine:0},glassed=()=>fog>.3,swing=(t,n=1)=>sin(t*pi*n)
 // Things that answer to weather in a way of their own, until it has worn off: how near it has to fall, and what it does to them, `t` seconds later.
 const moods=[],feels=(o,near,f,where=ROOM)=>moods.push({o,near,f,where,jar:-1,since:0,at:new V}),nearest=p=>moods.filter(m=>m.where===here&&m.o.getWorldPosition(m.at).distanceTo(p)<m.near).sort((a,b)=>a.at.distanceTo(p)-b.at.distanceTo(p))[0]
 function paintRoom(ease,now,s){
  const {D,pieces,pick,view:open,still}=s,a=pieces.stand||stand.start(),room5=pieces.fine||fine.start(),dry=reading(room5),sway=still?0:now/1000
  for(const id of ids)if(!D[id])went[id]=0;else if(s.was[id]&&!s.show)went[id]=1
  // Five umbrellas, and the bar that sinks a finger's width for each that stands right.
  holders.forEach(({g,turned,f,tag},u)=>{
   const i=a.indexOf(u),x=X(i),far=abs(x-g.position.x),up=open==='stand'&&!D.stand&&pick>=0&&a[pick]===u?.13:0;g.position.x=ease(g.position.x,x);g.position.z=ease(g.position.z-(g.userData.out||0),.02+min(.2,far)*(x>g.position.x?1:-.5));g.position.y=ease(g.position.y-(g.userData.up||0),.07+up+min(.12,far*.4))
   turned.rotation.y=ease(turned.rotation.y,a[i+5]?0:pi);if(u<4)return
   // The small one gets out by itself, turns over and opens, with some force.
   const w=went.stand,rise=soft(.7,.82,w),over=soft(.76,.87,w),wide=w>=.88,pop=wide?1+.25*swing(clamp((w-.88)/.05)):1,c=.42;g.visible=w<1||s.look==='yellow'||!D.stand;if(tag.userData.wide!==wide){tag.userData.wide=wide;f.spread(wide)}
   g.position.y+=g.userData.up=.62*rise;g.position.z+=g.userData.out=.5*rise;turned.position.set(wide?0:c*sin(pi*over),wide?.1:c-c*cos(pi*over),0);turned.rotation.z=wide?0:pi*over;turned.scale.setScalar(pop);tag.visible=!over
  })
  spots5.forEach((h,i)=>{h.position.y=.07+.78*sizes[a[i]]})
  const dip=clamp((now-halfway)/1100),fall=went.stand;bar.position.y=ease(bar.position.y,D.stand?mix(.3,.12,soft(.1,.2,fall)):.36-.012*(D.late?platform.filter(([u,side],i)=>a[i]===u&&a[i+5]===side).length:0)-(dip<1?.13*swing(dip):0),still||s.show?1:.4);if(dip<1&&!still)s.again()
  // Both cords, from the arm of a hook over the door to what it hangs on.
  const up=[D.stand?soft(.52,.62,fall):0,D.fine?soft(.3,.42,went.fine):0]
  hooks.forEach((h,i)=>{h.up=up[i];h.g.rotation.z=-1.12*h.up-(i||dip===1?0:.24*swing(dip));h.lamp.material.color.setHex(h.up>.6?0xffe07a:0x5a3a26);const r=i?-.27:-.16,z=i?E[2]:A[2],p=[.79+r*cos(h.g.rotation.z),(i?1.18:1.64)+r*sin(h.g.rotation.z),z];stretch(lines[i*2],p,i?[E[0],E[1],z]:[A[0],A[1],z])})
  stretch(lines[1],[B[0],B[1],B[2]],[.99,bar.position.y,.69]);beads[0].position.x=mix(.72,.98,clamp((.36-bar.position.y)/.24));const wind=up[1]*.3;stretch(lines[3],[F[0],F[1],F[2]],[F[0],2.2+wind*.1,.16]);beads[1].position.x=mix(.2,-.3,up[1])
  // Nothing holds the door any more. It swings, and daylight comes as far as Pip's feet.
  const free5=D.fine?soft(.56,.74,went.fine):0,swung=free5*(1+.06*swing(clamp((went.fine-.7)/.2),3));valley.rest=1.25*(valley.open||0)*(1-free5)-swung;day.intensity=3.4*free5;ray.visible=free5>0;ray.scale.x=free5;ray.material.opacity=.75*free5
  // The people on the beam, the word on the barometer, and the red in its glass.
  beam.rotation.y=ease(beam.rotation.y,-(dry-2)*.42,slow(5.7));needle.position.y=ease(needle.position.y,(dry-2)*.224,slow(5.7));red.scale.y=needle.position.y+.53;red.position.y=(needle.position.y-.53)/2
  // Stove and kettle.
  const boils=boiling(room5),burn=room5[2],F2=.75+.25*sin(sway*9)*sin(sway*5.3);flames.forEach((m,i)=>{m.visible=!!burn;m.scale.y=.1*(1+.25*sin(sway*(7+i*2)+i*2));m.position.y=.55+.02*sin(sway*(8+i)+i)});embers.material.color.setHex(burn?0xd9581c:0x241712);hearth.intensity=ease(hearth.intensity,burn?2.6+.5*F2:0)
  const aside=ease(kettle.userData.aside||0,room5[0]?0:1,slow(13.4));kettle.userData.aside=aside;kettle.position.set(-.72*aside,mix(.98,.62,aside)+.22*swing(aside),mix(.05,.06,aside));cap.position.y=.245+(boils?.012*abs(sin(sway*21)):0);cap.rotation.z=boils?.08*sin(sway*17):0
  water.visible=room5[1]===1;water.scale.y=ease(water.scale.y,room5[1]===1?.115:.01);water.position.y=.035+water.scale.y/2;frost.visible=room5[1]===2
  // The hatch: ice that lets go, and a leaf that swings out.
  const thaw=hatch.userData.thaw=ease(hatch.userData.thaw||0,room5[3]?1:0,slow(7.7));ice.visible=thaw<.97;ice.scale.set(1,1-.5*thaw,1-.6*thaw);ice.position.y=.2*thaw;flap.rotation.x=ease(flap.rotation.x,room5[3]===2?1.2:0,slow(10.5))
  // Steam. It hangs under the ceiling, dims the lamps and lies on the glass.
  fog=ease(fog,room5[4],still?1:room5[4]?.035:.07);world.common.mist=[.8,.82,.8,.062*fog];world.common.skyTop=[.34,.44,.6];world.common.skyLow=[.86,.8,.72];if(abs(fog-room5[4])>.001)s.again();mist.material.opacity=clamp(fog*1.15-.1);mist.visible=fog>.02
  for(const {m,l} of lamps){l.intensity=3*(1-.55*fog)*(s.show&&!went.stand?1-.75*soft(.55,.62,went.late):1);m.material.color.setRGB(1,.78-.2*fog,.42-.2*fog)}
  clouds.forEach((m,i)=>{const b=i*2.4+sway*.05;m.visible=fog>.03&&s.focus!=='pane';m.position.set(3.4*sin(b),2.95-.25*(i%3)+.05*sin(sway*.5+i),2.4*cos(b*1.3));m.scale.set(1.15*fog+.01,.42*fog+.01,.9*fog+.01)})
  const spout=kettle.getWorldPosition(new V);puffs.forEach((m,i)=>{const t=(sway*.7+i/4)%1;m.visible=boils&&!still;m.position.set(spout.x+.02+.18*t,spout.y+.22+t*1.1,spout.z-.34-.1*t);m.scale.setScalar(.05+.2*t)})
  drops.forEach((m,i)=>{const t=(sway*(.05+.013*(i%3))+i*.37)%1;m.visible=glassed()&&!still;m.position.y=.36-1.1*t*t-.05*sin(t*40)*.2})
  puddle.material.opacity=ease(puddle.material.opacity,room5[5],slow(6.3));puddle.visible=puddle.material.opacity>.01;if(wetAt)puddle.position.set(wetAt[0],.047,wetAt[1])
  // The machine and what is under it.
  const w=went.late,on=D.late;cogs.forEach(([g,r],i)=>{g.rotation.z=(i%2?-1:1)*(.02/r)*(28*soft(.12,.44,w)+(still?0:.4*sin(sway*.7+i)))});gong.rotation.z=.5*swing(clamp((w-.29)/.12),6)*(1-clamp((w-.29)/.12))
  lid.rotation.x=-2.3*soft(.42,.46,w);const go=soft(0,.09,w),into=soft(.1,.16,w),back=soft(.43,.48,w);card.visible=open==='late'||on;card.position.set(mix(-.02,-.24,go)+.14*back,back?mix(.16,.125,back):mix(.12,.46,go)+(on||still?0:.012*sin(sway*1.7)),back?mix(.1,.385,back):mix(.62,.33,go)-.34*into);card.rotation.set(back?-1.05:0,0,on?0:-.06*(1-go));plain.visible=!back;stamped.visible=!!back
  if(into===1&&!back)card.visible=false
  lit4=on?soft(.58,.63,w):0;glow4.intensity=4.5*lit4;lamp4.material.color.setHex(lit4>.5?0xffe7ad:0x3a2a1c);wings.forEach((g,i)=>{g.rotation.y=(i?1.9:-1.9)*soft(.64,.73,w)});smoked.color.setRGB(mix(.02,.7,lit4),mix(.025,.8,lit4),mix(.035,.85,lit4));smoked.opacity=mix(.6,.2,lit4)
  glasses.forEach(({g,live},i)=>{const t=sway;if(i===0)live.children.forEach((d,j)=>{d.position.y=.14-((t*.5+j*.17)%1)*.115});if(i===1)live.children.forEach((d,j)=>{d.position.set(.055*sin(j*2.4+t*.3),.17-((t*.12+j*.11)%1)*.14,.055*cos(j*2.4+t*.3))});if(i===2)live.rotation.y=-t*3.4;if(i===3)live.rotation.z=t*.5;g.visible=!on||w<fly4(i)[1]})
  // The fern gets up when somebody waters it.
  leaves.scale.y=ease(leaves.scale.y,leaves.userData.happy?1.15:.62,slow(3.7));leaves.scale.x=leaves.scale.z=ease(leaves.scale.x,leaves.userData.happy?1.1:.94,slow(3.7))
  bob.rotation.z=still?0:.05*sin(sway*2.2);for(const m of moods)if(m.jar>=0&&m.where===ROOM){const t=(now-m.since)/1000;m.f(m.jar,t);if(t>9)m.jar=-1;else s.again()}
  last=s
 }
 // What the small things make of it.
 const cover=(p,x,y,z,w,d)=>{const g=own(group(p,x,y,z));for(const [a,b,s] of [[0,0,1],[.3,.1,.6],[-.3,-.12,.65],[.1,-.3,.5],[-.15,.3,.5]])ball(g,0xf6fbfd,a*w,0,b*d,w*.5*s,.05*s+.02,d*.5*s);g.visible=false;return g}
 const whitens=(o,x,y,z,w,d)=>{const c=cover(o,x,y,z,w,d);return (jar,t)=>{c.visible=jar===SNOW&&t<8;c.scale.y=clamp(t*3)*(1-soft(5,8,t))}},rattles=(o,by,n=9)=>{const z=o.rotation.z;return (jar,t)=>{o.rotation.z=z+(jar===WIND&&t<2.4?by*sin(t*n)*(1-t/2.4):0)}},both2=(...fs)=>(...v)=>fs.forEach(f=>f(...v))
 const wet5=free(cyl(pail,0x6fa3c4,0,.3,0,.15,.012));wet5.visible=false
 feels(stand5,.75,both2(whitens(stand5,0,1.12,0,.42,.42),rattles(leaves,.12),jar=>{if(jar===RAIN)leaves.userData.happy=true}))
 feels(pail,.42,both2(whitens(pail,0,.31,0,.26,.26),rattles(pail,.16),(jar,t)=>{wet5.visible=jar===RAIN&&t<8}))
 feels(scuttle,.45,both2(whitens(scuttle,0,.46,0,.42,.42),rattles(scuttle,.05)))
 feels(notice,.7,rattles(notice,.05,14));feels(table,.6,rattles(table,.03,14));feels(dinger,.3,both2(whitens(dinger,0,.09,0,.13,.13),rattles(dinger,.2,16)));feels(clock.g,.5,rattles(clock.g,.06));feels(guests,.5,both2(whitens(guests,0,1.17,0,.5,.36),rattles(guests,.03)));feels(lost,.7,both2(whitens(lost,0,.66,.12,.9,.2),rattles(lost,.03)))

 // ── Films ──
 // A picture from the point E towards the point P, through a lens of so many degrees. A tall screen gets a wider one, from a little further back.
 const tall=()=>innerWidth<innerHeight,shot=(E,P,lens=50)=>{
  const back=tall()?1.22:1,d=[0,1,2].map(i=>(E[i]-P[i])*back),far=hypot(...d),l=tall()?min(78,lens*1.3):lens,W=2*far*tan(l*pi/360);return [...P,atan2(d[0],d[2]),asin(d[1]/far),tall()?W*innerWidth/innerHeight/1.08:W,l]
 }
 // Where a corner of that picture is, `far` from the eye.
 const corner=([x,y,z,yaw,tilt,W,l],far,u,v)=>{const t=tan(l*pi/360),H=tall()?W*1.08*innerHeight/innerWidth:W,D4=H/2/t,o=new V(sin(yaw)*cos(tilt),sin(tilt),cos(yaw)*cos(tilt)),E=new V(x,y,z).addScaledVector(o,D4),r=new V(cos(yaw),0,-sin(yaw)),w=new V().crossVectors(o,r);return E.addScaledVector(o,-far).addScaledVector(r,u*far*t*innerWidth/innerHeight).addScaledVector(w,v*far*t)}
 // A flight through a list of `[when, eye, aim, lens]`, slow at every stop.
 const flight=stops=>t=>{let i=0;while(i<stops.length-2&&t>stops[i+1][0])i++;const [a,E,P,l=50]=stops[i],[b,F2,Q,m=50]=stops[i+1],u=soft(a,b,t);return shot(E.map((v,j)=>mix(v,F2[j],u)),P.map((v,j)=>mix(v,Q[j],u)),mix(l,m,u))}
 // What is heard at which moment. Whoever skips a film does not get all of it at once.
 const score=list=>{let n=0;return t=>{for(;n<list.length&&t>=list[n][0];n++)if(t<1)list[n][1]()}}
 const fly4=i=>[.745+i*.055,.83+i*.055],home4=new V
 function film(id,{tone:beep,title,jars:hud}){
  const clack=()=>{beep(180,.05,0,.09);beep(420,.04,.02,.05)}
  if(id==='late'){
   const W=[1.62,1.62,.36],path=flight([[0,W,[3.2,1.42,.35],46],[.38,[1.9,1.6,.44],[3.2,1.42,.35],46],[.47,[2.46,1.62,.25],[3.05,1.14,.25],42],[.56,[2.44,1.6,.26],[3.05,1.14,.25],42],[.65,[1.62,1.02,.34],[3.05,.56,.35],44],[1,[1.56,1.04,.32],[3.05,.6,.35],44]])
   const hear=score([[.09,()=>beep(300,.12,0,.05)],[.12,()=>beep(210,.3,0,.05)],...each(12,i=>[.15+i*.022,()=>beep(120+i%3*30,.04,0,.045)]),[.3,()=>{beep(1318,.7,0,.07);beep(2637,.4,0,.02)}],[.35,()=>beep(1318,.8,0,.07)],[.43,clack],[.47,()=>beep(150,.2,0,.09)],[.6,()=>{beep(523,.5,0,.05);beep(784,.6,.08,.04)}],[.65,()=>beep(240,.3,0,.04)],...each(4,i=>[fly4(i)[0],()=>beep([523,587,784,988][i],.4,0,.07)])])
   return {time:10500,fly:path,draw(t){
    went.late=t;hear(t);const c=path(t)
    glasses.forEach(({g},i)=>{const [a,b]=fly4(i),u=clamp((t-a)/(b-a)),e=u*u*(3-2*u);g.position.copy(shelf[i]);g.scale.setScalar(1.28);g.rotation.z=0;if(u>0){const to=samples.worldToLocal(corner(c,.5,.62+i*.09,-.86));home4.copy(shelf[i]).lerp(to,e);home4.z+=.25*swing(e);home4.y+=.1*swing(e);g.position.copy(home4);g.rotation.z=.5*swing(e);g.scale.setScalar(mix(1.28,.4,e))}})
    hud?.(glasses.filter((_,i)=>t>=fly4(i)[1]).length)
   }}
  }
  if(id==='stand'){
   const hear=score([[.1,()=>beep(140,.25,0,.09)],[.19,clack],[.3,()=>beep(330,.5,0,.03)],[.53,()=>beep(392,.3,0,.05)],[.61,()=>{clack();beep(784,.5,.05,.06)}],[.8,()=>{beep(110,.12,0,.1);beep(220,.16,.03,.08)}],[.86,()=>beep(659,.6,0,.05)]])
   return {time:6400,fly:flight([[0,[1.95,1.25,-.75],[2.05,.62,-3.05],48],[.18,[1.9,1.2,-.9],[2,.6,-3.05],48],[.44,[1,1.75,-1.1],[.85,2.2,-3.3],46],[.6,[.7,1.7,-1.25],[.72,1.75,-3.3],46],[.68,[.72,1.7,-1.25],[.72,1.72,-3.3],46],[.82,[1.95,1.5,-.95],[2.05,1.1,-3],50],[1,[1.98,1.5,-1],[2.05,1.15,-3],50]]),draw(t){went.stand=t;hear(t)}}
  }
  if(id==='fine'){
   const hear=score([[.05,()=>beep(523,.5,0,.05)],[.3,()=>beep(392,.3,0,.05)],[.4,()=>{clack();beep(880,.5,.05,.06)}],[.56,clack],[.62,clack],[.68,()=>beep(160,.7,0,.05)],[.76,()=>{for(const [i,f] of [392,494,587,784].entries())beep(f,1.4,i*.1,.05)}]])
   return {time:6800,fly:flight([[0,[-1.6,1.75,-1.2],[-1.6,1.7,-3.4],50],[.2,[-1.5,1.75,-1.3],[-1.5,1.75,-3.4],48],[.38,[.4,1.7,-1.2],[.6,1.6,-3.4],48],[.55,[.45,1.65,-1.3],[.6,1.45,-3.4],46],[.72,[.3,1.6,.9],[.12,1.35,-3.4],54],[1,[.24,1.62,1.7],[.12,1.25,-3.4],56]]),draw(t){went.fine=t;hear(t)}}
  }
  return films0?.(id,{beep,title,flight,shot,score,clack})
 }

 // ── The station on its ledge ──
 // Everything out here counts from the middle of the place, seven above the valley. x is east, z is south. What is `small` is not drawn from far away.
 const PAINT=0xe8d5a6,GREEN=0x4a7a72,WHITE=0xf3ead2,SLATE=0x24364a,SHINGLE=0xa8503a,small=own(group(out)),hall=group(out,0,0,1),facade=group(out,0,0,4.2),rear=group(out,0,0,-2.2,pi),laid=(m,n)=>{m.userData.laid=n;return m}
 // Who stands behind one of these sees Pip all the same.
 world.town.plots.push([0,31,4.9,3.3,0,0,6.2],[4.9,38,8.8,1.05,0,0,3.3])
 const plate=(p,x,y,z,w,h,...list)=>{box(p,SLATE,x,y,z,w+.08,h+.07,.05);return art(p,x,y,z+.028,w,h,c=>{fill(c,'#24364a');words(c,list,'#ffe9b8')})}
 {const g=hall;laid(box(g,0xa39a8c,0,.05,0,9.9,.5,6.9),3);box(g,PAINT,0,1.9,0,9.4,3.4,6.4);box(g,GREEN,0,.52,0,9.52,.5,6.52);box(g,WHITE,0,.8,0,9.56,.08,6.56);box(g,GREEN,0,3.5,0,9.6,.2,6.6)
  rod(g,0x8a3f2e,[-5.45,6.12,0],[5.45,6.12,0],.09);laid(box(g,0xa85f48,-3.3,5.9,-.5,.8,2.3,.7),4);box(g,0xc9b9a0,-3.3,7.05,-.5,.96,.14,.86);cyl(g,0xb5603c,-3.3,7.3,-.5,.17,.4,.21,14)
  both(s=>{
   each(15,i=>{const x=(i-7)*.63;if(s>0?abs(x+2.5)>1.5&&abs(x-.75)>.7:abs(x-.1)>.7&&abs(x+3.45)>.6)box(g,tone(PAINT,.93),x,2.1,s*3.21,.07,2.6,.04)});each(9,i=>box(g,tone(PAINT,.93),s*4.71,2.1,(i-4)*.7,.04,2.6,.07));both(q=>box(g,GREEN,s*4.68,1.9,q*3.18,.2,3.4,.2))
   // Two slopes of shingles, the gables under them, and shutters that have always been shut.
   const slope=group(g,0,4.74,s*2.02);slope.rotation.x=s*.6;laid(box(slope,SHINGLE,0,0,0,10.9,.14,4.86),1);box(slope,WHITE,0,-.02,s*2.45,10.95,.2,.08);both(q=>box(slope,WHITE,q*5.46,0,0,.09,.24,4.9))
   const x=s*4.7,a=[x,3.4,s*3.2],b=[x,3.4,-s*3.2],up=[x,6.05,0];facets(g,PAINT,[[a,b,up],[a,up,[x,3.86,s*3.2]],[b,[x,3.86,-s*3.2],up]])
   const end=group(g,x,0,0,s*pi/2);for(const [w,h,y] of [[1.5,1.7,1.95],[.8,.8,4.5]]){box(end,WHITE,0,y,0,w+.2,h+.2,.08);each(2,i=>{box(end,GREEN,(i-.5)*w/2,y,.05,w/2-.03,h,.05);each(6,j=>box(end,tone(GREEN,.8),(i-.5)*w/2,y+(j-2.5)*h/6.4,.08,w/2-.14,.03,.02))})}
  })}
 // The window, with the light of the room in it. Whoever is out here when it is steamed up sees the drawing the right way round.
 const window5=can(group(facade,-2.5,1.735,0),'glass',.004,(_,{pieces})=>pieces.fine?.[4]?'Somebody drew this from out here.':'It is warm in there. It was, once.'),light5=clear(art(window5,0,0,.02,2.84,1.6,c=>{
  const l=c.createRadialGradient(38,30,4,50,50,72);l.addColorStop(0,'#fff0bd');l.addColorStop(.4,'#f7c777');l.addColorStop(1,'#b8703a');c.fillStyle=l;c.fillRect(0,0,100,100)
  for(const [color,...r] of [['#6b4a30',0,21,100,4],['#5b3a24',36,41,20,59],['#3f6a70',38.5,44,15,56],['#2f62ab',34,30,24,7],['#e9b84a',36,38,20,3],['#6b4422',18,58,11,13],['#f1dfb4',19,55,9,14],['#efe6cf',60,58,17,30],['#6b4422',80,66,20,34],['#c98a3c',85,50,11,16]]){c.fillStyle=color;c.fillRect(...r)}
  each(5,i=>line(c,['#3f7fc0','#cf3f38','#7d57ad','#3f9a63','#e9b21f'][i],1.6,62+i*3.3,62,62+i*3.3,86));for(const x of [14,71]){c.fillStyle='#fff6d8';c.beginPath();c.ellipse(x,38,2.2,4,0,0,tau);c.fill();c.fillStyle='#35606b';c.beginPath();c.moveTo(x-5,37);c.lineTo(x+5,37);c.lineTo(x+1,31);c.lineTo(x-1,31);c.fill();line(c,'#35606b',.5,x,32,x,22)}
  each(4,i=>{c.fillStyle=['#9ec7c0','#e7b96a','#b9869a','#8fb0cc'][i];c.fillRect(i*25+.8,1,23.4,20)})
 }))
 box(window5,0xb8703a,0,0,.008,2.84,1.6,.01);const mist5=clear(art(window5,0,-.185,.03,2.72,1.14,steamy(1)),0)
 for(const [x,y,w,h] of [[0,.85,3.1,.12],[0,-.84,3.2,.1],[-1.48,0,.13,1.72],[1.48,0,.13,1.72],[0,.42,2.84,.07],[-.71,.62,.05,.36],[0,.62,.05,.36],[.71,.62,.05,.36]])box(window5,WHITE,x,y,.05,w,h,.13)
 for(const [p,x] of [[facade,-2.5],[rear,-.1]])plate(p,x,3.03,.06,3.4,.42,'FAIRWEATHER')
 {const eave=group(facade,.75,2.62,.5);eave.rotation.x=.42;laid(box(eave,SHINGLE,0,0,0,2,.08,1.1),1);both(s=>{const x=.75+s*.86;rod(facade,GREEN,[x,1.95,.04],[x,2.45,.86],.03);rod(facade,GREEN,[x,2.45,.86],[x,2.7,.04],.026)})
  const h=group(rear,3.45,1.7,0);for(const [x,y,w,q] of [[0,.52,1.24,.12],[0,-.52,1.3,.1],[-.56,0,.12,1],[.56,0,.12,1]])box(h,WHITE,x,y,.03,w,q,.12);box(h,0x2a1b14,0,0,.01,1,.9,.02)}
 const valleyDoor=k.door(rear,ROOM,-.1,.05,{wide:1.2,high:2.02,color:0x35606b,frame:WHITE,by:'valley',when:D=>D.fine,locked:'It is held from the inside.',side:1}),platformDoor=k.door(facade,ROOM,.75,.05,{wide:1.2,high:2.05,color:0x7d4c30,frame:WHITE,by:'platform',y:.16,view:-1.5,side:1,depth:2.6})
 const shutter=own(group(rear,3.45,2.14,.04));each(4,i=>box(shutter,0x35606b,0,-.11-i*.22,0,.98,.21,.05))

 // The platform, the terrace, and what keeps people on them. Until the door to the valley is open there is a high fence on both sides of the house, and one hears more than one sees.
 laid(box(out,0xb0a596,2,.02,5.75,22,.3,2.9),3);box(out,WHITE,2,.1,7.1,22,.16,.16);laid(box(out,0xb5a992,0,-.02,-5.4,19,.12,6.4),3)
 // A fence goes up and down with the ground, one length after the other. Nobody climbs over it, however high the ground beside it is.
 const fence=points=>{
  const posts=points.flatMap(([d,e],i)=>{if(!i)return [[d,e]];const [a,b]=points[i-1],n=max(1,round(hypot(d-a,e-b)/1.8));return each(n,j=>[a+(d-a)*(j+1)/n,b+(e-b)*(j+1)/n])})
  const low=posts.map(([x,z])=>max(0,world.ground(x,z+30)-7)),up=i=>max(low[i]??0,low[i+1]??0);let way=0
  posts.forEach(([x,z],i)=>{
   const q=posts[i+1],top=max(i?up(i-1):0,q?up(i):0),y=low[i];if(q)way=atan2(z-q[1],q[0]-x)
   box(group(out,x,0,z,way),WHITE,0,(top+y)/2+.52,0,.11,top-y+1.26,.11);box(small,WHITE,x,top+1.17,z,.15,.05,.15)
   if(q){const g=group(out,x,up(i),z,way),w=hypot(q[0]-x,q[1]-z);for(const h of [.47,.9])box(g,WHITE,w/2,h,0,w,.09,.05)}
  })}
 fence([[-17,1],[-18.6,3.6],[-24,5.7],[-30.4,6.3]]);fence([[17.6,.9],[17.2,10.6]]);fence([[-17,.9],[-17.3,-8],[-12.9,-8.7]]);fence([[-10.3,-8.9],[-1.2,-9.1]]);fence([[1.2,-9.1],[9.8,-8.9],[16.9,-7.2],[17.6,.9]])
 for(const [a,b] of [[-17,-10.6],[-9,-4.8],[4.8,9],[10.6,17.6]]){const l=b-a,x=(a+b)/2;box(out,tone(GREEN,1.25),x,.92,.9,l,1.72,.06);box(out,WHITE,x,1.82,.9,l+.1,.08,.16);both(s=>{box(out,GREEN,x,.2,.9+s*.05,l,.2,.04);each(round(l/.42),i=>box(small,GREEN,a+.21+i*.42,.95,.9+s*.045,.05,1.62,.04))});each(round(l/2.2)+1,i=>{const X4=a+i*l/round(l/2.2);box(out,WHITE,X4,.95,.9,.14,2,.14);ball(small,WHITE,X4,2,.9,.09)})}
 // The gates in it: as they are for now, and as they are once the door is open.
 const gates5=[0,1].map(on=>{const all=own(group(out));for(const s of [-1,1]){
  const g=can(group(all,s*10.52,0,.9,on?-s*1.9:0),'wood',.012,on?'It is open now. It still says so.':'It is shut. It says so in a friendly way.'),m=-s*.72;box(g,GREEN,m,.94,0,1.42,1.62,.06)
  both(q=>{rod(g,WHITE,[m-.62,.3,q*.04],[m+.62,1.6,q*.04],.03);for(const y of [.24,1.66])box(g,WHITE,m,y,q*.045,1.42,.1,.03);const f=group(g,m,1.2,q*.06,q>0?0:pi);box(f,WHITE,0,0,.01,1.3,.4,.03);art(f,0,0,.03,1.24,.34,c=>{fill(c,'#fbf2da');words(c,['Passengers will kindly','use the waiting room.'],'#24508a')})});ball(g,C.gold,-s*1.32,.95,.07,.04)}
  return all})

 // ── The line: out of the mountain, along the platform, and no further ──
 const line5=group(out,0,0,8),lamps5=[];box(line5,0x8d8478,-9,-.02,0,47,.16,2.2);both(s=>box(line5,C.steel,-9,.13,s*.5,46.6,.09,.07));each(75,i=>box(line5,C.dark,-32+i*.62,.07,0,.2,.07,1.5))
 {const g=group(line5,14.3,0,0);both(s=>{box(g,TRIM,.1,.55,s*.62,.3,1.3,.3);const b=group(g,-.05,.86,s*.5,-pi/2);disk(b,C.navy,0,0,.1,.09,.3);disk(b,C.steel,0,0,.28,.2,.06);rod(g,TRIM,[.1,1,s*.62],[1.1,0,s*.62],.08)});box(g,0xb3392e,.1,.86,0,.24,.34,1.7);each(3,i=>{box(g,WHITE,-.03,.86,(i-1)*.56,.02,.3,.2).rotation.x=.4});cyl(g,C.navy,.1,1.2,0,.03,.4);for(const y of [1.33,1.69])box(g,C.navy,.1,y,0,.26,.05,.26);cyl(g,C.navy,.1,1.76,0,.05,.1,.15,4);lamps5.push(lit(cyl(g,0,.1,1.5,0,.09,.3,.09,12),0xff8a5a))}
 {// Two sides of cut stone, an arch over them, and the dark.
  const g=group(line5,-31.6,0,0,pi/2),S=0x9c9284;both(s=>{laid(box(g,S,s*1.95,1.6,-.6,1.1,3.6,1.8),3);laid(box(g,tone(S,.9),s*2.9,1.2,-1,1,2.8,1.6),3)});each(9,i=>{const a=(i-4)*pi/9.4,b=box(g,tone(S,1.06-.1*(i%2)),1.72*sin(a),2.25+1.72*cos(a),-.5,.62,.62,1.9);b.rotation.z=-a});laid(box(g,S,0,4.45,-.7,4.9,.7,1.7),3);box(g,tone(S,1.1),0,4.85,-.6,5.3,.18,2);lit(box(g,0,0,1.9,-1.3,3,3.9,.1),0x14100f);plate(g,0,4.45,.2,1.44,.3,'BARN  1 h')}

 // ── The evening train: Wren and three carriages, in one piece ──
 const train5=own(group(line5,0,.105,0)),wren=can(group(train5,11.4,.07,0),'horn',.004,['Wren. She is getting her breath back.','She has never been this far. Nobody told her, so she did not worry.']),axles=[]
 {const g=wren,N=C.navy,G=C.gold,lie=(c,x,r,l)=>{cyl(g,c,x,.92,0,r,l,r,24).rotation.z=pi/2};for(const a of [[C.teal,.35,.46,2.1],[G,-.44,.475,.05],[G,.12,.47,.035],[G,.68,.47,.035],[N,1.2,.48,.5],[G,.96,.49,.04]])lie(...a)
  box(g,N,0,.42,0,3.3,.16,.96);box(g,G,0,.51,0,3.32,.025,.98);box(g,C.teal,-1.12,1.02,0,1,1.2,1);box(g,N,-1.12,1.66,0,1.2,.06,1.2);vault(g,N,-1.12,1.68,0,1.24,.17,1.18)
  const f=group(g,1.45,.92,0,pi/2);disk(f,N,0,0,0,.44,.05);hoop(f,G,0,0,.02,.36,.02,tau,30);disk(f,G,0,0,.05,.07,.05);disk(f,G,0,.62,-.1,.15,.2);lamps5.push(lit(disk(f,0,0,.62,.01,.12,.03),0xfff0c0));box(f,C.red,0,-.5,.15,1.24,.2,.08);both(s=>{disk(f,N,s*.42,-.5,.24,.05,.14);disk(f,C.steel,s*.42,-.5,.32,.11,.03)});each(7,i=>rod(f,N,[(i-3)*.17,-.6,.16],[(i-3)*.13,-.78,.4],.018))
  for(const [c,x,y,a,h,b] of [[N,1.18,1.42,.13,.12,.17],[N,1.18,1.68,.115,.5,.1],[C.copper,1.18,1.92,.2,.1,.13],[C.copper,1.18,1.98,.17,.03,.2],[G,.4,1.42,.16,.12,.2],[G,.4,1.52,.16,.12,.16],[G,-.3,1.46,.03,.18,.05],[G,-.3,1.57,.055,.06,.03]])cyl(g,c,x,y,0,a,h,b,16);ball(g,G,.4,1.58,0,.16,.12)
  both(s=>{rod(g,G,[-.6,1.16,s*.44],[1.4,1.16,s*.44],.018);rod(g,C.steel,[-.56,.24,s*.62],[1.02,.24,s*.62],.03);const f=group(g,-1.12,0,s*.5,s>0?0:pi);panel(f,C.teal,0,.72,-.012,.86,.36);box(f,C.wood,0,1.32,.005,.6,.46,.03);box(f,C.light,0,1.32,.015,.48,.34,.02);for(const y of [.955,1.6])box(f,G,0,y,.01,1.02,.03,.04);const name5=group(g,.28,.98,s*.475,s>0?0:pi);box(name5,G,0,0,0,.94,.3,.03);art(name5,0,0,.02,.88,.25,c=>{fill(c,'#1c2f4a');words(c,['WREN'],'#ffe2a0')})})
  for(const x of [-.47,.23,.93]){const a=own(group(g,x,.29,0));both(s=>wheel(a,0,0,s*.53,.29,C.red));axles.push(a)}}
 const cars5=can(group(train5),'glass',.001,['You have just got out of there. It was warm.','It will wait. It has nowhere else to be.']);each(3,j=>car(cars5,6.85-j*4.15,1))
 lamps5.push(lit(facets(train5,0,each(3,j=>each(4,i=>[-1,1].map(s=>{const x=6.85-j*4.15+(i-1.5)*.92,a=x-s*.33,b=x+s*.33,z=s*.7615;return quad([a,1.02,z],[b,1.02,z],[b,1.7,z],[a,1.7,z])}))).flat(3).reduce((l,v,i)=>(i%3?l.at(-1).push(v):l.push([v]),l),[])),0xffcf7e),lit(disk(group(train5,-3.62,1.6,0,-pi/2),0,0,0,0,.09,.04),0xff6a4a))
 // The way in, on the side of the platform, in the last of them.
 const hatch5=group(train5,-.99,0,-.76,pi),slide=own(group(hatch5,0,.52,.07));for(const [x,y,w,h,z] of [[-.49,1.3,.1,1.64,.05],[.49,1.3,.1,1.64,.05],[0,2.14,1.1,.1,.05],[0,.46,1.1,.12,.14]])box(hatch5,C.navy,x,y,z,w,h,.12);box(hatch5,C.gold,0,2.2,.07,1.14,.05,.14)
 clear(art(hatch5,0,1.28,.02,.9,1.56,c=>{const l=c.createLinearGradient(0,0,0,100);l.addColorStop(0,'#ffe3a0');l.addColorStop(1,'#b86a35');c.fillStyle=l;c.fillRect(0,0,100,100);c.fillStyle='#8a4a2c';c.fillRect(0,62,30,38);c.fillRect(70,62,30,38);c.fillStyle='#d9694a';c.fillRect(0,50,24,14);c.fillRect(76,50,24,14);c.fillStyle='#fff8e0';c.beginPath();c.ellipse(50,14,7,4,0,0,tau);c.fill()}))
 box(slide,C.teal,0,.76,0,.9,1.52,.05);box(slide,C.light,0,1.08,.03,.56,.6,.02);box(slide,C.gold,0,.76,.03,.6,.04,.03);ball(slide,C.gold,.34,.62,.06,.04)
 // For whoever needs it again: `put(x)` moves it along the line, 0 is at the platform and the mountain is at -47. `open(t)` slides the last door.
 const train={root:train5,x:0,put(x){train.x=train5.position.x=x;for(const a of axles)a.rotation.z=-x/.29},open(t){slide.position.x=-.86*t},door:new V(-.99,7.2,37.1)};who.train=train

 // ── What stands about on the platform ──
 const put5=(x,z,a,sound,turn,said,name)=>can(group(small,x,z>4?.17:.04,z,a,name),sound,turn,said)
 const lamp5=(x,z)=>{const g=group(small,x,z>4?.17:.04,z);mast(g,2.5);lamps5.push(lit(box(g,0,0,2.68,0,.24,.3,.24),0xffe0a0))};for(const [x,z] of [[-8.5,4.7],[7.6,6.6],[-6.4,-8.3],[6.4,-8.3]])lamp5(x,z)
 // A clock with a face on either side, which stopped with the one in the room.
 const clock5=can(group(small,4.35,2.86,5.1),'cogs',.02,['Five past seven. Both sides agree.','It is the same time in there.']);both(s=>{dial(clock5,s*.03,0,0,.32,1).g.rotation.y=s*pi/2});rod(clock5,C.navy,[0,.34,0],[0,.55,0],.02);rod(clock5,C.navy,[0,.55,.1],[0,.55,-.95],.026);tube(clock5,C.navy,[[0,.05,-.9],[0,.2,-.6],[0,.5,-.35]],.016)
 const rest=(g,x,front,room)=>Object.assign(g.userData.poke,{close:1.6,front,name:'Bench',sit:()=>{const p=g.localToWorld(new V(x,.47,.02));return [p.x,p.y,p.z,g.rotation.y,-.06,room]}})
 const bench5=put5(3.35,4.72,0,'wood',0,'');bench(bench5,1.9);rest(bench5,-.35,pi,.75);const nap=group(small,3.6,.17,4.75,0,'nap')
 const bench6=put5(-4.3,-7.75,pi,'wood',0,'');bench(bench6,1.9);rest(bench6,-.35,pi,.75)
 const trolley=put5(-6.6,5,.35,'wood',.02,['Three suitcases. They have been about to leave for seven years.','The brown one is ticking. No. That is the wood.']);{const g=trolley;both(s=>{wheel(g,s*.42,.16,.26,.16,C.steel);wheel(g,s*.42,.16,-.26,.16,C.steel)});box(g,C.wood,0,.33,0,1.3,.07,.62);both(s=>rod(g,C.navy,[-.62,.35,s*.24],[-.74,1.15,s*.24],.022));rod(g,C.navy,[-.74,1.15,-.26],[-.74,1.15,.26],.024);suitcase(g,0x8a5230,-.15,.37,0,.78,.42,.4);suitcase(g,0x3f6a8a,-.05,.79,.02,.62,.32,.34);suitcase(g,0xb3553f,.44,.37,.04,.2,.5,.36,1)}
 const rack5=put5(1.95,4.62,0,'paper',.02,['Fairweather. Four seasons a week.','It says the same on the back.']);{const g=rack5;both(s=>box(g,C.wood,s*.36,.7,0,.05,1.4,.24));each(3,i=>{box(g,C.wood,0,.3+i*.32,.02,.72,.04,.2);box(g,C.wood,0,.42+i*.32,.1,.72,.05,.02);each(4,j=>{const m=box(g,[0x5f93b5,0xf4f7fb,0x8fb85a,0xf2b035][(i+j)%4],-.255+j*.17,.47+i*.32,.05,.14,.24,.012);m.rotation.x=-.12})});plate(g,0,1.5,.02,.82,.26,'Fairweather.','Four seasons a week.')}
 const bell5=can(group(small,-.42,2.45,4.42),'bell',.16,['It is for departures. It is a little out of practice.','Nobody leaves.']);bell(bell5,C.gold,0,0,0,.11);rod(small,C.navy,[-.42,2.47,4.2],[-.42,2.47,4.46],.02);cyl(bell5,0xd8cba8,0,-.42,0,.012,.5)
 const churns=put5(6.1,4.95,.2,'metal',.02,['Milk for Barn. It will be cheese by now.','The third one is empty. So were the others.']);for(const [x,z] of [[-.34,.05],[.02,-.12],[.32,.12]])for(const [y,a,h,b] of [[.24,.15,.48,.15],[.52,.09,.1,.15],[.6,.09,.08],[.66,.11,.04]])cyl(churns,C.steel,x,y,z,a,h,b,16)
 // The two of them wrote signs for everything.
 const pair=(x,z,a,first,second,said)=>{const g=put5(x,z,a,'wood',.01,said);both(s=>box(g,WHITE,s*.62,1.05,0,.09,2.1,.09));una(g,0,1.86,.03,1.5,.32,first);const h=group(g,.03,1.46,.03);h.rotation.z=-.02;ivo(h,0,0,0,1.42,.26,second)}
 pair(8.6,4.95,-pi/2,'NO FORECAST, NO TRAIN.','There is always a forecast.','They do not agree. One gets used to it.');pair(2.15,-8.75,0,'MIND THE EDGE.','It is only down.','Both of them are right.')
 // A crane that gives engines something to drink, and answers to whatever it is given.
 const crane=put5(10.3,6.5,0,'metal',.004,['For thirsty engines. Wren says no, thank you.','It drips. It has done that all along.'],'crane'),arm5=own(group(crane,0,2.5,0)),jet=lit(cyl(arm5,0,1.42,-1.18,0,.03,1.5,.05,10),0x9fd0ee),icicle5=own(cyl(arm5,0xdff1f8,1.42,-.86,0,.06,.8,.006,8)),snow5=own(ball(arm5,0xf6fbfd,.7,.1,0,.75,.06,.11))
 {const g=crane,R=0x9a3b30;cyl(g,R,0,.1,0,.24,.2,.28,16);cyl(g,R,0,1.3,0,.1,2.4,.12,16);for(const y of [.24,1.2,2.4])cyl(g,C.gold,0,y,0,.14,.05);wheel(g,0,1.1,.2,.17,C.navy);rod(arm5,R,[0,.02,0],[1.42,.02,0],.07);rod(arm5,C.navy,[0,.5,0],[1.1,.06,0],.018);cyl(arm5,R,0,.2,0,.09,.5,.1,14);ball(arm5,C.gold,0,.48,0,.07);cyl(arm5,0x4a3428,1.42,-.24,0,.07,.5,.06,12);cyl(arm5,C.gold,1.42,-.48,0,.075,.05)}
 // Under the window something is meant to flower.
 const bed=can(group(small,-2.5,.86,4.46),'leaf',.02,D=>buds.userData.wet?'They were only waiting to be asked.':'They have given up in a tidy row.'),buds=own(group(bed));box(bed,GREEN,0,-.1,0,2.9,.22,.26);box(bed,0x3a2618,0,.012,0,2.82,.01,.2);each(13,i=>{const x=(i-6)*.215,l=.16+.05*sin(i*3);rod(buds,0x5f8f52,[x,0,0],[x+.02,l,.03],.012);ball(buds,0x6f9f5a,x-.03,.05,.02,.07,.03,.05);ball(buds,[0xd8473c,0xf0b02c,0xe88aa0][i%3],x+.02,l+.02,.03,.055,.045,.055)})
 const broom=can(group(small,-1.05+2.5,.17,4.4,.2),'wood',.03,'Somebody swept before they went.');broom.rotation.z=-.1;rod(broom,0xb98a5a,[0,.2,0],[0,1.35,0],.014);box(broom,0xd9b25a,0,.12,0,.3,.24,.08)

 // ── The terrace, and what one can see from there ──
 const scope=group(small,-1.95,.04,-8.35,0,'scope');{const g=scope;cyl(g,GREEN,0,.05,0,.26,.1,.3,18);cyl(g,GREEN,0,.62,0,.07,1.1,.1,14);cyl(g,C.gold,0,1.16,0,.1,.06);box(g,GREEN,0,1.3,0,.2,.24,.22);box(g,C.gold,0,1.3,.112,.12,.1,.012);box(g,C.dark,0,1.31,.12,.012,.055,.01);const t=group(g,0,1.5,0);t.rotation.x=-.06;for(const [z,r,l,c] of [[0,.1,.62,GREEN],[-.38,.125,.24,GREEN],[-.5,.135,.04,C.gold],[.32,.105,.04,C.gold],[.4,.06,.14,C.dark]])cyl(t,c,0,0,z,r,l,r,16).rotation.x=pi/2;box(g,C.wood,0,.13,.5,.5,.22,.34)}
 const poster=can(group(small,-7.2,1.05,.97),'paper',.01,['Four seasons a week. It does not say on which days.','The corner has come loose. The rest believes in it.']);art(poster,0,0,.01,.95,1.3,c=>{fill(c,'#fbf0d3');[['#7f9db3','#5d7f98'],['#dfeaf0','#ffffff'],['#b9d3c4','#8fb48a'],['#8fd0e0','#f4cf6a']].forEach(([a,b],i)=>{const x=i%2*46+5,y=(i>>1)*36+6;c.fillStyle=a;c.fillRect(x,y,44,34);c.fillStyle=b;c.beginPath();c.ellipse(x+22,y+34,22,12,0,pi,tau);c.fill();if(i===0)each(9,j=>line(c,'#dfeaf2',.8,x+6+j*4,y+4+j*5%12,x+4+j*4,y+11+j*5%12));if(i===1)each(12,j=>dot(c,x+4+j*7%38,y+4+j*11%22,1.1,'#ffffff'));if(i===2)each(3,j=>{c.strokeStyle='#ffffff';c.lineWidth=1.2;c.beginPath();c.moveTo(x+4,y+8+j*6);c.bezierCurveTo(x+16,y+2+j*6,x+24,y+14+j*6,x+38,y+7+j*6);c.stroke()});if(i===3)dot(c,x+32,y+9,5,'#ffd34d')});label(c,'FAIRWEATHER',50,83,11,'#24508a');label(c,'Four seasons a week.',50,93,8,'#a03b2c')},false)
 const flue=group(out,-3.3,7.5,.5,0,'flue')

 // ── What moves out there ──
 let mood='',hiss=0,pace5=0
 const berth=[-2.6,35.9,2.04,7.16],landing=[...world.stops[0]],arrive=D=>{world.stops[0]=D.fine?landing:berth},steam=each(8,()=>own(wisp(out,0xf4f4f2,0,0,0,1,.7))),smoke=each(3,()=>own(wisp(out,0xe9e4dc,0,0,0,1,.6)))
 const night=[[.75,2.2,5.7],[-7.9,2.7,5],[7.4,2.7,6.2]].map(([x,y,z])=>{const l=new T.PointLight(0xffb060,0,8);out.add(l);l.position.set(x,y,z);return l})
 // What Mica has brought. It is only seen while the story is about it.
 const note=own(group(out,-2.3,.78,6.6,1.5));note.rotation.set(-.25,1.45,.12);box(note,0xfaf0d4,0,0,0,.36,.23,.008);front()(note,.35,.22);
 for(const m of lamps5)m.userData.base=m.material.color.clone();arrive(k.D)
 const plume=(list,t,x,y,z,size,back=0)=>list.forEach((m,i)=>{const a=(t+i/list.length)%1;m.visible=size>0&&!!t;m.position.set(x+(.7-back)*a,y+2.1*size*a,z+.2*sin(i*2.6)*a);m.scale.setScalar(size*(.18+.62*a)*(1-a*a*a)+.001)})
 let before=0,slow=()=>1
 function paintOut(ease,now,s){
  const {D,pieces,still,show}=s,t=still?0:now/1000,near=s.far<46||show,f=pieces.fine||fine.start(),dusk=!D.late
  small.visible=near;if(s.room===STATION&&mood!==(dusk?'evening':''))world.weather(mood=dusk?'evening':'',true)
  for(const l of night)l.intensity=dusk&&near?5:0;for(const m of lamps5)m.material.color.copy(m.userData.base).multiplyScalar(dusk?1:.86);{const v=dusk?1.05:f[2]?.96:.62;light5.material.color.setRGB(v,v,v)};mist5.visible=!!f[4];mist5.material.opacity=1
  if(!show)train.open(D.late?0:1);shutter.rotation.x=ease(shutter.rotation.x,f[3]===2?-1.2:0,slow(10.5));valleyDoor.rest=D.fine?2:0;platformDoor.rest=D.late?0:.62;note.visible=s.look==='card';gates5.forEach((g,i)=>{g.visible=!!i===!!D.fine})
  // Wren breathes, and whoever keeps the stove going can see it from the valley.
  if(near){plume(steam,t*(pace5?.8:.3),train.x+12.58,2.2,8,(pace5?1.1:.55)+hiss,pace5);if(!still)s.stir?.()}else for(const m of steam)m.visible=false
  plume(smoke,t*.16,-3.3,7.6,.5,f[2]?.9:0);buds.scale.y=ease(buds.scale.y,buds.userData.wet?1.25:.5,slow(3.7));hiss=0
  for(const m of moods)if(m.jar>=0&&m.where===STATION){const t=(now-m.since)/1000;m.f(m.jar,t);if(t>9)m.jar=-1;else s.again()}
  last=s
 }
 const rainOut=(id,jar,p)=>{const m=nearest(p);if(m){m.jar=jar;m.since=performance.now()}}
 {const F=(o,near,...f)=>feels(o,near,both2(...f),STATION);jet.visible=icicle5.visible=snow5.visible=false
  F(crane,2,(jar,t)=>{jet.visible=jar===RAIN&&t<4;icicle5.visible=jar===SNOW&&t<8.5;icicle5.scale.y=soft(0,1.6,t)*(1-soft(6.5,8.5,t))+.01;snow5.visible=jar===SNOW&&t<7;arm5.rotation.y=jar===WIND?-1.5*sin(clamp(t/7)*pi)-.12*sin(t*4)*clamp(1-t/7):0})
  F(wren,2.2,(jar,t)=>{if(jar===RAIN||jar===SNOW)hiss=1.6*(1-soft(1.5,4,t));wren.rotation.z=jar===WIND&&t<2?.006*sin(t*22)*(1-t/2):0})
  F(bed,1.3,rattles(buds,.03),whitens(bed,0,.1,0,2.4,.22),jar=>{if(jar===RAIN)buds.userData.wet=true});F(bench5,1,whitens(bench5,0,.5,0,1.7,.4),rattles(bench5,.01));F(bench6,1,whitens(bench6,0,.5,0,1.7,.4),rattles(bench6,.01));F(trolley,.9,whitens(trolley,-.1,1.12,0,.7,.4),rattles(trolley,.02))
  F(churns,.7,whitens(churns,0,.7,0,.8,.3),rattles(churns,.05,16));F(bell5,.7,rattles(bell5,.5,8));F(clock5,.7,rattles(clock5,.12,5),whitens(clock5,0,.36,0,.3,.24));F(rack5,.8,rattles(rack5,.05,15),whitens(rack5,0,1.66,.02,.7,.12));F(poster,.8,rattles(poster,.04,14));F(broom,.5,(jar,t)=>{broom.rotation.z=-.1-(jar===WIND?1.35*soft(0,.5,t)*(1-soft(6,7,t)):0)});F(scope,.8,whitens(scope,0,1.62,-.1,.2,.8),rattles(scope,.03))}

 // ── Films out there ──
 // A flight that goes on without a stop: `[when, eye, aim, lens]`, counted from the middle of the place.
 const sweep=list=>{const v=list.map(([,[a,b,c],[d,e,f],l=50])=>[a,b+7,c+30,d,e+7,f+30,l]),at=list.map(a=>a[0]),n=list.length-1,slope=(i,j)=>i&&i<n?(v[i+1][j]-v[i-1][j])/(at[i+1]-at[i-1]):0
  return t=>{let i=0;while(i<n-1&&t>at[i+1])i++;const h=at[i+1]-at[i],u=clamp((t-at[i])/h),a=u*u*u,b=u*u,q=v[0].map((_,j)=>(2*a-3*b+1)*v[i][j]+(a-2*b+u)*h*slope(i,j)+(3*b-2*a)*v[i+1][j]+(a-b)*h*slope(i+1,j));return shot(q.slice(0,3),q.slice(3,6),q[6])}}
 // The picture one has from behind Pip, or through Pip's eyes, to end on.
 const behind=()=>{const {x,y,z}=pip.head,eye=last.eye,l=eye?tall()?78:66:tall()?64:54;return [x,y,z,pip.az,pip.pitch,2*(eye?.01:pip.near)*tan(l*pi/360),l]}
 const home5=(a,u)=>{const b=behind();b[3]=a[3]+atan2(sin(b[3]-a[3]),cos(b[3]-a[3]));return a.map((v,i)=>mix(v,b[i],u))}
 const films0=(id,{beep,title,score})=>{
  if(id==='opening'){
   // Out of the mountain, past the end of the platform, and slowly up to the buffers.
   const cuts=[[0,sweep([[0,[-21,1.5,5.2],[-31,2.4,8],46],[.16,[-20.6,1.7,5],[-29.6,2,8],48],[.36,[-19,2.2,4.6],[-15,1.6,8.2],58]])],[.36,sweep([[.36,[-13,6.4,11.6],[-8,1.4,7.8],54],[.64,[-9,4.6,11.2],[3,1.2,6.6],52]])],[.64,sweep([[.64,[4.7,1.5,5.9],[12.6,1.2,8],52],[.87,[-3.4,1.8,6],[6,1.4,6.8],52]])],[.87,sweep([[.87,[1.5,1.5,5.1],[-.9,1.25,7.2],44],[1,[2.1,1.5,5.4],[-1.1,1.2,7.1],46]])]]
   let puff=0;const hear=score([[.1,()=>{beep(587,.5,0,.05);beep(740,.5,0,.04)}],[.8,()=>beep(1760,.9,0,.012)],[.91,()=>{beep(150,.2,0,.07);beep(220,.12,.05,.04)}],[.94,()=>beep(262,.4,0,.03)]])
   return {time:15000,fly:t=>cuts.findLast(c=>t>=c[0])[1](t),draw(t){
    const go=clamp((t-.06)/.86),x=-47*(1-go)**1.9,pal=out.parent.getObjectByName('pal');
    // Nobody has got off yet. Until the train stands, Pip and Mica wait in the dark of the tunnel.
    pip.at.set(t<1?-36:berth[0],7.17,t<1?38:berth[1]);pal?.position.copy(pip.at);pace5=t<1&&t<.9?3.2*(1-go):0;train.put(t<1?x:0);train.open(soft(.93,.99,t));hear(t);const n=round(x/(1.1+1.4*(1-go)));if(n!==puff&&t<.9){puff=n;beep(92+n%2*14,.08,0,.05);beep(330,.03,.02,.012)}
   }}
  }
  if(id==='fairweather'){
   const path=sweep([[0,[-.1,1.62,-2.5],[-.1,1.5,-9],62],[.13,[-.1,2.1,-5.6],[-1.5,1,-16],58],[.27,[-1,4.4,-11],[-24,-3.4,-29],54],[.42,[-1.6,7.2,-14.5],[-27,1.5,-76],50],[.56,[0,8.6,-16],[6,-2,-60],50],[.68,[1.4,8.6,-15.5],[30,4.5,-80],50],[.8,[1,7.6,-12],[40,-3,-34],54],[.93,[.3,7.4,-2],[3,-4.6,-44],58],[1,[0,7.6,.5],[1,-4.6,-46],58]]),hear=score([[0,()=>beep(196,1.6,0,.04)],[.12,()=>beep(294,1.6,0,.04)],...[392,494,587,740,880].map((v,i)=>[.26+i*.13,()=>beep(v,2.2,0,.045)]),[.74,()=>{for(const [i,v] of [392,587,784,988].entries())beep(v,2.4,i*.12,.05)}]])
   return {time:16000,fly:t=>{const u=soft(.9,1,t);return u?home5(path(t),u):path(t)},draw(t){hear(t);title(t>.72&&t<.97)}}
  }
 }

 k.batch(T,[out,shell,west,north,south,east,room],[])
 return {
  spots:[[engine,'late',0,1.2,0],[rack,'stand',0,1.3,0],[chalet,'fine',0,1.1,0],[book,'ledger',0,.25,0],[pane,'pane',0,.4,.1],[latch,'signs',.1,2.75,0],[scope,'scope',0,1.5,0]],
  targets:{late:[engine,0,.45,.2,-pi/2,.1,1.5],stand:[rack,0,.7,0,0,.1,1.9],fine:[chalet,.38,.5,.1,0,0,1.9],ledger:[book,0,.12,0,-pi/2,.72,.95],pane:[pane,0,-.12,0,pi,0,2.7],signs:[latch,.35,2.3,0,0,0,2.6],scope:[scope,0,1.2,0,0,.1,2.2],nap:[nap,0,.2,0,0,.2,1.6],flue:[flue,0,0,0,0,.1,2.4]},
  machines:{late:[counter,.95,1,.2,-pi/2,.06,1.95,1.25],stand:[rack,-.04,.65,0,0,.12,1.42,2.14]},
  drags:{late:{carry:i=>i===1&&card},stand:{carry:(i,a)=>holders[a[i%5]].g}},
  looks:{samples:[samples,0,.5,0,-pi/2,.12,1.1,1.2],yellow:[rack,0,1.05,0,0,.1,1.7],arrival:[out,-2.2,1.35,6,1.46,.08,3.7,0,.05],card:[out,-2.5,.9,6.4,1.42,.1,1.9,0,.05],far0:[out,-36,-3.6,-26,1.1,.16,17],far1:[out,-31,5.4,-80,.42,.05,20],far2:[out,31,9,-88,-.33,.05,20],far3:[out,38,-3,-24,-1.19,.16,17]},
  tales:{scope:sights},
  gates:[],film,
  operate(id,i,a,api){
   const {D,pieces,jar,drag,tone:beep,solve,say}=api
   // A card that is carried goes in where it is let go of.
   if(id==='late')return drag&&i?undefined:late.tap(a)
   if(id==='stand'){
    const r=stand.tap(a,drag?i%5:i,api);if(typeof r==='string'){halfway=performance.now();beep(170,.18,.25,.08);beep(130,.2,.75,.06)}
    // The door wants both hooks up, and either of them can come first.
    if(r===true&&pieces.fine&&reading(pieces.fine)===4)solve('fine');return r
   }
   const [on,,burning,hatchWas,steamed]=a,r=fine.tap(a,i,api)
   if(on!==a[0]){beep(620,.07,0,.05);beep(930,.09,.05,.03)}if(burning<a[2])for(const n of [0,1,2])beep(90+n*40,.16,n*.07,.06);if(burning>a[2])beep(1500,.5,0,.02);if(hatchWas!==a[3])beep(a[3]===2?330:a[3]?700:1100,.2,0,.05)
   if(jar>=0&&i===0)wetAt=[-2.4,.35]
   // Whoever stands at the stove has the window behind them. It should not go grey unseen, but whoever is busy by then keeps their view.
   if(!steamed&&a[4]&&!pane.userData.seen){pane.userData.seen=true;k.soon(1500,quiet=>{if(last.room===ROOM&&!last.view){if(quiet)pip.face(...pane.getWorldPosition(new V).toArray().filter((_,j)=>j!==1),1.6);say('The window goes grey, from the bottom up.')}})}
   return r===true&&!D.stand?'It is fine in here. The lower hook waits for the upper one.':r
  },
  // `slow(n)` goes by time, so that a slow picture does not make a slow plant.
  paint(ease,now,s){const gone=min(.22,max(.012,(now-before)/1000));before=now;slow=n=>1-Math.exp(-gone*n);hand=s.jar;here=s.room;arrive(s.D);if(s.room===ROOM)paintRoom(ease,now,s);else paintOut(ease,now,s)},
  busy:(v,D,rest)=>!rest,
  rain(id,jar,p){
   if(here!==ROOM)return rainOut(id,jar,p)
   if(id==='fine'&&p.y<1.3)wetAt=[max(-3,min(2.6,p.x)),max(-2.2,min(2.8,p.z))]
   // Wind goes round the whole room, whatever it was meant for.
   const hit=jar===WIND&&id==='fine'?moods.filter(m=>m.where===ROOM):rules[id]?[]:[nearest(p)];for(const m of hit)if(m){m.jar=jar;m.since=performance.now()}
  }
 }
}
