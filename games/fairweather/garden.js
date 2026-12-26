// The rain garden and the greenhouse. It has rained here for seven years, and Tilda has grown vegetables all the same.
// The words are taken from docs/fairweather.md, the answers from garden-rules.js.
import {RAIN,SNOW,WIND,SUN,spots,runs,pools} from './valley.js'
import {choir,boards,bells,pumpkin,frogs,music,heard,letters,word,lit,flowers} from './garden-rules.js'
import {talker} from '../common/props.js'
import {stander} from '../common/acting.js'
import {habits,umbrella,frog,cast} from './folk.js'
import {creeper} from './beasts.js'
const rules={choir,boards,bells,pumpkin},{sin,cos,abs,min,max,hypot,sqrt,floor,atan2,PI:pi}=Math,tau=pi*2
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)),mix=(a,b,t)=>a+(b-a)*t,clamp=v=>min(1,max(0,v)),soft=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}

export const ids=['choir','boards','bells','pumpkin']
export const after={choir:['fine'],boards:['choir'],bells:['boards'],pumpkin:['bells']}
export const rooms=[
 {name:'The rain garden',needs:'fine',exits:[3],arrive:[['The rain garden','It has rained here for seven years. Everything has grown, and nothing has flowered.<br><br>A woman in a green oilskin is holding an umbrella over a slug. She has nothing over herself.<br><br><i>“Mind Gerald,” she says.</i>','Look around']]},
 {name:'The greenhouse',needs:'fine',round:true,size:[7,8,4.1],exits:[2]}
]
export const roads=[]
export const locations={choir:2,boards:2,bells:3,pumpkin:2},foundAt={sheet:2,word:2,planting:3,tildaDiary:2,tilda:3,gardener:2}
export const quests={choir:'Give the frogs their song back',boards:'Find the other half of the word',bells:'Get the sunflowers to look up',pumpkin:'Get the pumpkin to the table'}
export const names={choir:'Music stand',boards:'Greenhouse door',bells:'Sunflowers',pumpkin:'Pumpkin',sheet:'Sheet music',word:'Five boards',planting:'Card',gardener:'Tilda',tildaDiary:'Tilda’s diary',tilda:'Tilda’s form',can:'Watering can',washing:'Washing'}
export const links={choir:[],boards:['word'],bells:['planting']},recalls={boards:{word:['Tilda’s boards','<i>“It wasn’t a pond then.”</i>']},bells:{planting:['A card','<i>Four sizes, 1 to 4. One of each in every row and one of each in every column.</i>']}},legible={choir:'sheet',boards:'word',bells:'planting'},solves={sheet:'choir',word:'boards',planting:'bells'}
const row=(day,text,style='')=>'<div class="row"><b>'+day+'</b><span style="text-align:right;'+style+'">'+text+'</span></div>'
export const clues={
 sheet:['What is left of the music','The notes have run. All that can still be read is how many voices come in on each beat:<br><br><b>'+music.join(' ')+'</b>'],
 word:['Tilda’s boards',D=>D.boards?'BEECH. All its letters are the same above as below.':'<i>“I can never remember the word. So I painted it on boards and put them where I’d see them. It wasn’t a pond then.”</i>'],
 planting:['A card','<i>Four sizes, 1 to 4. One of each in every row and one of each in every column, so that nobody stands in the same light twice. They won’t lift their heads until their tags are right. They’re like that. T.</i>'],
 tildaDiary:['Tilda’s weather diary','<div class="table">'+row('Sunday','Everything leaned to the left. Gerald had to hold on.')+row('Monday','the ink has run','color:#5d86b4;filter:blur(.7px)')+row('Tuesday','Hung the washing out. Took it in dry.')+row('Wednesday','Hung it out again. Should have looked up.')+row('Thursday','something was here, and has been rubbed out','opacity:.5')+'</div>'],
 tilda:['A form from the garden','OBSERVATIONS is crossed out. Under it stands WISHES.<br><br><i>No wind on Monday. I have washing and no pegs.</i><br><br><i>Snow on one day, just the one. I have never seen a white pumpkin.</i>'],
 gardener:['Tilda',D=>says(D)]
}
export const said=['gardener']
export const games={
 choir:['The frog choir','Tap a frog and it gets a leaf. Tap the music stand and they sing.',null,null,null,'They have sung it through, with the end. Eight frogs are in bed.'],
 boards:['Half a word','Turn the five wheels up or down.',null,null,null,'BEECH, says the lock. The door is open.'],
 bells:['Heads in the sun','Tap a tag to turn it. Whoever stands behind somebody taller gets no sun. A slate keeps how many heads its stake has reached.',null,null,null,'Sixteen sunflowers are looking at you. When you move they do it again.'],
 pumpkin:['It was for the picnic','As big as a shed. It was smaller.',null,null,null,'It stands at the head of the table and looks as if it had been invited.']
}
export const tips={
 choir:['A frog croaks on the beats it has spots for. Its nose is beat one.','Begin with a beat that only one frog can sing. Then look for a beat that is full.','Frogs 2, 4 and 6 get a leaf. The rest sing.'],
 boards:['There is a word in the pond. Only the top of it stands out of the water and the weed.','Still water would show the rest. This water is never still, because it rains on it.','Freeze the pond with the snow. The word is BEECH.'],
 bells:['Hold the sun to one of the stakes and see how many heads it reaches. The slate remembers.','A tall one keeps the light off everybody behind it. If only two are lit, the second of them is the tallest in the row.','From the back: 2 3 1 4, then 4 1 3 2, then 3 4 2 1, then 1 2 4 3.'],
 pumpkin:['It has to go downhill to the table. Something runs that way already.','Water won’t carry it. Something smoother would. And the ditch is dry at the end.','Turn the board towards the meadow, fill the dry end with rain, freeze the ditch, and give the pumpkin the wind.']
}
export const waits={boards:'Eight frogs are singing the same four notes. Nobody could think of a word.',bells:'The door is locked.',pumpkin:'It is as big as a shed. Tilda says it is not finished.'}
export const prizes={choir:['Tilda’s diary','She was the observer. It is one of four.'],pumpkin:['The pumpkin','It is at the head of the table, and it has pulled its chair in.']}
export const scenes={
 choir:[['With the end','They sing it through once, all of it, with the end.<br><br>Then it is quiet. Eight frogs get into the water and go to bed.<br><br><i>“Seven years they’ve been wanting to finish that,” says Tilda. “Do you like cabbage?”</i>','',{look:'pond'}],
  ['Tilda’s diary','<i>“I used to write down what we got. For the house. I was the observer.”</i>','Open the diary',{to:'tildaDiary',look:'gardener',stay:'Not now'}]],
 boards:[[,,,3],['The greenhouse','In here it is dry. You had forgotten how loud the rain was.<br><br>Sixteen glass bells stand in four rows. Under each of them somebody is standing with their head down.','Look around']],
 bells:[['A flower','Sixteen sunflowers lift their heads and look at you.<br><br><i>“That’s a flower,” says Tilda after a while. “I’d forgotten how nosy they are.”</i>','',{look:'heads'}],
  ['The tag','She sees the tag on the yellow umbrella. She counts something on her fingers and stops at the thumb.<br><br><i>“The small one,” she says. “You had a hat with ears.”</i> She sits down on an upturned pot. <i>“And the others?”</i><br><br>You tell her. All of them.','',{look:'potted'}],
  ['Four o’clock','<i>“The frogs stopped at four that day. They do that before a storm. I was meant to send it in. I thought, it’s only frogs.”</i><br><br>She takes a form out of her hat. It has said OBSERVATIONS at the top for seven years. She crosses that out and writes WISHES.','Read her form',{to:'tilda',look:'potted',stay:'Not now'}]],
 pumpkin:[['The head of the table','It goes down to the meadow like a train, stops at the table and looks as if it had been invited.<br><br><i>“Seven years late,” says Mica. “For a pumpkin that is early.”</i>','',{look:'seat'}]]
}
export const fresh=Object.fromEntries(ids.map(id=>[id,was=>rules[id].start(was)]))
export const afield=['pumpkin'],takes={choir:[SNOW,WIND],boards:[SNOW,SUN],bells:[SUN],pumpkin:[RAIN,SNOW,WIND,SUN]}
// What gets some weather and has something to say to it: rain, snow, wind, sun.
export const pours={
 gardener:['“I’ve got that one,” says Tilda.','“Not on Gerald,” says Tilda.','Both plaits go up at once.','Tilda shuts her eyes. She had forgotten that it comes with warm.'],
 cabbage:['Another bucket.','It could pass for a cauliflower.','It turns a page.','It opens a little. There is another cabbage inside.'],
 laundry:['That makes no difference.','Now it can stand by itself.','Everything waves.','It is dry for as long as you look at it.'],
 scarecrow:['It runs off the umbrella. That was the idea.','A snowman, for a minute.','He waves with both arms.','He has a shadow now. Nobody is scared of that either.'],
 race:['It makes the track faster. Nobody is faster.','The race is stopped. Nobody can tell.','Number 3 is in the lead, and surprised.','All three go indoors.'],
 hooks:['The ink runs. THE DEAN is THE BEAN now.','Forty small hats.','It sounds like a very small orchestra.','Norris looks out, and goes back in.'],
 barrel:['Full is full.','It has a lid now.','It hoots like an owl.','A finger less. It will be made up for.'],
 paint:['That is why.','It sticks to the paint.','It helps a little. Then it rains on it.','Almost. Then it rains on it.'],
 boards:['Half of the word gets wet. The other half was wet.',,'The rings run to one side and come back.',],
 oven:['It hisses at you.','It is gone before it lands.','It roars up the pipe.','It was warm already.'],
 bucket:['It rings a whole tune.','It is quiet for once.','It hums.','It was looking forward to the next drop.'],
 cat:['It is fuller, and no more of a cat.','Now it is a white one.',,'It would lie down in that, if it were one.'],
 pumpkin:['It has had enough of that.','“So that’s what it looks like,” says Tilda. “It suits it.”','It stays. It has a place at the table now.','It gets a little rounder.'],
 bells:['Sixteen bells ring very quietly.','Frost on the outside, steam on the inside.','Something in there says “psst”.','They all close their eyes.']
}
export const strays={can:[2,RAIN,'It floats out over the rim, looks round and shakes the drops off. Then it goes home over the roofs.'],washing:[2,WIND,'It was between two shirts. It had taken itself for a pillowcase.']}
export const remarks={
 choir:['“The post is late as well,” says Mica. “It does not sing about it.”','“Eight voices, four notes,” says Mica. “I have had parcels like that.”'],
 boards:['“I only deliver whole words,” says Mica.','“Somebody has posted half a sign,” says Mica.'],
 bells:['“They look like letters nobody has opened,” says Mica.','“I would not want to be looked at by all of those,” says Mica.'],
 pumpkin:['“That is not a parcel,” says Mica. “That is an address.”','“I am not carrying it,” says Mica.']
}
export const evidence=id=>id==='boards'?'<p>B E E C H</p>':id==='choir'?'<p>1, 3, 5, 7 and 8 sang. 2, 4 and 6 held the leaves.</p>':''
const talks=talker()
// What Tilda has to say, by how far things are.
const says=D=>D.pumpkin?talks('“It always wanted to see the table,” says Tilda.','“I’ll bring the forks,” says Tilda. “It won’t fit on a fork.”','“Mind Gerald,” says Tilda. “He’s been up all night with a lettuce.”')
 :D.bells?talks('“Take the pumpkin,” says Tilda. “It was for the picnic. It was smaller.”','“It only has to go downhill,” says Tilda. “It has never seen the point of that.”')
 :D.boards?talks('“Is it dry in there?” says Tilda. “I haven’t dared to look. They were seedlings.”','“Gerald isn’t allowed in,” says Tilda. “He knows why.”')
 :D.choir?talks('“I can never remember the word. So I painted it on boards and put them where I’d see them. It wasn’t a pond then.”','“Good house, that,” says Tilda. “All glass. Nobody has been able to get at the tomatoes since the Friday.”')
 :talks('“They’ve been stuck on the same four notes since the Friday. I’d let them finish, but the sheet got wet.”','“Forty slugs, and I’ve a name for every one. The frogs I only number.”')

// ── How water and glass look ───────────────────────────────────────
// Five boards stand in the water in front of the greenhouse. `FACE` is the middle of their front at the waterline, and what they look at is the pond.
const SURFACE=pools[0][4],S=Math.SQRT1_2,HOUSE=spots.glass,yard=(x,z)=>[HOUSE[0]+S*(x+z),HOUSE[1]+S*(z-x)],PITCH=.52,HIGH=.6,FACE=yard(0,5.63)
const f1=v=>v.toFixed(3)
// Every drop of rain makes a ring. `at` in the world, seen from close by.
const drops=`vec2 drops(vec2 p){vec2 r=vec2(0.);for(int i=0;i<3;i++){vec2 q=p*(1.5+float(i)*.6)+float(i)*.37,o=floor(q);vec4 one=pick(o*5.+.5+float(i)*31.);float t=fract(time*(.8+one.a*.6)+one.b);vec2 d=q-o-.3-.4*one.rg;float l=length(d);r+=d/max(l,.01)*sin((l-t*.55)*46.)*smoothstep(.1,.0,abs(l-t*.55))*(1.-t);}return r;}`
// All the water of the garden is one surface. The colour of a corner says what it belongs to: 0 and 5 the pond, 1 to 4 the ditch and how far along it that lies, 6 what runs over
// an edge, 7 a puddle and how far out in it that lies.
// Frozen, the pond is a black mirror. Before that only the colour of what stands in it can be seen, and no letters. What stands in it is worked out for every line of sight, so it is there from every side.
const water=lib=>({name:'gardenwater',firm:true,bare:true,lib:lib+'uniform vec4 wet,icy;uniform vec3 skyLow;uniform float pondice,cosy;',far:drops+`
vec3 mirror(vec3 p,vec3 r,float ice){
vec3 sky=mix(vec3(.05,.10,.07),above*.62,smoothstep(.08,.55,r.y+(textureLod(wool,r.xz/(r.y+.3)*.09+time*.002,0.).g-.5)*.5));
vec2 o=p.xz-vec2(${FACE.map(f1)});float d=dot(o,vec2(${f1(S)})),k=dot(r.xz,vec2(${f1(S)}));if(k>-.05)return sky;
float t=-d/k;vec3 h=vec3(o,0.).xzy+r*t;float u=dot(h.xz,vec2(${f1(S)},-${f1(S)}));vec2 q=vec2(u/${f1(PITCH*5)}+.5,h.y/${f1(HIGH)});
if(d>0.&&abs(q.x-.5)<.5&&q.y<1.){vec4 b=texture(map,q);if(b.a>.5)return mix(vec3(.50,.47,.32),b.rgb,.12+.88*ice)*above*mix(.8,1.5,ice);}
// Behind them the front of the greenhouse, pale, with its door.
t=-(d+3.3)/k;if(d<-3.3)return sky;h=vec3(o,0.).xzy+r*t;u=dot(h.xz,vec2(${f1(S)},-${f1(S)}));
if(abs(u)<3.1&&h.y<4.6-abs(u)*.35){float bar=step(.86,fract(u*2.))+step(.9,fract(h.y*1.4));return mix(vec3(.16,.21,.18)+cosy*vec3(.9,.5,.18)*smoothstep(1.6,.2,abs(u)),vec3(.4,.47,.42),min(bar,1.))*above;}
return sky;}`,skin:`
vec2 w=at.xz;int lane=int(tint.r*8.+.5);float depth=at.y-tall(w);bool pond=lane==0||lane==5,ditch=lane>0&&lane<5;
if(depth<0.||lane==5&&length((w-vec2(${pools[0].slice(0,2).map(f1)}))/vec2(${pools[0].slice(2,4).map(f1)}))<.985||ditch&&tint.g>wet[lane-1])discard;
vec3 v=normalize(near);float close=1.-smoothstep(12.,34.,length(near)),shore=1.-smoothstep(.0,.2,depth);vec4 big=grain(w*.5),fine=grain(w*2.3);
float lump=textureLod(wool,w*.06+.3,0.).g*.5+shore*-.3+.35,ice=smoothstep(lump,lump+.12,(pond?pondice:ditch?icy[lane-1]:0.)*1.15);
vec2 r=drops(w)*W4.x*close*.75*(1.-ice);
if(!pond&&lane<7){vec4 run=grain(vec2(st.x*1.1-time*1.5,st.y*1.9)),race=grain(vec2(st.x*.6-time*1.1,st.y*3.1));r+=(run.rg+race.gr-1.)*.5*(1.-ice);}
else r+=(grain(w*.7+time*.05).rg-.5)*.1*(1.-ice);
r+=(fine.rg-.5)*.03*ice;n=normalize(vec3(r.x,1.,r.y));
float f=pow(1.-max(-dot(v,n),0.),3.);vec3 back=reflect(v,n);back.y=abs(back.y)+.02;vec3 seen=pond?mirror(at,back,ice):mix(vec3(.05,.10,.07),above*.55,smoothstep(.1,.7,back.y+(big.g-.5)*.6));
vec3 c=mix(vec3(.15,.19,.10),vec3(.030,.066,.050),smoothstep(0.,.5,depth+(big.r-.5)*.2));
// Water that runs is white where it breaks.
if(!pond&&lane<7)c=mix(c,vec3(.62,.74,.70),smoothstep(.68,.9,grain(vec2(st.x*1.7-time*2.2,st.y*2.6)).r*.6+fine.g*.3+abs(st.y)*.18)*.6);
c=mix(c,vec3(.6,.68,.62),shore*smoothstep(.45,.7,fine.r+.2*sin(time*1.3+w.x*3.))*.35*(1.-ice));
vec3 cold=pond?vec3(.012,.018,.022):mix(vec3(.50,.66,.76),vec3(.84,.92,.96),big.r*.6+fine.r*.4);
// White at the edge, with needles that grow inwards, and a few old scratches.
float frost=smoothstep(.55,.9,shore+fine.r*.5)*.9+(pond?.0:.15)+.35*smoothstep(.485,.5,big.b)*smoothstep(.515,.5,big.b)*smoothstep(.4,.7,big.r);
cold=mix(cold,vec3(.86,.91,.95),clamp(frost,0.,1.)*(pond?.8:.6));
c=mix(c,cold,ice);extra+=seen*mix(.12+.8*f,pond?.42+.55*f:.16+.5*f,ice)*(1.-frost*ice*.7);
base=vec4(c,mix(clamp(depth*5.+.25,0.,.97),1.,ice));
if(lane==7)base.a=.85*smoothstep(1.,.8,tint.g+(big.g-.5)*.7+.12*sin(atan(st.y,st.x)*3.+w.x));
if(lane==6){float a=grain(vec2(st.x*.9-time*1.4,st.y*4.+w.x+w.y)).r;base=vec4(mix(vec3(.22,.33,.32),vec3(.82,.92,.92),smoothstep(.4,.75,a)),.3+.6*a);extra=vec3(0.);}`})
// The panes of the greenhouse are steamed up, and rain runs down them. `st` is in metres. Behind them something large and green leans on the glass.
// `far` is what one sees through them: the plants from outside, and the garden and the rain from inside.
const panes=lib=>({name:'panes',firm:true,bare:true,lib:lib+'uniform float cosy;',skin:`
vec2 cell=vec2(.46,.66),g=st/cell,f=fract(g),e=min(f,1.-f)*cell;float px=length(fwidth(st)),bar=1.-smoothstep(.014,.016+px,min(e.x,e.y)),near1=1.-smoothstep(.02,.07,px);
float lump=textureLod(wool,st*.12+.37,0.).g,leaf=textureLod(wool,st*vec2(.55,.4)+.1,0.).r,plant=smoothstep(.40,.62,lump*.75+leaf*.4-max(st.y-1.4,0.)*.11);
vec3 c=mix(vec3(.38,.50,.42),vec3(.035,.13,.05),plant);c=mix(c,vec3(.56,.70,.62),.12+.25*grain(st*.8).r+.2*lot(floor(g)));
float k=floor(st.x*15.),q=lot(k),s=fract(st.x*15.)-.5,y=fract(st.y*.42+time*(.10+.22*q)+q*9.),drip=smoothstep(.42,.1,abs(s+.25*sin(st.y*5.+q*9.)))*step(.45,q)*smoothstep(0.,.05,y)*smoothstep(.9,.1,y);
c*=1.-.35*drip*near1;extra+=above*.3*drip*near1*smoothstep(.12,.0,y);
c=mix(c,vec3(.95,1.,.92),bar);float fres=pow(1.-abs(dot(normalize(near),n)),3.);extra+=above*(.05+.35*fres)*(1.-bar);
extra+=cosy*vec3(1.,.56,.2)*(.32+.4*(1.-plant))*(1.-.75*bar)*smoothstep(3.6,.4,st.y);
base.rgb=c;`})
// The nine letters of the lock, each the same above as below. They are drawn in a square of one by one.
const strokes={
 B:c=>{c.moveTo(.24,.1);c.lineTo(.24,.9);c.moveTo(.24,.12);c.lineTo(.5,.12);c.arc(.5,.31,.19,-pi/2,pi/2);c.lineTo(.24,.5);c.moveTo(.5,.5);c.arc(.5,.69,.19,-pi/2,pi/2);c.lineTo(.24,.88)},
 C:c=>{c.ellipse(.54,.5,.32,.38,0,pi*.27,pi*1.73)},
 D:c=>{c.moveTo(.24,.1);c.lineTo(.24,.9);c.moveTo(.24,.12);c.lineTo(.4,.12);c.ellipse(.4,.5,.36,.38,0,-pi/2,pi/2);c.lineTo(.24,.88)},
 E:c=>{c.moveTo(.27,.1);c.lineTo(.27,.9);for(const y of [.12,.5,.88]){c.moveTo(.27,y);c.lineTo(y===.5?.68:.78,y)}},
 H:c=>{for(const x of [.24,.76]){c.moveTo(x,.06);c.lineTo(x,.94)}c.moveTo(.24,.5);c.lineTo(.76,.5)},
 I:c=>{c.moveTo(.5,.1);c.lineTo(.5,.9);for(const y of [.12,.88]){c.moveTo(.32,y);c.lineTo(.68,y)}},
 K:c=>{c.moveTo(.24,.06);c.lineTo(.24,.94);for(const y of [.08,.92]){c.moveTo(.27,.5);c.lineTo(.78,y)}},
 O:c=>{c.ellipse(.5,.5,.34,.38,0,0,tau)},
 X:c=>{c.moveTo(.2,.08);c.lineTo(.8,.92);c.moveTo(.8,.08);c.lineTo(.2,.92)}
}
// One of them on a canvas that is measured in metres.
const letter=(c,l,x,y,w,h,bold)=>{c.save();c.translate(x,y);c.scale(w,h);c.beginPath();strokes[l](c);c.restore();c.lineWidth=bold;c.stroke()}

export function build(k){
 const {T,group,mesh,box,cyl,disk,ball,rod,art,paint,fill,line,label,rand,parts,can,world,c:C}=k,[garden,room]=k.zones,{ground,common,wild}=world,{lib}=world.land,{tube}=k
 const put=(x,z,a=0,id='')=>world.put(garden,x,z,a,id),V=T.Vector3,skip=[],airy=[],vec=(...v)=>new V(...v)
 // Something with a look of its own is not merged with the rest.
 const alone=(m,o={})=>{skip.push(m);Object.assign(m,{castShadow:false,raycast(){}},o);return m}
 const looking=(look,o={})=>Object.assign(new T.MeshLambertMaterial(o),{look})
 // Unseen, and only there for the finger.
 const feel=(p,x,y,z,w,h,d)=>{const m=box(p,C.cream,x,y,z,w,h,d);m.layers.set(1);m.castShadow=false;return m}
 // A sheet of nx by ny squares with a colour at every corner, seen from both sides unless `one` is set. `at(u,v)` returns x, y, z and red, green, blue.
 const cloth=(nx,ny,at,one)=>{
  const p=[],c=[],index=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const q=at(i/nx,j/ny);p.push(...q.slice(0,3));c.push(...q.slice(3))}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;index.push(a,b,a+1,a+1,b,b+1)}
  let g=new T.BufferGeometry(p,null,index),q=[...g.computeVertexNormals()]
  if(!one){const n=p.length/3,m=index.length;for(let i=0;i<m;i+=3)index.push(index[i]+n,index[i+2]+n,index[i+1]+n);g=new T.BufferGeometry([...p,...p],null,index);c.push(...c);q=[...q,...q.map(v=>-v)]}
  g.setAttribute('normal',new T.Float32BufferAttribute(q,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g
 }
 const tint=(h,q)=>[16,8,0].reduce((o,s)=>o|min(255,(h>>s&255)*q)<<s,0),ink=c=>{const q=new T.Color(c);return [q.r,q.g,q.b]},shade=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
 Object.assign(common,{wet:[1,0,0,1],icy:[0,0,0,0],pondice:[0],cosy:[0]})

 // ── The water ──
 const planks=each(5,i=>HIGH-.05*((i*2)%3)),face=paint(c=>{
  c.scale(100/(PITCH*5),100/HIGH);c.strokeStyle='#1f4a33'
  ;[...word].forEach((l,i)=>{const x=(i+.5)*PITCH,h=planks[i];c.fillStyle=['#f1e4bd','#efe0b2','#f3e8c6','#ecdcae','#f1e4bd'][i];c.fillRect(x-.225,HIGH-h,.45,h)
   c.save();c.beginPath();c.rect(x-.225,HIGH-h,.45,h);c.clip();for(let j=0;j<7;j++){c.fillStyle='rgba(120,96,52,.13)';c.fillRect(x-.225+.065*j+.02*rand(),0,.012,1)}
   c.fillStyle='rgba(74,110,52,.5)';for(let j=0;j<16;j++){c.beginPath();c.arc(x-.22+rand()*.44,HIGH-.02+.03*rand(),.02+.035*rand(),0,tau);c.fill()};letter(c,l,x-.18,HIGH-.46,.36,.92,.078);c.restore()})
 },PITCH*5/HIGH)
 const wetness={p:[],uv:[],c:[],index:[]},drop=(x,y,z,lane,t=0,u=0,v=0)=>{const {x:a,y:b,z:c}=garden.position,{p}=wetness;p.push(x-a,y-b,z-c);wetness.c.push(lane/8,t,0);wetness.uv.push(u,v);return p.length/3-1}
 // Rows of corners, each joined to the one before.
 const flow=list=>list.forEach((r,j)=>j&&r.forEach((n,q)=>q&&wetness.index.push(list[j-1][q-1],r[q-1],list[j-1][q],list[j-1][q],r[q-1],n)))
 // What runs over an edge at (x,y,z) towards the side `a`, and how far it falls.
 const fall=(x,y,z,a,h,w=.12,out=.12)=>flow(each(5,j=>[-1,1].map(s=>drop(x+sin(a)*out*sqrt(j/4)+cos(a)*s*w/2,y-h*(j/4)**1.6,z+cos(a)*out*sqrt(j/4)-sin(a)*s*w/2,6,0,h*j/4,s*w/2))))
 const pool=(x,h,z,w,d,lane)=>flow([.02,1].map(r=>each(29,i=>{const a=-i/28*tau;return drop(x+sin(a)*w*r,h,z+cos(a)*d*r,lane,r,sin(a)*r,cos(a)*r)})))
 for(const [lane,[x,z,w,d,h]] of [[0,pools[0]],[5,pools[2]]])pool(x,h,z,w*1.06,d*1.06,lane)
 {
  // A ditch runs full to the brim. Where it bends, its edges meet.
  const {ditch,spill}=runs,strip=(lane,list)=>{
   const long=[0];list.forEach(([x,z],i)=>i&&long.push(long[i-1]+hypot(x-list[i-1][0],z-list[i-1][1])));const side=i=>{const [a,b]=[list[max(0,i-1)],list[min(list.length-1,i+1)]],l=hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/l,(a[0]-b[0])/l]},all=[]
   for(let i=0;i<list.length-1;i++){const n=Math.ceil((long[i+1]-long[i])/.6),[a,b]=[side(i),side(i+1)];for(let j=i?1:0;j<=n;j++){const t=j/n,[x,z,h]=list[i].map((v,q)=>mix(v,list[i+1][q],t)),s=a.map((v,q)=>mix(v,b[q],t)),u=mix(long[i],long[i+1],t);all.push([-1.05,-.5,0,.5,1.05].map(o=>drop(x+s[0]*o,h+.2,z+s[1]*o,lane,u/long.at(-1),u,o)))}}flow(all)
  }
  // The weather ends between the fourth and the fifth point of the ditch.
  const cut=.52,rim=ditch[3].map((v,i)=>mix(v,ditch[4][i],cut));strip(1,ditch.slice(0,3));strip(2,[...ditch.slice(2,4),rim]);strip(3,[rim,...ditch.slice(4)]);strip(4,spill)
 }

 // ── The greenhouse, from outside ──
 const IRON=0xeef6ea,MINT=0x7fc09c,house=put(HOUSE[0],HOUSE[1],pi/4);world.town.plots.push(Object.assign([HOUSE[0],HOUSE[1],3.1,2.3,pi/4,0,4.8],{glass:true}))
 const glass=looking(panes(lib),{side:2}),glazed=(p,g,x=0,y=0,z=0,a=0,tilt=0)=>{const m=mesh(p,g,0xffffff,x,y,z);m.material=glass;m.rotation.set(tilt,a,0,'YXZ');return alone(m)}
 // A wall of glass between points, in metres, and one that is bent: `list` holds how far out and how high.
 const pane=list=>{const s=new T.Shape;list.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));return new T.ShapeGeometry(s)}
 const bent=(list,a,b)=>{const p=[],uv=[],index=[];let far=0;list.forEach(([z,y],i)=>{if(i)far+=hypot(z-list[i-1][0],y-list[i-1][1]);p.push(a,y,z,b,y,z);uv.push(a,far,b,far);if(i){const n=i*2;index.push(n-2,n-1,n,n-1,n+1,n)}});return new T.BufferGeometry(p,uv,index)}
 // Iron ribs along the same line.
 const rib=(g,x,list,s=1,r=.035)=>list.forEach(([z,y],i)=>i&&rod(g,IRON,[x,list[i-1][1],s*list[i-1][0]],[x,y,s*z],r))
 const W=3.1,D=2.3,L=.42,Z=3.15,eave=2.35,curve=each(7,i=>{const t=i/6*pi/2;return [D-1.75*(1-cos(t)),eave+1.45*sin(t)]}),crown=[[.55,3.8],[.55,4.22],[0,4.62]]
 {
  const g=house,wall=[[D,L],[D,eave],...curve.slice(1)]
  box(g,0x8d968c,0,L/2-.5,0,2*W+.2,L+1,2*D+.2).userData.laid=3;box(g,0xb9c2b2,0,L+.02,0,2*W+.32,.07,2*D+.32)
  for(const s of [-1,1]){
   const side=group(g,0,0,0,s>0?0:pi)
   glazed(side,bent(wall,-W,W));glazed(side,bent(crown.slice(0,2),-2.3,2.3));glazed(side,bent(crown.slice(1),-2.45,2.45))
   for(const x of [-3.1,-1.55,0,1.55,3.1])rib(side,x,wall,1,abs(x)>3?.06:.035)
   for(const [z,y,r,w] of [[D,eave,.06,W],[.55,3.8,.05,W],[.55,4.22,.04,2.4]])rod(side,IRON,[-w,y,z],[w,y,z],r)
   // The gutter, with more in it than it can hold.
   rod(side,MINT,[-W-.1,eave+.06,D+.1],[W+.1,eave+.06,D+.1],.07)
   glazed(g,pane([[-D,L],[-D,eave],...curve.slice(1).map(([z,y])=>[-z,y]),...curve.slice(1).reverse(),[D,L]]),s*W,0,0,pi/2)
   glazed(g,pane([[-.55,3.8],[-.55,4.22],[0,4.62],[.55,4.22],[.55,3.8]]),s*2.3,0,0,pi/2)
   rib(g,s*W,curve,-1,.06);rod(g,IRON,[s*W,eave,-D],[s*W,eave,D],.045);rod(g,IRON,[s*W,1.4,-D],[s*W,1.4,D],.03);for(const z of [-1.15,0,1.15])rod(g,IRON,[s*W,L,z],[s*W,3.75,z],.03)
  }
  rod(g,IRON,[-2.5,4.64,0],[2.5,4.64,0],.05);for(let i=-5;i<=5;i++){cyl(g,IRON,i*.48,4.76,0,.012,.2,.03,6);ball(g,i%5?IRON:C.gold,i*.48,4.88,0,i%5?.035:.07)}
  // The porch.
  for(const s of [-1,1]){
   const q=group(g,0,0,0,s*pi/2),span=(a,b)=>s>0?[-b,-a]:[a,b];glazed(q,bent([[1.35,.1],[1.35,2.75]],...span(D,Z)));glazed(q,bent([[0,3.72],[1.5,2.65]],...span(1,Z+.14)))
   rod(g,IRON,[s*1.35,.05,Z],[s*1.35,2.75,Z],.07);rod(g,IRON,[s*1.46,2.68,Z+.03],[0,3.74,Z+.03],.06);rod(g,MINT,[s*1.5,2.68,D-.3],[s*1.5,2.68,Z+.16],.06)
  }
  glazed(g,pane([[-1.35,.06],[-1.35,2.75],[0,3.72],[1.35,2.75],[1.35,.06],[1.05,.06],[1.05,2.55],[-1.05,2.55],[-1.05,.06]]),0,0,Z)
  rod(g,IRON,[0,3.74,1],[0,3.74,Z+.14],.05);ball(g,C.gold,0,3.9,Z+.05,.09);cyl(g,IRON,0,3.8,Z+.05,.03,.12)
  for(const s of [-1,1])box(g,MINT,s*1.1,1.32,Z,.1,2.62,.14);box(g,MINT,0,2.6,Z,2.3,.12,.16)
  // Two steps lead down into the pond. It was not a pond then.
  for(const [y,z,w,d] of [[-.02,Z+.55,3.5,1.35],[-.2,Z+1.4,3.1,.5],[-.42,Z+1.85,2.8,.5]])box(g,0xa9b0a0,0,y-.35,z,w,.8,d).userData.laid=3
 }

 // A door of glass and mint green iron, 2.06 wide, with its hinge at 0.
 const TALL=2.44,door_=leaf=>{
  for(const [x,y,w,h] of [[.05,TALL/2,.1,TALL],[2.01,TALL/2,.1,TALL],[1.03,.05,2.06,.1],[1.03,TALL-.05,2.06,.1],[1.03,.78,2.06,.09],[1.03,1.84,2.06,.09]])box(leaf,MINT,x,y,0,w,h,.09)
  box(leaf,0x7aad92,1.03,.42,0,1.9,.66,.05);for(let i=0;i<9;i++)box(leaf,0x6d9f85,.13+i*.225,.42,.03,.012,.64,.012)
  for(const s of [-1,1])glazed(leaf,pane([[.1,.8],[.1,TALL-.08],[1.96,TALL-.08],[1.96,.8]]),0,0,s*.01);k.hoop(leaf,C.gold,1.9,.98,.09,.055,.013)
 }
 // This one carries the lock: five wheels with nine letters each, and only the front of them looks out of the case. Once it is open it is only a door.
 const leaf=group(house,-1.03,.06,Z+.02),REEL=.56,ARC=.7,LOCK=1.32;leaf.userData.own=true;door_(leaf)
 const wheelsOf=[],lock=group(leaf,1.03,LOCK,.05),wheels=paint(c=>{c.scale(100/1.02,100/1.17);c.strokeStyle='#1f4a33';[...letters].forEach((l,i)=>{const x=i%3*.34,y=floor(i/3)*.39;c.fillStyle='#f3e7c4';c.fillRect(x,y,.34,.39);c.fillStyle='#b9a878';c.fillRect(x,y,.34,.008);c.fillRect(x,y+.382,.34,.008);letter(c,l,x+.035,y+.05,.27,.29,.05)})},.87)
 // What turns through a few pictures, nine or fewer of them on one sheet: the wheels of the lock, 0 to 4, and the tags in front of the bells, 5 to 20.
 const REELS={name:'reel',firm:true,lib:'uniform vec4 reel[6];',skin:'{int i=int(tint.r*32.+.5);float p=reel[i/4][i%4]-st.y,q=floor(p+.5),f=.5+q-p;q=mod(q,floor(tint.g*16.+.5));base.rgb=texture(map,vec2((mod(q,3.)+st.x)/3.,1.-(floor(q/3.)+1.-f)/3.)).rgb*(1.-.55*smoothstep(.45,.95,abs(st.y)));}'};common.reel=each(24,()=>0)
 {
  const p=[],uv=[],c=[],index=[];each(5,i=>{const wheel=wheelsOf[i]=parts(lock,'boards',i,(i-2)*.4,0,0);wheel.userData.as=()=>k.D.boards&&'to3';feel(wheel,0,0,.06,.4,.86,.2);for(let j=0;j<=8;j++){const a=(j/8-.5)*2*.6,n=p.length/3;for(const s of [-1,1]){p.push((i-2)*.4+s*.17,REEL*sin(a),REEL*(cos(a)-cos(.6))+.01);uv.push(s/2+.5,a/ARC);c.push(i/32,9/16,0)}if(j)index.push(n-2,n-1,n,n-1,n+1,n)}})
  const g=new T.BufferGeometry(p,uv,index);g.setAttribute('color',new T.Float32BufferAttribute(c,3));const m=new T.Mesh(g,looking(REELS,{map:wheels}));lock.add(m);alone(m)
  for(const s of [-1,1]){box(lock,C.gold,0,s*.37,.05,2.12,.09,.16);box(lock,0xb98232,0,s*.44,.03,2.06,.05,.1);box(lock,C.gold,s*1.03,0,.05,.07,.8,.17);for(const q of [-1,1])ball(lock,0xb98232,s*1.03,q*.37,.14,.035)}
  for(let i=0;i<4;i++)box(lock,0xc8913c,(i-1.5)*.4,0,.05,.055,.7,.16)
 }

 k.doors.push({leaf,to:3,turn:-1.75,when:D=>D.boards,locked:'It is locked. It wants a word of five letters.'})
 // The pond belongs to the lock: what is poured on it in the close look falls in front of the boards.
 feel(parts(house,'boards',5,0,SURFACE-house.position.y-garden.position.y,6.9),0,0,0,3.4,.06,2.3)

 // ── Half a word ──
 const sign=group(garden,FACE[0]-garden.position.x,SURFACE-garden.position.y,FACE[1]-garden.position.z,pi/4)
 {
  const top=mesh(sign,new T.PlaneGeometry(PITCH*5,HIGH),face,0,HIGH/2,.001);top.material.transparent=true;alone(top)
  each(5,i=>{const x=(i-2)*PITCH,h=planks[i];box(sign,0xcdb98a,x,h/2-.3,-.03,.45,h+.6,.05);for(const s of [-1,1]){box(sign,0x7b6a48,x+s*.13,-.1,-.08,.05,.86,.05);ball(sign,0x5c5140,x+s*.13,h-.09,.002,.014)}})
 }
 // While it rains into the pond, its weed is washed up against the boards and hides what tells one letter from another. In the ice it lies still.
 // Snow and sun on the boards mean the water they stand in.
 let hand=-1;const weed=group(sign);weed.userData.own=true;sign.userData.as=()=>!k.D.boards&&[SNOW,SUN].includes(hand)?'part/boards/tile5':''
 {
  const leaf=cloth(4,4,(u,v)=>{const t=(u-.5)*2,w=sqrt(max(0,1-(2*v-1)**2))*(1-.25*v);return [.052*t*w,.1*v,.022*t*t-.03*v*v,...shade(ink(0x35652f),ink(0x9cc65c),abs(t)<.2?.95:.25+.6*v)]});leaf.green=true
  for(const [r,n] of [[0,34],[1,33],[2,33],[3,32],[4,30]])each(n,i=>{const q=i*2.4+r*1.3,b=mesh(weed,leaf,0xffffff,((i+.5)/n-.5)*2.66+.03*sin(q*3),.054*r-.03+.02*sin(q),.18-.03*r+.015*cos(q));b.rotation.set(-.35-.35*(.5+.5*sin(q*1.7)),.9*sin(q*2.1),.5*cos(q));b.scale.setScalar(.95+.3*sin(q*2.7)**2)})
 }

 // ── The frog choir ──
 // They sit on lily pads and look at the music, which stands at the edge of the water. Whoever sees them from behind can read their backs.
 // In here z goes out into the pond, away from the stand.
 const stage=group(garden,-32-garden.position.x,SURFACE-garden.position.y,7.8-garden.position.z,-pi/2),SEATS=[[-1.22,-.42],[0,-.42],[1.22,-.42],[-.62,.63],[.62,.63],[-1.22,1.68],[0,1.68],[1.22,1.68]],NOTES=[262,352,196,283,247,208,294,220]
 // Where each of them goes to bed. Only the eyes look out there.
 const BEDS=[[-2.3,-.25],[-2.75,.75],[2.35,.1],[-2.15,2.35],[2.5,1.35],[-.75,2.95],[.75,3.1],[2.1,2.75]]
 airy.push(stage)
 // The pond is not for walking, least of all in front of an audience.
 world.floor.solid([[-30.9,5.4],[-30.9,10.2],[-36,10.2],[-36,5.4]],SURFACE-2,SURFACE+2,undefined,true)
 {
  // Eight pads, each with a cut in it, veins, and a rim that curls up. Drops stand on them.
  const p=[],q=[],c=[],index=[];SEATS.forEach(([x,z],s)=>{
   const n=p.length/3,turn=pi+[.2,-.25,.1,-.15,.3,-.1,.15,-.3][s];for(let j=0;j<=4;j++)for(let i=0;i<=28;i++){const a=turn+.16+i/28*(tau-.32),v=j/4,r=.6*v*(1+.03*sin(a*7+s));p.push(x+sin(a)*r,.03+.045*v**5+.01*sin(a*5+s)*v,z+cos(a)*r);q.push(sin(a)*.3*v**3,1,cos(a)*.3*v**3);c.push(v,i/28,s/8)}
   for(let j=0;j<4;j++)for(let i=0;i<28;i++){const a=n+j*29+i,b=a+29;index.push(a,b,a+1,a+1,b,b+1)}
  })
  const g=new T.BufferGeometry(p,null,index);g.setAttribute('normal',new T.Float32BufferAttribute(q,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));p.forEach((_,i)=>i)
  alone(mesh(stage,g,0xffffff,0,0,0)).material=looking({name:'pads',firm:true,bare:true,lib,skin:`
float r=tint.r,ray=abs(fract(tint.g*11.)-.5)*2.,wide=fwidth(tint.g*11.)*2.+.05,vein=smoothstep(.93-wide,1.,ray)*smoothstep(.02,.2,r)*smoothstep(1.,.8,r);vec4 big=grain(at.xz*1.3+tint.b*7.);
base.rgb=mix(vec3(.075,.20,.095),vec3(.15,.33,.115),r*.7+big.r*.5-.2);base.rgb=mix(base.rgb,vec3(.36,.52,.22),vein*.6);base.rgb=mix(base.rgb,vec3(.42,.30,.16),smoothstep(.93,1.,r)*.6);
vec2 o=at.xz*11.,k=floor(o);vec4 one=pick(k*5.+.5);vec2 d=o-k-.3-.4*one.rg;float size=.1+.22*one.b,bead=smoothstep(size,size-.09,length(d))*step(.5,one.a);base.rgb=mix(base.rgb,base.rgb*.7+vec3(.05,.08,.06),bead);extra+=above*.8*bead*smoothstep(.085,.03,length(d+vec2(.3,-.3)*size));`},{side:2})
 }
 // The leaf a frog can have on its head lies beside its pad, and it is Pip who moves it.
 const HAT=cast(T,'lily'),choirs=SEATS.map(([x,z],i)=>{
  const seat=parts(stage,'choir',i,x,.04,z),g=group(seat),f=frog(k,g,{spots:frogs[i],tint:[0,2,3,1,2,0,1,3][i],size:2.1});g.rotation.y=pi;g.userData.own=true;f.hat.visible=false;f.hat=null;feel(seat,0,.25,.02,1.06,.6,1)
  const hat=group(seat,.55,.03,.4);hat.userData.own=true;hat.scale.setScalar(2.3);mesh(hat,HAT,0xffffff,0,0,0);return {f,g,seat,hat,up:0}
 })
 // Tilda only numbers them. Each pad has a small enamel plate, on the side one sees them from.
 const plates=group(stage);plates.userData.own=true
 {
  const sheet=paint(c=>each(8,i=>{const x=12.5+i%4*25,y=25+floor(i/4)*50;c.fillStyle='#fbf6e2';c.fillRect(x-12.5,y-25,25,50);c.beginPath();c.ellipse(x,y,11,22,0,0,tau);c.strokeStyle='#2d5a42';c.lineWidth=1.7;c.stroke();c.save();c.translate(x,y+2);c.scale(.5,1);c.font='600 35px Fraunces,Georgia,serif';c.fillStyle='#22364d';c.fillText(String(i+1),0,0);c.restore()}),1),p=[],uv=[],index=[]
  SEATS.forEach(([x,z],i)=>{const n=p.length/3;p.push(x,.13,z+.56);uv.push((i%4+.5)/4,1-(floor(i/4)+.5)/2);for(let j=0;j<=20;j++){const a=j/20*tau,u=sin(a),v=cos(a);p.push(x+u*.145,.13+v*.081,z+.56-v*.12);uv.push((i%4+.5+u*.46)/4,1-(floor(i/4)+.5-v*.46)/2);if(j)index.push(n,n+j+1,n+j)}})
  alone(mesh(plates,new T.BufferGeometry(p,uv,index),sheet,0,0,0))
 }
 // The music stand: one iron post, a wide desk that leans back with the sheet on it, and over every beat four small lamps.
 const LEAN=.9,BEAT=.36,desk=parts(stage,'choir',8,0,.5,-1.22)
 {
  const G=0x2c5a45,foot=[0,.02,-2],top=[0,.78,-1.95];rod(stage,G,foot,top,.06);ball(stage,C.gold,0,.42,-1.98,.1,.05,.1);rod(stage,G,top,[0,.84,-1.77],.05);cyl(stage,C.gold,.12,.79,-1.93,.05,.03,.05,12).rotation.z=pi/2
  for(const a of [0,2.1,4.2])tube(stage,G,[[0,.42,-2.03],[.22*sin(a),.36,-2.03+.22*cos(a)],[.42*sin(a),.12,-2.03+.42*cos(a)],[.62*sin(a),.16,-2.03+.62*cos(a)]],.035)
  desk.rotation.x=-LEAN;box(desk,0xd9c79a,0,.31,-.035,3.04,.64,.05);box(desk,G,0,.98,-.04,3.1,.66,.06);box(desk,0x20382d,0,.98,-.008,3,.58,.01)
  for(const s of [-1,1]){rod(desk,G,[s*1.58,-.04,-.02],[s*1.58,1.3,-.02],.045);ball(desk,C.gold,s*1.58,1.36,-.02,.07);tube(desk,C.gold,[[s*1.5,1.34,-.02],[s*1.1,1.5,-.02],[s*.62,1.42,-.02],[s*.5,1.36,-.02],[s*.62,1.32,-.02]],.026)
   tube(desk,C.gold,[[s*.06,.72,-.1],[s*.3,.86,-.1],[s*.27,1.12,-.1],[s*.16,1.24,-.1],[s*.28,1.3,-.1]],.026)}
  rod(desk,G,[-1.58,1.33,-.02],[1.58,1.33,-.02],.03);rod(desk,G,[-1.58,.645,-.02],[1.58,.645,-.02],.03);box(desk,C.gold,0,-.035,.045,3.2,.05,.19);box(desk,C.gold,0,0,.13,3.2,.07,.02);rod(desk,C.gold,[-.2,1.18,-.1],[.2,1.18,-.1],.018);for(const x of [-.09,0,.09])rod(desk,C.gold,[x,.8,-.1],[x,1.18,-.1],.007)
  art(desk,0,.31,.002,2.98,.62,c=>{
   fill(c,'#f4ecd0');c.globalAlpha=.5;for(let i=0;i<26;i++){const x=rand()*100,y=20+rand()*70;const g=c.createRadialGradient(x,y,0,x,y,3+rand()*9);g.addColorStop(0,'rgba(80,120,170,.42)');g.addColorStop(1,'rgba(80,120,170,0)');c.fillStyle=g;c.fillRect(0,0,100,100)}c.globalAlpha=1
   for(let j=0;j<5;j++)line(c,'rgba(64,72,92,.55)',.7,2,58+j*7,98,58+j*7);for(let i=0;i<9;i++)line(c,'rgba(64,72,92,.6)',.35,2.2+i*11.95,10,2.2+i*11.95,92)
   // What was a note is a cloud with a tail now.
   for(let i=0;i<13;i++){const x=6+rand()*88,y=58+rand()*26;c.fillStyle='rgba(50,84,140,.42)';c.beginPath();c.ellipse(x,y,1.1,4.6,0,0,tau);c.fill();line(c,'rgba(50,84,140,.25)',.5,x+.4,y,x+.6+rand(),96)}
   music.forEach((n,i)=>label(c,String(n),8.2+i*11.95,31,46,'#22364d'))
  })
  for(const s of [-1,1])ball(desk,C.red,s*1.4,.57,.012,.03)
  const p=[],q=[],c=[],index=[],unit=new T.SphereGeometry(1,12,8),v=unit.attributes.position.array
  each(32,i=>{const b=i%8,l=floor(i/8),n=p.length/3;for(let j=0;j<v.length;j+=3){p.push((b-3.5)*BEAT+v[j]*.062,.77+l*.143+v[j+1]*.062,.03+v[j+2]*.062);q.push(v[j],v[j+1],v[j+2]);c.push(b/8,l/4,0)}for(const o of unit.index.array)index.push(n+o)})
  const g=new T.BufferGeometry(p,null,index);g.setAttribute('normal',new T.Float32BufferAttribute(q,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));common.voices=each(8,()=>0)
  const m=new T.Mesh(g,looking({name:'bulbs',firm:true,lib:'uniform vec4 voices[2];',skin:'{int b=int(tint.r*8.+.5);float on=smoothstep(0.,1.,voices[b/4][b%4]-tint.g*4.);base.rgb=mix(vec3(.30,.27,.2),vec3(.95,.62,.2),on);extra+=on*mix(vec3(1.,.5,.12),vec3(1.2,1.,.62),pow(max(dot(n,-normalize(near)),0.),2.));}'}));desk.add(m);alone(m)
  feel(desk,0,.64,.03,3.2,1.42,.2)
 }
 // The song: which beat it is at, whose turn it is, and what is said when it is over.
 let song=null,quiet=false
 const TEMPO=430,sing=(a,tone,end)=>{song={from:performance.now(),beat:-1,a:a.slice(),tone,end}}
 const croak=(i,tone,loud=.05,lag=0)=>{for(let j=0;j<4;j++)tone(NOTES[i]*.5,.035,lag+j*.04,loud*.5);tone(NOTES[i],.3,lag+.15,loud)}
 // From the pad, `p` 0, in one leap into the water, 1.
 const hop=(i,p)=>{const {f,g}=choirs[i],[a,b]=SEATS[i],[x,z]=BEDS[i],m=soft(.1,.9,p);f.hops=p>0&&p<1?p:0;f.naps=p===1;g.position.set((x-a)*m,mix(0,-.42,soft(.75,.95,p))+(p<1?.5*sin(m*pi):0),(z-b)*m);g.rotation.y=p?mix(pi,atan2(x-a,z-b)+(x-a<0?tau:0),soft(0,.15,p)*(p<1?1:.3)):pi}

 // ── The garden ──
 // All of it has grown, and moss lies on whatever has stood still.
 const MOSS=0x5f8f3a,BARK=0x6d5540,PLANK=0xa08a5e,GLAD=0x3fa05c,CLAY=0xb5623a,ZINC=0x9fb0b4,both=f=>[-1,1].forEach(f)
 const moss=(g,...at)=>{for(const [x,y,z,r,h=.05] of at)ball(g,MOSS,x,y,z,r,h,r*.85).userData.soft=true}
 const thing=(x,z,a,sound,turn,words,id)=>can(put(x,z,a,id),sound,turn,words)
 const notice=(g,x,y,z,w,h,f)=>{const m=art(g,x,y,z,w,h,f);m.material=new T.MeshLambertMaterial({map:m.material.map});return m}
 // Whoever walks here goes round what is as large as this.
 const block=(x,z,r,h=1,when)=>world.floor.solid(each(8,i=>[x+r*sin(i*pi/4),z+r*cos(i*pi/4)]),ground(x,z)-.5,ground(x,z)+h,when,h<1.2)
 // A cabbage one could sit in. The leaves lie further out the older they are.
 const LEAVES=[ink(0x2c6b4c),ink(0x5fa35a),ink(0xcfe3a0)],frond=(n,R)=>cloth(6,5,(u,v)=>{
  const a=n*2.4,o=1-n/9,t=(u-.5)*2,wide=R*(.25+.62*sin(pi*(.12+.68*v))),r=mix(R*.62*sin(min(1.9,v*2.3)),R*1.25*v,o),y=mix(R*.75*(1-cos(v*2.4)),R*(.62*sin(v*2.1)-.1*v*v),o)+.07*R*sin(t*7+n)*v*v*v,b=a+t*wide*mix(1.5,.75,o)/max(.3*R,r+.2*R),q=r+.02*n*R
  return [sin(b)*q,y+.05*R*t*t,cos(b)*q,...shade(shade(LEAVES[0],LEAVES[1],.2+.6*v+.25*(1-o)),LEAVES[2],abs(t)<.1?.55*(1-v*.6):v>.9?.4:.12*(1-o))]
 })
 const HEADS=each(3,k=>each(10,n=>frond(n+k*.4,.62)))
 const cabbages=(list,words)=>{const [[x,z]]=list,g=thing(x,z,0,'leaves',.015,words,'cabbage');list.forEach(([a,b,s],i)=>{const o=group(g,a-x,ground(a,b)-ground(x,z)-.04,b-z,i*2);o.scale.setScalar(s);HEADS[i%3].forEach(l=>{l.green=true;mesh(o,l,0xffffff,0,0,0)});ball(o,0xb9d584,0,.42,0,.3,.33,.3).userData.soft=true;block(a,b,.55*s,.7)})}
 cabbages([[-35.7,-5,1.15],[-34.7,-7.5,1],[-36.6,-7,1.25],[-31.95,-4.5,.8]],['It squeaks.','You could sit in it. Something already does.']);cabbages([[-26.4,-1.2,1.05],[-27.6,-2.7,1.25]],'Nobody has ever asked how to cook one this size.');cabbages([[-24.4,15.6,1],[-24.9,17.2,1.2],[-29.7,13,1.1]],'It is holding about a bucket.')

 // The gate has just been painted. That was seven years ago, and it is still wet.
 const paw=group(k.pip.figure.children.find(o=>o.bones).bones[5]);paw.userData.own=true;paw.visible=false;ball(paw,GLAD,0,-.05,.01,.045,.062,.042)
 {
  const g=put(-20.4,3,1.35,'paint'),wing=can(group(g,-1.12,.1,-.04,1.9),'wood',.05,()=>{const was=paw.visible;paw.visible=true;return was?'It is no drier.':'It is wet. You have one green hand now.'})
  both(s=>{box(g,GLAD,s*1.28,.65,0,.2,1.7,.2);ball(g,GLAD,s*1.28,1.6,0,.15)});moss(g,[1.28,1.74,0,.11,.04]);wing.name='paint';wing.userData.poke.name='Garden gate'
  each(6,i=>box(wing,GLAD,.16+i*.38,.48+.05*sin(i*.63),0,.14,.95+.1*sin(i*.63),.05));for(const y of [.24,.74])box(wing,GLAD,1.12,y,-.045,2.2,.1,.05);rod(wing,GLAD,[.2,.26,-.05],[2.05,.72,-.05],.04);each(7,i=>ball(wing,GLAD,.2+i*.31,.17-.05*(i%3),.02,.022,.05,.022))
  box(g,BARK,-1.28,1.3,.13,.98,.5,.05);notice(g,-1.28,1.3,.16,.94,.46,c=>{fill(c,'#6d5540');for(const [y,h,b,s,f,n] of [[4,54,'#24476f','WET PAINT.','#fff6e0',26],[63,33,'#f8efd6','It will dry.','#a8541e',19]]){c.fillStyle=b;c.fillRect(4,y,92,h);label(c,s,50,y+h/2,n,f)}})
 }
 // The hedge. Where the ditch comes through, it has grown over it.
 const twig=wild.form(g=>mesh(g,k.plants.crown([[0,.36,-.24,.36,.42],[.02,.42,.24,.36,.42]],{long:.2,gap:.16,low:-.5,hang:.2,inks:[0x1c5238,0x3f8a48,0x93c456].map(ink)}),0xffffff,0,0,0)),hedge=[]
 const row=(a,b)=>{for(let z=a;z<b;z+=.82)hedge.push([-20.5+.1*sin(z*3),z])};row(4.6,10.4);row(-7.4,1.6);row(-13.9,-11.7);each(8,i=>{const a=i/7*pi;hedge.push([-20.5,-9.6+1.95*cos(a),ground(-20.5,-11.6)+.35+1.7*sin(a)])})
 wild.strew(twig,hedge.map(([x,z,y=ground(x,z)-.05],i)=>[x,y,z,(i%2)*pi+.1*sin(i*5),1.05,.95+.12*sin(i*2.3),1]),{cell:40,far:22});for(const [a,b] of [[4.2,10.6],[-7.8,1.8],[-14,-11.3]])for(let z=a;z<b;z+=1.6)world.floor.solid([[-20.8,z],[-20.2,z],[-20.2,min(b,z+1.6)],[-20.8,min(b,z+1.6)]],ground(-20.5,z)-1,ground(-20.5,z)+.8,undefined,true)

 // Tilda's house: round, with a roof that has to be mown, a boot on the chimney and one warm window.
 {
  const g=put(-27,15,pi-.4),turned=(list,c,n=28)=>{const m=mesh(g,new T.LatheGeometry(list.map(([r,y])=>new T.Vector2(r,y)),n),c,0,0,0);return m};world.town.plots.push([-27,15,2.2,2.2,0,1,4.2])
  turned([[2.2,-.5],[2.28,.1],[2.24,1.2],[2.05,1.98]],0xe6d6b0).userData.laid=2;turned([[2.42,-.5],[2.42,.28],[2.2,.36]],0x9aa08c).userData.laid=3
  const roof=turned([[1.9,1.86],[2.78,1.62],[2.84,1.72],[2.5,2.2],[1.75,2.85],[.95,3.3],[.3,3.5],[0,3.52]],MOSS,32);roof.geometry.green=true
  moss(g,...each(11,i=>{const a=i*2.4,r=.5+.19*i;return [sin(a)*r,3.42-.3*r*r+.03,cos(a)*r,.42,.16]}));for(const [a,r] of [[.6,1.2],[2.9,1.7],[4.4,.9]])k.plants.fern(g,sin(a)*r,3.4-.3*r*r,cos(a)*r,.6,9)
  each(5,i=>{const a=1.1+i*1.27,x=sin(a)*1.9,z=cos(a)*1.9;k.plants.bloom(g,[0xffffff,0xf5b8c8,0xffdc61][i%3],x,2.62,z,.16,.6,a)})
  disk(g,0x7a5a3a,0,.98,2.14,.8,.34);const door=can(group(g,0,.98,2.18),'wood',.03,'“Boots off,” says a note. There is no note about slugs.');disk(door,GLAD,0,0,.04,.68,.34);both(s=>{rod(door,0x2f7f49,[s*.22,-.62,.215],[s*.22,.62,.215],.012)});rod(door,0x2f7f49,[0,-.66,.215],[0,.66,.215],.012);ball(door,C.gold,0,0,.24,.06);box(g,0x9aa08c,0,-.02,2.75,1.3,.18,.6).userData.laid=3
  for(const a of [-1.02,1.1]){const w=group(g,0,0,0,a);disk(w,0x7a5a3a,0,1.12,2.2,.42,.16);disk(w,C.light,0,1.12,2.25,.33,.12);rod(w,0x7a5a3a,[-.33,1.12,2.32],[.33,1.12,2.32],.022);rod(w,0x7a5a3a,[0,.79,2.32],[0,1.45,2.32],.022);box(w,CLAY,0,.62,2.36,.8,.16,.2);each(5,i=>k.plants.bloom(w,i%2?0xffffff:0xe8708a,-.3+i*.15,.76,2.4,.085))}
  // The boot keeps the rain out of the chimney.
  const c=can(group(g,-.9,3,-.5),'cloth',.05,'It is a left one.');cyl(c,0xb0714a,0,.3,0,.24,1.2,.28,12).userData.laid=4;cyl(c,0x3a5a48,0,1.22,0,.2,.62,.23,14);const f=ball(c,0x3a5a48,0,1.52,.17,.19,.17,.4);f.rotation.x=.16;box(c,0xe9d9b0,0,1.67,.16,.34,.06,.72).rotation.x=.16;box(c,0xe9d9b0,0,1.7,-.06,.32,.1,.28);const s=k.wisp(c,0xdde6e2,.36,1.15,.1,.32,.7),q=k.wisp(c,0xdde6e2,.62,1.62,.16,.44,.5);s.layers.enable(0);q.layers.enable(0)
 }
 // Barrels run over in time, and gutters lead from nowhere to them.
 const barrel=(x,z,s=1)=>{const g=thing(x,z,0,'wood',.012,'Full. It has been full since the Friday.','barrel');g.scale.setScalar(s);cyl(g,0x8a6a48,0,.27,0,.42,.56,.35,16);cyl(g,0x8a6a48,0,.68,0,.37,.28,.42,16);for(const [y,r] of [[.12,.375],[.5,.425],[.78,.385]])cyl(g,ZINC,0,y,0,r,.045,r,16);const y=ground(x,z)+.83*s;pool(x,y,z,.35*s,.35*s,5);each(5,i=>fall(x+sin(i*1.26)*.37*s,y,z+cos(i*1.26)*.37*s,i*1.26,.84*s,.2,.07));moss(g,[.3,.8,.2,.09]);block(x,z,.42*s,1)}
 barrel(-24.2,13.2);barrel(-31.9,-1.4,1.1);barrel(-28.2,17,.9)
 {
  const a=[-32.3,3.55,-6.2],b=[-31.95,2.75,-1.75],at=t=>a.map((v,i)=>mix(v,b[i],t)),l=hypot(b[0]-a[0],b[2]-a[2]),[nx,nz]=[(b[2]-a[2])/l,(a[0]-b[0])/l],g=put(a[0],a[2]),y0=ground(a[0],a[2]),put3=([x,y,z])=>[x-a[0],y+1.6-y0,z-a[2]]
  // Half a pipe on forked sticks, with the rain running along it.
  mesh(g,cloth(8,1,(u,v)=>{const p=put3(at(v)),q=(u-.5)*pi;return [p[0]+nx*.13*sin(q),p[1]-.13*cos(q)+.1,p[2]+nz*.13*sin(q),...ink(ZINC)]}),0xffffff,0,0,0);for(const t of [.06,.42,.8]){const p=at(t),[x,y,z]=put3(p),d=ground(p[0],p[2])-y0;both(s=>rod(g,BARK,[x+nx*s*.34,d-.2,z+nz*s*.34],[x-nx*s*.16,y+.16,z-nz*s*.16],.03))}
  flow(each(9,j=>{const [x,y,z]=at(j/8);return [-1,1].map(s=>drop(x+nx*s*.11,y+1.66,z+nz*s*.11,6,0,j*.6,s*.11))}));fall(b[0],b[1]+1.66,b[2],atan2(b[0]-a[0],b[2]-a[2]),1.75,.2,.3)
 }
 // Puddles on the path, and what one crosses them on.
 for(const [x,z,w,d] of [[-29.75,4.7,1.25,.95],[-26.1,5.7,.8,.6],[-33.4,-1.4,.9,.7],[-39.6,-3.2,1,.6],[-24.6,3.4,.6,.5]])pool(x,ground(x,z)+.02,z,w,d,7)
 const planks_=(x,z,a,l,n,y=0)=>{const g=put(x,z,a);each(n,i=>box(g,tint(PLANK,.86+.07*(i*7%4)),(i-(n-1)/2)*.27,y+.07,.06*sin(i*4),.25,.055,l).rotation.y=.03*sin(i*3));return g}
 planks_(-29.85,4.6,.25,2.9,2);planks_(-34.15,-1.75,1.02,2.9,4,.18);planks_(-28.85,-12.4,.1,3,5,.5);for(const [x,z] of [[-27.4,8.9],[-27.6,9.9],[-27.2,10.9],[-27.6,11.8]])cyl(put(x,z),0xa9b0a0,0,.02,0,.36,.1,.4,11).userData.laid=3

 // A scarecrow that somebody has lent an umbrella.
 {
  const g=thing(-35.3,-6.3,.75,'cloth',.05,['Nobody is scared of it. It has the best umbrella in the garden.'][0],'scarecrow');rod(g,BARK,[0,-.3,0],[0,1.75,0],.05);rod(g,BARK,[-.72,1.3,0],[.72,1.42,0],.04)
  mesh(g,new T.LatheGeometry([[.46,.42],[.4,.7],[.3,1.2],[.2,1.44],[.08,1.5]].map(([r,y])=>new T.Vector2(r,y)),12),0x3c6e8f,0,0,0).userData.soft=true;both(s=>{rod(g,0x3c6e8f,[s*.16,1.34,0],[s*.62,1.36+.05*s,0],.1).userData.soft=true;each(5,i=>rod(g,0xe0c46a,[s*.6,1.36+.05*s,0],[s*(.8+.02*i),1.24+.06*i,.07*(i-2)],.012))});ball(g,C.red,0,1.46,.03,.19,.07,.17).userData.soft=true
  ball(g,0xe6d3a4,0,1.72,0,.22,.25,.21).userData.soft=true;both(s=>ball(g,0x2b241c,s*.08,1.76,.19,.028,.036,.016));k.tube(g,0x2b241c,[[-.1,1.64,.185],[-.05,1.61,.2],[.05,1.61,.2],[.1,1.65,.185]],.009);ball(g,0xe08a3c,0,1.7,.21,.035,.03,.06);cyl(g,0xb89a5a,0,1.88,0,.42,.03,.44,18);cyl(g,0xb89a5a,0,1.98,0,.18,.2,.23,14);moss(g,[.1,2.08,0,.12]);const u=group(g,.76,1.3,.06);u.rotation.z=.16;umbrella(k,u,{colour:'red',size:1.15,open:true})
 }
 // Washing that has never been dry. It hangs in one piece and moves by itself.
 const line0=[-28.4,-3.9],line1=[-25.3,-7.7]
 {
  const g=put(...line0),h=y=>y-ground(...line0),[dx,dz]=[line1[0]-line0[0],line1[1]-line0[1]],l=hypot(dx,dz),[ux,uz]=[dx/l,dz/l],[y0,y1]=[ground(...line0)+2.05,ground(...line1)+1.95],rope=t=>[dx*t,h(mix(y0,y1,t))-.22*sin(t*pi),dz*t];can(g,'cloth',0,['Still wet. It has been out since the Tuesday.','A sock drips on you.'][0],'laundry')
  for(const [t,y] of [[0,y0],[1,y1]]){const [x,,z]=rope(t);rod(g,BARK,[x,h(y)-2.4,z],[x,h(y)+.12,z],.055);rod(g,BARK,[x-uz*.4,h(y),z+ux*.4],[x+uz*.4,h(y),z-ux*.4],.035);moss(g,[x,h(y)+.13,z,.08,.03])}tube(g,0xe8dfc4,each(9,i=>rope(i/8)),.014)
  // Each piece is one outline that is as wide at every height as it says, with a colour and a stripe.
  const piece=(t,w,tall,c,stripe,shape)=>{const g2=cloth(8,10,(u,v)=>{const s=shape(v),q=(u-.5)*2*w*s[0]+(s[1]||0)*w*(u<.5?-1:1),p=rope(clamp(t+q/l)),b=.09*v*sin(q*7+t*20);return [p[0]-uz*b,p[1]-tall*v-.02,p[2]+ux*b,...(stripe&&floor(v*9)%2?ink(stripe):ink(c)).map(m=>m*(.82+.18*cos(q*7+t*20)))]});const m=mesh(g,g2,0xffffff,0,0,0);m.userData.soft=true;return m}
  const shirt=v=>[v<.3?1:.58],pants=v=>v<.28?[1]:[.42,.5],sheet=()=>[1]
  ;[[.11,.42,.8,0xf4efe0,0x5f93b5,shirt],[.27,.3,.95,0xd9604a,0,pants],[.44,.44,.82,0xf0c04a,0,shirt],[.66,.36,.78,0xf4efe0,0,shirt],[.83,.3,.9,0xf6e9ec,0xd98aa0,pants],[.94,.09,.4,0x7d57ad,0xf0c04a,sheet]].forEach(a=>piece(...a))
  const [x,y,z]=rope(.55);group(garden,x+g.position.x,y+g.position.y-.42,z+g.position.z,atan2(-uz,ux)+pi,'washing')
 }
 // Three snails, and nobody has told them that it is raining.
 const race=group(garden),SNAILS=[.62,.44,.71]
 {
  const g=thing(-26.2,8.7,-.5,'wood',.01,'Number 2 looks behind.','race');box(g,PLANK,0,.34,0,2.5,.06,.86);for(const x of [-1,1])both(s=>rod(g,BARK,[x,-.1,s*.36],[x*.96,.32,s*.3],.045));for(const z of [-.14,.14])box(g,0xf4efe0,0,.375,z,2.4,.008,.014);each(8,i=>box(g,i%2?0x24303a:0xf4efe0,1.02,.376,-.35+i*.1,.09,.008,.1))
  both(s=>rod(g,C.gold,[1.02,.36,s*.42],[1.02,1,s*.42],.016));box(g,C.red,1.02,.94,0,.02,.14,.84);const slate=group(g,-1.02,.37,-.3,.3);box(slate,BARK,0,.2,0,.52,.4,.04);notice(slate,0,.2,.022,.46,.34,c=>{fill(c,'#2d3a36');label(c,'DAY',50,26,26,'#e9efe4');label(c,'2,547',50,66,42,'#e9efe4')})
  race.position.copy(g.position);race.rotation.y=-.5;race.userData.own=true;each(3,i=>{const s=group(race,0,.37,(i-1)*.28,pi/2);s.scale.setScalar(1.35);k.embody(s,'snail'+i,creeper);SNAILS[i]=[s,SNAILS[i]]});block(-26.2,8.7,1,.5)
 }
 // Forty hooks for forty slugs.
 const rack=thing(-30.9,2.6,1.45,'wood',.01,'','hooks')
 {
  both(s=>rod(rack,BARK,[s*.72,-.2,0],[s*.72,1.28,0],.04));box(rack,PLANK,0,.86,0,1.5,.84,.05);both(s=>{const r=box(rack,CLAY,0,1.36,s*.13,1.72,.04,.34);r.rotation.x=s*.6});moss(rack,[.5,1.46,.05,.14],[-.42,1.44,-.08,.18])
  const names=['MAUD','NORRIS','OLIVE','THE DEAN','PARSLEY','GERALD','BASIL','DOT','MRS HAM','LEEK','BIG IAN','PEA','JUNE','FENWICK','MOSS','UNCLE','TINA','THE OTHER MAUD','HUGO','BEAN','CRESS','NELL','SID','GLUE','RUTH','PLUM','OSCAR','KALE','DUNCAN','IVY','NO NAME','SAGE','BERT','TWO','CLIVE','ROSE','STICKY','HAL','AGNES','LATE']
  notice(rack,0,.85,.027,1.44,.78,c=>{fill(c,'#a08a5e');names.forEach((n,i)=>{const x=5.6+i%10*9.87,y=20.5+floor(i/10)*25;c.fillStyle='#f6efd8';c.fillRect(x-4.4,y-4.6,8.8,8.4);c.save();c.beginPath();c.rect(x-4.3,y-4.6,8.6,8.4);c.clip();label(c,n,x,y,n.length>7?1.7:2.4,'#38291e');c.restore()})})
  each(40,i=>{if(i!==5){const x=-.639+i%10*.1421,y=1.158-floor(i/10)*.195,c=[C.red,0xf0c04a,0x3f9a63,0x4f7fb0][(i*7+floor(i/9))%4];box(rack,C.gold,x,y+.02,.045,.008,.03,.03);box(rack,c,x,y-.01,.055,.026,.05,.026);box(rack,c,x,y-.03,.066,.026,.02,.05)}});
 }
 // A watering can that is larger than it has to be.
 const [cx,cz]=yard(2.35,3.35),tin=put(cx,cz,pi/4+.5)
 {const o=can(tin,'metal',.03,'It is as heavy as a cloud.');cyl(o,ZINC,0,.32,0,.36,.62,.4,20);cyl(o,tint(ZINC,1.1),0,.64,0,.375,.05,.375,20);cyl(o,0x3b4a4c,0,.655,0,.33,.04,.33,20);rod(o,ZINC,[.3,.16,0],[.86,.72,0],.055);const r=cyl(o,tint(ZINC,1.1),.9,.76,0,.15,.05,.07,14);r.rotation.z=-.85;k.hoop(o,ZINC,-.36,.42,0,.21,.026,pi*1.25,16).rotation.z=pi*.42;k.hoop(o,ZINC,0,.62,0,.27,.026,pi,16).rotation.y=pi/2;moss(o,[-.2,.68,.2,.09]);group(tin,0,.78,0,0,'can')}

 // ── Tilda ──
 // She bends over Gerald and holds an umbrella over him. She has nothing over herself.
 const HERS=[[-26.9,.9,1.25],[-32,-3.6,1],[-28.2,-14.6,.4]],her=put(HERS[0][0],HERS[0][1],HERS[0][2],'gardener');cyl(her,C.teal,0,.6,0,.3,1.2);const stool=cyl(her,CLAY,-.75,.17,.15,.2,.35,.25,16);stool.userData.own=true
 her.userData.who='Tilda';const tilda=k.embody(her,'tilda',stander),bends=habits.tilda(k,tilda,{gerald:[-.75,.355,.15]});k.people.push(her)
 // For whoever looks down into the garden: she lifts the umbrella.
 const high=group(tilda.on('handR'),-.24,.6,.03);high.rotation.x=pi;umbrella(k,high,{colour:'clay',size:.84,open:true});high.visible=false
 let stoops=true;const bend=on=>{if(on!==stoops){stoops=on;bends(on);stool.visible=on}},stay=i=>{const [x,z,a]=HERS[i];if(her.position.x!==x-garden.position.x){her.position.set(x-garden.position.x,ground(x,z)-garden.position.y,z-garden.position.z);her.rotation.y=a}}
 k.who.tilda={host:her,figure:tilda,away:false,lift(on=true){k.who.tilda.away=on;bend(!on);tilda.waves=on;high.visible=on}}
 // Her diary lies beside her, once she has got it out.
 const crate=put(-26.5,-.35,1.2);box(crate,PLANK,0,.2,0,.62,.44,.46);for(const y of [.08,.2,.32])box(crate,BARK,0,y,.235,.64,.02,.01);const book=group(crate,0,.45,0,.2,'tildaDiary'),diary=book;book.userData.own=true;box(book,0x2f6f73,0,.03,0,.36,.06,.27);box(book,0xf4ecd0,.01,.03,0,.35,.045,.255);box(book,C.gold,0,.063,0,.2,.004,.09);rod(book,C.red,[.1,.064,-.135],[.1,.064,.135],.008)

 // ── The ditch and the pumpkin ──
 // Along a ditch, measured in metres. Nothing this size takes a bend in one go.
 const along=list=>{
  const long=[0];list.forEach(([x,z],i)=>i&&long.push(long[i-1]+hypot(x-list[i-1][0],z-list[i-1][1])))
  const l=long.at(-1),q=s=>{s=clamp(s/l)*l;let i=1;while(i<list.length-1&&s>long[i])i++;return list[i].map((v,j)=>mix(list[i-1][j],v,(s-long[i-1])/(long[i]-long[i-1])))}
  return {l,at:s=>each(3,j=>[-1.4,0,1.4].reduce((m,d)=>m+q(s+d)[j]/3,0))}
 }
 // Three ways to go: to the head of the table, into the pond, and as far as the ice when the end of the ditch is dry.
 const {ditch,spill}=runs,REST=[-12.95,-4.9],toTable=along([...ditch.slice(0,5),[...REST,ground(...REST)-.2]]),toPond=along([...ditch.slice(0,3),...spill.slice(1),[-36,6.6,.7]]),ride=t=>soft(.09,.86,t)
 const local=(x,z,y)=>[x-garden.position.x,y-garden.position.y,z-garden.position.z]
 // The board. Its handle points where the water goes.
 const SLUICE=[-29.46,-11.36],gate=parts(garden,'pumpkin',0,...local(...SLUICE,5.1)),swing=group(gate);swing.userData.own=true
 {
  const RED=0xc8492f;rod(gate,BARK,[0,-1,0],[0,1.02,0],.09);ball(gate,C.gold,0,1.08,0,.1);both(s=>rod(gate,BARK,[s*.5,-1,s*.2],[0,.5,0],.05))
  each(4,i=>{box(swing,tint(PLANK,.9+.08*(i%2)),1.12,-.32+i*.21,0,2.2,.195,.06)});for(const x of [.25,1.1,2])box(swing,BARK,x,0,.05,.09,.86,.05)
  rod(swing,BARK,[.3,.62,0],[-1.75,.86,0],.05);cyl(swing,ZINC,0,.66,0,.13,.14);const g=group(swing,-1.75,.86,0);g.rotation.z=-.12;box(g,RED,-.1,0,0,.34,.16,.07);const tip=mesh(g,new T.ConeGeometry(.21,.36,4),RED,-.42,0,0);tip.rotation.set(0,0,pi/2);tip.scale.z=.4
  feel(swing,1.1,.1,0,2.4,1,.7);feel(swing,-1.1,.8,0,1.9,.7,.7)
  // What lies which way.
  for(const [x,z,a,text] of [[-29.9,-9.35,.5,'POND'],[-27.05,-10.1,-.35,'MEADOW']]){const g=put(x,z,a);rod(g,BARK,[0,-.3,0],[0,.95,0],.04);box(g,GLAD,0,.86,.05,.78,.27,.04);notice(g,0,.86,.073,.76,.25,c=>{fill(c,'#3fa05c');label(c,text,50,52,57,'#fff6e0')});moss(g,[.2,1,.04,.12,.03])}
 }
 // Unseen boxes along the water, so that it can be hit anywhere.
 const wetland=(n,list)=>{const g=parts(garden,'pumpkin',n);list.forEach(([x,z,h],i)=>{if(!i)return;const [a,b,c]=list[i-1],l=hypot(x-a,z-b),s=group(g,...local((x+a)/2,(z+b)/2,(h+c)/2+.12),atan2(x-a,z-b));s.rotation.x=-Math.asin((h-c)/l);s.rotation.order='YXZ';feel(s,0,0,0,2.3,.3,l)})},LINE=ditch[3].map((v,i)=>mix(v,ditch[4][i],.52))
 wetland(1,[LINE,...ditch.slice(4)]);wetland(2,[...ditch.slice(0,4),LINE]);wetland(2,spill.slice(0,3))
 // The pumpkin was smaller.
 const gourd=parts(garden,'pumpkin',3),lean_=group(gourd);gourd.userData.own=true;airy.push(gourd)
 {
  const RIB=[ink(0xc9531c),ink(0xf29a35),ink(0x7f9a45)],m=mesh(lean_,cloth(66,20,(u,v)=>{const a=u*tau,p=v*pi,w=abs(cos(a*5.5)),r=1.58*sin(p)**.86*(.9+.1*w**.55),y=1.1+1.12*cos(p)-.32*Math.exp(-((sin(p)/.28)**2))*cos(p);return [sin(a)*r,y,cos(a)*r,...shade(shade(RIB[0],RIB[1],w**.7*(.55+.45*cos(p))),RIB[2],.7*soft(.22,.02,v))]},true),0xffffff,0,0,0);m.userData.laid=0
  k.tube(lean_,0x6f8a3e,[[0,1.85,0],[.02,2.15,.02],[.16,2.42,.05],[.42,2.55,.02]],.13);ball(lean_,0xb9b27a,.46,2.56,.02,.1,.14,.13);k.tube(lean_,0x7fa04a,each(15,i=>{const a=i*.9,r=.3+.012*i;return [-.2-.05*i,2.05-.004*i*i+.1*sin(a),.2+r*.4*cos(a)]}),.022)
  const l=cloth(8,6,(u,v)=>{const t=(u-.5)*2,w=.78*sin(pi*min(1,.14+v*.86))*(1+.18*cos(t*7)),x=t*w;return [x,.16*cos(t*5)*v-.5*v*v,v*1.35,...shade(LEAVES[0],LEAVES[1],.35+.5*abs(cos(t*4.5)))]});l.green=true;for(const [a,y] of [[2.1,2.04],[3.6,2]]){const g=group(lean_,.1*sin(a),y,.1*cos(a),a);mesh(g,l,0xffffff,0,0,0)}
  feel(gourd,0,1.2,0,3.1,2.4,3.1)
  // Somebody has kept count of how large it was, once a year.
  const g=thing(-42.1,-16.75,.35,'wood',.02,'Seven notches. The first is as high as a pumpkin. The last says “see above”.','measure');rod(g,PLANK,[0,-.3,0],[0,2.9,0],.05);each(7,i=>{const y=.3+.13*i+.045*i*i;box(g,i===6?C.red:0xf4efe0,.12,y,0,.26,.05,.03)});moss(g,[0,2.92,0,.09])
  const [x,z]=toTable.at(0);block(x,z,1.5,2,()=>!k.D.pumpkin);block(...REST,1.45,2,()=>k.D.pumpkin)
 }
 // Where the ditch leaves the garden, the hedge has closed over it. What comes through there leaves its shape in it.
 let flurry;const plug=group(garden,...local(-20.5,-9.6,ground(-20.5,-11.6)));plug.userData.own=true
 {
  mesh(plug,k.plants.crown([[0,.6,-1,.75,.75],[0,.75,0,.85,.95],[0,.6,1,.75,.75],[0,1.5,-.55,.7,.75],[0,1.6,.5,.7,.75]],{long:.24,gap:.2,low:-.6,hang:.2,inks:[0x1c5238,0x3f8a48,0x93c456].map(ink)}),0xffffff,0,0,0)
  const p=[],c=[],index=[];each(46,i=>{const q=[rand(),rand(),rand()],a=i*2.4;for(const [x,y] of [[0,-.13],[.07,0],[0,.15],[-.07,0]]){p.push(x*cos(a),y,x*sin(a));c.push(...q)}index.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)})
  const g=new T.BufferGeometry(p,null,index);g.setAttribute('color',new T.Float32BufferAttribute(c,3));common.burst=[0]
  const s=mesh(garden,g,0xffffff,...local(-20.3,-9.6,ground(-20.5,-11.6)+1));alone(s);s.material=looking({name:'tumble',firm:true,bare:true,lib:'uniform float burst;',bend:'vec3 r=tint-.5;float b=burst;at+=r*vec3(1.4,2.4,3.2)*(.5+2.6*b)+vec3(3.4*b*(.3+tint.g),2.6*b-3.6*b*b*(.5+tint.r)+.1*sin(time*9.+tint.b*40.),0.);',skin:'if(burst<.01||burst>.98)discard;base.rgb=mix(vec3(.05,.16,.06),vec3(.30,.48,.14),tint.r);'},{side:2});flurry=s
 }
 const whims=['It drinks. That is how all this began.','“So that’s what it looks like,” says Tilda. “It suits it.”',null,'It gets a little rounder.']

 // ── The greenhouse, inside ──
 // It is dry in here and warm. North is where the bench is, and Pip comes in from the south.
 const X=3.5,N=4,COL=.7,spotOf=i=>[(i%4-1.5)*COL,(floor(i/4)-1.5)-.45],inner=[[N,.5],[N,2.5],...each(7,i=>{const t=i/6*pi/2;return [N-3.1*(1-cos(t)),2.5+1.85*sin(t)]}).slice(1),[.9,4.75],[0,5.2]]
 // All that is on the side of the door, up to the ridge, goes away for whoever looks down on the bed from there.
 const south=group(room);south.userData.own=true
 {
  const g=room;box(g,0xa3a58f,0,-.05,0,2*X+.3,.1,2*N+.3).userData.laid=3
  for(const s of [-1,1]){
   const side=group(s>0?south:g,0,0,0,s>0?0:pi),low=(x,w)=>{box(side,0x8d968c,x,.24,N+.06,w,.5,.18).userData.laid=3;box(side,0xc9cdb8,x,.5,N+.02,w,.05,.28)}
   if(s>0){glazed(side,bent(inner,-X,-1.14));glazed(side,bent(inner,1.14,X));glazed(side,bent(inner.slice(1),-1.14,1.14));low(-2.35,2.4);low(2.35,2.4)}else{glazed(side,bent(inner,-X,X));low(0,7.2)}
   for(const x of [-3.5,-2.33,-1.14,0,1.14,2.33,3.5])rib(side,x,s>0&&!x?inner.slice(1):inner,1,abs(x)>3?.07:.035);for(const [z,y,r] of [[N,2.5,.06],[.9,4.35,.05],[.9,4.75,.05]])rod(side,IRON,[-X,y,z],[X,y,z],r);rod(side,IRON,[-X,1.5,N],[s>0?-1.14:0,1.5,N],.025);rod(side,IRON,[s>0?1.14:0,1.5,N],[X,1.5,N],.025)
   glazed(g,pane([...inner.map(([z,y])=>[-z,y]),...inner.slice().reverse()]),s*X,0,0,pi/2);box(g,0x8d968c,s*(X+.06),.24,0,.18,.5,8).userData.laid=3;box(g,0xc9cdb8,s*(X+.02),.5,0,.28,.05,8)
   for(const z of [-2.7,-1.35,0,1.35,2.7])rod(g,IRON,[s*X,.5,z],[s*X,abs(z)<1?5.1:abs(z)<2?4.25:3.6,z],.035);for(const y of [1.5,2.5])rod(g,IRON,[s*X,y,-N],[s*X,y,N],.03)
  }
  rod(g,IRON,[-X,5.2,0],[X,5.2,0],.05)
  // The way out.
  const l=group(south,1.03,0,N+.02,pi);l.userData.own=true;door_(l);k.doors.push({leaf:l,to:2,turn:-1.5})
  // The bench at the back: pots, a lamp, and a chest of small drawers.
  box(g,PLANK,0,.86,-3.55,6.7,.06,.76);box(g,tint(PLANK,.8),0,.3,-3.55,6.5,.04,.7);for(const x of [-3.2,-1.6,0,1.6,3.2])for(const z of [-3.24,-3.86])box(g,BARK,x,.42,z,.08,.86,.08)
  const chest=can(group(g,1.3,.89,-3.62),'wood',.02,['It says NOT PEAS. It is peas.','It says MORE PEAS. It is a button.','It says GERALD. It is a very small blanket.'],'drawers');box(chest,0x8a6a48,0,.42,0,1.5,.84,.36);notice(chest,0,.42,.185,1.42,.78,c=>{fill(c,'#5b4128');['PEAS','MORE PEAS','NOT PEAS','BEANS','LEEKS','SOUP','KALE','GERALD','STRING','SUN','DILL','CHARD','OTHER','BEETS','?','PEAS'].forEach((t,i)=>{const x=1.5+i%4*24.7,y=2+floor(i/4)*24.5;c.fillStyle=['#a27a4a','#96703f','#ab8352'][i*5%3];c.fillRect(x,y,23,22.6);c.fillStyle='#f3e8c8';c.fillRect(x+3,y+3.4,17,8);label(c,t,x+11.5,y+7.6,t.length>5?3.2:4.4,'#38291e')})});each(16,i=>ball(chest,C.gold,-.535+i%4*.352,.655-floor(i/4)*.19,.2,.022))
  // Pots, each with somebody in it.
  const pot=(x,y,z,r=.13,plant=0)=>{const p=group(g,x,y,z,x*9);cyl(p,tint(CLAY,.9+.2*rand()),0,r*.85,0,r,r*1.7,r*.72,14);cyl(p,CLAY,0,r*1.62,0,r*1.12,r*.36,r*1.12,14);cyl(p,0x3b2c20,0,r*1.8,0,r*.94,.014,r*.94,12);if(plant===1)k.plants.fern(p,0,r*1.7,0,r*2.6,9);if(plant===2)each(3,i=>{const u=.5*r*sin(i*2),v=.5*r*cos(i*2),h=r*(2.9+.5*i);rod(p,0x5f8f3a,[u*.3,r*1.7,v*.3],[u,h,v],.009);k.plants.bloom(p,[0xf5b8c8,0xffffff,0xf0a23c][floor(abs(x)*3)%3],u,h,v,r*.62,.3,i*2)});if(plant===3)each(4,i=>{const l=mesh(p,HEADS[1][i*2],0xffffff,0,r*1.6,0);l.scale.setScalar(r*2.1)});return p}
  ;[[-3.1,1],[-2.7,3],[-2.25,2],[-1.8,1],[-1.35,0],[-1.05,2],[2.4,3],[2.85,1],[3.2,2]].forEach(([x,n],i)=>pot(x,.89,-3.5-.12*(i%2),.12+.03*(i%3),n));each(9,i=>pot(-2.9+i*.72,.32,-3.5,.13+.02*(i%2),i%3===1?1:0))
  // Shelves on one side, and the stove on the other.
  for(const [y,w] of [[.55,.5],[1.15,.42],[1.75,.34]]){box(g,PLANK,3.2,y,-.6,w,.05,3.6);each(5,i=>pot(3.22,y+.03,-2+i*.72,.11+.02*((i+y*4|0)%3),(i*2+floor(y*3))%4))}for(const z of [-2.35,1.15])box(g,BARK,3.2,1.1,z,.42,2.2,.06)
  const oven=can(group(g,-2.95,0,-1.5,pi/2),'metal',.01,'It has not gone out since the Friday. Nobody has dared to look at it.','oven');cyl(oven,0x39433f,0,.55,0,.34,.72,.38,20);cyl(oven,0x2c3532,0,.94,0,.4,.06,.4,20);for(const a of [.8,2.4,3.9,5.5])rod(oven,0x2c3532,[.26*sin(a),.24,.26*cos(a)],[.36*sin(a),0,.36*cos(a)],.035);const fire=box(oven,0xff9a3c,0,.55,.345,.3,.24,.05);fire.material=k.ember({color:0xffa04a});for(const x of [-.1,0,.1])rod(oven,0x2c3532,[x,.42,.375],[x,.68,.375],.012);box(oven,0x2c3532,0,.72,.35,.4,.05,.06);box(oven,0x2c3532,0,.39,.35,.4,.05,.06)
  k.tube(oven,0x2c3532,[[0,.95,-.08],[0,2,-.08],[.03,2.6,-.08],[0,4.6,-.08]],.09);const kettle=group(oven,0,1.03,0);ball(kettle,C.teal,0,.06,0,.17,.13,.17);k.hoop(kettle,C.teal,0,.14,0,.13,.016,pi,14);rod(kettle,C.teal,[.12,.08,0],[.27,.17,0],.03);const lamp=new T.PointLight(0xffa860,7,7);lamp.position.set(-2.3,1.1,-1.5);g.add(lamp);each(5,i=>rod(g,i%2?0x8a6a48:0xa5825a,[-3.2+.1*(i%3),.08+.13*floor(i/3),-.75],[-3.2+.1*(i%3),.08+.13*floor(i/3),-.2],.06))
  // One pane has never been tight.
  const tub=can(group(g,-2.6,0,2.9),'metal',.03,'It rings once for every drop. It is nearly a tune.','bucket');cyl(tub,ZINC,0,.17,0,.2,.34,.15,18);cyl(tub,0x27424a,0,.31,0,.185,.01,.185,18);k.hoop(tub,ZINC,0,.3,0,.2,.012,pi,14).rotation.z=.2
  const cat=can(group(g,2.55,0,2.5,-.7),'metal',.04,'It is the size of a cat. It is also where the cat would be.','cat');cyl(cat,0xc8963c,0,.15,0,.15,.28,.17,16);rod(cat,0xc8963c,[.12,.08,0],[.38,.32,0],.024);cyl(cat,0xc8963c,.4,.34,0,.07,.03,.03,12).rotation.z=-.9;k.hoop(cat,0xc8963c,-.12,.2,0,.12,.014,pi*1.2,14).rotation.z=pi*.45;moss(cat,[0,.3,.05,.05,.02])
 }
 const leak=ball(room,0xd8eef0,-2.6,3,2.9,.02,.035,.02);leak.userData.own=true

 // ── Heads in the sun ──
 // A raised bed. Sixteen bells of glass stand in it, and all sixteen are the same size.
 const bed=group(room,0,0,-.45,0,'bells')
 const TALL_=.5,STAKES=[[-1.5*COL,-2.75,0],[-.5*COL,-2.75,0],[1.76,.05,-pi/2],[1.5*COL,2,pi,-.42],[-1.76,-1.95,pi/2]],stems=each(16,i=>{const [x,z]=spotOf(i),g=group(room,x,.3,z),up=group(g),head=group(up);g.userData.own=up.userData.own=head.userData.own=true;g.visible=false;return {g,up,head}})
 {
  const g=bed;box(g,0x3d2d20,0,.15,0,2.9,.28,4.1).userData.soft=true;for(const s of [-1,1]){box(g,PLANK,s*1.5,.18,0,.08,.36,4.28);box(g,tint(PLANK,.92),0,.18,s*2.1,3.08,.36,.08);for(const z of [-1,1])box(g,BARK,s*1.5,.2,z*2.1,.14,.44,.14)}
  // A bell, and the string that goes up from it to a pole under the roof.
  const p=[],q=[],c=[],index=[],uv=[],line_=[[.005,1.06],[.035,1.05],[.04,1.01],[.02,.985],[.08,.965],[.16,.9],[.205,.76],[.215,.5],[.22,.2],[.245,.02],[.25,0]];each(16,i=>{
   const [x,z]=spotOf(i),n=p.length/3;line_.forEach(([r,y],j)=>{const [a,b]=line_[max(0,j-1)],[d,e]=line_[min(10,j+1)],l=hypot(d-a,b-e)||1;for(let m=0;m<=20;m++){const t=m/20*tau;p.push(x+sin(t)*r,.3+y*TALL_,z+cos(t)*r);q.push(sin(t)*(b-e)/l,(d-a)/l,cos(t)*(b-e)/l);uv.push(m/20,y);c.push(i/16,0,0);if(j&&m){const k0=n+j*21+m;index.push(k0-22,k0-1,k0-21,k0-21,k0-1,k0)}}})
   const m=p.length/3;for(const [dx,y,b] of [[-.006,.82,0],[.006,.82,0],[-.006,3.4,1],[.006,3.4,1]]){p.push(x+dx,y,z);q.push(0,0,1);uv.push(0,0);c.push(i/16,1,b)}index.push(m,m+1,m+2,m+2,m+1,m+3)
  })
  const bells_=new T.BufferGeometry(p,uv,index);bells_.setAttribute('normal',new T.Float32BufferAttribute(q,3));bells_.setAttribute('color',new T.Float32BufferAttribute(c,3));Object.assign(common,{heat:each(16,()=>0),rise:[0,0,0,0],cords:[1]})
  // What one can see through the steam is that somebody is in there, and not how tall they are.
  const m=mesh(room,bells_,0xffffff,0,0,0);alone(m);m.material=looking({name:'cloche',firm:true,bare:true,lib:'uniform vec4 heat[4],rise;uniform float cords;',bend:'at.y+=(1.-tint.b)*rise[int(tint.r*4.)]*1.75;',skin:`
if(tint.g>.5){if(cords<.5)discard;base=vec4(.62,.55,.42,1.);}else{
int i=int(tint.r*16.+.5);float g=heat[i/4][i%4],up=rise[i/4],s=dot(n,normalize(cross(vec3(0.,1.,0.),near))),f=pow(1.-abs(dot(normalize(near),n)),2.5),wet=grain(vec2(st.x*2.+float(i)*.3,st.y*.8)).r;
float who=max(smoothstep(.16,.05,abs(s))*smoothstep(.62,.3,st.y),smoothstep(.62,.2,length(vec2(s-.12,(st.y-.56)*2.4))));
vec3 c=mix(vec3(.60,.70,.66),vec3(.14,.24,.13),who*(.72-.4*g));c=mix(c,vec3(1.,.72,.24),g*(.55+.3*who));
base=vec4(c*(.85+.3*wet),mix(.96,.16+.5*f,smoothstep(.02,.4,up)));extra+=above*(.5*f+.35*smoothstep(.93,.99,max(dot(reflect(normalize(near),n),normalize(vec3(-.4,.8,.45))),0.)))+g*vec3(1.,.55,.14)*(.25+1.1*smoothstep(.7,.1,length(vec2(s,(st.y-.55)*1.6))));}`},{transparent:true})
  m.material.look.lib=lib+m.material.look.lib
  for(let r=0;r<4;r++)rod(south,BARK,[-1.5,3.4,r-1.95],[1.5,3.4,r-1.95],.035);for(const s of [-1,1]){rod(south,BARK,[s*1.5,3.45,-2.6],[s*1.5,3.45,1.6],.045);rod(south,IRON,[s*1.5,3.45,-1.9],[s*1.5,4.6,-1.2],.015);rod(south,IRON,[s*1.5,3.45,1],[s*1.5,4.6,.9],.015)}
  // In front of each a tag with five sides.
  const tags=paint(c=>{c.scale(100/3,100/3);each(9,i=>{const x=i%3,y=floor(i/3);c.fillStyle='#f6efd8';c.fillRect(x,y,1,1);c.strokeStyle='#b9a878';c.lineWidth=.05;c.strokeRect(x+.07,y+.07,.86,.86);if(i&&i<5)label(c,String(i),x+.5,y+.54,.82,'#22364d');else{c.fillStyle='#d5c9a4';c.beginPath();c.arc(x+.5,y+.5,.07,0,tau);c.fill()}})}),tp=[],tu=[],tc=[],ti=[]
  each(16,i=>{const [x,z]=spotOf(i),n=tp.length/3,g=parts(room,'bells',i,x,.3,z);feel(g,0,.16,.02,.5,.32,.34);feel(g,0,.11,.35,.42,.32,.06).rotation.x=-pi/4;for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){tp.push(x+a*.125,.405+b*.075,z+.36-b*.075);tu.push(a/2+.5,b/2);tc.push((i+5)/32,5/16,0)}ti.push(n,n+1,n+2,n+2,n+1,n+3);const t=group(room,x,.4,z+.345);t.rotation.x=-pi/4;box(t,BARK,0,0,0,.29,.25,.02);rod(room,BARK,[x,.28,z+.35],[x,.4,z+.34],.018)})
  const tg=new T.BufferGeometry(tp,tu,ti);tg.setAttribute('color',new T.Float32BufferAttribute(tc,3));const tm=new T.Mesh(tg,looking(REELS,{map:tags}));room.add(tm);alone(tm)
 }
 // On the edge of the bed lies what Tilda wrote for herself, and later what she wrote for the house.
 const slip=(id,x,lines,tilt=-.8)=>{const g=group(room,x,.44,1.74,0,id);g.rotation.x=tilt;box(g,BARK,0,0,-.02,.62,.4,.02);notice(g,0,0,.002,.58,.36,c=>{fill(c,'#f6efd8');lines.forEach(([t,size,color='#38291e'],i)=>label(c,t,50,14+i*(84/lines.length),size,color))});return g}
 const card=slip('planting',-.82,[['FOUR SIZES, 1 TO 4',9.5],['one of each in every row',8],['one of each in every column',7.4],['They’re like that. T.',7.4,'#7a5a3a']]),form=slip('tilda',.1,[['OBSERVATIONS',7,'#b9b09a'],['WISHES',13,'#24476f'],['No wind on Monday.',7.4],['Snow on one day, just the one.',6.6]]);form.userData.own=true
 // A stake with a slate at each row that can be reached. What has been seen from there stays on it in chalk.
 const slates=STAKES.map(([x,z,,low=0],i)=>{
  const g=parts(room,'bells',16+i,x,low,z),t=group(g,0,.86,0);feel(g,0,.84,.02,.5,.42,.36);rod(g,BARK,[0,-low,0],[0,1.02,0],.03);k.hoop(g,C.gold,0,1.1,0,.075,.012,tau,16);t.rotation.x=-.75;box(t,BARK,0,0,.03,.44,.34,.03);box(t,0x2d3a36,0,0,.05,.38,.28,.01)
  const n=art(t,0,0,.058,.36,.26,c=>{c.clearRect(0,0,100,100);label(c,String(lit(i).length),50,55,84,'#eef2e6')});n.material.transparent=true;n.userData.own=true;alone(n);return n
 })
 // The sun that is held there, and how far its light gets.
 const ray={k:0,from:-1e9},orb=group(room),beam=group(orb);orb.userData.own=beam.userData.own=true;orb.visible=false
 {const s=ball(orb,0xffd35a,0,.02,-.26,.12);s.material=k.ember({color:0xffd970});alone(s);for(const a of [0,pi/2]){const m=mesh(beam,new T.PlaneGeometry(.34,1),0xffffff,0,0,.5);m.rotation.set(pi/2,0,0);m.rotation.order='ZXY';m.rotation.z=0;if(a)m.rotation.set(pi/2,pi/2,0,'ZXY');m.material=looking({name:'sunray',bare:true,firm:true,skin:'base=vec4(1.,.80,.36,.5*smoothstep(1.,.0,abs(st.x*2.-1.))*(.6+.4*st.y));extra+=vec3(.5,.34,.1)*base.a;'},{transparent:true,side:2,depthWrite:false});alone(m)}}
 // Sixteen sunflowers. Each has its own height, and all of them have the same face.
 {
  const petal=(n,r,l,y)=>each(n,i=>{const a=i/n*tau+r;return cloth(2,2,(u,v)=>{const t=(u-.5)*2,w=.034*sin(pi*(.2+.75*v)),d=.075+l*v;return [sin(a)*d+cos(a)*t*w,cos(a)*d-sin(a)*t*w,y+.03*v*v-.012*abs(t),...shade(ink(0xf09a1c),ink(0xffd83d),v)]})}),all=[...petal(15,0,.12,.02),...petal(15,.21,.1,.032)],disc=cloth(16,4,(u,v)=>{const a=-u*tau,r=.088*v;return [sin(a)*r,cos(a)*r,.045+.018*cos(v*1.6)-(v<.4?.012*(1-v/.4):0),...shade(ink(0x6b4a1e),ink(0x2e1c10),v*(.5+.5*(floor(u*16+floor(v*4))%2)))]},true)
  stems.forEach(({up,head},i)=>{const n=flowers[i],h=.16+.22*n;for(const o of all)mesh(head,o,0xffffff,0,0,0);mesh(head,disc,0xffffff,0,0,0);ball(head,0x4c7a2c,0,0,-.01,.07,.07,.04);head.position.y=h;head.rotation.order='YXZ';k.tube(up,0x5f8f3a,[[0,0,0],[.02,h*.5,.015],[0,h,-.02]],.016);for(const s of [-1,1]){const l=group(up,.01,h*(.42+.1*s),0,s*1.4+i);l.rotation.z=-.5;ball(l,0x4f8a3a,.1,0,0,.1,.012,.06)}})
 }
 // Tilda comes in for this and sits down on a pot.
 const guest=group(room,-2.45,-.1,1.75,1.75,'gardener'),guestf=(cyl(guest,C.teal,0,.6,0,.3,1.2),k.embody(guest,'tilda',stander));guest.userData.who='Tilda';guest.userData.own=true;k.people.push(guest);guestf.sits=.12;guestf.lap=1.5;{const p=group(room,-2.45,0,1.75);cyl(p,CLAY,0,.2,0,.2,.4,.27,18);cyl(p,tint(CLAY,1.1),0,.05,0,.3,.1,.3,18)}
 // What is painted in here, and only while Pip is in here.
 const up=each(16,()=>0),shine=k=>{ray.k=k;ray.from=performance.now()}
 const glasshouse=(ease,now,s,past,roll)=>{
  const {pieces,D,still}=s,a=pieces.bells||bells.start(),over=past('bells'),{at}=k.pip
  a.slice(0,16).forEach((n,i)=>roll(i+5,D.bells?flowers[i]:n,5));slates.forEach((n,i)=>{n.visible=!!(a[16+i]||D.bells)})
  // The sun at a stake.
  south.visible=s.view!=='bells';common.cords=[+south.visible];const t=(now-ray.from)/3400,on=t<1&&!D.bells?soft(0,.12,t)*(1-soft(.82,1,t)):0,all=lit(ray.k),[x,z,q]=STAKES[ray.k],[ex,ez]=spotOf(all.at(-1));orb.visible=on>0;orb.position.set(x,.62,z);orb.rotation.y=q;orb.scale.setScalar(max(.01,on));beam.scale.set(1,1,hypot(ex-x,ez-z)*soft(.05,.25,t)/max(.01,on))
  common.heat=each(16,i=>all.includes(i)?on*soft(.1+.05*all.indexOf(i),.2+.05*all.indexOf(i),t):0);if(t<1)s.again()
  // The bells go up, row by row from the back, or a row that is right for a moment.
  const l=(now-lifted)/1500;common.rise=each(4,r=>over?soft(.04+.07*r,.4+.07*r,over):right[r]&&l<1?.09*sin(l*pi):0);if(l<1)s.again()
  stems.forEach(({g,up:stem,head},i)=>{
   const u=soft(.3+.012*i,.7+.012*i,over),[x,z]=spotOf(i);g.visible=over>0||right[floor(i/4)]&&l<1;stem.scale.setScalar(mix(.55,1.45,u));const want=atan2(at.x-x,at.z-z);up[i]=ease(up[i],want);head.rotation.set(mix(1.5,-.12,u),up[i]*u,0)
  })
  guest.visible=!!D.bells&&!s.was.bells&&over===1;form.visible=!!D.bells
  // A drop falls every other second. The bucket has heard it before.
  const d=(now/2100)%1,f=d<.45?(d/.45)**2:1;leak.visible=!still&&f<1;leak.position.y=mix(4,.32,f);s.stir()
 }

 // All the water there is, in one piece.
 {const {p,uv,c,index}=wetness,g=new T.BufferGeometry(p,uv,index);g.setAttribute('color',new T.Float32BufferAttribute(c,3));const m=new T.Mesh(g,looking(water(lib),{map:face,transparent:true,side:2}));garden.add(m);alone(m)}

 // ── What happens all the time ──
 for(const z of [garden,room])k.batch(T,[z],skip)
 // Nobody walks on lily pads, and nobody bumps into a frog.
 for(const g of airy)g.traverse(o=>{delete o.userData.baked})
 const scene={},aired={},ICE=toTable.l*.8
 let rocked=-1e9,lifted=-1e9,right=[],home=0
 // From behind the pumpkin, looking where it goes.
 const chase=(way,d,turn=0,tilt=.3,wide=8)=>{const n=min(way.l,d+2.4),[x,z,h]=way.at(n),[a,b]=way.at(n-4);return [x,h+1.1,z,atan2(a-x,b-z)+turn,tilt,wide,48]},dipping=t=>toPond.l*soft(.06,.82,t),stopping=t=>ICE*soft(.05,.5,t)*(1-soft(.6,.97,t))
 return {
  spots:[[lock,'boards',0,.6,.1],[desk,'choir',0,1.5,0],[gourd,'pumpkin',0,2.7,0],[her,'gardener',0,1.75,0],[bed,'bells',0,1.1,1.6],[card,'planting',0,.2,0]],
  targets:{boards:[lock,0,0,0,pi/4,.12,3],word:[sign,0,.1,0,pi/4,.2,3.4],choir:[desk,0,.6,0,-pi/2,.7,3.6],sheet:[desk,0,.31,0,-pi/2,LEAN,3.2],gardener:[her,-.2,.75,0,pi/2+.1,.12,2.4],tildaDiary:[diary,0,.05,0,1.2,.9,.8],bells:[bed,0,.4,0,0,.8,4.6],planting:[card,0,0,0,0,.6,.8],tilda:[form,0,0,0,0,1,.8]},
  machines:{boards:[house,0,.12,4.4,pi/4,.28,3.5,3.3],choir:[stage,0,.3,-.02,-pi/2,.98,4.75,3.85],bells:[bed,0,.12,.12,0,.92,4.9,4.9]},
  looks:{pond:[stage,0,0,1.3,-pi/2-.5,.32,5.4],heads:[bed,0,.8,0,.25,.2,3.6],potted:[guest,.1,.8,0,.9,.1,1.9],get seat(){const [x,y,z,yaw]=chase(toTable,toTable.l,-.95);return [garden,...local(x,z,y),yaw,.24,7,10.5]}},
  drags:{boards:{roll:9,above:i=>[wheelsOf[i],0,.19,.05]},bells:{roll:5},choir:{carry:i=>i<8&&choirs[i].hat,places:choirs.flatMap(({seat})=>[[seat,.55,.03,.4],[seat,0,.5,-.3]]),at:(a,i)=>2*i+a[i]}},
  gates:[],
  operate(id,i,a,api){
   const {tone,jar}=api
   if(id==='choir'){
    if(jar===WIND){if(!a.some(Boolean))return 'Eight pairs of eyes shut, and open again.';a.fill(0);return 'All the leaves come off.'}
    if(jar===SNOW)return i<8?'It wears it for as long as it takes to notice.':'The sheet goes stiff. The notes were gone already.'
    if(i===8){const r=rules.choir.tap(a,i,api);if(quiet){heard(a).forEach((n,b)=>{common.voices[b]=n});return r}if(song){song=null;common.voices.fill(0);return}sing(a,tone,()=>r===true?api.solve('choir'):api.say(r));return}
    song=null;tone(a[i]?330:250,.09,0,.04)
   }
   if(id==='bells'){
    if(i>15){const r=rules.bells.tap(a,i,api);if(a[i]){shine(i-16);[392,494,587].forEach((f,n)=>tone(f,.5,n*.12,.03))}return r}
    if(jar===SUN)return 'It gets as far as the glass, and the glass keeps it.'
    const r=rules.bells.tap(a,i,api);if(typeof r==='string'){lifted=performance.now();right=each(4,q=>a.slice(q*4,q*4+4).every((n,c)=>n===flowers[q*4+c]))}
    return r
   }
   if(id==='pumpkin'){
    const [to,hard]=a,r=rules.pumpkin.tap(a,i,api);if(!i&&a[0]!==to)[0,1,2].forEach(n=>tone(120+n*18,.12,n*.11,.05,'sawtooth'))
    if(i===3&&jar===WIND&&r!==true){if(hard){api.film(to?'short':'dip',()=>api.say(r));return}rocked=performance.now()}
    if(i===3&&jar<0)rocked=performance.now()-450
    return r||(i===3?whims[jar]:!i&&jar>=0?jar===WIND?'It leans on the handle and gives up. That handle wants a hand.':'It has been wood for a long time. It takes no notice.':r)
   }
   return rules[id].tap(a,i,api)
  },
  film(id,{tone}){
   const runs=(time,at,fly)=>({time,fly,draw(t){const was=scene[id]??-1;scene[id]=t<1?t:undefined;aired[id]=t>=1;if(t<1)for(const [when,...notes] of at)if(was<when&&t>=when)tone(...notes)}}),slide=(n,a,b)=>each(n,i=>[mix(a,b,i/n),180+i*14,.16,0,.025,'triangle'])
   if(id==='choir')return runs(5200,[...[262,330,392].map((f,i)=>[.02+.05*i,f,.5,0,.06]),[.2,523,1.2,0,.07],...each(8,i=>[(1.95+i*.42)/6,150+31*(i*3%8),.12,0,.09])],t=>[-32.6,1.55,7.8,-pi/2+mix(.75,.15,soft(0,1,t)),mix(.5,.32,t),mix(5.6,7,t),40])
   if(id==='boards')return runs(3400,each(5,i=>[.06+.07*i,420+40*i,.05,0,.06]).concat([[.45,196,.7,0,.05],[.5,294,.9,0,.05],[.56,392,1.1,0,.05]]),t=>[...house.localToWorld(vec(0,mix(1.1,1.9,soft(.2,1,t)),3)).toArray(),pi/4+mix(.1,-.35,soft(0,1,t)),mix(.12,.2,t),mix(3.4,9,soft(.15,1,t)),44])
   if(id==='bells')return runs(4800,[...each(8,i=>[.05+.05*i,[523,587,659,784][i%4]*(i>3?2:1),.6,0,.03]),[.62,392,.8,0,.05],[.68,494,.8,0,.05],[.74,587,1.2,0,.05]],t=>[0,mix(.5,1,soft(.1,.8,t)),-.45,mix(-.75,.25,soft(0,1,t)),mix(.55,.16,soft(.1,.9,t)),mix(4.6,3.9,t),46])
   if(id==='pumpkin')return runs(6200,[[.03,98,.5,0,.06,'triangle'],...slide(16,.12,.8),[.37,150,.3,0,.08],[.39,210,.2,0,.06],[.87,110,.4,0,.08],[.9,262,.5,0,.05],[.93,330,.5,0,.05],[.96,392,1,0,.05]],t=>chase(toTable,toTable.l*ride(t),mix(.12,-.95,soft(.6,1,t)),mix(.3,.24,t),mix(7.4,10.5,soft(.55,1,t))))
   if(id==='dip')return runs(3800,[...slide(9,.08,.7),[.76,90,.6,0,.1],[.78,240,.2,0,.06]],t=>chase(toPond,min(dipping(t),toPond.l-6),.2,mix(.34,.5,t),9))
   if(id==='short')return runs(3800,[...slide(6,.06,.4),[.5,140,.2,0,.05],...slide(5,.62,.9)],t=>chase(toTable,stopping(t),.15,.32,9))
  },
  paint(ease,now,s){
   // A puzzle is solved a moment before its film begins. Until that has been seen, everything stays where the last move left it.
   hand=s.jar;const {pieces,D,still}=s,a=pieces.boards||boards.start(),past=id=>scene[id]??+(!!D[id]&&!!(s.was[id]||aired[id]));quiet=still
   for(const id in aired)if(!D[id])delete aired[id]
   // A wheel goes on in the direction it was turned, also past the last picture.
   const roll=(i,n,m)=>{let d=n-common.reel[i]%m;d-=m*Math.round(d/m);if(d<-m/2+.1)d+=m;common.reel[i]=ease(common.reel[i],common.reel[i]+d)}
   if(s.room===3)return glasshouse(ease,now,s,past,roll)
   a.slice(0,5).forEach((n,i)=>roll(i,n,9));common.pondice[0]=ease(common.pondice[0],a[5]?1:0);weed.position.y=ease(weed.position.y,a[5]?-.36:0);weed.visible=weed.position.y>-.35
   common.cosy[0]=ease(common.cosy[0],past('boards')*(D.bells?1:.6))
   // The choir.
   {
    const a=pieces.choir||choir.start(),n=heard(a),over=past('choir');let on=-1
    if(song){
     const b=floor((now-song.from)/TEMPO);on=b<8?b:-1;if(b!==song.beat&&b<8){song.beat=b;common.voices[b]=n[b];frogs.forEach((f,i)=>!a[i]&&f.includes(b+1)&&croak(i,song.tone))}
     for(let j=0;j<8;j++)if(j>b)common.voices[j]=0
     if(b>8){const {end}=song;song=null;end()}
     s.again()
    }else if(s.view!=='choir'&&!(over&&over<.35))common.voices.fill(0)
    choirs.forEach((f,i)=>{
     f.f.croaks=!a[i]&&(on>=0?frogs[i].includes(on+1)&&(now-song.from)%TEMPO<TEMPO*.8:over>0&&over<.24);f.f.leaf=!over&&!!a[i];f.up=ease(f.up,over?0:a[i])
     const u=f.up;f.hat.position.set(mix(.55,0,u),mix(.03,.45,u)+.35*sin(u*pi),mix(.4,-.3,u));f.hat.rotation.set(-.2*u,i+u*(pi-i),0)
     hop(i,clamp(over*6-1.4-i*.42))
    })
    plates.visible=!s.far||s.far<16
   }
   // The ditch: which way the water goes, how far it has come and where it is ice. Once the pumpkin is gone it thaws and stays as it is.
   const over=past('pumpkin'),{dip,short}=scene,[to,hard,end]=D.pumpkin?s.was.pumpkin?[1,0,1]:[1,1,2]:pieces.pumpkin||pumpkin.start()
   {
    const ice=+(hard||dip!==undefined);common.wet=[1,to,end?1:0,1-to].map((v,i)=>ease(common.wet[i],v));common.icy=[ice,ice*to,+(end===2),ice*(1-to)].map((v,i)=>ease(common.icy[i],v))
    swing.rotation.y=ease(swing.rotation.y,to?2.78:1.297)
    const way=dip===undefined?toTable:toPond,d=dip!==undefined?dipping(dip):short!==undefined?stopping(short):toTable.l*ride(over),[x,z,h]=way.at(d),r=(now-rocked)/1100,e=clamp((over-.86)/.13)
    gourd.position.set(...local(x,z,h+(dip!==undefined?mix(.2,-.35,soft(.7,.85,dip)):.18)));gourd.rotation.y=2.2-d*.09;lean_.rotation.set(r<1?.05*sin(r*17)*(1-r):0,0,(r<1?.075*sin(r*13)*(1-r):0)+(e<1?.1*sin(e*11)*(1-e):0));if(r<1&&!still)s.again()
    plug.visible=over<.54;common.burst[0]=over<1?clamp((over-.53)/.4):0;flurry.visible=common.burst[0]>0&&over<1
   }
   // Tilda looks after Gerald until there is something to look at. Then she comes up to the ditch.
   if(!k.who.tilda.away){const up=!!D.bells&&!(D.pumpkin&&s.was.pumpkin);if(up!==!!home){home=+up;stay(home);bend(!up)}tilda.waves=scene.pumpkin>0||over===1&&up}
   book.visible=!!D.choir;SNAILS.forEach(([g,v],i)=>{g.position.x=mix(-1,.9,still?v:(now*(6e-6+i*8e-7)+v)%1)});s.stir()
  }
 }
}
