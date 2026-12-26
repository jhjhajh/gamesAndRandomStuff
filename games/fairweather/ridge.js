// The windy ridge and the Needle. This file holds words, scenery and how things move. The answers live in ridge-rules.js.
import {talker} from '../common/props.js'
import {tone as shade} from '../common/joinery.js'
import {habits} from './folk.js'
import {stander} from '../common/acting.js'
import {cast} from '../common/figures.js'
import {RAIN,SNOW,WIND,SUN,spots as S,places,slates,LIFT} from './valley.js'
import {flags,kind,turned,up,log,asked,sense,sent,seen,terrace,flames,calm,signal,reply,lee,needle,bunting} from './ridge-rules.js'

const RIDGE=6,NEEDLE=7,MEADOW=9,rules={signal,reply,lee,needle,bunting}
const {PI:pi,sin,cos,min,max,abs,hypot,atan2,round}=Math
const count=(n,f)=>Array.from({length:n},(_,i)=>f(i)),clamp=v=>min(1,max(0,v)),mix=(a,b,t)=>a+(b-a)*t,soft=t=>{t=clamp(t);return t*t*(3-2*t)}

export const ids=['signal','reply','lee','needle','bunting']
export const after={signal:['fine'],reply:['signal'],lee:['reply'],needle:['lee'],bunting:['needle']}
export const afield=['needle','bunting'],distant=['needle']
export const takes={needle:[RAIN,SNOW,WIND,SUN],bunting:[RAIN,SNOW,WIND,SUN]}
export const rooms=[
 {name:'The windy ridge',needs:'fine',locked:'“Not without an umbrella,” says the sign. Somebody has underlined it.',arrive:[
  ['The windy ridge','<p>Everything up here is tied to something. The hut is tied to the hill, and the woman is tied to the hut.</p><p><i>“You’ll have to shou!” she says.</i> The wind takes the ends off things.</p>','Look around',{look:'her'}]
 ]},
 {name:'The Needle',needs:'fine',from:RIDGE,arrive:[
  ['The Needle','<p>There is room for three up here, if two of them like each other.</p><p>From this side the Weather House has windows. Two of its curtains have moved.</p>','Look up',{look:'house'}]
 ]}
]
export const roads=[]
export const locations={signal:RIDGE,reply:RIDGE,lee:RIDGE,needle:RIDGE,bunting:RIDGE}
export const foundAt={log:RIDGE,rule:RIDGE,telescope:RIDGE,gusts:RIDGE,signeDiary:RIDGE,signe:RIDGE}
export const quests={signal:'Ask Bruno to tea',reply:'Say back what Bruno says',lee:'Find a quiet minute for a house of cards',needle:'Fetch the kite from the Needle',bunting:'Get the bunting to the table'}
// The flags are rinsed up here, and may hang over the table before they are dry.
export const later={bunting:p=>p[2]?[MEADOW,'Get the bunting dry','It hangs over the table and drips on the cloth.',['The flags are where they should be. They are only wet.','What dries washing?','Wind, or sun.']]
 :!p[0]&&[RIDGE,'',p[1]?'The salt is out of them. They are soft, and they drip.':'They are clean and dry, and soft enough to be folded.']}
export const links={signal:['log'],reply:['rule','telescope'],lee:['gusts'],needle:[],bunting:[]}
export const solves={log:'signal',rule:'reply',telescope:'reply',gusts:'lee'}

// ── Flags ──────────────────────────────────────────────────────────
// Each in a box of 30 by 20: the cloth, the colour of what is on it, and its outline. A stick is sewn in along the upper edge,
// so that one can see which way up a flag hangs. Both slanting stripes have the same colours: from behind each looks like the other.
const RED='#c8402c',YELLOW='#f2b43a',WHITE='#f6f1e4',NAVY='#23405c',STICK='#6b4a34'
const cloths=[
 [YELLOW,NAVY,'M15 4a6 6 0 1 0 .01 0Z'],[RED,WHITE,'M6 5H24V15.500H6Z'],[NAVY,WHITE,'M12.500 0H17.500V7.500H30V12.500H17.500V20H12.500V12.500H0V7.500H12.500Z'],[WHITE,NAVY,'M0 0H30V10H0Z'],
 [YELLOW,RED,'M15 3L24 17.500H6Z'],[NAVY,YELLOW,'M0 6.500H30V13.500H0Z'],[WHITE,RED,'M0 20V14L21 0H30V6L9 20Z'],[WHITE,RED,'M30 20V14L9 0H0V6L21 20Z']
]
const said1=v=>flags[kind(v)]+(turned(v)?', upside down':'')
const pennant=v=>{const [a,b,d]=cloths[kind(v)];return '<svg style="width:33px;height:auto;flex:none;stroke:none" viewBox="-1.500 -1.500 33 23" role="img" aria-label="'+said1(v)+'"><g'+(turned(v)?' transform="rotate(180 15 10)"':'')+'><path fill="'+a+'" d="M0 0H30V20H0Z"/><path fill="'+b+'" d="'+d+'"/><path stroke="'+STICK+'" stroke-width="2.600" d="M-1.500 0H31.500"/></g></svg>'}
const hoisted=line=>'<span style="display:flex;gap:4px;flex:none">'+line.map(pennant).join('')+'</span>'
const logbook='<div class="table"><div class="row"><small>Hoisted, from the top</small><small>What came of it</small></div>'+log.map(([line,words])=>'<div class="row" style="align-items:center;justify-content:flex-start">'+hoisted(line)+'<span>'+words+'</span></div>').join('')+'</div>'
// What one sees through the telescope: six flags on the hill, and the rope on their right.
const lens='<svg viewBox="0 0 120 120" style="display:block;margin:auto;width:min(100%,190px);height:auto;stroke:none" role="img" aria-label="Six flags on the snow hill. From the top: '+seen.map(said1).join(', ')+'. The rope is on the right."><clipPath id="lens6"><circle cx="60" cy="60" r="56"/></clipPath><circle cx="60" cy="60" r="59" fill="#4a3a2c"/><g clip-path="url(#lens6)"><path fill="#b9cfdb" d="M0 0H120V120H0Z"/><path fill="#fbfcfd" d="M0 100Q38 84 74 92T120 88V120H0Z"/><path stroke="#6d5a49" stroke-width="2.400" d="M79 0V96"/><path stroke="#c9b28c" stroke-width="1.200" d="M74 0V92"/>'
 +seen.map((v,i)=>{const [a,b,d]=cloths[kind(v)];return '<g transform="translate(50 '+(8.500+i*13.400)+') scale(.78 .56)"><g'+(turned(v)?' transform="rotate(180 15 10)"':'')+'><path fill="'+a+'" d="M0 0H30V20H0Z"/><path fill="'+b+'" d="'+d+'"/><path stroke="'+STICK+'" stroke-width="2.600" d="M-1 0H31"/></g></g>'}).join('')+'</g></svg>'

// ── Words ──────────────────────────────────────────────────────────
const talks={her:talker(),glass:talker()}
const days=[['Sunday','The flags were too heavy to lift.'],['Monday','Lost the white flag. It was in front of me.'],['Tuesday','Found it with my foot.'],['Wednesday','<i>The corner has blown away.</i>'],['Thursday','<i>Empty. Something has been rubbed out here.</i>']]
export const clues={
 log:['The log',logbook],
 rule:['Inside the lid','“Every message is said back, flag for flag, so that they know it has arrived. The rope is on the left.”'],
 telescope:['Through the telescope',lens],
 gusts:['On the wall of the hut','“Whatever stands in the wind keeps two squares behind it calm. A flame wants calm from all four sides.”'],
 signeDiary:['Signe’s diary','<div class="table">'+days.map(([a,b])=>'<div class="row"><b>'+a+'</b><span style="text-align:right">'+b+'</span></div>').join('')+'</div>'],
 signe:['A form from the ridge','“Never wind two days running. I want to get to the fifth floor.”<br><br>“No snow on Monday. The flags freeze, and then they all mean the same.”'],
 her:['Signe',D=>talks.her(...D.bunting?['“I can see it from here,” says Signe. “It hangs a bit to the left. I would leave it.”','“I still reach for the rope,” says Signe. “Then I put my hand in my pocket. I had forgotten I had pockets.”']
  :D.needle?['“These were for the table,” says Signe. “They were for Saturday.”','“I let go for a whole minute this morning,” says Signe. “I counted.”']
  :D.lee?['“It’s a kite,” Signe whispers. “It’s Thursday’s.”','“The dark stones get warm first,” Signe whispers. “The gulls know that.”','“You can hear the sea from here,” Signe whispers. “I had no idea.”']
  :D.reply?['“I had two floors onc! Then somebody opened a do! In the next vall!”','“They stand still for everybody el!”']
  :D.signal?['“He’s answeri! Say it back to hi! Or he’ll stand there all nigh!”','“The rope is on the lef! It has always been on the lef!”']
  :['“I talk to them with fla! They don’t answer any mo! Or I don’t ask them prope!”','“Ask Bruno to come to te! And not to bring the sled! For heaven’s sa!”','“It’s all in the boo! What I said, and what came of i!”'])],
 glass:['The telescope',D=>talks.glass(...D.reply?['On the hill somebody folds a flag, and then folds it again.','The hill. He has seen you looking. He waves with a sock on two needles.']:['The hill. Somebody large is sitting very still in front of a small house.','The hill again. He has moved one hand. It was the wool.'])]
}
export const names={signal:'Signal mast',reply:'Signal mast',lee:'House of cards',needle:'The red kite',bunting:'Bunting',log:'The log',rule:'Lid of the locker',telescope:'Telescope',glass:'Telescope',gusts:'Wall of the first hut',signeDiary:'Signe’s diary',signe:'Signe’s form',her:'Signe',sock:'Windsock',top:'Small cloud'}
export const games={
 signal:['Flags','<i>“Ask Bruno to come to te! And not to bring the sled! For heaven’s sa!”</i><br><br>A tap on the rack puts a flag on the line. A tap on the line turns it over, and the next one takes it off. Pull the rope to send it up.',null,null,null,'The cross, the half, the bar. The triangle on its head, the slash. Bruno is coming to tea and leaving the sledge where it is.'],
 reply:['Say it back','On the snow hill flags go up. They can be seen through the telescope.',null,null,null,'The half, the bar, the triangle, the backslash, the triangle on its head, the slash. He is coming to tea. He is bringing cake and not the sledge.'],
 lee:['A quiet minute','For seven years Signe has been trying to build a house of cards. She has never got past the second floor.<br><br>There are six windbreaks. A side that is calm lights up.',null,null,null,'Six windbreaks, and not a breath of wind on the table.'],
 needle:['Thursday’s kite','Something red hangs on top of the Needle, a rock in the sea.',null,null,null,'It is red, which means storm. One string is torn.'],
 bunting:['For over the table','A long line of small flags, as stiff as boards.',null,null,null,'It hangs over the table in the meadow.']
}
export const tips={
 signal:['The log says what was hoisted and what came of it. Look for flags that turn up twice.','Who it is for comes first. One flag is there twice, once on its head, and the second time Otis did the opposite.','From the top: the cross, the half, the bar, the triangle upside down, the slash.'],
 reply:['The telescope looks at the hill. Say back what hangs there, from the top.','Look which side the rope is on over there. You see his flags from behind. It is the same as with the window at the station.','From the top: the half, the bar, the triangle, the backslash, the triangle upside down, the slash.'],
 lee:['The wind comes from four sides in turn, and a flame has to be out of it every time. Barrels and lanterns help.','There are more gaps than windbreaks. So nearly every one has to do two jobs: look for squares that lie in line with two of them.','Row and place: 1 5, 2 3, 4 2, 4 5, 5 1, 5 3.'],
 needle:['Dark rock gets warm in the sun, and warm air goes up.','One column is not enough. You need a second on the far side of the first, and only two stay warm.','Warm the slate on the ledge nearest to the middle of the ridge, then the one on the highest of the rocks. Put the sun away and tap the Needle. The umbrella finds the way through both columns.'],
 bunting:[(D,p)=>!p||p[0]?'They are stiff with salt. What gets salt out of cloth?':p[1]?'The salt is out of them.':'They are clean and dry.',(D,p)=>!p||p[0]?'Then they are wet.':p[1]?'What dries washing?':'Now they can be folded. Mica knows how to carry something like that.','Rain, then wind. Then tap them, and Mica takes them to the poles in the meadow.']
}
export const whys={
 signal:'Otis came up with the disc and the half. With the half on its head he stayed at home. So a flag upside down means the opposite.',
 reply:'Behind a flag, left is right. The two slanting stripes had changed places.',
 lee:'Eleven gaps, and six windbreaks to stop them.'
}
export const prizes={
 signal:['An answer','Flags are going up on the snow hill.'],
 reply:['Signe’s diary','She was the observer. It is one of four.'],
 lee:['A third floor','Now that it is quiet, Signe has something to show you.'],
 needle:['A form for the house','Signe has filled it in twice.'],
 bunting:['Something for the table','It hangs between the two poles.']
}
export const scenes={
 reply:[['Good evening','<p>Bruno takes his flags down, one after the other, and folds them.</p><p>In the garden a pair of trousers goes up a pole. It is not in the book. Signe says it means good evening.</p>','Say good evening',{look:'trousers'}],
  ['The observer','<p>She unties a book from her belt and gives it to you.</p><p><i>“I was the observ!”</i></p><p>A corner has blown away.</p>','Open the diary',{to:'signeDiary',look:'her',stay:'Not now'}]],
 lee:[['The third floor','<p>The wind goes round the table and finds no way in.</p><p>Signe puts the third floor on, which she has never seen. She does not breathe until the roof is up.</p><p><i>“There,” she says.</i> It is the first word you have heard her finish.</p>','Breathe',{look:'floors'}]],
 needle:[[,,,{to:RIDGE,film:'home'}],['Three o’clock','<p><i>“It went up at three,” says Signe, quite clearly. “Red means stop the train. Then the string broke. I thought, somebody will have seen it.”</i></p><p>She reads the tag on the yellow umbrella. Then she unties the rope from round her middle. She does not fly away.</p>','Read her form',{to:'signe',look:'her',stay:'Not now'}]]
}
// What the kite says to weather, for as long as it hangs on its rock.
const onKite=['It gets redder.','A little snow stays on it. It looks like a cake now.','It pulls at the rock. It would like to go home.','It throws a red light on the stone.']
export const waits={needle:'It has caught on the very top. Nobody has said yet whose it is.',bunting:'It rattles like cutlery.',lee:'Two floors of a house of cards, and one card that never stops shaking.',reply:'Six flags and nobody to send them to.'}
export const early={}
export const remarks={
 signal:['“In my book the half means half a parcel,” says Mica.','“Read what happened, not what she wanted,” says Mica. “They are different columns.”'],
 reply:['“I always read an address from the front,” says Mica.','“The other side of the letter is also the letter,” says Mica.'],
 lee:['“It has just been round the back,” says Mica, and holds on to the bag.','“The barrel is not on duty,” says Mica. “It helps anyway.”'],
 needle:['“I could go,” says Mica. “But it is not addressed to me.”','“Air comes up from there,” says Mica. “I have sat on it.”'],
 bunting:['“It is not a letter,” says Mica. “It is far too long. I will need the wind.”','“Salt,” says Mica. “I can taste it from here.”']
}
export const fresh=Object.fromEntries(ids.map(id=>[id,()=>rules[id].start()]))
export const strays={
 sock:[RIDGE,WIND,'It had gone in at the wrong end and could not turn round.'],
 top:[NEEDLE,'tap','It has the nicest view of all of them, and it knows.']
}
export const pours={
 signal:['They get too heavy to mean anything.','They all mean the same now.','They were out in it already.','They dry so fast that they crack like whips.'],
 her:[D=>D.lee?'“That was only rain,” Signe whispers. “I heard every drop.”':'“Thank yo!” It is gone again before it lands.',D=>D.lee?'It falls straight down. She holds out her sleeve and looks at it.':'It goes past her, and past the hill, and some of it past the lake.',D=>D.lee?'“Please don’t,” Signe whispers.':'“More? I’ve got mo! I’ve got all of i!”',D=>D.lee?'She takes her goggles off for it.':'It is blown off her again. She got a bit of it.'],
 telescope:['The hill swims.','It snows on the hill. It always does.','It turns away and shows you a goat.','Do not look at that with a telescope.']
}
pours.glass=pours.telescope;pours.reply=pours.signal

// ── Building ───────────────────────────────────────────────────────
const WOOD=0xa58c66,DEEP=0x8a7048,SLATE=0x6b747c,DARK=0x50575e,SAGE=0x8fa58a,MOSS=0x5f7a68,PALE=0xe9e6d8,ROPE=0xcdb78a,IRON=0x3b4450,CRIMSON=0xc8402c,AMBER=0xf2b43a,SEA=0x2f6394,PANE=0x9db9c2
// Whatever is turned like this has the gale blowing along its x, from left to right.
const LEE=-2.615
const both=f=>{f(-1);f(1)}

export function build(k){
 const {T,group,mesh,box,cyl,disk,ball,rod,art,fill,line,label,caption,tube,hoop,facets,parts,can,world}=k,[ridge,rock]=k.zones,V=T.Vector3
 const put=(x,z,a=0,id='')=>world.put(ridge,x,z,a,id),own=o=>{o.userData.own=true;return o},each=(n,f)=>{for(let i=0;i<n;i++)f(i)}
 // A point of a thing, and a point on the ground, as the zone sees them.
 const from=(o,...p)=>{o.updateWorldMatrix(true,false);return ridge.worldToLocal(o.localToWorld(new V(...p))).toArray()},floor=(x,z,y=0)=>[x-29,world.ground(x,z)-13+y,z+56]
 const rope=(p,a,b,sag=.1,r=.018,c=ROPE)=>tube(p,c,count(sag?6:2,i=>{const t=i/(sag?5:1);return a.map((v,n)=>mix(v,b[n],t)-(n===1?4*sag*t*(1-t):0))}),r)
 // A peg in the ground that leans away from what it holds.
 const peg=(x,z,to)=>{const [a,b,c]=floor(x,z),u=a-to[0],v=c-to[2],l=hypot(u,v)||1;rod(ridge,DEEP,[a-u/l*.05,b-.2,c-v/l*.05],[a+u/l*.1,b+.24,c+v/l*.1],.04);return [a+u/l*.07,b+.15,c+v/l*.07]}
 const guy=(to,x,z,sag=.06)=>rope(ridge,to,peg(x,z,to),sag)

 // One shape with many places. Each of them is a group that `paint` or a finger moves about, and where it stands is read off just before it is drawn.
 // `write` tells what else the shader has to know of it: how wide, high and deep it is, and one more number.
 const alive=group(ridge),crowd=(shape,look,most,write)=>{
  const all=[],m=new T.Mesh(shape,look),at=new V;for(const name of ['spot','grow'])shape.setAttribute(name,new T.Float32BufferAttribute(new Float32Array(most*4),4))
  shape.boundingSphere={center:new V,radius:200};alive.add(m);m.frustumCulled=false;m.castShadow=true;m.raycast=()=>{}
  m.onBeforeRender=()=>{
   let n=0;const {spot,grow}=shape.attributes
   for(const f of all){let o=f.o;while(o&&o.visible)o=o.parent;if(o||!(f.size>.02))continue;ridge.worldToLocal(f.o.getWorldPosition(at));spot.array.set([at.x,at.y,at.z,f.yaw||0],n*4);grow.array.set(write(f),n*4);n++}
   shape.many=n;spot.needsUpdate=grow.needsUpdate=true
  }
  return all
 }

 // ── Cloth ──
 // Everything that flies is one shape. A corner knows how loose it is and which piece it belongs to, and the shader does the rest.
 const flown=[[],[],[]];let pieces=0
 const fly=(o,n,m,at,ink,free=1,into=flown)=>{const q=pieces++;each(n,i=>each(m,j=>{
  const {r,g,b}=new T.Color(ink(i,j)),c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>[from(o,...at(a/n,b/m)),a/n*free])
  for(const e of [0,1,2,0,2,3]){into[0].push(...c[e][0]);into[1].push(c[e][1],q);into[2].push(r,g,b)}
 }))}
 const gale=new T.MeshLambertMaterial({vertexColors:true,side:2})
 gale.look={name:'gale',bend:`{float h=uv.x,q=uv.y*1.7,v=airs(at.xz,0.).z,b=v*(.5+.8*gust(at.xz));vec2 s=vec2(-gale.y,gale.x);
at.xz+=s*h*b*(.12*sin(time*9.-h*6.+q)+.04*sin(time*17.-h*11.+q*2.))-gale.xy*h*.75*(1.-v);at.y+=h*b*(.05*sin(time*7.-h*5.+q*1.4)-.03)-h*(1.-v);}`,skin:'extra+=base.rgb*(sunInk*.1*max(0.,-dot(n,sunWay))+above*.12);'}

 // ── The hut ──
 // It has stood with its back to the wind for so long that it leans.
 const hut=put(30,-57,-1.04),H=group(hut);H.rotation.set(.055,0,.02)
 both(a=>both(b=>{rod(H,DEEP,[a*1.02,-.3,b*.95],[a*.9,1.75,b*.8],.075);cyl(hut,SLATE,a*1.02,.05,b*.98,.2,.22,.27,7)}))
 both(a=>{rod(H,WOOD,[a,.2,-.92],[a*.92,1.6,.8],.03);rod(H,WOOD,[a,.2,.92],[a*.92,1.6,-.8],.03);rod(H,WOOD,[a,.2,-.92],[-a*.9,1.6,-.82],.03)})
 both(a=>box(H,DEEP,a*.8,1.7,.2,.12,.12,2.5));each(9,i=>box(H,i%3?WOOD:DEEP,0,1.8,-.98+i*.3,2.24,.07,.285))
 box(H,PALE,0,2.9,-.14,1.76,2.12,1.5)
 const faces=count(4,i=>{const g=group(H,0,1.84,-.14,i*pi/2),w=i%2?1.5:1.76,d=i%2?.88:.75;each(9,j=>box(g,SAGE,(j-4)*w/8,1.06,d,.035,2.12,.035));box(g,SAGE,0,.05,d+.01,w+.08,.1,.05);box(g,SAGE,0,2.08,d+.01,w+.08,.1,.05);return g})
 const pane=(g,x,y,z,w,h)=>{box(g,PANE,x,y,z+.02,w,h,.05);for(const [u,v,a,b] of [[0,-h/2,w+.12,.07],[0,h/2,w+.12,.07],[-w/2,0,.07,h],[w/2,0,.07,h],[0,0,.03,h],[0,0,w,.03]])box(g,PALE,x+u,y+v,z+.04,a,b,.05)}
 const [front,right,back,left]=faces
 // A door, a window for each side, and boards over the one the wind comes in at.
 box(front,MOSS,-.4,.88,.76,.68,1.66,.05);both(s=>box(front,shade(MOSS,1.2),-.4,.88+s*.38,.79,.48,.6,.03));ball(front,k.c.gold,-.14,.86,.82,.035);pane(front,.42,1.2,.75,.62,.72)
 pane(right,0,1.2,.88,1,.76);pane(left,0,1.2,.88,1,.76);pane(back,0,1.2,.75,.9,.76);each(3,i=>{box(back,i%2?DEEP:WOOD,(i-1)*.04,.96+i*.26,.83,1.2,.17,.04).rotation.z=.06*(1-i)})
 // The roof: slates, and stones on ropes that hold them down.
 for(const z of [.61,-.89])facets(H,PALE,[[[-.88,3.95,z],[.88,3.95,z],[0,4.82,z]],[[.88,3.95,z],[-.88,3.95,z],[0,4.82,z]]])
 both(s=>{const r=box(H,DARK,s*.55,4.38,-.14,1.52,.09,2.06);r.rotation.z=-s*.78;r.userData.laid=1
  for(const [z,l] of [[-.95,.5],[-.35,.34],[.3,.55],[.7,.38]]){rod(H,ROPE,[0,4.99,z],[s*1.12,3.89,z],.017);rod(H,ROPE,[s*1.12,3.89,z],[s*1.13,3.89-l,z],.014);ball(H,SLATE,s*1.13,3.8-l,z,.1,.13,.1)}})
 box(H,DARK,0,4.94,-.14,.14,.09,2.12)
 cyl(H,IRON,0,5.2,.62,.018,.55,.022,8);const cups=own(group(H,0,5.48,.62));ball(cups,IRON,0,0,0,.035);each(3,i=>{const a=i*2.094;rod(cups,IRON,[0,0,0],[sin(a)*.24,0,cos(a)*.24],.01);ball(cups,CRIMSON,sin(a)*.26,0,cos(a)*.26,.06)})
 cyl(H,IRON,.5,4.86,-.55,.075,.9,.075,10);rod(H,IRON,[.5,5.28,-.55],[.5,5.42,-.2],.085)
 // The last letter has gone with the wind.
 {const s=group(front,.05,1.86,.8);s.rotation.z=-.05;box(s,DEEP,0,0,0,1.24,.26,.04);art(s,0,0,.025,1.2,.23,c=>{fill(c,'#e9e6d8');label(c,'LOOKOU',44,53,76,'#3b4450')})}
 // The balcony, and the ladder up to it.
 both(s=>{rod(H,DEEP,[s*1.05,1.8,1.4],[s*1.05,2.66,1.4],.04);rod(H,ROPE,[s*1.05,2.58,1.4],[s*.9,2.58,.6],.018);rod(H,ROPE,[s*1.05,2.22,1.4],[s*.9,2.22,.6],.018)});rod(H,DEEP,[.22,1.8,1.4],[.22,2.66,1.4],.035)
 for(const y of [2.22,2.58])rod(H,ROPE,[.22,y,1.4],[1.05,y,1.4],.018)
 const ladder=can(group(H,-.42,0,1.5),'wood',.02,'It is tied at the top, at the bottom and in the middle.');both(s=>rod(ladder,WOOD,[s*.24,-.2,.62],[s*.22,2.3,-.02],.035));each(7,i=>rod(ladder,WOOD,[-.24,.1+i*.3,.55-i*.077],[.24,.1+i*.3,.55-i*.077],.022))

 // Ropes in every direction. The wind only ever comes from one of them.
 const corner=(a,b,y=3.92)=>from(H,a*.88,y,b*.75-.14)
 for(const [a,b,x,z] of [[1,-1,34.9,-56.3],[1,-1,35.2,-59],[-1,-1,33.4,-61.8],[-1,-1,31,-62.4],[-1,1,26.6,-60.6],[-1,1,25.4,-58.2]])guy(corner(a,b),x,z,.05)
 // What hangs on it: chimes that never stop, one sock out of a whole wash, and hooks for what has gone.
 const chimes=can(group(H,.86,2.98,1.12),'glass',.12,'They have not stopped since the Thursday. One no longer hears them. One hears it when they stop, says Signe.');rod(H,DEEP,[.86,3.02,.6],[.86,3.02,1.3],.02);disk(chimes,WOOD,0,-.1,0,.13,.02).rotation.x=0
 const tubes=count(2,j=>own(group(chimes,0,-.1,0)));each(6,i=>{const a=i*pi/3;rod(tubes[i%2],ROPE,[sin(a)*.1,0,cos(a)*.1],[sin(a)*.1,-.06,cos(a)*.1],.004);cyl(tubes[i%2],k.c.steel,sin(a)*.1,-.24-.03*i,cos(a)*.1,.013,.36+.05*i,.013,8)})
 const post=put(27.5,-60.6,LEE);cyl(post,DEEP,0,1,0,.045,2.3,.06,8);rod(post,DEEP,[0,1.98,-.35],[0,1.98,.35],.03)
 const washed=[from(H,-1.05,2.6,1.4),from(post,0,1.98,0)];rope(ridge,...washed,.1,.012)
 const alone=can(group(ridge,...washed[0].map((v,i)=>mix(v,washed[1][i],.42)),LEE),'cloth',.05,'One sock. The other thirty things are in the next valley, says Signe.')
 fly(alone,10,7,(u,v)=>{const a=v*2*pi,h=min(u,.62)/.62,f=max(0,u-.62)/.38,e=soft(f*2),r=u>.93?.02:.05;return [h*.3+.05*f+cos(a)*r*e*.9,-.05-.04*h-.17*f+cos(a)*r*(1-e),sin(a)*r*.8]},i=>i===6||i>8?CRIMSON:i%2?PALE:SEA,.35)
 box(alone,PALE,.16,-.12,0,.5,.36,.3).layers.set(1)
 each(7,i=>{const t=.12+i*.12,[x,y,z]=washed[0].map((v,n)=>mix(v,washed[1][n],t));box(ridge,WOOD,x,y-.4*t*(1-t)-.03,z,.03,.11,.03)})
 for(const [i,w] of [[0,'HAT'],[1,'OTHER HAT'],[2,'CHAIR']]){const g=group(right,(i-1)*.36,.44,.9);rod(g,IRON,[0,.1,0],[0,.06,.09],.012);rod(g,IRON,[0,.06,.09],[0,.11,.11],.012);art(g,0,-.03,.012,.31,.1,c=>{fill(c,'#f6f1e4');caption(c,w,'#3b4450',30)})}

 // ── All that is left up here ──
 // The kettle is tied to the hut, and Signe is tied to the kettle.
 const kettle=can(put(28.75,-56.2,.4),'metal',.1,'It is empty. It is only tied on so that it does not go anywhere.');kettle.position.y+=1.24
 {const p=kettle;cyl(p,CRIMSON,0,-.12,0,.1,.18,.15,18);cyl(p,CRIMSON,0,-.02,0,.06,.05,.11,18);ball(p,IRON,0,.02,0,.025);rod(p,CRIMSON,[.12,-.14,0],[.25,-.02,0],.026);const h=hoop(p,IRON,0,-.04,0,.13,.014,pi);h.scale.y=1.1}
 rope(ridge,from(H,.6,1.7,1.1),from(kettle,0,.1,0),.02)
 // Bits of kites: a frame with half its cloth, one that is only sticks, and string.
 const bits=can(put(31.1,-58.9,.5),'wood',.03,'A red one, a yellow one and a very good one. You can see where they start.');{const g=group(bits,0,.75,0);g.rotation.set(-.28,0,.2);rod(g,WOOD,[0,-.8,0],[0,.7,0],.018);rod(g,WOOD,[-.5,.2,.02],[.5,.2,.02],.016);for(const [a,b] of [[[0,.7],[.5,.2]],[[.5,.2],[0,-.8]],[[0,-.8],[-.5,.2]],[[-.5,.2],[0,.7]]])rod(g,ROPE,[...a,0],[...b,0],.007);facets(g,AMBER,[[[0,.7,.01],[-.5,.2,.01],[0,.2,.01]],[[0,.7,-.01],[0,.2,-.01],[-.5,.2,-.01]]])
  const h=group(bits,.62,.5,.2,.6);h.rotation.x=-.4;rod(h,WOOD,[-.1,-.55,0],[.14,.5,0],.016);rod(h,WOOD,[-.36,.2,.02],[.4,.02,.02],.014);const s=group(bits,-.5,.1,.35);cyl(s,WOOD,0,0,0,.09,.2,.09,10).rotation.x=pi/2;cyl(s,ROPE,0,0,0,.075,.15,.075,12).rotation.x=pi/2}
 // The box with the thermometer in it, on legs of its own and four ropes.
 const box1=can(put(24.5,-59.4,.9),'wood',.02,'Seven years of wind, written down every hour. The last page says see page one.');each(4,i=>rod(box1,DEEP,[(i%2-.5)*.6,-.1,(i>>1)*.5-.25],[(i%2-.5)*.5,.95,(i>>1)*.4-.2],.035));box(box1,PALE,0,1.32,0,.72,.72,.6);each(6,i=>{const y=1.04+i*.11;box(box1,shade(PALE,.86),0,y,.31,.62,.075,.03).rotation.x=-.5;box(box1,shade(PALE,.86),0,y,-.31,.62,.075,.03).rotation.x=.5});box(box1,SAGE,0,1.73,0,.86,.06,.76);box(box1,SAGE,0,1.79,0,.6,.07,.5)
 both(a=>both(b=>{const g=box1,p=[a*.36,1.7,b*.3];guy(from(g,...p),24.5+a*1.15+b*.5,-59.4+b*1.05-a*.4,.02)}))
 // A gate without a fence. The fence was not tied.
 const gate=can(put(29.7,-52.9,.5),'wood',.12,'It is locked. The fence was not tied.');both(s=>{const g=group(gate,s*.62,0,0);cyl(g,DEEP,0,.55,0,.055,1.3,.065,8);ball(g,DEEP,0,1.22,0,.075)});each(5,i=>box(gate,PALE,(i-2)*.22,.62,.02,.13,1-.05*abs(i-2),.035));for(const y of [.36,.86])box(gate,PALE,0,y,-.01,1.12,.09,.03);disk(gate,k.c.gold,.44,.62,.06,.035,.03)
 // The post comes up here once a week. The flap keeps talking in between.
 const mail=put(27.3,-51.2,-.9,'mail');cyl(mail,DEEP,0,.5,0,.05,1.2,.065,8);can(mail,'metal',.03,'There is nothing in it. The flap has been saying so since March.');box(mail,CRIMSON,0,1.2,0,.42,.3,.5);k.vault(mail,CRIMSON,0,1.35,0,.42,.13,.5);const flap=own(group(mail,0,1.33,.255));box(flap,shade(CRIMSON,.8),0,-.09,.01,.34,.18,.02)

 // ── The windsocks ──
 // They stand straight out, all but one, and that has something in it.
 const sock=(o,l,r,colours,free=.5)=>fly(o,8,9,(u,v)=>{const a=v*2*pi,q=r*(1-.5*u);return [u*l,-.05*u*l+cos(a)*q,sin(a)*q]},i=>colours[(i>>1)%colours.length],free)
 const row=can(group(ridge),'metal',.012,'Straight out. They have been saying the same thing for so long that nobody looks.')
 const poles=[[24.3,-65,3.5],[26.6,-65.7,3.9],[29.2,-65.2,3.3],[31.7,-65.9,3.7]].map(([x,z,h],i)=>{const g=put(x,z,LEE);row.add(g);cyl(g,PALE,0,h/2,0,.035,h+.3,.055,8);ball(g,k.c.gold,0,h+.2,0,.06);hoop(g,IRON,.09,h-.12,0,.2,.014).rotation.y=pi/2;rod(g,IRON,[0,h-.12,0],[.09,h-.12+.2,0],.012);if(i!==2)sock(group(g,.09,h-.12,0),1.35,.2,[[CRIMSON,PALE],[AMBER,PALE],0,[CRIMSON,PALE]][i]);return [g,h]})
 const wrong=can(group(poles[2][0],-.09,poles[2][1]-.12,0,pi,'sock'),'cloth',.05,'It points at the wind. Somebody is in it.');sock(wrong,1.25,.2,[AMBER,CRIMSON],.12)

 // ── Flags ──
 // All of them, wherever they are, are one shape with many places. Each has a group of its own that `paint` or a finger moves about.
 // In `grow` stand its width and height, how far it is turned in its own plane, and which picture it has: eight more is upside down, a half more is out of the wind.
 const sheet=k.paint(c=>cloths.forEach(([a,b,d],i)=>{c.save();c.translate(i%2*50,(i>>1)*25);c.beginPath();c.rect(0,0,50,25);c.clip();c.scale(5/3,1.25);c.fillStyle=a;c.fillRect(0,0,30,20);c.fillStyle=b;c.fill(new Path2D(d));c.fillStyle=STICK;c.fillRect(0,0,30,1.7);c.fillStyle='rgba(60,50,40,.28)';c.fillRect(0,0,1,20);c.restore()}))
 sheet.draw(1024);delete sheet.draw
 const linen=new T.MeshLambertMaterial({map:sheet,side:2});linen.look={name:'linen',bend:`{float kind=floor(grow.w),calm=step(.25,fract(grow.w)),down=step(7.5,kind),h=position.x;kind=mod(kind,8.);
vec2 q=position.xy;if(down>.5)st=vec2(1.-uv.x,1.-uv.y);else st=uv;st=(vec2(mod(kind,2.),3.-floor(kind*.5+.01))+mix(vec2(.012),vec2(.988),st))*vec2(.5,.25);
q=(q-vec2(.5,0.))*grow.xy;float s=sin(grow.z),c=cos(grow.z);q=vec2(c*q.x-s*q.y,s*q.x+c*q.y)+vec2(.5*grow.x,0.);
vec3 o=(model*vec4(spot.xyz,1.)).xyz;float v=airs(o.xz,0.).z*(1.-calm),a=q.y*1.1-q.x*7.+time*8.+spot.y*2.6+spot.x;vec2 e=vec2(cos(spot.w),-sin(spot.w)),f=vec2(-e.y,e.x);
at=o+vec3(e.x*q.x,q.y,e.y*q.x);at.xz+=f*h*v*(.055*sin(a)+.018*sin(a*1.9));at.y+=h*v*.022*sin(a*.8+1.)-(1.-v)*(1.-calm)*h*.12;}`,skin:'extra+=base.rgb*(above*.8+sunInk*.12);'}
 const flock=crowd(new T.PlaneGeometry(1,1,8).translate(.5,0,0),linen,64,f=>[f.w*f.size,f.h*f.size,f.roll,f.kind+(f.down?8:0)+(f.calm?.5:0)])
 const flag=(p,x,y,z,o={})=>{const f={o:own(group(p,x,y,z)),kind:0,down:false,roll:0,size:1,w:.76,h:.5,yaw:LEE,...o};flock.push(f);return f}

 // ── The mast ──
 // A pole with a rope that runs up to the yard and down again. There are four of them in the valley, and this one is the largest.
 const rig=(g,h,r=.075)=>{rod(g,PALE,[-.3,h-.45,0],[.12,h-.45,0],r*.45);rod(g,ROPE,[0,h-.47,0],[0,.32,0],.014);rod(g,ROPE,[.07,h-.47,0],[.07,.32,0],.011);disk(g,IRON,.035,h-.47,0,.055,.04)}
 const pole=(g,h,r=.075)=>{rig(g,h,r);cyl(g,PALE,-.3,h/2,0,r*.6,h+.3,r,12);ball(g,k.c.gold,-.3,h+.2,0,r*1.5);each(3,i=>{const a=i*2.1+.5;ball(g,SLATE,-.3+sin(a)*.3,.04,cos(a)*.3,.24,.16,.2)})}
 const mast=put(37,-61,LEE,'signal');pole(mast,8.2,.095)
 for(const [x,z] of [[40,-63.4],[39.6,-58.4],[34.4,-58.2]])guy(from(mast,-.3,7.1,0),x,z,.03)
 fly(mast,14,1,(u,v)=>[-.3+u*2.6,8.02-(v-.5)*(.34-.3*u)-.03*u,0],i=>i%4<2?CRIMSON:PALE,1.1)
 // The locker: eight sorts of flags in eight holes, and the rule inside the lid.
 const locker=group(mast,-1.42,0,-.05),ROW=.56
 both(a=>both(b=>box(locker,DEEP,a*.6,.16,b*.16,.09,.34,.09)))
 box(locker,DEEP,0,.36,0,1.34,.06,.46);box(locker,DEEP,0,.4+ROW*4,0,1.34,.06,.46);for(const s of [-1,0,1])box(locker,WOOD,s*.64,.38+ROW*2,0,.05,ROW*4,.44)
 each(3,i=>box(locker,WOOD,0,.38+ROW*(i+1),0,1.26,.04,.42));each(5,i=>box(locker,i%2?MOSS:shade(MOSS,.9),0,.4+ROW*(i+.5)*.8,-.225,1.34,ROW*.78,.03))
 const lid=group(locker,0,.44+ROW*4,-.2);lid.rotation.x=-.16;box(lid,MOSS,0,.4,-.02,1.34,.82,.05);for(const [x,y,w,h] of [[0,.03,1.34,.06],[0,.78,1.34,.06],[-.64,.4,.06,.8],[.64,.4,.06,.8]])box(lid,DEEP,x,y,.015,w,h,.05)
 // The other side is what one sees from the path.
 art(group(locker,0,1.5,-.245,pi),0,0,0,1.1,.7,c=>{fill(c,'#5f7a68');const p=['M15 4a6 6 0 1 0 .01 0Z','M0 6.500H30V13.500H0Z'];c.save();c.translate(8,18);c.scale(1.35,2.6);c.fillStyle=YELLOW;c.fillRect(0,0,30,20);c.fillStyle=NAVY;c.fill(new Path2D(p[0]));c.translate(33,0);c.fillStyle=NAVY;c.fillRect(0,0,30,20);c.fillStyle=YELLOW;c.fill(new Path2D(p[1]));c.restore();label(c,'FLAGS',50,86,20,'#f6f1e4')})
 // What the rule says is also what the picture beside it shows.
 const rule=group(lid,-.2,.4,.03,0,'rule');art(rule,0,0,.005,.78,.62,c=>{fill(c,'#f3e6c4');line(c,'#3b4450',2,22,8,22,94);line(c,'#b0522c',1.500,28,10,28,90);for(const [i,[a]] of cloths.slice(0,4).entries()){c.fillStyle=a;c.fillRect(29,14+i*19,24,14);c.strokeStyle='#3b4450';c.lineWidth=.8;c.strokeRect(29,14+i*19,24,14)}for(let i=0;i<7;i++)line(c,'#6b5a48',1.300,60,18+i*10.500,i===6?78:94,18+i*10.500)})
 const log1=group(lid,.44,.42,.05,0,'log');rod(log1,IRON,[0,.27,0],[0,.27,.07],.014);rod(log1,ROPE,[-.1,.12,.02],[0,.27,.05],.008);rod(log1,ROPE,[.1,.12,.02],[0,.27,.05],.008);box(log1,0xf3e6c4,0,-.08,.025,.27,.38,.05);both(s=>box(log1,SEA,0,-.08,.025+s*.03,.3,.42,.014));art(log1,0,-.02,.064,.24,.13,c=>{fill(c,'#f3e6c4');caption(c,'LOG','#23405c')})

 // What one can take hold of: six places on the line, the eight holes, and the rope.
 const TOP=3.4,GAP=.56,UP=4,place=i=>[.03,TOP-GAP*i,0],den=f=>[-1.42+(f%2?.32:-.32),.4+ROW*(3.5-(f>>1)),.1],NONE=Array(6).fill(0)
 const grips=count(15,i=>{const [x,y,z]=i<6?place(i):i<14?den(i-6):[.035,.24,.05],g=parts(mast,'signal',i,i<6?x+.38:x,y,z);box(g,PALE,0,0,0,...i<6?[.92,.55,.12]:i<14?[.62,.54,.34]:[.6,.36,.3]).layers.set(1);return g})
 for(let i=0;i<6;i++)both(s=>ball(mast,k.c.gold,0,place(i)[1]+s*.2,.012,.024))
 const handle=own(group(grips[14]));rod(handle,CRIMSON,[-.21,0,0],[.21,0,0],.05);both(s=>{ball(handle,k.c.gold,s*.22,0,0,.056);rod(handle,ROPE,[s*.16,0,0],[0,.2,0],.014)})
 const nest=count(8,f=>flag(mast,den(f)[0]-.265,den(f)[1],den(f)[2],{kind:f,size:.7,calm:true})),strung=count(6,()=>flag(mast,0,0,0,{size:0})),aloft=count(6,()=>flag(mast,0,0,0,{size:0})),shown=NONE.slice(),there=NONE.slice()
 let raised=1,hoist=0,pulled=0
 const show=(f,v)=>{f.kind=kind(v);f.down=turned(v)}
 function lines(ease,D,pieces,far,dt){
  const id=D.signal?'reply':'signal',a=D.reply?NONE:pieces[id]||NONE,top=D.reply?sent:D.signal?(pieces.signal||asked[0]).filter(Boolean):NONE
  if(mast.name!==id){mast.name=id;grips.forEach((g,i)=>{g.name='part/'+id+'/tile'+i});shown.fill(0);there.fill(0)}
  raised=min(1,raised+dt/1.4)
  strung.forEach((f,i)=>{
   const v=a[i];if(v&&v!==shown[i]){if(!shown[i])there[i]=0;else if(kind(v)===kind(shown[i]))f.roll=pi;shown[i]=v}else if(!v&&!there[i])shown[i]=0
   const t=there[i]=ease(there[i],v?1:0);f.roll=ease(f.roll,0);if(shown[i])show(f,shown[i])
   const h=den(f.kind),p=place(i);f.size=shown[i]?mix(.7,1,t):0;f.o.position.set(mix(h[0]-.265,p[0],t),mix(h[1],p[1],t)+soft(hoist)*UP,mix(h[2],p[2],t)+.5*sin(pi*t))
  })
  aloft.forEach((f,i)=>{const v=top[i];f.size=v?1:0;if(v){show(f,v);f.o.position.set(.03,place(i)[1]+UP*soft(raised),0)}})
  for(const f of nest)f.size=far>24?0:.7
  pulled=ease(pulled,0);handle.position.y=-.12*sin(pi*min(1,pulled))
 }

 // ── The three other masts ──
 // One on the hill, one in the cove, one in the garden. What they say from now on is an invitation.
 const abroad=can(group(ridge),'metal',0,'The rope knocks against the pole. It is waiting to be asked.')
 // Bruno has a pole behind his hut already, in a knitted cap. If it is there, his flags hang on that.
 const theirs=k.who.mast?.getWorldPosition(new V),others=[[theirs?.x??-27.6,theirs?.z??-51.5,6.6,-2.1],[42.4,-3.6,5.4,LEE],[-23.8,11.6,5.8,LEE]].map(([x,z,h,yaw],n)=>{const g=put(x+.3*cos(yaw),z-.3*sin(yaw),yaw);abroad.add(g);(n||!theirs?pole:rig)(g,h);return {g,h,flags:count(6,i=>flag(g,.03,h-.95-i*.68,0,{size:0,w:.98,h:.62,yaw,calm:true}))}}),[onHill,inCove,inGarden]=others
 // A pair of trousers with a patch on one knee, pegged to a stick by the belt.
 const slacks=own(group(inGarden.g,.52,0,0));{const HEM=0xd9962e;rod(slacks,DEEP,[-.5,5.44,0],[.42,5.44,0],.02);both(s=>{box(slacks,PALE,s*.23,5.42,0,.035,.13,.06);const leg=group(slacks,s*.15,5.2,0,0);leg.rotation.z=s*.09;box(leg,AMBER,0,-.42,0,.27,.86,.09);box(leg,HEM,0,-.85,0,.31,.1,.11);if(s>0)box(leg,CRIMSON,.01,-.42,.05,.15,.16,.012).rotation.z=.2});box(slacks,AMBER,0,5.21,0,.58,.24,.1);box(slacks,DEEP,0,5.34,0,.6,.08,.115);box(slacks,k.c.gold,0,5.34,.06,.09,.07,.02)}
 let answered=6,evening=1
 const calls=[[up(0),up(3),up(5)],[up(1),up(3),up(5)],[up(2),up(3),up(5)]]
 function replies(ease,D,t){
  others.forEach(({flags},n)=>{const l=D.reply?calls[n]:D.signal&&!n?sent.slice(0,answered):[];flags.forEach((f,i)=>{const v=l[i],to=v?1:0;if(v)show(f,v);f.size=D.reply&&!n&&i>=answered?0:ease(f.size,to)})})
  slacks.visible=!!D.reply;slacks.position.y=-4*(1-soft(evening));slacks.rotation.y=.25*sin(t*.9);inGarden.flags.forEach((f,i)=>{f.o.position.y=inGarden.h-1.95-i*.68})
 }

 // ── The telescope ──
 // It looks at the hill, and it is tied down on all three legs.
 const glass=put(25.4,-61,-1.39,'glass'),barrel1=group(glass,0,1.32,0);barrel1.rotation.x=.012
 each(3,i=>{const a=i*2.094+.5,p=[sin(a)*.62,-.05,cos(a)*.62];rod(glass,DEEP,p,[sin(a)*.06,1.24,cos(a)*.06],.032);ball(glass,SLATE,p[0]*1.2,.08,p[2]*1.2,.17,.12,.15);rod(glass,ROPE,[p[0]*1.05,.12,p[2]*1.05],[sin(a)*.12,1.1,cos(a)*.12],.011)})
 cyl(glass,k.c.gold,0,1.24,0,.05,.1,.07,14)
 for(const [z,l,r,c] of [[.38,.5,.085,k.c.copper],[.02,.36,.07,k.c.gold],[-.28,.3,.055,k.c.copper]]){const m=cyl(barrel1,c,0,.06,z,r,l,r*.94,20);m.rotation.x=pi/2;const e=cyl(barrel1,k.c.gold,0,.06,z+l/2,r*1.15,.035,r*1.15,20);e.rotation.x=pi/2}
 cyl(barrel1,k.c.dark,0,.06,-.45,.05,.06,.065,16).rotation.x=pi/2;disk(barrel1,0x9fd0de,0,.06,.652,.08,.01)

 // Whoever looks through it sees the hill in a round picture. The camera is over there then, and has a black sheet with a hole in front of it.
 const eye=mesh(ridge,new T.RingGeometry(1,40,64),0,0,0,0);eye.material=new T.MeshBasicMaterial({color:0x0c1218,depthTest:false,transparent:true});eye.material.look={name:'eye',clear:true,firm:true};eye.frustumCulled=eye.castShadow=false;eye.renderOrder=99;eye.raycast=()=>{};eye.layers.enable(0)
 let wide=1;const spy=new V,near1=new T.Matrix4;eye.onBeforeRender=(r,scene,cam)=>{const s=wide*.47/onHill.g.localToWorld(spy.set(.4,3.6,0)).distanceTo(cam.position);Object.assign(near1.elements,{0:s,5:s,14:-1});eye.matrixWorld.multiplyMatrices(cam.matrixWorld,near1)}

 // ── The terrace ──
 // Seven squares by seven. Row by row from the back, as in the rules.
 world.land.shade(18.7,-52.6,6.5,6.5,.62);world.land.shade(30,-57,2.2,2.2,.5);for(const [x,z] of slates)world.land.shade(x,z,3.4,3.4,.7);world.land.seal()
 const yard=put(18.7,-52.6,0,'lee'),SQ=.9,at7=i=>[(i%7-3)*SQ,((i/7|0)-3)*SQ],square=i=>{const [x,z]=at7(i);return [x,.05,z]},free=i=>i<49&&terrace[i]==='.'
 each(49,i=>{const [x,z]=at7(i);box(yard,shade((i%7+(i/7|0))%2?0x858e94:0x727b82,.94+.1*sin(i*7)),x,-.01,z,SQ-.045,.12,SQ-.045)})
 const cask=(p,x,z,y=0)=>{const g=group(p,x,y,z);for(const [h,a,b] of [[.13,.25,.21],[.36,.28,.25],[.6,.25,.28]])cyl(g,WOOD,0,h+.02,0,b===.28?.25:a,.24,b,16);for(const [h,r] of [[.08,.225],[.25,.262],[.49,.268],[.66,.24]])cyl(g,IRON,0,h+.02,0,r,.045,r,16);cyl(g,DEEP,0,.735,0,.2,.02,.2,16);return g}
 // A lantern without its glass: a dish on a foot, and four wires that run together over it.
 const lamp=(p,x,z)=>{const g=group(p,x,.05,z);cyl(g,IRON,0,.02,0,.13,.04,.15,12);cyl(g,IRON,0,.1,0,.03,.16,.045,8);cyl(g,IRON,0,.2,0,.15,.05,.07,14);each(4,i=>{const a=i*pi/2+pi/4,p=(r,y)=>[sin(a)*r,y,cos(a)*r];tube(g,IRON,[p(.14,.2),p(.17,.4),p(.15,.58),p(.03,.68)],.011)});ball(g,k.c.gold,0,.7,0,.03);hoop(g,IRON,0,.77,0,.045,.01);return g}
 const table=group(yard,...square(terrace.indexOf('T')));box(table,WOOD,0,.6,0,.86,.05,.86);each(4,i=>box(table,DEEP,(i%2-.5)*.66,.29,((i>>1)-.5)*.66,.07,.58,.07));for(const y of [.14,.52])both(s=>{box(table,DEEP,0,y,s*.33,.62,.05,.04);box(table,DEEP,s*.33,y,0,.04,.05,.62)})
 cyl(table,k.c.gold,.29,.632,.29,.065,.014,.05,14);cyl(table,PALE,.29,.665,.29,.024,.06,.026,10)
 each(49,i=>{const [x,z]=at7(i);if(terrace[i]==='#')cask(yard,x,z,.04);if(terrace[i]==='L')lamp(yard,x,z)})
 // The house of cards. Each floor is a row of cards that lean on each other, and one that lies across.
 const cardhouse=own(group(table,-.03,.625,-.04));cardhouse.scale.setScalar(.84);const card=(p,c,x,y,a)=>{const g=group(p,x,y,0);g.rotation.z=a;box(g,0xfbf6e8,0,0,0,.008,.2,.14);box(g,c,(a>0?-1:1)*.0045,0,0,.003,.17,.11)}
 const floors=[5,4,3,2].map((n,f)=>{const g=own(group(cardhouse,0,f*.2,0));each(n,i=>{const x=(i-(n-1)/2)*.13;card(g,i%2?0xb8472f:0x2f5f8a,x-.031,.096,-.3);card(g,i%2?0x2f5f8a:0xb8472f,x+.031,.096,.3)});each(n-1,i=>box(g,i%2?0xfbf6e8:0xf3e2c0,(i-(n-2)/2)*.13,.197,0,.2,.006,.14));return g})

 // Every flame wants calm from four sides, so round each of them lie four fields: a side that is calm lights up, and stays lit.
 const glows=new T.BufferGeometry,lit=[],fields=count(16,n=>{const p=flames[n>>2],[x,y,z]=square(p),h=terrace[p]==='T'?.629:.012,a=pi-(n&3)*pi/2,at=(u,v)=>[x+cos(a)*u+sin(a)*v,y+h,z-sin(a)*u+cos(a)*v];return [at(-.15,.2),at(.15,.2),at(.35,.4),at(-.35,.4)]})
 glows.setAttribute('position',new T.Float32BufferAttribute(fields.flatMap(([a,b,c,d])=>[a,c,b,a,d,c].flat()),3));glows.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(16*18),3))
 {const m=new T.Mesh(glows,new T.MeshBasicMaterial({vertexColors:true,side:2}));yard.add(m);m.castShadow=false;m.raycast=()=>{}}
 const dull=[new T.Color(0x4b545b),new T.Color(0x6e5838)],warm=new T.Color(0xffd766)

 // The flames. The more wind one gets, the further it leans, and the smaller and bluer it is.
 const fire=new T.MeshBasicMaterial({color:0xffffff});fire.look={name:'fire',bend:`{vec3 o=(model*vec4(spot.xyz,1.)).xyz;float b=grow.w,y=position.y,q=time*11.+spot.x*5.;
at=o+vec3(position.x,y*(1.-.5*b),position.z)*grow.xyz*(1.-.25*b);at.xz+=vec2(sin(spot.w),cos(spot.w))*y*y*b*.7*grow.y;at.xz+=y*y*(.012+.03*b)*vec2(sin(q),cos(q*1.3));at.y+=y*.02*sin(q*.7);
tint=mix(mix(vec3(1.,.86,.36),vec3(.98,.42,.05),smoothstep(.15,.75,y)),mix(vec3(.5,.78,1.),vec3(.1,.32,.9),smoothstep(0.,.5,y)),b);}`,skin:'base.rgb=tint;',firm:true}
 const drop=new T.LatheGeometry([[0,0],[.055,.05],[.078,.18],[.07,.36],[.044,.6],[.018,.84],[0,1]].map(([a,b])=>new T.Vector2(a,b)),10),fires=crowd(drop,fire,4,f=>[f.w,f.h,f.w,f.blown]);fires.push(...flames.map(p=>{const t=terrace[p]==='T',[x,y,z]=square(p);return {o:group(yard,t?x+.29:x,y+(t?.695:.22),t?z+.29:z),size:1,yaw:0,w:t?.7:1.7,h:t?.19:.46,blown:0}}))

 // Six windbreaks on loan from the cove. Rolled up they lie in a heap, and on a square each stands on four poles with striped cloth all round.
 const STRIPES=[CRIMSON,0x2f8f9a,AMBER,0x2f6394,0xd9723a,0x4f8a4a],booth=[[],[],[]],roll=[[],[],[]],KEY=0x00ff00
 each(4,s=>{const a=s*pi/2,at=(x,z,y)=>[cos(a)*x+sin(a)*z,y,cos(a)*z-sin(a)*x];fly(ridge,10,1,(u,v)=>at((u-.5)*.7,.35,.12+v*.52),i=>i%2?PALE:KEY,1,booth);fly(ridge,1,5,(u,v)=>{const [x,,z]=at(-.35,.35);return [x+.024*sin(v*2*pi),u*.74,z+.024*cos(v*2*pi)]},()=>DEEP,0,booth);fly(ridge,1,5,(u,v)=>{const [x,,z]=at(-.35,.35);return [x+.035*sin(v*2*pi),.72+.05*u,z+.035*cos(v*2*pi)]},()=>k.c.gold,0,booth)})
 fly(ridge,8,8,(u,v)=>[(u-.5)*.74,.08+.08*cos(v*2*pi),.08*sin(v*2*pi)],i=>i%2?PALE:KEY,0,roll);both(s=>{fly(ridge,1,8,(u,v)=>[s*(.37+.002*u),.08+.08*u*cos(v*2*pi),.08*u*sin(v*2*pi)],()=>0xd8cfb8,0,roll);fly(ridge,1,5,(u,v)=>[s*(.36+.09*u),.08+.022*cos(v*2*pi),.022*sin(v*2*pi)],()=>DEEP,0,roll)})
 const canvas=new T.MeshLambertMaterial({vertexColors:true,side:2});canvas.look={name:'canvas',bend:`if(color.g>.9&&color.r<.1){int i=int(grow.w+.5);tint=${STRIPES.slice(0,5).map((c,i)=>{const {r,g,b}=new T.Color(c);return 'i=='+i+'?vec3('+[r,g,b].map(v=>v.toFixed(3))+'):'}).join('')}vec3(${(({r,g,b})=>[r,g,b].map(v=>v.toFixed(3)))(new T.Color(STRIPES[5]))});}
{float w=sin(uv.x*3.1416)*smoothstep(.1,.4,position.y);vec2 c=normalize(position.xz+1e-4);at.xz+=c*w*(.035+.014*sin(time*7.+uv.y*2.+spot.x*3.));}`,skin:'extra+=base.rgb*above*.2;'}
 const shape=a=>{const g=new T.BufferGeometry;for(const [i,[name,n]] of [['position',3],['uv',2],['color',3]].entries())g.setAttribute(name,new T.Float32BufferAttribute(a[i],n));return g}
 const HEAP=[-2.5,3.62],booths=crowd(shape(booth),canvas,6,f=>[1,f.size,1,f.kind]),rolls=crowd(shape(roll),canvas,6,f=>[1,1,1,f.kind]),screens1=count(6,j=>{
  const b={o:own(group(yard)),size:0,kind:j},r={o:own(group(yard)),size:1,kind:j};booths.push(b);rolls.push(r)
  return {b,r,on:-1,at:0,home:[HEAP[0]+(j<3?(j-1)*.05:j<5?.04*(j-4):0),.02+(j<3?0:j<5?.145:.29),HEAP[1]+(j<3?(j-1)*.17:j<5?(j-3.5)*.17:0)]}
 })
 box(yard,DEEP,HEAP[0],-.02,HEAP[1],.95,.1,.64)
 const plots=count(50,i=>{const g=i<49?parts(yard,'lee',i,...square(i)):parts(yard,'lee',i,HEAP[0],.1,HEAP[1]),m=i<49?box(g,PALE,0,.4,0,SQ-.02,.8,SQ-.02):box(g,PALE,0,.16,0,1.1,.5,.8);m.layers.set(1);return m})

 // What the wind does up here: ribbons that run over the squares, from one side and then the next. Where something stands in their way they go up over it,
 // and come down again two squares behind.
 const RIBS=3*7,LONG=9,air=new T.BufferGeometry;air.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(RIBS*LONG*6),3));air.setIndex(count(RIBS*(LONG-1),n=>{const a=((n/(LONG-1)|0)*LONG+n%(LONG-1))*2;return [a,a+2,a+1,a+1,a+2,a+3]}).flat());air.boundingSphere={center:new V,radius:9}
 const gusts=new T.Mesh(air,new T.MeshBasicMaterial({color:0xf6fbfd,transparent:true,opacity:.8,side:2,depthWrite:false}));yard.add(gusts);gusts.material.look={name:'ribs',skin:'base.a*=smoothstep(1.2,4.,length(near));'};gusts.castShadow=false;gusts.raycast=()=>{};gusts.frustumCulled=false
 // Which square lies `r` squares down the wind in lane `c`, when it comes from the back, the right, the front or the left.
 const run=(s,c,r)=>r<0||r>6?-1:s===0?r*7+c:s===1?c*7+6-r:s===2?(6-r)*7+c:c*7+r,where=(s,c,r)=>{const u=(c-3)*SQ,v=(r-3)*SQ;return s===0?[u,v]:s===1?[-v,u]:s===2?[u,-v]:[v,u]}
 const TURN=2900;let state=[],heights=[]
 function wind(ease,now,s,a,done){
  const stands=i=>i>=0&&(a[i]||terrace[i]!=='.'),key=a.join('');if(key!==state[0]){state=[key,calm(a)];heights=count(4,s=>count(7,c=>count(13,r=>[0,1,2].some(n=>stands(run(s,c,r-3-n)))?1:0)))}
  const ok=state[1],near=s.far<20&&!s.still&&world.climate(18.7,-52.6)[2]>.3,side=s.still?-1:(now/TURN|0)%4,t=now/TURN%1,front=-3.2+t*13,v=air.attributes.position.array
  gusts.visible=near
  if(near){each(RIBS,n=>{
   const c=n%7,head=front-(n/7|0)*1.15-.55*abs(sin(n*37.7)),l=heights[side][c],high=r=>{const q=clamp((r+3)/12)*12,i=min(11,q|0);return mix(l[i],l[i+1],soft((q-i)*1.6-.3))}
   each(LONG,j=>{const f=j/(LONG-1),r=head-f*1.7,[x,z]=where(side,c+.16*sin(r*1.9+n),r),w=.026*sin(pi*f)*clamp((r+3)*1.5)*clamp((9-r)*1.5),y=.34+.12*sin(n*3)+.72*high(r),o=(n*LONG+j)*6,[p,q]=side%2?[0,w]:[w,0];v[o]=x-p;v[o+1]=y;v[o+2]=z-q;v[o+3]=x+p;v[o+4]=y+.02;v[o+5]=z+q})
  });air.attributes.position.needsUpdate=true}
  flames.forEach((p,n)=>{
   // How far down the wind it stands decides when the gust gets there.
   const [x,z]=at7(p).map(q=>round(q/SQ)+3),r=[z,6-x,6-z,x],bad=[0,1,2,3].filter(i=>!ok[n][i]),i=s.still?bad[0]??-1:ok[n][side]?-1:side,hit=i>=0&&(s.still||front>r[i]&&front<r[i]+4.4),f=fires[n]
   if(hit)f.yaw=[0,-pi/2,pi,pi/2][i];f.blown=s.still?hit?1:0:f.blown+((hit?1:0)-f.blown)*(hit?.35:.12)
  })
  const c=glows.attributes.color;let moved=false
  each(16,n=>{const to=ok[n>>2][n&3]?1:0,was=lit[n]??to,q=lit[n]=ease(was,to);if(q!==was||c.array[n*18]===0){moved=true;const d=dull[terrace[flames[n>>2]]==='T'?1:0];each(6,j=>c.array.set([mix(d.r,warm.r,q),mix(d.g,warm.g,q),mix(d.b,warm.b,q)],n*18+j*3))}});if(moved)c.needsUpdate=true
  // The cards shake as long as wind gets in anywhere, and hardest when it gets in at the table.
  const missing=ok.flat().filter(q=>!q).length,own1=ok[0].filter(q=>!q).length,amp=s.still||done?0:.004*own1+.0012*missing
  floors.forEach((g,f)=>{g.rotation.z=amp*(f+1)*sin(now*.031+f*2);g.position.x=amp*.5*(f+1)*sin(now*.043+f)})
 }
 // A windbreak that has been put down rolls over to its square, stands up there and opens.
 function shelter(ease,a){
  const want=count(49,i=>i).filter(i=>a[i]);for(const q of screens1)if(q.on>=0&&!a[q.on])q.on=-1
  for(const i of want)if(!screens1.some(q=>q.on===i))screens1.filter(q=>q.on<0).at(-1).on=i
  for(const q of screens1){
   const {b,r,on}=q;if(on>=0)q.to=on;const t=q.at=ease(q.at,on>=0?1:0),p=on>=0||t?square(q.to??0):q.home,u=clamp(t/.7)
   r.o.position.set(mix(q.home[0],p[0],u),mix(q.home[1],p[1],u)+.7*sin(pi*u),mix(q.home[2],p[2],u));r.size=t<.8?1:0;b.o.position.set(...p);b.size=t<.7?0:.15+.85*soft((t-.7)/.3)
  }
  plots.forEach((m,i)=>{if(i<49){const h=a[i]?1:.15;m.scale.y=h;m.position.y=.4*h}})
 }

 // One wall is left of the first hut. Somebody has painted on it what the wind does.
 const wall=put(17.2,-56.7,.1,'gusts');for(const [i,w] of [.5,.42,.55,.47,.5,.44,.38].entries())box(wall,i%2?WOOD:DEEP,-1.42+[0,.47,.96,1.48,1.98,2.46,2.88][i],1.02+.12*sin(i*5),0,w-.02,2.1+.24*sin(i*5),.06)
 for(const y of [.5,1.66])box(wall,DEEP,-.02,y,-.07,3.3,.13,.07);both(s=>{rod(wall,DEEP,[s*1.2,1.7,-.1],[s*1.35,-.1,-1.2],.055);rod(wall,ROPE,[s*1.55,1.9,.05],[s*2.1,0,.7],.014)})
 art(wall,-.05,1.13,.045,2.6,1.62,c=>{
  fill(c,'#e9e6d8');const ink='#3b4450'
  // The wind comes from the left, goes over a windbreak, and only comes down behind the second square.
  c.lineCap='round';for(let n=0;n<3;n++){const y=22+n*9,h=7+n*2.500;c.strokeStyle='#5f8a9e';c.lineWidth=1.700;c.beginPath();c.moveTo(4,y);c.lineTo(20,y);c.bezierCurveTo(27,y,27,h,35,h);c.lineTo(68,h);c.bezierCurveTo(78,h,79,y,87,y);c.lineTo(95,y);c.lineTo(92,y-2.500);c.moveTo(95,y);c.lineTo(92,y+2.500);c.stroke()}
  for(let i=0;i<5;i++){c.fillStyle=i%2?'#f6f1e4':'#c8402c';c.fillRect(31+i*2.600,24,2.600,25)}
  for(const [i,x] of [31,47,63].entries()){c.fillStyle=i?'#f2c14e':'#a9b0b0';c.fillRect(x,49,14,4.500)}
  for(const x of [54,70]){c.fillStyle='#e8762c';c.beginPath();c.moveTo(x,27);c.quadraticCurveTo(x+5,39,x,44);c.quadraticCurveTo(x-5,39,x,27);c.fill();line(c,ink,1.600,x,43,x,49)}
  for(const [i,l] of ['WHATEVER STANDS IN THE WIND','KEEPS TWO SQUARES','BEHIND IT CALM.','A FLAME WANTS CALM','FROM ALL FOUR SIDES.'].entries())label(c,l,50,61+i*8.300+(i>2?1.500:0),7.200,ink)
 })
 // Out over the edge goes a gangway of planks, with a rope on each side, to a rock with nothing behind it.
 // It points a little to the south, so that whoever walks out on it has the Needle in the picture, and the two stones on the way there.
 const quay=group(ridge,9.7,0,2,-.11);each(12,i=>box(quay,i%3?WOOD:DEEP,i*.36,-.03,0,.33,.08,1.24))
 both(s=>{box(quay,DEEP,2,-.14,s*.5,4.4,.14,.12);const top=[];each(4,i=>{const x=.05+i*1.35,z=s*.62;cyl(quay,DEEP,x,.36,z,.045,1.1,.05,8);top.push([x,.84,z])});each(3,i=>{rope(quay,top[i],top[i+1],.05);rope(quay,...[top[i],top[i+1]].map(([a,b,c])=>[a,b-.4,c]),.05)})})

 // ── For over the table ──
 // A long line of small flags. It hangs to and fro between two posts, three times, as stiff as boards. Later it goes through the air and hangs in the meadow.
 const [A,B]=[[31.7,-53.2],[34.1,-50.9]].map(([x,z])=>{const g=put(x,z,LEE);cyl(g,DEEP,0,.95,0,.05,2.4,.07,8);ball(g,k.c.gold,0,2.18,0,.07);return from(g,0,2.02,0)})
 const between=(a,b,f,sag)=>a.map((v,n)=>mix(v,b[n],f)-(n===1?4*sag*f*(1-f):0)),near3=(x,y,z)=>ridge.worldToLocal(new V(x,y,z)).toArray()
 let hooks;const hook=()=>hooks??=(k.who.poles||[S.poleWest,S.poleEast].map(([x,z,y])=>[x,y+3.4,z])).map(p=>near3(...p))
 // `gone` is how far it is on its way. Every point of it sets off a little after the one in front.
 let gone=0
 const along=s=>{
  const u=min(2.999,s*3),r=u|0,q=between(A,B,r%2?1-u+r:u-r,.1);q[1]-=r*.56;if(!gone)return q
  const p=between(...hook(),s,.6);if(gone>=1)return p
  const t=clamp(gone*1.12-s*.12),w=sin(pi*t),e=soft(t);return [mix(q[0],p[0],e)+w*(5+.8*sin(gone*26-s*7)),mix(q[1],p[1],e)+w*(6+.7*sin(gone*31-s*9)),mix(q[2],p[2],e)+w*(4+.6*sin(gone*22-s*6))]
 }

 // ── Thursday's kite ──
 // Red, with a dark square in the middle: that means storm. It has been hanging on a rock in the sea, and later it stands over the ridge.
 const SNAG=near3(59.35,18.4,-47),SKY=near3(17.2,21.8,-49.8),kited=[[],[],[]],tailed=[[],[],[]],kite=group(alive,...SNAG),tail=group(alive);kite.rotation.order='YXZ'
 fly(ridge,8,9,(u,v)=>{const y=.95-2.4*v,w=v<.3?v/.3:(1-v)/.7,x=(u-.5)*2*w;return [x*.95,y,-.14*(1-x*x)*sin(pi*v)]},(i,j)=>j>1&&j<5&&i>2&&i<5?0x26303c:i<4?CRIMSON:shade(CRIMSON,.82),.12,kited)
 for(const [a,b] of [[[0,.98],[0,-1.48]],[[-.98,.23],[.98,.23]]])fly(ridge,1,4,(u,v)=>[mix(a[0],b[0],u)+(a[0]?0:.017*cos(v*2*pi)),mix(a[1],b[1],u)+(a[0]?.017*cos(v*2*pi):0),-.03+.017*sin(v*2*pi)],()=>DEEP,0,kited)
 // Its tail has a frame of its own, because it goes where the wind goes.
 fly(ridge,22,1,(u,v)=>[u*3.6,-.5*u-.22*sin(u*7)+(v-.5)*.045,.16*sin(u*9)],()=>PALE,1.5,tailed);each(7,i=>{const u=(i+1.3)/7.6;both(s=>fly(ridge,1,1,(a,b)=>[u*3.6+.03+.05*a,-.5*u-.22*sin(u*7)+s*a*.19,.16*sin(u*9)+(b-.5)*(.05+.22*a)],()=>[CRIMSON,AMBER,PALE][i%3],1.5*u,tailed))})

 // ── What is made of string ──
 // The line with its 21 flags, and the string of the kite. One shape, worked out anew for as long as something in it moves.
 const MANY=21,KNOTS=64,CORD=20,cords=new T.BufferGeometry,POINTS=(KNOTS+CORD)*2+MANY*5,HUES=[CRIMSON,AMBER,0x2f8f9a,SEA,0x5f9a5a].map(c=>new T.Color(c)),SALT=new T.Color(0xf3f1e8),twine=new T.Color(ROPE),ink=new T.Color
 for(const n of ['position','color'])cords.setAttribute(n,new T.Float32BufferAttribute(new Float32Array(POINTS*3),3))
 cords.setIndex([...count(KNOTS+CORD-1,i=>i===KNOTS-1?[]:[i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2]),...count(MANY,i=>{const n=(KNOTS+CORD)*2+i*5;return [n,n+2,n+1,n+1,n+2,n+3,n+2,n+4,n+3]})].flat())
 {const m=new T.Mesh(cords,new T.MeshLambertMaterial({vertexColors:true,side:2}));alive.add(m);m.frustumCulled=false;m.castShadow=true;m.raycast=()=>{}}
 const dot3=(n,q,c)=>{cords.attributes.position.array.set(q,n*3);cords.attributes.color.array.set([c.r,c.g,c.b],n*3)}
 let salt,wet
 function washing(t,moves){
  for(let i=0;i<KNOTS;i++){const [x,y,z]=along(i/(KNOTS-1));dot3(i*2,[x,y+.012,z],twine);dot3(i*2+1,[x,y-.012,z],twine)}
  // As long as there is salt in them each stands off the way it dried. Wet ones hang, and dry ones fly.
  const air=gone&&gone<1?1.2:gone?.2:(1-salt)*(1-wet)*1.15
  for(let i=0;i<MANY;i++){
   const m=(i+.5)/MANY,[l,r]=[-.0145,.0145].map(d=>along(m+d)),u=r[0]-l[0],v=r[2]-l[2],d=hypot(u,v)||1,w=u*.5-v*.86<0?-1:1
   const lean=gone?air*(1+.35*sin(t*9+i*1.7)):salt*1.15*sin(i*2.4+1)+air*(1+moves*.3*sin(t*9+i*1.7)),n=[v/d*w*sin(lean),-cos(lean),-u/d*w*sin(lean)],down=(q,h)=>q.map((e,j)=>e+n[j]*h*.42),to=(p,q,f)=>p.map((e,j)=>mix(e,q[j],f)),mid=to(l,r,.5),o=(KNOTS+CORD)*2+i*5
   ink.copy(HUES[i%5]).lerp(SALT,.88*salt).multiplyScalar(1-.45*wet);for(const [j,q] of [l,r,down(to(l,mid,.5),.5),down(to(r,mid,.5),.5),down(mid,1)].entries())dot3(o+j,q,ink)
  }
 }
 // From the kettle up to the kite. What is thin gets a little thicker from afar, or nobody would see it.
 const cord=(a,b,far)=>{const w=.007+.0009*far;for(let i=0;i<CORD;i++){const q=b?between(a,b,i/(CORD-1),1.1):SNAG,n=(KNOTS+i)*2;dot3(n,q.map((v,j)=>v+(j===0?w:0)),twine);dot3(n+1,q.map((v,j)=>v-(j===0?w:0)),twine)}}

 // ── Mica at one end ──
 // In a film Mica carries things. Whoever sits on Pip's bag meanwhile is made so small that nobody counts two.
 const courier=group(alive),bird=k.mica(courier);courier.scale.setScalar(.7);courier.visible=false;if(bird)bird.flies=true
 const carries=(p,q)=>{const pal=ridge.parent.getObjectByName('pal');courier.visible=!!p;pal?.scale.setScalar(p?.001:.64);if(!p)return;courier.position.set(...p);if(q)courier.rotation.y=atan2(q[0]-p[0],q[2]-p[2])}
 // `loose` is how far the kite has come: at 1 it is over the hut, at 2 high up on its string.
 let loose=k.D.needle?2:0
 const HUT=near3(28.75,18.6,-55),kiteAt=v=>v<=1?between(SNAG,HUT,soft(v),0).map((q,n)=>q+(n===1?3.4*sin(pi*v):0)):between(HUT,SKY,soft(v-1),0)
 function kites(t,moves,far){
  const up1=clamp(loose-1),free=clamp(loose*8),p=kiteAt(loose),s=1+up1*.55
  if(moves&&loose)for(const n of [0,1,2])p[n]+=up1*[.7*sin(t*.41),.55*sin(t*.63+1),.6*sin(t*.37+2)][n]+(1-up1)*free*.12*sin(t*5+n)
  kite.position.set(...p);kite.scale.setScalar(s)
  // On the rock it lies against the stone and trembles. On the string it stands with its face to whoever holds it.
  kite.rotation.set(mix(-.32,mix(-.9,-.62,up1),free)+moves*(.05+.03*up1)*sin(t*(loose?1.7:13)),mix(-1.15,2.15,free)+moves*up1*.16*sin(t*.53),mix(.42,0,free)+moves*up1*.12*sin(t*.71))
  tail.position.copy(kite.localToWorld(new V(0,-1.45,0)));ridge.worldToLocal(tail.position);tail.rotation.set(0,LEE,mix(-.5,-.3,free));tail.scale.setScalar(s)
  cord(near3(28.75,14.25,-56.2),loose>1?kite.position.toArray():null,far)
 }

 // ── Five dark slates ──
 // Three flat ones on each of the rocks. Sun makes them glow, and then warm air goes up from there.
 const glowing=new T.BufferGeometry,slab1=[[],[],[]],SIDES=8,beds=slates.map(([x,z,y],i)=>{
  const g=parts(ridge,'needle',i,x-29,y-13,z+56);[[0,0,1.42,0,.13],[.12,-.1,1.08,.13,.13],[-.16,.12,.62,.26,.11]].forEach(([u,v,r,low,h],n)=>{
   const rim=j=>{const a=j/SIDES*2*pi+i*1.3+n*.8,k=r*(1+.16*sin(j%SIDES*2.6+i*2+n));return [u+sin(a)*k,v+cos(a)*k]},c=new T.Color(shade(0x343c46,.86+.16*n)),add=(e,a,b,hot)=>{slab1[0].push(x-29+a,y-13+e,z+56+b);slab1[1].push(hot,i);slab1[2].push(c.r,c.g,c.b)}
   each(SIDES,j=>{const [a,b]=rim(j),[d,e]=rim(j+1);add(low+h,u,v,1);add(low+h,a,b,.45);add(low+h,d,e,.45);for(const [p,q,t,o] of [[a,b,low+h,.4],[a,b,low,.1],[d,e,low+h,.4],[d,e,low+h,.4],[a,b,low,.1],[d,e,low,.1]])add(t,p,q,o)})
  })
  const m=box(g,PALE,0,.35,0,3.1,1.1,3.1);m.layers.set(1);// The air over the far one begins a little higher, or one would do and nobody would need the other.
  const lift={x,z,r:i===1?1.8:2.1,low:i===1?y+.6:y,top:y+LIFT,on:false};world.lifts.push(lift);return {m,lift,heat:0}
 })
 for(const [i,[name,n]] of [['position',3],['uv',2],['color',3]].entries())glowing.setAttribute(name,new T.Float32BufferAttribute(slab1[i],n))
 const ember=new T.MeshLambertMaterial({vertexColors:true}),still1=slab1[1].slice();ember.look={name:'ember',skin:'{float q=st.x*(.86+.14*sin(time*1.9+at.x*2.));base.rgb=mix(base.rgb,vec3(.62,.17,.05),q*.8);extra+=vec3(1.,.34,.08)*q*q*.55;}'}
 {const m=new T.Mesh(glowing,ember);alive.add(m);m.raycast=()=>{};m.castShadow=false}
 // Two stay warm. Whoever stands on one of them, or hangs over it, hears it hum.
 let hum=0
 function warmth(ease,now,a,s){
  let moved=false
  beds.forEach((b,i)=>{const on=b.lift.on=a.includes(i),was=b.heat;b.heat=ease(was,on?1:0);if(b.heat!==was)moved=true;b.m.visible=!on||s.jar>=0})
  if(moved||!warmth.done){warmth.done=true;const uv=glowing.attributes.uv;for(let n=0;n<uv.count;n++)uv.array[n*2]=still1[n*2]*beds[still1[n*2+1]].heat;uv.needsUpdate=true}
  if(now>hum&&!s.still){const {at}=k.pip,near=min(...beds.map(({lift:l})=>l.on&&at.y>l.low-3&&at.y<l.top+3?hypot(at.x-l.x,at.z-l.z):99));hum=now+900;if(near<9){const v=.028*(1-near/11);s.tone(147,1.1,0,v);s.tone(220+30*sin(now*.0007),.9,.2,v*.5)}}
 }

 // ── Gulls ──
 // They hang over the edge, where the wind goes up. As soon as a slate is warm one of them goes there, and circles up in the warm air for as long as it lasts.
 const feather=new T.MeshLambertMaterial({vertexColors:true});feather.look={name:'glider',bend:`{float f=abs(position.x),b=grow.w;vec3 q=position*grow.x;q.y+=f*(.10+(.05+.5*b)*sin(time*(1.3+6.*b)+spot.y*3.))*grow.x;
float r=grow.z;q=vec3(q.x*cos(r)-q.y*sin(r),q.x*sin(r)+q.y*cos(r),q.z);float s=sin(spot.w),c=cos(spot.w);vec3 o=(model*vec4(spot.xyz,1.)).xyz;at=o+vec3(q.x*c+q.z*s,q.y,q.z*c-q.x*s);lean=vec3(normal.x*c+normal.z*s,normal.y,normal.z*c-normal.x*s);}`}
 const flock1=crowd(cast(T,'flyer'),feather,6,f=>[.62,0,f.roll,f.beat]);const birds=count(5,i=>{const b={o:group(alive),size:1,yaw:0,roll:0,beat:0,at:null};flock1.push(b);return b}),PERCH=[[44.6,15.4,-57],[42.8,16.8,-48.8],[46.5,18.4,-60.5],[36,17.4,-69.4],[62.4,20.4,-41]].map(p=>near3(...p))
 function gulls(t,dt,a,still){
  birds.forEach((b,i)=>{
   const lift=i<2&&a[i]>=0&&beds[a[i]].lift,q=t*.55+i*pi,p=PERCH[i].map((v,n)=>v+(still?0:[.9*sin(t*.31+i*2),.6*sin(t*.47+i),.8*sin(t*.23+i*3)][n]))
   const to=lift?[lift.x-29+cos(q)*1.5,lift.top-13-.8+.4*sin(t*.4+i),lift.z+56-sin(q)*1.5]:p;b.at??=to
   const way=to.map((v,n)=>v-b.at[n]),d=hypot(...way),step=still?1:min(1,dt*(d>4?1.1:2.6));for(const n of [0,1,2])b.at[n]+=way[n]*step
   // Somebody on the way flies there, somebody in the warm air goes round, and everybody else has their face in the wind.
   const yaw=d>3.5?atan2(way[0],way[2]):lift?q+pi:LEE+pi+.2*sin(t*.4+i),by=atan2(sin(yaw-b.yaw),cos(yaw-b.yaw));b.yaw+=by*(still?1:min(1,dt*3));b.roll=still?0:mix(b.roll,d>3.5?by*.4:lift?-.42:.12*sin(t*.7+i*2),min(1,dt*3));b.beat=mix(b.beat,d>3.5?1:0,min(1,dt*2))
   b.o.position.set(...b.at)
  })
 }

 // ── Steps down to the sea ──
 // They went all the way to the beach once. The lower half was not tied.
 const jetty=can(group(ridge),'wood',0,'They went down to the beach once. The lower half was not tied.');jetty.userData.poke.name='Steps';{const Z=-5.9,X=i=>11.2+i*.4,Y=i=>-.34-i*.235
  each(8,i=>box(jetty,i%3?WOOD:DEEP,X(i)+.2,Y(i)-.04,Z,.36,.08,1.24));each(4,i=>box(jetty,i%2?WOOD:DEEP,X(8)+.17+i*.34,Y(8)-.04,Z,.31,.08,1.5))
  both(s=>{const z=Z+s*.56;rod(jetty,DEEP,[X(0)-.1,Y(0)-.02,z],[X(8)+.1,Y(8)-.16,z],.06);rod(jetty,DEEP,[X(8)-.1,Y(8)-.13,z],[X(8)+1.6,Y(8)-.13,z],.05);rod(jetty,DEEP,[X(8)+1.2,Y(8)-.1,z],[X(5)+.3,Y(8)-2.1,z*.99],.05)
   // Where the rest has broken off, the beams end in splinters.
   rod(jetty,DEEP,[X(8)+1.4,Y(8)-.12,z],[X(8)+1.9,Y(8)-.42-.1*s,z],.04);const top=[[X(0)-.05,Y(0)+.9,z],[X(4),Y(4)+.9,z],[X(8)+.1,Y(8)+.9,z],[X(8)+1.35,Y(8)+.86,z+s*.14]];for(const [x,y,q] of top)rod(jetty,DEEP,[x,y-1,q],[x,y+.06,q],.036);for(const i of [0,1,2])rope(jetty,top[i],top[i+1],.05,.016)
   rope(jetty,top[3],[X(8)+1.7,Y(8)-.3,z+s*.1],.02,.014)})}

 // ── The Needle ──
 // Room for three, and a sign. Whoever put it up had a hammer with them, and time.
 const board=(p,y,w,h,words,ink1,paper,edge)=>{box(p,edge,0,y,.05,w+.06,h+.06,.045);art(p,0,y,.075,w,h,c=>{fill(c,paper);label(c,words,50,54,64,ink1)})}
 const sign=can(group(rock,-2.75,0,-.9,1.25),'wood',.012,'“DANGER.” Below it: “Nice view.”<br>Somebody has carried it up here, and a hammer as well.');Object.assign(sign.userData.poke,{name:'Two signs',far:true});both(s=>{box(sign,DEEP,s*.5,.78,0,.08,1.76,.08);ball(sign,SLATE,s*.52,.02,.03,.17,.12,.15)});board(sign,1.4,1.14,.32,'DANGER.','#fff4d8','#24508a',0x17355f);{const low=group(sign,.02,0,0);low.rotation.z=-.035;board(low,1,1.04,.28,'Nice view.','#5b3a12','#f7d98a',0xc98a2c)}
 // Three pairs of soles in white paint. Two of them stand very close together.
 const soles=can(group(rock),'stone',0,'Three pairs of soles in white paint. Two of them have to like each other.');for(const [x,z,a] of [[-.95,-.25,.12],[-.95,.2,-.1],[.5,1.35,.5]])both(s=>{const g=group(soles,x,.012,z,a-pi/2);for(const [u,w,h] of [[.06,.052,.085],[-.09,.042,.05]]){const d=disk(g,0xf2efe4,s*.075,0,u,1,.012);d.rotation.set(0,0,0);d.scale.set(w,1,h)}})
 const rack=can(group(rock,1.55,0,1.75),'metal',.05,'An umbrella stand, screwed to the rock. Somebody was expecting visitors.');cyl(rack,SEA,0,.28,0,.15,.5,.13,18);hoop(rack,k.c.gold,0,.53,0,.15,.014).rotation.x=pi/2;hoop(rack,k.c.gold,0,.12,0,.137,.012).rotation.x=pi/2;cyl(rack,0x18263a,0,.525,0,.135,.02,.135,18);cyl(rack,IRON,0,.015,0,.19,.03,.2,18)
 // The kite answers with a box of its own, as long as it is up here.
 const prey=parts(rock,'needle',5,1.35,4.4,-1,-1.15);box(prey,PALE,0,-.2,0,2.3,2.9,1).layers.set(1)

 // ── Small clouds ──
 // One has gone into the wrong end of a windsock, and one sits on the very top of the Needle and looks about.
 const stray=(p,x,y,z,size,id)=>{const g=own(group(p,x,y,z,0,id));world.puff(g,0,0,0,size);const m=ball(g,PALE,0,0,0,size*.8);m.layers.set(1);return g}
 stray(poles[2][0],-1.02,poles[2][1]-.1,0,.5,'sock');stray(rock,3.8,14.75,-2.5,1.5,'top')

 // ── Signe ──
 // She stands the other way round from how she was drawn, so that the wind comes from her other side and she can see who comes up the path.
 // By the hut, at the edge of the terrace, at the table, and under the kite: she changes places while nobody looks, and is only ever at one of them.
 const hosts=[[27.3,-55.4,.25],[20.5,-56.5,.1],[17.8,-53.5,0,.05],[27.3,-55.4,.25]].map(([x,z,a,up=0],i)=>{const g=own(put(x,z,a,'her'));g.position.y+=up;g.scale.x=-1;g.userData.who='Signe';g.visible=!i;for(const m of [cyl(g,SEA,0,.6,0,.2,1.2,.2,12),ball(g,PALE,0,1.35,0,.2)]){m.layers.set(1);m.userData.baked=m.material}k.people.push(g);return g})
 const signe=k.embody(hosts[0],'signe',stander),{act}=signe;signe.act=(dt,now)=>{signe.look=-signe.look;act(dt,now)}
 const held=(g,o,...p)=>{g.updateWorldMatrix(true,false);return g.worldToLocal(o.localToWorld(new V(...p))).toArray()},ends1=[held(hosts[0],kettle,0,-.02,0),held(hosts[1],box1,-.2,1.62,.2)],end1=ends1[0].slice(),leans=habits.signe(k,signe,end1)
 let stage=0
 const plate=[hosts[0],'her',0,1.9,0],placed=n=>{if(n===stage)return;const g=hosts[n];hosts[stage].visible=false;stage=n;g.visible=true;g.add(signe.group);g.userData.figure=signe;signe.host=k.who.signe=targets.her[0]=plate[0]=g;if(n<2)end1.splice(0,3,...ends1[n]);leans(n<2);signe.change(n<2?'signe':n<3?'calm':'free')}
 k.who.signe=hosts[0]

 // Both hands in front of her, over the table, holding something that weighs nothing.
 const holding=h=>({armR:[-.95-.25*h,.1,.1],foreR:[-.55-.25*h,-.3,0],armL:[-.95-.25*h,-.1,-.1],foreL:[-.55-.25*h,.3,0]})

 // ── Put together ──
 const sew=(all,p)=>{const g=new T.BufferGeometry;for(const [i,[name,n]] of [['position',3],['uv',2],['color',3]].entries())g.setAttribute(name,new T.Float32BufferAttribute(all[i],n));const m=new T.Mesh(g,gale);p.add(m);m.castShadow=true;m.raycast=()=>{};return m}
 sew(flown,alive);sew(kited,kite);sew(tailed,tail)
 k.batch(T,[ridge,rock],[alive])

 // ── What can be done, and what comes of it ──
 const over=(o,x,y,z,...rest)=>[...o.localToWorld(new V(x,y,z)).toArray(),...rest],out3=p=>ridge.localToWorld(new V(...p)).toArray()
 const spyglass={here:[glass,0,1.2,0,1.75,.2,1.7],there:[onHill.g,.4,3.6,0,1.75,.05,7.4]},targets={
  signal:[mast,-.5,1.7,.2,LEE,.1,3.4],her:[hosts[0],0,1.1,0,.3,.05,1.8],telescope:spyglass.here.slice(),glass:spyglass.here.slice(),log:[log1,0,0,.1,LEE,.1,1],rule:[rule,0,0,.1,LEE,.1,1.2]
 };targets.reply=targets.signal;targets.lee=[yard,0,.4,0,0,.6,6.5];targets.gusts=[wall,-.05,1.13,0,.1,.05,2.9]
 const looks={hill:spyglass.there,house:[world.house,0,9,0,1.99,.04,13],trousers:[inGarden.g,.3,4,0,.6,.06,6],floors:[table,0,.98,0,.12,.44,1.9]}
 let last=0,hushed=false,third=k.D.lee?1:0;const bare=Array(49).fill(0),solved=bare.map((_,i)=>lee.steps.includes(i)?1:0)
 // On the page about the third floor there is no wind to be heard at all.
 const {climate}=world;world.climate=(x,z)=>{const c=climate(x,z);return hushed?[c[0],c[1],0,c[3]]:c}
 // The rack with the line on it answers by the posts, and later over the table. Only then does it belong to the meadow, or nobody could reach it there.
 const wash=parts(ridge,'bunting',0,...between(A,B,.5,0)),cover=box(wash,PALE,0,0,0,1,1,1);cover.layers.set(1)
 const meadow=ridge.parent.children.find(o=>o.position.x===places[9][0]&&o.position.z===places[9][2]);let hangs=-1
 const hang=()=>{
  const there=gone>=1?1:0;if(there===hangs)return;hangs=there
  const [p,q]=there?hook():[A,B],m=between(p,q,.5,there?.45:0);if(there&&meadow){meadow.add(wash);wash.position.copy(meadow.worldToLocal(new V(...out3(m))))}else wash.position.set(m[0],m[1]-.74,m[2])
  wash.rotation.y=atan2(p[2]-q[2],q[0]-p[0]);cover.scale.set(there?9.6:3.5,there?1.3:1.8,.7)
 }
 let notes=0
 return {
  spots:[[mast,'signal',-1.4,3.6,0],[mast,'reply',-1.4,3.6,0],[glass,'telescope',0,1.7,0],plate,[yard,'lee',0,1.4,0],[wall,'gusts',0,2.1,0],[prey,'needle',0,1.4,0],[wash,'bunting',0,1.1,0]],
  targets,machines:{signal:[mast,-.68,2.02,0,LEE,.03,3.95,2.95],reply:[mast,-.68,2.02,0,LEE,.03,3.95,2.95],lee:[yard,0,0,-.5,0,.95,8,7.1]},
  drags:{...Object.fromEntries(['signal','reply'].map(id=>[id,{carry:(i,a)=>i<6?a[i]?strung[i].o:null:i<14?nest[i-6].o:null}])),lee:{carry:(i,a)=>i<49?a[i]?screens1.find(q=>q.on===i)?.b.o:null:screens1.filter(q=>q.on<0).at(-1)?.r.o}},gates:[],looks,
  tales:{glass:[['Through the telescope',({D})=>talks.glass(...D.reply?['On the hill somebody folds a flag, and then folds it again.','The hill. He has seen you looking. He waves with a sock on two needles.']:['The hill. Somebody large is sitting very still in front of a small house.','The hill again. He has moved one hand. It was the wool.']),'Let go',{look:'hill'}]]},
  touch(id){if(id==='telescope')targets.telescope.splice(0,7,...spyglass.there)},
  operate(id,i,a,api){
   const {drag,pick,film,say,tone,jar}=api
   if(id==='signal'||id==='reply'){
    if(i<14){
     tone(150,.07,.03,.05);if(!drag)return rules[id].tap(a,i,api)
     // A drag comes as two moves: what was taken, and where it was let go. On the line it takes that place, and what was there makes room.
     const was=pick();if(was<0){if(i>5||a[i])pick(i);return}
     pick(-1);const held=was<6?a[was]:up(was-6);if(was<6)a[was]=i<6?a[i]:0;if(i<6)a[i]=held
     return
    }
    pulled=1;const r=rules[id].tap(a,i,api);if(r===true){raised=0;return true}
    const who=a.some(Boolean)?sense(a.filter(Boolean))?.who??-1:-1;return film('to'+who,()=>say(r,6000))
   }
   if(id==='lee'){
    // How many sides are calm can be heard as well.
    const on=()=>calm(a).flat().filter(Boolean).length,before=on(),ring=r=>{const n=on();tone(n>before?330+n*24:150,n>before?.16:.07,0,.05);return r}
    if(!drag)return i>48?'Six of them, rolled up. On loan from the cove, and they would like them back.':ring(rules.lee.tap(a,i,api))
    const was=pick();if(was<0){if(i>48||a[i])pick(i);return}
    pick(-1);if(i>48){if(was<49)a[was]=0;return ring()}
    if(!free(i)||a[i])return;if(was<49)a[was]=0;return ring(rules.lee.tap(a,i,api))
   }
   if(id==='needle'){
    if(i===5){
     if(jar>=0)return onKite[jar]
     // From far off one can only see that it is there.
     const {at}=k.pip;return hypot(at.x-59.3,at.z+47)<7&&at.y>13?rules.needle.tap(a,i,api):'It hangs on the very top of a rock in the sea. There is no bridge and no boat.'
    }
    if(jar<0)return 'Dark, flat and cold. The gulls sit down on it and get up again.'
    if(jar===WIND)return 'It dries. It was dry.'
    const old=a[0],r=rules.needle.tap(a,i,api);if(jar!==SUN)return tone(196,.5,0,.05),tone(131,.7,.2,.05),r||'It was cold already.'
    each(4,n=>tone(196*2**([0,4,7,12][n]/12),.7,n*.13,.045));return old>=0&&!a.includes(old)?'It gets warm, and the air climbs up from it. Another one has gone cold.':'It gets warm, and the air climbs up from it.'
   }
   if(id==='bunting'){const r=rules.bunting.tap(a,i,api);if(jar<0&&!hangs&&a[2]&&r!==true)return film('bunting',()=>say(r,7000));return r}
   return rules[id].tap(a,i,api)
  },
  film(name,{tone}){
   const hill=[onHill.g,.4,3.6,0],pull=t=>{const n=round(t*8);if(n!==hoisted){hoisted=n;tone(196+n*22,.09,0,.05)}};let hoisted=-1
   // Up they go. Then one sees who reads it, wherever that is.
   if(name.startsWith('to')){
    const to=[[inCove.g,0,2.6,0],[inGarden.g,0,2.6,0],hill][+name.slice(2)],end=to?.36:1
    return {time:to?4400:1700,still:true,draw(t){hoist=min(1,t/.33);if(t<.33)pull(t/.33);if(t===1)hoist=0},
     fly:t=>!to||t<end?over(mast,-.68+.7*soft(t/.33),2.02+3.6*soft(t/.33),0,LEE,.03-.1*soft(t/.33),4.4,30):over(...to,to===hill?1.75:.5,.09,11-1.6*t,30)}
   }
   if(name==='signal')return {time:5200,still:true,draw(t){const n=t<1?round(clamp((t-.16)/.66)*6):6;if(n!==answered){answered=n;tone(262+n*33,.12,0,.05)}},fly:t=>over(...hill,1.75,.06,9.4-2*soft(t),30)}
   if(name==='reply')return {time:6200,still:true,draw(t){const n=t<1?6-round(clamp((t-.06)/.4)*6):6;if(n!==answered){answered=n;if(t<1)tone(392-n*22,.1,0,.04)}evening=t<1?clamp((t-.58)/.3):1;if(evening>0&&evening<1)pull(evening)},
    fly:t=>t<.52?over(...hill,1.75,.06,7.4+1.4*t,30):over(inGarden.g,.3,3.4,0,.6,.06,8.4-2*t,30)}
   // The third floor comes down from her two hands, and nothing moves.
   if(name==='lee')return {time:4600,still:true,draw(t){third=max(.001,clamp((t-.1)/.62));signe.rest=t<.9?holding(1-soft((t-.1)/.62)):{};if(t>.72&&!floors[2].set){floors[2].set=true;tone(1568,.05,0,.03);tone(1976,.05,.05,.025)}},fly:t=>over(table,0,1.02,0,.12,.44,2.7-.8*soft(t),30)}
   // Mica pulls it off the rock and takes it along.
   if(name==='needle')return {time:5200,still:true,draw(t){loose=t<.3?.0001:.0001+.62*((t-.3)/.7)**1.5;const p=kiteAt(loose),u=soft(t/.24),q=[p[0]-.1,p[1]+.55,p[2]+.1],from1=near3(57.2,15.4,-45.6);if(t===1)return carries();carries(q.map((v,n)=>mix(from1[n],v,u)),t<.24?q:kiteAt(loose+.02));if(t>.26&&t<.3)pull(t*9)},
    fly:t=>{const p=out3(kiteAt(.62*clamp((t-.34)/.66)**1.5));return [p[0],p[1]-.4,p[2],1.05-.35*soft(t),-.02,5.6+5*soft((t-.2)/.8),36]}}
   // Then it goes up on its string, and stays there.
   if(name==='home')return {time:6000,still:true,draw(t){loose=t<.36?mix(.62,1,soft(t/.36)):1+soft((t-.36)/.6);const p=kiteAt(loose);if(t<.44)carries([p[0]-.1,p[1]+.55,p[2]+.1],kiteAt(loose+.02));else carries();if(t>.4&&t<.95)pull((t-.4)*2.4)},
    fly:t=>{const u=soft((t-.3)/.6),p=out3(kiteAt(1+u));return [mix(28.8,(p[0]+28.75)/2,u),mix(16.6,(p[1]+14)/2+1,u),mix(-55.6,(p[2]-56)/2,u),mix(1,1.5,u),mix(.02,-.06,u),mix(8,20,u),40]}}
   // Over the valley, with Mica at the front. If it hangs there already, it only has to get dry.
   if(name==='bunting'){
    if(gone>=1)return {time:2800,still:true,draw(t){if(t<1)pull(t)},fly:t=>[...out3(between(...hook(),.5,.5)),.12,.06,14-1.5*soft(t),36]}
    const way=t=>clamp((t-.08)/.84),mid=v=>{const e=soft(v*1.12-.05),w=sin(pi*clamp(v*1.12-.05)),[p,q]=hook(),m=between(p,q,.5,.6),r=between(A,B,.5,0);return out3([mix(r[0],m[0],e)+w*5,mix(r[1]-.5,m[1],e)+w*5.6,mix(r[2],m[2],e)+w*4])}
    return {time:7000,still:true,draw(t){const v=way(t);if(t===1){gone=1;return carries()}gone=max(.0001,v*.9999);const p=along(0);gone=min(.9999,gone+.01);const q=along(0);gone=max(.0001,v*.9999);const e=soft(t/.08);carries([p[0],p[1]+.12+(1-e)*1.4,p[2]],q);if(v>0&&v<1)pull(v*1.5)},
     fly:t=>{const v=way(t),u=soft((v-.05)/.75);return [...mid(v),mix(1.25,.12,soft(v)),.07+.1*sin(pi*v),v<.5?mix(6,17,soft(v*2.4)):mix(17,13.5,soft(v*2-1)),mix(34,38,u)]}}
   }
  },
  paint(ease,now,s){
   const {D,pieces,far}=s,dt=min(.2,(now-last)/1000),t=s.still?0:now/1000,moves=s.still?0:1;last=now;if(!s.still)s.stir()
   // Whatever a film has begun is finished, whether anybody has seen the end of it or not.
   if(!s.show){if(third)third=1;if(loose)loose=2;if(gone)gone=1}
   hushed=s.look==='floors'||!!third&&third<1
   placed(D.needle?3:D.lee&&third?2:D.reply?1:0);lines(ease,D,pieces,far,s.still?9:dt);replies(ease,D,t)
   const a=D.lee?solved:pieces.lee||bare;shelter(ease,a);wind(ease,now,s,a,D.lee);floors.forEach((g,i)=>{g.visible=i<2||i===2&&third>0||i===3&&!!D.bunting});floors[2].position.y=.4+.34*(1-soft(third||1))
   const spying=s.focus==='telescope'||s.look==='hill';eye.visible=spying;wide=7.4;if(!spying)targets.telescope.splice(0,7,...spyglass.here)
   glass.name=D.signal&&!D.reply?'telescope':'glass'
   // What hangs in the wind up here.
   if(moves){cups.rotation.y=t*7;tubes.forEach((g,i)=>{g.rotation.x=.16*sin(t*2.3+i*2)+.05*sin(t*6.1);g.rotation.z=.13*sin(t*2.9+i)});flap.rotation.x=-.25-.25*sin(t*5)*sin(t*1.3)
    if(far<17&&now>notes&&!hushed){notes=now+420+900*((now*.0137)%1);const n=(now*.0071|0)%5;s.tone([1047,1175,1319,1568,1760][n],1.3,0,.011*(1-far/20))}}
   // The kite, the line of flags, and what comes up from the sea.
   const w=D.needle?[-1,-1]:pieces.needle||[-1,-1],b=D.bunting?[0,0,1]:pieces.bunting||[1,0,0],was=salt+wet+gone;if(last&&salt===undefined&&b[2])gone=1
   salt=ease(salt??b[0],b[0]);wet=ease(wet??b[1],b[1]);warmth(ease,now,D.needle?[0,1]:w,s);gulls(t,dt,D.needle?[0,1]:w,s.still);kites(t,moves,far);hang();prey.visible=!D.needle
   if(was!==salt+wet+gone||moves&&(gone||!b[0]&&far<50))washing(t,moves)
   cords.attributes.position.needsUpdate=cords.attributes.color.needsUpdate=true
  }
 }
}
