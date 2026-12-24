// Mica's lost post. The bag came open in the storm, and six letters blew all over the island. No name was safe on an
// envelope in Bellweather, so each one only says what the house looks like. Nothing in the story waits for them.
import {can} from './rooms.js'
import {tints as C} from './kit.js'
const {sin,hypot,PI:pi}=Math

// Which house it is for, what it says on the front, what the door answers when it comes, and what it says from then on.
export const letters=[
 [1,'The tall pink house with the dark shutters. It is about the piano.','“The piano,” says the door. “They want to know if it survived.” Somebody plays four notes. It survived, mostly.','“Requests?” says the door. “We only know the one.”'],
 [4,'The blue house. You know which one. Nobody else had any blue left.','“My brother,” says the door. “He borrowed the ladder seven years ago. He says he is nearly finished with it.”','“Still nearly,” says the door.'],
 [7,'The house with the red shutters. Your cat is at ours again.','“We do not have a cat,” says the door. There is a long pause. “We could have a cat.”','“It has decided to live here,” says the door. “Nobody asked us.”'],
 [5,'The house like a flowerpot, with the blue roof. How many trains today?',D=>D.name?'“Two,” says the door. “Two! Write back at once.”':'“One,” says the door. “Write back and say one.”',D=>D.name?'“Two again,” says the door. “I have bought a second pencil.”':'“Still one,” says the door.'],
 [2,'The little green house with the brown roof. No hurry. We know you are away.',D=>D.ropes?'“Another one,” says the door. “Put it on the pile. It is quite a pile.”':'Nobody answers. It goes through the slot and lands on something soft. That will be the others.',D=>D.ropes?'“I am reading them in order,” says the door. “I am up to the second week.”':'Nobody answers. It is still on the pile.'],
 [8,'The yellow house with the dark blue door. I know you can hear me knocking.','“I could hear you,” says the door. “I was being shy.”','“I heard you coming,” says the door.']
]
// What each house says to a knock: on the long Thursday, from Friday on, and once the boat has come in.
export const knocks=[
 ['“Is it the post?” says the door. “Leave it on the mat.” There is no mat.','“There is a mat now,” says the door. “It came on Friday.”'],
 ['“We are in the middle of tea,” says the door. “We have been for ages.”'],
 ['Nobody answers. There is a key under the flowerpot, and you are not supposed to know that.',undefined,'“I went away for a week,” says the door. “It was seven years. You should see the post.”'],
 ['“Whatever it is, come back tomorrow,” says the door.','“You came back,” says the door. “I have run out of excuses.”'],
 ['“I would ask you in, but the paint is wet,” says the door. It is not.'],
 ['“Quiet, please,” says the door. “I am counting trains.” You wait. “One,” says the door.','“Two,” says the door. “Two! I had to find another pencil.”'],
 ['“The kettle has just gone on,” says the door. “Come back when it boils.”','“It boiled,” says the door. “On Friday. We all stood round it.”'],
 ['“We are not at home,” says the door.'],
 ['Somebody inside stops moving. You can hear them not moving.'],
 ['“You have come a long way to knock on a door,” says the door.','“Same door,” says the door. “Different day.”'],
 ['“Did you see a boat?” says the door. You say there was no boat. “No,” it says. “It comes on Fridays.”','“Any minute now,” says the door.','“I saw it,” says the door. “I saw the boat.”'],
 ['“I can smell bread,” says the door. “It was yesterday’s bread for seven years.”'],
 ['Rosa’s house. There is a note on the door. It says “I know.”']
]
// Mica counts along for as long as they fly with Pip. The last two lie over the river.
export const counts=['“That is mine,” says Mica. “I had six. Then I had weather.”','“Two,” says Mica. “I am not counting.”','“Three,” says Mica. “I may be counting.”','“Four,” says Mica. “The other two went over the river. I watched them go.”']

const of=(D,x)=>typeof x==='function'?x(D):x
export const heard=(D,[a,b=a,c=b])=>D.ropes?c:D.name?b:a

export function post(k,world,{D,state,fronts,pip,pal,bird,say,panel,save,tone,redraw,idle}){
 const {T,group,scene,box,cyl,ball,batch}=k,{ground}=world,{porches,herd,wool,swing,benches,poles,form}=world.town,V=T.Vector3
 const mail=state.post??={};for(const i in mail)if(mail[i]!==1&&(mail[i]!==2||i==='cap'))delete mail[i]
 const all=n=>letters.filter((_,i)=>mail[i]===n).length,paper=new T.MeshLambertMaterial({vertexColors:true})

 // ── The letters ──
 const front=(p,x,y,z,tip=0)=>{const g=group(p,x,y,z);g.rotation.x=tip;box(g,0xfbf1d8,0,0,0,.44,.31,.03);box(g,C.red,.15,.085,.018,.08,.09,.01);for(const [y,w] of [[.03,.16],[-.03,.2],[-.09,.12]])box(g,0x6b7480,-.1+w/2-.1,y,.018,w,.014,.008);box(g,C.gold,0,0,-.018,.09,.09,.01)}
 const plain=form(g=>front(g,0,0,0)),chewed=form(g=>front(g,.05,.8,.98,-.15))
 const near=g=>{const c=g.getWorldPosition(new V);return hypot(c.x-pip.at.x,c.z-pip.at.z)<2.1}
 const found=[
  [scene,-25.42,ground(-25.6,17.2)+.17,17.02,2.5,-.3],                       // against the lamp post by the garden
  [herd[4],0,.95,.8],                                                      // sheep number five has it
  [benches[0],0,.65,-.17,0,-.3],                                            // on the bench on the hill
  [scene,poles[0][0]+.12,poles[0][1]+.95,poles[0][2]+.08,1,0],             // on a telegraph pole
  [swing,0,-2.34,0,pi/2,-.2],                                              // on Rosa's swing
  [scene,-42.12,ground(-42,-27)+.66,-26.9,-.88,0]                          // on a fence, in full view of the gate that is bolted
 ].map(([p,x=0,y=0,z=0,turn=0,tip=0],i)=>{
  const g=can(group(p,x,y,z,turn),'paper',.12,()=>take(i));g.userData.own=true;Object.assign(g.userData.poke,{name:'Letter',close:1.4,first:true})
  // What a sheep holds moves with its head, and that is worked out from where the sheep stands.
  const m=new T.Mesh(i===1?chewed:plain,i===1?wool:paper);m.rotation.x=tip;m.castShadow=true;g.add(m);if(i===1)m.position.set(-x,-y,-z)
  box(g,0,0,0,.05,.8,.7,.4).layers.set(1);fronts.push(g);return g
 })
 function take(i){
  if(!near(found[i]))return 'A letter. You cannot reach it from here.'
  mail[i]=1;save();redraw()
  const n=all(1)+all(2);panel('No name on it',card(letters[i][1]),[['Put it in the bag',()=>{const who=pal.visible?pal:!D.enter&&i===0?bird:null;if(who&&counts[n-1])say(counts[n-1],5200,who)}]])
 }
 const card=text=>'<p class="lost">'+text+'</p>'
 // The bag, and later the clue book, keep them all together.
 function read(){
  const some=letters.filter((_,i)=>mail[i]===1),left=6-all(1)-all(2)
  panel('Mica’s lost post',some.map(l=>card(l[1])).join('')+(all(2)===6?'All six have arrived. You have the cap to show for it.':left?(left>1?left+' are':'One is')+' still out there somewhere.':'There are no more out there.'),[['Close']])
 }

 // ── The doors ──
 let ajar=null,timer=0
 porches.forEach((o,h)=>{
  const {leaf}=o;can(leaf,'knock',0,()=>answer(h));Object.assign(leaf.userData.poke,{name:'Knock',close:2.1,who:leaf});fronts.push(leaf)
 })
 function answer(h){
  const i=letters.findIndex(l=>l[0]===h),came=mail[i]===1;if(came){mail[i]=2;save()}
  const words=mail[i]===2?of(D,letters[i][came?2:3]):heard(D,knocks[h])
  if(i===0&&mail[i]===2)for(const [n,f] of [262,330,388,523].entries())for(const o of [1,2])tone(f*o,.9/o,.9+n*.24,.05/o**2)
  // Whoever answers opens the door a crack for as long as they talk.
  clearTimeout(timer);ajar=null;if(/says the door/.test(words))timer=setTimeout(()=>{ajar=porches[h].leaf;redraw();timer=setTimeout(()=>{ajar=null;redraw()},Math.max(3600,words.length*62))},380)
  redraw();return words
 }
 // A cat sits on the step of the house that did not have one.
 const cat=(()=>{
  const {leaf}=porches[7],g=can(group(leaf.parent,leaf.position.x+1.02,.34,.42,.5),'cloth',.06,'It looks at you as if it had always lived here.'),c=0x4a4348
  ball(g,c,0,.13,0,.13,.15,.17);ball(g,c,0,.3,.08,.1);ball(g,C.cream,0,.13,.13,.07,.09,.05);for(const s of [-1,1]){cyl(g,c,s*.055,.4,.07,0,.08,.035,4);ball(g,C.gold,s*.035,.31,.17,.014)}
  ball(g,c,.1,.05,-.1,.05,.05,.14);batch(T,[g],[]);g.userData.own=true;fronts.push(g);return g
 })()

 // ── Regulation ──
 const cap=group(pip.crown,.015,.46,-.01);cap.rotation.set(-.08,0,-.13);cap.visible=!!mail.cap
 cyl(cap,C.teal,0,.07,0,.13,.1,.17,14);cyl(cap,C.gold,0,.015,0,.172,.04,.172,14);box(cap,C.navy,0,.005,.17,.2,.025,.13);ball(cap,C.gold,0,.06,.155,.028);cap.userData.own=true;batch(T,[cap],[])
 function reward(){
  save();panel('Regulation','Six letters, seven years late. Nobody has complained.<br><br>Mica comes over the roofs with something teal. It is the spare cap. It is a size too small.<br><br>“It is regulation,” says Mica.',[['Put it on',redraw]])
 }
 return {
  letters,found,porches,read,bag:()=>all(1),any:()=>all(1)+all(2),done:()=>all(2)===6,note:()=>all(2)+' of 6 delivered',
  paint(ease,now,still){
   found.forEach((g,i)=>{g.visible=!mail[i];if(!still&&g.visible&&i!==1)g.rotation.z=.05*sin(now*.004+i)*sin(now*.0007+i*2)})
   for(const {leaf} of porches)leaf.rotation.y=ease(leaf.rotation.y,ajar===leaf?.26:0)
   cat.visible=mail[2]===2;cap.visible=!!mail.cap
   // Somebody lights the stove once the post has come.
   world.town.smokes(h=>{const i=letters.findIndex(l=>l[0]===h);return i<0||mail[i]===2&&(i!==4||!!D.ropes)})
   if(all(2)===6&&!mail.cap&&idle()){mail.cap=1;setTimeout(reward)}
  }
 }
}
