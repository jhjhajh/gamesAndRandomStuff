// The sunny cove. This file holds words, scenery and how things move. The answers live in cove-rules.js.
import {talker} from '../common/props.js'
import {tone as hue} from '../common/joinery.js'
import {stander,finch} from '../common/acting.js'
import {habits,cast,lounger,waggler} from './folk.js'
import {RAIN,SNOW,WIND,SUN,spots as S,runs} from './valley.js'
import {shade,evening,wax,van,beach,towels,tangled,pairs,poles,long,shells,fields,spot,plates,sun,flowers} from './cove-rules.js'

const COVE=8,MEADOW=9,rules={shade,evening,wax,van}
const {PI:pi,sin,cos,min,max,abs,hypot,atan2,round,floor,ceil}=Math,tau=2*pi
const each=(n,f)=>{for(let i=0;i<n;i++)f(i)},both=f=>{f(-1);f(1)},count=(n,f)=>Array.from({length:n},(_,i)=>f(i)),clamp=v=>min(1,max(0,v)),mix=(a,b,t)=>a+(b-a)*t,soft=t=>{t=clamp(t);return t*t*(3-2*t)}

export const ids=['shade','evening','wax','van']
export const after={shade:['fine'],evening:['shade'],wax:['evening'],van:['wax']}
export const afield=['van'],takes={evening:[SUN],van:[RAIN,SNOW,WIND,SUN]}
export const rooms=[{name:'The sunny cove',needs:'fine',arrive:[
 ['The sunny cove','<p>It has been two in the afternoon here for seven years.</p><p><i>“Lovely day,” says the man in the van.</i> He says it the way other people say ow.</p>','Look around',{look:'seller'}]
]}],roads=[]
export const locations={shade:COVE,evening:COVE,wax:COVE,van:COVE}
export const foundAt={rules:COVE,dance:COVE,plate1:COVE,plate2:COVE,plate3:COVE,plate4:COVE,otisDiary:COVE,otis:COVE}
export const quests={shade:'Give every towel its shade',evening:'Make it evening in the cove',wax:'Read the honeycomb',van:'Get the van to the table'}
// The van is not done when it stands at the table. From then on the task belongs there.
export const later={van:p=>p[2]?[MEADOW,'Turn the soup into ice cream','It stands at the table. Otis looks into the tubs. <i>“Still soup,” he says. “I can’t give soup away.”</i>',['The van is where it should be. What is in its tubs is not ice cream yet.','Soup like this one only has to get cold.','Snow into the tubs.']]
 :p[0]&&[COVE,'',p[1]?'The sand is firm, and the awning is up.':'The sand is firm now. The van still does not go by itself.']}
export const links={shade:['rules'],evening:[],wax:['dance','plate1','plate2','plate3','plate4'],van:[]}
export const legible={shade:'rules',wax:'dance'}

// ── What the bees wrote, as a picture ──────────────────────────────
// In a box of 100 by 100: cells, a dashed line straight up, and the line of the dance with a bulge for every shake. The table shows the same picture.
const CELLS=count(48,i=>{const x=(i%8)*14+(floor(i/8)%2)*7+1,y=floor(i/8)*17.5+6;return 'M'+x+' '+(y-8)+'l7 4v9l-7 4l-7 -4v-9Z'}).join('')
const run=([,turn,shakes])=>{
 const u=sin(turn*pi/180),v=-cos(turn*pi/180),L=20+shakes*12,x=50-u*L/2+(turn===180?0:4),y=(turn===180?46:56)-v*L/2,at=(d,o=0)=>(x+u*d-v*o).toFixed(1)+' '+(y+v*d+u*o).toFixed(1)
 return {up:'M'+at(0)+'V'+(y-36).toFixed(1),line:'M'+at(0)+'L'+at(5)+count(shakes,i=>'C'+at(3+i*12,13)+' '+at(14+i*12,13)+' '+at(12+i*12)+'L'+at(17+i*12)).join('')+'L'+at(L),head:'M'+at(L+11)+'L'+at(L-7,6.5)+'L'+at(L-3)+'L'+at(L-7,-6.5)+'Z',from:[x,y],way:[u,v],L}
}
const runs4=plates.map(run),HOURS=['six in the morning','ten','two','six in the evening'],ROMAN=['I','II','III','IV'],INK='#5a3410',PINS=[0xe8604c,0x1f9c98,0x7b5ca8,0xfff6e0]
const comb=n=>{const {up,line,head,from}=runs4[n];return '<svg viewBox="0 0 100 100" style="display:block;margin:auto;width:min(100%,210px);height:auto;stroke:none" role="img" aria-label="'+(plates[n][1]===180?'A line straight down':'A line 60 degrees to the left of straight up')+', with '+plates[n][2]+' shakes"><path fill="#f2bd4e" d="M4 0H96L100 4V96L96 100H4L0 96V4Z"/><path fill="none" stroke="#d79a34" stroke-width="1.2" d="'+CELLS+'"/><path stroke="'+INK+'" stroke-width="1.6" stroke-dasharray="3.5 3" d="'+up+'"/><path fill="none" stroke="'+INK+'" stroke-width="4" stroke-linejoin="round" d="'+line+'"/><path fill="'+INK+'" d="'+head+'"/><circle cx="'+from[0]+'" cy="'+from[1]+'" r="4.5" fill="'+INK+'"/></svg><p style="text-align:center">'+['Three','Two','Three','Three'][n]+' shakes. Scratched into the edge: <b>'+HOURS[n]+'</b>.</p>'}
const LID='<svg viewBox="0 0 120 64" style="display:block;margin:4px auto 0;width:min(56%,170px);height:auto;stroke:none" role="img" aria-label="A bee dancing straight up a comb, and above it the sun"><path fill="#f2bd4e" d="M34 18H86V62H34Z"/><path stroke="'+INK+'" stroke-width="3" d="M60 56V30"/><path fill="'+INK+'" d="M60 21L66 32H54Z"/><circle cx="60" cy="9" r="6" fill="#e8963c"/><path stroke="#e8963c" stroke-width="2" d="M60 1V0M50 9H47M70 9H73M53 2L51 0M67 2L69 0"/></svg>'

// ── Words ──────────────────────────────────────────────────────────
const days=[['Sunday','<i>Bleached white.</i>'],['Monday','Sold one cone. The customer ran after it.'],['Tuesday','Found the awning on the roof.'],['Wednesday','Queue.'],['Thursday','<i>Empty. Something has been rubbed out here.</i>']]
const says={seller:talker(),cards:talker(),bees:talker()}
export const clues={
 rules:['On the barrel','“One parasol for each towel, right beside it and not across the corner. No parasol may touch another, not even at the corners. They fight.”'],
 dance:['Inside the lid','<b>How a bee tells the way</b><br>“She dances on the comb, and the comb hangs straight down. Up means towards the sun. One shake is one field. She does not say what time it is, because she thinks you know.”'+LID],
 ...Object.fromEntries(plates.map((_,n)=>['plate'+(n+1),['Plate '+ROMAN[n],comb(n)]])),
 otisDiary:['Otis’s diary','<div class="table">'+days.map(([a,b])=>'<div class="row"><b>'+a+'</b><span style="text-align:right">'+b+'</span></div>').join('')+'</div>'],
 otis:['A form from the cove','“No sun on Monday. I am going to sleep through it.”<br><br>“No wind on Saturday. It gets into the cones.”'],
 seller:['Otis',D=>says.seller(...D.van?['“Lemon, vanilla, pistachio,” says Otis. “Careful. You have to bite it.”','“It is free,” says Otis. “I have waited seven years to say that.”','“One each,” says Otis. “Two, if I happen to look the other way. I am looking the other way.”']
  :D.wax?['“I’d said I’d come,” says Otis. “With the van. Everything free.”','“It has no engine,” says Otis. “It has a geranium. It never minded before.”','“I dreamt it was closing time,” says Otis. “Then I woke up, and it was.”']
  :D.evening?['“Cone or cup?” says Otis. He is asleep.','“The other spoon,” says Otis in his sleep. “It’s for the train.”','“We’re shut,” says Otis in his sleep. “We’re shut. We’re shut.” He smiles.']
  :D.shade?['“When the shadows got to the shells I used to shut,” says Otis. “They never get there.”','“Eleven of them, fast asleep,” says Otis. “So it can be done.”','“Have the vanilla,” says Otis. “It is very good before bed. I have read that.”']
  :['“Lemon, vanilla, pistachio. It’s all soup. It’s lovely soup.”','“I shut at closing time. There hasn’t been one.”','“It’s always two here,” says Otis. “The sun stands where it likes.”','“Cone or cup?” says Otis. “I would take the cup.”'])]
}
export const names={shade:'Eleven towels',evening:'Five poles',wax:'Map of the cove',van:'The van',rules:'Barrel',dance:'Lid of the hive',plate1:'Plate I',plate2:'Plate II',plate3:'Plate III',plate4:'Plate IV',otisDiary:'Otis’s diary',otis:'Otis’s form',seller:'Otis',tub:'The tub marked vanilla'}
export const games={
 shade:['Eleven towels','Eleven crabs have booked. There are eleven parasols in the barrel.<br><br>A tap puts a parasol up. Another lays a shell there, for nothing here. A third clears the square.','Clear',null,null,'Eleven parasols, one for each of them, and not two that touch.'],
 evening:['Closing time','<i>“When the shadows got to the shells I used to shut,” says Otis. “They never get there.”</i><br><br>There is a stand on the rail, with three hooks. It can be pushed all the way round.',null,null,null,'The sun hangs in the west, on the lowest hook. Every shadow lies on its shell.'],
 wax:['What the bees wrote','A map of the cove, with the hive in the middle and the hours of the sun round the rim. Four plates of wax, and four pins for where the good flowers are.',null,null,null,'From the hive: I three fields up to the right, II two up to the left, III three down to the right, IV three down to the left.'],
 van:['It was going to be free','<i>“I’d said I’d come,” says Otis. “With the van. Everything free.”</i> It stands up to the axles in dry sand.',null,null,null,'It stands at the table, with three sorts of real ice cream.']
}
export const tips={
 shade:['Every towel has at most four places for its parasol. The edge and the other towels take some of them away.','A square is out if a parasol there would leave some other towel with no place at all. Put a shell on it.','Row by row: 1 3 6, none, 1 4 6, none, 1 6, 4, 2 6. (The places from the left.)'],
 evening:['Five poles, five shells. The shells lie where the shadows used to end when it was time to shut.','A low sun makes long shadows, and they fall away from it.','In the west, on the lowest place.'],
 wax:['Every plate has a dance on it and an hour. What a dance means stands in the lid of the hive.','Three of them dance the same dance at three different hours. The sun had moved. The flowers had not.','From the hive: I three fields up to the right, II two up to the left, III three down to the right, IV three down to the left.'],
 van:['Dry sand gives way. Think of a sandcastle.','It has no engine, but it has an awning.','Rain on the sand, put the awning up, wind. At the table, snow into the tubs.']
}
export const whys={
 shade:'Where a parasol would have taken the last place from a neighbour, there was none.',
 evening:'The sun had to stand where it stands when a day is over.',
 wax:'All of them counted from the sun, and it had not stood still for them.'
}
export const prizes={
 shade:['Otis’s diary','He was the observer. It is one of four.'],
 evening:['An evening','The first one in seven years. The bees have come home, and there is a table beside their hives.'],
 wax:['A form for the house','It was in the till, under the notes.'],
 van:['Something for the table','Three sorts of ice cream, and everything free.']
}
export const scenes={
 shade:[['Fully booked','<p>Eleven crabs close their eyes. It makes a small noise, like a box of buttons.</p><p><i>“They booked for a week,” says Otis. “I haven’t liked to charge them for the rest.”</i></p>','Tiptoe away',{look:'shade'}],
  ['The observer','<p>He gives you his diary. The first day has been bleached white.</p><p><i>“I was the observer. I observed a lot of ice cream.”</i></p>','Open the diary',{to:'otisDiary',look:'seller',stay:'Not now'}]],
 evening:[['Closing time','<p>The light goes the colour of tea. Somewhere a gull gives up.</p><p>Otis shuts the van. He has to look for the handle.</p><p>He is asleep before he has taken his hat off.</p>','Let him sleep',{look:'seller'}]],
 wax:[['Four directions','<p>The bees go out in four directions and come back with the same face.</p><p>Otis wakes up. He has slept for a whole evening. He says it is the best thing that ever happened to him, and he was there when they invented pistachio.</p>','Say good evening',{look:'seller'}],
  ['Two spoons','<p>He takes his sunglasses off to read the tag. You had not seen his eyes yet.</p><p><i>“Small lemon,” he says. “Two spoons. You said the other one was for the train.”</i></p>','Listen',{look:'seller'}],
  ['Two o’clock','<p><i>“The bees came home at two that day. In full sun. They know, you see. And I stood on the platform and sold ices, and told everybody it was going to be lovely.”</i></p><p>He has the form in the till, under the notes.</p>','Read his form',{to:'otis',look:'seller',stay:'Not now'}]]
}
export const waits={
 evening:'Five poles and five shells. The shadows point the other way.',
 wax:'Four plates of wax. The bees are out. For them it is still two o’clock.',
 van:D=>D.evening?'Otis is asleep. It would not do to move his van.':'It stands up to the axles in dry sand.'
}
export const remarks={
 shade:['“They always sign with the left claw,” says Mica.','“I would not move the towels,” says Mica. “They have booked.”'],
 evening:['“At the post office we go by the clock,” says Mica. “This is prettier.”','“I once waited for a shadow,” says Mica. “It was late.”'],
 wax:['“It is an address,” says Mica. “I have had worse.”','“I carry letters. They dance them,” says Mica. “I can see the point.”'],
 van:['“I could push,” says Mica, and does not.','“It is not stuck,” says Mica. “It is settled.”']
}
export const fresh=Object.fromEntries(ids.map(id=>[id,()=>rules[id].start()]))
export const strays={tub:[COVE,'tap','“That’s not on the menu,” says Otis.']}
// What things say to rain, snow, wind and sun. Asleep, Otis answers as well.
const plate=['It runs off in small round drops. Wax does not mind.','The wax goes hard. Whoever dances there puts on a thicker coat.',null,'The wax goes soft and shines. Better leave it at that.']
const otisSays=(a,b)=>D=>D.evening&&!D.wax?b:a
export const pours={
 castle:['The moat fills. It has been waiting for that.','A white castle. The flag stays as it is.','The flag does what it was put there for.','It gets a little drier. It was dry.'],
 cards:['The ink would have run, if there were any.','Twelve views of the cove in winter.','It goes round by itself. Nobody finds one they like.','They cannot get any whiter. One of them tries.'],
 candle:['The bottle fills up a little. It has been emptier.','It pulls itself together.','There is no flame to put out. The wind is polite about it.','It has nearly reached the table.'],
 boat:['It floats for a moment, and remembers how.','It looks put away for the winter.','It rocks. The anchor holds, to everybody’s surprise.','The wood creaks. It sounds like soon.'],
 hut:['“Is that the sea?” says somebody inside.','“I shall need the other trousers,” says somebody inside.','“Occupied,” says somebody inside, and holds the door.','“Nearly ready,” says somebody inside. “It is very warm in here.”'],
 pool:['Three inches now. The duck goes up with it.','It freezes over. The duck stays where it is and waits.','The duck goes round. It seems to be a race.','Two inches of very warm water.'],
 watch:['The gull looks at the sea, and then at you. It has its suspicions.','The gull puts one foot away.','The gull opens its wings, closes them again and stays on duty.','The gull has no hat. It looks as if it had thought about one.'],
 menu:['The chalk runs. It still says soup.','Under the snow it says soup.','The menu turns over. It says soup on that side as well.','The chalk has gone pale. One has to know that it says soup.'],
 bonnet:['The geranium grows while you look. It had been meaning to.','The geranium pulls in its leaves.','The geranium nods at everything.','The geranium turns round to look.'],
 cone:['It runs down the pole and tastes of nothing.','At last there is some cream on it.','It sways a little up there. It has been out in worse.','It is the only one here that has not melted. It is made of tin.'],
 chime:[null,null,'It rings by itself. Nobody comes.',null],
 skeps:['They all go in and hold the door.','The humming goes lower, and warmer.','Everybody comes home on foot.','They hum a third tune.'],
 honey:['The labels come off. It was clear what it was.','It goes thick and has to be spoken to.',null,'It goes so clear that you can read through it.'],
 rules:['The ink has been through worse. The rules still apply.','Under the snow the rules still apply.','The parasols rattle in the barrel. They all want to go.','The barrel ticks. The rules still apply.'],
 dance:['The lid drips. In there it stays dry, that is what it is for.','A hive with a white hat.','The lid swings and creaks.','Somebody comes out to look, and goes in again.'],
 plate1:plate,plate2:plate,plate3:plate,plate4:plate,
 seller:[otisSays('“Rain,” says Otis, and holds a cone under it. “Water ice.”','“No umbrellas indoors,” says Otis in his sleep.'),otisSays('Otis opens his mouth and shuts it again. “Vanilla,” he says.','Otis pulls something up to his chin that is not there.'),otisSays('Otis holds on to his hat. “We deliver,” he says.','His hat lifts, has a look round and settles again.'),otisSays('“I have one of those,” says Otis. “It does not switch off.”','“Five more minutes,” says Otis in his sleep.')],
 shade:['The sand goes dark, and dries again while you look.','Eleven crabs pull their legs in.','Eleven towels lift one corner. Eleven claws put it down again.','They have sun. That is what the trouble is.'],
 evening:['The shells open a little wider for it.','For a moment there are five white hats on five poles.','The stand rolls an inch and thinks better of it.',null],
 wax:['It rains on the whole cove, and on the table as well.','The map shows the cove in winter. Nobody has seen that.','The pins hold the map down. That is what pins are for.','The paper goes a little yellower. It had been going that way.'],
 van:['It drips from the roof.','From behind it looks like a cake.','The bell rings. It stays where it is.','It ticks.']
}
// The van answers where it stands: the sand, the awning, the van itself and the tubs. What moves it on has words of its own in the rules.
const vanSays=[['It goes dark, and it stops running away.','The snow is surprised to be here.','It gets everywhere.','It is dry again. It runs out of your hand.'],['It drums on the stripes.','A white stripe between the white stripes.',null,'The stripes fade a little more. They have been red.'],['It has not been washed for seven years. It looks surprised.','From behind it looks like a cake.',null,'It ticks. It always ticked.'],['The soup gets a little thinner. It was thin.',null,'Three small waves.','It gets a bit more like soup.']]

// ── The place ──────────────────────────────────────────────────────
const CREAM=0xfff1d6,WHITE=0xfffaf0,CORAL=0xee6f57,TURQ=0x2fb0a8,DEEP=0x1c7f80,GOLD=0xf2b03c,ROSE=0xf6a08e,STONE=0xf1dcb4,GREEN=0x5f9a55,LEMON=0xffe37a,VANILLA=0xfff0c4,PISTACHIO=0xb9d58a
// The terrace is drawn a little smaller than its numbers. The rail runs round it at `RAIL`, and `HANG` is how high its three hooks are.
const FIELD=.8,RAIL=4.75,HANG=[3.9,2.6,1.3]
// The beach: squares of 1.5, seen from the land. The first row is the one nearest to the sea.
const SQ=1.5,sandy=i=>[S.beach[0]+(3-floor(i/7))*SQ,S.beach[1]+(i%7-3)*SQ]
// One field of the map on the table, and one field in the landscape.
const HEX=.2,ACRE=2.2

export function build(k){
 const {T,group,mesh,box,cyl,disk,ball,rod,art,parts,can,batch,world:W,c:C,label,caption,fill,line,dot,band,facets,quad,tube,hull,vault,hoop,bell,wisp,D:done}=k,[zone]=k.zones,common=W.common
 const at=(x,z,a=0,id='')=>W.put(zone,x,z,a,id),own=o=>{o.userData.own=true;return o},still1=o=>{o.traverse(m=>{m.castShadow=false});return o}
 // A sign is lit like everything else, so that it does not shine in the evening.
 const sign=(...a)=>{const m=art(...a);m.material=new T.MeshLambertMaterial({map:m.material.map});m.castShadow=false;return m}
 // What catches a finger and is not seen.
 const touch=(p,x,y,z,w,h,d)=>{const m=box(p,0xffffff,x,y,z,w,h,d);m.layers.set(1);return m}
 // A surface with lines of its own.
 const surface=(name,o,look)=>{const m=new (o.plain?T.MeshBasicMaterial:T.MeshLambertMaterial)(o);m.look={name,...look};return m}
 // Something there are many of: one shape, and where each of them is.
 const plain=new T.MeshLambertMaterial({vertexColors:true})
 const many=(p,shape,n,look=plain,reach=30)=>{
  const g=new T.BufferGeometry,put=['spot','grow'].map(name=>{const a=new T.BufferAttribute(new Float32Array(n*4),4);g.setAttribute(name,a);return a})
  Object.assign(g.attributes,shape.attributes);g.index=shape.index;g.boundingSphere={center:new T.Vector3,radius:reach};const m=mesh(p,g,0xffffff,0,0,0);m.material=look;m.raycast=()=>{};m.castShadow=false
  return Object.assign((i,x,y,z,a=0,s=1,h=s,b=1)=>{put[0].array.set([x,y,z,a],i*4);put[1].array.set([s,h,s,b],i*4);put[0].needsUpdate=put[1].needsUpdate=true},{m})
 }
 const form=W.wild.form
 // A wall that goes round: between two distances from the middle and two heights, from one bearing to another.
 const curb=(p,c,r,R,y,Y,a,b,n=ceil((b-a)*8))=>{const row=(d,h)=>count(n+1,i=>{const t=a+(b-a)*i/n;return [d*sin(t),h,-d*cos(t)]});band(p,c,row(r,Y),row(R,Y));band(p,c,row(R,Y),row(R,y));band(p,c,row(r,y),row(r,Y))}
 const lamps=[]

 // ── The terrace ──
 const yard=own(at(S.poles[0],S.poles[1])),X0=S.poles[0],Z0=S.poles[1]
 yard.position.y+=.07;cyl(yard,STONE,0,-.03,0,6.25,.24,6.3,72).userData.laid=3
 const floor1=mesh(yard,new T.CircleGeometry(6.02,72),0xf7e8cb,0,.1,0);floor1.rotation.x=-pi/2;floor1.castShadow=false
 // Paved in rings. The shadows of the poles are drawn here, one for each: a line with a round head. `casts` says where each begins and how far it reaches.
 floor1.material=surface('terrace',{color:0xf7e8cb},{lib:`uniform vec4 casts[5],beam;const vec2 dens[5]=vec2[5](${shells.map(([x,z])=>'vec2('+(x*FIELD).toFixed(3)+','+(z*FIELD).toFixed(3)+')')});`,skin:`
vec2 p=at.xz-vec2(${X0}.,${Z0}.);float r=length(p),e=max(fwidth(p.x),fwidth(p.y));
float ring=floor(r/.94),many=ring<1.?1.:ring*5.,a=atan(p.x,-p.y)/6.28318*many+ring*.37,w=r*6.28318/many,d=min(min(fract(a),1.-fract(a))*(ring<1.?9.:w),min(fract(r/.94),1.-fract(r/.94))*.94);
float tile=fract(sin(floor(a)*12.9898+ring*78.233)*43758.5453);base.rgb*=.93+.12*tile;base.rgb*=1.-.24*smoothstep(.014+e,.008,d)*smoothstep(.12,.02,e);
base.rgb=mix(base.rgb,vec3(.8,.36,.24),.5*smoothstep(e,0.,abs(r-4.2)-.02));
for(int i=0;i<5;i++){float o=length(p-dens[i])-.43;base.rgb=mix(base.rgb,mix(vec3(.86,.55,.18),vec3(.06,.42,.42),smoothstep(-.03,-.03-e,o)),smoothstep(e,0.,o));}
float k=0.;for(int i=0;i<5;i++){vec2 u=p-casts[i].xy,v=casts[i].zw;float t=clamp(dot(u,v)/max(dot(v,v),1e-4),0.,1.),s=min(length(u-v*t)-.052,length(u-v)-.135);k=max(k,smoothstep(.5*e+.004,-.5*e-.004-.03*t*(1.-beam.w),s));}
// The jar is stronger than the sun of the day, so that one steps back.
gleam*=(1.-k)*(1.-.5*beam.w);dim*=1.-(.34+.16*beam.w)*k-.12*beam.w;
float far=length(p-beam.xy);extra+=base.rgb*vec3(1.,.76,.36)*beam.w*(1.-k)*(.3+.75/(1.+far*far*.6));`})
 // Where the wind comes from, in stone.
 for(const [t,list] of [[0,[[-.13,0,.07,.46],[.13,0,.07,.46],[0,0,.07,.5,.52]]],[pi/2,[[-.12,0,.07,.46],[.02,-.2,.3,.07],[.02,0,.24,.07],[.02,.2,.3,.07]]],[pi,[[0,-.2,.32,.07],[0,0,.32,.07],[0,.2,.32,.07],[-.13,-.1,.07,.2],[.13,.1,.07,.2]]],[-pi/2,[[-.2,0,.07,.46,.18],[-.07,.04,.07,.38,-.2],[.07,.04,.07,.38,.2],[.2,0,.07,.46,-.18]]]])
  {const g=group(yard,5.42*sin(t),.115,-5.42*cos(t));for(const [x,z,w,d,a=0] of list)box(g,0xc9694c,x,0,z,w,.02,d).rotation.y=a}
 // A low wall with little columns, open where the paths come in, and a lamp at each of its ends.
 for(const [a,b] of [[1.13,1.92],[2.5,3.36],[3.96,5.06]]){
  curb(yard,STONE,5.86,6.22,.08,.2,a,b);curb(yard,WHITE,5.88,6.2,.6,.7,a,b);const n=round((b-a)*13);each(n,i=>{const t=a+(b-a)*(i+.5)/n;cyl(yard,CREAM,6.04*sin(t),.4,-6.04*cos(t),.045,.42,.075,8)})
  for(const t of [a,b])lamps.push([6.04*sin(t),.98,-6.04*cos(t)])
 }
 for(const t of [5.72,.2])lamps.push([6.04*sin(t),.98,-6.04*cos(t)])
 for(const [x,,z] of lamps){box(yard,STONE,x,.4,z,.34,.72,.34);box(yard,WHITE,x,.78,z,.42,.07,.42);cyl(yard,C.navy,x,.83,z,.09,.04,.12,10);cyl(yard,C.navy,x,1.13,z,.02,.05,.11,8)}
 // The rail: two strips of brass, let into the floor, and a plate at each of the sixteen places.
 for(const r of [RAIL-.2,RAIL+.2])curb(yard,C.gold,r-.035,r+.035,.1,.135,0,tau,72)
 each(16,p=>{const a=p*pi/8,g=parts(yard,'evening',p,RAIL*sin(a),.12,-RAIL*cos(a));g.rotation.y=-a;cyl(g,p%4?C.gold:CORAL,0,0,0,.13,.02,.13,16)
  const m=mesh(g,new T.PlaneGeometry(1.84,2.1),0xffffff,0,.01,0);m.rotation.x=-pi/2;m.layers.set(1)})
 // Five poles of five heights. Each has a pattern of its own, and none of them throws a shadow by itself.
 const sticks=own(group(yard)),coats=[[CORAL,WHITE],[TURQ,WHITE],[GOLD,CREAM],[0x7b5ca8,CREAM],[DEEP,GOLD]]
 poles.forEach(([x,z,h],i)=>{
  const g=group(sticks,x*FIELD,.1,z*FIELD),[a,b]=coats[i],n=round(h/.3);cyl(g,STONE,0,.05,0,.17,.1,.21,16);each(n,j=>cyl(g,j%2?b:a,0,.1+(j+.5)*(h-.2)/n,0,.052,(h-.2)/n,.052,12));cyl(g,C.gold,0,h-.1,0,.075,.03,.075,12);ball(g,a,0,h,0,.12)
 });still1(sticks)
 // Five clams. They are open as long as it is day for them.
 // One half of a shell, with ribs. `s` is the side one sees: 1 from above, -1 from below.
 const fan=(p,c,R,dome,s=1)=>{const rim=[],mid=[],n=14;each(n+1,i=>{const a=(1.25-2.5*i/n)*s,q=R*(1+.035*cos(i*pi));rim.push([q*sin(a),i%2*.02,q*cos(a)]);mid.push([q*.55*sin(a),dome*(i%2?1:.86),q*.55*cos(a)])});band(p,c,mid,rim);facets(p,hue(c,.94),count(n,i=>[[0,.01,0],mid[i+1],mid[i]]))}
 const lids=shells.map(([x,z],i)=>{
  const g=group(yard,x*FIELD,.115,z*FIELD,[.45,-.5,-.25,.2,.1][i]),b=group(g,0,0,-.2);fan(b,0xffd9c4,.42,.06);ball(b,0xffffff,0,.1,.2,.085);const lid=own(group(b,0,.03,0));fan(lid,0xf0735a,.44,.15);fan(lid,0xffc2ae,.42,.12,-1);still1(b);return lid
 })
 // The stand: a tall one on four wheels, with a sun on top and three hooks for a jar.
 const stand=own(group(yard)),hooks=HANG.map((h,i)=>parts(stand,'evening',16+i,0,h,.5))
 box(stand,C.navy,0,.27,0,.62,.12,.56);box(stand,CORAL,0,.36,0,.46,.07,.4);both(a=>both(b=>disk(stand,C.gold,a*.22,.13,b*.2,.1,.07)))
 cyl(stand,C.oak,0,.55,0,.07,.34,.12,12);cyl(stand,C.wood,0,2.4,0,.042,3.7,.05,12);each(3,i=>{const y=HANG[i];cyl(stand,C.gold,0,y+.12,0,.07,.1,.07,12);rod(stand,C.gold,[0,y+.1,0],[0,y+.16,.42],.025);rod(stand,C.gold,[0,y-.25,0],[0,y+.13,.3],.018);const o=hoop(stand,C.gold,0,y+.08,.45,.08,.02,4.4,16);o.rotation.set(0,pi/2,-1.2)})
 {const g=group(stand,0,4.38,0);ball(g,GOLD,0,0,0,.13);each(8,i=>{const s=cyl(g,GOLD,.19*sin(i*pi/4),.19*cos(i*pi/4),0,0,.12,.04,6);s.rotation.z=-i*pi/4})}
 rod(stand,C.wood,[0,1.02,-.05],[0,1.02,-.42],.022);rod(stand,C.gold,[-.26,1.02,-.42],[.26,1.02,-.42],.03);still1(stand)
 // Only as large as the jar that hangs there. Seen from above, a larger one would hide the hook below it.
 for(const g of hooks)touch(g,0,-.2,-.05,.5,.78,.5)
 const jar=own(group(stand)),bulb=ball(jar,LEMON,0,0,0,.15);bulb.material=k.ember({color:0xffe28a});cyl(jar,C.oak,0,.27,0,.07,.1,.08,12);rod(jar,C.gold,[0,.3,0],[0,.42,0],.012);{const m=cyl(jar,0xffffff,0,0,0,.19,.42,.19,20);m.material=new T.MeshLambertMaterial({color:0xfff6e0,transparent:true,opacity:.22,depthWrite:false});m.castShadow=false}
 const blaze=new T.PointLight(0xffc766,0,9);jar.add(blaze)

 // ── The giant cone ──
 // From the snow hill it stands exactly on the chimney of the Weather House.
 const cone=own(at(S.cone[0],S.cone[1],0,'cone'))
 cyl(cone,STONE,0,.12,0,.52,.24,.58,20);cyl(cone,CORAL,0,.27,0,.4,.08,.46,20)
 each(8,s=>{const row=a=>count(40,i=>{const h=.3+i*.302,t=(s+a)*pi/4+i*.36;return [.155*sin(t),h,.155*cos(t)]});band(cone,s>>1&1?WHITE:CORAL,row(0),row(1))})
 {const g=group(cone,0,11.9,0),w=0xdf9c4c;cyl(g,w,0,.92,0,.86,1.84,.16,24);each(12,i=>both(q=>{const p=t=>{const r=.17+.7*t,a=i*pi/6+q*t*1.1;return [r*sin(a),t*1.84,r*cos(a)]};tube(g,hue(w,.8),count(7,j=>p(j/6)),.022)}));cyl(g,hue(w,1.1),0,1.86,0,.93,.16,.9,28)
  ball(g,ROSE,0,2.2,0,.92,.72,.92);each(11,i=>{const a=i*tau/11;ball(g,ROSE,.8*sin(a),1.96-.1*(i%3),.8*cos(a),.19,.24+.09*(i%3),.19)});ball(g,VANILLA,0,2.92,0,.66,.58,.66);each(9,i=>{const a=i*tau/9;ball(g,VANILLA,.55*sin(a),2.7-.06*(i%2),.55*cos(a),.16,.18,.16)})
  ball(g,CORAL,.1,3.5,0,.17);rod(g,GREEN,[.1,3.6,0],[.24,3.84,.05],.02);tube(g,ROSE,[[.8,1.9,.35],[.72,1.2,.32],[.5,.62,.22],[.36,.32,.12]],.07);ball(g,ROSE,.36,.26,.12,.1,.13,.1)}
 still1(cone);can(cone,'metal',.004,'Somebody has licked it. As far up as they could reach.')

 // ── The van ──
 // Its nose looks along -x and its hatch along +z. It is built up in the air, so that nobody bumps into where it is not. `paint` sets it down.
 const road=new T.CatmullRomCurve3(runs.van.map(([x,y,z])=>new T.Vector3(x,z,y))),lorry=own(at(S.van[0],S.van[1],0,'lorry'));lorry.position.y+=300
 const coach=parts(lorry,'van',2,0,0,0),nose=group(coach,-1.69,0,0,-pi/2),tail=group(coach,1.71,0,0,pi/2),lee=group(coach,0,0,-.83,pi)
 box(coach,C.navy,.05,.42,0,3.3,.12,1.44);box(coach,TURQ,.36,.8,0,2.7,.66,1.66);box(coach,TURQ,-1.33,.71,0,.7,.5,1.5);box(coach,DEEP,-1.33,.965,0,.62,.02,1.36)
 for(const x of [-1.12,1.12])both(s=>hoop(coach,DEEP,x,.38,s*.82,.42,.05,pi,20))
 both(s=>box(coach,CORAL,.36,1.13,s*.835,2.74,.08,.03));box(tail,CORAL,0,1.13,.01,1.7,.08,.03);box(nose,CORAL,0,.93,.01,1.54,.07,.03)
 // Walls round a room that one can look into.
 box(coach,CREAM,.5,1.7,-.79,2.4,1.12,.08);box(coach,CREAM,1.67,1.7,0,.08,1.12,1.66);box(coach,0xf7dcae,-.42,1.7,0,.05,1.12,1.5);box(coach,CREAM,-.52,1.7,.79,.36,1.12,.08);box(coach,CREAM,1.56,1.7,.79,.28,1.12,.08);box(coach,CREAM,.56,2.17,.79,1.74,.2,.08);box(coach,CREAM,.56,1.18,.79,1.74,.1,.08)
 box(coach,C.oak,.56,1.62,-.68,1.9,.05,.18);each(9,i=>{const x=-.2+i*.19;i%3?cyl(coach,[LEMON,0xdf9c4c,ROSE][i%3],x,1.76,-.67,.05,.2,.03,10):cyl(coach,WHITE,x,1.72,-.67,.06,.14,.06,10)});each(2,i=>box(coach,[CORAL,TURQ][i],.1+i*.9,1.98,-.735,.5,.34,.02))
 // The windscreen leans back. Behind it hangs a small cone on a string.
 {const g=0xbfe4e2,a=[-1.02,1.02],b=[-.7,2.2];both(s=>{const z=s*.78;facets(coach,g,s>0?quad([a[0],a[1],-z],[a[0],a[1],z],[b[0],b[1],z*.96],[b[0],b[1],-z*.96]):[]);facets(coach,CREAM,s>0?[[[a[0],a[1],z],[-.5,a[1],z],[b[0],b[1],z]],[[-.5,a[1],z],[-.5,b[1],z],[b[0],b[1],z]]]:[[[a[0],a[1],z],[b[0],b[1],z],[-.5,a[1],z]],[[-.5,a[1],z],[b[0],b[1],z],[-.5,b[1],z]]]);rod(coach,WHITE,[a[0],a[1],z],[b[0],b[1],z*.97],.035)});rod(coach,WHITE,[a[0]-.01,1.03,0],[b[0]-.01,2.2,0],.02)}
 box(coach,CORAL,.46,2.27,0,2.5,.06,1.76);box(coach,CREAM,.46,2.32,0,2.44,.06,1.7);vault(coach,CREAM,.46,2.33,0,2.4,.16,1.62)
 // In front: two lamps, a grille, a bumper, and a bonnet that stands open, because something is growing there.
 both(s=>{disk(nose,C.gold,s*.52,.76,.02,.17,.07);ball(nose,WHITE,s*.52,.76,.05,.13,.13,.07);disk(tail,C.gold,s*.66,.66,.02,.09,.05);ball(tail,CORAL,s*.66,.66,.05,.07,.07,.04)});each(4,i=>box(nose,C.steel,0,.6+i*.085,.02,.5,.035,.03))
 box(nose,C.steel,0,.42,.09,1.66,.13,.1);box(tail,C.steel,0,.42,.09,1.76,.13,.1);sign(nose,0,.42,.145,.4,.1,c=>{fill(c,'#fff4d8');caption(c,'SOUP 3','#28455a')})
 const pot=group(lorry,-1.33,1,0,0,'bonnet');box(pot,C.wood,0,-.01,0,.56,.05,1.24);{const lid=group(pot,.34,0,0,0);lid.rotation.z=-1;vault(lid,TURQ,-.34,.02,0,.7,.13,1.46)}
 const flora=own(group(pot));each(16,i=>{const x=-.18+(i%3)*.17,z=-.5+floor(i/3)*.2+(i%2)*.07,y=.1+.07*(i%4);ball(flora,i%2?GREEN:0x79ab5c,x,y,z,.11,.06,.11);if(i%3<2)ball(flora,i%4?0xe5432f:0xf07a5c,x+.03,y+.12+(i%2)*.05,z+.03,.065,.05,.065)});rod(pot,C.steel,[-.05,0,.5],[.02,.5,.5],.012)
 can(pot,'flowers',.01,'Where the engine was there is a geranium. It starts every time.')
 // Behind: two doors, and what every van of this kind has to say.
 box(tail,hue(TURQ,.8),0,1.2,.005,.02,1.5,.02);both(s=>{box(tail,0xbfe4e2,s*.38,1.82,.01,.52,.42,.02);box(tail,C.gold,s*.09,1.34,.03,.03,.16,.03)});sign(tail,0,.92,.03,1.1,.2,c=>{fill(c,'#2fb0a8');caption(c,'MIND THAT GULL','#fff4d8',62)})
 // The side one sees from the meadow.
 sign(lee,-.5,1.72,.02,1.9,.7,c=>{fill(c,'#fff1d6');label(c,'OTIS',50,34,42,'#d8563f');label(c,'ices, now and then',50,78,20,'#1c7f80')});each(3,i=>{const x=-1.3+i*.22;box(lee,[ROSE,PISTACHIO,LEMON][i],x+.02,.98,.02,.13,.24,.03);box(lee,C.oak,x+.02,.8,.02,.035,.14,.02)})
 const wheels=[-1.12,1.12].flatMap(x=>[-.76,.76].map(z=>{const g=own(group(coach,x,.36,z));disk(g,C.navy,0,0,0,.36,.2);both(s=>{disk(g,WHITE,0,0,s*.1,.27,.02);disk(g,CORAL,0,0,s*.115,.15,.03);each(5,i=>{const a=i*tau/5;ball(g,C.gold,.2*sin(a),.2*cos(a),s*.115,.028)})});return g}))
 // The roof has a cone of its own, and a bell.
 {const g=group(coach,1.3,2.46,0);cyl(g,0xdf9c4c,0,.3,0,.2,.56,.04,14);ball(g,ROSE,0,.62,0,.22,.2,.22);ball(g,CORAL,0,.84,0,.05)}
 rod(coach,C.gold,[-.52,2.4,.0],[-.52,2.92,0],.022);rod(coach,C.gold,[-.52,2.9,0],[-.84,2.9,0],.022);const chime=own(group(lorry,-.8,2.88,0,0,'chime'));bell(chime,C.gold,0,0,0,.1);can(chime,'bell',.5,'It only knows the one tune, and that has one note.');chime.userData.poke.name='Bell'
 // The counter with three tubs set into it.
 const shelf=group(lorry,.56,1.24,1.02);box(shelf,C.oak,0,0,0,1.94,.06,.44);both(s=>rod(shelf,C.gold,[s*.8,-.02,.12],[s*.8,-.34,-.18],.02));box(shelf,WHITE,0,-.1,.215,1.94,.16,.02)
 const TUBS=[[-.6,LEMON,'LEMON'],[0,VANILLA,'VANILLA'],[.6,PISTACHIO,'PISTACHIO']],tubs=parts(shelf,'van',3,0,0,0),ices=TUBS.map(([x,c,s],i)=>{
  cyl(tubs,C.steel,x,.07,0,.235,.12,.22,24);cyl(tubs,WHITE,x,.13,0,.245,.03,.245,24);cyl(tubs,hue(c,.94),x,.14,0,.2,.02,.2,24);sign(tubs,x,-.1,.228,.52,.12,q=>{fill(q,'#fffaf0');caption(q,s,'#b8492f',74)})
  const g=own(group(tubs,x,.13,0));for(const [u,v,w,r] of [[-.08,.06,.05,.12],[.09,.06,.03,.115],[0,.07,-.09,.12],[.01,.17,.01,.12]])ball(g,c,u,v,w,r);rod(g,C.oak,[.03,.2,0],[.05,.52,0],.009);facets(g,[CORAL,TURQ,0x7b5ca8][i],[[[.05,.5,0],[.21,.44,.02],[.045,.38,0]],[[.05,.5,0],[.045,.38,0],[.21,.44,.02]]]);g.visible=false;return g
 })
 touch(tubs,-.6,.12,.02,.56,.36,.46);touch(tubs,.6,.12,.02,.56,.36,.46);const middle=own(group(tubs));touch(middle,0,.12,.02,.6,.36,.46)
 // Something small and white has got into the vanilla.
 const tub=own(group(shelf,0,.2,0,0,'tub'));touch(tub,0,0,.02,.6,.36,.46);each(4,i=>wisp(tub,0xffffff,.08*sin(i*1.8),.02+.03*(i%2),.07*cos(i*1.8),.11,.95));both(s=>ball(tub,C.navy,s*.045,.05,.14,.016,.022,.012))
 // What there is today. It hangs beside the hatch on two hooks.
 const menu=can(group(lorry,1.56,2.1,.86,0,'menu'),'wood',.06,'Lemon soup. Vanilla soup. Pistachio soup.'),card=own(group(menu,0,-.3,0));box(card,C.wood,0,0,0,.32,.58,.03);both(s=>{const m=sign(card,0,0,s*.017,.27,.52,c=>{fill(c,'#23424c');label(c,'TODAY',50,13,13,'#ffd884');['soup','soup','soup'].forEach((t,i)=>label(c,t,50,38+i*22,17,'#fff1d6'))});if(s<0)m.rotation.y=pi});both(s=>rod(menu,C.gold,[s*.1,0,0],[s*.1,-.03,0],.01))
 // A shutter that comes down when it is evening.
 const blind=own(group(coach,.56,2.08,.8));each(9,i=>box(blind,i%2?CREAM:hue(CREAM,.9),0,-.045-i*.094,0,1.72,.09,.03));box(blind,C.gold,0,-.86,.03,.3,.03,.04);sign(blind,0,-.42,.02,.8,.24,c=>{fill(c,'#ee6f57');caption(c,'SHUT','#fff4d8',70)})
 // The awning: eight strips of cloth. Rolled up it lies over the hatch, and cranked out it is a sail.
 const cloth=own(parts(lorry,'van',1,0,0,0)),NX=8,NY=7,flat=[],inks=[],faces=[]
 each(NX,s=>each(2,q=>each(NY+1,j=>{flat.push([(s+q)/NX,j/NY]);const c=new T.Color(s%2?WHITE:CORAL);inks.push(c.r,c.g,c.b)})));each(NX,s=>each(NY,j=>{const a=s*2*(NY+1)+j,b=a+NY+1;faces.push(a,a+1,b,b,a+1,b+1)}))
 const weave=new T.BufferGeometry(flat.flatMap(()=>[0,0,0]),null,faces);weave.setAttribute('color',new T.Float32BufferAttribute(inks,3));const sheet=mesh(cloth,weave,0xffffff,0,0,0);sheet.material=surface('awning',{vertexColors:true,side:2},{});sheet.raycast=()=>{}
 function spread(up,now,wind){
  const p=weave.attributes.position;flat.forEach(([u,v],i)=>{
   const a=v*7.5,X=-.36+u*1.84,Y=2.42+.075*sin(a),Z=.98+.075*cos(a),q=u*2-1,puff=sin(pi*(v*.86+.12))*(1-q*q*.45),f=wind*(.05*sin(now*.009+v*5+u*4)+.03*sin(now*.017-v*7))
   p.setXYZ(i,mix(X,.42-puff*(.5+.16*wind)+f*v,up),mix(Y,2.44+v*1.95,up)+.3*sin(up*pi)*v,mix(Z,-q*.92*(1-.14*v),up))
  });p.needsUpdate=true;weave.boundingBox=weave.boundingSphere=null
 }
 const spars=own(group(lorry,.46,2.4,0));both(s=>{rod(spars,C.gold,[0,0,s*.9],[.05,1.98,s*.8],.026);ball(spars,C.gold,.05,2,s*.8,.045)});rod(spars,C.gold,[.05,1.98,-.8],[.05,1.98,.8],.022)
 const crank=own(group(lorry,-.52,1.7,.85));rod(crank,C.gold,[0,0,0],[0,0,.1],.018);rod(crank,C.gold,[0,0,.1],[0,-.2,.1],.016);rod(crank,C.wood,[0,-.2,.08],[0,-.2,.2],.026);rod(coach,C.gold,[-.52,1.72,.86],[-.52,2.4,.9],.014)
 const reef=[own(group(cloth)),own(group(cloth))];touch(reef[0],.56,2.4,1,2,.34,.34);touch(reef[0],-.52,1.62,.98,.34,.5,.24);touch(reef[1],.2,3.4,0,.9,2,1.9)
 const lamp=new T.PointLight(0xffc06a,0,6);lorry.add(lamp);lamp.position.set(.5,1.95,.5)
 // The sand it stands in, up to the axles. It thins out towards the grass in tongues, and the wind has left ripples in it.
 const dune=at(S.van[0],S.van[1]),sand=parts(dune,'van',0,0,0,0),heap=(()=>{
  // The middle is one single corner. With one for every slice the sand would be creased like a paper star there.
  const g0=W.ground(S.van[0],S.van[1]),p=[],index=[],N=44,M=16,at=(i,j)=>j?1+(j-1)*N+i%N:0;each(M+1,j=>each(j?N:1,i=>{const a=i*tau/N,d=j*.3,x=d*sin(a),z=-d*cos(a);p.push(x,W.ground(S.van[0]+x,S.van[1]+z)-g0+.03+.36*soft((3.2-d)/2.2)*(1+soft(d/1.8)*(.2*sin(a*3+j*.6)+.12*sin(a*5+1))),z)}));each(M,j=>each(N,i=>{const c=at(i+1,j+1);if(j)index.push(at(i,j),at(i+1,j),c);index.push(at(i,j),c,at(i,j+1))}))
  const g=new T.BufferGeometry(p,null,index);g.setAttribute('normal',new T.Float32BufferAttribute(g.computeVertexNormals(),3));const m=own(mesh(sand,g,0xffffff,0,0,0));m.castShadow=false;return m
 })()
 heap.material=surface('sand',{color:0xf0d8a0},{skin:`
vec4 fine=texture(grit,at.xz*.17),mid=texture(grit,at.xz*.04);vec2 o=at.xz-vec2(${S.van[0].toFixed(1)},${S.van[1].toFixed(1)});float r=length(o)+(mid.r-.5)*1.1+(texture(wool,at.xz*.09).g-.5)*2.+(fine.g-.5)*.5;if(r>3.1)discard;
float wave=sin(o.x*9.+o.y*5.+(texture(wool,at.xz*.05).r-.5)*22.);base.rgb=mix(vec3(.84,.69,.45),vec3(.95,.84,.61),mid.b*.6+.2+.2*wave)*(.92+.16*fine.r);n=normalize(n+vec3(.13,0.,.07)*cos(o.x*9.+o.y*5.+(texture(wool,at.xz*.05).r-.5)*22.));`})
 touch(sand,0,.2,0,4.4,.5,3.2)

 // ── The beach ──
 const shore=own(at(S.beach[0],S.beach[1])),[BX,BZ]=S.beach
 // The squares are raked into the sand: every other one the other way round, and a deeper line between them.
 const raked=mesh(shore,new T.PlaneGeometry(7.3*SQ,7.3*SQ),0xffffff,0,.035,0);raked.rotation.x=-pi/2;raked.castShadow=false;raked.raycast=()=>{}
 raked.material=surface('raked',{transparent:true,depthWrite:false},{skin:`
vec2 q=(at.xz-vec2(${BX},${BZ}))/${SQ}+3.5,f=fract(q),c=floor(q);float e=max(max(fwidth(q.x),fwidth(q.y)),1e-4),wide=max(abs(q.x-3.5),abs(q.y-3.5))-3.5,odd=mod(c.x+c.y,2.);
float wob=.05*sin(at.x*2.3+at.z*1.1)+.04*sin(at.z*3.7-at.x),u=((odd<.5?f.x:f.y)+wob*.4)*8.,k=0.;
float d=min(min(f.x,1.-f.x),min(f.y,1.-f.y));if(wide>0.)d=wide;
k=-.42*smoothstep(.022+e,.008,d)+.3*smoothstep(.03+e,.0,abs(d-.055));
if(wide<0.)k+=.2*sin(u*6.28318)*smoothstep(.08,.03,e)*smoothstep(.08,.13,d)+.09*(odd-.5);
k*=smoothstep(.09,.05,wide);base=vec4(k<0.?vec3(.42,.25,.1):vec3(1.,.95,.8),min(.75,abs(k)*1.25));`})
 const tiles=count(49,i=>{const [x,z]=sandy(i),g=parts(shore,'shade',i,x-BX,0,z-BZ);touch(g,0,.03,0,SQ,.06,SQ);return g})
 // Eleven towels: two colours each, and a pattern.
 const CLOTH=[[CORAL,WHITE,0],[TURQ,CREAM,1],[GOLD,WHITE,2],[0x7b5ca8,ROSE,3],[WHITE,TURQ,4],[DEEP,GOLD,5],[ROSE,CORAL,1],[0x4f86c6,WHITE,0],[LEMON,CORAL,4],[PISTACHIO,WHITE,3],[0xd64f6e,CREAM,5]]
 const guests=towels.map((i,n)=>{
  const g=tiles[i],[a,b,kind]=CLOTH[n],t=group(g,0,.03,0,(n*7%5-2)*.03),L=1.32,H=.98,strip=(x,z,w,d,y=.004,c=b)=>box(t,c,x,y,z,w,.03,d);t.userData.soft=true
  strip(0,0,L,H,0,a);both(s=>strip(s*(L/2+.03),0,.05,H-.06,-.004,WHITE))
  if(kind===0)each(4,j=>strip((j-1.5)*.33,0,.15,H+.002));if(kind===1)each(3,j=>strip(0,(j-1)*.32,L+.002,.15));if(kind===2){strip(0,0,L-.3,H-.3);strip(0,0,L-.5,H-.5,.008,a)}
  if(kind===3)both(s=>{strip(s*(L/2-.13),0,.13,H+.002);strip(0,s*(H/2-.11),L+.002,.11)});if(kind===4){strip(0,0,.2,H+.002);strip(0,0,L+.002,.2)}if(kind===5)each(12,j=>strip((j%4-1.5)*.33+(floor(j/4)%2?.08:-.08),(floor(j/4)-1)*.33,.165,.33))
  t.children.forEach(m=>{m.userData.soft=true})
  rod(g,C.wood,[.58,0,.56],[.6,.3,.57],.014);box(g,WHITE,.6,.27,.57,.02,.15,.2);box(g,CORAL,.59,.285,.57,.02,.04,.14)
  const crab=own(group(g,0,.055,0,-pi/2+(n*5%7-3)*.12));ball(crab,0,0,.1,0,.2,.1,.16);const f=k.embody(crab,'bather',lounger);f.group.scale.setScalar(1.6);return {i,crab,f}
 })
 // Parasols, the shade they give, and shells. Of each there is one shape. A parasol leans towards the towel it has: `grow.w` says which way and how far.
 const lean=surface('parasol',{vertexColors:true},{bend:'#ifdef MANY\n{float a=floor(grow.w)*.785398,l=fract(grow.w);vec3 o=at-(model*vec4(spot.xyz,1.)).xyz,d=vec3(sin(a),0.,cos(a));at+=d*o.y*l;at.y-=dot(o,d)*l;}\n#endif\n'})
 const canopy=(g,r,y,h,c1,c2)=>each(8,i=>{const a=i*pi/4,b=a+pi/4,p=(t,q,Y)=>[q*sin(t),Y,q*cos(t)],m=(a+b)/2;facets(g,i%2?c1:c2,[[p(a,r*.5,y-h*.34),p(b,r*.5,y-h*.34),[0,y,0]],[p(a,r,y-h),p(b,r,y-h),p(b,r*.5,y-h*.34)],[p(a,r,y-h),p(b,r*.5,y-h*.34),p(a,r*.5,y-h*.34)],[p(a,r,y-h),p(m,r*1.02,y-h-.07),p(b,r,y-h)],[p(b,r,y-h),p(m,r*1.02,y-h-.07),p(a,r,y-h)]])})
 const parasol=many(shore,form(g=>{rod(g,C.oak,[0,0,0],[0,.5,0],.025);canopy(g,.62,.56,.16,CORAL,WHITE);ball(g,C.gold,0,.59,0,.04);cyl(g,0xe2c088,0,.02,0,.05,.05,.12,10)}),11,lean,9)
 const shadeOf=many(shore,new T.CircleGeometry(1,28).rotateX(-pi/2),11,surface('shadow',{plain:true,color:0x4a2f4f,transparent:true,opacity:.42,depthWrite:false},{skin:'base.a*=smoothstep(1.,.86,length(st*2.-1.));'}),9)
 const mark=many(shore,form(g=>{const h=group(g,0,.03,-.17);fan(h,0x4d6d9e,.42,.13)}),49,plain,9)
 // The barrel, with those that are left in it, how many that is, and the rules.
 const cask=own(at(S.barrel[0],S.barrel[1],0,'cask'));cyl(cask,C.oak,0,.4,0,.4,.8,.36,18);cyl(cask,C.oak,0,.42,0,.43,.4,.43,18);for(const y of [.14,.3,.54,.7])cyl(cask,C.navy,0,y,0,.415+(y>.2&&y<.6?.022:0),.045,.415+(y>.2&&y<.6?.022:0),18);cyl(cask,0x3a2417,0,.79,0,.35,.04,.35,18)
 const spare=many(cask,form(g=>{rod(g,C.oak,[0,-.3,0],[0,.62,0],.018);each(8,i=>{const a=i*pi/4,b=a+pi/4,p=(t,q,y)=>[q*sin(t),y,q*cos(t)];facets(g,i%2?CORAL:WHITE,[[p(a,.085,.02),p(b,.085,.02),[0,.56,0]]])});ball(g,C.gold,0,.63,0,.03)}),11,lean,2)
 const slate=own(group(cask,-.52,.3,.5,-pi/2));{const g=group(slate,0,.06,0);g.rotation.x=-.7;box(g,C.wood,0,0,0,.46,.46,.04);slate.digits=count(12,n=>{const m=sign(g,0,0,.025,.38,.38,c=>{fill(c,'#23424c');caption(c,''+n,'#fff1d6',74)});own(m);m.visible=false;return m})}
 const board=group(cask,-.66,.26,-.34,-pi/2,'rules');{const g=group(board,0,.12,0);g.rotation.x=-.75;box(g,C.wood,0,0,0,1.06,.76,.05);sign(g,0,0,.03,.96,.66,c=>{fill(c,'#fff4d8');label(c,'RULES OF THE BEACH',50,13,11,'#c2492f');['One parasol for each towel,','right beside it and not','across the corner. No parasol','may touch another, not even at','the corners. They fight.'].forEach((t,i)=>label(c,t,50,33+i*13,8.6))})}

 // What else lies about here. `last` tells when and with which weather each of them was watered, see `rain`.
 const castle=can(at(44.6,4.3,.3,'castle'),'sand',0,D=>'Four towers and a moat. The flag has been up since Thursday.'),SAND=0xe6bd7c
 {const g=castle;cyl(g,hue(SAND,.8),0,-.02,0,.86,.1,.92,24);cyl(g,SAND,0,.03,0,.6,.14,.66,20);box(g,SAND,0,.24,0,.62,.32,.62);each(4,i=>{const x=i%2?.34:-.34,z=i>1?.34:-.34;cyl(g,hue(SAND,1.04),x,.3,z,.13,.5,.17,12);cyl(g,SAND,x,.58,z,.16,.07,.14,12);each(5,j=>box(g,SAND,x+.12*sin(j*tau/5),.64,z+.12*cos(j*tau/5),.06,.06,.06))});cyl(g,hue(SAND,1.06),0,.5,0,.16,.42,.22,14);cyl(g,SAND,0,.74,0,.19,.08,.17,14)
  box(g,0x8a5a35,0,.16,.32,.16,.2,.02);each(7,i=>{const a=i*.9+.3;ball(g,i%2?WHITE:ROSE,.7*sin(a),.07,.7*cos(a),.05,.03,.05)});rod(g,C.wood,[0,.7,0],[0,1.16,0],.012)}
 const moat=own(mesh(castle,new T.RingGeometry(.64,.84,28),0x4fb6bd,0,.075,0));moat.rotation.x=-pi/2;const flag=own(group(castle,0,1.1,0));facets(flag,CORAL,[[[0,.06,0],[.02,-.1,0],[.34,-.01,.02]],[[0,.06,0],[.34,-.01,.02],[.02,-.1,0]]])
 // A boat with its anchor out.
 const boat=can(at(49.6,.2,.62,'boat'),'wood',.03,'It is called Soon. The anchor is out, to be on the safe side.');{const g=group(boat,0,.06,0);g.rotation.x=.24;hull(g,2.7,1.06,.52,[DEEP,WHITE,WHITE,TURQ,CORAL,C.oak,C.oak]);box(g,C.oak,-.3,.42,0,.24,.05,.9);box(g,C.oak,.55,.44,0,.2,.05,.8);rod(g,C.oak,[-1,.5,.2],[1.05,.6,-.1],.025);both(s=>{const m=sign(g,.62,.4,s*.5,.5,.13,c=>{fill(c,'#fffaf0');caption(c,'SOON','#1c5f70')});m.rotation.y=s>0?.2:pi-.2;m.rotation.x=0})}
 {const g=at(47.2,1.3,.82);k.links(g,[0,.08,0],[1.42,.5,-.95],.12,.035);rod(g,C.navy,[-.42,.05,.1],[.02,.09,0],.028);hoop(g,C.navy,-.3,.05,.07,.2,.03,pi,14).rotation.set(-pi/2,0,1.8)}
 // Somebody has been changing for a long time.
 const hut=can(at(43.5,18,2.85,'hut'),'wood',.012,'“Nearly ready,” says somebody inside.');each(8,i=>both(s=>{box(hut,i%2?WHITE:TURQ,(i-3.5)*.14,1.02,s*.52,.14,1.96,.05)}));each(8,i=>both(s=>box(hut,i%2?WHITE:TURQ,s*.56,1.02,(i-3.5)*.13,.05,1.96,.13)))
 {const g=group(hut,0,2,0);both(s=>{const r=box(g,CORAL,s*.33,.2,0,.84,.06,1.3);r.rotation.z=-s*.62});for(const s of [-1,1])facets(g,CREAM,s>0?[[[-.56,-.02,.54],[.56,-.02,.54],[0,.42,.54]]]:[[[.56,-.02,-.54],[-.56,-.02,-.54],[0,.42,-.54]]]);ball(g,C.gold,0,.52,.62,.06);box(hut,C.navy,0,.8,.552,.74,1.36,.01)}
 const leaf=own(group(hut,-.35,0,.57));box(leaf,CORAL,.35,.98,0,.7,1.1,.04);each(3,i=>box(leaf,hue(CORAL,1.15),.35,.62+i*.36,.024,.56,.26,.01));ball(leaf,C.gold,.6,.98,.05,.035);const legs=own(group(hut,0,0,.36));both(s=>{cyl(legs,0xf0b48e,s*.12,.24,0,.05,.4,.045,10);cyl(legs,CORAL,s*.12,.1,0,.055,.06,.055,10);ball(legs,TURQ,s*.12,.04,.05,.065,.045,.11)})
 // Two inches of warm water.
 const pool=can(at(47.6,4.1,0,'pool'),'splash',0,'Two inches of warm water, and a duck that likes it.');{const t=(y,r,c)=>mesh(pool,new T.TorusGeometry(r,.075,8,28),c,0,y,0).rotation.x=pi/2;t(.08,.76,TURQ);t(.2,.76,WHITE);t(.32,.76,CORAL);cyl(pool,0x7fd0d2,0,.12,0,.74,.16,.74,24)}
 const duck=own(group(pool,.3,.2,0));ball(duck,GOLD,0,.09,0,.14,.1,.17);ball(duck,GOLD,0,.25,.1,.09);ball(duck,CORAL,0,.235,.2,.045,.02,.05);ball(duck,GOLD,0,.14,-.17,.05,.05,.07);both(s=>ball(duck,C.navy,s*.045,.28,.17,.013))
 const ice=own(cyl(pool,WHITE,0,.2,0,.72,.03,.72,20))
 // The one who keeps watch.
 const watch=can(at(52.2,4.4,-.55,'watch'),'wood',.008,D=>D.evening?'The gull has gone off duty. It has not left the chair.':'The gull is on duty. Nobody has drowned on this beach for seven years.');{const g=watch;both(a=>both(b=>rod(g,WHITE,[a*.46,0,b*.46],[a*.3,1.75,b*.28],.04)));each(4,i=>rod(g,WHITE,[-.42+i*.035,.35+i*.36,.42-i*.04],[.42-i*.035,.35+i*.36,.42-i*.04],.026));box(g,CORAL,0,1.76,0,.76,.06,.7);box(g,CORAL,0,2.12,-.32,.76,.5,.05);both(s=>{rod(g,WHITE,[s*.36,1.8,.3],[s*.36,2.02,.3],.025);rod(g,WHITE,[s*.36,2.02,.32],[s*.36,2.04,-.32],.03)});const r=mesh(g,new T.TorusGeometry(.2,.06,8,20),WHITE,.36,1.2,.46);r.rotation.y=.1;each(4,i=>ball(g,CORAL,.36+.2*sin(i*pi/2+.8),1.2+.2*cos(i*pi/2+.8),.46,.07))}
 const gull=own(group(watch,0,1.79,.05));ball(gull,0,0,.2,0,.14);const keeper=k.embody(gull,'gull',finch);keeper.group.scale.setScalar(1.25)

 // ── The hives ──
 const yardB=own(at(S.hives[0],S.hives[1])),[HX,HZ]=S.hives,desk=group(yardB,0,0,.1)
 // A table that slopes a little towards whoever reads it. On it is the map, with the hours of the sun round its rim.
 const top=group(desk,0,.92,0);top.rotation.x=.3;box(top,C.wood,0,-.03,0,1.98,.07,1.92);box(top,C.oak,0,.008,0,1.92,.02,1.86)
 both(a=>both(b=>{const z=b*.72;rod(desk,C.wood,[a*.86,0,z],[a*.86,.9-z*.3,z],.045)}));both(s=>rod(desk,C.wood,[s*.86,.3,-.72],[s*.86,.3,.72],.025));rod(desk,C.wood,[-.86,.3,-.72],[.86,.3,-.72],.025)
 const MAP=1.84,px=v=>50+v*HEX/MAP*100,DOWN=.46,HOURS7=[6,8,10,12,2,4,6]
 sign(top,0,.022,0,MAP,MAP,c=>{
  fill(c,'#f7e9c4');const r=HEX/MAP*100
  for(const f of fields){const [x,z]=spot(f),X=px(x),Y=px(z-DOWN);c.beginPath();each(6,j=>c.lineTo(X+r*.577*sin(j*pi/3),Y-r*.577*cos(j*pi/3)));c.closePath();c.fillStyle=['#d9e0a1','#ecdf9d','#c9d793'][((f[0]-f[1])%3+3)%3];c.fill();c.strokeStyle='#a98a4c';c.lineWidth=.55;c.stroke()}
  c.setLineDash([1.6,1.6]);c.strokeStyle='#d99a45';c.lineWidth=.7;c.beginPath();c.arc(50,px(-DOWN),r*4.05,0,pi);c.stroke();c.setLineDash([])
  each(7,i=>{const h=6+i*2,a=(sun(h)-180)*pi/180,X=50-r*4.05*sin(a),Y=px(-DOWN)+r*4.05*cos(a);c.fillStyle='#eda63c';c.beginPath();each(24,j=>{const q=r*(j%2?.36:.5),b=j*pi/12;c.lineTo(X+q*sin(b),Y+q*cos(b))});c.fill();dot(c,X,Y,r*.33,'#ffdf83');label(c,''+HOURS7[i],X,Y+.3,r*.46,'#6b3d12')})
  label(c,'N',50,5.4,6,'#a4532d');for(const [x,y] of [[9,14],[14,20],[91,13],[86,20],[8,27],[92,27],[6,60],[94,60]]){dot(c,x,y,2,'#9fbf6e');dot(c,x+1.6,y+1.4,1.5,'#8bb05f')}
 },true)
 fields.forEach((f,i)=>{const [x,z]=spot(f);cyl(parts(top,'wax',i,x*HEX,.03,(z-DOWN)*HEX),0xffffff,0,0,0,.577*HEX,.03,.577*HEX,6).layers.set(1)})
 {const g=group(top,0,.02,-DOWN*HEX);each(4,i=>cyl(g,i%2?0xe6b45a:0xd39b40,0,.018+i*.026,0,.062-i*.012,.028,.07-i*.009,14));ball(g,C.dark,0,.03,.066,.018,.02,.01)}
 // Four pins. Each has its number on its head.
 const HOME=[[-3.3,-2.75],[-3.95,-1.7],[3.3,-2.75],[3.95,-1.7]]
 const pins=PINS.map((c,n)=>{
  const g=own(parts(top,'wax',37+n,0,0,0)),b=n===3?C.navy:WHITE,bar=(x,a=0,h=.075)=>{const m=box(g,b,x,.098,0,.014,.012,h);m.rotation.y=a};rod(g,C.steel,[0,.005,0],[0,.07,0],.008);cyl(g,hue(c,.8),0,.074,0,.088,.016,.08,24);cyl(g,c,0,.086,0,.084,.014,.088,24)
  if(n<3)each(n+1,i=>bar((i-n/2)*.026));else{bar(-.03);bar(.006,.3);bar(.03,-.3)}const h=cyl(g,0xffffff,0,.06,0,.1,.12,.1,8);h.layers.set(1);return g
 })
 // Behind it a long hive. Its four combs have been lifted out and lean on it, and on each of them somebody is dancing.
 const long1=group(desk,0,0,-1.28);box(long1,TURQ,0,.6,0,1.96,.96,.46);box(long1,CREAM,0,1.1,0,2.02,.05,.52);box(long1,CORAL,0,.36,0,1.98,.05,.48);both(a=>both(b=>rod(long1,C.wood,[a*.88,0,b*.16],[a*.88,.16,b*.16],.05)))
 const rack=group(desk,0,1.18,-1.03);box(rack,C.wood,0,-.025,.02,1.96,.05,.16);box(rack,C.wood,0,.03,.1,1.96,.05,.02);const slope=group(rack);slope.rotation.x=-.42
 const SLAB=.44,wax4=plates.map((p,n)=>{
  const g=group(slope,(n-1.5)*.482,.235,.02,0,'plate'+(n+1));box(g,C.oak,0,0,-.012,SLAB+.03,SLAB+.03,.03)
  sign(g,0,0,.006,SLAB,SLAB,c=>{const {up,line:l,head,from}=runs4[n],P=(d,w,q=INK)=>{c.strokeStyle=q;c.lineWidth=w;c.stroke(new Path2D(d))};fill(c,'#f2bd4e');P(CELLS,1.2,'#dba23c');c.lineJoin='round';c.setLineDash([3.5,3]);P(up,1.8);c.setLineDash([]);P(l,4.5);c.fillStyle=INK;c.fill(new Path2D(head));dot(c,...from,5,INK)
   dot(c,13,14,11,'#'+new T.Color(PINS[n]).getHex().toString(16).padStart(6,'0'));label(c,ROMAN[n],13,15,12,n===3?'#1c3650':'#fff8e6');label(c,['6 a.m.','10','2','6 p.m.'][n],n%3?84:74,87,15,INK)})
  return g
 })
 // A lantern hangs over the table, for whoever reads in the evening.
 const LAMP=[1.14,1.86,-1];rod(desk,C.navy,[1.14,0,-1.24],[1.14,2.16,-1.24],.022);rod(desk,C.navy,[1.14,2.14,-1.26],[1.14,2.14,-.96],.018);rod(desk,C.navy,[1.14,2.14,-1],[1.14,2,-1],.008);cyl(desk,C.navy,1.14,1.99,-1,.03,.05,.09,10);cyl(desk,C.navy,1.14,1.735,-1,.09,.05,.08,10)
 // On the side that faces the path stand a few jars of honey.
 const honey=can(group(long1,0,.62,-.34,pi,'honey'),'glass',.01,'“Take one, leave one,” says the label. Nobody has ever left one.');box(honey,C.oak,0,0,.02,1.5,.04,.2);each(5,i=>{const x=(i-2)*.27;cyl(honey,i===3?0xcf7a1c:0xe89a24,x,.12,.03,.075,.19,.075,14);cyl(honey,i%2?CORAL:WHITE,x,.235,.03,.08,.05,.08,14)})
 // The hive that stands open. How a bee tells the way hangs in its lid.
 const open=group(yardB,-1.42,0,-.1,.12);both(a=>both(b=>rod(open,C.wood,[a*.22,0,b*.2],[a*.22,.2,b*.2],.035)));box(open,CORAL,0,.42,0,.6,.44,.54);box(open,WHITE,0,.65,0,.62,.03,.56);box(open,ROSE,0,.84,0,.6,.36,.54);box(open,0x3a2417,0,1.021,0,.5,.004,.44);each(6,i=>box(open,0xe9bd62,-.2+i*.08,1.022,0,.03,.02,.42));box(open,C.dark,0,.26,.275,.3,.03,.02);box(open,C.oak,0,.225,.34,.44,.03,.16)
 const lid=group(open,0,1.03,-.27,0,'dance');lid.rotation.x=-.24;box(lid,CORAL,0,.32,0,.66,.64,.07);box(lid,C.steel,0,.32,-.05,.68,.66,.03);sign(lid,0,.32,.04,.56,.54,c=>{fill(c,'#fff4d8');label(c,'How a bee tells the way',50,10,8.2,'#c2492f');c.fillStyle='#f2bd4e';c.fillRect(34,34,32,58);line(c,INK,2.2,50,86,50,52);c.fillStyle=INK;c.beginPath();c.moveTo(50,42);c.lineTo(56,54);c.lineTo(44,54);c.fill();dot(c,50,25,6,'#e8963c');each(8,i=>{const a=i*pi/4;line(c,'#e8963c',1.5,50+8*sin(a),25+8*cos(a),50+11*sin(a),25+11*cos(a))});for(const [x,y] of [[8,46],[72,46]])each(4,i=>line(c,'#8b7355',1.5,x,y+i*11,x+20-(i*7)%9,y+i*11))})
 // The others keep shut. Each has a colour, so that everybody finds home.
 const skeps=can(group(yardB,0,0,0,0,'skeps'),'hum',0,'They hum two tunes at once. It is nearly a chord.');for(const [x,z,a,c] of [[-2.7,-1.5,.5,TURQ],[-3,.5,1.3,GOLD],[2.3,-1.3,-.5,LEMON]]){const g=group(skeps,x,W.ground(HX+x,HZ+z)-W.ground(HX,HZ),z,a);both(p=>both(q=>rod(g,C.wood,[p*.2,0,q*.18],[p*.2,.22,q*.18],.034)));box(g,c,0,.42,0,.56,.42,.5);box(g,hue(c,.9),0,.8,0,.54,.32,.48);box(g,WHITE,0,.63,0,.58,.03,.52);const r=box(g,C.steel,0,.99,0,.66,.05,.6);r.rotation.x=.06;box(g,C.dark,0,.26,.255,.26,.03,.02);box(g,C.oak,0,.225,.31,.4,.03,.14)}
 {const g=group(skeps,2.6,W.ground(HX+2.6,HZ+.7)-W.ground(HX,HZ),.7);cyl(g,C.wood,0,.2,0,.3,.4,.34,12);each(6,i=>{const r=.32*Math.sqrt(1-(i/6.4)**2);cyl(g,i%2?0xe3b760:0xd3a24a,0,.45+i*.085,0,r*.94,.09,r,20)});ball(g,0xd3a24a,0,.97,0,.05);ball(g,C.dark,0,.46,.31,.055,.045,.03)}

 // ── Flowers and bees ──
 // Where the four pins say. They are buds until then.
 const meadow=flowers.map((f,n)=>{
  const [u,v]=spot(fields[f]),x=HX+u*ACRE,z=HZ+v*ACRE,g=own(at(x,z,n)),c=[0xef5d4a,0xffffff,0x9166bd,0xffc93c][n],H=1.15+.12*n;tube(g,GREEN,[[0,-.05,0],[.04,H*.4,.03],[-.02,H*.75,.02],[0,H,0]],.03);each(4,i=>{const a=i*1.9+n,s=.3+.1*(i%2),y=.1+i*.17;facets(g,i%2?0x6fa85a:GREEN,[[[0,y,0],[s*sin(a-.3),y+.16,s*cos(a-.3)],[1.7*s*sin(a),y+.08,1.7*s*cos(a)]],[[0,y,0],[1.7*s*sin(a),y+.08,1.7*s*cos(a)],[s*sin(a+.3),y+.16,s*cos(a+.3)]]]);facets(g,GREEN,[[[0,y,0],[1.7*s*sin(a),y+.08,1.7*s*cos(a)],[s*sin(a-.3),y+.16,s*cos(a-.3)]],[[0,y,0],[s*sin(a+.3),y+.16,s*cos(a+.3)],[1.7*s*sin(a),y+.08,1.7*s*cos(a)]]])})
  const bud=own(group(g,0,H,0));ball(bud,GREEN,0,.06,0,.09,.13,.09);ball(bud,c,0,.16,0,.05,.07,.05)
  const head=own(group(g,0,H,0));head.rotation.x=.35;both(l=>each(9,i=>{const a=(i+(l>0?.5:0))*tau/9,R=l>0?.42:.58,p=(w,q,y)=>[q*sin(a+w),y,q*cos(a+w)],y=l>0?.09:.03,k1=[[p(0,.06,.03),p(.24,R*.62,y),p(0,R,y+.05)],[p(0,.06,.03),p(0,R,y+.05),p(-.24,R*.62,y)]];facets(head,i%2?c:hue(c,.93),k1);facets(head,hue(c,.86),k1.map(([a,b,c])=>[a,c,b]))}));ball(head,n===3?0xb5652a:0xf7c545,0,.09,0,.15,.08,.15)
  return {g,bud,head,at:[x-HX,W.ground(x,z)+H+.25-W.ground(HX,HZ),z-HZ]}
 })
 const swarm=many(yardB,cast(T,'smallbee'),30,plain,24)
 // On each comb a real bee dances what is written there. Its back is turned to whoever looks, and up is up.
 const floorOf=group(slope,0,.235,.02),dancers=wax4.map((_,n)=>{const g=own(group(floorOf));g.rotation.set(pi/2,pi,0);const f=k.embody(g,'bee',waggler),{also,bones:B}=f;f.group.scale.setScalar(.44)
  f.also=(dt,now)=>{also(dt,now);if(!f.runs||f.still)return;for(const s of 'RL'){const q=s==='R'?-1:1;B['wing'+s].rotation.set(0,q*(.35+.1*sin(now*.19)),q*(.12+.12*sin(now*.23)))}B.tail.rotation.y=.35*sin(now*.05+.8)};return {g,f}})

 // ── Otis ──
 // In the hatch, or asleep beside it, or awake again without his sunglasses.
 const otis=own(group(lorry,.5,.62,.12,0,'seller'));cyl(otis,0,0,.53,0,.22,1.06,.26,14);ball(otis,0,0,1.3,0,.24);otis.userData.who='Otis';k.people.push(otis);k.who.otis=otis
 const him=k.embody(otis,'otis',stander),nap=habits.otis(k,him);nap(false)

 // ── What stands about on the terrace ──
 // A stand with postcards. The sun has had them all.
 const cards=can(group(yard,-5.24,.1,-1.3,0,'cards'),'paper',0,()=>{whirl=6;return says.cards('Twelve views of the cove. They have all gone white.','One of them says greetings on the back. The front is white.','The best one is the one of the beach at noon, thinks Mica. It is white.')});let whirl=0,turned=0
 cyl(cards,C.navy,0,.03,0,.24,.06,.27,14);cyl(cards,C.navy,0,.86,0,.022,1.7,.022,8);const drum=own(group(cards));ball(drum,CORAL,0,1.76,0,.06);each(3,j=>{const y=.62+j*.42;cyl(drum,C.gold,0,y-.15,0,.21,.02,.21,14);each(4,i=>{const g=group(drum,0,y,0,i*pi/2+j*.4),q=group(g,0,0,.17);q.rotation.x=-.16;box(q,0xfffdf6,0,0,0,.26,.19,.008);box(q,0xf2e6cf,0,-.02,.005,.2,.11,.002);box(q,C.gold,0,-.115,.012,.28,.02,.03)})})
 // A table for two, and a candle that has had seven years of the same afternoon.
 const cafe=group(yard,-4.86,.1,2.42);cyl(cafe,C.navy,0,.02,0,.2,.04,.24,14);cyl(cafe,C.navy,0,.36,0,.03,.7,.03,8);cyl(cafe,WHITE,0,.72,0,.37,.04,.37,24);cyl(cafe,CORAL,0,.695,0,.39,.03,.37,24);for(const [x,z,a] of [[-.33,-.66,.46],[.33,.66,-2.68]]){const g=can(group(cafe,x,0,z,a),'metal',.03,'It is still warm. So is everything.');both(q=>both(s=>rod(g,C.navy,[q*.17,0,s*.17],[q*.15,.42,s*.14],.014)));cyl(g,TURQ,0,.43,0,.2,.03,.2,18);both(q=>rod(g,C.navy,[q*.15,.42,-.16],[q*.15,.86,-.2],.014));box(g,TURQ,0,.78,-.2,.34,.12,.025)}
 const wine=can(group(cafe,.06,.74,.04,0,'candle'),'glass',.03,'It was a straight candle once.');cyl(wine,0x2f6b4c,0,.1,0,.055,.2,.055,14);cyl(wine,0x2f6b4c,0,.235,0,.022,.09,.05,12);each(5,i=>ball(wine,CREAM,.045*sin(i*1.3),.17-.02*(i%3),.045*cos(i*1.3),.018,.06,.018));const bent=own(group(wine,0,.27,0));tube(bent,CREAM,[[0,0,0],[.005,.1,0],[.05,.16,.01],[.12,.13,.02],[.145,.02,.03],[.135,-.1,.03]],.017);rod(bent,C.dark,[.135,-.11,.03],[.134,-.135,.03],.004);const upright=own(cyl(wine,CREAM,0,.42,0,.018,.3,.02,10));{const g=group(cafe,-.18,.74,-.12);cyl(g,WHITE,0,.05,0,.06,.1,.045,14);cyl(g,VANILLA,0,.095,0,.052,.01,.052,14);rod(g,C.steel,[.02,.1,0],[.09,.17,.02],.007)}
 // A line of bulbs from the cone to the palm by the beach.
 const from=[S.cone[0]-S.poles[0]+.12,3.7,S.cone[1]-S.poles[1]],to=[40.55-S.poles[0],W.ground(40.6,3.2)+4.1-S.poles[2],3.25-S.poles[1]],hang=t=>from.map((v,i)=>mix(v,to[i],t)-(i===1?3*t*(1-t):0));tube(yard,C.navy,count(9,i=>hang(i/8)),.014).castShadow=false
 const bulbs=lamps.map(([x,y,z])=>[x,y,z,.125]).concat([[HX+LAMP[0]-X0,W.ground(HX,HZ)+LAMP[1]-yard.position.y-zone.position.y,HZ+.1+LAMP[2]-Z0,.095]],count(9,i=>{const [x,y,z]=hang((i+.5)/9);return [x,y-.09,z,.07]}))
 const shine=new T.MeshBasicMaterial({color:0xfff0cf}),globe=many(yard,k.smooth(14,10),bulbs.length,shine,17),haloes=many(yard,k.smooth(16,11),bulbs.length+1,surface('halo',{plain:true,color:0xffb95e,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0},{bend:'lean=mat3(model)*position;',skin:'float v=max(-dot(normalize(near),normalize(lean)),0.);base.a*=v*v*v*v;'}),17)
 bulbs.forEach(([x,y,z,r],i)=>globe(i,x,y,z,0,r));const street=[[-5.6,1.5,.5],[4.6,1.5,2.6],[3.2,2.8,-4.4],bulbs[lamps.length].map((v,i)=>v+[-.85,.45,.8,0][i]).slice(0,3)].map(q=>{const l=new T.PointLight(0xffad58,0,10);yard.add(l);l.position.set(...q);return l})
 // Air that swims over the hot sand: a few upright sheets, brighter and darker by turns.
 const heat=surface("heat",{plain:true,color:0xfff3cf,transparent:true,depthWrite:false,side:2},{skin:`vec2 q=st*vec2(15.,1.5);float a=sin(q.x*2.1+sin(q.y*5.-time*2.2)*.9+time*.7)*sin(q.x*.77-time*.5+sin(q.y*3.1-time*1.7));base.a*=smoothstep(.1,.9,a)*st.y*(1.-st.y)*4.*smoothstep(0.,.2,st.x)*smoothstep(1.,.8,st.x)*.3;`});const swim=group(shore);each(3,i=>{const m=mesh(swim,new T.PlaneGeometry(15,1.5),0xffffff,2.6-i*3.4,.72,i-1.5);m.rotation.y=-pi/2+(i-1)*.12;m.castShadow=false;m.raycast=()=>{};m.material=heat});own(swim)

 // ── How it moves ──
 // `hold` is the puzzle that has just been solved. Until its film has shown what that changes, everything stays as it was, and `reel` is how far the film is.
 // How Otis is seen while he talks, and the van while a page is open. Both turn with the van.
 const face=[otis,0,1.15,0,0,.1,2.2],shopfront=[lorry,.4,1.5,.7,0,.2,3.7,3.3]
 let plop=-1e9,beachState=[[],new Set,new Map],hold='',reel=0,trip=0,riding=false,clock=0,then=0,ang=null,high=HANG[0],stretch=long[0],bright=0,up=-1,cold=0,sent=-1e9,wet=null,mode='',laidOut='',firstPaint=true
 const last={},lifted=Array(49).fill(-1e9),since=(id,jar)=>last[id]&&(jar===undefined||last[id][0]===jar)?(clock-last[id][1])/1000:1e3
 const grown=Array(49).fill(0),dropped=Array(49).fill(0),pinAt=pins.map((_,n)=>[...HOME[n],0]),bees=count(30,i=>({a:i*2.4,r:.5+.9*((i*7%10)/10),y:.9+.7*((i*3%10)/10),v:1.1+.7*((i*13%10)/10)})),turnOf=(x,z)=>round(atan2(x,z)/(pi/4)+8)%8
 // Where the van is after part `t` of its way, and which way it looks.
 function drive(t){const p=road.getPointAt(t),d=road.getTangentAt(t);lorry.position.set(p.x-zone.position.x,p.y-zone.position.y-.07*(1-min(1,t*20)),p.z-zone.position.z);lorry.rotation.y=atan2(d.z,-d.x)}
 for(const [t,here] of [[0,()=>!(done.van||k.pieces.van?.[2])],[1,()=>!!(done.van||k.pieces.van?.[2])]]){drive(t);const {x,y,z}=lorry.position,a=lorry.rotation.y,X=x+zone.position.x,Y=y+zone.position.y,Z=z+zone.position.z;W.floor.solid([[-1.75,-.85],[1.75,-.85],[1.75,1.2],[-1.75,1.2]].map(([u,v])=>[X+cos(a)*u+sin(a)*v,Z-sin(a)*u+cos(a)*v]),Y,Y+2.5,here)}
 lorry.position.y+=300
 // The ground is kept free of grass where something stands, and once at the end the land is told so.
 for(const [[x,z],w,d] of [[S.poles,12.6,5.4],[S.poles,5.4,12.6],[S.poles,9.8,9.8],[S.van,6,5],[S.hives,4.4,4.2]])W.land.shade(x,z,w,d,.9)
 W.land.seal()

 function paint(ease,now,{D,pieces,pick,view,still,far,stir}){
  const dt=min(.1,max(0,(now-then)/1000)),slow=(k)=>still||firstPaint?1:1-Math.exp(-dt*k),t=still?0:now/1000,end=id=>D[id]?hold===id?reel:1:0,near=far<30
  then=clock=now
  const a1=pieces.shade||fresh.shade(),a2=pieces.evening||fresh.evening(),a3=pieces.wax||fresh.wax(),a4=pieces.van||fresh.van()
  if(W.evening!==!!D.evening)W.evening=!!D.evening
  const dusk=end('evening'),flown=end('wax')

  // The stand goes round the shorter way, and the shadows with it.
  {const [place,hook,lit]=a2,aim=place*pi/8;ang??=aim;ang=ease(ang,ang+atan2(sin(aim-ang),cos(aim-ang)),slow(9));high=ease(high,HANG[hook],slow(9));stretch=ease(stretch,long[hook],slow(9));bright=ease(bright,lit?1:0,slow(4))
   const s=sin(ang),c=cos(ang),r=RAIL-.45;stand.position.set(RAIL*s,.1,-RAIL*c);stand.rotation.y=-ang;jar.visible=!!lit;jar.position.set(0,high-.35,.45);blaze.intensity=bright*3.2
   common.beam=[r*s,-r*c,high,bright*(1-.55*dusk)]
   // By day they fall away from the real sun. The one in the jar outshines it.
   common.casts=poles.flatMap(([x,z,h])=>[x*FIELD,z*FIELD,mix(-1.5*h,-s*h*stretch*FIELD,bright),mix(-.18*h,c*h*stretch*FIELD,bright)])
   const tip=poles.map((_,i)=>[common.casts[i*4]+common.casts[i*4+2],common.casts[i*4+1]+common.casts[i*4+3]])
   lids.forEach((lid,i)=>{const [x,z]=shells[i],shut=lit&&tip.some(([u,v])=>hypot(u-x*FIELD,v-z*FIELD)<.24);lid.rotation.x=ease(lid.rotation.x,shut?.05:-1.95,slow(10))})
   haloes(bulbs.length,r*s,.1+high-.35,-r*c,0,bright*.7);haloes.m.material.opacity=.62}
  // The lamps come on one after the other.
  bulbs.forEach(([x,y,z,r],i)=>{const on=soft(dusk*2.6-(i/bulbs.length)*1.4)*(.94+.06*sin(t*3+i*2));haloes(i,x,y,z,0,on*(i<=lamps.length?.62:.2));globe(i,x,y,z,0,r,r,on)});street.forEach((l,i)=>{l.intensity=7*soft(dusk*2.6-i*.4)})

  // The van, and who is in it.
  const there=a4[2]||D.van;if(!riding)trip=there?1:0;drive(trip)
  const sleeping=D.evening&&dusk>.8&&flown<.75,open=max(1-soft((dusk-.58)/.17),soft((flown-.72)/.12)),m=sleeping?'nap':D.wax&&flown>.75?'eyes':'otis';blind.scale.y=max(.03,1-open);blind.visible=open<.98
  if(m!==mode){mode=m;nap(m==='nap');him.change(m==='eyes'?'eyes':'otis');if(m==='nap'&&!still&&!firstPaint)plop=clock;face[2]=m==='nap'?.75:1.15;shopfront.splice(1,3,...m==='nap'?[.75,1,1.5]:[.4,1.5,.7])}
  face[4]=shopfront[4]=lorry.rotation.y+(there?-.1:.36);face[5]=m==='nap'?.3:.1
  // From one moment to the next he is out there, and asleep.
  {const q=(clock-plop)/320;otis.scale.setScalar(q<1?max(.01,q*(1+.6*sin(q*pi))):1);if(q<1)stir()}
  if(m==='nap'){const x=lorry.position.x+zone.position.x,z=lorry.position.z+zone.position.z,a=lorry.rotation.y,u=1.05,v=2.15;otis.position.set(u,W.ground(x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v)-lorry.position.y-zone.position.y,v);otis.rotation.y=.35}else{otis.position.set(.5,.62,.12);otis.rotation.y=0}
  lamp.intensity=5*(D.wax?flown:dusk*(1-dusk))
  const rolled=still||firstPaint?a4[1]:up+(a4[1]-up)*slow(4),gale=riding?1:max(0,1-since('van',WIND)/2.5)*.7;if(rolled!==up||gale>0||up>.5&&!still){up=abs(rolled-a4[1])<.002?a4[1]:rolled;spread(up,now,riding?1:.12+gale);if(up!==a4[1])stir()}
  spars.rotation.z=(1-up)*1.5;spars.visible=up>.02;crank.rotation.z=up*14;reef[0].visible=up<.5;reef[1].visible=up>=.5
  if(!!a4[0]!==!!wet){wet?.();wet=a4[0]?W.mark(RAIN,S.van[0],S.van[1],3.2,true):null}
  // Snow makes three sorts of it. At the cove that lasts for a moment.
  cold=end('van')||soft((2.6-since('tubs',SNOW))/.9);ices.forEach((g,i)=>{const s=D.van?soft(cold*3.4-i*.8):cold;g.visible=s>.01;g.scale.setScalar(max(.01,s))})
  flora.scale.y=ease(flora.scale.y,since('bonnet',RAIN)<30||since('bonnet',SUN)<30?1.5:1,slow(2));flora.rotation.x=near&&!still?.12*sin(t*9)*max(0,1-since('bonnet',WIND)/3):0
  card.rotation.x=since('menu',WIND)<1.6||since('van',WIND)<1.6&&!a4[1]?-tau*soft(min(since('menu',WIND),since('van',WIND))/1.5):0
  chime.rotation.z=riding?.5*sin(now*.02):0

  // The beach.
  for(const g of guests)g.crab.visible=far<36
  if(far<48||firstPaint){
   const key=a1.join('')+D.shade
   if(key!==laidOut){laidOut=key;beachState=[a1.flatMap((v,p)=>v===1?[p]:[]),new Set(tangled(a1)),pairs(a1)]}
   const [up1,knot,serves]=beachState
   each(49,p=>{const g=grown[p],d=dropped[p];grown[p]=ease(g,a1[p]===1?1:0,slow(14));dropped[p]=ease(d,a1[p]===2?1:0,slow(14))})
   const shown=a1.flatMap((_,p)=>grown[p]>.01?[p]:[]).sort((a,b)=>grown[b]-grown[a]).slice(0,11)
   each(11,i=>{
    const p=shown[i];if(p===undefined){parasol(i,0,-9,0,0,0);shadeOf(i,0,-9,0,0,0);return}
    const [x,z]=sandy(p),X=x-BX,Z=z-BZ,s=grown[p]*(1+.25*sin(grown[p]*pi)),to=serves.get(p),tied=knot.has(p);let way=0,l=0,sx=X,sz=Z
    if(tied){const o=up1.find(q=>q!==p&&abs(q%7-p%7)<2&&abs(floor(q/7)-floor(p/7))<2),[u,v]=sandy(o);way=turnOf(u-x,v-z);l=.3+(still?0:.09*sin(now*.028+p));if(!still)stir()}
    else if(to!==undefined){const [u,v]=sandy(to);way=turnOf(u-x,v-z);l=.3;sx+=(u-x)*.52;sz+=(v-z)*.52}
    parasol(i,X-.22,.02,Z,p*.7,s,s,way+l);shadeOf(i,sx,.075,sz,0,(to!==undefined&&!tied?.74:.62)*grown[p])
   })
   each(49,p=>{const [x,z]=sandy(p),s=dropped[p];mark(p,x-BX,.02,z-BZ,-pi/2+(p*37%11-5)*.09,s*(1+.4*sin(s*pi)))})
   const left=11-up1.length;each(11,i=>{const a=i*2.1,r=i?.13+.12*(i%2):0;spare(i,r*sin(a),i<left?.72:-9,r*cos(a),i,1,1,floor(i*1.7%8)+.16*(i>0))});slate.digits.forEach((m,n)=>{m.visible=n===left})
   const doze=end('shade')
   guests.forEach(({i,f},n)=>{const mine=[...serves].some(([p,t])=>t===i&&!knot.has(p));f.shaded=mine||D.shade;f.naps=doze>.12+n*.055;f.lifts=(clock-lifted[i])<1600&&!f.naps})
  }
  // What the weather does to the things that lie about.
  moat.visible=since('castle',RAIN)<25;flag.rotation.y=still?-.4:-.4+.25*sin(t*2)+(since('castle',WIND)<4?.8*sin(t*17):0)
  {const w=since('boat',RAIN),b=max(0,1-since('boat',WIND)/3);boat.children[0].rotation.x=.24*(1-.7*soft((9-w)/2))+(still?0:.09*sin(t*3)*soft((8-w)/2)+.08*sin(t*11)*b);boat.children[0].position.y=.06+.1*soft((9-w)/2)}
  leaf.rotation.y=still?0:-.1*abs(sin(t*14))*max(0,1-since('hut',WIND)/2.5);each(2,i=>{const n=i*3;for(let j=n;j<n+3;j++)legs.children[j].position.y=[.24,.1,.04][j-n]+(still||since('hut')>3?0:.09*max(0,sin(t*13+i*pi)))})
  {const w=since('pool',WIND)<5?3.4:.35,f=since('pool',SNOW)<9;ice.visible=f;if(!f&&!still)pool.turn=(pool.turn||0)+dt*w;const a=pool.turn||0;duck.position.set(.42*sin(a),.2+(still?0:.015*sin(t*2.3))+(since('pool',RAIN)<12?.09:0),.42*cos(a));duck.rotation.y=a+pi/2}
  keeper.startled=since('watch')<1.6;whirl=since('cards',WIND)<.2?16:whirl*Math.exp(-dt*.9);if(whirl>.02&&!still){turned+=whirl*dt;stir()}drum.rotation.y=turned
  upright.visible=since('candle',SNOW)<14;bent.visible=!upright.visible;bent.scale.y=since('candle',SUN)<20?1.25:1
  swim.visible=near&&view!=='shade'&&!D.evening&&!still

  // The table with the map: pins in their fields, and somebody dancing on every comb.
  pins.forEach((g,n)=>{const [x,z]=a3[n]<0?HOME[n]:spot(fields[a3[n]]).map((v,i)=>v-(i?DOWN:0)),p=pinAt[n],l=pick===37+n?1:0;p[0]=ease(p[0],x,slow(11));p[1]=ease(p[1],z,slow(11));p[2]=ease(p[2],l,slow(12));g.position.set(p[0]*HEX,.022+.09*p[2],p[1]*HEX+(a3[n]<0?0:0));g.rotation.z=p[2]*(still?0:.1*sin(t*6))})
  if(far<34){
   const away=(now-sent)/2600
   dancers.forEach(({g,f},n)=>{
    const {from:[x,y],way:[u,v],L}=runs4[n];let X,Y,a,lift=0
    // Up the line with a shake for every field, then round to where it began, once on this side and once on that.
    const w=(t/3.6+n*.27)%2,h=w%1,side=w<1?1:-1,c=L/2,s=(h/.62*L-5)/12,on=h<.62&&s>0&&s<plates[n][2];f.runs=on
    if(still)[X,Y,a]=[n===1?76:56,n===1?44:25,atan2(u,-v)]
    else if(h<.62){const d=h/.62*L,k1=on?sin(s*tau)*3:0;X=x+u*d-v*k1;Y=y+v*d+u*k1;a=atan2(u,-v)+(on?.36*cos(s*tau):0)}
    else{const b=(h-.62)/.38*pi,W1=side*(14+L*.12);X=x+u*(c+c*cos(b))-v*W1*sin(b);Y=y+v*(c+c*cos(b))+u*W1*sin(b);a=atan2(-u*c*sin(b)-v*W1*cos(b),v*c*sin(b)-u*W1*cos(b))}
    let px1=(X/100-.5)*SLAB+(n-1.5)*.482,py1=(.5-Y/100)*SLAB
    // When all four pins are in, everybody has a look at where theirs is.
    if(away<1&&!still){const s=sin(away*pi),to=floorOf.worldToLocal(pins[n].getWorldPosition(new T.Vector3));px1=mix(px1,to.x,soft(s*1.3));py1=mix(py1,to.y,soft(s*1.3));lift=mix(lift,to.z+.12,soft(s*1.3))+.12*sin(s*pi);f.runs=true}
    g.position.set(px1,py1,lift+.004);f.group.rotation.y=-a
   });if(away<1)stir()
  }
  // The others come and go. When it is known where to, they go there, and the flowers open for them.
  if(far<40&&!still||firstPaint)bees.forEach((b,i)=>{
   const T1=t*b.v,n=i%4,go=flown*2.4-.1-(i%12)*.05;let x=b.r*2.1*sin(T1+b.a)-.9,y=b.y+.18*sin(T1*2.3),z=b.r*1.5*cos(T1*1.1+b.a)-1.1,a=T1+b.a+pi/2
   if(i>7&&go>0){const f=meadow[n].at,w=(t*.13+i*.083)%1,s=flown<1?min(1,go):soft(w<.5?w*2.6-.15:(1-w)*2.6-.15),q=[f[0]+.3*sin(T1*2),f[1]+.1*sin(T1*3),f[2]+.3*cos(T1*2)];x=mix(x,q[0],s);z=mix(z,q[2],s);y=mix(y,q[1],s)+.9*sin(s*pi);a=atan2(f[0],f[2])+(w<.5?0:pi)}
   const rain=since('skeps',RAIN)<8?0:1;swarm(i,x,y,z,a,1.5*rain)
  })
  meadow.forEach(({bud,head},n)=>{const o=soft(flown*4.2-1.1-n*.25),s=o*(1+.2*sin(o*pi));head.scale.setScalar(max(.01,s));head.visible=o>.01;bud.scale.setScalar(max(.01,1-o));bud.visible=o<.99})
  firstPaint=false
 }

 // ── Films ──
 // One after the other, notes that come when the film has got that far. Whoever skips it does not hear them all at once.
 const tune=(tone,list)=>{let n=0;return t=>{while(n<list.length&&t>=list[n][0]){if(t<1)tone(...list[n].slice(1));n++}}}
 // On a tall screen the camera stays where it is and has a wider lens.
 const tall=()=>innerHeight>innerWidth,fit=c=>tall()?[...c.slice(0,5),c[5]*.76,64]:c
 const film=(id,{tone})=>{
  const cut=(time,notes,fly)=>{reel=0;const hum=tune(tone,notes);return {time,fly:t=>fit(fly(t)),draw(t){reel=t;hum(t);if(t===1&&hold===id)hold=''}}}
  if(id==='shade')return cut(4600,count(11,i=>[.12+i*.055,1250+i%3*180,.035,0,.03]),t=>[BX-1.5*soft(t),1.1,BZ,-pi/2+.45*soft(t),mix(.95,.36,soft(t)),mix(12,8.5,soft(t)),44])
  // From the poles over to the van in one go: the lamps, the shutter, and then somebody is asleep already.
  if(id==='evening')return cut(6800,[[.02,196,1.4,0,.05],[.06,247,1.4,0,.04],[.1,294,1.6,0,.04],...count(8,i=>[.05+i*.035,660+i*44,.3,0,.02]),...count(5,i=>[.6+i*.03,150-i*9,.07,0,.05]),[.75,73,.3,0,.08],[.81,330,.08,0,.04],[.88,98,.7,0,.05],[.95,123,.8,0,.03]],t=>{const s=soft((t-.27)/.36);return [mix(29,38,s),mix(3.4,3,s),mix(7,-.5,s),mix(1.15-.35*t,-.12-.1*t,s),mix(.44,.21,s),mix(10.4,4.9-.6*t,s),mix(46,42,s)]})
  if(id==='wax')return cut(8400,[...count(12,i=>[.03+i*.02,220+i%4*18,.18,0,.03]),...count(4,i=>[.41+i*.07,523+[0,131,65,261][i],.8,0,.05]),[.74,98,.5,0,.05],[.78,110,.5,0,.05]],t=>{const s=soft(t/.68),q=(t-.7)/.3;return t<.7?[HX+.1,4.6,HZ-(tall()?-.4:.8),mix(.25,-.1,s),tall()?.9:mix(.7,.42,s),mix(5,tall()?12:11,s),44]:[38,3,-.5,-.14-.06*q,.2,4.8-.5*q,42]})
  if(id==='drive'){const bells=count(9,i=>[.1+i*.095,1047,.7,0,.045]);let gone=false;return {time:8200,still:false,draw(t){riding=t<1;trip=soft((t-.09)/.86);if(t===1)trip=1;if(!gone&&t>0){gone=true;bells.hum=tune(tone,bells.flatMap(([a,...n])=>[[a,...n],[a+.012,1319,.5,0,.03]]))}bells.hum?.(t);both2(wheels,trip)},fly:t=>{const p=road.getPointAt(soft((t-.09)/.86)),yaw=mix(-.95,.1,soft(t));return fit([p.x-.4,p.y+1.5,p.z,yaw,mix(.12,.24,soft(t)),mix(6.5,8,sin(t*pi)),44])}}}
  if(id==='van')return cut(4200,count(3,i=>[.08+i*.24,[523,659,784][i],.7,0,.06]),t=>{const {x,y,z}=lorry.position,a=lorry.rotation.y;return [x+zone.position.x+.56*cos(a)+sin(a),y+zone.position.y+1.5,z+zone.position.z-.56*sin(a)+cos(a),a+mix(.35,-.2,soft(t)),.32,mix(2.5,3,t),40]})
 }
 const both2=(list,t)=>list.forEach(g=>{g.rotation.z=t*road.getLength()/.36})

 batch(T,[zone],[floor1,raked,sheet,heap])
 return {
  spots:[[shore,'shade',-6.4,1.4,0],[yard,'evening',0,2.9,0],[desk,'wax',0,1.6,0],[lorry,'van',-1.5,1.9,0],[otis,'seller',0,1.75,0],[board,'rules',0,.75,0],[lid,'dance',0,.75,0]],
  targets:{
   shade:[shore,-.6,.2,0,-pi/2,1.08,11.2],evening:[yard,0,1.2,0,0,.8,10.6],wax:[desk,0,.95,.05,0,.85,2.1],
   rules:[board,0,.12,0,-pi/2,.75,1.3],dance:[lid,0,.32,.04,.12,.3,.9],seller:face,tub:[tub,0,0,0,-.55,.4,1.2],
   ...Object.fromEntries(wax4.map((g,n)=>['plate'+(n+1),[g,0,0,0,0,.45,.62]]))
  },
  machines:{shade:[shore,-.55,.2,0,-pi/2,1.08,10.6,11],evening:[yard,0,1.15,-.1,0,.8,9.8,10.7],wax:[desk,0,.98,-.13,0,.85,2.3,1.86]},
  gates:[],
  drags:{shade:{trace:()=>-1,only:(i,a)=>beach[i]!=='T'&&a[i]===0},evening:{trace:a=>a[0],only:(i,a,p,from)=>i<16===from<16},wax:{carry:i=>i>36&&pins[i-37]}},
  looks:{seller:shopfront},
  operate(id,i,a,api){
   const {jar}=api,had=a[2],r=rules[id].tap(a,i,api)
   if(jar>=0&&id==='van'){last[['sand','awning','van','tubs'][i]]=last[id]=[jar,clock];if(r===false&&!(a[2]&&!had)&&vanSays[i][jar])api.say(vanSays[i][jar],3200)}
   if(id==='wax'&&r!==true&&i<37&&!a.includes(-1))sent=clock
   if(id==='van'&&a[2]&&!had)api.film('drive',()=>{const {x,z}=lorry.position;k.pip.put(W.floor,x+zone.position.x-2.2,z+zone.position.z+2.6,2.4);k.pip.behind();api.say('“I have never been overtaken by a gull before,” says Otis. “Two of them.” He looks into the tubs. “Still soup.”',6400)})
   if(id==='shade'&&beach[i]==='T')lifted[i]=clock
   if(r===true)hold=id,reel=0
   return r
  },
  film,
  // Weather on what is neither a puzzle nor a line: when it was, and which.
  rain(id,jar){if(id)last[id]=[jar,clock]},
  paint
 }
}
