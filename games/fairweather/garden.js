// The rain garden and the greenhouse. It has rained here for seven years, and Tilda has grown vegetables all the same.
// The words are taken from docs/fairweather.md, the answers from garden-rules.js.
import {RAIN,SNOW,WIND,SUN,spots,runs,pools} from './valley.js'
import {choir,boards,bells,pumpkin,frogs,music,heard,letters,word,stakes,lit,flowers} from './garden-rules.js'
import {talker} from '../common/props.js'
import {stander} from '../common/acting.js'
import {habits,umbrella} from './folk.js'
const rules={choir,boards,bells,pumpkin},{sin,cos,abs,min,max,hypot,sqrt,floor,atan2,PI:pi}=Math,tau=pi*2
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)),mix=(a,b,t)=>a+(b-a)*t,clamp=v=>min(1,max(0,v)),soft=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}

export const ids=['choir','boards','bells','pumpkin']
export const after={choir:['fine'],boards:['choir'],bells:['boards'],pumpkin:['bells']}
export const rooms=[
 {name:'The rain garden',needs:'fine',exits:[3],arrive:[['The rain garden','It has rained here for seven years. Everything has grown, and nothing has flowered.<br><br>A woman in a green oilskin is holding an umbrella over a slug. She has nothing over herself.<br><br><i>“Mind Gerald,” she says.</i>','Look around']]},
 {name:'The greenhouse',needs:'fine',round:true,size:[7,8,4.6],exits:[2]}
]
export const roads=[]
export const locations={choir:2,boards:2,bells:3,pumpkin:2},foundAt={sheet:2,word:2,planting:3,tildaDiary:2,tilda:3,gardener:2}
export const quests={choir:'Give the frogs their song back',boards:'Find the other half of the word',bells:'Get the sunflowers to look up',pumpkin:'Get the pumpkin to the table'}
export const names={choir:'Music stand',boards:'Greenhouse door',bells:'Sunflowers',pumpkin:'Pumpkin',sheet:'Sheet music',word:'Five boards',planting:'Card',gardener:'Tilda',tildaDiary:'Tilda’s diary',tilda:'Tilda’s form',can:'Watering can',washing:'Washing'}
export const links={choir:['sheet'],boards:['word'],bells:['planting']},recalls={choir:{sheet:['The music','Voices on each beat: '+music.join(' ')]},boards:{word:['Tilda’s boards','<i>“It wasn’t a pond then.”</i>']},bells:{planting:['A card','<i>Four sizes, 1 to 4. One of each in every row and one of each in every column.</i>']}},legible={choir:'sheet',boards:'word',bells:'planting'},solves={sheet:'choir',word:'boards',planting:'bells'}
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
 bells:['Heads in the sun','Tap a tag to turn it. A slate keeps what its stake has seen.',null,null,null,'Sixteen sunflowers are looking at you. When you move they do it again.'],
 pumpkin:['It was for the picnic','As big as a shed. It was smaller.',null,null,null,'It stands at the head of the table and looks as if it had been invited.']
}
export const tips={
 choir:['A frog croaks on the beats it has spots for. Its nose is beat one.','Begin with a beat that only one frog can sing. Then look for a beat that is full.','Frogs 2, 4 and 6 get a leaf. The rest sing.'],
 boards:['There is a word in the pond. Only its upper half stands out of the water.','Still water would show the rest. This water is never still, because it rains on it.','Freeze the pond with the snow. The word is BEECH.'],
 bells:['Hold the sun to one of the stakes and see how many heads it reaches. The slate remembers.','A tall one keeps the light off everybody behind it. If only two are lit, the second of them is the tallest in the row.','From the back: 2 3 1 4, then 4 1 3 2, then 3 4 2 1, then 1 2 4 3.'],
 pumpkin:['It has to go downhill to the table. Something runs that way already.','Water won’t carry it. Something smoother would. And the ditch is dry at the end.','Turn the board towards the meadow, fill the dry end with rain, freeze the ditch, and give the pumpkin the wind.']
}
export const waits={boards:'Eight frogs are singing the same four notes. Nobody could think of a word.',bells:'The door is locked.',pumpkin:'It is as big as a shed. Tilda says it is not finished.'}
export const prizes={choir:['Tilda’s diary','She was the observer. It is one of four.'],pumpkin:['The pumpkin','It is at the head of the table, and it has pulled its chair in.']}
export const scenes={
 choir:[['With the end','They sing it through once, all of it, with the end.<br><br>Then it is quiet. Eight frogs get into the water and go to bed.<br><br><i>“Seven years they’ve been wanting to finish that,” says Tilda. “Do you like cabbage?”</i>'],
  ['Tilda’s diary','<i>“I used to write down what we got. For the house. I was the observer.”</i>','Open the diary',{to:'tildaDiary',look:'gardener',stay:'Not now'}]],
 boards:[['The greenhouse','In here it is dry. You had forgotten how loud the rain was.<br><br>Sixteen glass bells stand in four rows. Under each of them somebody is standing with their head down.','Look around',3]],
 bells:[['A flower','Sixteen sunflowers lift their heads and look at you.<br><br><i>“That’s a flower,” says Tilda after a while. “I’d forgotten how nosy they are.”</i>','',{look:'heads'}],
  ['The tag','She sees the tag on the yellow umbrella. She counts something on her fingers and stops at the thumb.<br><br><i>“The small one,” she says. “You had a hat with ears.”</i> She sits down on an upturned pot. <i>“And the others?”</i><br><br>You tell her. All of them.','',{look:'gardener'}],
  ['Four o’clock','<i>“The frogs stopped at four that day. They do that before a storm. I was meant to send it in. I thought, it’s only frogs.”</i><br><br>She takes a form out of her hat. It has said OBSERVATIONS at the top for seven years. She crosses that out and writes WISHES.','Read her form',{to:'tilda',look:'gardener',stay:'Not now'}]]
}
export const fresh=Object.fromEntries(ids.map(id=>[id,()=>rules[id].start()]))
export const afield=['pumpkin'],takes={choir:[SNOW,WIND],boards:[SNOW,SUN],bells:[SUN],pumpkin:[RAIN,SNOW,WIND,SUN]}
export const strays={can:[2,RAIN,'It floats out over the rim, looks round and shakes the drops off. Then it goes home over the roofs.'],washing:[2,WIND,'It was between two shirts. It had taken itself for a pillowcase.']}
export const remarks={
 choir:['“The post is late as well,” says Mica. “It does not sing about it.”','“Number four is flat,” says Mica.'],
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
// Pond, bay and ditches are one surface. The colour of a corner says which of them it belongs to, 0 and 5 the pond, 1 to 4 the ditch, and how far along that lies.
// Frozen, the pond is a black mirror. What stands in it is worked out for every line of sight, so it is there from every side.
const water=lib=>({name:'pond',firm:true,bare:true,lib:lib+'uniform vec4 wet,icy;uniform vec3 skyLow;uniform float still,cosy;',far:drops+`
vec3 mirror(vec3 p,vec3 r){
vec3 sky=mix(vec3(.05,.10,.07),above*.62,smoothstep(.08,.55,r.y+(textureLod(wool,r.xz/(r.y+.3)*.09+time*.002,0.).g-.5)*.5));
vec2 o=p.xz-vec2(${FACE.map(f1)});float d=dot(o,vec2(${f1(S)})),k=dot(r.xz,vec2(${f1(S)}));if(k>-.05)return sky;
float t=-d/k;vec3 h=vec3(o,0.).xzy+r*t;float u=dot(h.xz,vec2(${f1(S)},-${f1(S)}));vec2 q=vec2(u/${f1(PITCH*5)}+.5,h.y/${f1(HIGH)});
if(d>0.&&abs(q.x-.5)<.5&&q.y<1.){vec4 b=texture(map,q);if(b.a>.5)return b.rgb*above*1.5;}
// Behind them the front of the greenhouse, pale, with its door.
t=-(d+3.3)/k;if(d<-3.3)return sky;h=vec3(o,0.).xzy+r*t;u=dot(h.xz,vec2(${f1(S)},-${f1(S)}));
if(abs(u)<3.1&&h.y<4.6-abs(u)*.35){float bar=step(.86,fract(u*2.))+step(.9,fract(h.y*1.4));return mix(vec3(.16,.21,.18)+cosy*vec3(.9,.5,.18)*smoothstep(1.6,.2,abs(u)),vec3(.4,.47,.42),min(bar,1.))*above;}
return sky;}`,skin:`
vec2 w=at.xz;int lane=int(tint.r*8.+.5);float depth=at.y-tall(w);bool pond=lane==0||lane==5;
if(depth<0.||lane==5&&length((w-vec2(${pools[0].slice(0,2).map(f1)}))/vec2(${pools[0].slice(2,4).map(f1)}))<.985||!pond&&tint.g>wet[lane-1])discard;
vec3 v=normalize(near);float close=1.-smoothstep(12.,34.,length(near)),shore=1.-smoothstep(.0,.2,depth);vec4 big=grain(w*.5),fine=grain(w*2.3);
float lump=textureLod(wool,w*.06+.3,0.).g*.5+shore*-.3+.35,ice=smoothstep(lump,lump+.12,(pond?still:icy[lane-1])*1.15);
vec2 r=drops(w)*W4.x*close*.55*(1.-ice);
if(!pond){vec4 run=grain(vec2(st.x*1.1-time*1.5,st.y*1.9)),race=grain(vec2(st.x*.6-time*1.1,st.y*3.1));r+=(run.rg+race.gr-1.)*.5*(1.-ice);}
else r+=(grain(w*.7+time*.05).rg-.5)*.1*(1.-ice);
r+=(fine.rg-.5)*.03*ice;n=normalize(vec3(r.x,1.,r.y));
float f=pow(1.-max(-dot(v,n),0.),3.);vec3 back=reflect(v,n);back.y=abs(back.y)+.02;vec3 seen=pond?mirror(at,back):mix(vec3(.05,.10,.07),above*.55,smoothstep(.1,.7,back.y+(big.g-.5)*.6));
vec3 c=mix(vec3(.15,.19,.10),vec3(.030,.066,.050),smoothstep(0.,.5,depth+(big.r-.5)*.2));
// Water that runs is white where it breaks.
if(!pond)c=mix(c,vec3(.62,.74,.70),smoothstep(.68,.9,grain(vec2(st.x*1.7-time*2.2,st.y*2.6)).r*.6+fine.g*.3+abs(st.y)*.18)*.6);
c=mix(c,vec3(.6,.68,.62),shore*smoothstep(.45,.7,fine.r+.2*sin(time*1.3+w.x*3.))*.35*(1.-ice));
vec3 cold=pond?vec3(.012,.018,.022):mix(vec3(.50,.66,.76),vec3(.84,.92,.96),big.r*.6+fine.r*.4);
// White at the edge, with needles that grow inwards, and a few old scratches.
float frost=smoothstep(.55,.9,shore+fine.r*.5)*.9+(pond?.0:.15)+.35*smoothstep(.485,.5,big.b)*smoothstep(.515,.5,big.b)*smoothstep(.4,.7,big.r);
cold=mix(cold,vec3(.86,.91,.95),clamp(frost,0.,1.)*(pond?.8:.6));
c=mix(c,cold,ice);extra+=seen*mix(.12+.8*f,pond?.42+.55*f:.16+.5*f,ice)*(1.-frost*ice*.7);
base=vec4(c,mix(clamp(depth*5.+.25,0.,.97),1.,ice));`})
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
 const {T,group,mesh,box,cyl,disk,ball,rod,art,paint,fill,line,dot,label,rand,parts,can,world,c:C}=k,[garden,room]=k.zones,{ground,common,wild}=world,{lib}=world.land,{hoop,tube,band}=k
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
 Object.assign(common,{wet:[1,0,0,1],icy:[0,0,0,0],still:[0],cosy:[0]})

 // ── The water ──
 const planks=each(5,i=>HIGH-.05*((i*2)%3)),face=paint(c=>{
  c.scale(100/(PITCH*5),100/HIGH);c.strokeStyle='#1f4a33'
  ;[...word].forEach((l,i)=>{const x=(i+.5)*PITCH,h=planks[i];c.fillStyle=['#f1e4bd','#efe0b2','#f3e8c6','#ecdcae','#f1e4bd'][i];c.fillRect(x-.225,HIGH-h,.45,h)
   c.save();c.beginPath();c.rect(x-.225,HIGH-h,.45,h);c.clip();for(let j=0;j<7;j++){c.fillStyle='rgba(120,96,52,.13)';c.fillRect(x-.225+.065*j+.02*rand(),0,.012,1)}
   c.fillStyle='rgba(74,110,52,.5)';for(let j=0;j<16;j++){c.beginPath();c.arc(x-.22+rand()*.44,HIGH-.02+.03*rand(),.02+.035*rand(),0,tau);c.fill()};letter(c,l,x-.18,HIGH-.46,.36,.92,.078);c.restore()})
 },PITCH*5/HIGH)
 {
  const p=[],uv=[],c=[],index=[],[ox,oy,oz]=garden.position.toArray(),add=(x,y,z,lane,t=0,u=0,v=0)=>{p.push(x-ox,y-oy,z-oz);c.push(lane/8,t,0);uv.push(u,v);return p.length/3-1}
  for(const [lane,[x,z,w,d,h]] of [[0,pools[0]],[5,pools[2]]]){const m=add(x,h,z,lane);for(let i=0;i<=40;i++){const a=i/40*tau,n=add(x+sin(a)*w*1.06,h,z+cos(a)*d*1.06,lane);if(i)index.push(m,n-1,n)}}
  // A ditch runs full to the brim. Where it bends, its edges meet.
  const {ditch,spill}=runs,strip=(lane,list)=>{
   const long=[0];list.forEach(([x,z],i)=>i&&long.push(long[i-1]+hypot(x-list[i-1][0],z-list[i-1][1])));const side=i=>{const [a,b]=[list[max(0,i-1)],list[min(list.length-1,i+1)]],l=hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/l,(a[0]-b[0])/l]};let last
   for(let i=0;i<list.length-1;i++){const n=Math.ceil((long[i+1]-long[i])/.6),[a,b]=[side(i),side(i+1)];for(let j=i?1:0;j<=n;j++){const t=j/n,[x,z,h]=list[i].map((v,q)=>mix(v,list[i+1][q],t)),s=a.map((v,q)=>mix(v,b[q],t)),u=mix(long[i],long[i+1],t),row=[-1.05,-.5,0,.5,1.05].map(o=>add(x+s[0]*o,h+.2,z+s[1]*o,lane,u/long.at(-1),u,o));if(last)for(let q=0;q<4;q++)index.push(last[q],row[q],last[q+1],last[q+1],row[q],row[q+1]);last=row}}
  }
  // The weather ends between the fourth and the fifth point of the ditch.
  const cut=.52,rim=ditch[3].map((v,i)=>mix(v,ditch[4][i],cut));strip(1,ditch.slice(0,3));strip(2,[...ditch.slice(2,4),rim]);strip(3,[rim,...ditch.slice(4)]);strip(4,spill)
  const g=new T.BufferGeometry(p,uv,index);g.setAttribute('color',new T.Float32BufferAttribute(c,3))
  const m=new T.Mesh(g,looking(water(lib),{map:face,transparent:true,side:2}));garden.add(m);skip.push(m);m.userData.kind='water';m.raycast=()=>{}
 }

 // ── The greenhouse, from outside ──
 const IRON=0xeef6ea,MINT=0x7fc09c,house=put(HOUSE[0],HOUSE[1],pi/4);world.town.plots.push([HOUSE[0],HOUSE[1],3.1,2.3,pi/4,0,4.8])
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

 // The door carries the lock: five wheels with nine letters each, and only the front of them looks out of the case.
 const leaf=group(house,-1.03,.06,Z+.02),TALL=2.44,REEL=.56,ARC=.7,LOCK=1.32;leaf.userData.own=true
 {
  for(const [x,y,w,h] of [[.05,TALL/2,.1,TALL],[2.01,TALL/2,.1,TALL],[1.03,.05,2.06,.1],[1.03,TALL-.05,2.06,.1],[1.03,.78,2.06,.09],[1.03,1.84,2.06,.09]])box(leaf,MINT,x,y,0,w,h,.09)
  box(leaf,0x7aad92,1.03,.42,0,1.9,.66,.05);for(let i=0;i<9;i++)box(leaf,0x6d9f85,.13+i*.225,.42,.03,.012,.64,.012)
  for(const s of [-1,1]){const p=glazed(leaf,pane([[.1,.8],[.1,TALL-.08],[1.96,TALL-.08],[1.96,.8]]),0,0,s*.01);p.material=glass}
  k.hoop(leaf,C.gold,1.9,.98,.09,.055,.013)
 }
 const lock=group(leaf,1.03,LOCK,.05),wheels=paint(c=>{c.scale(100/1.02,100/1.17);c.strokeStyle='#1f4a33';[...letters].forEach((l,i)=>{const x=i%3*.34,y=floor(i/3)*.39;c.fillStyle='#f3e7c4';c.fillRect(x,y,.34,.39);c.fillStyle='#b9a878';c.fillRect(x,y,.34,.008);c.fillRect(x,y+.382,.34,.008);letter(c,l,x+.035,y+.05,.27,.29,.05)})},.87)
 const slots=each(5,i=>{
  const x=(i-2)*.4,g=parts(lock,'boards',i,x,0,0);feel(g,0,0,.06,.4,.86,.2);return g
 })
 {
  const p=[],uv=[],c=[],index=[];each(5,i=>{for(let j=0;j<=8;j++){const a=(j/8-.5)*2*.6,n=p.length/3;for(const s of [-1,1]){p.push((i-2)*.4+s*.17,REEL*sin(a),REEL*(cos(a)-cos(.6))+.01);uv.push(s/2+.5,a/ARC);c.push(i/8,0,0)}if(j)index.push(n-2,n-1,n,n-1,n+1,n)}})
  const g=new T.BufferGeometry(p,uv,index);g.setAttribute('color',new T.Float32BufferAttribute(c,3));common.reel=each(8,()=>0)
  const m=new T.Mesh(g,looking({name:'reel',firm:true,lib:'uniform vec4 reel[2];',skin:'{int i=int(tint.r*8.+.5);float p=reel[i/4][i%4]-st.y,q=floor(p+.5),f=.5+q-p;q=mod(q,9.);base.rgb=texture(map,vec2((mod(q,3.)+st.x)/3.,1.-(floor(q/3.)+1.-f)/3.)).rgb*(1.-.55*smoothstep(.45,.95,abs(st.y)));}'},{map:wheels}));lock.add(m);alone(m)
  for(const s of [-1,1]){box(lock,C.gold,0,s*.37,.05,2.12,.09,.16);box(lock,0xb98232,0,s*.44,.03,2.06,.05,.1);box(lock,C.gold,s*1.03,0,.05,.07,.8,.17);for(const q of [-1,1])ball(lock,0xb98232,s*1.03,q*.37,.14,.035)}
  for(let i=0;i<4;i++)box(lock,0xc8913c,(i-1.5)*.4,0,.05,.055,.7,.16)
 }

 // ── Half a word ──
 const sign=group(garden,FACE[0]-garden.position.x,SURFACE-garden.position.y,FACE[1]-garden.position.z,pi/4)
 {
  const top=mesh(sign,new T.PlaneGeometry(PITCH*5,HIGH),face,0,HIGH/2,.001);top.material.transparent=true;alone(top)
  each(5,i=>{const x=(i-2)*PITCH,h=planks[i];box(sign,0xcdb98a,x,h/2-.3,-.03,.45,h+.6,.05);for(const s of [-1,1]){box(sign,0x7b6a48,x+s*.13,-.1,-.08,.05,.86,.05);ball(sign,0x5c5140,x+s*.13,h-.09,.002,.014)}})
 }

 // ── The frog choir ──
 // They sit on lily pads and look at the music, which stands at the edge of the water. Whoever sees them from behind can read their backs.
 // In here z goes out into the pond, away from the stand.
 const stage=group(garden,-32-garden.position.x,SURFACE-garden.position.y,7.8-garden.position.z,-pi/2),SEATS=[[-1.22,-.42],[0,-.42],[1.22,-.42],[-.62,.63],[.62,.63],[-1.22,1.68],[0,1.68],[1.22,1.68]],NOTES=[262,352,196,283,247,208,294,220]
 airy.push(stage)
 const LEAF=[ink(0x1d4f30),ink(0x4f8f48),ink(0xa9c878)]
 // A lily leaf with a cut in it and a rim that curls up.
 const lily=(r,curl=.05)=>cloth(26,4,(u,v)=>{const a=.2+u*(tau-.4),s=v*r*(1+.03*sin(a*7)),vein=v>.05&&v<.95&&abs((a*5/pi)%1-.5)>.44?.55:0;return [sin(a)*s,curl*v**4+.012*sin(a*5)*v,cos(a)*s,...shade(shade(LEAF[0],LEAF[1],.25+.5*v*v),LEAF[2],vein+(v>.9?.25:0))]})
 const PAD=lily(.6),HAT=lily(.31,-.07),green=(p,g,x,y,z,a=0)=>{g.green=true;const m=mesh(p,g,0xffffff,x,y,z);m.rotation.y=a;return m}
 // The pond is not for walking, least of all in front of an audience.
 world.floor.solid([[-30.7,5.4],[-30.7,10.2],[-36,10.2],[-36,5.4]],SURFACE-2,SURFACE+2,undefined,true)
 // One frog. It looks along +z, and its back carries a ring of eight places, the first at its nose and then clockwise.
 function frog(p,skin,spots){
  const g=group(p),low=tint(skin,.72),pale=0xe9e2ac,on=(x,z)=>.23+.22*sqrt(max(0,1-(x/.38)**2-((z+.03)/.43)**2));g.userData.own=true
  ball(g,skin,0,.23,-.03,.38,.22,.43);ball(g,skin,0,.28,.28,.29,.17,.21);ball(g,pale,0,.16,.12,.31,.14,.33)
  for(const s of [-1,1]){
   ball(g,skin,s*.17,.42,.27,.1,.09,.1);ball(g,low,s*.36,.15,-.17,.16,.14,.27);ball(g,skin,s*.4,.05,.1,.09,.035,.19)
   for(const t of [-.5,0,.5])ball(g,low,s*(.42+.07*t),.025,.29+.02*abs(t),.035,.02,.06);rod(g,skin,[s*.24,.2,.3],[s*.34,.03,.42],.05);for(const t of [-.6,0,.6])ball(g,low,s*.34+t*.07,.02,.47,.028,.018,.05)
  }
  k.tube(g,tint(skin,.4),[[-.26,.27,.36],[-.14,.245,.455],[0,.24,.485],[.14,.245,.455],[.26,.27,.36]],.011)
  each(8,i=>{const a=i*pi/4,x=-.255*sin(a),z=-.07+.27*cos(a),y=on(x,z),n=vec(x/.38**2,(y-.23)/.22**2,(z+.03)/.43**2).normalize(),full=spots.includes(i+1),m=ball(g,full?0x33261d:tint(skin,.8),x,y,z,full?.076:.032,.014,full?.076:.032);m.quaternion.setFromUnitVectors(vec(0,1,0),n);if(full){const o=ball(g,0xf1e3a4,x,y-.004,z,.094,.012,.094);o.quaternion.copy(m.quaternion)}})
  const throat=group(g,0,.2,.3),eyes=group(g,0,.44,.3);throat.userData.own=eyes.userData.own=true;ball(throat,pale,0,-.05,.03,.17,.12,.14);for(const s of [-1,1])ball(throat,0xf4eec4,s*.24,0,.02,.09,.09,.09)
  for(const s of [-1,1]){ball(eyes,0xf4c542,s*.175,0,.02,.072);ball(eyes,0x1a1712,s*.18,.004,.068,.038,.03,.03);ball(eyes,0xffffff,s*.165,.022,.093,.01)}
  return {g,throat,eyes}
 }
 const tones=[0xa9d655,0x86c95c,0xc3dc5a,0x7bbd6a,0xb7d14c,0x93d068,0xcfdd6c,0x82c452],choirs=SEATS.map(([x,z],i)=>{
  green(stage,PAD,x,.025,z,pi+[.4,-.5,.2,-.3,.6,-.2,.3,-.6][i]*.5)
  const seat=parts(stage,'choir',i,x,.04,z),f=frog(seat,tones[i],frogs[i]);f.g.rotation.y=pi;feel(seat,0,.25,.02,1.02,.6,1)
  const hat=group(seat,.52,.03,.36);hat.userData.own=true;green(hat,HAT,0,0,0,i);cyl(hat,0x4f7f3a,0,.03,0,.012,.09,.018,6)
  return {...f,seat,hat,croak:0,up:0}
 })
 // Tilda only numbers them. Each pad has a small enamel plate on a wire, on the side one sees them from.
 {
  const sheet=paint(c=>each(8,i=>{const x=12.5+i%4*25,y=25+floor(i/4)*50;c.fillStyle='#fbf6e2';c.beginPath();c.ellipse(x,y,11.5,23,0,0,tau);c.fill();c.strokeStyle='#2d5a42';c.lineWidth=1.6;c.stroke();c.save();c.translate(x,y+2);c.scale(.5,1);c.font='600 36px Fraunces,Georgia,serif';c.fillStyle='#22364d';c.fillText(String(i+1),0,0);c.restore()}),1),p=[],uv=[],index=[]
  SEATS.forEach(([x,z],i)=>{const n=i*4,X=x-.53,Z=z+.27;for(const [a,b] of [[-1,1],[1,1],[-1,-1],[1,-1]]){p.push(X+a*.15,.17+b*.15*.56,Z-b*.15*.83);uv.push((i%4+.5+a*.5)/4,1-(floor(i/4)+.5-b*.5)/2)}index.push(n,n+2,n+1,n+1,n+2,n+3);rod(stage,C.steel,[X,.02,Z-.05],[X,.2,Z-.02],.012)})
  const m=mesh(stage,new T.BufferGeometry(p,uv,index),sheet,0,0,0);m.material.transparent=true;alone(m)
 }
 // The stand: a wide desk that leans back, the sheet on it, and over every beat four small lamps.
 const desk=parts(stage,'choir',8,0,.34,-1.4),LEAN=.9,BEAT=.36
 {
  for(const s of [-1,1]){rod(stage,C.navy,[s*1.1,-.9,-1.62],[s*1.1,.95,-2.05],.045);rod(stage,C.navy,[s*1.1,.42,-1.55],[s*1.1,.1,-2.5],.035);ball(stage,C.gold,s*1.1,.97,-2.05,.07)}rod(stage,C.navy,[-1.1,.25,-1.88],[1.1,.25,-1.88],.03)
  desk.rotation.x=-LEAN;for(let i=0;i<8;i++)box(desk,i%2?0xb98552:0xc79560,0,.06+i*.165,-.05,3.12,.125,.05);for(const s of [-1,1]){box(desk,0x9c6a3f,s*1.57,.64,-.03,.07,1.42,.11);box(desk,0x9c6a3f,s*.8,.64,-.1,.12,1.36,.05);k.hoop(desk,C.gold,s*.2,.7,-.12,.2,.024,pi*1.1,18).rotation.z=s>0?-pi*.55:pi*.45;rod(desk,C.gold,[s*.12,.5,-.12],[s*.12,1,-.12],.012)}rod(desk,C.gold,[-.32,.5,-.12],[.32,.5,-.12],.02);rod(desk,C.gold,[0,.44,-.12],[0,1.06,-.12],.012);box(desk,0x9c6a3f,0,1.35,-.03,3.21,.07,.11);box(desk,0x9c6a3f,0,-.05,.05,3.21,.06,.2);box(desk,0x4a3324,0,.98,-.012,3.02,.62,.02)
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
 const sing=(a,tone,end)=>{song={from:performance.now(),beat:-1,a:a.slice(),tone,end}}
 const croak=(i,tone,loud=.05,lag=0)=>{for(let j=0;j<4;j++)tone(NOTES[i]*.5,.035,lag+j*.04,loud*.5);tone(NOTES[i],.3,lag+.15,loud)}

 // ── What happens all the time ──
 for(const z of [garden,room])k.batch(T,[z],skip)
 // Nobody walks on lily pads, and nobody bumps into a frog.
 for(const g of airy)g.traverse(o=>{delete o.userData.baked})
 const turn=each(5,()=>0),TEMPO=430
 return {
  spots:[[lock,'boards',0,.6,.1],[desk,'choir',0,1.5,0]],
  targets:{boards:[lock,0,0,0,pi/4,.12,3],choir:[desk,0,.6,0,-pi/2,.7,3.6],sheet:[desk,0,.31,0,-pi/2,LEAN,3.2]},
  machines:{boards:[house,0,.12,4.4,pi/4,.28,3.5,2.8],choir:[stage,0,.3,-.1,-pi/2,.98,4.7,3.8]},
  drags:{boards:{roll:9},choir:{carry:i=>i<8&&choirs[i].hat,places:choirs.flatMap(({seat})=>[[seat,.52,.03,.36],[seat,0,.5,-.26]]),at:(a,i)=>2*i+a[i]}},
  gates:[],
  operate(id,i,a,api){
   if(id==='choir'){
    const {tone,jar}=api
    if(jar===WIND){if(!a.some(Boolean))return 'Eight pairs of eyes shut, and open again.';a.fill(0);return 'All the leaves come off.'}
    if(jar===SNOW)return i<8?'It wears it for as long as it takes to notice.':'The sheet goes stiff. The notes were gone already.'
    if(i===8){const r=rules.choir.tap(a,i,api);if(quiet){heard(a).forEach((n,b)=>{common.voices[b]=n});return r}if(song){song=null;common.voices.fill(0);return}sing(a,tone,()=>r===true?api.solve('choir'):api.say(r));return}
    song=null;tone(a[i]?330:250,.09,0,.04)
   }
   return rules[id].tap(a,i,api)
  },
  paint(ease,now,s){
   const {pieces,D,still}=s,a=pieces.boards||boards.start(),t=now/1000,soon=q=>still?1:q;quiet=still
   // A wheel goes on in the direction it was turned, also past the last letter.
   a.slice(0,5).forEach((n,i)=>{let d=n-turn[i]%9;d-=9*Math.round(d/9);if(d<-4.4)d+=9;turn[i]=ease(turn[i],turn[i]+d);common.reel[i]=turn[i]})
   common.still[0]=ease(common.still[0],a[5]?1:0)
   // The choir.
   {
    const a=pieces.choir||choir.start(),n=heard(a);let on=-1
    if(song){
     const b=floor((now-song.from)/TEMPO);on=b<8?b:-1;if(b!==song.beat&&b<8){song.beat=b;common.voices[b]=n[b];frogs.forEach((f,i)=>!a[i]&&f.includes(b+1)&&croak(i,song.tone))}
     for(let j=0;j<8;j++)if(j>b)common.voices[j]=0
     if(b>8){const {end}=song;song=null;end()}
     s.again()
    }else if(D.choir)common.voices.fill(0)
    choirs.forEach((f,i)=>{
     const sings=on>=0&&!a[i]&&frogs[i].includes(on+1),q=(now-(song?.from||0))%TEMPO/TEMPO;f.croak+=((sings?sin(min(1,q*1.25)*pi):0)-f.croak)*soon(.45);f.throat.scale.set(1+f.croak*.75,1+f.croak*.9,1+f.croak*.9);f.g.position.y=f.croak*.03
     f.up=ease(f.up,a[i]);f.hat.position.set(mix(.52,.0,f.up),mix(.03,.53,f.up)+.35*sin(f.up*pi),mix(.36,-.3,f.up));f.hat.rotation.set(-.12*f.up,0,.1*f.up);f.eyes.rotation.x=-.5*f.up;f.eyes.position.y=.44+.012*f.up
     f.seat.visible=!D.choir
    })
    if(!song&&s.view!=='choir')common.voices.fill(0)
   }
  }
 }
}
