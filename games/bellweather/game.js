import {batch} from '../common/batch.js'
import {figures} from './figures.js'
import {finch,stander} from '../common/acting.js'
import * as T from '../common/gl.js'
import {ambience} from './ambience.js'
import {rescue,sorry} from '../common/rescue.js'
import {sharpness} from '../common/pace.js'
import {J,FIRST,modules} from './chapters.js'
import {titled,symbol,glyph,shapes,props,talker} from '../common/props.js'
import {furnish} from './rooms.js'
import {drawMap} from './map.js'
import {can,makers,tints,rand,fill,dot,line,label,caption} from '../common/kit.js'
import {outdoors,places,wild} from './outdoors.js'
import {greens} from '../common/greens.js'
import {walls as papering} from '../common/paper.js'
import {joinery,finish as furbish,tone as tinge} from '../common/joinery.js'
import {Floor,stroll,around} from '../common/walk.js'
import {train as local} from '../common/train.js'
import {fittings} from '../common/fittings.js'
import {pictures} from './pictures.js'
import {post} from './post.js'
import {bellFaces,bellLetters,switches,routeOrder,album,pressure,delivery,melody,weave,drawersOpen,framesShown,goalWindows,dawnWindows,trainNames,toggle,freshPieces,trace,ports,secretCode,trainOk,adjacent,bellOrder,timetable,lostTime,tilt} from './puzzles.js'
const $=s=>document.querySelector(s),canvas=$('#world'),pi=Math.PI,sin=Math.sin,cos=Math.cos
const scene=new T.Scene,cam=new T.PerspectiveCamera(24,1,.1,900),V=T.Vector3
const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
const hemi=new T.HemisphereLight(0xfff6ef,0xb6caff,1.65),sun=new T.DirectionalLight(0xffe1ae,2.45)
sun.way.set(-6,10,5).normalize()
scene.add(hemi,sun)
const make=makers(T,scene);Object.assign(make,fittings(make),{prints:pictures(make)});const {panel:raised}=joinery(make);const {group,mesh,box,cyl,disk,ball,rod,paint,art,mats,prints}=make
const {navy,blue,wood,oak,dark,gold,light,cream,teal}=tints,plants=greens(make)
let storage;try{storage=window.localStorage;storage.getItem('quiet')}catch{storage={getItem(){},setItem(){throw 0},removeItem(){}}}
// `stored` is what this tab last loaded or saved. When something else is in its place, another tab has gone further, and that is never written over.
let stored=storage.getItem('bellweather-1'),over=false,unsaved=false
const behind=()=>{const now=storage.getItem('bellweather-1');return over||now!=null&&now!==stored}
// A browser that is full, or keeps nothing, does not stop the game.
function save(){
 if(behind())return
 const text=JSON.stringify(state)
 try{storage.setItem('bellweather-1',text);stored=text;unsaved=false}catch{unsaved=true}
}
// The attic and the tower lay their own boards over the slab.
const floor=group(),boards=group(floor);boards.userData.own=true
box(floor,navy,0,-.32,0,8.42,.49,8.42)
box(floor,gold,0,-.18,0,8.45,.055,8.45)
box(floor,dark,0,-.075,0,8.48,.16,8.48)
for(let i=0;i<19;i++){
 let x=-4.16
 while(x<4.15){let w=Math.min(4.16-x,1.45+rand()*2)
 box(boards,[0xc88451,0xd48d55,0xce8047,0xe09d63,0xd9955b][Math.floor(rand()*5)],x+w/2,0,i*.438-3.942,w-.012,.065,.426);x+=w}
}
const left=group(scene,-4,0,0,pi/2),right=group(scene,0,0,-4)
const rooming=papering(make);rooming.build(left);rooming.build(right)
const win=group(left,-.44,2.74,.08,0,'window')
for(let [r,z,c] of [[1.51,0,navy],[1.43,.07,gold],[1.37,.1,wood],[1.29,.13,light]])disk(win,c,0,0,z,r,.08)
// Every room looks out on another part of the town.
let prospect=2
const views=[0,1].map(late=>art(win,0,0,.18+late*.005,2.46,2.46,c=>prints.view(prospect,late)(c),false,true)),duskSky=views[1]
const lookOutOf=i=>{if(prospect===i)return;prospect=i;for(const {material:{map}} of views)if(map.image)map.draw(map.image.width)}
for(let x of [-.48,.48])box(win,wood,x,0,.21,.058,2.28,.065)
box(win,wood,0,0,.22,2.51,.065,.08)
const desk=group(left,-.34,0,.81,0,'desk')
for(let x of [-1.48,1.48]){
 box(desk,dark,x,.55,0,.87,1.05,1.04)

}
box(desk,wood,0,1,0,3.96,.2,1.3);box(desk,oak,0,1.12,0,4.06,.105,1.37)
let lamp=group(desk,-1.44,1.18,-.14)
cyl(lamp,gold,0,.045,0,.24,.09,.29);cyl(lamp,gold,0,.4,0,.04,.75)
box(lamp,light,0,.74,0,.68,.12,.38)
let shade=cyl(lamp,0x109477,0,.89,0,.25,.29,.52,16);shade.scale.z=.59
ball(lamp,gold,0,1.05,0,.06)
let glow=new T.PointLight(0xffbb51,2.6,2);glow.position.set(0,.56,0);lamp.add(glow)
const colors=[0xd84e34,0x2d9791,0xf1b442,0x42527f,0xf4d6a4]
function book(p,x,y,z,i,w,h){let b=group(p,x,y,z);box(b,colors[i],0,h/2,0,w,h,.4);for(let a of [.12,.83])box(b,gold,0,h*a,.201,w,.025,.012);return b}
for(let i=0;i<4;i++)book(desk,.93+i*.2,1.18,-.25,i,.18,.55+rand()*.25)
function pot(p,x,y,z,s){
 let g=group(p,x,y,z);g.scale.setScalar(s)
 cyl(g,0xcc6238,0,.42,0,.44,.78,.32,14);cyl(g,0xec8b55,0,.8,0,.485,.14,.485,14);cyl(g,dark,0,.88,0,.44,.02)
 plants.fern(g,0,.84,0,1.12)
 return g
}
// The left pot stands in front of the tower bells, so it steps aside for that close-up.
const sidePot=pot(left,-3.18,0,.68,.88),cornerPot=pot(right,3.4,0,.71,.72)
for(const g of [sidePot,cornerPot])can(g,'leaf',.06,D=>D.pipes?'You have watered it.':'It could do with some water.')
const shelf=group(right,-2.37,0,.55,0,'shelf')
box(shelf,dark,0,1.71,-.32,2.48,3.38,.1)
for(let x of [-1.23,1.23])box(shelf,wood,x,1.72,0,.14,3.4,.84)
for(let y of [.19,.99,1.79,2.59,3.39]){box(shelf,wood,0,y,0,2.62,.13,.89);box(shelf,oak,0,y+.06,0,2.67,.055,.92)}
for(let j of [0,1,3])for(let i=0;i<10;i++)book(shelf,-1+i*.22,.28+j*.8,.09,Math.floor(rand()*5),.195,.41+rand()*.25)
// Four volumes of one log. They carry the same clock, because four different marks would look like a code.
for(let i=0;i<4;i++){const b=can(book(shelf,-.82+i*.54,1.88,.11,i,.4,.58),'wood',.07);b.name='book'+i;art(b,0,.29,.218,.26,.26,c=>{fill(c,'#172945');symbol(c,'circle',50,50,66,'#ffe5ab');symbol(c,'circle',50,50,52,'#172945');line(c,'#ffe5ab',5,50,50,50,34);line(c,'#ffe5ab',5,50,50,62,50)})}
can(pot(shelf,-.73,3.48,0,.41),'leaf',.06)
const globe=can(group(shelf,.46,3.53,0),'metal',.12)
cyl(globe,gold,0,.04,0,.26,.08);ball(globe,0x339995,0,.43,0,.37)
mesh(globe,new T.TorusGeometry(.43,.027,8,42),gold,0,.43,0)
for(let i=0;i<11;i++)ball(globe,0xb5c273,.335*cos(i*2.4),.41+.14*sin(i),.335*sin(i*2.4),.087,.124,.08)
const frame=group(left,2.59,2.55,.09,0,'frame')
box(frame,gold,0,0,0,1.33,1.87,.14)
art(frame,0,0,.08,1.2,1.73,c=>{fill(c,'#f8da9e');c.fillStyle='#183553';c.fillRect(5,4,90,92);for(let i=0;i<56;i++)dot(c,7+rand()*86,5+rand()*88,rand(),'white');dot(c,50,46,29,'#ed8553');c.beginPath();c.ellipse(50,46,44,7,-.36,0,pi*2);c.strokeStyle='#ffe097';c.lineWidth=3;c.stroke();label(c,'SATURN',50,84,10,'#ffe097')})
// A door is a frame, a leaf on a hinge, and the light of the next room behind it. `hang` puts
// the leaf up and returns a group to build it in, measured from the middle of the doorway.
const doors=[]
let spillLight
// Through a door one sees a short passage with a lamp at its end, or the open air. None of it is built:
// every dot works out for itself what its line of sight would meet in there.
const beyond={},glimpse=(air,color)=>beyond[air+color]??=Object.assign(new T.MeshBasicMaterial({color}),{look:{
 name:air||'passage',lib:'uniform vec3 skyTop,skyLow;',bend:'tint=position;st=uv;lean=transpose(mat3(model))*(at-eye);',
 skin:air?`{vec3 d=normalize(lean);if(d.y>0.)base.rgb*=mix(skyLow,skyTop,smoothstep(0.,.7,d.y));else{
vec2 q=(tint-d*tint.y/d.y).xz;base.rgb*=mix(mix(vec3(.16,.32,.08),vec3(.62,.48,.32),smoothstep(.62,.5,abs(q.x)))*(skyLow+.15),skyLow,smoothstep(1.,16.,-q.y));}}`
 :`{vec3 d=lean,t=(vec3(d.x>0.?st.x:-st.x,d.y>0.?st.y:0.,-2.6)-tint)/d;float k=min(t.x,min(t.y,t.z));vec3 q=tint+d*k,c=base.rgb;
if(k==t.y)c*=d.y>0.?vec3(.55):vec3(.62,.44,.3)*(1.-.25*step(.93,fract(q.x*3.2)));else c*=(k==t.x?.74:1.)*(q.y<1.?vec3(.62,.5,.44):vec3(1.))*(1.-.3*step(abs(q.y-1.),.03));
float l=length(q-vec3(0.,1.75,-2.5));base.rgb=l<.16?base.rgb*1.6+.3:c*(.42+1.3/(1.+l*l));}`}})
function glowing(way,w,h,arch,depth){
 const r=w/2,top=h+(arch?r:0),edge=[[-r,0],[r,0],...arch?Array.from({length:17},(_,i)=>[r*cos(i*pi/16),h+r*sin(i*pi/16)]):[[r,h],[-r,h]]],hole=new T.ShapeGeometry(new T.Shape(edge.map(v=>new T.Vector2(...v))))
 hole.setAttribute('uv',new T.Float32BufferAttribute(Array.from({length:hole.attributes.position.count},()=>[r+.12,top+.12]).flat(),2))
 const wall=mesh(way,hole,dark,0,0,.012);wall.material=glimpse('',dark)
 let spill
 if(depth){
  spillLight??=paint(c=>{const g=c.createLinearGradient(0,0,0,100);g.addColorStop(0,'rgba(255,214,130,.95)');g.addColorStop(1,'rgba(255,190,96,0)');c.fillStyle=g;c.beginPath();c.moveTo(24,0);c.lineTo(76,0);c.lineTo(100,100);c.lineTo(0,100);c.fill()})
  spill=new T.Mesh(new T.PlaneGeometry(w*1.9,depth),new T.MeshBasicMaterial({map:spillLight,transparent:true,depthWrite:false}))
  spill.rotation.x=-pi/2;spill.position.set(0,.055,depth/2+.02);spill.userData.floor=true;way.add(spill)
 }
 return {way,wall,spill}
}
function hang(frame,id,side,z,w,h,{arch,y=0,depth=1.7}={}){
 const way=group(frame,0,y,z-.04),leaf=group(frame,side*w/2,0,z);leaf.userData.own=true
 doors.push({id,leaf,wide:w,turn:side*1.25,...glowing(way,w,h,arch,depth)})
 return group(leaf,-side*w/2,0,-z)
}
// A chapter hands over its own leaves, `{leaf,to,turn}`, and the light is made to fit. `bare` is a gate with nothing behind it.
function fitDoor(d){
 const {leaf}=d,back=leaf.matrixWorld.clone().invert(),box=new T.Box3,m=new T.Matrix4
 leaf.traverse(o=>{if(o.isMesh){o.geometry.computeBoundingBox();box.union(o.geometry.boundingBox.clone().applyMatrix4(m.multiplyMatrices(back,o.matrixWorld)))}})
 const {min,max}=box,hinge=group(leaf.parent,...leaf.position.toArray(),leaf.rotation.y)
 d.rest=leaf.rotation.y;d.way=group(hinge,(min.x+max.x)/2,min.y,d.turn*(min.x+max.x)<0?min.z-.02:max.z+.02)
 d.wide=max.x-min.x;if(!d.bare)Object.assign(d,glowing(d.way,max.x-min.x,(max.y-min.y)-(d.arch?(max.x-min.x)/2:0),d.arch,d.depth??1.2))
 doors.push(d)
}
const door=group(right,1.72,0,.2,0,'door')
for(let [r,z,c] of [[1.17,0,navy],[1.06,.05,gold]]){disk(door,c,0,2.55,z,r,.09);box(door,c,0,1.29,z,r*2,2.58,.09)}
const oakleaf=hang(door,'door',-1,.15,1.94,2.55,{arch:true})
disk(oakleaf,teal,0,2.55,.15,.95,.09);box(oakleaf,teal,0,1.29,.15,1.9,2.58,.09)
for(let i=-4;i<=4;i++)box(oakleaf,0x116961,i*.19,1.51,.204,.023,2.97,.018)
for(let y of [.34,2.58])box(oakleaf,0x125355,0,y,.22,1.84,.13,.08)
for(let x of [-.82,.82])box(oakleaf,0x125355,x,1.44,.22,.12,2.27,.08)
disk(oakleaf,gold,0,2.94,.23,.295);disk(oakleaf,navy,0,2.94,.26,.227)
for(let i=-2;i<=2;i++)ball(oakleaf,light,i*.079,2.95+.06*sin(i*2),.3,.028)
box(oakleaf,gold,.61,1.36,.3,.2,.57,.07);ball(oakleaf,light,.61,1.38,.42,.117)
disk(oakleaf,gold,0,1.75,.28,.45);disk(oakleaf,navy,0,1.75,.32,.37)
// The wall clock is a door as well, once its catch is off.
const clock=(()=>{
 const hole=group(right,-.36,2.71,.02);hang(hole,'clock',-1,.09,.84,1.86,{y:-1.32,depth:0})
 return group(doors.at(-1).leaf,.42,0,.2,0,'clock')
})()
box(clock,dark,0,-.64,0,.79,1.43,.36);box(clock,oak,0,-1.32,0,.95,.13,.49)
box(clock,navy,0,-.88,.19,.56,.72,.03)
let pend=group(clock,0,-.35,.25)
box(pend,gold,0,-.32,0,.045,.67,.05);disk(pend,gold,0,-.72,0,.157)
disk(clock,wood,0,0,.14,.7,.29);disk(clock,gold,0,0,.31,.622,.08)
art(clock,0,0,.36,1.11,1.11,c=>{fill(c,'#ffebc0');for(let i=1;i<=12;i++)label(c,i,50+40*sin(i*pi/6),50-40*cos(i*pi/6),11)},false,true)
let hand=group(clock,0,0,.39)
box(hand,navy,0,.155,0,.059,.34,.04);disk(clock,gold,0,0,.44,.065)
// The minute hand is sewn down with red thread, and a tag hangs from the end of it.
const sewn=group(clock);sewn.userData.own=true
box(sewn,navy,0,.23,.41,.034,.46,.02)
for(const y of [.2,.32])for(const j of [-1,1])rod(sewn,0xc2331f,[-.075,y-j*.035,.425],[.075,y+j*.035,.425],.013)
rod(sewn,0xc2331f,[.07,.2,.43],[.27,-.17,.43],.01);box(sewn,cream,.29,-.26,.43,.17,.24,.02).rotation.z=.12
for(const y of [-.22,-.27,-.32])box(sewn,wood,.29,y,.443,.1,.014,.005).rotation.z=.12
const rug=can(group(scene,.15,.049,.16),'cloth',.006,D=>D.name?'Nobody has swept it today. The broom is in the kitchen.':'Somebody has swept it this morning.')
cyl(rug,navy,0,0,0,2.37,.025,2.37,96)
art(rug,0,.015,0,4.7,4.7,c=>{
fill(c,'#264864');for(let [r,col] of [[49,'#eeb768'],[48,'#294361'],[45,'#eeb768'],[44,'#325b79'],[38,'#efbb73'],[37.6,'#244564'],[34,'#527892'],[33.5,'#244564']])dot(c,50,50,r,col)
c.translate(50,50)
for(let i=0;i<48;i++){c.rotate(pi/24);i%2?symbol(c,'circle',0,41,.8,'#ffcc7d'):symbol(c,'star',0,41,4.6,'#ffcc7d');line(c,'#ffdd91',.28,0,46,0,48)
 if(i%6===0){c.fillStyle='#d8a75e';c.beginPath();c.moveTo(-5,0);c.lineTo(0,32);c.lineTo(5,0);c.fill();c.fillStyle='#ffe0a4';c.beginPath();c.moveTo(0,0);c.lineTo(0,32);c.lineTo(5,0);c.fill()}}
dot(c,0,0,9,'#223953');dot(c,0,0,6,'#e7a858')},true,true)
const chair=group(scene,2.39,0,-.27,-.76,'chair')
for(let i of [-1,1])for(let j of [-1,1])cyl(chair,dark,i*.58,.22,j*.55,.085,.42,.064)
function cushion(p,c,x,y,z,w,h,d){
 let m=mesh(p,new T.BoxGeometry(w,h,d,10,10,10),c,x,y,z),pos=m.geometry.attributes.position,r=Math.min(.135,w*.48,h*.48,d*.48)
 for(let i=0;i<pos.count;i++){let v=new V().fromBufferAttribute(pos,i),q=new V(w/2-r,h/2-r,d/2-r),b=v.clone().clamp(q.clone().negate(),q);v.sub(b).setLength(r).add(b);pos.setXYZ(i,v.x,v.y,v.z)}
 m.geometry.computeVertexNormals();m.userData.soft=true;return m
}
cushion(chair,0xa54423,0,.49,0,1.7,.46,1.52)
cushion(chair,0xd96332,0,1.11,-.58,1.76,1.45,.46).rotation.x=-.13
cushion(chair,0xed803e,0,.79,.2,1.3,.32,1.17)
for(let x of [-.75,.75])cushion(chair,0xe76b32,x,.82,.12,.36,.77,1.48)
for(let i of [-1,0,1])ball(chair,0xa53f21,i*.38,1.46,-.385,.045)
let pillow=cushion(chair,0xffcd68,.19,1.18,-.07,.72,.63,.27);pillow.rotation.set(-.32,.1,-.26)
const chest=group(scene,-1.35,0,2.72,.63,'chest')
box(chest,wood,0,.43,0,1.93,.74,1.03);box(chest,navy,0,.81,0,1.85,.04,.98)
for(let x of [-.81,.81])box(chest,gold,x,.45,0,.097,.75,1.06)
let lid=group(chest,0,.83,-.52,0,'part/music/lid')
box(lid,oak,0,.106,.52,1.98,.21,1.09)
for(let x of [-.81,.81])box(lid,gold,x,.111,.52,.1,.23,1.11)
box(lid,navy,0,.22,.52,1.45,.046,.65)
let cold=true,arrival=false,depart=0,rode=0,ambientTime=0
// `focus` is the thing being looked at up close. `gaze` is what an open page of story is about, for as long as it is open.
let focus=null,gaze=null,zoom=1
// What was already solved when the player came into this room. People go home while nobody is looking.
let was={}
// The camera is described by what it looks at (`center`), from which side and how steeply (`az`, `pitch`), how much
// it takes in there from top to bottom (`span`) and how wide its lens is (`fov`, in degrees).
// `shot` is a place the story wants to be seen. `follow` grows to 1 while the camera catches up with Pip.
let view='',angle=.54,az=angle,pitch=.51,span=12,fov=24,follow=0,shot=null,center=new V(0,1.58,0),dirty=true
// The other view is the one from Pip's own eyes. It can be changed at any time, and the browser remembers it.
// `jump` puts the camera where it belongs at once, because Pip has just come through a door.
let eyes=(storage.getItem('eyes')||document.documentElement.dataset.eyes)==='yes',jump=true
// Pip is small. Indoors the eyes are lifted a little, or every table would be a wall.
const lookOut=()=>{pip.eyes=eyes?wild(state.room)?1.5:1.8:0}
let w,h,pad,lastFrame=0,lastShadow='',shiftX=0,shiftY=0,clear={l:0,t:0,r:1,b:1}
// Tests ask for fewer dots, since nobody looks at most of their pictures.
const sharp=sharpness()
function resolution(){
 const ratio=Math.min(devicePixelRatio,2,Math.sqrt((window.__BW_DOTS__||sharp.dots)/(w*h)))
 renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false)
}
// Freeze world targets during camera travel. HUD buttons remain usable.
let travelling=false
function cameraMoving(value=true){
 if(value===travelling)return
 travelling=value
 canvas.setAttribute('aria-busy',String(value))
 $('#destinations').inert=value
 if(value)hover.hidden=true
}
let lastInput=performance.now()
// For something that keeps going by itself. It does not count as unsettled, and it rests once nobody has touched the game for a while.
let restless=false
const stir=now=>{if(now-lastInput<45000)restless=true}
for(const type of ['pointerdown','keydown','wheel'])window.addEventListener(type,()=>{lastInput=performance.now()},{capture:true,passive:true})
// How a place is called in the middle of a sentence.
const theRoom=i=>'the '+rooms[i].replace(/^The /,'').toLowerCase()
// What is left of the screen for the thing itself: below the buttons, above the bag, beside the aside or the page of story that lies over it.
const aside=$('#note'),dlg=$('dialog'),overlay=()=>dlg.open&&dlg.className?dlg:aside.hidden?null:aside
function lay(){
 const phone=w<721&&h>560,low=h<560
 clear={l:0,r:w,t:low?54:phone?62:66,b:h-(low?58:phone?74:88)}
 if(arrival){
  // The title card stands beside the house, or under it on a tall screen.
  const {right,top}=$('#arrival').getBoundingClientRect()
  clear=w>h*1.1?{l:right,r:w,t:0,b:h}:{l:0,r:w,t:0,b:top}
 }
 const page=overlay()
 if(page){
  // Along the bottom, the paper takes what the puzzle leaves over.
  aside.style.maxHeight=''
  const flat=page.offsetLeft<w*.35
  if(flat){
   const [size,wide]=bounds()
   if(view&&page===aside){
    const foot=h-aside.offsetTop-aside.offsetHeight,most=Math.max(h*.24,h-clear.t-foot-Math.min(size*w/wide,h*.62)-14);aside.style.maxHeight=most+'px'
    // Room is kept for clues that are still to come. What is wide and low stands as near the middle as that allows, and stays there when the last one is found.
    const kept=Math.max(0,Math.min(tallest,most)-aside.offsetHeight);spare=Math.max(spare,kept);clear.b=Math.min(clear.b,aside.offsetTop-6-kept)
    clear.t+=Math.max(0,Math.min(spare,clear.b-clear.t-size*w/wide))
   }else clear.b=Math.min(clear.b,page.offsetTop-6)
  }
  else clear.r=page.offsetLeft-6
 }
 const style=document.documentElement.style
 style.setProperty('--mid',(clear.l+clear.r)/2+'px');style.setProperty('--low',h-clear.b+(aside.hidden?0:8)+'px')
 edge();dirty=true
}
// While there is more to scroll to, the last line on the paper fades out.
const edge=()=>aside.classList.toggle('more',aside.scrollHeight-aside.scrollTop-aside.clientHeight>9)
aside.onscroll=edge
// A page that is folded away for a moment has no height at all.
function resize(){w=Math.max(1,innerWidth);h=Math.max(1,innerHeight);resolution();pad=h<580?66:128;lay()}
window.addEventListener('resize',resize);resize()
// Three drawings in a row that fail mean the save does not fit the game, unless it was the graphics card that refused.
let stumbles=0
// How long this device usually takes from one picture to the next. A single hiccup hardly counts. `gap` is how long it took just now.
let ticked=0,beat=17,gap=17
function frameLoop(now=performance.now()){
 const next=requestAnimationFrame(frameLoop)
 gap=now-ticked;beat+=(Math.min(600,gap)-beat)*.3;ticked=now;sharp.tick(now)
 try{redraw(now)}catch(e){dirty=true;if(e.graphics){cancelAnimationFrame(next);sorry()}else if(++stumbles===3)rescue();throw e}
}
// Whether Pip can walk just now: nothing is being looked at, told or opened.
const onFoot=()=>!view&&!focus&&!gaze&&!show&&!arrival&&!leaving&&!dlg.open
// What the camera looks at when it takes in a whole place.
const middle=()=>zones[state.room].localToWorld(new V(0,wild(state.room)?1.95:portrait()?1.6:1.91,0))
// Through Pip's eyes, leaning in to something and stepping back begin gently. `nearing` grows from 0 to 1, each time that `beheld` is no longer what is looked at.
let nearing=1,beheld=''
// What a close-up shows. Whatever stepped aside for it is back while a page of the story looks at something else.
const nearby=()=>gaze?'':focus?.id
// Q and E turn by a step. Held down, they keep turning.
let spin=0,spun=0
function redraw(now){
 if(leaving&&now-leaving.at>stride){const {to,cut}=leaving;leaving=null;enter(to,cut);if(state.room===to&&!wild(to)){az=angle-.38;swing=now+1100}}
 const air=wild(state.room)
 // Ambient motion runs at a low frame rate and rests after 45 s without input, to spare batteries. Out of doors there is always some wind.
 if(!dirty&&!restless&&!arrival&&!show&&!(here()?.busy?.(view,D,reduce||now-lastInput>45000)&&now-ambientTime>45)&&(reduce||focus&&!air||dlg.open||now-ambientTime<(air?31:48)||now-lastInput>45000))return
 ambientTime=now
 breeze(now)
 // What moves after a rest begins with one picture's worth, however long the rest was. Else the camera would jump most of the way at once.
 const went=dirty,dt=went?Math.min(gap,now-lastFrame):now-lastFrame;lastFrame=now
 // How many seconds this picture stands for. A slow device gets most of them, or Pip would walk in slow motion there.
 const late=Math.min(dt,Math.max(120,beat))/1000
 const step=Math.min(220,Math.max(12,dt)),blend=reduce?1:1-Math.exp(-step/59)
 if(!dlg.open)gaze=null
 dirty=restless=false
 if(show){
  dirty=true;show.start??=now
  const t=show.skip?1:Math.min(1,(now-show.start)/show.time)
  show.draw(t)
  if(t===1){const done=show.done;show=shot=null;document.body.classList.remove('cinema');done?.()}
 }
 function ease(a,b,k=blend){if(Math.abs(a-b)<.001)return b;dirty=true;return a+(b-a)*k}
 // Pip first, because outside the camera goes where Pip goes.
 // A tall screen is narrow, so the camera stands further back.
 pip.far=(portrait()?8.6:6.4)/closeness
 const mechanism=machine(),eye=gaze||focus||shot,walk=(air||eyes)&&!eye&&!view&&!show&&!arrival,foot=onFoot()
 lookOut();pip.fast=eyes&&!air?3.3:4.6
 if(spin){dirty=true;if(walk&&foot&&now-spun>300)pip.look((eyes?1:-1)*spin*step*.0022,0,now)}
 // A flick of the finger goes on a little by itself.
 if(flick){if(foot&&eyes&&Math.hypot(...flick)>5e-5){pip.look(flick[0]*step,flick[1]*step,now);flick=flick.map(v=>v*Math.exp(-step/190));dirty=true}else flick=null}
 let moved=false,due=late;const room0=state.room
 // In small steps, so that nobody goes through a wall or past a door.
 do{const going=pip.step(Math.min(.12,due),now,air||eyes?pip.az:az,!foot,walk);if(going)moved=dirty=true;if(foot)roam(now,going);due-=.12}while(due>.001&&state.room===room0&&onFoot()===foot)
 // The camera takes its time over a story. Behind Pip it soon keeps up exactly.
 const target=mechanism?mechanism[0].localToWorld(new V(...mechanism.slice(1,4))):eye?eye.at.clone():walk?pip.head.clone():middle()
 // To something far off it cuts, as a film would.
 const seen=view+(focus?.id||'');if(seen!==beheld){beheld=seen;nearing=0}
 nearing=Math.min(1,nearing+step/160)
 const cut=eyes&&jump||air&&!arrival&&center.distanceTo(target)>14,pan=cut||shot?.aboard?1:reduce?blend:1-Math.exp(-step/(gaze||shot?380:eyes?90/nearing:59))
 jump=false;follow=walk?cut?1:Math.min(1,follow+step/650):0
 const keen=walk&&!cut?eyes&&leaving?1-Math.exp(-step/150):pan+(1-pan)*follow*follow:pan
 if(leaving){
  dirty=true;const d=leaving.door
  // Through Pip's eyes the next room begins just behind the door.
  if(d&&eyes&&walk){if(d.id!=='up')target.lerp(threshold(d),.8);target.y=pip.head.y+(d.id==='up'?.5:0)}
  else if(d)target.lerp(d.way.getWorldPosition(new V),.4)
 }
 const dest=mechanism?mechanism[4]:eye?eye.yaw:walk?pip.az:angle,tilt=mechanism?mechanism[5]:eye?eye.tilt:walk?pip.pitch:portrait()&&!air?.7:.51
 // The wider the lens, the closer the camera gets. Out of doors that keeps it out of the houses across the lane.
 let lens=walk?eyes?sees():portrait()?60:50:eye?.lens||(air?portrait()?44:30:24)
 if(arrival)fly(now)
 else{
  // A room turns a little as you come in, which shows that it can be turned.
  const turning=Math.atan2(sin(dest-az),cos(dest-az));if(now<swing&&!drag&&!eyes){az+=turning*blend*.32;dirty=true}else az=ease(az,az+turning,keen)
  pitch=ease(pitch,tilt,keen)
  const [size,wide]=bounds(),page=overlay()
  // A whole room keeps its place in the middle until a paper is laid beside it.
  const room=!eye&&!view&&!page,tall=h-pad-(w<721&&h>560?135:46),mid=h/2-(w<721&&h>560?0:pad*.37)
  const {l,t:top,r,b}=walk&&!page?{l:0,r:w,t:0,b:h}:room?{l:0,r:w,t:mid-tall/2,b:mid+tall/2}:clear
  let most=walk?2*(eyes?.01:pip.near)*Math.tan(lens*pi/360):Math.max(size*h/Math.max(120,b-top),wide*h/(r-l))*(leaving?.84:1)/(view||gaze||shot?1:zoom);const want={x:(w/2-(l+r)/2)/h,y:((top+b)/2-h/2)/h}
  // Pip leans in to a thing, and steps back from a wide one as far as there is room. The lens opens to see all of it from there.
  // What the story shows is seen from one spot. And with a page open nobody backs out through the wall to see more.
  if(eyes&&!walk){
   const far=eye?.away||Math.min(Math.max(LEAN,most),backwards(target,dest,tilt)),open=2*far*Math.tan((lens=Math.max(26,Math.min(portrait()||info()?.round?76:60,360/pi*Math.atan(most/2/far))))*pi/360)
   if(eye?.away||dlg.open)most=open
  }
  fov=ease(fov,lens,keen);span=ease(span,most,keen);shiftX=ease(shiftX,want.x,pan);shiftY=ease(shiftY,want.y,pan)
  center.lerp(target,keen);if(center.distanceTo(target)>.001)dirty=true
  cameraMoving(!!leaving||(walk?follow<.55&&!reduce:now>swing&&((view==='music'&&Math.abs(lid.rotation.x-(state.wound&&!state.lidClosed?-2.02:0))>.01)||Math.abs(Math.sin((dest-az)/2))>.002||Math.abs(pitch-tilt)>.003||center.distanceTo(target)>.006||Math.abs(span-most)>.01||Math.abs(fov-lens)>.05||Math.abs(shiftX-want.x)>.003||Math.abs(shiftY-want.y)>.003)))
 }
 const dir=new V(sin(az)*cos(pitch),sin(pitch),cos(az)*cos(pitch)),away=span/2/Math.tan(fov*pi/360)
 cam.position.copy(center).addScaledVector(dir,away)
 if(air){
  // The camera keeps above the ground, and where a slope would come between it and Pip it looks over that.
  const {x,z}=center,at=cam.position,y=pip.at.y+.45,X=at.x-x,Z=at.z-z;let low=world.ground(at.x,at.z)+.35
  if(walk&&!eyes)for(let t=.2;t<1;t+=.1)low=Math.max(low,Math.min(y+8,y+(world.ground(x+X*t,z+Z*t)+.1-y)/t))
  at.y=Math.max(at.y,low)
 }
 cam.lookAt(center);cam.fov=fov;cam.aspect=w/h;cam.shiftX=shiftX;cam.shiftY=shiftY;cam.updateProjectionMatrix();cam.updateMatrixWorld()
 // A dot stays on the turn buttons until every wall of the room has been looked at.
 if(!arrival&&!eye&&!view&&!travelling){
  const sides=state.sides??={},all=air?15:(sides[state.room]||0)|(sin(az)>0?1:2)|(cos(az)>0?4:8)
  if(all!==sides[state.room]){sides[state.room]=all;save()}
  document.body.classList.toggle('unseen',all!==15)
 }
 // From Pip's eyes a room has all its walls and a ceiling. Whatever the camera looks in through on its way to something steps aside.
 // The wall right behind a close-up steps aside as well, or its shelves and its doorposts would be in the way.
 const walls=!open(),{x:X,y:Y,z:Z}=cam.position,edge=walk||leaving?4:3.4,within4=eyes?[X>-edge,Z>-edge,Z<edge,X<edge]:[sin(az)>-.02,cos(az)>-.02,cos(az)<.02,sin(az)<.02]
 ;[left,right,south,east].forEach((g,i)=>{g.visible=walls&&within4[i];const [x,z]=sides[i],out=x*X+z*Z;linings[i].visible=eyes&&walls&&!within4[i]&&!info()?.round;linings[i].position.set(x*Math.max(4,out+.4),0,z*Math.max(4,out+.4));aprons[i].visible=linings[i].visible&&floor.visible})
 const near=nearby()
 if(!eyes&&(near==='photos'||near==='register'))south.visible=false
 gate.visible=state.room===1;roof.visible=eyes&&walls&&Y<4.3&&!info()?.round;flight.visible=state.room===1&&near!=='photos'
 if(state.room===4)mirror.visible=near!=='drawers'
 bed.visible=near!=='music'
 hall.visible=flight.visible
 paintParts(ease,now);paintTower(ease,now);paintJourney(ease,now);paintTrain(now);paintWicket(ease);if(wild(state.room))lost.paint(ease,now,reduce);pip.change(lost.cap()?'capped':'pip');paintDoors(ease,now);paintPal(ease,now);shake(now);carry(ease)
 // Once the day is mended the wall clock keeps the player's own time.
 sewn.visible=world.town.hat.visible=!D.name;minHand.visible=!!D.name
 {const d=new Date;hand.rotation.z=ease(hand.rotation.z,D.name?-(d.getHours()%12+d.getMinutes()/60)*pi/6:D.final?-3:0);if(D.name)minHand.rotation.z=-d.getMinutes()*pi/30}
 duskSky.visible=/dusk|evening|night/.test(overhead)
 // Whoever stands between the camera and what it looks at steps out of the picture.
 pip.figure.visible=!eyes&&!arrival&&!shot&&!blocks(pip.at)
 list=null;veiled=0
 if(air){
  if(world.tick(now,late,pip.at,cam.position,moved||dirty||went&&reduce,mechanism||eye?center:pip.at))dirty=true
  // Whatever stands in front of what is being looked at lets it show through. Round Pip the gap is just as tall as Pip is in the picture, and low things stay as they are.
  // Nothing is in the way of Pip's own eyes.
  const k=canvas.width/w,near=mechanism||eye,own=eyes&&walk,[x,y]=near?[(clear.l+clear.r)/2,(clear.t+clear.b)/2]:onto(new V(0,.9,0).add(pip.at)),to=(near?center.clone():new V(0,.9,0).add(pip.at)).sub(cam.position)
  // What hangs right in front of the camera cannot be made out. It fades, and a tap goes past it.
  veiled=own?0:near?away*(near.veil??.62):walk?pip.near*.35:0;world.common.veil=[veiled];world.common.own=[+eyes]
  // A house that stands between the camera and Pip steps aside altogether.
  const way=pip.head.clone().sub(cam.position),reach=way.length(),beside=walk&&!own?world.houses(cam.position,way.normalize(),reach):[],home=world.common.home=Array(16).fill(0),yard=world.common.yard=Array(16).fill(-9)
  beside.forEach(([[x,z,w,d,a,round],l,signs],i)=>{home.splice(i*4,4,x,z,cos(a),sin(a));yard.splice(i*4,4,w,round?w:d,Math.min(1,l*4),signs)})
  world.beside=beside
  world.common.hole=arrival||own?[0,0,0,0]:[x*k,canvas.height-y*k,near?veiled:to.length()-.28,(near?Math.hypot(w,h)*2:h*(1.2/span+(beside.length?0:pip.tight*1.4)))*k];world.common.aim=[...to.normalize().toArray(),near?-999:pip.at.y+.4]
 }else{
  if(comingIn&&foot){comingIn=false;if(!eyes)comeOut()}
  const key=[state.room,view,near,left.visible,right.visible,south.visible,east.visible,!!D.music,pal.visible&&Math.min(1,(now-landed)/520),pip.at.toArray().map(v=>v.toFixed(2)),pip.figure.visible].join('/')
  if(lastShadow!==key){sun.shades[0].stale=true;lastShadow=key}
 }
 if(went&&dirty&&dt<250&&sharp.judge(dt,now,w*h*Math.min(devicePixelRatio,2)**2))resolution()
 const still=emote(now)
 if(folk.dress(cam,canvas.height,reduce?1e9:4))dirty=true
 liven(dt/1000,now)
 renderer.render(scene,cam);const few=cold?99:1+Math.floor(dt/40);if(cold)warm();if(renderer.sharpen(few))dirty=true;still();settle();pins();offer();if(speaker)placeSpeech();stumbles=0
 if(cursorKey)placeCursor()
}
const LEAN=2.8
// How far one can step back from something before there is a wall or the ceiling.
function backwards(p,az,up){
 if(wild(state.room))return 99
 const d=new V(sin(az)*cos(up),sin(up),cos(az)*cos(up)),to=(v,by,end)=>Math.abs(by)<.001?99:((by>0?end:-end)-v)/by
 let over=d.y>0?(4.4-p.y)/d.y:99
 // Under a dome it is as far as the vault, which springs from the corners.
 if(info()?.round){const q=new V(p.x,p.y-.5,p.z),b=q.dot(d);over=Math.sqrt(Math.max(0,b*b-q.dot(q)+28))-b}
 return Math.max(1,Math.min(to(p.x,d.x,3.8),to(p.z,d.z,info()?.deep||3.8),over))
}
// The open puzzle, and what has to fit on the screen: height then width, in the world's own units.
const machine=()=>view==='music'&&!state.wound?[chest,0,.56,.35,.63,.24,2.5]:activeMachine[view]
function bounds(){
 const m=machine(),eye=gaze||focus||shot
 return m?[m[6],m[7]||m[6]*1.08]:eye?[eye.width,eye.wide||eye.width*1.08]:[wild(state.room)?11.6:10.96,Math.max(portrait()?12.6:12.85,girth()*1.035)]
}
// How wide this place is from any side: twice the way from its middle to its farthest corner.
const girths=[]
function girth(){
 return girths[state.room]??=(()=>{
  let far=0;const p=new V,zone=zones[state.room],{x,z}=zone.position;zone.updateWorldMatrix(true,true)
  // What is only there for Pip's own eyes takes up no room from outside.
  const measure=o=>{
   if(o.userData.beyond)return
   o.children.forEach(measure);if(!o.isMesh||!o.geometry.attributes.position)return
   if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
   const {min,max}=o.geometry.boundingBox
   for(let i=0;i<8;i++){p.set(i&1?max.x:min.x,i&2?max.y:min.y,i&4?max.z:min.z).applyMatrix4(o.matrixWorld);far=Math.max(far,Math.hypot(p.x-x,p.z-z))}
  };measure(zone)
  return 2*far
 })()
}
// Where a point of the world is on the screen. What lies behind the camera gets a place past the edge on its own side.
function onto(p){
 const v=p.project(cam),back=v.z>1
 return [(1+(back?v.x>0?-9:9:v.x))*w/2,back?9e3:(1-v.y)*h/2,back]
}
// How wide Pip's own eyes see, from top to bottom. Zooming in is a closer look.
const sees=()=>Math.max(32,Math.min(84,(portrait()?78:66)/closeness))
// Phones held upright look down a little more, so a room fills the tall screen.
const portrait=()=>w<721&&h>w*1.25,coarse=!!window.matchMedia?.('(pointer:coarse)').matches
const msg=$('#message'),back=$('#back'),header=$('header')
let timer,audio,muted=storage.getItem('quiet')==='yes'
// A few words at the foot of the screen, or over the head of whoever says them, `who`. Words about a small thing, `about`, keep off it.
let speaker=null
function say(t,ms=4300,who=null,about=who){
 clearTimeout(timer);speaker=null;msg.style.transform=''
 msg.className=who?'speech':'';msg.hidden=!t
 if(who)msg.innerHTML=t
 else msg.textContent=t
 if(about){const {min,max}=new T.Box3().setFromObject(about),spot=y=>new V((min.x+max.x)/2,y,(min.z+max.z)/2).sub(about.getWorldPosition(new V));speaker={who:about,up:spot(max.y),low:spot(min.y),plain:!who};dirty=true}
 // Long words stay for as long as they take to read.
 if(t)timer=setTimeout(()=>say(''),Math.max(ms,t.length*62))
}
function placeSpeech(){
 if(speaker.plain){
  const p=speaker.who.getWorldPosition(new V),[x,y,behind]=onto(p.clone().add(speaker.up)),low=onto(p.add(speaker.low))[1],{offsetWidth:W,offsetHeight:H,offsetTop:top,offsetLeft:mid}=msg
  msg.style.transform=!behind&&Math.abs(x-mid)<W/2&&Math.min(low,top+H)-Math.max(y,top)>.15*(low-y)&&y>H+130?'translateY('+Math.round(y-12-H-top)+'px)':'';return
 }
 // Whoever speaks from outside the picture has their words at the foot of it.
 const [x,y,behind]=onto(speaker.who.getWorldPosition(new V).add(speaker.up)),heard=eyes&&(behind||x<0||x>w||y>h);msg.className=heard?'':'speech'
 if(heard){msg.style.transform='';return}
 const W=msg.offsetWidth,H=msg.offsetHeight
 // The name of the place and the goal under it stay readable. In a room on a phone the goal is at the foot of the screen.
 const {right:r,bottom:b}=tracker.getBoundingClientRect(),left=Math.max(14,Math.min(w-W-14,x-W/2)),top=Math.max(left<r+8&&b<h/2?b+8:clear.t,Math.min(h-H-70,y-H-14))
 msg.style.transform='translate('+Math.round(left)+'px,'+Math.round(top)+'px)'
 msg.style.setProperty('--tail',Math.max(18,Math.min(W-18,x-left))+'px')
}
function soundIcon(){$('#sound').innerHTML='<svg><path d="M3 9h4l5-5v16l-5-5H3Z"/><path d="'+(muted?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8m3-11q7 7 0 14')+'"/></svg>';$('#sound').title=muted?'Enable sound':'Mute sound'}
const voices=new Set()
let stopSounds=()=>{}
function applySound(off){
 muted=off
 if(off){
  for(const {o,g} of voices){g.disconnect();try{o.stop()}catch{}}
  voices.clear();stopSounds()
 }
 soundIcon()
 $('#sound').setAttribute('aria-label',muted?'Enable sound':'Mute sound')
 $('#sound').setAttribute('aria-pressed',String(!muted))
}
applySound(muted)
function changeSound(){
 applySound(!muted)
 try{storage.setItem('quiet',muted?'yes':'no')}catch{}
 say(muted?'Sound off':'Sound on',1250)
 if(!muted)tone(660,.18)
}
$('#sound').onclick=changeSound
window.addEventListener('storage',e=>{if(e.key==='quiet')applySound(e.newValue==='yes')})
// Coming back to a tab that was left behind picks up the newer game. A hidden tab makes no sound.
const catchUp=()=>{if(!document.hidden&&behind())location.reload()}
for(const type of ['focus','pointerdown'])window.addEventListener(type,catchUp,true)
window.addEventListener('pageshow',()=>{dirty=true})
document.addEventListener('visibilitychange',()=>{catchUp();dirty=true;audio?.[document.hidden?'suspend':'resume']().catch(()=>{})})
function tone(f,d=.19,lag=0,volume=.085){
 if(muted||!window.AudioContext)return
 audio??=new AudioContext()
 if(audio.state!=='running'&&window.navigator?.userActivation?.isActive)audio.resume().catch(()=>{})
 let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+lag
 const voice={o,g};voices.add(voice);o.onended=()=>{voices.delete(voice);g.disconnect()}
 o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+d)
}
// Short scenes. A tap or a key skips to the end. Reduced motion goes straight there, unless the scene only waits.
let show=null
function play(time,draw,done,still){
 hover.hidden=true;document.body.classList.add('cinema')
 show={time,draw,done,skip:reduce&&!still};dirty=true
}
// A chapter can have a short scene for a puzzle that was solved, or for a page of its story.
// It can be seen the way one of the chapter's `looks` is.
function filmed(id,next){
 const f=here()?.film?.(id,{tone}),look=f&&here().looks?.[f.look];if(!f)return next()
 if(look){const [o,x,y,z,yaw,tilt,width]=look;shot=witness({at:o.localToWorld(new V(x,y,z)),yaw,tilt,width},o)}
 play(f.time,f.draw,next)
}
function chime(){[392,493.88,587.33,784].forEach((n,i)=>tone(n,.85,i*.11))}
// A sheet of paper: words, then a contents list, then what to do next.
// A button is [name, action]. A list row is [name, action, note on the right].
function panel(title,body,buttons,rows=[],kind=''){
 dlg.className=kind;dlg.innerHTML='<h2>'+title+'</h2>'+(body?'<div class="words">'+body+'</div>':'')
 const fill=(kind,items)=>{
  const at=document.createElement('div');at.className=kind
  for(const [name,fn,note] of items){
   const b=document.createElement('button');b.innerHTML='<span>'+name+'</span>'+(note?' <small>'+note+'</small>':'')
   b.onclick=()=>{dlg.close();dirty=true;fn?.()};at.append(b)
  }
  dlg.append(at);return at
 }
 if(rows.length)fill('list',rows)
 fill('choices',buttons).firstChild.autofocus=true
 dlg.showModal();dlg.scrollTop=0;offPage=false;settleIn(dlg);lay()
}
// A second tap in the same spot was meant for the button that was there before, so new ones wait a moment.
function settleIn(box){
 const mine=box.turn={},after=n=>requestAnimationFrame(()=>n?after(n-1):setTimeout(()=>{if(box.turn===mine)delete box.dataset.new},400))
 box.dataset.new='';after(1)
}
// A story counts as told once its last page is put away. Until then `state.telling` brings it back after a reload.
const told=()=>{if(state.telling){state.telling='';save()}}
let closedAt=-1e9
dlg.addEventListener('close',()=>{lay();if(dlg.open)return;closedAt=performance.now();if(!aside.hidden)settleIn(aside);if(!show&&dlg.className==='tale')told()})
// The paper that lay under a page is back at once, and so is the button on it that was pressed last. The second half of a double press is not for that either.
aside.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&performance.now()-closedAt<400)e.preventDefault()})
// Where something on the page was tapped last, and when. A second tap in the same spot right after that was meant for it as well, and not for what it has uncovered.
// Nor does the scene get a tap on a button that has only just come and does not answer yet.
let clicked=[0,0,-1e9]
const echo=(x,y)=>performance.now()-clicked[2]<450&&Math.hypot(x-clicked[0],y-clicked[1])<40||[...document.querySelectorAll('[data-new] button')].some(b=>{const {left:l,right:r,top,bottom}=b.getBoundingClientRect();return x>l&&x<r&&y>top&&y<bottom})
addEventListener('click',({target,clientX:x,clientY:y})=>{if(target!==canvas)clicked=[x,y,performance.now()]})
// A tap beside a page puts it away, as Escape does. It has to begin there as well: a finger that scrolls can end up outside.
let offPage=false
const besidePage=({target:t,clientX:x,clientY:y})=>{const {left:l,right:r,top,bottom:b}=dlg.getBoundingClientRect();return t===dlg&&(x<l||x>r||y<top||y>b)}
dlg.onpointerdown=e=>{offPage=besidePage(e)}
dlg.onclick=e=>{if(offPage&&besidePage(e)&&!('new' in dlg.dataset)&&dlg.dispatchEvent(new Event('cancel',{cancelable:true}))){clickFeedback();dlg.close()}}
// Where there is only one way on, Escape (or Back on a phone) takes it. On a story page it does what the last button does. Closing the page would lose the ones after it.
dlg.addEventListener('cancel',e=>{
 const ways=dlg.querySelector('.choices').children
 if(dlg.className!=='tale'&&ways.length>1)return
 e.preventDefault()
 // A key that skipped a scene may be pressed twice, and must not skip the page that comes after it as well.
 if(!e.cancelable||dlg.className!=='tale'||!('new' in dlg.dataset))ways[ways.length-1].click()
})
function reset(){over=true;storage.removeItem('bellweather-1');location.reload()}
const ray=new T.Raycaster()
// The name a player would be pointing at: a puzzle part inside a puzzle, otherwise the object.
// A figure or a label can answer for a part it is not built into, through `userData.as`.
function keyOf(o){
 let id='',top
 for(;o;top=o,o=o.parent){if(!o.visible)return '';id||=o.userData.as?.()||o.name;if(o===scene)break}
 // Until its chapter has come, a part of town has things to poke and nothing to find out.
 if(!id||wild(state.room)&&barred(zones.indexOf(top))&&!/^to\d/.test(id))return ''
 if(id.startsWith('part/')){let [,room,k]=id.split('/');return room===view||k==='lid'&&focus?.id==='music'&&state.wound?k:room}
 if(id.startsWith('catch'))return view==='mail'?'tile'+id.slice(5):'mail'
 if(id.startsWith('photo_'))return view==='photos'?'tile'+id.slice(6):'photos'
 return id
}
// Screen point where a tap would land on this key now, or null if hidden or covered.
// A phone hands a tap right beside a button to the button.
const uncovered=(x,y)=>[canvas,null].includes(document.elementFromPoint(x,y)),apart=(x,y,touch=coarse)=>!touch||[-13,13].every(d=>uncovered(x+d,y+d)&&uncovered(x+d,y-d))
function screenPoint(key){
 const box=new T.Box3,c=new V,p=new V,size=new V
 let best=null,room=-1
 for(const m of things()){
  if(keyOf(m)!==key)continue
  if(!m.geometry.boundingBox)m.geometry.computeBoundingBox()
  box.copy(m.geometry.boundingBox).getCenter(c);box.getSize(size)
  for(const [a,b,d] of [[0,0,0],[.3,0,0],[-.3,0,0],[0,.3,0],[0,-.3,0],[0,0,.3],[0,0,-.3],[.3,.3,.3],[-.3,-.3,-.3]]){
   const [x,y]=onto(p.set(c.x+a*size.x,c.y+b*size.y,c.z+d*size.z).applyMatrix4(m.matrixWorld)).map(Math.round)
   if(x<1||y<1||x>w-1||y>h-1||document.elementFromPoint(x,y)!==canvas||!apart(x,y)||identify(x,y)!==key)continue
   // Prefer a point with some of the same thing all round it.
   const clear=[[4,0],[-4,0],[0,4],[0,-4]].filter(([i,j])=>identify(x+i,y+j)===key).length
   if(clear===4)return {x,y}
   if(clear>room){room=clear;best={x,y}}
  }
 }
 return best
}
// Keyboard play inside a puzzle: arrows move a ring between parts, Enter presses.
const partKey=/^(tile\d+|lid|Winder|Reel|Bulb|Belt|Prism)$/
let cursorKey=''
function partsOnScreen(){
 const keys=new Set;for(const m of things()){const k=keyOf(m);if(partKey.test(k))keys.add(k)}
 return [...keys].map(k=>({k,p:screenPoint(k)})).filter(o=>o.p)
}
function moveCursor(dx,dy){
 const all=partsOnScreen();if(!all.length)return
 const here=all.find(o=>o.k===cursorKey)
 if(!here){cursorKey=all.sort((a,b)=>a.p.y-b.p.y||a.p.x-b.p.x)[0].k}
 else{
  let best=null,score=Infinity
  for(const o of all){
   const vx=o.p.x-here.p.x,vy=o.p.y-here.p.y,along=vx*dx+vy*dy
   if(o===here||along<=4)continue
   const cost=along+2.5*Math.abs(vx*dy-vy*dx)
   if(cost<score){score=cost;best=o}
  }
  if(best)cursorKey=best.k
 }
 placeCursor()
}
function placeCursor(){
 const ring=$('#cursor'),p=view&&cursorKey?screenPoint(cursorKey):null
 ring.hidden=!p
 if(p)ring.style.transform='translate('+p.x+'px,'+p.y+'px)'
}
// Everything that a tap could land on now. The list is made when somebody asks for it, and only good for one picture.
// The light in front of a door is part of the way out in a room like a doll's house. Through Pip's eyes it is only floor.
let list=null,veiled=0
function things(){
 if(list)return list
 const roots=!wild(state.room)?scene.children.filter(o=>o!==world.wilds&&o!==pip.figure):[...zones.filter((z,i)=>wild(i)&&z.visible&&world.far(i,pip.at.x,pip.at.z)<19),...fronts.filter(o=>(o===evening.root?evening.cars[1]:o).getWorldPosition(new V).distanceTo(pip.at)<26),pal]
 list=[]
 const take=o=>{if(!o.visible)return;if(o.isMesh&&o.raycast===T.Mesh.prototype.raycast&&!(eyes&&o.userData.floor))list.push(o);for(const c of o.children)take(c)}
 for(const o of roots)if(o.visible){o.updateWorldMatrix(true,true);take(o)}
 return list
}
// What lies along a line of sight, nearest first. Houses and hills out in the town hide what is behind them.
// What is drawn see-through, so that Pip stays in view, lets a tap through as well.
function ahead(x,y){
 ray.setFromCamera({x:2*x/w-1,y:1-2*y/h},cam)
 // What has faded in the picture is not there for a tap either. gl.js has the same rule.
 const {hole:[a,b,deep,wide],aim:[i,j,l,foot]}=world.common,{from,way}=ray,k=canvas.width/w,up=canvas.height-y*k-b,inside=Math.hypot((x*k-a)*1.5,up*(up<0?1.5:1))<wide*.87,past=inside?(deep-.15)/Math.max(.2,way.x*i+way.y*j+way.z*l):0
 const aside=d=>{
  let gone=0,wall=-1,rim=.2,loose=false
  for(const [[X,Z,W,D,a],l,signs] of world.beside){
   const u=from.x+way.x*d-X,v=from.z+way.z*d-Z,tree=signs>5e3,own=signs<999,r=tree?Math.hypot(u,v)-W:Math.max(Math.abs(u*cos(a)-v*sin(a))-W,Math.abs(u*sin(a)+v*cos(a))-D)
   if(own&&r<rim){rim=r;wall=l}else if(r<(!own?.3:from.y+way.y*d>signs?1.1:.65)){gone=Math.max(gone,l);loose=loose||!own&&!tree}
  }
  return (wall>=0&&!(loose&&rim>.06)?wall:gone)>.12
 }
 const hits=ray.intersectObjects(things(),false).filter(({distance:d})=>d>veiled&&(d>past||from.y+way.y*d<foot+.3)&&!aside(d));if(!hits.length||!wild(state.room))return hits
 const start=Math.max(veiled,past)
 const far=start+world.clear(ray.from.clone().addScaledVector(ray.way,start),ray.way,hits.at(-1).distance-start);return hits.filter(o=>o.distance<far+1.2)
}
function identify(x,y,past){
 ray.layers.enable(1)
 for(let {object:o} of ahead(x,y)){
  if(past&&within(o,past))continue
  const k=keyOf(o);if(k)return k
  // Anything solid is in the way. Glass and light are not.
  if(!o.material.transparent)return ''
 }
 return ''
}
const within=(o,g)=>{for(;o;o=o.parent)if(o===g)return true;return false}
// Some things answer for something bigger, and some lead to another room.
const real=id=>id==='desk'||id==='ledger'?'drawers':id.startsWith('book')?'shelf':id==='chest'?'music':id
const leads=id=>id==='home'?1:id==='clock'?(state.room===1&&D.film?7:state.room===7&&D.final?8:undefined):id==='gardenGate'?0:id==='up'?5:/^to\d/.test(id)?+id.slice(2):id==='door'?exits(state.room)[0]:/^exit\d/.test(id)?exits(state.room)[+id.slice(4)]:undefined
const acts=id=>!!id&&(!!targets[real(id)]||leads(id)!==undefined)
// The part, or the thing, that belongs to the close-up already open.
const own=id=>partKey.test(id)||real(id)===(view||focus?.id)
// The solid thing that can be seen at a point. The invisible boxes round small things do not count.
const firm=({object:o})=>(o.userData.baked||!(o.layers.mask&2))&&!o.material.transparent,contact=(x,y)=>ahead(x,y).find(firm),sight=(x,y)=>contact(x,y)?.object
const aids=id=>!!links[view]?.includes(id)&&id in clues&&!games[id]
// Whether a point lies beside whatever is being looked at. The gaps between its parts do not, and neither does a near miss.
function beyondIt(x,y){
 const p=new V,dots=[]
 for(const m of things())if(firm({object:m})&&own(keyOf(m))){
  const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const {min:a,max:b}=g.boundingBox
  for(let i=0;i<8;i++){const q=onto(p.set((i&1?a:b).x,(i&2?a:b).y,(i&4?a:b).z).applyMatrix4(m.matrixWorld));if(!q[2])dots.push(q)}
 }
 const rim=dots.length?around(dots):[]
 return !rim.length||rim.some(([a,b],i)=>{const [c,d]=rim[(i+1)%rim.length];return ((x-a)*(d-b)-(y-b)*(c-a))/(Math.hypot(c-a,d-b)||1)>12})
}
const bulk=o=>o.userData.bulk??=new T.Box3().setFromObject(o).getSize(new V).length()
// What a tap means: the thing under it, or else the nearest one within a finger's width.
function pointed(x,y,touch){
 const id=identify(x,y),seen=view?null:sight(x,y),thing=seen&&!acts(keyOf(seen))&&loose(x,y,seen)
 // A thing that answers for itself gives way only to something smaller, and it is never a way out.
 // Anything else solid can still be a near miss, but walking off needs the closest aim.
 const fits=(k,r=0)=>view?partKey.test(k):acts(k)&&(thing?leads(k)===undefined&&bulk(targets[real(k)][0])<bulk(thing):!seen&&!wild(state.room)||r<12||leads(k)===undefined)
 // Someone standing beside an open puzzle can still be spoken to, and its own clues can be read from there.
 if(fits(id)||view&&id&&(speaks(id)||aids(id)))return id
 // A finger is wide, but a thing it lands on squarely gives way only to a part right beside it.
 for(const r of !touch?[7]:thing||acts(id)?[11]:[11,22])for(let i=0;i<8;i++){const k=identify(x+r*cos(i*pi/4),y+r*sin(i*pi/4));if(fits(k,r))return k}
 return acts(id)&&!thing?id:''
}
let drag=null,flick=null
// ── Dragging ───────────────────────────────────────────────────────
// Inside a puzzle a drag belongs to the piece under the finger. `holds` says how each puzzle's
// pieces move: carried somewhere, traced in one line, turned about a centre or rolled. A drag
// on anything else counts as a tap, so a shaky finger still works. docs/chapters.md lists the kinds.
let grip=null,gliding=false
const adrift=[]
const holds={
 photos:{carry:i=>hangings[i]},
 train:{trace:a=>a.at(-1),only:(i,a)=>i===a.at(-2)||adjacent(i,a.at(-1))&&!a.includes(i)&&(i!==8||a.length===8)},
 film:{trace:a=>a.at(-1)??-1,only:(i,a)=>i<6&&!a.includes(i)},
 music:{trace:()=>-1,only:i=>i<5},
 dial:{turn:(i,o)=>i>1?null:within(o,[hourHand,minuteHand][i])?[dial,0,2.75,0]:[knobs[i],0,0,0],steps:12}
}
const onScreen=([o,x,y,z])=>onto(o.localToWorld(new V(x,y,z)))
const under=(x,y,past)=>{for(const [a,b] of [[0,0],[9,0],[-9,0],[0,9],[0,-9]]){const k=identify(x+a,y+b,past);if(k.startsWith('tile'))return +k.slice(4)}return -1}
function grab(x,y,touch){
 const key=view?pointed(x,y,touch):'';if(!partKey.test(key))return null
 const free=key.startsWith('tile')&&!D[view]&&!(needs[view]||[]).some(k=>!fitted[k])&&!(view==='music'&&(!state.wound||state.lidClosed))
 return {key,i:free?+key.slice(4):-1,how:free&&holds[view]||{},x,y,at:[x,y],over:-1,turned:0,done:0}
}
function press(key,[x,y]=grip?.at||[]){clickFeedback();if(x!==undefined)ripple(x,y,true);operate(key)}
// Move a part on by n taps, as if only the last one happened.
function step(i,n){
 const a=pieces[view],hush={tone(){},tell(){},remember(){},pick:()=>-1}
 for(let k=1;k<n;k++)if(view==='dial')a[i]=(a[i]+1)%12;else here().operate(view,i,a,hush)
 press('tile'+i)
}
function pull(x,y){
 const g=grip,{how,i}=g,a=pieces[view],count=n=>typeof n==='function'?n(i):n
 if(!g.kind){
  g.item=how.carry?.(i,a)
  const centre=how.turn?.(i,ahead(g.x,g.y)[0]?.object)
  g.kind=g.item?'carry':how.trace?'trace':centre?'turn':how.roll?'roll':'tap'
  if(centre)g.centre=onScreen(centre)
  g.stops=g.item&&how.stops&&[[0,-1],...how.stops(i,a)]
  if(g.kind==='carry'){if(pick>=0){pick=-1;syncPhysical()}adrift.splice(0,adrift.length,g);tone(330,.06,0,.04)}
  else if(g.kind==='tap')return press(g.key)
  else if(g.kind==='trace'&&i!==how.trace(a)&&(how.only?.(i,a)??true))press(g.key)
 }
 if(g.kind==='trace'){
  // A quick finger skips over parts between two events, so look all along its path.
  const [px,py]=g.at,n=Math.max(1,Math.ceil(Math.hypot(x-px,y-py)/9))
  for(let k=1;k<=n;k++){
   const j=under(px+(x-px)*k/n,py+(y-py)*k/n)
   if(j<0||j===g.over||!view||D[view])continue
   g.over=j;if(j===how.trace(pieces[view])||!(how.only?.(j,pieces[view])??true))continue
   gliding=true;press('tile'+j,[x,y]);gliding=false
  }
 }
 if(g.kind==='turn'){
  const [cx,cy]=g.centre,angle=([x,y])=>Math.atan2(y-cy,x-cx)
  if(Math.hypot(x-cx,y-cy)>9){const d=angle([x,y])-angle(g.at);g.turned+=Math.atan2(sin(d),cos(d))}
  const n=count(how.steps),want=Math.round(g.turned/(2*pi/n)),by=want-g.done
  if(by){g.done=want;step(i,(by%n+n)%n||n)}
 }
 if(g.kind==='roll'){
  const n=count(how.roll),want=Math.round((g.y-y)/26),by=want-g.done
  if(by){g.done=want;step(i,(by%n+n)%n||n)}
 }
 g.at=[x,y]
 if(g.kind==='carry'){
  g.dx=x-g.x;g.dy=y-g.y
  const over=how.places||g.stops?-1:under(x,y,g.item);g.over=over===i?-1:over
  // A ring on the place it would land.
  const to=g.over>=0&&scene.getObjectByName('part/'+view+'/tile'+g.over),ring=$('#cursor');ring.hidden=!to
  if(to){const [X,Y]=onScreen([to,0,0,0]);ring.style.transform='translate('+X+'px,'+Y+'px)'}
 }
 dirty=true
}
function drop(){
 const g=grip;grip=null;if(!g?.kind)return
 if(g.kind!=='carry')return
 g.free=true;$('#cursor').hidden=true;dirty=true
 const {how,i,at:[x,y]}=g
 if(how.places){
  const a=pieces[view],near=how.places.map(p=>{const [X,Y]=onScreen(p);return Math.hypot(X-x,Y-y)}),to=near.indexOf(Math.min(...near)),copy=a.slice()
  let n=0;const hush={tone(){},tell(){},remember(){},pick:()=>-1}
  while(how.at(copy,i)!==to&&n<9){here().operate(view,i,copy,hush);n++}
  if(n&&n<9)step(i,n)
 }else if(g.stops){
  // Along a line it settles at the nearest stop. Some pieces move on the first tap, so only finish what is still picked.
  const [,to]=g.stops.reduce((a,b)=>Math.abs(b[0]-g.along)<Math.abs(a[0]-g.along)?b:a)
  if(to>=0){operate('tile'+i);if(view&&pick>=0)press('tile'+to,[x,y])}
 }else if(g.over>=0){operate('tile'+i);if(view)press('tile'+g.over,[x,y])}
 else tone(247,.06,0,.03)
}
// The carried piece stays under the finger, then glides home or to its new place.
const lifted=new V
function carry(ease){
 for(const g of [...adrift]){
  if(g.free){g.dx=ease(g.dx/99,0)*99;g.dy=ease(g.dy/99,0)*99;if(!g.dx&&!g.dy){adrift.splice(adrift.indexOf(g),1);continue}}
  if(g.dx===undefined)continue
  const {item,how,i}=g,k=2*Math.tan(fov*pi/360)*item.getWorldPosition(new V).sub(cam.position).dot(center.clone().sub(cam.position).normalize())/h,home=item.position.clone()
  if(how.axis){
   // Only along its own line: as far as brings it nearest to the finger.
   const [a,b]=[0,1].map(t=>item.parent.localToWorld(home.clone().addScaledVector(new V(...how.axis(i)),t)).project(cam)),sx=(b.x-a.x)*w/2,sy=(a.y-b.y)*h/2
   let t=(g.dx*sx+g.dy*sy)/(sx*sx+sy*sy||1)
   if(g.stops){const far=g.stops.map(s=>s[0]);t=Math.max(Math.min(...far),Math.min(Math.max(...far),t))}
   if(!g.free)g.along=t
   lifted.set(...how.axis(i)).multiplyScalar(t)
  }else{
   const e=cam.matrixWorld.elements,lift=g.free?0:.5
   lifted.set(e[0],e[1],e[2]).multiplyScalar(g.dx*k).add(new V(e[4],e[5],e[6]).multiplyScalar(-g.dy*k)).add(new V(e[8],e[9],e[10]).multiplyScalar(lift))
   lifted.add(item.getWorldPosition(new V));item.parent.worldToLocal(lifted).sub(home)
  }
  g.off=lifted.clone();item.position.add(g.off)
 }
}
const settle=()=>{for(const g of adrift)if(g.off){g.item.position.sub(g.off);g.off=null}}
canvas.onpointerleave=()=>{hover.hidden=true;if(hot){hot=null;dirty=true}}
// A tap can raise a paper under the finger. Without this, the click a touch screen sends next would press it.
canvas.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()})
// A browser short of memory can drop the drawing and give it back later. Draw it again, shadows and all.
// If it does not come back, the page is opened again. Everything is saved.
let dropped=0
canvas.addEventListener('webglcontextlost',()=>{let waited=0;clearInterval(dropped);dropped=setInterval(()=>{if(!document.hidden&&++waited>3&&!unsaved)location.reload()},1000)})
canvas.addEventListener('webglcontextrestored',()=>{clearInterval(dropped);lastShadow='';dirty=true})
canvas.onpointerdown=e=>{
 // The other mouse buttons belong to the browser, whose menu would keep the release to itself.
 if(e.button)return
 hover.hidden=true;flick=null;if(thumb===null&&!eyes)steering=false;canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,e)
 if(fingers.size>1){pinch=distance();pinchValue=zoomed();drag=null;drop();return}
 drag={blocked:travelling,x:e.clientX,y:e.clientY,at:[e.clientX,e.clientY],a:focus?focus.yaw:angle,m:false,slop:e.pointerType==='touch'?11:6}
 grip=grab(e.clientX,e.clientY,e.pointerType==='touch')
}
canvas.onpointermove=e=>{
 if(drag&&e.pointerType==='mouse'&&!e.buttons)canvas.onpointercancel()
 if(fingers.has(e.pointerId))fingers.set(e.pointerId,e)
 if(fingers.size>=2){setZoom(pinchValue*distance()/Math.max(1,pinch));return}
 if(drag){let dx=e.clientX-drag.x
 if(Math.hypot(dx,e.clientY-drag.y)>drag.slop)drag.m=true
 if(view){if(drag.m&&grip){canvas.style.cursor='grabbing';pull(e.clientX,e.clientY)}return}
 // Behind Pip the camera goes with the finger. Through Pip's eyes it is the place itself that does. A slow finger holds on to it, and a quick one turns it further, or it would take many strokes to look round.
 if(drag.m&&!arrival&&!focus&&(eyes||wild(state.room))){
  const [X,Y]=drag.at,now=performance.now(),{t=now-16,v=[0,0]}=drag,k=eyes?-2*Math.tan(fov*pi/360)/h*(1.15+(portrait()?1.25:.6)*Math.min(1,Math.hypot(e.clientX-X,e.clientY-Y)/Math.max(4,now-t))):4.4/Math.min(w,1200),by=[(e.clientX-X)*k,(e.clientY-Y)*k*(eyes?1:.7)]
  pip.look(...by,now);if(eyes){const part=Math.min(1,(now-t)/60);drag.v=v.map((v,i)=>v+(by[i]/Math.max(4,now-t)-v)*part);drag.t=now}
  drag.at=[e.clientX,e.clientY];dirty=true;canvas.style.cursor='grabbing';return
 }
 if(drag.m&&!arrival){if(focus){let base=focus.id==='film'&&D.film?pi/2:targets[focus.id][4];focus.yaw=Math.max(base-.67,Math.min(base+.67,drag.a-dx*2/w))}else{angle=drag.a-dx*5/w;if(Math.abs(dx)>w/8)turned()}dirty=true;canvas.style.cursor='grabbing'}}
 else{
 const id=pointed(e.clientX,e.clientY),room=id?leads(id):undefined,mine=id&&(view||focus)&&own(id),beside=!id&&(view||focus)&&beyondIt(e.clientX,e.clientY)
 const door=e.pointerType==='touch'||room===undefined?null:doorway10(room)||null;if(door!==hot){hot=door;dirty=true}
 canvas.style.cursor=beside?'zoom-out':(id?!(view&&mine&&!partKey.test(id)):!view&&loose(e.clientX,e.clientY))?'pointer':view?'default':'grab'
 const part=id==='lid'?(state.lidClosed?'Open the lid':'Close the lid'):view==='film'?({tile6:'Play film',tile7:'Turn reel',Bulb:'Bulb',Belt:'Belt',Reel:'Reel'})[id]:null
 const name=part||(mine?'':room!==undefined?wayName(room)+(locked(room)?', locked':''):targetNames[id])||''
 hover.hidden=!name||e.pointerType==='touch'
 if(!hover.hidden){hover.textContent=name;hover.style.left=Math.min(w-130,e.clientX+10)+'px';hover.style.top=Math.max(0,e.clientY-40)+'px'}
 }
}
// A damaged or foreign save starts a fresh chapter rather than a blank page.
let state=(()=>{try{const s=JSON.parse(storage.getItem('bellweather-1')||'null');if(s&&typeof s==='object'&&s.done&&typeof s.done==='object')return s}catch{}return null})()||{room:0,done:{},notes:{},pieces:{},items:[]}
// It can be old, or somebody has had a go at it. Whatever is not the kind of thing it should be is let go.
for(const k of ['notes','pieces','fitted','help','seen','sides','post'])if(state[k]?.constructor!==Object)delete state[k]
for(const [k,n] of [['valves',2],['at',4],['delivery',0]])if(!Array.isArray(state[k])||n&&state[k].length!==n||!state[k].every(Number.isFinite))delete state[k]
if(!['start','barn','bridge','home'].includes(state.berth))delete state.berth
// These are counted with.
for(const k of ['help','sides'])for(const i in state[k])if(!Number.isFinite(state[k][i]))delete state[k][i]
if(!Number.isFinite(state.hints))delete state.hints
if(state.wound)state.wound=1
state.notes??={};state.pieces??={};state.items=Array.isArray(state.items)?state.items:[]
// A save can only place you in a room you could have reached: indoors needs the
// front door, the workshop the film, the tower the finale.
{const r=state.room=Number.isInteger(state.room)?state.room:0,d=state.done,place=J.rooms[r-FIRST];if(r<0||r>=FIRST+J.rooms.length||r>0&&!d.enter||r===7&&!d.film||r===8&&!d.final||place?.needs&&!d[place.needs])state.room=0}
if(!state.physical){
 for(let id of ['pipes','music','train','final','film','drawers','light'])delete state.pieces[id]
 state.physical=true;state.fitted={}
 for(let [k,id] of Object.entries({Winder:'music',Prism:'light',Bulb:'film',Reel:'film',Belt:'film'}))if(state.done[id])state.fitted[k]=true
}
const rooms=['Front garden','Entrance hall','Living room','Kitchen','Study','Bedroom','Attic','Workshop','Clock tower',...J.rooms.map(r=>r.name)],outside=()=>!state.room,info=(i=state.room)=>J.rooms[i-FIRST],open=()=>outside()||!!info()?.open
const zones=rooms.map(()=>group()),moving=[]
// The rooms without a roof stand where they belong in the town. The others are built apart from it and entered through a door.
for(const i in places)zones[i].position.set(...places[i].slice(0,3))
const folk=figures(make),world=outdoors({...make,plants,scene,renderer,hemi,sun,reduce,batch,embody}),pip=stroll({...make,scene,folk,reduce,sound:n=>tone(n%2?132:118,.05,0,.011)})
// The programs that draw all this are built beside the rest of the start, so that nobody has to wait for them.
renderer.prepare(scene,cam,open())
// The doors of the town's own buildings, and the train. Like everything in a room they answer to a tap.
const fronts=[]
const [garden,hall,living,kitchen,study,bedroom,attic,shop]=zones
function sign(p,id,x,y,z,s,w=1.65,a=0,h=.58){
 let g=group(p,x,y,z,a,id);box(g,gold,0,0,0,w,h,.1)
 art(g,0,0,.057,w-.07,h-.07,c=>{fill(c,'#163e50');caption(c,s,'#ffe3ab')})
 return g
}
const homeLights=[]
function cottage(p,x,y,z,s,id){
 let g=group(p,x,y,z),front=group(g,0,0,0,0,id);g.scale.setScalar(s)
 box(g,0xffcf8a,0,1.61,0,4,3.2,3.2).userData.laid=2;box(g,0x9b929a,0,.13,0,4.1,.28,3.3).userData.laid=3
 mesh(g,new T.ExtrudeGeometry(new T.Shape([[-2,3.2],[2,3.2],[2,3.3],[0,4.46],[-2,3.3]].map(q=>new T.Vector2(...q))),{depth:3.18}),oak,0,0,-1.59)
 for(let j of [-1,1]){
 for(let i=0;i<9;i++){const b=box(g,i%2?0xc24f32:0xe96a39,j*(i+.5)*.264,4.53-i*.155,0,3.86,.18,.36);b.rotation.order='YXZ';b.rotation.set(.53,j*pi/2,0);b.userData.laid=1}
 for(let i=1;i<9;i++)box(g,tinge(oak,.72),0,3.2+i*.13,j*1.595,3.7-i*.41,.014,.012)
 for(let k of [-1,1])box(g,wood,1.93*j,1.61,k*1.59,.16,3.22,.17)
 for(let side of [0,pi/2,pi,3*pi/2]){
 let f=group(g,0,0,0,side)
 let d=side%pi?2.02:1.62
 box(f,navy,j*1.13,1.85,d,.85,1.39,.12)
 // Every window is plain glass until one more thing in the house works again.
 const lit=homeLights[Math.round(side/pi*4)+(j>0)]=group(f);lit.userData={own:true,mend:'window'}
 for(let a of [-1,1])for(let b of [-1,1]){const at=[j*1.13+a*.194,1.85+b*.31];box(f,0x7fa3b3,...at,d+.07,.33,.55,.05);box(lit,light,...at,d+.08,.33,.55,.05)}
 box(f,wood,j*1.13,1.1,d,.99,.12,.34)
 }}
 const leaf=hang(front,id,-1,1.67,1.14,2.02,{depth:1.5})
 box(leaf,teal,0,1.02,1.67,1.14,2,.13);ball(leaf,gold,.38,1,1.8,.08)
 for(const x of [-.22,.22])raised(leaf,teal,x,.52,1.735,.36,.66);disk(leaf,gold,0,1.4,1.75,.3);disk(leaf,0x9fd0e0,0,1.4,1.78,.245);box(leaf,gold,0,1.4,1.82,.035,.5,.02);box(leaf,gold,0,1.4,1.82,.5,.035,.02)
 return g
}
for(let i=0;i<7;i++)box(garden,0xe9c79b,-.5,.25,i*.55+.36,1.64,.09,.5)
let house=cottage(garden,-.5,.24,-1.66,1.21,'home')
sign(house,'address',0,2.62,1.81,'17 • WREN')
sign(house,'rear',0,2,-1.78,'2  4  1  3',1.38,pi)
const hedge=[0,1,2].map(i=>plants.crown([[0,0,-.24,.45,.4],[.03*i-.03,.03,.02,.44,.41-.02*i],[0,0,.27,.44,.38]],{long:.2,gap:.165,low:-.6}))
for(let i=0;i<18;i++){
 let x=i<9?-5.3:4.5,z=i%9*.89-3.64,near=x-.46*Math.sign(x)
 box(garden,cream,x,.72,z,.14,1,.17);box(garden,cream,x,.83,z,.1,.13,.92)
 mesh(garden,hedge[i%3],0xffffff,near,.47,z)
 for(let j=0;j<4;j++){const u=rand()*.38-.19;plants.bloom(garden,j%2?0xffdc61:0xff8f86,near+u,.84-u*u*2.4,z+rand()*.5-.25,.105,.45)}
}
const trees=[]
for(let x of [-4.4,3.8]){
 let z=x<0?1.6:-2.48
 cyl(garden,wood,x,1.7,z,.16,3.2,.22)
 let canopy=can(group(garden,x,2.65,z),'leaf',.05,x<0?'A good tree. You fell out of it once.':'This one was here before the house.');trees.push(canopy)
 mesh(canopy,plants.crown(Array.from({length:8},(_,i)=>[.48*sin(i*2.4),.2+i*.17,.54*cos(i*2.4),.78,.85])),0xffffff,0,0,0)
}
const catches=[],frames=[],ringer=[]
let mail=group(garden,1.33,.25,2.76,.33,'mail')
box(mail,wood,0,.78,0,.22,1.56,.23);box(mail,0xd73e2c,0,1.64,0,1.16,.94,.86)
box(mail,wood,0,.05,0,.36,.1,.36);box(mail,wood,0,1.08,0,.5,.1,.5);box(mail,navy,0,1.17,0,1.24,.07,.94);make.hoop(mail,gold,0,2,.42,.57,.03,pi,30);for(const x of [-.57,.57])rod(mail,gold,[x,1.21,.42],[x,2,.42],.03);box(mail,gold,0,1.22,.42,1.16,.05,.05);cyl(mail,gold,0,2.6,0,.05,.08,.08,12);ball(mail,gold,0,2.68,0,.07)
disk(mail,0xd73e2c,0,2,0,.58,.86);box(mail,navy,0,1.97,.44,.88,.12,.04);sign(mail,'mail',0,2.247,.47,'POST',.68,0,.26)
for(let i=0;i<4;i++){
 const g=group(mail,(i-1.5)*.267,1.57,.465,0,'catch'+i)
 box(g,gold,0,0,0,.253,.43,.052)
 art(g,0,0,.032,.23,.36,c=>{fill(c,'#223945');label(c,i+1,50,44,104,'#ffdc8a')})
 catches.push(disk(g,navy,0,-.132,.04,.03,.01));ringer.push(g.children[0])
}
// The flag goes up once the box has given up its key.
const flag=group(mail,.64,1.5,-.1);flag.userData.own=true
box(flag,gold,0,.36,0,.05,.78,.06);box(flag,light,0,.6,.16,.04,.28,.32);disk(flag,gold,0,0,0,.08,.07).rotation.set(0,0,pi/2)
const lawn=group(garden)
// Somebody is drawn as a figure, see figures.js. The simple shapes in the same place stay, unseen: they are what a finger finds, what the
// camera measures and what Pip walks round. `act` is how they move, see acting.js.
function embody(g,who,act){
 g.traverse(o=>{if(o.isMesh){o.layers.set(1);o.userData.baked=o.material}})
 const f=folk.make(who);f.host=g;f.act=act?.(f);f.group.userData.figure=true;g.userData.figure=f;g.add(f.group);return f
}
// The postal finch. Once the secret letter is answered, the blue feather that was behind its stamp is on the cap.
const feathers=[]
function mica(g){
 ball(g,teal,0,.52,0,.46,.5,.43);ball(g,navy,0,1,.04,.47);cyl(g,teal,0,1.39,0,.38,.16,.49)
 const f=embody(g,'mica',finch),plume=folk.make('plume').group;g.userData.who='Mica'
 f.bones.head.add(plume);plume.position.set(.27,.42,-.1);plume.rotation.set(-.25,0,-.55);plume.userData={own:true,mend:'feather'};feathers.push(plume);f.plume=plume;return f
}
const bird=group(lawn,-2.32,.34,2.75,.48,'bird');mica(bird)
function table(p,id,x,z,w=3,d=1.5){
 let g=group(p,x,0,z,.22,id)
 joinery(make).board(g,w,d,1.145);return group(g,0,1.25,0,0,id)
}
let photos=group(left,0,2.55,.24,0,'photos')
const hangings=[]
for(let i=0;i<4;i++){
 let g=group(photos,(i-1.5)*1.43,0,0,0,'photo_'+i);g.userData.own=true;hangings.push(g)
 box(g,gold,0,0,0,1.35,1.69,.16);box(photos,0x27435c,(i-1.5)*1.43,0,-.2,1.2,1.54,.02)
 const print=art(g,0,0,.09,1.2,1.52,prints.album(i))
 frames.push({print,mat:print.material,pin:disk(g,navy,0,.63,.11,.07)})
}
// A brass lamp over each picture, lit once they hang in the right order.
const showLights=[]
for(let i=0;i<4;i++){
 const g=group(photos,(i-1.5)*1.43,.95,.16);rod(g,gold,[-.34,0,.06],[.34,0,.06],.045);rod(g,gold,[0,0,-.1],[0,0,.06],.022)
 const m=new T.Mesh(new T.PlaneGeometry(1.32,1.75),new T.MeshBasicMaterial({map:spillLight,transparent:true,opacity:.55,depthWrite:false}));m.position.set(0,-.88,.02);m.raycast=()=>{};m.userData.mend='picture light';g.add(m);showLights.push(m)
}
const stairs=group(hall,0,0,0,0,'up')
for(let i=0;i<6;i++)box(stairs,oak,-2.96,.21+i*.185,1.98-i*.61,1.8,.4+i*.37,.64)
for(let i=0;i<6;i++){
 const y=.41+i*.37,z=2.3-i*.61
 box(stairs,0xb8463b,-2.96,y+.008,z-.31,1.06,.03,.64);box(stairs,0x9c382f,-2.96,y-.19,z+.012,1.06,.38,.03)
 if(i)box(stairs,gold,-2.96,y-.35,z+.035,1.24,.035,.035)
}
sign(stairs,'up',-2.02,.66,-.36,'UPSTAIRS',1.42,pi/2,.42)
let train=table(living,'train',-.46,.48,3.65,2.36)
let sink=group(kitchen,-.2,0,.1,.51,'pipes')
box(sink,teal,0,.77,0,3.62,1.42,1.76);box(sink,cream,0,1.54,0,3.82,.16,1.97)
box(sink,blue,0,1.64,0,2,.07,1.23)
rod(sink,gold,[0,1.62,-.76],[0,2.48,-.76],.086);rod(sink,gold,[0,2.48,-.76],[0,2.48,.06],.09)
const water=group(sink);water.userData={own:true,mend:'water'};{
 const fall=mesh(water,new T.CylinderGeometry(.036,.058,.8,12,12,true),cream,0,2.07,.06),pool=mesh(water,new T.PlaneGeometry(1.94,1.17),cream,0,1.69,0),foam=mesh(water,new T.PlaneGeometry(.5,.5),cream,0,1.697,.06)
 const wet=(name,opacity,bend,skin)=>{const m=new T.MeshLambertMaterial({color:0xbfe6f2,transparent:true,opacity,depthWrite:false});m.look={name,lib:'uniform sampler2D fluff;',bend,skin};return m}
 fall.material=wet('pour',1,'{vec3 q=position;q.xz*=1.+.13*sin(uv.y*30.+time*17.)+.1*sin(uv.y*13.+time*11.);at=(model*vec4(q,1.)).xyz;}','{float v=texture(fluff,vec2(st.x,st.y*.3+time*1.1)).r,e=max(-dot(normalize(near),n),0.);base.rgb=mix(vec3(.30,.66,.80),vec3(1.),smoothstep(.45,.7,v)*.85);base.a*=.42+.4*smoothstep(.45,.75,v)+.35*(1.-e);}')
 pool.rotation.x=foam.rotation.x=-pi/2
 pool.material=wet('pool',.93,'','{vec2 q=(st-vec2(.5,.45))*vec2(1.94,1.17);float d=length(q),w=sin(d*34.-time*9.)*exp(-d*3.4),v=texture(fluff,st*vec2(.7,.42)+time*vec2(.02,.03)).r;base.rgb=mix(vec3(.12,.46,.56),vec3(.42,.78,.86),smoothstep(.25,.75,v))+.16*w;n=normalize(n+vec3(q.x,0.,q.y)/max(d,.02)*w*.35);}')
 foam.material=wet('foam',1,'','{vec2 q=st-.5;float d=length(q)*2.,v=texture(fluff,q*1.4+.5+vec2(.05*sin(time*5.),.05*cos(time*4.))).r;base.rgb=vec3(1.);base.a*=smoothstep(1.,.25,d)*smoothstep(.35,.62,v+.25*(1.-d));}')
 for(const m of [fall,pool,foam])m.castShadow=false
}
let stove=group(kitchen,-3,0,0,pi/2,'recipe')
box(stove,cream,0,.82,0,2.5,1.6,1.4);box(stove,navy,0,.78,.72,1.88,.97,.07)
for(let i of [-1,1]){cyl(stove,navy,i*.62,1.68,0,.47,.11);cyl(stove,i<0?oak:teal,i*.62,2,0,.4,.59);cyl(stove,gold,i*.62,2.32,0,.44,.06)}
{const g=group(stove,0,1.98,.12);g.rotation.x=-.16;box(g,cream,0,0,0,.4,.56,.02);box(g,0xb94024,0,.21,.012,.4,.08,.005);for(let j=0;j<4;j++)box(g,wood,j%2?-.03:0,.1-j*.085,.013,j%2?.24:.3,.018,.004)}
const steam=Array.from({length:6},(_,i)=>{const g=group(stove,i%2?.62:-.62,2.5,0);make.wisp(g,0xf6f1e6,0,0,0,.2,.7);g.userData={own:true,mend:'steam'};return g})
let bed=group(bedroom,-1.85,0,-.5,0,'quilt')
box(bed,wood,0,.52,0,2.76,.98,4.51);cushion(bed,cream,0,1.1,0,2.78,.5,4.5)
for(let i=0;i<5;i++)for(let j=0;j<5;j++)cushion(bed,tinge(colors[i%3],(i+j)%2?.86:1.1),(j-2)*.564,1.38,1.83-i*.66,.572,.21,.67)
cushion(bed,cream,0,1.52,-1.65,2,.37,.83)
let projector=table(attic,'film',0,.2)
box(projector,navy,0,.52,0,1.64,1,.84)
let town=table(shop,'final',0,0,4,3)
let mirror=group(study,1.19,0,1,.73,'light')
cyl(mirror,wood,0,.23,0,.63,.36);cyl(mirror,gold,0,1.15,0,.08,2)
disk(mirror,gold,0,2,0,.93,.19);disk(mirror,0x96dddf,0,2,.11,.82)
sign(desk,'ledger',0,1.38,.19,'LEDGER',1.05,0,.34)
// Floorboards, packed trunks and rafters in the loft
for(let i of [-1,1]){
 let crate=group(attic,2.68,0,i*1.55,.32,'reels')
 box(crate,wood,0,.63,0,1.45,1.26,1.28)
 for(let j of [-1,1])box(crate,oak,j*.58,.63,0,.13,1.34,1.35)
 sign(crate,'reels',0,.67,.67,i<0?'FILM':'SPARES',1.04)
}
const D=state.done,N=state.notes
if(!state.v8){
 if(D.final)state.dusk=true
 for(const id of Object.keys(state.pieces))if(!D[id])delete state.pieces[id]
 state.v8=true
}
state.valves??=D.pipes?pressure.slice():[0,0]
state.flipped??=!!D.film
state.dusk??=false
// Carry completed milestones forward. Rebuild their physical evidence for the new route.
if(!state.linked){
 for(const [id,v] of Object.entries({mail:delivery,photos:album,music:melody,train:routeOrder,drawers:drawersOpen,film:weave})){
  if(D[id])state.pieces[id]=v.slice()
  else delete state.pieces[id]
 }
 state.valves=D.pipes?pressure.slice():[0,0]
 if(!D.final){delete state.pieces.final;state.dusk=false}
 if(!state.delivered)state.delivery=[]
 state.linked=true
}
const clues={
 atlas:['Painted peaks','Two mountains, one shadow. Grandpa used to say you could see the day before yesterday from the ridge.'],
 letters:['Returned letters','Seven copies of the same postcard. Each has a different stamp and exactly the same crease.'],
 reels:['Projector service sheet','The three columns follow the three rows of the desk from top to bottom. The open drawer in each row picks which roller comes first. Left means upper, right means lower. Finish each pair before crossing. The arrow on the hub points to the starting height.'],
 bird:['Mica, the postal finch',D=>D.calendar?'“Lunch is at one,” says Mica. “I read the card on the way over. It says to bring me.”':D.mail?'“You got it open. Go on in, I’ll come with you. I know where everything is. I look through the letterbox.”':'“Number seventeen? Funny. My route book says I made you a delivery every Thursday for seven years. How come I don’t remember your face?”<br><br>“The numbers for the postbox are on the back of the house. Walk round and look. You read them by the house number, the way a postman does.”'],
 rear:['Four tiles','Set into the back wall, where only the family and the postman would ever look.<div class="score9">2 4 1 3</div>'],
 address:['17 Wren Lane','The first digit tells the postman which tile to start on, counting from the left. An odd last digit sends him left, an even one right. The tiles loop like a clock.'],
 window:['The tower','Every other rooftop has a weather vane. The tower has a great brass ear. Grandpa said it listened for names.'],
 recipe:['Recipe card','Blue inlet: what has feathers but no string?<br>Brass outlet: where did the finch build its home?<br>Use their places in the family album, counting from one.<br><br><i>Grandpa hummed the postal code between two whistles. Inlet first, outlet last. The lid tells you how to play the whole tune.</i>'],
 quilt:['The conductor’s ticket','The second note of the finished lullaby marks Pine’s stop number. The fourth note marks Hill’s. Start counts as one. Every station once, Home last. The Pier is halfway. Short cuts run at a slant between some stations. Not every train takes them.'],
 chair:['A slipped photograph','“We stamped the wing with the first number that opened the postbox. That is its place on the wall. The egg and kite are two places apart, with the egg earlier. The nest came after the kite.”'],
 frame:['Planetarium ticket','On the solstice the sun passes through the study mirror. Grandpa always covered it with a cloth when the postman came.'],
 shelf:['Maintenance log','“The tower keeps one day in reserve. If we ever lose a day, pull the emergency brake. Never wind it back twice.”'],
 clock:['The hall clock','The minute hand is sewn to the dial with a strand of red thread. A tag reads “Workshop release inside the attic projector.”'],
 lectern:['The register',D=>D.register?'Every name in Bellweather, crossed out in Grandpa’s hand. One line is fresh.<br><br><i>Pip. Returned this morning.</i>':'A great book, chained to the lectern and clasped shut.<br><br>A brass tag hangs from the clasp. <i>“The book opens only for its keeper. The keeper carries every name in town, door to door, every Thursday.”</i>'],
 timetable:['Evening local timetable','A pencilled card tucked behind the dial.<div class="ticket9"><span><b>Departs Start</b><br>'+timetable.start[0]+':'+String(timetable.start[1]).padStart(2,'0')+'</span><span><b>Between stops</b><br>'+timetable.gap+' minutes</span><span><b>The bridge</b><br>'+timetable.bridge+' minutes past the Barn</span></div><i>“Set the tower to the minute we lost the bridge, and pull the chain.”</i>'],
 chart:['Bell-ringer’s chart','Each bell sounds a letter. Ring a name from left to right.<div class="ticket9">'+bellFaces.map((f,i)=>'<span>'+glyph(f)+' '+bellLetters[i]+'</span>').join('')+'</div>'],
 ledger:['Grandpa’s ledger','The drawers only open in the right order. The last entry gives it, but in invisible ink. Light from the standing mirror would bring it out.'],
 pal:['Mica',()=>unfinished(state.room)?remarks[goal()]:'“We are done in here. Somewhere there is a door with the light on.”'],
 ...J.clues,...J.stories
}
// Story pages solve nothing and are worth finding anyway.
// Part one ends at the bridge with eight pages. The rest only count once it is over.
const stories=['letters','atlas','window','shelf','frame',...Object.keys(J.stories)],partOne=8
const pageSet=()=>D.name?stories:stories.slice(0,partOne),pages=(set=pageSet())=>set.filter(id=>N[id]).length
// The first eight are the ones Pip wrote. Knowing that takes the ending and all eight.
const lastPage=()=>pages(stories.slice(0,partOne))===partOne?'You put the eight pages in order on the kitchen table. On the back of the last one, in your own handwriting: <i>Dear Pip, you can stop writing now.</i>':''
const games={
 mail:['Postbox','Trace the tiles from the house number.','1 2 3 4',delivery.join(''),'House key','A key drops out with a note. “Pip, I left the door unlocked. If it’s locked again, it’s still Thursday.”'],
 photos:['Family album','Arrange the frames using the slipped photo and the postbox.','Kite Egg Nest Wing',album.join(''),'Reel','A film reel slips from the last frame. On the tin, “For the child in the empty chair.”'],
 pipes:['Kitchen cistern','Connect all pipes. Set both pressure dials using the recipe card.',null,null,'Winder','The water lifts a little brass winder out of the drain. The kettle rattles on the stove.'],
 music:['Bedtime song','Wind the box. Read the lid before playing.','1 2 3 4 5',melody.join(''),'Prism','The lid lifts. A glass prism splits the light into seven little rainbows.'],
 train:['The pocket line','Match the pillow ticket to the lullaby. Tap the previous stop to reverse.','Hill Mill Pier Orchard','12320','Bulb','The engine rolls into its depot. A projector bulb rests in the coal car.'],
 light:['Sun relay','Tap the diamond to split the beam. Follow the first five stops with the lower ray. Light every facet and both receivers.',null,null,null,'Ink shines through. “Open one per row. Pull three in the order the return train meets its stamped stations, working down the desk. A wrong pull shuts them all.”'],
 drawers:['Secret drawers','Pull three drawers in the right order. Read the illuminated ledger.','Hour Wren Tide','2110','Belt','A leather drive belt. Beside it, a receipt for seven years of clock repairs, all dated today.'],
 film:['Attic projector','Orient the left reel and thread the rollers. Check the service sheet on the crates.','1 2 3 4','0000',null,'The film flickers. Grandpa pulls a lever beneath the hall clock. “The houses stand where the stations stood. At dusk, count from Start. At dawn, count from Home along the return route. Light only the four numbered stops in each frame. Count the departure as one.”'],
 dial:['Tower clock','Set the hands to the minute the day was lost, then pull the chain.',null,null,null,'The pendulum catches and the tower starts to tick.'],
 register:['Tower bells','Ring the keeper’s name. The chart on the wall gives each bell its letter.',null,bellOrder.join(''),null,'The book falls open at a page that was not there before.'],
 final:['Bellweather','Light the four stops the film shows, first at dusk, then at dawn. A roof switches itself and the ones beside it, never diagonals.',null,null,null,'The last train whistles. A cylinder begins to play.'],
 ...J.games
}
// Said once a puzzle is done, beside what it gave: how the clues lead to the answer.
const whys={
 mail:'The 1 in 17 starts at the first tile. The 7 is odd, so read to the left: 2, 3, 1, 4.',
 photos:'The box opened with a 2, so Wing hangs second. Egg and Kite go either side of it, and Nest comes last.',
 pipes:'Feathers without string is the Wing, picture 2. The finch’s home is the Nest, picture 4.',
 music:'2, then the postal code 2 3 1 4, then 4. Played backwards: '+melody.map(n=>n+1).join(' ')+'.',
 train:'The lullaby makes Hill third and Pine fourth. The Pier is halfway, fifth of nine.',
 light:'The lower ray calls at Start, Well, Hill, Pine and Pier, like the train.',
 drawers:'Going home the train meets Mill, Pier and Hill. Their stamps are sun, star and moon.',
 film:'The open drawers go right, left, right. So the film starts low, high, low.',
 final:'Dusk counts from Start: Well, Hill, Pier, Mill. Dawn counts from Home: Barn, Mill, Pier, Hill.',
 register:'Mica brings the post every Thursday. The chart turns the name into circle, diamond, square and star.',
 dial:'5:50, seven stops of ten minutes to the Barn, and five more to the bridge.',
 ...J.whys
}
const needs={music:['Winder'],light:['Prism'],film:['Reel','Bulb','Belt']}
// What has to be done before a puzzle will start, and what it says until then.
const waits={dial:[['register'],'The hands are locked fast. The register comes first.'],drawers:[['light']],...J.waits},early=id=>!!waits[id]?.[0].some(k=>!D[k])
// Keep discoveries in older saves consistent with the revised mechanisms.
const finds={light:'Illuminated ledger',film:'Dusk and dawn film'}
for(const id of Object.keys(N)){
 if(Object.hasOwn(games,id)&&D[id])N[id]=[finds[id]||games[id][0],games[id][5]]
 else if(Object.hasOwn(clues,id))N[id]=clues[id].map(v=>typeof v==='function'?v(D):v)
 else delete N[id]
}
// Two clues and the answer. Where to find each piece of evidence is the step before these.
const tips={
 mail:['The tiles behind the house give the digits. The house number says how to read them.','Start at the first tile. Step left and wrap around to the far end.','Press '+delivery.map(n=>n+1).join(', ')+'.'],
 photos:['Which number opened the postbox first? That is Wing’s place on the wall.','Wing is second. Egg and Kite are two places apart, so only one pair of frames is left for them.','Egg, Wing, Kite, Nest. Tap two frames to swap.'],
 pipes:['Both riddles on the recipe card are pictures in the hall. What counts is their place in the row.','Feathers without string is the Wing. The finch’s home is the Nest. Their places set the two dials.','Most of the pipe is sound. Turn the joints the water has not reached until it snakes down column one, up two, down three, up four and down five. Set left to 2 and right to 4.'],
 music:['The tune is the postal code with one whistle before it and one after. The whistles are the two dials on the sink.','Put the four postbox digits between the inlet and outlet numbers. The lid says to play them backwards.','Wind the box and play '+melody.map(n=>n+1).join(', ')+'.'],
 train:['Every note of the lullaby is a number. The ticket uses two of them as stop numbers.','The lullaby makes Hill the third stop and Pine the fourth. The Pier is fifth.','Go down twice, right, up twice, right, down twice.'],
 light:['Each facet is a station, laid out like the railway. Compare them with the line.','Split at Start. Send one ray straight across. The lower ray follows the first five stops before turning east.','From reset tap each facet in reading order 1, 1, 0 / 2, 2, 0 / 2, 0, 0 times.'],
 drawers:['The ledger wants the stamped stations in the order a train meets them on the way home.','Follow the line backwards from the last stop: Mill, Pier, then Hill. Each has a stamp, and so does each drawer.','Sun, star, moon. Pull upper right, then middle left, then lower right.'],
 film:['The drawers you opened in the study are the guide. Look at which side each one is on.','Read the drawer sides from top to bottom. Right starts a column low. Left starts high.','Point the left arrow down. Thread lower left, upper left, upper middle, lower middle, lower right, upper right. Press PLAY.'],
 dial:['Read the timetable beside the dial, then count the stops on the line.','The Barn is the eighth stop. Count from Start to the Barn, then add the minutes to the bridge.','Set '+lostTime[0]+':'+String(lostTime[1]).padStart(2,'0')+'. Turn the hour knob '+lostTime[0]+' times and the minute knob '+lostTime[1]/5+' time'+(lostTime[1]/5===1?'':'s')+', then pull the chain.'],
 register:['Read the register on the lectern, then the chart on the wall.','The keeper delivers the post every Thursday. You met them in the garden.','Mica. Ring the circle, the diamond, the square and the star.'],
 final:['The film gives four numbers. Each roof shows its own.','At dusk light Well, Hill, Pier and Mill. At dawn Barn takes the place of Well. From a dark town it takes three presses each time.','From a dark town press the roofs marked 3, 8 and 9. Do the same at dawn, when the numbers have changed places.'],
 secret:['The music box tells you which journeys matter. Look at the spaces between stops.','Number the eight moves starting at 1. For each note, find that move and turn its compass direction into a postbox key.',[...secretCode].map(n=>['West','North','East','South'][n]).join(', ')+'. Press '+[...secretCode].map(n=>+n+1).join(', ')+'.'],
 ...J.tips
}
const chapterOne=['mail','photos','pipes','music','train','light','drawers','film','final']
const chapters=[
 {name:'Chapter I',title:'A Letter for Nobody',list:chapterOne},{name:'Interlude',title:'The Register',list:['register','dial']},
 ...J.chapters
]
const chapter=()=>chapters.find(c=>c.list.some(k=>!D[k]))||chapters.at(-1),finished=()=>J.ids.every(k=>D[k])
// What the chapter is about. Where to look next is only shown when asked for.
const quests={register:'Open the keeper’s register',dial:'Set the tower going',...J.quests}
const quest=()=>finished()?'The town has its days back':quests[goal()]||(!D.enter?'Find a way inside':!D.film?'Learn what Grandpa left behind':'Find the day the town lost')
const goal=()=>D.dial?J.ids.find(k=>!D[k])||J.ids.at(-1):D.final?(D.register?'dial':'register'):!D.mail?'mail':!D.photos?'photos':!D.pipes?'pipes':!D.music?'music':!D.train?'train':!D.light?'light':!D.drawers?'drawers':!D.film?'film':'final'
const locations={mail:0,photos:1,pipes:3,music:5,train:2,light:4,drawers:4,film:6,final:7,register:8,dial:8,...J.locations}
// On a phone, a paper beside a whole room leaves space for the turn buttons under it.
const asking=()=>document.body.classList.toggle('asking',!aside.hidden&&!view&&!focus)
// The paper beside whatever is being looked at. Links are quiet buttons under the words.
function sheet(title,body='',links=[]){
 aside.hidden=!title;asking()
 if(title){
  // A blank line is a lot of paper beside a puzzle.
  aside.innerHTML='<h2>'+title+'</h2><div class="words">'+body.replaceAll('<br><br>','<span class="gap"></span>')+'</div>'
  for(const [name,fn] of links){const b=document.createElement('button');b.textContent=name;b.onclick=fn;(aside.querySelector('.ways')||aside).append(b)}
  aside.scrollTop=0;settleIn(aside)
 }
 lay()
}
// Keep a clue or a story page, and lay it beside the thing it was found on.
function write(id,title,body){
 if(typeof body==='function')body=body(D)
 const story=stories.includes(id),fresh=!N[id]
 N[id]=[title,body];save();if(fresh){progressed();kept()}
 updateProgress()
 if(!story)return sheet(title,body+(fresh?'<small class="kept">Kept in your clue book.</small>':''))
 const all=fresh&&pages()===pageSet().length,n=stories.indexOf(id)
 sheet(titled('Story page '+(n+1)+' of '+pageSet().length,title),body+(fresh&&D.name&&n<partOne&&lastPage()?'<br><br>'+lastPage():'')+(all?'<br><br><b>Every page found.</b> They tell one story if you read them in order.':''),[['Story pages',storyPages]])
}
const kept=()=>$('#notes').animate?.([{scale:'1',boxShadow:'0 0 0 0 #ffd477'},{scale:'1.13',boxShadow:'0 0 0 4px #ffd477'},{scale:'1',boxShadow:'0 0 0 7px transparent'}],950)
// People and things with nothing to keep answer on the spot. The camera stays where it is.
// A line that helps with a puzzle can be spoken too, if its chapter lists it in `said`. It is kept as well.
const speaks=id=>id in clues&&!games[id]&&(J.said.includes(id)||!useful[id]&&!stories.includes(id))
function speak(id){
 const text=useful[id]?learn(id):wordsOf(id)
 say(text,Math.max(3600,1500+text.length*58),targets[id][0])
}
const wordsOf=id=>{const line=clues[id][1];return typeof line==='function'?line(D):line}
// Keep a clue. If its puzzle is open, it is written on the card there and then.
function learn(id){
 const text=wordsOf(id)
 if(!N[id]){progressed();kept()}
 N[id]=[clues[id][0],text];save();updateProgress();if(view&&!D[view])bench(id)
 return text
}
// An open puzzle keeps its instruction and every clue found for it at hand. `fresh` is the one found just now.
let tallest=0,spare=0
function bench(fresh){
 const id=view,all=links[id]||[],missing=all.filter(i=>!D[i]&&!N[i]),n=missing.length,rows=missing.map(i=>foundAt[i]??locations[i]),near=rows.filter(r=>r===state.room).length,open=state.folded!==id
  ,nearby=wild(state.room)?' close by':' in this room'
 const card=shown=>sheet('<button class="fold" aria-expanded="'+open+'">'+games[id][0]+'</button>',!open?'':'<div class="instruction">'+games[id][1]
  +(n?'<div class="missing10">'+['','One clue','Two clues','Three clues','Four clues','Five clues'][n]+' still to find'+(near===n?nearby:near?', '+(near>1?near:'one')+' of them'+nearby:rows.every(r=>r===rows[0])?'. Try '+theRoom(rows[0]):' in other places')+'.</div>':'')+'</div>'
  +helpList(id)+shown.map(evidence).join(''),open&&state.help?.[id]?helpMore(id):[])
 // The paper is as tall as all the clues need from the start, so that finding one moves nothing in the scene.
 tallest=0;if(!fresh)spare=0
 if(open&&n){card(all);tallest=aside.offsetHeight}
 const found=all.filter(i=>!missing.includes(i));card(found)
 aside.querySelector('.fold').onclick=fold
 const at=open?found.indexOf(fresh):-1;if(at>=0){const news=aside.querySelectorAll('.fact10')[at];news.classList.add('new10');reveal(news)}
}
// On a small screen the newest thing can start below the edge of the paper.
function reveal(o){
 const a=o?.getBoundingClientRect(),b=aside.getBoundingClientRect()
 if(a?.bottom>b.bottom-14)aside.scrollTop+=a.top-b.top-16
}
function fold(){state.folded=state.folded===view?'':view;save();bench()}
function intro(){panel('A Letter for Nobody','<i>Dear Pip,<br>I’ve left the front door unlocked. Come home before the last train leaves. And whatever happens, keep my clock running.<br><br>Grandpa</i><br><br>Grandpa died seven years ago. This postcard was stamped this morning.',[[state.started?'Close':'Explore the garden',()=>{if(state.started)return;state.started=true;save();closeBoard();say(coarse?'Tap the ground, or push the ring, to walk. Drag to look around.':'Walk with W A S D or a tap on the ground. Drag to look around.',7500)} ]],[],'tale')}
// The hidden compartment uses the original catches without rewriting the house code.
state.delivery??=[]
function postInput(){return D.final?state.delivery:(state.pieces.mail||[])}
function secretActive(){return D.final&&view==='mail'&&!state.delivered}
function secretReply(){
 panel('The eighth postcard','<i>Pip, I remember every Thursday. I had to pretend I didn’t know you. The clock forgets everyone it hears named aloud.</i><br><br>Behind the stamp is a tiny blue feather. Mica has been writing with your pen.<br><br><b>Secret found: the keeper of names.</b>',[['Keep exploring',closeBoard]],[],'tale')
}
function secretLetter(){
 if(state.delivered)return secretReply()
 const tune=melody,ticket=lineMap()
 const text='<i>“Pip, the postbox has a second lock. Let each note choose a journey between two stops. Send me the way the engine moved.”</i><div class="score9">'+tune.map(n=>n+1).join(' ')+'</div>'+ticket+'<small>Postal compass</small><div class="rose9">↑ 2<br>1 ← &nbsp; + &nbsp; → 3<br>↓ 4</div>'
 const title=titled('An extra','The seventh delivery')
 panel(title,text,[[view==='mail'?'Continue':'Try the postbox',()=>{
  if(view==='mail')return
  go(0);focusOn('mail');view='mail';updateMode();sheet(title,text)
 }],['Close']])
}
function enterSecret(key){
 if(!/^tile[0-3]$/.test(key))return say('Read the seventh delivery in your clue book.')
 const a=state.delivery
 if(a.length>=6)a.length=0
 pressed=Number(key.slice(4));pressView='mail';pressTime=performance.now()
 a.push(pressed);tone(310+pressed*19);say('')
 if(a.length===6){
  if(a.join('')===secretCode){state.delivered=true;chime();setTimeout(()=>{if(dlg.open)dlg.close();closeBoard();secretReply()},480)}
  else reject('No reply. Take a number back or start again.')
 }
 syncPhysical();dirty=true;save()
}
const recording=[
 ['The missing day','“Pip, that evening the storm took the bridge with your train still on it. I turned the tower back one day. You were safe. But the town has been waking up on that same morning ever since.”','Listen closer'],
 ['The second voice','Your own voice comes through the static. “Grandpa, let them have tomorrow. Take me out of the clock’s register. As long as one person remembers me, I can find my way back.”','Turn the cylinder']
]
const replay=()=>tell(recording.map(([title,words,button],i)=>[title,words,i?'Stop the cylinder':button]))
function finish(){tell([...recording,
 ['Chapter I complete','A fresh postcard slides out of the model post office. It is in your handwriting.<br><br><i>Dear Pip, this is the seventh time you’ve come home. This time, ask Mica who keeps sending the letters.</i><br><br>On the far side of town the post office lights up.']
],null,[['Climb the clock tower',()=>{closeBoard();travel(8)}],[state.delivered?'Read the secret reply':'Read the seventh delivery',secretLetter],['Keep exploring',closeBoard]])}
const targets={
 mail:[mail,0,1.68,0,.46,.23,2.8],bird:[bird,0,.76,0,.56,.19,2.6],rear:[house,0,2,-1.72,pi,.12,3.4],
 address:[house,0,2.55,1.75,.08,.12,3.4],photos:[photos,0,0,0,1.47,.11,6.6],
 clock:[clock,0,-.4,0,.23,.08,3.3],chair:[chair,0,1,0,-.38,.45,3.5],
 pipes:[sink,0,1.3,0,.66,.48,4.7],recipe:[stove,0,1.65,0,1.36,.46,3.6],
 quilt:[bed,0,1.45,-1.32,.35,.97,3.8],music:[chest,0,.64,0,.68,.58,3],
 film:[projector,0,.96,0,.56,.22,3.6],reels:[attic,2.68,.7,1.55,.38,.27,2.8],
 final:[town,0,.9,0,.68,.53,5.6],light:[mirror,0,1.74,0,.76,.23,3.8],
 drawers:[desk,0,.94,.4,1.67,.58,4.9],train:[train,0,.28,0,.38,1,4.8],
 shelf:[shelf,0,1.9,0,.15,.15,4.3],window:[win,0,0,0,1.42,.1,3.8],frame:[frame,0,0,0,1.5,.08,2.6]
}
const objectiveText={dial:'Restart the tower clock',register:'Open the register',mail:'Open the postbox',photos:'Restore the family album',pipes:'Fix the sink',music:'Wind the music box',train:'Run the railway',light:'Aim the mirror',drawers:'Unlock the desk',film:'Repair the projector',final:'Light the model town',...J.objectives}
const related={...J.related,dial:'timetable',register:'lectern',mail:'rear',photos:'chair',pipes:'recipe',music:'recipe',train:'quilt',drawers:'light',film:'reels'}
const tracker=$('#tracker'),entitle=i=>{$('#here span').textContent=i===undefined?'Bellweather':rooms[i]};$('#here').onclick=townMap
const lookFor={address:'Read the house number',rear:'Look behind the house',chair:'Check the armchair',recipe:'Check the stove',quilt:'Look under the pillow',reels:'Check the film crates',lectern:'Read the register',timetable:'Read the timetable',...J.lookFor}
// The one thing to do next: an unread clue first, then the puzzle it belongs to.
function aim(){
 const id=goal()
 if(id==='mail'&&N.rear&&!N.address)return 'address'
 const k=related[id]
 return k&&!N[k]&&!D[k]&&lookFor[k]?k:id
}
function nextStep(){
 if(D.mail&&!D.enter)return ['Unlock the front door',0]
 if(finished())return ['Walk through the town',state.room]
 const id=aim(),room=id===goal()?locations[id]:foundAt[id]
 if(room===8&&state.room!==8&&D.final&&!D.dial)return ['Climb the clock tower',state.room===7?8:7]
 return [lookFor[id]||objectiveText[id],room]
}
// Guidance is given once for each step, when the player asks for it.
const stepKey=()=>D.mail&&!D.enter?'enter':aim(),guided=()=>state.nudge===stepKey()&&!finished()
let stuckFor=0,nudged=false
function progressed(){stuckFor=0;document.body.classList.remove('stuck')}
// A hint comes one step at a time, on the card beside the puzzle: what to do, where, a clue, another, the answer.
const helpNames=['To do','Where','Clue','Clue','Answer'],helpAsks=['','Where is that?','Give me a clue','Another clue','Show the answer']
const helpWith=()=>D.final&&view==='mail'?'secret':view&&!D[view]?view:focus&&games[focus.id]&&!D[focus.id]&&!focus.id.startsWith('mail')?focus.id:stepKey()==='enter'?'enter':goal()
function helpSteps(id){
 if(id==='enter')return ['Get into the house.','You have the key. Tap the front door.']
 const [title,room]=nextStep(),what=objectiveText[id]||'Answer the seventh delivery'
 return [what+'.',(title===what?'':title+' first. ')+(room===(wild(room)&&wild(state.room)?world.room(pip.at.x,pip.at.z,state.room):state.room)?wild(room)?'It is close by, under the brass pin. Look round for it.':'It is in this room, under the brass pin.':'Go to '+theRoom(room)+'. The brass sign shows which way.')+(wild(state.room)?'':eyes?' If you cannot see it, look round.':' If you cannot see it, turn the room.'),...tips[id]]
}
// Inside the puzzle, what and where are already clear.
const helpFrom=id=>id===view||id==='secret'?2:0
function helpList(id){
 const from=helpFrom(id),shown=helpSteps(id).slice(from,state.help?.[id]||0)
 return shown.length?'<ol class="help">'+shown.map((t,i)=>'<li><b>'+helpNames[from+i]+'</b> '+t+'</li>').join('')+'</ol><div class="ways"></div>':''
}
function helpMore(id){
 const all=helpSteps(id),n=Math.max(helpFrom(id),state.help?.[id]||0)
 return n<all.length?[[helpAsks[n]||'Give me a hint',()=>ask(id)]]:[]
}
function ask(id,upTo){
 const all=helpSteps(id);state.help??={}
 state.help[id]=Math.min(all.length,upTo||Math.max(helpFrom(id),state.help[id]||0)+1)
 if(state.help[id]>1){state.hints=(state.hints||0)+1;if(id!=='secret')state.nudge=stepKey()}
 progressed();save();updateProgress();showHelp(id)
 reveal(aside.querySelector('.help li:last-child'))
}
function showHelp(id){
 if(id===view){state.folded='';return bench()}
 sheet(games[id]?.[0]||(id==='enter'?'Front door':'The seventh delivery'),helpList(id),[...helpMore(id),...((D.dial||wild(state.room))&&state.help?.[id]>1&&nextStep()[1]!==state.room?[['Town map',townMap]]:[]),['Close',()=>sheet('')]])
}
function nudge(){closeBoard();const id=helpWith();ask(id,Math.max(2,state.help?.[id]||0))}
function updateProgress(){
 const {name:part,list}=chapter(),count=list.filter(k=>D[k]).length,[title,i]=nextStep(),help=guided()
 // In town, the place is named as long as Pip is somewhere else.
 const far=locations[goal()],whereTo=help?rooms[i]:!finished()&&far!==state.room&&info(far)?rooms[far]:''
 tracker.innerHTML='<span class="pips" aria-hidden="true">'+list.map(k=>'<i'+(D[k]?' class="on"':'')+'></i>').join('')+'</span><span class="next"><strong>'+(help?title:quest())+'</strong>'+(whereTo?'<small>'+whereTo+'</small>':'')+'</span><svg viewBox="0 0 24 24"><path d="m8 5 7 7-7 7"/></svg>'
 $('#brand').textContent=finished()?'Epilogue':part
 // Each place has its own sky once the town has its days back.
 updateSky()
 document.body.classList.toggle('marks',!!state.marks)
 tracker.title='Progress';tracker.setAttribute('aria-label',part+', '+count+' of '+list.length+' done. '+(help?title:quest())+(whereTo?'. '+whereTo:''))
}
// The round window looks out on the same sky.
let overhead
function updateSky(at_once){
 const place=info()?.sky,sky=(typeof place==='function'?place(D):place)||(D.name?J.sky(D)||'morning':state.room===12?'storm':state.dusk?'dusk':'')
 for(const name of ['morning','storm','dusk','low','evening','spare','night'])document.body.classList.toggle(name,sky===name)
 overhead=sky
 world.weather(sky,at_once)
}
function prize(id){
 const item=games[id][4]
 if(item)return [item,kit[item][0]]
 return {register:['The register is open'],dial:['The clock is going'],light:['Illuminated ledger','It says something about the desk drawers'],film:['The workshop is open','Go through the wall clock in the hall'],final:['Grandpa’s recording'],...J.prizes}[id]
}
// What was hidden comes up out of the thing you mended, waits to be looked at, then drops into the bag.
const gift=$('#gift'),along=(x,y,s,o=1)=>({transform:'translate('+Math.round(x)+'px,'+Math.round(y)+'px) scale('+s+')',opacity:o})
function award(item,from){
 const slot=slots[carrying().indexOf(item)],pulse=()=>slot?.animate?.([{transform:'scale(1.3)',background:'#be8234'},{transform:'scale(1)'}],750)
 if(reduce||!from||!gift.animate||!slot)return pulse()
 const to=slot.getBoundingClientRect(),x=Math.max(70,Math.min(w-70,from[0])),y=Math.max(150,Math.min(h-190,from[1])),time=1900
 gift.innerHTML=icon(item);gift.hidden=false
 slot.animate([{opacity:0},{opacity:0}],time-60)
 gift.animate([{...along(x,y+16,.2,0),easing:'cubic-bezier(.2,1.5,.4,1)'},{...along(x,y-44,1.2),offset:.2},{...along(x,y-50,1.2),offset:.68,easing:'cubic-bezier(.6,0,.9,.5)'},along(to.x+to.width/2,to.y+to.height/2,.5)],time)
  .onfinish=()=>{gift.hidden=true;pulse();tone(784,.12,0,.05)}
}
function reward(id){
 const [title,where='']=prize(id),item=games[id][4]
 return '<div class="prize">'+(item?icon(item):picture(id))+'<div><strong>'+title+'</strong><small>'+where+'</small></div></div>'
}
tracker.onclick=()=>{
 const {name,title,list}=chapter(),done=list.filter(k=>D[k]),now=guided()?nextStep():null
 const row=(what,note='')=>'<div class="row"><span>'+what+'</span><small>'+note+'</small></div>'
 panel(titled(name,title),(now?now[0]+'. '+rooms[now[1]]:quest())+'.<div class="table">'
  +done.map(k=>row(games[k][0],prize(k)[0])).join('')
  +(done.length<list.length?row('Still to do',list.length-done.length):'')
  +row('Story pages',pages()+' of '+pageSet().length)
  +chapters.slice(0,chapters.indexOf(chapter())).map(c=>row(c.name+', '+c.title,'Finished')).join('')+'</div>',
  [['Close'],...(finished()?[['Read the ending again',theEnd]]:now?[]:[['Show me where to look',nudge]]),...(D.final?[['Hear Grandpa’s recording again',replay]]:[])])
}
function updateMode(keep){
 cameraMoving()
 document.body?.classList?.toggle('working',!!view)
 if(!view){cursorKey='';$('#cursor').hidden=true}
 document.body?.classList?.toggle('focused',!!focus)
 $('#undo').hidden=!view
 bag()
 syncPhysical()
 const close=!!focus||!!view
 if(header.hidden&&!close)settleIn(header)
 header.hidden=close;back.hidden=!close;tracker.hidden=close
 if(!view&&keep!==true)sheet('');else{asking();lay()}
 $('#destinations').hidden=close
 updateProgress()
}
// Everything a puzzle needs before its parts will move.
const ready=id=>games[id]&&!D[id]&&!early(id)&&!(needs[id]||[]).some(k=>!held(k))
// One tap does the whole thing: move in, then open the puzzle or read the clue.
function approach(id,seen){
 // Out of doors a thing belongs to the place it stands in, also for somebody who reaches it from outside.
 const at=wild(state.room)?site(id):undefined
 if(at!==undefined&&at!==state.room){if(barred(at)){const why=refusal(at);return why&&say(why)}nowIn(at);if(dlg.open)return}
 if(id==='music'&&D.music)lullaby()
 if(id==='register'&&D.register)peal()
 here()?.touch?.(id)
 if(id!=='pal'&&targets[id])glance={at:targets[id][0].getWorldPosition(new V),until:performance.now()+2400}
 if(speaks(id))return speak(id)
 if(id==='bird'&&!state.started)return intro()
 focusOn(id,seen)
 if(D.final&&(id==='mail'||id==='bird'&&!D.calendar))return secretLetter()
 if(ready(id))return start(id)
 read(id)
}
// Stepping back must not hide what was just being looked at, so the room comes round as well. What was tapped could be seen already.
function comeRound(yaw){if(cos(yaw-angle)<-.05)angle+=Math.round(Math.atan2(sin(yaw-angle),cos(yaw-angle))/(pi/2))*pi/2}
function focusOn(id,seen){
 view='';moving.length=0
 const [object,x,y,z,yaw,tilt,width]=id==='film'&&D.film?[filmGlow,0,0,0,pi/2,.06,4.35]:targets[id]
 focus={id,at:object.localToWorld(new V(x,y,z)),yaw,tilt,width};if(!seen)comeRound(yaw)
 zoom=1;dirty=true;hover.hidden=true;tone(280,.12);say('');calm=performance.now()+450
 updateMode()
}
// What the paper says about something that is not a puzzle ready to be worked.
function read(id,fresh){
 if(!games[id])return id in clues&&write(id,...clues[id])
 if(D[id])return sheet(games[id][0],(fresh?reward(id):'')+'<p>'+outcome(id)+'</p>'+proof(id)+(whys[id]?'<p class="why">'+whys[id]+'</p>':''),fresh?[['Close',()=>sheet('')]]:id==='final'?[['Hear the recording again',finish]]:J.scenes[id]||endings[id]?[['Read it again',()=>ending(id)[1]()]]:[])
 if(id==='drawers')return write('ledger',...clues.ledger)
 if(early(id)){const why=waits[id][1];return sheet(games[id][0],typeof why==='function'?why(D):why)}
 const missing=needs[id].filter(k=>!held(k)).map(k=>'the '+k.toLowerCase())
 sheet(games[id][0],'Something is missing. It needs '+(missing.length>1?missing.slice(0,-1).join(', ')+' and '+missing.at(-1):missing[0])+'.')
}
// Whatever is being carried goes back where it came from.
function letGo(){drag=null;if(grip){grip.over=-1;grip.stops=null;grip.how={...grip.how,places:null};drop()}}
// Until then a tap beside a close-up leaves it open.
let calm=0
function closeBoard(keep){letGo();view='';focus=null;dirty=true;zoom=1;moving.length=0;say('');updateMode(keep)}
$('#undo').onclick=resetMechanism;back.onclick=closeBoard
// Out of doors zooming moves the camera nearer to Pip or further away.
let closeness=1
const zoomed=()=>(eyes||wild(state.room))&&!view&&!focus?closeness:zoom
function setZoom(value){
 if((eyes||wild(state.room))&&!view&&!focus){closeness=Math.max(eyes?.8:.43,Math.min(2.1,value));dirty=true;return}
 // Zooming out of a close-up leaves it.
 if((view||focus)&&value<.82){fingers.clear();grown=0;return closeBoard()}
 if(view){zoom=Math.min(1,value);return}
 zoom=Math.max(.8,Math.min(focus?2.2:2.5,value));dirty=true
}
let coasting=0
canvas.onwheel=e=>{
 e.preventDefault()
 // A trackpad keeps scrolling after the fingers lift. Leaving a close-up uses up that whole gesture.
 // What counts is when the wheel turned. On a slow machine a frame can come between that and this.
 const now=e.timeStamp,near=!!(view||focus)
 if(now<coasting){coasting=Math.max(coasting,now+160);return}
 // Two fingers pinching on a trackpad arrive as a wheel with Ctrl held down, in much smaller steps.
 setZoom(zoomed()*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0014)))
 if(near&&!view&&!focus)coasting=now+400
}
// Safari has events of its own for that. One pinch leaves a close-up at most, and does nothing more.
let grown=0
canvas.addEventListener('gesturestart',e=>{e.preventDefault();grown=zoomed()})
canvas.addEventListener('gesturechange',e=>{e.preventDefault();if(!grown||fingers.size)return;const near=!!(view||focus);setZoom(grown*e.scale);if(near&&!view&&!focus)grown=0})
const fingers=new Map()
let pinch=0,pinchValue=1
function distance(){const [a,b]=[...fingers.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
// `cut` is a jump in the middle of a story. Nobody walked there, so nobody comes in by a door.
function go(i,cut){
 const from=state.room,entering=i>0&&!D.enter;if(entering){if(!D.mail)return say('Locked, and the key is not under the mat.');D.enter=true;state.items=state.items.filter(x=>x!=='House key');tone(520,.05);tone(330,.09,.09)}
 if(i===7&&!D.film)return say('The attic projector hides the release.')
 const place=info(i);if(place)raise(place.module)
 closeBoard();if(wild(i))raiseAll()
 world.show(wild(i));state.room=i;was={...D};angle=place?place.angle??.75:i?.75:.54;zones.forEach((g,j)=>g.visible=j===i||wild(i)&&wild(j))
 for(let [o,list,prop] of [[floor,[0,1,2,3,4,5,6,7,8],'floor'],[boards,[0,1,2,3,4,5,7],'floor'],[photos,[1]],[chair,[2]],[desk,[4]],[win,[2,3,4,5,7],'win'],[frame,[4]],[clock,[1,7]],[shelf,[4]],[chest,[5]],[rug,[1],'rug'],[sidePot,[2,4,8],'pots'],[cornerPot,[1,3,5],'pots']])o.visible=list.includes(i)||!!prop&&!!place?.props?.includes(prop)
 left.children[0].material=place?rooming.wear(place.paper||'board',place.wall||wood):rooming.wear(...[['wren',blue],['wren',blue],['bough',teal],['tile',0x7fb3ab],['oak',0x35594a],['night',0x6a5480],['board',wood],['board',0x6f7442],['stone',0x8d8078]][i])
 for(const p of passages)p.visible=i<8
 hung.forEach((walls,j)=>walls.forEach(g=>g.visible=j===i))
 for(const wall of [right,south,east,...linings])wall.children[0].material=left.children[0].material
 for(const m of flatWalls)m.visible=!place?.round
 // Where the evening train waits: always where Pip can get back on, and at the station once people can walk.
 if(D.dial){const at=wild(i)?i===12&&!D.name?'bridge':'start':i!==11?'':D.levers&&!D.name?'bridge':from===10||!D.levers?'barn':'';if(at)state.berth=at}
 document.body.classList.toggle('wild',wild(i));evening.park(berth());updateSky(i!==from||!wild(from));entitle(i)
 for(const wall of [left,right,south,east])wall.visible=!wild(i)
 // What lies about in a room decides where Pip can stand, so the room is put in order first.
 if(!wild(i))paintJourney((a,b)=>b,performance.now())
 if(win.visible)lookOutOf(i)
 gate.visible=i===1;list=null;arrived(cut&&wild(i)?-1:from);markDoors()
 sounds.room(i)
 bag();save();if(i){if(entering){say('The key turns, and the door swings open.');if(!state.turned)document.body.classList.add('coach')}else if(i===1&&!D.photos)say('Walk through a door, or tap it. Where the sign on it shines, something is left to do.',4600)
  else{const way='f'+from+i,words=flights[way];if(words&&!state.seen?.[way]){state.seen={...state.seen,[way]:true};say(words)}}}
 welcome(i)
}
// Some doors of the house open on a flight of stairs. That is told once.
const flights={f53:'Down the back stairs, and out beside the stove.',f35:'Up the back stairs, and out beside the bed.',f64:'Down a spiral stair behind the bookshelves.',f61:'Down the back stairs, two flights of them.',f76:'Up the back stairs, all the way to the roof.'}
// The first visit opens with a few words. They stay unread until the last page is closed.
function welcome(i){
 if(i===8&&!state.seen?.[8]){state.seen={...state.seen,8:true};save();say('Grandpa’s own way to work: a passage under the lanes, and then a great many stairs.',5200)}
 const words=info(i)?.arrive;if(words&&!state.seen?.[i])tell(words,to=>{state.seen={...state.seen,[i]:true};save();updateProgress();lead(to)})
}
// Where the last button of a story leads: a room by its number, a thing in this one by its name.
const lead=to=>typeof to==='string'?approach(to):to&&go(to)
const kit={
 'House key':['Opens the front door','mail','<circle cx="17" cy="16" r="10"/><path d="M24 23 43 42m-9-9 6-6m0 12 5-5"/>'],
 Reel:['Fits the projector in the attic','photos','<circle cx="23" cy="23" r="19"/><circle cx="23" cy="23" r="3"/><circle cx="13" cy="20" r="4"/><circle cx="29" cy="14" r="4"/><circle cx="26" cy="33" r="4"/><path d="M22 42h23"/>'],
 Winder:['Fits the music box in the bedroom','pipes','<path d="M24 22v20m-5-3h10M24 23C0 28 4 2 17 10q7 4 7 13c0-9 7-16 13-14 11 5 3 19-13 14Z"/>'],
 Prism:['Fits the mirror in the study','music','<path fill="#65c5c8" d="M4 35 23 5 44 36 20 43Z"/><path d="M23 5 20 43M4 35l23-7 17 8"/>'],
 Bulb:['Fits the projector in the attic','train','<path fill="#ffd978" d="M18 33C17 26 10 25 10 16a14 14 0 0 1 28 0c0 9-7 10-8 17Z"/><path d="M18 37h12m-10 5h8M24 31V19l-4-4m4 4 5-5"/>'],
 Belt:['Fits the projector in the attic','drawers','<ellipse cx="24" cy="23" rx="19" ry="14"/><path d="M5 23v7c0 17 38 17 38 0v-7M18 37v5m12-5v5"/>'],
 'Lost post':['Letters without a name on them','','<rect x="4" y="11" width="40" height="27" rx="2"/><path d="m5 13 19 14 19-14"/><path fill="#d8573f" d="M33 28h7v6h-7z"/>']
}
const useful={...J.useful,timetable:'Tower clock',lectern:'Tower bells',chart:'Tower bells',address:'Postbox',rear:'Postbox',recipe:'Music box',quilt:'Model railway',chair:'Family album',light:'Desk drawers',ledger:'Standing mirror',reels:'Projector',clock:'Workshop',film:'Workshop',bird:'Postbox'}
const foundAt={...J.foundAt,letters:1,atlas:2,window:3,shelf:4,frame:4,timetable:8,lectern:8,chart:8,address:0,rear:0,recipe:3,quilt:5,chair:2,light:4,ledger:4,reels:6,clock:1,film:6,bird:0}
const solves={...J.solves,timetable:'dial',lectern:'register',chart:'register',address:'mail',bird:'mail',rear:'mail',quilt:'train',recipe:'music',ledger:'light',chair:'photos',light:'drawers',reels:'film',clock:'film',film:'final'}
// Only things there are can be in the bag.
state.items=[...new Set(state.items)].filter(k=>Object.hasOwn(kit,k))
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 48 48" class="tool">'+kit[k][2]+'</svg>'
const picture=id=>'<svg aria-hidden="true" viewBox="0 0 48 48"><path d="'+motifs[id]+'"/></svg>'
const held=k=>state.items.includes(k)
// What was found and has not been used yet is still in it.
for(const [k,id] of [['House key','enter'],...Object.entries(needs).flatMap(([id,all])=>all.map(k=>[k,id]))])if(D[kit[k][1]]&&!D[id]&&!state.fitted?.[k]&&!held(k))state.items.push(k)
const acquired=()=>Object.keys(kit).filter(k=>D[kit[k][1]])
function detail(k){
 if(k==='Lost post')return lost.read()
 const [use,source]=kit[k]
 panel(titled(held(k)&&!fitted[k]?'In your bag':'Used',k),icon(k)+use+'. You found it in '+theRoom(locations[source])+'.',[['Close'],['All tools',inventory]])
}
function inventory(){
 const row=k=>[k,()=>detail(k),k==='Lost post'||held(k)&&!fitted[k]?kit[k][0]:'Used']
 const mine=carrying()
 panel('Your tools',mine.length?'Tap an empty socket and the right part goes in, or drag it there.':'Your bag is empty.',[['Close']],[...mine,...acquired().filter(k=>!mine.includes(k))].map(row))
}
function sketch(id){
 const drawings={
 rear:'M4 18h40v23H4zM4 18l20 14 20-14M4 41l14-13m12 0 14 13M9 12h30M12 7h24',
 chair:'M6 6h36v36H6zM9 29l9-12 7 9 5-5 9 8M10 34h28M28 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 quilt:'M4 12h40v7a5 5 0 0 0 0 10v7H4v-7a5 5 0 0 0 0-10ZM31 13v22M13 20h13m-13 5h10m-10 5h12',
 recipe:'M15 35V12l24-6v24M15 19l24-6M15 35a6 4 0 1 0-12 0 6 4 0 1 0 12 0M39 30a6 4 0 1 0-12 0 6 4 0 1 0 12 0',
 light:'M24 11a13 13 0 1 0 1 0ZM24 2v5m0 34v5M2 24h5m34 0h5M8 8l4 4m24 24 4 4M8 40l4-4m24-24 4-4',
 house:'M3 23 24 5l21 18M9 19v23h30V19M19 42V27h10v15M20 17h8v5h-8zM4 45h40'}
 return '<svg class="sketch" viewBox="0 0 48 48"><path d="'+(drawings[id]||drawings.house)+'"/></svg>'
}
// One page beside each mechanism, with just the evidence that can be used there.
const links={
 mail:['rear','address'],photos:['mail','chair'],pipes:['photos','recipe'],
 music:['mail','pipes','recipe'],train:['music','quilt'],light:['train'],
 drawers:['light','train'],film:['drawers','reels'],final:['film','train'],register:['lectern','chart'],dial:['timetable','train'],...J.links
}
// The line as it runs: every stop in its place, numbered in the order the train meets them.
const line9={2:'Sun',4:'Star',6:'Moon'},moon9='M15 1A11.5 11.5 0 1 0 23 15A9.5 9.5 0 0 1 15 1Z'
function lineMap(){
 const at=i=>[44+i%3*96,22+(i/3|0)*56]
 return '<svg class="line9" viewBox="0 0 280 170" role="img" aria-label="'+routeOrder.map((i,n)=>n+1+' '+trainNames[i]+(line9[i]?', '+line9[i].toLowerCase()+' stamp':'')).join('. ')+'"><path d="M'+routeOrder.map(i=>at(i).join(' ')).join('L')+'"/>'
  +trainNames.map((name,i)=>{const [x,y]=at(i);return '<circle cx="'+x+'" cy="'+y+'" r="13"/><text class="n" x="'+x+'" y="'+(y+5)+'">'+(routeOrder.indexOf(i)+1)+'</text><text x="'+x+'" y="'+(y+28)+'">'+name+'</text>'+(line9[i]?'<path class="s" transform="translate('+(x+14)+' '+(y-23)+') scale(.8)" d="'+({2:shapes.sun,4:shapes.star,6:moon9})[i]+'"/>':'')}).join('')+'</svg>'
}
// What a puzzle settled on, drawn, and the words that go with it.
function proof(id){
 const names=['Kite','Egg','Nest','Wing'],strip=a=>'<div class="marks10">'+a.map(n=>'<b>'+n+'</b>').join('')+'</div>'
 return id==='train'?lineMap():id==='mail'?strip(delivery.map(n=>n+1)):id==='photos'?strip(album.map(n=>names[n])):id==='pipes'?strip(['In '+pressure[0],'Out '+pressure[1]])
  :id==='music'?strip(melody.map(n=>n+1)):id==='drawers'?'<div class="draw10">'+Array.from({length:6},(_,i)=>'<span class="'+(drawersOpen.includes(i)?'open10':'')+'"></span>').join('')+'</div>'
  :id==='film'?strip(framesShown):D[id]?J.evidence(id):''
}
const outcome=id=>id!=='film'&&N[id]?.[1]||(games[id]?games[id][5]:wordsOf(id))
// In a list of clues the drawing is enough where there is one from the house.
const drawnOnly=['train','mail','photos','pipes','music','drawers']
// A chapter can say what an earlier answer means for one of its own puzzles.
const evidence=id=>{
 const [title,words=drawnOnly.includes(id)?'':outcome(id)]=J.recalls[view]?.[id]||[]
 return '<section class="fact10"><small>'+(title||games[id]?.[0]||clues[id][0])+'</small><div>'+proof(id)+(words?'<div>'+words+'</div>':'')+'</div></section>'
}
function notes(){
 const all=Object.keys(N).filter(id=>useful[id]).reverse()
 const ids=all.filter(id=>!D[solves[id]])
 const old=all.filter(id=>D[solves[id]])
 const row=(id,_,from)=>[N[id][0],()=>readNote(id,from===old?archive:notes),rooms[foundAt[id]]]
 const archive=()=>panel('Solved clues','',[['Close'],['Clue book',notes]],old.map(row))
 panel('Clue book',ids.length?'':'No new clues.',[['Close']],[
  ...ids.map(row),
  ...(D.final?[[state.delivered?'The secret reply':'The seventh delivery',secretLetter,state.delivered?'Letter':'An extra']]:[]),['Grandpa’s postcard',intro,'Letter'],
  ...(lost.any()?[['Mica’s lost post',lost.read,lost.note()]]:[]),
  ...(pages()?[['Story pages',storyPages,pages()+' of '+pageSet().length]]:[]),...(old.length?[['Solved clues',archive,old.length]]:[])])
}
function storyPages(){
 const all=pageSet().map((id,n)=>[id,n+1])
 panel('Story pages',all.filter(([id])=>N[id]).map(([id,n])=>'<section class="fact10"><small>'+n+'. '+N[id][0]+'</small><span>'+N[id][1]+(D.name&&n===partOne&&lastPage()?'<br><br>'+lastPage():'')+'</span></section>').join('')
  +(pages()<all.length?'<p>Letters, a newspaper, a logbook: something to read that no puzzle needs.</p>':'')+'<div class="table">'+all.filter(([id])=>!N[id]).map(([id,n])=>'<div class="row"><span>Page '+n+'</span><small>'+(barred(foundAt[id])?'Further on':rooms[foundAt[id]])+'</small></div>').join('')+'</div>',[['Close'],['Clue book',notes]])
}
// A clue leads back to the list it was picked from.
function readNote(id,from){
 const [title,body]=N[id]
 if(id==='film')return panel(title,'<p>'+outcome(id)+'</p>'+proof(id),[['Continue'],['All clues',from]])
 panel(titled(rooms[foundAt[id]],title),sketch(id)+body,[['Continue'],['All clues',from]])
}
const carrying=()=>[...state.items.filter(k=>kit[k]&&!fitted[k]),...lost.bag()?['Lost post']:[]]
function bag(){
 updateProgress()
 slots.forEach((b,i)=>{
 const k=carrying()[i];b.disabled=!k;b.title=k||'Empty slot'
 b.innerHTML=k?icon(k):'';b.setAttribute('aria-label',k||'Empty slot')
 b.classList.toggle('wanted',wants(view,k))
 b.onclick=k?()=>performance.now()-carriedAt<90?0:wants(view,k)?operate(k):detail(k):null
 })
 const n=carrying().length;$('#bag').hidden=!n;$('#inventory').setAttribute('aria-label','Tools carried: '+n)
}
$('#inventory').onclick=inventory
$('#notes').onclick=notes
const controls=()=>panel('Controls','<div class="table">'+[
 ...(coarse?[['Walk','Tap the ground, or push the ring'],['Look around','Drag'],['Look closer','Tap anything'],['Nearer or farther','Pinch'],['Step back','Tap beside it, or pinch'],['Through Pip’s eyes','The eye at the top']]:[
  ['Walk','W A S D, or tap the ground'],['Run','Shift'],['Use what is beside you','Space'],['Look closer','Tap anything'],['Look around','Drag, or Q and E'],['Nearer or farther','Scroll'],['Step back','Tap beside it, or Esc'],
  ['Through Pip’s eyes','V'],['Town map','M'],['Clue book','J'],['Tools','I'],['Show clues and puzzles','L'],['Inside a puzzle','Arrows move, Enter presses']])
].map(([a,b])=>'<div class="row"><span>'+a+'</span><small>'+b+'</small></div>').join('')+'</div>',[['Close']])
$('#menu').onclick=()=>panel(titled(chapter().name+', '+chapter().title,'The Town That Forgot'),unsaved?'Your browser is not letting the game save. Keep this tab open.':'',[['Continue']],[
 ['Chapter progress',()=>tracker.onclick()],['Clue book',notes],['Town map',townMap],
 ['See through Pip’s eyes',changeView,eyes?'On':'Off'],...(w<721?[['Sound',changeSound,muted?'Off':'On']]:[]),['Show clues and puzzles',toggleTags,state.marks?'On':'Off'],['Controls',controls],
 ['Watch the arrival again',()=>{go(0);arrival=true;depart=0;document.body.classList.toggle('arriving',true);lay()}],
 ['Start again',()=>panel('Start again?','This clears everything you have found, in every chapter.',[['Keep my progress'],['Start again',reset]])]
])
// The lamp opens the hints at the step reached so far, and a second press goes one further. The answer has its own button.
$('#hint').onclick=()=>{
 if(finished()&&!view){
  const left=pageSet().length-pages()
  return sheet('Nothing left to solve',left?(left>1?left+' story pages are':'One story page is')+' still hidden somewhere.':'You found every story page as well.',[...(left?[['Story pages',storyPages]]:[]),['Read the ending again',theEnd],['Close',()=>sheet('')]])
 }
 if(D.final&&view==='mail'&&state.delivered)return secretReply()
 const id=helpWith(),n=Math.max(helpFrom(id),state.help?.[id]||0),open=!aside.hidden&&!!aside.querySelector('.help')
 n<=helpFrom(id)||open&&n<4&&n<helpSteps(id).length?ask(id):showHelp(id)
}
const slots=Array.from({length:5},()=>{let b=document.createElement('button');b.className='slot';$('#bag').append(b);return b})
// A part can be carried out of the bag and dropped where it goes.
let carried=null,carriedAt=0
const wants=(id,k)=>!!id&&(needs[id]||[]).includes(k)&&!D[id]&&!fitted[k]
slots.forEach((b,i)=>{
 b.onpointerdown=e=>{const k=carrying()[i];if(k&&!dlg.open){carried={k,x:e.clientX,y:e.clientY};b.setPointerCapture(e.pointerId)}}
 b.onpointermove=e=>{
  if(!carried||!carried.moved&&Math.hypot(e.clientX-carried.x,e.clientY-carried.y)<9)return
  if(!carried.moved){carried.moved=true;gift.innerHTML=icon(carried.k);gift.hidden=false}
  gift.style.transform='translate('+e.clientX+'px,'+(e.clientY-(e.pointerType==='touch'?44:0))+'px)'
 }
 b.onpointercancel=()=>{carried=null;gift.hidden=true}
 b.onpointerup=e=>{
  const c=carried;carried=null;if(!c?.moved)return
  gift.hidden=true;gift.style.transform='';carriedAt=performance.now()
  const x=e.clientX,y=e.clientY-(e.pointerType==='touch'?44:0);if(e.target.ownerDocument.elementFromPoint(x,y)!==canvas)return
  const id=pointed(x,y,true),at=view||id&&real(id)
  if(c.k==='Lost post')return poke(x,y)||lost.read()
  if(c.k==='House key')return outside()&&!view&&id&&leads(id)===1?travel(1):say('It fits the front door.')
  if(!wants(at,c.k))return say(kit[c.k][0]+'.')
  if(!view)approach(at)
  if(view===at)operate(c.k)
 }
})
const pieces=state.pieces
const fitted=state.fitted??={}
if(D.final)pieces.final=dawnWindows.slice()
const fresh=id=>J.fresh[id]?.()??freshPieces(id)
// Half a puzzle left by an older version may not fit this one. It starts afresh.
for(const id in pieces)if(games[id]){
 const a=pieces[id],start=fresh(id)||[]
 if(!Array.isArray(a)||(start.length>1?a.length!==start.length:a.length<start.length)||a.some(n=>!(Number.isInteger(n)&&n>-2&&n<40)))delete pieces[id]
}
let pick=-1,pressed=-1,pressTime=-Infinity,pressView=''
function resetMechanism(){
 if(!view||(D[view]&&!secretActive()))return
 if(view==='mail'||view==='music'||view==='register'){
  const a=view==='mail'?postInput():pieces[view]
  a.pop();pressed=-1;syncPhysical();save();dirty=true;tone(215,.09);say('');return
 }
 if(view==='pipes')state.valves=[0,0]
 if(view==='film')state.flipped=false
 pieces[view]=fresh(view);pick=-1;syncPhysical();save();dirty=true;say('Reset',800)
}
function start(id){
 view=id;pick=-1;zoom=1;dirty=true
 pieces[id]??=fresh(id)
 updateMode();save();here()?.start?.(id,{tell})
 const near=J.legible[id];near&&!N[near]&&!D[id]?learn(near):bench()
 if((needs[id]||[]).some(k=>!fitted[k]))say(emptySocket,4100)
 else if(id==='final'&&state.dusk)say('Now match the second frame, dawn.')
}
const emptySocket='A part is missing. Tap the empty socket to fit it.'
function toggleLid(){
 if(!state.wound||focus?.id!=='music')return
 cameraMoving();state.lidClosed=!state.lidClosed
 dirty=true;syncPhysical();save();tone(state.lidClosed?220:440,.14)
 say(state.lidClosed?'The lid is closed. Your notes are kept.':'',1800)
}
function syncPhysical(){
 const order=pieces.photos||[0,1,2,3]
 frames.forEach(({print,pin},i)=>{
  print.material=frames[order[i]].mat
  pin.material=mats.get(view==='photos'&&pick===i||D.photos?light:navy)
 })
 showDigits(postStrip,postInput(),D.final?6:4)
 showDigits(scoreStrip,pieces.music||[],6)
 scoreStrip.visible=!!state.wound&&!state.lidClosed
 const entry=view==='mail'?postInput():pieces[view]||[]
 const undo=$('#undo')
 undo.textContent=['music','mail','register'].includes(view)?'Undo':'Reset'
 undo.disabled=!!view&&(['mail','music','register'].includes(view)&&!entry?.length)
}
function filmReady(){return state.flipped&&pieces.film?.join('')===weave.join('')}
function reject(message){if(gliding)return;feel(false);tone(124,.16);say(message,2600);void msg.offsetWidth;msg.classList.add('wrong');if(!muted&&window.navigator?.userActivation?.isActive)window.navigator.vibrate?.([12,40,12])}
// A ring where the finger landed, so every tap is seen to arrive.
function ripple(x,y,found){if(!reduce)$('#ripple').animate?.([.35,found?1.25:.8].map((s,i)=>({opacity:i?0:found?.95:.5,transform:'translate('+x+'px,'+y+'px) scale('+s+')'})),{duration:found?420:300,easing:'ease-out'})}
function clickFeedback(x,y){
 if(!muted){if(window.navigator?.userActivation?.isActive)window.navigator.vibrate?.(9);tone(580,.035,0,.036);tone(190,.055,.026,.035)}
}
window.addEventListener('click',e=>{if(e.target.closest?.('button')&&e.target.closest('button')!==$('#sound'))clickFeedback(e.clientX,e.clientY)})
function operate(key){
 let id=view,a=pieces[id]
 if(slam&&id==='drawers'&&a.length>=3||id==='final'&&performance.now()<night)return
 if(secretActive())return enterSecret(key)
 if(D[id])return
 if(id==='music'&&state.wound&&key==='tile5')return
 const required=needs[id]||[],missing=required.filter(k=>!fitted[k])
 if(missing.length){
  if(!missing.includes(key))return say(emptySocket)
  fitted[key]=true;bag();save();dirty=true;tone(680)
  return say(key==='Winder'?'Turn the brass winder.':missing.length>1?'The '+key.toLowerCase()+' is in. Next, the '+missing.filter(k=>k!==key).join(' and the ').toLowerCase()+'.':id==='light'?'The light comes through. Tap the diamond to split it.':'All three parts are in. Now thread the film.',4000)
 }
 if(id==='music'&&!state.wound){
  if(key!=='tile5'&&key!=='Winder')return say('Turn the brass winder.')
  cameraMoving();state.wound=1;syncPhysical();save();dirty=true;tone(315);tone(515,.3,.24);return say('The lock lifts. Check the lid.')
 }
 if(!key.startsWith('tile'))return tone(150,.05,0,.03)
 let i=Number(key.slice(4)),ok=false
 if(J.ids.includes(id))return operateJourney(id,i,a)
 pressed=i;pressView=id;pressTime=performance.now()
 if(id==='film'&&i===7){
  state.flipped=!state.flipped;dirty=true;save();tone(340)
  return say(state.flipped?'The arrow points down. The film starts low.':'The arrow points up. The film starts high.',2000)
 }
 if(id==='register')strike(i)
 else tone(id==='music'?[262,294,330,392,440][i]:310+i*19,id==='music'?.64:.1)
 if(id==='photos'){
  if(pick<0)pick=i
  else{[a[pick],a[i]]=[a[i],a[pick]];pick=-1}
  ok=a.join('')===games.photos[3]
 }else if(id==='pipes'||id==='light'){
  if(id==='pipes'&&i>=15)state.valves[i-15]=(state.valves[i-15]+1)%5
  else if(id==='light')tilt(a,i)
  else a[i]++
  const t=trace(id,a);ok=t.ok
  if(id==='light'&&!ok)say(!t.follows&&t.ends.length===2?'Both receivers are lit. Check the lower ray against the line.':(t.split?'Lower ray: Start, '+t.low.map(k=>trainNames[k]).join(', '):'Ray: '+t.path.map(k=>trainNames[k]).join(', '))+'.',2600)
  if(id==='pipes'&&ok&&state.valves.join('')!==pressure.join('')){ok=false;say('The water runs. Check the pressure against the recipe.')}
  if(id==='pipes'&&!t.ok&&t.lines.at(-1)===1&&t.path.at(-1)===14)say('The water took a short cut. Use every joint.',1600)
 }else if(id==='train'){
  if(i===a.at(-2))a.pop()
  else if(i===8&&a.length!==8)return reject('Home is the last stop.')
  else if(a.includes(i)||!adjacent(i,a.at(-1)))return reject('Use an adjacent stop. Tap the previous stop to reverse.')
  else a.push(i)
  ok=trainOk(a)
  if(!ok)say(i===8||a.length===9?'The ticket does not match. Check Pine and Hill against the lullaby.':'Stop '+a.length+', '+trainNames[a.at(-1)],1800)
 }else if(id==='final'){
  toggle(a,i);ok=a.every((v,k)=>v===(state.dusk?dawnWindows[k]:goalWindows[k]))
  // The finished dusk stays lit for a moment. Then the lamps go out and the numbers change places.
  if(ok&&!state.dusk){state.dusk=true;ok=false;a.fill(0);night=performance.now()+1500;chime();say('That is dusk. The lamps go out. Now light the town for dawn.',4600)}
 }else if(id==='film'){
  if(i===6){
   ok=filmReady()
   if(!ok)return reject(a.length<6?'Thread all six rollers first.':!state.flipped?'The picture comes out upside down. Check the arrow on the left reel.':'The film is crossed. Tap the last roller to unwind it.')
  }else if(i===a.at(-1))a.pop()
  else if(!a.includes(i))a.push(i)
  if(i!==6&&a.length===6)say(filmReady()?'Ready. Pull the glowing PLAY lever.':!state.flipped?'Check the arrow on the left reel.':'The film is crossed. Unwind it from the last roller.')
 }else if(id==='dial'){
  if(i<2){a[i]=(a[i]+1)%12;tone(i?880:440,.05,0,.05);tone(i?660:330,.05,.05,.04)}
  else{
   ok=a[0]===lostTime[0]&&a[1]===lostTime[1]/5
   if(!ok)return reject('The pendulum swings once and stops. Check the time.')
  }
 }else if(id==='drawers'){
  const k=a.indexOf(i);if(k>=0)a.splice(k,1);else a.push(i)
  ok=a.join('')===drawersOpen.join('')
  if(k<0&&!ok)say(['Moon. Hill, stop 3.','Sun. Mill, stop 7.','Star. Pier, stop 5.'][[0,1,2,1,2,0][i]],2200)
  if(!ok&&a.length>=3){
   dirty=true;save();clearTimeout(slam)
   slam=setTimeout(()=>{a.length=0;tone(92,.2);dirty=true;save()},420)
   return reject('A catch springs. All three drawers slide shut.')
  }
 }else{
  let solution=games[id][3]
  if(a.length>=solution.length)a.length=0
  a.push(i)
  ok=a.join('')===solution
  if(!ok&&a.length===solution.length)reject(id==='register'?'The bells ring out of tune. Undo, or try another name.':'That is not it. Take a number back or start again.')
  else say('')
 }
 dirty=true;syncPhysical();save()
 if(ok)solved(id)
}
let slam=0,night=0,warned=false
function solved(id){
 D[id]=true;progressed();markDoors();feel(true);calm=performance.now()+1500
 let [title,,,,item,body]=games[id]
 state.items=state.items.filter(k=>!needs[id]?.includes(k))
 if(item)state.items.push(item)
 N[id]=[finds[id]||title,body];
 // A scene speaks for itself. Anything else says at once what it gave, while the thing is still in front of you.
 const at=machine(),story=!!tale(id)
 if(view===id)updateMode();else bag()
 if(story)state.telling=id
 save();id==='final'?0:id==='music'?lullaby():chime()
 if(!story){read(id,true);if(item)award(item,at&&onScreen(at))}
 setTimeout(()=>{
  // The film plays on the wall behind the projector, so that is where to look.
  if(id==='film'&&view===id){focusOn(id);read(id,true);return feel(true)}
  if(view===id&&id!=='final'){closeBoard(!story);feel(true);if(eyes&&!story)regard(id)}
  if(!story&&unsaved&&!warned){warned=true;say('Your browser is not letting the game save. Keep this tab open, or you will lose your place.',7000)}
  if(id==='final'){if(dlg.open)dlg.close();return townWakes()}
  if(id==='register'){if(dlg.open)dlg.close();registerEnd();return}
  if(id==='dial'){if(dlg.open)dlg.close();return trainArrives()}
  if(id==='levers'){if(dlg.open)dlg.close();return toTheBridge()}
  if(id==='name'){if(dlg.open)dlg.close();return crossing()}
  if(J.scenes[id]){
   if(dlg.open)dlg.close()
   return filmed(id,()=>{updateProgress();tell(J.scenes[id])})
  }
 },reduce?480:1300)
}
// What a repair has changed can be somewhere else than the thing that was mended: a door that is open now, say.
// Pip goes where it can be seen and looks at it. On a tall screen it is above the paper then.
function regard(id){
 const shows=here()?.shows?.[id],door=doors.find(d=>d.way&&inSight(d)&&info(doorTo(d))?.needs===id),t=door&&threshold(door)
 if(!shows&&!t&&!portrait())return
 const {x,y,z}=shows?shows[0].localToWorld(new V(...shows.slice(1))):t?{...t,y:t.y+1.2}:beside(id)[2],look=()=>pip.face(x,z,portrait()?y-.3*Math.hypot(x-pip.at.x,z-pip.at.z):y,.1)
 const spot=(shows||t)&&outlook(new V(x,y,z),t?Math.atan2(t.nx,t.nz):Math.atan2(pip.at.x-x,pip.at.z-z),1.2,shows?.[0]||door.leaf)
 if(!spot||Math.hypot(spot[0]-pip.at.x,spot[1]-pip.at.z)<.2||!pip.walk(...spot,look,.15,undefined,true))look()
}
// The six notes, as the box plays them.
function lullaby(){melody.forEach((n,i)=>tone([262,294,330,392,440][n]*2,.9,i*.32))}
function tap(id){
 if(show){show.skip=true;dirty=true;return}
 if(arrival)return arrive()
 if(id==='lid'&&state.wound)return toggleLid()
 if(id)misses=0
 // What has to be read opens a paper that was folded away. What is said is heard anyway.
 if(aids(id)&&!speaks(id)){tone(280,.12);state.folded='';return learn(id)}
 // A close-up answers for its own parts. Anything else in sight works as it does from across the room.
 if((view||focus)&&own(id)){
  if(view==='music'&&state.lidClosed)return say('Open the lid to play.')
  return view?operate(id):approach(focus.id)
 }
 if(!id)return aside.hidden?missed():sheet('')
 const room=leads(id)
 return room===undefined?reach(real(id),()=>approach(real(id),true),true):travel(room)
}
// Furniture with nothing to hide still answers. It gives a sound and a small shake.
const noises={
 knock:[0,.16,.32].map(lag=>[164,.06,lag,.07]),paper:[[1480,.03,0,.02],[1720,.03,.04,.02],[1390,.05,.08,.015]],wood:[[196,.09],[131,.08,.03]],glass:[[1568,.3,0,.03],[2093,.22,.05,.02]],metal:[[784,.5,0,.05],[1175,.35,.01,.03]],cloth:[[110,.13,0,.05]],
 plates:[[1760,.14,0,.025],[1976,.12,.06,.025],[1661,.16,.13,.025]],toy:[[523,.12,0,.05],[784,.18,.1,.05]],fire:[[92,.1,0,.05],[165,.05,.09,.04],[78,.1,.17,.05]],
 hum:[[98,.5,0,.05],[147,.5,0,.03]],weight:[[147,1.1,0,.06],[220,.8,0,.03]],horn:[[147,.7,0,.05],[220,.7,.02,.04],[294,.5,.05,.02]],cogs:[0,1,2,3].map(i=>[330-i*18,.05,i*.09,.05]),bell:[[1047,1,0,.05],[2093,.5,.01,.02],[1047,1,.3,.03]],baa:[0,1,2,3,4,5].map(i=>[i%2?340:372,.075,i*.055,.028-i*.003]),splash:[[523,.05,0,.03],[349,.08,.06,.03],[440,.06,.15,.02]],leaf:[[349,.05,0,.02],[415,.05,.05,.02],[370,.05,.1,.02]]
}
// Everyone in the room hops when something works and shakes their head when it does not.
const people=[]
let mood=null
function feel(glad){if(!reduce){const at=performance.now();mood={glad,at};if(glad)pip.cheer(at+1900);dirty=true}}
function emote(now){
 const t=mood?(now-mood.at)/(mood.glad?950:620):1
 if(t>=1){mood=null;return ()=>{}}
 dirty=true
 const {glad}=mood,moved=people.filter(shows).map((g,i)=>{
  const k=Math.max(0,Math.min(1,t*1.35-i%4*.09)),up=glad?.26*Math.abs(sin(k*pi*2))*(1-k):0,turn=glad?0:.36*sin(k*pi*5)*(1-k)
  g.position.y+=up;g.rotation.y+=turn;return [g,up,turn]
 })
 return ()=>{for(const [g,up,turn] of moved){g.position.y-=up;g.rotation.y-=turn}}
}
// Everybody but Pip keeps still as living things do: they breathe, blink, and turn their heads to whoever comes close.
function liven(dt,now){
 for(const f of folk.all)if(f.seen&&f.act){
  const e=f.group.matrixWorld.elements,x=pip.at.x-e[12],z=pip.at.z-e[14],to=Math.atan2(x,z)-Math.atan2(e[8],e[10]),way=Math.atan2(sin(to),cos(to))
  // People look over from farther away than animals: all through a room, and out in the open only now and then.
  const far=Math.hypot(x,z),sees=far<4||f.bones.armR&&(wild(state.room)?far<9&&(reduce||sin(now/2300+f.n*2)>0):far<5.6)
  f.look=sees&&Math.abs(way)<2.2?Math.max(-1,Math.min(1,way)):0;f.called=!!speaker&&within(f.host,speaker.who);f.talks=f.called&&!speaker.plain;f.glad=!!mood?.glad;f.still=reduce;f.act(dt,now)
 }
}
// Mica comes along. They sit out of the way, look at whatever you touch and have a word to say about it.
// `nooks` are for Pip's own eyes: corners of the floor that hide nothing, `[x,z]`.
const pal=group(),perch=[,[-2.96,1.2,.76],[2.79,1.87,-.69],[.79,1.66,-1.2],[-1.5,.12,3.1],[2.6,.12,1.7],[2.68,1.33,1.55],[2.7,.1,2.6],[2.5,.12,2.4],[-2.86,.87,1.54],[2.75,.12,1.2],[-2.6,.1,2.7],[-.35,.17,3.3]],nooks=[,[-2.3,-2.8],[-3.3,-2.5],[-3.3,-2.6],[3.2,-3.2],[-3.3,3.2],[-3.3,-2.2],[-3.2,-3.2],[-2,3.1],,,[3.2,-3.2]]
let glance=null,landed=0
// Whoever would stand between the camera and the thing in a close-up steps aside. Out of doors that is anybody at all.
function blocks({x,z}){
 const m=machine(),yaw=m?m[4]:gaze?undefined:focus?.yaw;if(yaw===undefined)return false
 const c=m?m[0].localToWorld(new V(m[1],m[2],m[3])):focus.at,wide=m?m[7]||m[6]:focus.width,X=x-c.x,Z=z-c.z,near=X*sin(yaw)+Z*cos(yaw)
 // Something on the ground is looked at from above, so its far side has to be free as well.
 return near>(m?.[5]>.9?-.6*wide:.2)&&(wild(state.room)||Math.abs(X*cos(yaw)-Z*sin(yaw))<wide*.46)
}
function paintPal(ease,now){
 // They wait in the garden until there is a way into the house. After that they come along.
 lawn.visible=!D.enter||finished()
 if(wild(state.room))return accompany(now,Math.min(250,now-flown),flown=now)
 const nook=eyes&&nooks[state.room],at=nook?[nook[0],.12,nook[1]]:perch[state.room];pal.visible=!!at&&!D.name&&view!=='seats'&&!blocks({x:at[0],z:at[2]})
 if(!pal.visible)return
 // They look at whoever is looking.
 const me=eyes?Math.atan2(pip.at.x-at[0],pip.at.z-at[2]):az
 if(pal.parent!==zones[state.room]){zones[state.room].add(pal);landed=now;pal.rotation.y=me}
 const t=reduce?1:Math.min(1,(now-landed)/520);pal.userData.figure.flies=+(t<1);const want=glance&&now<glance.until?Math.atan2(glance.at.x-at[0],glance.at.z-at[2]):me
 if(t<1||glance)dirty=true
 if(glance&&now>=glance.until)glance=null
 pal.position.set(at[0],at[1]+1.2*(1-t)**2,at[2])
 pal.rotation.y=ease(pal.rotation.y,pal.rotation.y+Math.atan2(sin(want-pal.rotation.y),cos(want-pal.rotation.y)))
}
const remarks={
 photos:'“Somebody muddled those pictures. It was not me. I do envelopes.”',
 pipes:'“The sink has been dry since Thursday.”',
 music:'“That box used to sing at seven. Then it stopped. Then it was seven again.”',
 train:'“The little train goes where the ticket says. The big one did too.”',
 light:'“I don’t look in mirrors. There is always a bird in there.”',
 drawers:'“Six drawers. He only ever opened three of them.”',
 film:'“It is a machine for watching Thursday again. I don’t need one.”',
 final:'“That is our town. I am not on it. I checked.”',
 register:'“I know everybody in that book. I have letters for all of them.”',
 dial:'“It stopped once. Then everything else did.”',
 ticket:'“I have never been on a train. I have been over one.”',
 seats:'“Five seats. Four people and a satchel. I counted.”',
 lamp:'“Somebody out there is saying something. They keep saying it.”',
 levers:'“I would not pull anything I had not read first.”',
 weights:'“I weigh nothing. You can leave me out of it.”',
 rings:'“It turns. I sat on it. Now I’m facing the wrong way.”',
 name:'“Everybody on this train had a letter from me. He never got one. There was no name on it.”'
}
let shaken=[],shookAt=0
function loose(x,y,o=sight(x,y)){
 while(o&&!o.userData.poke)o=o.parent
 return o
}
// Out of doors Pip goes up to it first.
function poke(x,y){
 const o=loose(x,y);if(!o)return false
 const hit=wild(state.room)&&!focus&&contact(x,y);upTo(o,hit&&ray.from.clone().addScaledVector(ray.way,hit.distance),hit?.face)
 return true
}
// Which way a surface looks that was hit there. One that lies flat is best seen from where Pip is.
const frontOf=(at,face)=>face&&Math.hypot(face.x,face.z)>.6?Math.atan2(face.x,face.z):Math.atan2(pip.at.x-at.x,pip.at.z-at.z)
// Pip goes to where that point of a thing can be seen well, `most` away from it, and looks at it. False when there is no way there.
function goSee(at,o,size,face,then,most=9){
 const look=Object.assign(()=>{pip.face(at.x,at.z,at.y,.3);then?.()},{at}),spot=outlook(at,frontOf(at,face),size,o,most)
 if(spot&&Math.hypot(spot[0]-pip.at.x,spot[1]-pip.at.z)<.2){pip.halt();look();return true}
 return spot?pip.walk(...spot,look,.15,world.pull,true):pip.walk(at.x,at.z,look,Math.min(2.2,most-.3),world.pull,true)
}
// What is further off, or shows only its side, Pip walks up to first.
function upTo(o,at,face){
 if(eyes&&at){if(at.distanceTo(pip.at)<(o.userData.poke.close||4.5)&&(!face||cos(frontOf(at,face)-Math.atan2(pip.at.x-at.x,pip.at.z-at.z))>.5)||!goSee(at,o,hull(o).size,face,()=>knock(o),o.userData.poke.close)){if(cos(Math.atan2(at.x-pip.at.x,at.z-pip.at.z)-pip.az-pi)<.92)pip.face(at.x,at.z,at.y,.3);knock(o)}return}
 if(!at||at.distanceTo(pip.at)<(o.userData.poke.close||4.5)||!pip.walk(at.x,at.z,()=>{pip.face(at.x,at.z);knock(o)},1.1,world.pull,true))knock(o)
}
function knock(o){
 const {sound,mates,words,who,sit,front=pi}=o.userData.poke
 misses=0;if(!focus)sheet('')
 const said=typeof words==='function'?words(D,state):words;if(said)say(said,3600,who,who||o)
 // The camera takes its place behind the seat, unless there is a wall. Then `front` says which side is better.
 if(sit&&pip.seat!==sit){pip.halt();pip.seat=sit;const a=sit()[3]+(eyes?pi:front)-pip.az;pip.swing(Math.atan2(sin(a),cos(a)))}
 shake(Infinity)
 shaken=(mates||[o]).map(g=>({g,rest:g.rotation.z}));shookAt=performance.now();dirty=true
 if(sound==='piano')for(const f of [1,2])tone([262,294,330,392,440,523][Math.floor(Math.random()*6)]*f,1.1/f,0,.06/f**2)
 else if(sound==='radio')for(let i=0;i<7;i++)tone(300+Math.random()*1500,.05,i*.05,.02)
 else for(const [f,d,lag=0,volume=.06] of noises[sound])tone(f,d,lag,volume)
}
function shake(now){
 if(!shaken.length)return
 const {slow=1,sit}=shaken[0].g.userData.poke,on=slow>9&&pip.seat===sit&&!reduce;if(on&&now-shookAt>560*slow)shookAt=now
 const t=Math.min(1,(now-shookAt)/560/slow)
 for(const {g,rest} of shaken){const {turn,step}=g.userData.poke;g.rotation.z=rest+(step?step*(1-(1-(reduce?1:t))**3):reduce?0:turn*sin(t*8*pi)*(on?.8:(1-t)**2))}
 if(t<1)dirty=true
 else shaken=[]
}
// Tapping plain wall is part of looking, near or far. Only a run of misses earns a word of advice.
let misses=0
function missed(){tone(150,.05,0,.03);if(++misses%4===0)say(focus?'Tap beside it to step back.':'Drag to look around. Tap anything you want to see up close.',3600)}
canvas.onpointercancel=()=>{fingers.clear();letGo();dirty=true}
canvas.onpointerup=e=>{fingers.delete(e.pointerId);if(dlg.open)return letGo();const blocked=drag?.blocked,click=drag&&!drag.m&&(view||!travelling&&!blocked);if(drag?.m&&!focus&&!view)rest();if(!reduce&&drag?.v&&performance.now()-drag.t<60)flick=drag.v.map(v=>Math.max(-.007,Math.min(.007,v)));drag=null;dirty=true;drop();if(click){
 const {clientX:x,clientY:y}=e;if(echo(x,y))return
 steering=false;const k=pointed(x,y,e.pointerType==='touch'),free=!k&&!show&&!arrival,near=view||focus
 // A tap beside a close-up steps back. The second half of a double tap does not, and a solved puzzle does so by itself.
 if(free&&near&&beyondIt(x,y)){ripple(x,y);if(!travelling&&!blocked&&performance.now()>calm){clickFeedback();closeBoard();clicked=[x,y,performance.now()]}return}
 if(free&&!view&&poke(x,y)){ripple(x,y,true);return}
 ripple(x,y,!!k);if(free&&near)return view||missed()
 if(free&&aside.hidden&&strollTo(x,y))return
 if(k){clickFeedback(x,y);if(focus&&!view&&own(k))poke(x,y)}
 tap(k)
}}
// A phone gives a finger's near miss to the closest button. Beside a label, what lies under the finger is what was meant.
let stray=false
$('#destinations').addEventListener('pointerdown',e=>{
 const r=e.target.closest('button')?.getBoundingClientRect(),{clientX:x,clientY:y}=e
 stray=!!r&&e.pointerType==='touch'&&(x<r.left||x>r.right||y<r.top||y>r.bottom)&&!!pointed(x,y,true)
 if(stray)canvas.onpointerdown(e)
})
$('#destinations').addEventListener('click',e=>{if(stray&&e.detail){stray=false;e.stopPropagation()}},true)
// A room has four proper views. A drag that ends near one settles on it, and the buttons always go to the next.
const quarter=()=>{const home=info()?info().angle??.75:state.room?.75:.54;return [home,(angle-home)/(pi/2)]}
function rest(){const [home,q]=quarter(),n=Math.round(q);if(Math.abs(q-n)<.16){angle=home+n*pi/2;dirty=true}}
function turned(){if(!state.turned){state.turned=true;save()}document.body?.classList?.remove('coach')}
function rotate(i){if(view)return closeBoard();turned();if((eyes||wild(state.room))&&!focus){pip.swing(eyes?-i*pi/8:i*pi/4);dirty=true;return}if(focus){focus.yaw=targets[focus.id][4]+i*.56;dirty=true;return}cameraMoving();const [home,q]=quarter();angle=home+(i>0?Math.floor(q+.3)+1:Math.ceil(q-.3)-1)*pi/2;dirty=true;tone(180,.21)}
document.querySelectorAll('.turn').forEach((b,i)=>b.onclick=()=>rotate(i?1:-1))
// A key held down counts once.
window.addEventListener('keydown',e=>{if(e.repeat&&/^(Enter| |Escape)$/.test(e.key)){e.preventDefault();e.stopPropagation()}},true)
// Which way a key walks. The letters count by their place on the keyboard, so every layout works.
const strides={KeyW:'up',KeyA:'left',KeyS:'down',KeyD:'right',ArrowUp:'up',ArrowLeft:'left',ArrowDown:'down',ArrowRight:'right'}
// While Cmd is down a Mac does not tell when other keys are let go.
window.addEventListener('keyup',e=>{pip.keys.delete(strides[e.code]);if(e.key==='Meta'){pip.keys.clear();spin=0}if(e.key==='Shift')pip.run=false;if(/^([qe]|Arrow(Left|Right))$/i.test(e.key))spin=0})
for(const [o,type] of [[window,'blur'],[document,'visibilitychange']])o.addEventListener(type,()=>{pip.keys.clear();pip.run=false;spin=0})
window.addEventListener('keydown',e=>{if(dlg.open)return
 if(e.key==='Shift')pip.run=true
 // Shift alone, the volume keys and the browser's own shortcuts are not meant for the game.
 if(e.ctrlKey||e.metaKey||e.altKey||e.key.length>1&&!/^(Enter|Escape|Arrow)/.test(e.key))return
 if(arrival)return arrive()
 if(show){show.skip=true;dirty=true;return}
 // Moving the ring takes the keyboard back from whichever button was pressed last.
 if(view&&/^Arrow/.test(e.key)){e.preventDefault();document.activeElement?.blur?.();return moveCursor(...{ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key])}
 if(view&&cursorKey&&(e.key==='Enter'||e.key===' ')&&document.activeElement===document.body){e.preventDefault();const p=screenPoint(cursorKey);if(p)clickFeedback(p.x,p.y);tap(cursorKey);return}
 const way=strides[e.code],key=e.key.toLowerCase(),side={ArrowLeft:-1,ArrowRight:1}[e.key]
 // Setting off steps back from whatever is being looked at.
 if(way&&!view){e.preventDefault();document.activeElement?.blur?.();if(focus)closeBoard()
  // Whoever sees through Pip's eyes turns with these two.
  if(eyes&&side){spin=side;spun=0;dirty=true;return}if(!pip.keys.has(way)){pip.keys.add(way);steering=dirty=true}return}
 if((key===' '||key==='enter')&&onFoot()&&document.activeElement===document.body){e.preventDefault();return use()}
 if(key==='escape'){sheet('');closeBoard()}
 if(key==='+'||key==='=')setZoom(zoomed()*1.2)
 if(key==='-')setZoom(zoomed()/1.2)
 const turning=i=>{if(!e.repeat){rotate(i);spin=i;spun=performance.now()}}
 const press={q:()=>turning(-1),e:()=>turning(1),j:notes,i:inventory,l:toggleTags,m:townMap,v:()=>e.repeat||changeView()}[key];press?.()
})
// Four cutaway walls. Only the far pair is shown from any camera angle.
const south=group(scene,0,0,4,pi),east=group(scene,4,0,0,-pi/2)
// The ceiling is only there for whoever stands under it. Daylight comes in all the same.
const roof=group(scene,0,4.52,0)
{const m=mesh(roof,new T.PlaneGeometry(8.3,8.3),cream,0,0,0);m.rotation.x=pi/2;m.material=new T.MeshBasicMaterial({color:0xc9b48c})}
for(let i=-2;i<3;i++)box(roof,oak,i*1.72,-.1,0,.24,.24,8.2)
box(roof,wood,0,-.24,0,8.2,.16,.3)
// A wall behind a close-up takes away what hangs on it and stays there as a plain one. In a tight corner it gives way a little, and the floor goes on up to it.
const sides=[[-1,0,pi/2],[0,-1,0],[0,1,pi],[1,0,-pi/2]],linings=sides.map(([,,a])=>{const g=group(scene,0,0,0,a);rooming.lining(g);return g}),aprons=[]
for(const g of [roof,...linings])g.traverse(o=>{o.castShadow=false})
// The stairs in the hall go on up through the ceiling.
const flight=group(roof,-2.96,-4.52,0,0,'up')
{
 const at=i=>[.41+i*.37,2.3-i*.61];for(let i=6;i<10;i++){const [y,z]=at(i);box(flight,oak,0,y-.05,z-.3,1.8,.07,.66);box(flight,0x7a4527,0,y-.22,z-.02,1.76,.3,.04);box(flight,0xb8463b,0,y-.006,z-.31,1.06,.03,.64);box(flight,0x9c382f,0,y-.2,z+.004,1.06,.36,.03);box(flight,gold,0,y-.36,z+.028,1.24,.03,.03);rod(flight,wood,[.91,y,z-.32],[.91,y+.76,z-.32],.045);ball(flight,gold,.91,y+.76,z-.32,.073)}
 for(const x of [-.89,0,.89]){const m=box(flight,x?wood:0x5e3524,x,3.02,-2.5,x?.07:1.74,x?.34:.05,2.9);m.rotation.x=Math.atan2(.37,.61);if(!x)m.position.y=2.9}
 rod(flight,oak,[.91,3.01,-1.07],[.91,4.6,-3.7],.076)
 const hatch=art(flight,0,4.262,-2.95,1.94,2.02,c=>{const g=c.createRadialGradient(50,20,4,50,20,86);g.addColorStop(0,'#e8a75a');g.addColorStop(.35,'#8a5230');g.addColorStop(1,'#1e1410');fill(c,g)},true);hatch.rotation.x=pi/2
 for(const [x,z,w,d] of [[0,-1.9,2.2,.14],[-1,-2.95,.14,2.2],[1,-2.95,.14,2.2]])box(flight,oak,x,4.3,z,w,.18,d)
 flight.traverse(o=>{o.castShadow=false})
}
const showView=()=>{document.body.classList.toggle('eyes',eyes);$('#eyes').setAttribute('aria-pressed',eyes)}
showView()
function changeView(){
 eyes=!eyes;try{storage.setItem('eyes',eyes?'yes':'no')}catch{}
 // Either way one goes on looking to the same side.
 if(!wild(state.room)){if(eyes)pip.az=az;else{const [home]=quarter();angle=home+Math.round((pip.az-home)/(pi/2))*pi/2}}
 showView();markDoors();lookOut();closeness=1;pip.halt();pip.pitch=eyes?.05:.3;dirty=true
 if(!eyes&&wild(state.room))pip.clear()
 say(eyes?'You see through Pip’s eyes.':'You walk along with Pip.',2200)
}
$('#eyes').onclick=changeView
const leavings=[[],[2,3,4],[1,3,4],[1,2,5],[1,7,2],[1,6,3],[5,1,4],[4,1,6],[7,7,7],...J.rooms.map(r=>r.exits||[])],exits=i=>typeof leavings[i]==='function'?leavings[i](D):leavings[i]
const locked=i=>i===7?!D.film:i===8?!D.final:!!info(i)?.needs&&!D[info(i).needs]
const labels=[]
function pin(parent,point,number,face){
 const el=document.createElement('button')
 el.className='destination'
 el.hidden=true
 el.onclick=()=>travel(Number(el.dataset.room))
 $('#destinations').append(el)
 labels.push({parent,point:new V(...point),number,face,el})
}
// Where the player is walking to. The door swings open and the camera leans in, then the next room comes up.
let leaving=null,swing=0
const stride=380
// Where to stand to go somewhere from out of doors. Nothing when there is no walking there.
function afoot(i){
 if(wild(i)&&wild(state.room))return linked(state.room,i)?world.stops[i]:null
 const d=doorway10(i);if(!d?.way)return null
 // The upper steps of the stairs in the hall.
 if(d.id==='up')return [-2.96,-.5]
 const {x,z,nx,nz}=threshold(d);return [x+nx*.9,z+nz*.9]
}
let heading=null
// Having got there on foot, Pip and the camera turn to the place itself.
// `goal` is what one set off for, when that is known.
function admire(i,{x,z}=zones[i].position,goal){
 if(eyes&&goal)return goal.id?reach(goal.id,()=>{}):pip.face(goal.at.x,goal.at.z,goal.at.y)
 pip.face(x,z);if(!eyes)pip.swing(Math.atan2(sin(Math.atan2(x-pip.at.x,z-pip.at.z)+pi-pip.az),cos(Math.atan2(x-pip.at.x,z-pip.at.z)+pi-pip.az)))}
// What to say at a place that is not open yet. It can depend on how far the story has come.
const refusal=i=>{const why=info(i)?.locked;return typeof why==='function'?why(D):why}
// `fast` is for the map. Otherwise a way that can be walked is walked, and asking again skips it.
// The map also leads to a place that somebody has walked to before its chapter has come. Nothing opens there yet.
function enter(i,cut){
 if(!wild(i)||!barred(i))return go(i,cut)
 // From indoors, and from the far side of the river, one first has to be on this side of it.
 if(!wild(state.room)||!linked(state.room,i))go(0,true)
 pip.put(world.floor,...landingAt(i));pip.behind();pip.landed();jump=dirty=true
}
function travel(i,fast,goal){
 if(!Number.isInteger(i)||leaving||i===state.room&&!(wild(i)&&(fast||world.room(pip.at.x,pip.at.z,i)!==i)))return
 const door=doorway10(i)
 const been=fast&&wild(i)&&barred(i)&&state.seen?.['w'+i],no=been?'':i===1&&!D.enter&&!D.mail?'Locked, and the key is not under the mat.':i===7&&!D.film?'Locked. The projector in the attic opens it.':i===8&&!D.final?'The tower has been locked since Thursday.':locked(i)?refusal(i)||'You cannot get there yet.':''
 const front=!fast&&wild(state.room)&&!wild(i)&&afoot(i),retreat=()=>{if(view||focus)closeBoard()}
 // Somebody far away goes and sees for themselves that it is locked. With reduced motion they are there before `walk` returns.
 if(no&&front&&Math.hypot(pip.at.x-front[0],pip.at.z-front[1])>6&&!(heading===i&&pip.busy())&&pip.walk(...front,()=>{retreat();heading=null;travel(i)},.45,world.pull,true)===true){retreat();heading=i;dirty=true;return}
 if(no){
  if(door)door.tried=performance.now()
  if(eyes&&door?.way&&door.id!=='up'){const {x,z}=threshold(door);if(Math.hypot(x-pip.at.x,z-pip.at.z)<5)pip.face(x,z)}
  dirty=true;tone(104,.08,0,.06);tone(98,.09,.1,.05);return say(no)}
 // Through Pip's eyes one goes up to a door indoors as well.
 const air=wild(state.room)
 if(!fast&&!reduce&&(air||eyes)&&!(heading===i&&pip.busy())){
  const to=afoot(i),far=to?Math.hypot(pip.at.x-to[0],pip.at.z-to[1]):0
  if(far>(air?2.4:1.2)&&pip.walk(to[0],to[1],()=>{heading=null;air&&wild(i)?admire(i,undefined,goal):travel(i)},.45,air?world.pull:undefined,true)){
   retreat();heading=i;dirty=true;if(far>16)say('Off to '+theRoom(i)+'. Tap again to be there at once.')
   return
  }
 }
 heading=null;tone(262,.24);tone(392,.28,.09)
 if(eyes&&door?.way&&door.id!=='up'){const t=threshold(door);pip.face(t.x,t.z)}
 const cut=i===state.room;if(reduce)return enter(i,cut)
 leaving={to:i,at:performance.now(),door,cut};dirty=true
 // Pip's own eyes go through the dark of a doorway. Seen from outside, the picture gives way to the sky behind it.
 const lit=(v,offset)=>({...eyes?{filter:`brightness(${v})`}:{opacity:v},offset});canvas.animate?.([lit(1,0),lit(1,.42),lit(0,.6),lit(1,1)],stride/.6)
}
const motifs={
 address:'M4 23L24 5L44 23M9 21V43H39V21M13 28L18 25V38M23 26H34L27 38',
 bird:'M6 30Q1 14 15 16Q18 3 30 7Q37 9 37 17L44 21L36 23Q27 42 6 37L13 30M10 22Q15 33 25 22M29 14h1',
 mail:'M5 11H43V37H5ZM5 12L24 27L43 12M6 36L18 22M42 36L30 22',
 rear:'M7 13Q21 8 25 15V39Q17 33 7 38ZM41 13Q30 9 25 15V39Q33 34 41 38ZM13 20h6m-6 6h6m11-6h5m-5 6h5',
 photos:'M5 12H36V40H5ZM12 6H43V32M6 34L16 24L23 31L28 26L35 34M27 18a3 3 0 1 0 .01 0',
 clock:'M24 6a18 18 0 1 0 .01 0M24 13V25L32 30',
 chair:'M11 21V12Q24 4 37 12V21M13 29V23A5 5 0 0 0 3 23V35H45V23A5 5 0 0 0 35 23V29ZM10 36V41M38 36V41',
 pipes:'M4 26H44L38 37H10ZM24 21V13Q24 3 15 7Q11 9 11 15M17 14H5M30 19h9M34 15v8',
 recipe:'M6 20H42L39 38H9ZM3 20H45M9 15Q24 8 39 15M21 10h6M15 4V7M33 4V7',
 train:'M9 28V10Q24 3 39 10V30Q39 36 33 36H15Q9 36 9 28ZM11 21H37M24 9V21M16 29h1M31 29h1M16 36L10 42M32 36L38 42',
 quilt:'M5 10V40M43 21V40M5 32H43M5 21H43M11 20V14H22V21',
 music:'M16 34V13L38 7V29M16 20L38 14M16 34a6 5 0 1 0 .01 .1M38 29a6 5 0 1 0 .01 .1',
 light:'M24 5a13 16 0 1 0 .01 0M24 37V42M15 43H33M18 22L26 13M23 26L30 18',
 drawers:'M5 10H43V38H5ZM5 24H43M20 17h8M20 31h8M10 38v4M38 38v4',
 film:'M6 20H32V38H6ZM32 26L43 20V38L32 32M13 6a7 7 0 1 0 .01 0M28 6a7 7 0 1 0 .01 0',
 reels:'M5 12H43V38H5ZM6 13L42 37M42 13L6 37',
 final:'M12 42V15L24 4L36 15V42ZM8 42H40M24 17a7 7 0 1 0 .01 0M24 20V24H27',
 Kite:'M24 4L39 16L24 34L9 16ZM9 16H39M24 4V34Q16 40 27 43',
 Egg:'M24 5C12 5 3 42 24 42S36 5 24 5ZM16 25L21 20L26 25L32 20',
 Nest:'M4 21Q24 37 44 21Q41 40 24 40Q7 40 4 21ZM14 24Q19 4 24 24Q31 1 35 24M6 33L43 26M11 27L39 36',
 Wing:'M6 38Q8 18 42 6Q39 16 30 20L39 18Q35 26 25 28L33 28Q26 39 6 38ZM7 38L27 22',
 Hill:'M3 37L17 14L24 24L31 9L45 37ZM12 22L18 25L21 20',
 Mill:'M14 41L20 21H28L34 41ZM24 20L11 7H19L24 20L38 7V15L24 20L36 31M24 20L9 31',
 Pier:'M4 19H44M10 11V30M37 11V30M3 35Q8 29 14 35T25 35T36 35T46 35',
 Orchard:'M24 42V24M24 30L16 21M24 28L32 20M15 32Q1 26 10 15Q9 7 21 8Q31 1 37 14Q49 31 30 32',
 Tide:'M4 18Q10 10 17 18T31 18T45 18M4 29Q10 21 17 29T31 29T45 29',
 Low:'M12 34H36',Middle:'M12 34H36M12 23H36',High:'M12 34H36M12 23H36M12 12H36'
}
motifs.Hour=motifs.clock;motifs.Wren=motifs.pal=motifs.bird

const targetNames={pal:'Mica',dial:'Tower clock',timetable:'Timetable',register:'Tower bells',lectern:'Register',chart:'Bell chart',bird:'Mica',rear:'Roof tiles',home:'Front door',mail:'Postbox',photos:'Family album',chair:'Armchair',recipe:'Stove',train:'Railway',pipes:'Sink',music:'Music box',quilt:'Pillow',light:'Mirror',drawers:'Desk',film:'Projector',final:'Model town',reels:'Film crates',clock:'Wall clock',shelf:'Bookshelf',frame:'Picture',window:'Window',atlas:'Painting',letters:'Letters',address:'House sign',ledger:'Ledger',desk:'Desk',chest:'Music box',up:'Stairs'}
const hover=$('#hover')
function toggleTags(){state.marks=!state.marks;save();updateProgress();dirty=true;say(state.marks?'Clues and puzzles are marked.':'Marks hidden.',1500)}
const points=[
 [house,'address',0,2.62,1.75],[bird,'bird',0,1.6,0],[mail,'mail',0,2.65,0],[house,'rear',0,2,-1.8],
 [photos,'photos',0,1,0],[clock,'clock',0,.83,0],[chair,'chair',0,1.7,0],
 [sink,'pipes',0,2.45,0],[stove,'recipe',0,2.4,0],[train,'train',0,.74,0],
 [bed,'quilt',0,1.8,-1.6],[chest,'music',0,1.15,0],[mirror,'light',0,3,0],
 [desk,'drawers',0,1.48,.5],[projector,'film',0,2.15,0],[attic,'reels',2.68,1.37,1.55],[town,'final',0,2.95,0],
 [win,'window',0,1.3,.2],[shelf,'shelf',0,3.5,.4],[frame,'frame',0,.7,.1]
].map(point=>mark(...point))
function mark(o,id,x,y,z){
 const b=document.createElement('button');b.className='spot';b.hidden=true
 b.onclick=()=>tap(id);$('#destinations').append(b)
 return {o,id,b,p:new V(x,y,z)}
}
// Which face of Grandpa's house is towards the camera: above 0 the front, below 0 the back.
const facing=()=>eyes?(cam.position.z-house.getWorldPosition(new V).z)/3:cos(az)
// Through Pip's eyes a thing can be off to one side, or behind one's back. What was asked for waits at the edge then.
// The rest is out of the picture, but the Tab key still gets to it.
function aside10(at){
 if(!eyes)return ''
 if(at[2])at[1]=h*.42
 return at[0]<0?'left':at[0]>w?'right':''
}
function marks(placed,right){
 for(let {o,id,b,p} of points){
 let visible=!view&&!drag&&!show&&!(N[id]&&stories.includes(id))&&(id!=='grandpa'||!D.name)&&(D.register||id!=='dial'&&id!=='timetable')&&(id!=='address'||facing()>.3)&&(id!=='rear'||facing()<-.25)
 visible&&=shows(o)&&(!wild(state.room)||within(o,zones[state.room])&&o.getWorldPosition(new V).distanceTo(pip.at)<16)
 if(!visible){b.hidden=true;continue}
 const done=D[id]||N[id],asks=!done&&guided()&&id===aim()||id==='clock'&&asked(leads(id)),at=onto(o.localToWorld(p.clone())),out=aside10(at)
 if(!eyes&&at[2]){b.hidden=true;continue}
 const away=!!out&&!asks;let x=Math.max(50,Math.min((asks?right:w)-50,at[0])),y=at[1]
 b.dataset.side=out||(asks&&x<at[0]-20?'right':'');b.toggleAttribute('data-away',away)
 const low=h-(h<560?66:142),high=w<721&&h>560?100:67
 y=Math.max(high,Math.min(low,y))
 // A thing that is done gives up its pin when there is no room close by. What was asked for always gets a place.
 const pos=away?y:Array.from({length:asks?21:done?3:5},(_,k)=>y+(k+1>>1)*(k%2?-44:44)).find(k=>k>=high&&k<=low&&!placed.some(([X,Y,W])=>Math.abs(X-x)<W+25&&Math.abs(Y-k)<42))??(asks?y:undefined)
 if(pos===undefined){b.hidden=true;continue}
 if(state.marks&&!away||asks)placed.push([x,pos,40])
 b.hidden=false;b.dataset.important=String(asks)
 const label=targetNames[id]+(done?', done':'')
 if(b.title!==label){
   b.title=label;b.setAttribute('aria-label',label);b.setAttribute('data-done',done?'yes':'no')
   b.innerHTML=picture(id)
  }
 b.style.transform='translate(-50%,-50%) translate('+Math.round(x)+'px,'+Math.round(pos-17)+'px)'
 }
}

const shows=o=>!o||o.visible&&shows(o.parent)
// A way to another room can wait for a puzzle, or change once one is solved.
const offered=({to,when,train})=>(!info(to)?.shown||!!D[info(to).shown])&&(!when||!!when(D))&&(!train||evening.berth==='start')
function caption10(el,i){
 const name=wayName(i);if(el.dataset.name===name&&i!==7&&i<FIRST)return
 el.dataset.name=name;el.dataset.room=i
 const shut=locked(i);el.innerHTML=(shut?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6ZM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></svg>':'')+name
 el.setAttribute('aria-label',name+(shut?', locked':''))
}
// Out of doors a hint hangs one sign over the place to go to. It waits at the edge while that is out of the picture.
const beacon=(pin(scene,[0,0,0]),labels.at(-1))
function lightTheWay(placed,right,foot){
 const {el}=beacon,to=wild(state.room)&&guided()&&!show?firstStep.get(nextStep()[1]):undefined;el.hidden=to===undefined;if(el.hidden)return
 const d=!wild(to)&&doorway10(to),at=d?d.way.getWorldPosition(new V).add(new V(0,to===10?2:2.7,0)):zones[to].localToWorld(new V(0,3.2,0)),[X,Y,back]=onto(at);caption10(el,to)
 const half=el.offsetWidth/2,x=Math.max(half+16,Math.min(right-half-16,X));let y=Math.max(w<721&&h>560?120:90,Math.min(foot-10,back?h*.45:Y))
 // It keeps out from under the title and the task.
 while(placed.some(([X,Y,W])=>Math.abs(X-x)<W+half+6&&Math.abs(Y-y)<47))y+=16
 el.dataset.side=X<x-4?'left':X>x+4?'right':''
 el.dataset.important='true';placed.push([x,y,half]);el.style.transform='translate(-50%,-100%) translate('+Math.round(x)+'px,'+Math.round(y)+'px)'
}
function pins(){
 if(focus||view)return
 // Middle, foot and half width of everything that can be seen, to keep clear of. The task, the title and the buttons come first.
 // What a hint asks for keeps out from under its paper as well.
 const placed=[tracker,$('h1'),$('nav')].map(e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2+17,r.width/2]}),right=aside.hidden?w:clear.r,foot=Math.min(h-120,aside.hidden?h:clear.b)
 for(const {el,parent,point,number,face,gate:way} of labels){
  const room=state.room
  if(el===beacon.el){lightTheWay(placed,right,foot);continue}
  if(way){el.hidden=(wild(room)?!linked(room,way.from)||parent.getWorldPosition(new V).distanceTo(pip.at)>16:room!==way.from)||!!show||!shows(parent)||!offered(way);if(el.hidden)continue}
  const visible=!!way||!show&&(number!==-1||room===1)&&!view&&(face===garden?!room&&facing()>.28:face===hall?room===1&&(eyes||sin(az)>.1):room&&face.visible&&parent.visible)
  el.hidden=!visible
  if(!visible)continue
  const i=way?way.to:number===-1?0:face===hall?5:face===garden?1:exits(room)[number]
  const at=onto(parent.localToWorld(point.clone())),out=aside10(at),wants=asked(i)&&!wild(room),away=!!out&&!wants
  el.dataset.important=String(wants);el.toggleAttribute('data-away',away);caption10(el,i)
  const half=el.offsetWidth/2
  let x=Math.max(half+8,Math.min((wants?right:w)-half-8,at[0])),y=Math.max(w<721&&h>560?112:80,Math.min(foot,at[1]))
  el.dataset.side=out||(eyes&&wants&&x<at[0]-20?'right':'')
  while(!away&&placed.some(([X,Y,W])=>Math.abs(X-x)<W+half+6&&Math.abs(Y-y)<47))y+=48
  if(!away&&(state.marks||asked(i)))placed.push([x,y,half])
  el.style.transform='translate(-50%,-100%) translate('+Math.round(x)+'px,'+Math.round(y)+'px)'
 }
 marks(placed,right)
}
pin(door,[0,3.76,0],0,right)
pin(hall,[-2.75,2.95,-.88],0,hall)
pin(house,[0,3.04,1.81],0,garden)
const passages=[]
for(let [wall,index] of [[south,1],[east,2]]){
 rooming.build(wall)
 const passage=group(wall,1.59,0,.24,0,'exit'+index),side=index===1?-1:1,col=index===1?0x963f35:0x226561
 for(let [r,z,col] of [[1.16,0,dark],[1.05,.055,gold]]){disk(passage,col,0,2.47,z,r,.065);box(passage,col,0,1.24,z,2*r,2.49,.069)}
 const leaf=hang(passage,'exit'+index,side,.14,1.94,2.47,{arch:true})
 disk(leaf,col,0,2.47,.14,.96,.065);box(leaf,col,0,1.24,.14,1.92,2.49,.069)
 for(let x of [-.74,.74])box(leaf,wood,x,1.41,.18,.08,2.56,.09)
 for(let y of [.26,1.22,2.6])box(leaf,wood,0,y,.18,1.54,.085,.096)
 disk(leaf,gold,0,2,.2,.41);disk(leaf,navy,0,2,.24,.35)
 ball(leaf,gold,-side*.56,1.49,.29,.1)
 pin(passage,[0,3.7,0],index,wall);passages.push(passage)
}
// The near walls are the half of a room you find by turning it, so every room furnishes its own.
// wallsOf(room) is [west, north, south, east]: groups on each wall, x along it and z into the room.
// What hangs there shows only in that room and only while the wall itself does.
const hung=[],wallsOf=i=>hung[i]??=[left,right,south,east].map(w=>group(w))
const gate=group(south,-.02,0,.29,0,'gardenGate')
gate.position.x=-1.82
box(gate,wood,0,1.59,0,2.21,3.18,.18)
{const leaf=hang(gate,'gardenGate',-1,.16,1.97,3.08)
box(leaf,teal,0,1.54,.16,1.94,3.06,.09)
disk(leaf,gold,0,2.15,.23,.49);disk(leaf,0x9fd0e0,0,2.15,.27,.4)
box(leaf,gold,0,2.15,.3,.05,.8,.03);box(leaf,gold,0,2.15,.3,.8,.05,.03)
box(leaf,0x125355,0,.8,.22,1.3,.9,.04);ball(leaf,gold,.68,1.34,.27,.115)}
pin(gate,[0,3.24,.1],-1,south)
// Overhanging roof, dormer and gilded joinery
for(let j of [-1,1]){
 box(house,wood,j*1.14,3.84,1.95,2.82,.14,.19).rotation.z=-j*.53
 box(house,gold,j*1.14,3.89,2.06,2.81,.04,.028).rotation.z=-j*.53
 box(house,dark,j*2.32,3.1,0,.15,.21,3.96)
 for(let k of [-1,1])box(house,wood,j*1.13+k*.53,1.85,1.71,.14,1.48,.14)
 const tub=can(group(house),'leaf',.004,D=>D.name?'Nobody has watered them today. You do it.':'Somebody has watered them this morning.');box(tub,wood,j*1.13,.97,1.88,.96,.32,.41)
 for(let k=0;k<8;k++){plants.bloom(tub,[0xf6776b,0xffdc61,0xffefb5][k%3],j*1.13+rand()*.81-.41,1.2+rand()*.17,1.97,.1,.9,0);plants.tuft(tub,j*1.13+(k-3.5)*.115,1.08,1.92,.2)}
 for(let k=0;k<9;k++)for(let r=0;r<6;r++){
 let col=[0xa64037,0xc44d35,0xdf6442,0xe47e46][Math.floor(rand()*4)]
 box(house,col,j*(k+.5)*.264,4.64-k*.155,r*.63-1.56,.34,.075,.61).rotation.z=-j*.53
 }
}
box(house,wood,0,3.04,1.71,4.27,.13,.18)
for(let j of [-1,1])box(house,wood,j*.61,1.1,1.77,.13,2.2,.12)
box(house,wood,0,2.18,1.86,1.61,.13,.7)
const gable=can(group(house,0,3.65),'metal',.04,'It says three o’clock. It has never said anything else.')
disk(gable,navy,0,0,1.61,.38);disk(gable,gold,0,0,1.69,.32);disk(gable,navy,0,0,1.73,.28)
box(gable,light,0,.11,1.77,.037,.22,.04);box(gable,light,.075,0,1.77,.16,.038,.04)
const chimney=can(group(house,.99,3.04,-.7),'wood',.006,'It needs sweeping.')
box(chimney,wood,0,.96,0,.58,1.92,.64);box(chimney,dark,0,1.96,0,.71,.18,.76)
for(let k=0;k<6;k++)box(chimney,cream,0,1.04+k*.14,0,.59,.022,.65)
const doormat=can(group(garden,-.5,.31,.66),'cloth',.01,'You have already looked under it.');box(doormat,0x7b4a32,0,0,0,1.02,.035,.46);for(const j of [-1,1])box(doormat,0xc98f52,0,.004,j*.15,.86,.035,.04)
for(let j of [-1,1]){
 for(let k=0;k<5;k++){const x=j*1.17+rand()*.22-.53,z=.65+k*.72;plants.tuft(garden,x,.2,z,.24);plants.bloom(garden,j>0?0xffa537:0xff839b,x,.4,z,.12,.35)}
}

// Physical clues on the objects they belong to.
function paper(parent,x,y,z,angle,id,w,d){
 let g=group(parent,x,y,z,angle,id)
 box(g,cream,0,0,0,w,.025,d)
 for(let j=-1;j<2;j++)box(g,wood,0,.016,j*d*.2,w*(j===1?.45:.68),.005,.023)
 return g
}
paper(desk,.02,1.21,.19,.23,'ledger',.94,.68)
{const g=group(chair,-.21,1,.37,-.38,'chair');box(g,cream,0,0,0,.54,.02,.48);art(g,0,.012,0,.53,.47,prints.photo,true)}
paper(bed,.58,1.57,-.99,.18,'quilt',.65,.34)

for(let i of [-1,1]){
 rod(stove,wood,[i*.62,2.1,0],[i*1.27,2.17,0],.058)
 ball(stove,navy,i*.62,2.41,0,.098)
 box(bed,wood,i*1.28,1.31,-2.26,.16,2.12,.16)
 ball(bed,gold,i*1.28,2.41,-2.26,.145)
}
cyl(sink,teal,-1.48,1.88,.05,.126,.48);cyl(sink,gold,-1.48,2.15,.05,.091,.11)
box(sink,navy,1.46,1.645,.3,.46,.05,.32);box(sink,0xf0a58f,1.46,1.71,.3,.32,.1,.2)
box(bed,wood,0,1.42,-2.29,2.57,1.42,.16)
for(let j=0;j<6;j++){
 let x=-2.05,y=.4+j*.37,z=1.98-j*.61
 rod(stairs,wood,[x,y,z],[x,y+.76,z],.045)
 ball(stairs,gold,x,y+.76,z,.073)
}
rod(stairs,oak,[-2.05,1.16,1.98],[-2.05,3.01,-1.07],.076)
// A lantern at the top burns while there is something to find up there.
cyl(stairs,navy,-2.05,3.1,-1.07,.13,.06);cyl(stairs,navy,-2.05,3.45,-1.07,.03,.12,.17,8)
{const wall=new T.MeshBasicMaterial({color:light}),way=group(stairs);cyl(way,light,-2.05,3.26,-1.07,.11,.27,.11,10).material=wall;doors.push({id:'up',way,wall})}
// The signpost by the path. Each arm goes up when there is somewhere new to go.
const ways=[],posts=[],lamps=[],clouded=new T.MeshLambertMaterial({color:0xd8cfae,transparent:true}),burning=new T.MeshBasicMaterial({color:0xfff1c4,transparent:true})
// Out of doors there is no doorway to light, so a way out carries a lamp. Like the one on the stairs, it burns while there is something to find that way.
function lantern(p,to,x,y,z,r=.11){
 const g=group(p,x,y,z),glass=ball(g,light,0,0,0,r),glow=ball(g,light,0,0,0,r*2.1);g.userData.own=true
 for(const [h,a,b,l] of [[-.95,.55,.75,.3],[.95,.3,.85,.45],[1.3,.12,.12,.4]])cyl(g,navy,0,h*r,0,a*r,l*r,b*r,12)
 glass.material=clouded;glow.material=new T.MeshBasicMaterial({color:0xffcf70,transparent:true,opacity:.34,depthWrite:false})
 lamps.push({to,glass,glow})
}
props({T,group,box,cyl,ball,art,paint,fill,label,caption,line,mesh,parts,c:tints,rooms,ways,posts,people,lantern}).fingerpost(garden,2.55,.22,1.25,[9],[13])
const {atlas,letters}=furnish({...make,plants,cushion,book,zones,walls:zone=>wallsOf(zones.indexOf(zone))})
targets.atlas=[atlas,0,0,0,.15,.08,2.9];targets.letters=[letters,0,0,0,-1.42,.1,2.4]
for(const [o,id,y] of [[atlas,'atlas',.85],[letters,'letters',.95]])points.push(mark(o,id,0,y,0))
furbish(make,{sink,stove,bed,projector,mirror,stairs})
// Whoever comes along is never cut open to show what is behind them.
mica(pal);pal.name='pal';pal.scale.setScalar(.64);for(const o of pal.children)delete o.userData.baked;box(pal,teal,0,.76,0,.95,1.6,.95).layers.set(1);pal.traverse(o=>{o.keep=true})
targets.pal=[pal,0,.7,0,0,.2,2.6];points.push(mark(pal,'pal',0,1.75,0));people.push(bird,pal)
// Every inside door carries a picture of what is behind it, or a padlock while it is shut.
const doorArt={
 0:'M24 43V25M24 32L16 23M24 29L32 21M15 33Q1 27 10 16Q9 8 21 9Q31 2 37 15Q49 32 30 33',
 1:'M6 41V33H16V25H26V17H36V9H43V41Z',2:'M11 21V12Q24 4 37 12V21M13 29V23A5 5 0 0 0 3 23V35H45V23A5 5 0 0 0 35 23V29ZM10 36V41M38 36V41',
 3:'M6 20H42L39 38H9ZM3 20H45M9 15Q24 8 39 15M21 10h6M15 4V7M33 4V7',4:'M24 13Q15 6 5 10V38Q15 34 24 41Q33 34 43 38V10Q33 6 24 13V41',
 5:'M5 10V40M43 21V40M5 32H43M5 21H43M11 20V14H22V21',6:'M3 26L24 7L45 26M10 21V41H38V21M24 21a5 5 0 1 0 .01 0',
 7:'M30 6a10 10 0 0 0-9 14L6 35l7 7L28 27a10 10 0 0 0 14-9l-7 3-6-6Z',8:'M24 5v4M14 30q0-17 10-17t10 17l4 6H10ZM20 40a4 4 0 0 0 8 0',
 10:'M9 28V10Q24 3 39 10V30Q39 36 33 36H15Q9 36 9 28ZM11 21H37M24 9V21M16 29h1M31 29h1M16 36L10 42M32 36L38 42',
 15:'M24 13V42M24 13a4.5 4.5 0 1 0-.01 0M14 21H34M6 28Q9 42 24 42Q39 42 42 28',lock:'M12 22H36V42H12ZM17 22V15a7 7 0 0 1 14 0V22M24 29v6'
},doorPaint={}
const leafOf=id=>doors.find(d=>d.id===id).leaf.children[0]
const emblems=[['door',1.75,.345],['exit1',2,.29],['exit2',2,.29]].map(([id,y,z])=>mesh(leafOf(id),new T.CircleGeometry(.335,48),navy,0,y,z))
// The picture shines as long as something is left to do behind its door.
;[['door',.55],['exit1',.51],['exit2',.51]].forEach(([id,r],n)=>{
 const {y,z}=emblems[n].position,rays=doors.find(d=>d.id===id).rays=group(leafOf(id),0,y,z-.05);rays.userData.own=true
 for(let i=0;i<12;i++){const a=i*pi/6,m=box(rays,light,r*sin(a),r*cos(a),0,.045,.13,.04);m.rotation.z=-a;m.material=burning;m.castShadow=false}
})
// An enamel plate over each door has the name of the next room. Pip's own eyes would have to look up for it, so for them it is on the door.
const plates=[['door',right,1.72,3.99,.25,2.5,.29],...passages.map((p,n)=>['exit'+(n+1),p.parent,1.59,3.95,.25,2.6,.25]),['gardenGate',gate,0,3.45,.1,2.85,.23]].map(([id,p,x,y,z,low,front])=>{
 const g=group(p,x,y,z),m=mesh(g,new T.PlaneGeometry(2.15,.4),cream,0,0,.03);box(g,gold,0,0,0,2.24,.48,.05)
 m.hang=()=>{(eyes?leafOf(id):p).add(g);g.position.set(...eyes?[0,low,front]:[x,y,z]);g.scale.setScalar(eyes?.62:1)}
 return m
}),plateArt={}
// The rooms that still have something to do or read, and which way to walk for each of them.
const unfinished=i=>Object.keys(locations).some(id=>locations[id]===i&&!D[id]&&!early(id))||Object.keys(foundAt).some(id=>foundAt[id]===i&&!N[id]&&solves[id]&&!D[solves[id]])
// The front door is the one lock that opens with a key and not with a puzzle's name.
const barred=n=>locked(n)||n===1&&!D.mail
// The signs are known from the start. The scenery they stand in may not be built yet.
const roads=[{from:0,to:9},{from:0,to:13},{from:8,to:17},...J.roads]
const onward=i=>[...exits(i),...(i===1?[0,5,...(D.film?[7]:[])]:i===0?[1]:i===7&&D.final?[8]:[]),...roads.filter(r=>r.from===i&&offered(r)).map(r=>r.to)]
// The storm took the bridge. Until it is mended, only the train gets to the far side of the water.
const linked=(a,b)=>wild(a)&&wild(b)&&(!!D.name||(a===12)===(b===12)),mates=i=>wild(i)?Object.keys(places).map(Number).filter(j=>linked(i,j)):[i]
const nextRooms=i=>[...new Set(mates(i).flatMap(j=>[j,...onward(j)]))].filter(n=>n!==i&&!barred(n))
// `firstStep` is the exit to take from here for each room that can be reached.
let bright=new Set,firstStep=new Map
function wayfind(){
 bright=new Set;firstStep=new Map([[state.room]]);let edge=nextRooms(state.room).map(n=>[n,n])
 while(edge.length)edge=edge.flatMap(([n,first])=>{if(firstStep.has(n))return [];firstStep.set(n,first);if(unfinished(n))bright.add(first);return nextRooms(n).map(m=>[m,first])})
}
// Whoever asked where to go sees which way to leave, in every room on the way.
const asked=to=>to!==undefined&&guided()&&to===firstStep.get(nextStep()[1])
// Doors stand ajar with the next room's light behind them, open further under the pointer, and stay shut while locked.
let hot=null
// The ring under the thumb. Pushed past its rim, it makes Pip run.
const ring=$('#stick');let thumb=null
function lean(e){
 const {left,top,width:size}=ring.getBoundingClientRect(),x=(e.clientX-left)/size*2-1,y=(e.clientY-top)/size*2-1,far=Math.hypot(x,y),k=Math.min(1,1/far)
 pip.stick[0]=x*k;pip.stick[1]=y*k;pip.run=far>1.9;ring.firstElementChild.style.translate=x*k*32+'px '+y*k*32+'px';lastInput=performance.now();dirty=true
}
ring.onpointerdown=e=>{thumb=e.pointerId;ring.setPointerCapture(thumb);steering=true;if(aside.hidden===false)sheet('');lean(e)}
ring.onpointermove=e=>{if(e.pointerId===thumb)lean(e)}
ring.onpointerup=ring.onpointercancel=ring.onlostpointercapture=()=>{thumb=null;pip.stick.fill(0);pip.run=false;ring.firstElementChild.style.translate='';dirty=true}
$('#skip').onclick=arrive
$('#use').onclick=use
const doorTo=d=>d.to??leads(d.id),inSight=d=>shows(d.id==='clock'?clock:d.way.parent),
 // Several can lead to one room. Out of doors the one that stands in this part of town comes first.
 doorway10=to=>{const all=doors.filter(d=>doorTo(d)===to&&inSight(d));return wild(state.room)&&all.find(d=>d.way&&within(d.way,zones[state.room]))||all[0]},shut=(d,to=doorTo(d))=>to===undefined||locked(to)||d.id==='home'&&!D.enter||!offered({to,when:d.when})
function paintDoors(ease,now){
 for(const d of doors){
  const {leaf,way,wall,spill,rays}=d,here=inSight(d)
  if(d.id==='clock')way.visible=here&&!shut(d)
  if(!here)continue
  const to=doorTo(d),closed=shut(d,to),on=!closed&&bright.has(to),want=leaving?.door===d?.95:closed?0:hot===d?.5:.27
  if(leaf){
   d.open=d.seen===state.room?ease(d.open,want):want;d.seen=state.room
   const t=(now-(d.tried||-1e9))/420,rattle=t<1&&!reduce?.035*sin(t*26)*(1-t):0;if(rattle)dirty=true
   leaf.rotation.y=(d.rest||0)+d.turn*d.open+rattle
  }
  const air=to===0||info(to)?.open&&!info(to).cosy
  if(wall)wall.material=closed&&leaving?.door!==d?glimpse('',0x33241f):air?glimpse('air',on?0xffffff:0xa8a8a8):glimpse('',on?0xffd58a:0x9c6d4a)
  if(rays)rays.visible=on
  if(spill){spill.visible=!closed;spill.material.opacity=(on?.62:.16)*Math.min(1,d.open*2.6)}
 }
}
function markDoors(){
 wayfind()
 plates.forEach((m,n)=>{
  const to=n>2?0:exits(state.room)[n];m.hang();m.parent.visible=to!==undefined&&!info()?.round&&!(passages[n-1]&&!passages[n-1].visible)
  if(to===undefined)return
  const name=wayName(to);m.material=plateArt[name]??=new T.MeshBasicMaterial({map:paint(c=>{fill(c,'#fbf1da');caption(c,name.replace('Front garden','Garden').toUpperCase(),'#1f3b4d',74)},2.15/.4)})
 })
 emblems.forEach((m,n)=>{
  const to=exits(state.room)[n],key=locked(to)?'lock':to;m.visible=!!doorArt[key];if(!m.visible)return
  m.material=doorPaint[key]??=new T.MeshBasicMaterial({map:paint(c=>{fill(c,'#193b46');c.translate(17,16);c.scale(1.38,1.38);c.strokeStyle='#ffdf92';c.lineWidth=3.4;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(doorArt[key]))})})
 })
 // An arm goes up on a signpost once there is a way to go there.
 for(const way of ways)way.arm.visible=offered(way)
 for(const post of posts)post.visible=post.children.some(a=>a.visible&&a.name)
 for(const {to,glass,glow} of lamps){const on=!barred(to)&&bright.has(to);glass.material=on?burning:clouded;glow.visible=on}
}
// ── On foot ────────────────────────────────────────────────────────
// What Pip can walk on in a room with a roof. It is worked out the first time somebody goes in.
const floors=[]
const floorIn=i=>wild(i)?world.floor:floors[i]??=(()=>{
 // It ends at the walls, whether they are up just now or have stepped aside for the camera.
 const deep=info(i)?.deep||3.9,f=new Floor({x:-3.9,z:-deep,w:7.8,d:2*deep,cell:.1,base:(x,z)=>Math.max(Math.abs(x),Math.abs(z))<3.86?0:-99})
 // Doors swing, so they do not count. Whoever gets that close goes through.
 const walls=[left,right,south,east],own=wallsOf(i),leaves=doors.map(d=>d.leaf)
 for(const g of [zones[i],...walls,floor,chair,rug,chest])if(g===zones[i]||g.visible||walls.includes(g))f.furnish(g,o=>o===pal||o===bird||leaves.includes(o)||!o.visible&&o!==g&&!o.userData.own&&!own.includes(o))
 return f
})()
// A door seen from the room it opens into: its middle, the way it faces and half its width.
function threshold(d){
 const e=(d.way.updateWorldMatrix(true,false),d.way.matrixWorld.elements),l=Math.hypot(e[8],e[10])||1
 // It always faces into the room.
 const turn=!wild(state.room)&&e[12]*e[8]+e[14]*e[10]>0?-1/l:1/l
 return {x:e[12],y:e[13],z:e[14],nx:e[8]*turn,nz:e[10]*turn,half:(d.wide||1)*Math.hypot(e[0],e[2])/2}
}
// Three rooms stand in the town as houses. The first way out of them is their front door, and the sign on it says so.
// The signal box stands on the far side of the water, so until the bridge is mended only the train goes on from there.
const wayName=(to,from=state.room)=>[11,13,16].includes(from)&&wild(to)&&exits(from)[0]===to&&(from!==11||!!D.name)?'Town':rooms[to]
// The door Pip comes out of: that front door, or in the open air one that stands in the place itself.
const cameBy=(from,i)=>{
 if(wayName(i,from)==='Town')return doors.find(d=>d.front===from)
 const d=doorway10(from);return !wild(i)||d?.way&&from!==11&&within(d.way,zones[i])?d:null
}
// The usual spot in an open place. Pip's own eyes are not some steps behind Pip, so they stop that much sooner, as far as there is room.
function landingAt(i){
 const [x,z,yaw,y]=world.stops[i],u=sin(yaw),v=cos(yaw);if(!eyes)return [x,z,yaw,y]
 // A place that is not open yet is only entered well inside of it.
 const from=barred(i)?-1:i,on=to=>world.floor.stand(x-u*to,z-v*to,y,1.2),ground=on(0);let back=0,least=9
 for(let to=0;to<=(i?1.75:3);to+=.25){const at=on(to);if(at===null||Math.abs(at-ground)>.3||world.room(x-u*to,z-v*to,from)!==i)break;const cost=clutter(x-u*to,z-v*to,at,yaw,2.8,world.floor)-.4*to;if(cost<least){least=cost;back=to}}
 // In the garden the postbox is in the picture as well then, even on a narrow screen.
 return [x-u*back,z-v*back,i?yaw:yaw-.24,y]
}
// Pip comes in by the door that leads back to where they were. After a cut in the story it is the usual spot.
function arrived(from){
 const i=state.room,f=floorIn(i),stop=world.stops[i],alights=i===9&&from===10
 comingIn=!wild(i);jump=true;lookOut()
 if(wild(i)&&i===from&&pip.floor===f&&world.room(pip.at.x,pip.at.z,i)===i)return
 // Whoever comes through a door looks at the room rather than at the wall across from it: at its middle, or where there is most to see.
 // A narrow picture goes past what would fill it.
 const enters=d=>{
  // The door from the tower opens behind the chime drum, and Edda's lamp stands between the door and Edda. Pip has walked round them already.
  const past=eyes&&(i===17?doorTo(d)===8&&[2.7,3.3,-2.36]:i===16&&[.6,-2.25,portrait()?-.6:-.78]);if(past)return pip.put(f,...past,.5)
  const {x,y,z,nx,nz}=threshold(d),ahead=Math.atan2(nx,nz),[u,v]=i===13?[-2.5,-1.4]:[0,0],up=Math.max(.3,y)
  // Through Pip's eyes they are some steps in already, clear of the door they came by, and look where there is room to look.
  if(eyes&&!wild(i)){
   const start=[x+nx*1.15,z+nz*1.15],free=f.stand(...start,up,1);let best,least=99
   // Whoever is in there should be in the picture, if there is a place to see them from.
   const others=folk.all.filter(o=>o.bones.armR&&o.host?.visible&&within(o.host,zones[i])).map(o=>o.host.getWorldPosition(new V))
   const missed=(X,Z,Y,a)=>others.filter(o=>{
    const u=o.x-X,v=o.z-Z,far=Math.hypot(u,v),by=Math.atan2(u,v)-a
    return Math.abs(Math.atan2(sin(by),cos(by)))>(portrait()?.33:.6)||f.gape(X,Y+1.7,Z,u/far,v/far,far)<far-.6
   }).length/(others.length||1)
   for(const r of [1.15,1.5,1.85,2.2])for(const s of [0,.5,-.5,1,-1]){
    const X=x+nx*r+nz*s,Z=z+nz*r-nx*s,Y=f.stand(X,Z,up,1);if(Y===null||Math.abs(Y-y)>.4||free!==null&&!f.straight(start,[X,Z],free))continue
    const by=Math.atan2(u-X,v-Z)-ahead,to=ahead+Math.max(-1.1,Math.min(1.1,Math.atan2(sin(by),cos(by))))
    for(const k of [0,.3,-.3,.6,-.6,.9,-.9]){
     // A table top right under the nose is in the way as well.
     const over=[-.3,0,.3].filter(a=>[.4,.65,.9].some(t=>f.cells.get(f.at(X+sin(to+k+a)*t,Z+cos(to+k+a)*t))?.some(([lo,hi,when])=>hi>Y+.55&&lo<Y+1.3&&(!when||when())))).length
     const cost=clutter(X,Z,Y,to+k,2.8,f)+(portrait()?0:.5*clutter(X,Z,Y,to+k,1.6,f))+.35*over+.35*Math.abs(k)+.45*(2.2-r)+.2*Math.abs(s)+.8*missed(X,Z,Y,to+k);if(cost<least){least=cost;best=[X,Z,to+k]}}
   }
   if(best)return pip.put(f,...best,up)
  }
  // Out of doors a post can stand right in front of the step. A little to the side of it one sees more.
  const beside=s=>[x+nx*1.15+nz*s,z+nz*1.15-nx*s],[X,Z]=beside(eyes?cheapest([0,.4,-.4,.8,-.8,1.2,-1.2],s=>f.stand(...beside(s),up,1)===null?9:clutter(...beside(s),up,ahead,2.8,f)+.3*Math.abs(s)):0)
  pip.put(f,X,Z,ahead,up)
 }
 const spot=!pip.floor&&wild(i)&&state.at,saved=spot&&f.stand(...f.nearest(spot[0],spot[1],spot[3]))!==null&&spot,back=i!==from&&(cameBy(from,i)||wild(from)&&!wild(i)&&doors.find(d=>inSight(d)&&wild(doorTo(d)??-1)))
 if(saved)pip.put(f,...saved)
 // Off the train, clear of the board and the ticket machine, and seen from the platform.
 else if(alights)pip.put(f,-29.1,29.5,.2,1.6)
 else if(back&&back.way&&back.id!=='up')enters(back)
 else if(back){pip.put(f,-1.4,-1.2,1.2)}
 else if(stop)pip.put(f,...landingAt(i))
 // Straight into a room, as from the map or a page of the story: by the nearest way in, or somewhere in the middle for whoever sees the room from outside.
 else{const d=eyes&&doors.find(d=>d.way&&d.id!=='up'&&inSight(d)&&doorTo(d)!==undefined);d?enters(d):pip.put(f,1,1,Math.atan2(-1,-1),.5)}
 pip.behind(alights?-.75:wild(i)&&!saved&&back?.way?back.view??(i&&i!==9?.5:-.6):pi);if(wild(i)&&!eyes)pip.pitch=.3
 if(eyes||wild(i))pip.step(.001,performance.now(),pip.az,true,true)
 if(wild(i)){district(pip.at.x,pip.at.z);remember()}
}
// Some doors open behind a cupboard or a table. Whoever comes in there walks on to the nearest place where they can be seen.
let comingIn=false
const peek=new T.Raycaster;peek.layers.enable(1)
// Whether nothing hides Pip there, from the coat's hem to the hair, on the left and on the right.
const inView=(x,z,y,room=1)=>{
 const tilt=portrait()?.7:.51,eye=middle().addScaledVector(new V(sin(angle)*cos(tilt),sin(tilt),cos(angle)*cos(tilt)),30)
 return [[-.2,.2],[.2,.2],[-.14,1.1],[.14,1.1]].every(([side,up])=>{side*=room;peek.from.set(x+side*cos(angle),y+up,z-side*sin(angle));peek.way.copy(eye).sub(peek.from).normalize();return !peek.intersectObjects(things()).some(firm)})
}
function comeOut(){
 const {at,floor}=pip
 if(!inView(at.x,at.z,at.y))for(let r=.3;r<3.6;r+=.3)for(let i=0;i<16;i++){
  const x=at.x+r*sin(i*pi/8),z=at.z+r*cos(i*pi/8),y=floor.stand(x,z,at.y)
  // What counts is where the walk really ends.
  const end=y!==null&&inView(x,z,y)&&floor.route([at.x,at.z],[x,z],pip.foot,.1).path.at(-1)
  if(end&&inView(...end)&&inView(...end,1.5)){pip.walk(end[0],end[1],null,.05,undefined,true);dirty=true;return}
 }
}
// Where Pip stands is part of the save.
function remember(){const {x,y,z}=pip.at;state.at=[x,z,pip.yaw,y].map(v=>+v.toFixed(2))}
// Pip goes up to a thing before using it. Indoors nothing is far away, so nobody has to wait for that.
function beside(id){
 const [o,x,y,z,yaw,,width]=targets[id],c=o.localToWorld(new V(x,y,z)),r=Math.min(2.2,.75+width*.26)
 return [c.x+sin(yaw)*r,c.z+cos(yaw)*r,c]
}
const cheapest=(list,cost)=>list.map(v=>[cost(v),v]).sort((a,b)=>a[0]-b[0])[0][1]
// How much stands right before the eyes at a place, for somebody who looks that way: walls, posts and such, the closer the worse. From `far` away on nothing counts.
function clutter(x,z,y,a,far=2.8,floor=pip.floor){
 const up=y+pip.eyes;let sum=0
 for(const k of [-.36,-.18,0,.18,.36])for(let t=.35;t<far;t+=.25)if(floor.cells.get(floor.at(x+sin(a+k)*t,z+cos(a+k)*t))?.some(([lo,hi,when])=>lo<up&&hi>up-.5&&(!when||when()))){sum+=.3/t;break}
 return sum
}
// Through Pip's eyes a thing is looked at from some way off, or stepping back from it would leave the nose against it.
// The point `c` belongs to the thing `o`, which is about `size` across and faces `yaw`. What is high up needs more room.
// Pip stays put where it can be seen well already, but what has to be within reach may be `most` away.
// Nothing when there is no better place than right beside it.
// A story knows how far away it is best seen from, `ideal`. It can be seen from any side, and it does not matter where Pip was.
function outlook(c,yaw,size,o,most=9,ideal=0){
 const {at,floor}=pip,air=wild(state.room),tall=2*Math.tan(sees()*pi/360),want=ideal||Math.min(most,Math.max(air?2.2:1.7,Math.min(3.4,.8*size/tall*Math.max(1,1.08*h/w)),(c.y-at.y-pip.eyes)/.7))
 // How far one can see from the eyes, `turn` away from the middle of the thing. Whatever belongs to the thing itself is not in the way.
 const fine=(x,z,y)=>{
  const a=Math.atan2(c.x-x,c.z-z),clear=(X,Y,Z,need)=>{
   peek.way.set(X-x,Y-peek.from.y,Z-z);const long=peek.way.length();peek.way.normalize()
   const hits=peek.intersectObjects(things()),hit=hits.find(firm);if(!hit||hit.distance>(need||long-.4))return true
   return hit.distance>.9&&hits.some(t=>Math.abs(t.distance-hit.distance)<.03&&within(t.object,o))
  }
  peek.from.set(x,y+pip.eyes,z)
  return [0,.25,-.25].every(k=>clear(c.x+k*size*cos(a),c.y,c.z-k*size*sin(a)))&&[.5,-.5].every(k=>clear(x+3*sin(a+k),peek.from.y-.6,z+3*cos(a+k),.8))
 }
 const off=(x,z)=>Math.hypot(x-c.x,z-c.z),here=off(at.x,at.z),side=Math.atan2(at.x-c.x,at.z-c.z)-yaw
 if(!ideal&&here>want-.7&&here<Math.min(want+1.6,most+.1)&&cos(side)>.3&&fine(at.x,at.z,at.y))return [at.x,at.z]
 const spots=[];for(let r=Math.max(Math.min(1.5,most-.3),want-1.9);r<Math.min(most+.2,Math.max(4.6,want+1.2));r+=.3)for(let k=ideal?-13:-5,n=-k;k<=n;k++){const x=c.x+sin(yaw+k*.24)*r,z=c.z+cos(yaw+k*.24)*r;spots.push([Math.abs(r-want)*(ideal?.4:1)+Math.abs(k)*.22+(ideal?0:.12*Math.hypot(x-at.x,z-at.z))+clutter(x,z,floor.base(x,z)>-9?floor.base(x,z):at.y,Math.atan2(c.x-x,c.z-z),r-.5),x,z])}
 // A search that finds no way has been everywhere one can get to, so the next spots need none of their own.
 let been;for(const [,x,z] of spots.sort((a,b)=>a[0]-b[0])){
  const y=floor.stand(x,z,floor.base(x,z)+.1,1.2);if(y===null||y<-9||been&&!been[floor.at(x,z)]||!fine(x,z,y))continue
  if(been||floor.route([at.x,at.z],[x,z],pip.foot,.15,air?world.pull:undefined).left<.4)return [x,z]
  been=floor.maze.done
 }
}
// Through Pip's eyes the story is seen from where Pip could stand as well, with nothing in the way. If there is no such place, it is seen as from outside.
function witness(eye,o){
 if(!eyes)return eye
 lookOut();const {at,yaw,width}=eye,spot=outlook(at,yaw,width,o,12,Math.max(2,Math.min(10,width*1.2)));if(!spot)return eye
 const [x,z]=spot,{floor}=pip
 return {...eye,...gazing(at,x,floor.stand(x,z,floor.base(x,z)+.1,1.2)+pip.eyes,z)}
}
// The camera at a point of its own, turned to `c`.
const gazing=(c,x,y,z)=>{const X=x-c.x,Y=y-c.y,Z=z-c.z,r=Math.hypot(X,Z);return {yaw:Math.atan2(X,Z),tilt:Math.atan2(Y,r),away:Math.hypot(r,Y),veil:0}}
function reach(id,then,tapped){
 const c=beside(id)[2],far=Math.hypot(pip.at.x-c.x,pip.at.z-c.z)
 // What somebody tapped they could see. So Pip only leans in to it, and stepping back leads to the same place and the same view as before. Out of doors that goes for what is close by.
 if(eyes&&tapped&&(far<5||!wild(state.room))){pip.halt();return then()}
 const look=()=>pip.face(c.x,c.z,c.y,.2),turn=Object.assign(()=>{look();then()},{at:c}),[o,,,,yaw,,size]=targets[id],spot=eyes&&outlook(c,yaw,size,o);let [x,z]=spot||beside(id)
 if(spot){
  if(Math.hypot(x-pip.at.x,z-pip.at.z)<.2){pip.halt();return turn()}
  // Whoever is looking at something already has no way to watch.
  if(focus||view||!wild(state.room)){pip.walk(x,z,look,.15,undefined,true);return then()}
  if(!pip.walk(x,z,turn,.15,undefined,true))turn();return
 }
 if(focus||view||far<1.2)return turn()
 // Whoever goes up to something does not walk out of a door that happens to lie on the way.
 if(!wild(state.room)){pip.walk(x,z,look,.45,undefined,true);return then()}
 if(far<3.3){pip.halt();return turn()}
 if(!pip.walk(x,z,turn,.5,undefined,true))turn()
}
// Walking about: which place this is, and whether there is a door in front of Pip's nose.
let bumped=null,noted=0,refused=-1e9
// Whether that place is right before a door, or in it. Then it returns where the door is.
function inDoor(d,x,z,far=.85){const t=threshold(d),u=x-t.x,w=z-t.z,deep=u*t.nx+w*t.nz;return deep>-.4&&deep<far&&Math.abs(u*t.nz-w*t.nx)<=t.half&&Math.abs(t.y-pip.at.y)<=1.6&&t}
function roam(now,moved){
 if(!moved)return
 const {x,z}=pip.at
 if(wild(state.room)){
  district(x,z)
  // The gate is lower than the eyes, so whoever walks into it is told what is in the way.
  if(!state.bolt&&Math.hypot(x-wicket.x,z-wicket.z)<1.5){if(z<wicket.z)say(unbolt(),4600);else if(now-refused>9000){refused=now;say('The gate is bolted from the other side.')}}
  if(now-noted>1500){noted=now;remember();save()}
 }
 const {yaw,pace:v}=pip;if(v<.4||pip.quiet)return
 let at=null
 for(const d of doors){
  if(!d.way||!inSight(d)||doorTo(d)===undefined)continue
  if(d.id==='up'){if(state.room===1&&pip.foot>1.7)at=d;continue}
  const t=inDoor(d,x,z);if(!t||sin(yaw)*t.nx+cos(yaw)*t.nz>-.5)continue
  // Nobody backs out through a door they cannot see.
  if(eyes&&!pip.led()&&sin(pip.az)*t.nx+cos(pip.az)*t.nz<.3)continue
  at=d
 }
 if(!at){bumped=null;return}
 if(at===bumped)return
 bumped=at;travel(doorTo(at))
}
// Which of the open-air places Pip is in. Between them the last one counts.
let barredAt=-1
function district(x,z){
 const i=world.room(x,z,state.room)
 entitle(i)
 if(i===undefined||i===state.room){barredAt=-1;return}
 if(barred(i)){if(barredAt!==i){barredAt=i;if(linked(state.room,i))state.seen={...state.seen,['w'+i]:true};const why=refusal(i);if(why)say(why)}return}
 nowIn(i)
}
function nowIn(i){barredAt=-1;state.room=i;entitle(i);was={...D};angle=info(i)?.angle??.54;markDoors();updateSky();sounds.room(i);bag();save();welcome(i)}
// Without a walk to watch, Pip is there at once and looks round then.
pip.landed=()=>roam(performance.now(),true);pip.waits=()=>dlg.open||!!show
// Which of the open-air places a thing stands in.
const site=id=>{const i=zones.findIndex((z,i)=>wild(i)&&targets[id]&&within(targets[id][0],z));return i<0?undefined:i}
// The nearest thing that can be used from here, with its name. The same key or button always uses it.
// It is for whoever steers Pip. A finger or a mouse goes straight to the thing itself.
let near=null,steering=false,handy
const named=()=>handy??=new Set([...fronts,...zones].flatMap(r=>{const all=[];r.traverse(o=>{if(o.userData.poke?.name)all.push(o)});return all}))
// Whoever taps the wall or the roof of a house wants to go there, and one goes to a house by its door. False when it has none.
function callAt({x,z}){
 const house=world.town.plots.find(([a,b,w,d,t])=>Math.abs((x-a)*cos(t)-(z-b)*sin(t))<w+.4&&Math.abs((x-a)*sin(t)+(z-b)*cos(t))<d+.4);if(!house)return false
 const [a,b,w,d]=house,near=p=>Math.hypot(p.x-a,p.z-b)<Math.hypot(w,d)+.9,at=o=>o.getWorldPosition(new V),off=o=>{const p=at(o);return Math.hypot(p.x-x,p.z-z)}
 const own=doors.find(d=>d.front!==undefined&&inSight(d)&&near(threshold(d)));if(own)return visit(own)
 const door=[...named()].filter(o=>o.userData.poke.name==='Knock'&&shows(o)&&near(at(o))).sort((p,q)=>off(p)-off(q))[0];if(!door)return false
 const p=door.localToWorld(new V(0,1,0));upTo(door,p,door.localToWorld(new V(0,1,1)).sub(p));return true
}
const visit=d=>{if(!seekOut(d.front)){const {x,z}=threshold(d);pip.face(x,z)}return true}
const hulls=new Map
function hull(o){
 const at=o.getWorldPosition(new V);let k=hulls.get(o)
 // An empty group only marks a spot. It counts as large as what it belongs to.
 if(!k){const b=new T.Box3;let whole=o;while(b.setFromObject(whole).min.x>b.max.x)whole=whole.parent
  const {min,max}=b;hulls.set(o,k={at,min,max,size:Math.max(max.x-min.x,max.z-min.z)})}
 return {x0:k.min.x+at.x-k.at.x,x1:k.max.x+at.x-k.at.x,z0:k.min.z+at.z-k.at.z,z1:k.max.z+at.z-k.at.z,top:k.max.y+at.y-k.at.y,size:k.size}
}
function offer(){
 const chip=$('#use');let best=null,least=1.75
 if(steering&&onFoot()&&!travelling&&!pip.seat&&!pip.led()){
  const {x,y,z}=pip.at,sx=sin(pip.yaw),sz=cos(pip.yaw),air=wild(state.room)
  const weigh=(id,c,far,at,o)=>{const l=Math.hypot(c.x-x,c.z-z)||1,ahead=((c.x-x)*sx+(c.z-z)*sz)/l,cost=far+.55*(1-ahead);if(eyes&&l>.6){const [X,,behind]=onto(new V(c.x,y+.9,c.z));if(behind||X<0||X>w)return}if(far<1.55&&cost<least){least=cost;best={id,at,o}}}
  for(const id in targets){
   const [o,a,b,c,yaw]=targets[id];if(!shows(o)||air&&!within(o,zones[state.room])||id==='cab'||id==='pal'&&!near)continue
   const p=o.localToWorld(new V(a,b,c)),k=hull(o);if(Math.abs(p.y-y-.8)>2.6)continue
   if(k.size>3){if((x-p.x)*sin(yaw)+(z-p.z)*cos(yaw)<0)continue;weigh(id,p,Math.hypot(p.x-x,p.z-z)-.5,p)}
   else weigh(id,p,Math.hypot(Math.max(k.x0-x,0,x-k.x1),Math.max(k.z0-z,0,z-k.z1)),new V((k.x0+k.x1)/2,k.top+.2,(k.z0+k.z1)/2))
  }
  // Things in the lanes that have a name can be used as well: a gate, a bench, somebody's front door.
  if(air)for(const o of named()){const {poke:k}=o.userData;if(!shows(o)||o.getWorldPosition(new V).distanceTo(pip.at)>4||k.until&&!barred(k.until))continue;const b=hull(o);weigh('',{x:(b.x0+b.x1)/2,z:(b.z0+b.z1)/2},Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.z0-z,0,z-b.z1))-(k.first?.7:0),null,o)}
  for(const d of doors){const to=doorTo(d);if(!d.way||to===undefined||!inSight(d)||d.id==='up')continue;const t=threshold(d);if((x-t.x)*t.nx+(z-t.z)*t.nz<-.2||Math.abs(t.y-y)>1.6)continue;weigh('door'+to,t,Math.hypot(t.x-x,t.z-z)-.4,new V(t.x,t.y+2.1,t.z))}
 }
 near=best;chip.hidden=!best;if(!best)return
 const to=best.id.startsWith('door')?+best.id.slice(4):undefined,name=best.o?best.o.userData.poke.name:to===undefined?targetNames[best.id]||'':wayName(to)+(locked(to)?', locked':'')
 if(chip.title!==name){chip.title=name;chip.innerHTML='<kbd>Space</kbd><span>'+name+'</span>';chip.setAttribute('aria-label',name)}
 // It lies at Pip's feet, where it never covers a clue.
 const [X,Y]=eyes?[w/2+Math.min(210,w*.18),h*.72]:onto(pip.at.clone());chip.style.transform='translate(-50%,0) translate('+Math.round(Math.max(90,Math.min(w-90,X)))+'px,'+Math.round(Math.max(110,Math.min(h-110,Y+16)))+'px)'
}
// Something with a name, seen from far away: Pip sets off for it. A house keeps its door shut until Pip is standing in front of it.
function seekOut(i,goal){
 if(world.room(pip.at.x,pip.at.z,state.room)===i)return false
 if(wild(i)&&linked(state.room,i)&&!barred(i)){travel(i,false,goal);return true}
 const door=wild(i)?null:doorway10(i),t=door?threshold(door):undefined,shut=i===12&&!linked(0,12),back=eyes?3:2.2,to=t?[t.x+t.nx*back,t.z+t.nz*back]:shut?[29.9,-22.3]:world.stops[i]
 const off=()=>Math.hypot(pip.at.x-to[0],pip.at.z-to[1]);if(!to||off()<3)return false
 const there=()=>{admire(i,t,goal);if(shut)say('The bridge is closed.');else if(off()>2.4)say('The river is in the way.')},way=pip.walk(to[0],to[1],there,.45,world.pull,true)
 if(!way)there()
 else if(way===true&&!reduce)say('Off to '+theRoom(i)+'.')
 return true
}
// A tap on the ground, and Pip walks there.
function strollTo(x,y){
 const solid=contact(x,y),{from,way}=ray;let far=solid?.distance??200,to=null,bare=true
 if(wild(state.room)){
  // Seen from the side a door is only a sliver.
  const edge=eyes&&!solid&&doors.find(d=>{if(d.front===undefined||!inSight(d))return;const t=threshold(d),[X,Y,behind]=onto(new V(t.x,t.y+1.1,t.z));return !behind&&Math.abs(X-x)<44&&Math.abs(Y-y)<130&&Math.hypot(t.x-from.x,t.z-from.z)<14});if(edge)return visit(edge)
  // A house or a hill in the line of sight is what was meant, not the meadow behind it.
  const sees=world.clear(from,way,far),i=world.landmark(from,way,Math.min(far,sees+1));if(i!==undefined&&seekOut(i,eyes&&wild(i)&&tapped(zones[i])))return true
  to=world.spot(from,way,Math.min(far,sees+.7));bare=!!to
  to||=(solid||sees<far)&&from.clone().addScaledVector(way,Math.min(far,sees))
 }
 else if(way.y<0||eyes&&solid){const floor=way.y<0?(from.y-.05)/-way.y:Infinity;bare=floor<far+.15;to=from.clone().addScaledVector(way,Math.min(far,floor))}
 // The sea answers with a splash.
 if(wild(state.room)&&way.y<0&&(!to||world.ground(to.x,to.z)<world.tide-.15)&&(from.y-world.tide)/-way.y<far+1){
  for(const [f,d,lag,v] of noises.splash)tone(f,d,lag,v)
  if(state.room===12)say('Cold. It goes down further than it looks.')
  return true
 }
 if(!to)return false
 // In front of a wall Pip's own eyes would see nothing but the wall. And only a tap on the doorway itself leads through a door.
 const off=Math.hypot(to.x-pip.at.x,to.z-pip.at.z),out=doors.some(d=>d.way&&d.id!=='up'&&inSight(d)&&doorTo(d)!==undefined&&inDoor(d,to.x,to.z,.4))
 if(eyes&&!bare){
  if(wild(state.room)&&callAt(to))return true
  if(goSee(to,solid?.object,4,solid?.face))return true
 }
 else{
  // Through Pip's eyes a walk ends with the view still the way that was tapped, and not with a post or a wall right before it.
  const u=(to.x-pip.at.x)/(off||1),v=(to.z-pip.at.z)/(off||1),{floor}=pip;let end=[to.x,to.z],least=9
  if(eyes&&off>1&&!out)for(let back=0;back<2.5;back+=.4)for(const side of [0,.45,-.45,.9,-.9]){
   const x=to.x-u*back+v*side,z=to.z-v*back-u*side,y=floor.stand(x,z,to.y,1.2);if(y===null||Math.abs(y-to.y)>.5)continue
   const cost=clutter(x,z,y,Math.atan2(u,v))+.25*back+.3*Math.abs(side);if(cost<least){least=cost;end=[x,z]}
  }
  if(pip.walk(...end,eyes&&off>1?()=>{if(!pip.looked())pip.face(end[0]+u*4,end[1]+v*4)}:null,.3,world.pull,!out))return true
 }
 if(wild(state.room)&&!state.bolt&&Math.hypot(wicket.x-pip.at.x,wicket.z-pip.at.z)<3.5&&to.z<wicket.z!==pip.at.z<wicket.z){knock(wicket.g);return true}
 if(off<3)return false
 tone(150,.05,0,.03);say('There is no way over there from here.',1800);return true
}
// What was tapped in a place far off: the thing itself, if it has a name, and where in the picture.
function tapped(zone){
 const all=[];zone.traverse(o=>{if(o.isMesh&&shows(o))all.push(o)})
 const hit=ray.intersectObjects(all)[0],id=hit&&real(keyOf(hit.object)||'');return hit&&{id:targets[id]?id:'',at:ray.from.clone().addScaledVector(ray.way,hit.distance)}
}
function use(){
 if(!near){steering=true;offer();if(!near)return}
 const {id,o}=near;clickFeedback();if(o){pip.halt();const {x0,x1,z0,z1}=hull(o);return upTo(o,new V((x0+x1)/2,pip.at.y,(z0+z1)/2))}
 id.startsWith('door')?travel(+id.slice(4)):(pip.halt(),tap(id))
}
// Mica flies beside Pip out of doors, and comes down when Pip stands about for a while.
const wing=new V;let idleFrom=0,flown=0
function accompany(now,dt){
 pal.visible=!!D.enter&&!D.name&&!blocks(pal.position);if(!pal.visible)return
 if(pal.parent!==scene){scene.add(pal);pal.position.copy(pip.at).add(new V(0,2,0))}
 if(pip.pace>.1)idleFrom=now
 const rests=now-idleFrom>1500||reduce,r=rests?.95:.75,off=eyes?Math.hypot(wing.x-pip.at.x,wing.z-pip.at.z):0
 // Through Pip's eyes nobody would see them there. They fly ahead, and wait where they have come down.
 // When Pip turns to something else, they get out of the way.
 const [X,Z]=pip.aim||[wing.x,wing.z],to=Math.atan2(X-pip.at.x,Z-pip.at.z),hides=Math.hypot(X-wing.x,Z-wing.z)>1.2&&cos(Math.atan2(wing.x-pip.at.x,wing.z-pip.at.z)-to)>(portrait()?.96:.88);pip.aim=null
 if(!off||pip.pace>.1||off>5||off<1.6||hides)for(const [turn,far] of [...eyes?[.64,-.64,1,-1].map(t=>[t*(portrait()?.5:1),3.3]):[],[-pi/2-.5,r]]){const a=(hides?to:pip.yaw)+turn;wing.set(pip.at.x+sin(a)*far,0,pip.at.z+cos(a)*far);if(far===r||world.floor.stand(wing.x,wing.z,pip.at.y)!==null)break}
 wing.y=rests?Math.max(pip.at.y-.3,world.ground(wing.x,wing.z))+.1:pip.at.y+(eyes?1.9:1.35)+(reduce?0:.07*sin(now*.006))
 // A bench has room for two.
 const s=pip.seat?.(),room=s?.[5]
 if(room&&eyes){const x=s[0]+sin(s[3]+.7)*2.6,z=s[2]+cos(s[3]+.7)*2.6;wing.set(x,world.ground(x,z)+.1,z)}
 else if(room)wing.set(s[0]+cos(s[3])*room,s[1]+.06,s[2]-sin(s[3])*room)
 const k=reduce?1:1-Math.exp(-dt*.0062);pal.userData.figure.flies=+(!rests||pal.position.y-wing.y>.12||pal.position.distanceTo(wing)>.6);pal.position.lerp(wing,k);if(pal.position.distanceTo(wing)>.02)dirty=true
 const want=room&&!eyes?s[3]:!rests?pip.yaw:eyes?Math.atan2(pip.at.x-pal.position.x,pip.at.z-pal.position.z):az,by=Math.atan2(sin(want-pal.rotation.y),cos(want-pal.rotation.y));pal.rotation.y+=by*(reduce?1:k*1.1);pal.rotation.x=rests?0:.22
}
// A new game opens high over the bay and comes down behind Pip, who stands at the garden gate.
const FLIGHT=9000
function fly(now){
 const t=Math.min(1,(now-depart)/FLIGHT),k=t*t*t*(t*(t*6-15)+10),end=pip.head,far=Math.exp(Math.log(118)*(1-k)+Math.log(eyes?.05:pip.near)*k)
 center.set(end.x*k+4*(1-k),end.y*k+6*(1-k),end.z*k-20*(1-k));az=pip.az-1.15*(1-k)**1.4;pitch=pip.pitch*k+.52*(1-k);fov=portrait()?60:50;if(eyes)fov+=(sees()-fov)*k;span=2*far*Math.tan(fov*pi/360)
 const {l,r,t:top,b}=clear,rest=1-k;shiftX=(w/2-(l+r)/2)/h*rest;shiftY=((top+b)/2-h/2)/h*rest;dirty=true
}
// All moving parts live in the same coordinates as the furniture.
// The enamel keys confirm a press. Separate counters retain the sequence.
const faces=Array.from({length:6},(_,i)=>{
 const c=document.createElement('canvas');c.width=96;c.height=128
 const ctx=c.getContext('2d')
 ctx.fillStyle='#102837';ctx.fillRect(0,0,96,128)
 ctx.fillStyle=i?'#ffe29c':'#68868c'
 if(i){ctx.font='600 100px Fraunces,Georgia,serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(i,48,56)}
 else ctx.fillRect(26,81,44,7)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 return new T.MeshBasicMaterial({map})
})
function counter(p,x,y,z,w,h,flat){
 const g=group(p,x,y,z)
 if(flat)g.rotation.x=-pi/2
 g.width=w
 box(g,gold,0,0,0,w,h,.035)
 box(g,navy,0,0,.02,w-.034,h-.028,.014)
 g.digits=Array.from({length:6},()=>{
  const digit=mesh(g,new T.PlaneGeometry(1,h-.046),navy,0,0,.029)
  digit.material=faces[0]
  return digit
 })
 return g
}
const postStrip=counter(mail,0,1.973,.474,1.008,.225,false)
const scoreStrip=counter(chest,0,.917,.504,1.52,.205,true)
function showDigits(strip,input,count){
 const step=(strip.width-.08)/count
 strip.digits.forEach((m,i)=>{
  m.visible=i<count;m.position.x=(i-(count-1)/2)*step
  m.scale.x=Math.min(step*.85,.145)
  m.material=faces[(input[i]??-1)+1]
 })
}
function parts(parent,id,n,x,y,z){return group(parent,x,y,z,0,'part/'+id+'/'+(typeof n==='number'?'tile'+n:n))}
function nameplate(parent,str,x,y,z,w,h,flat=false){
 return art(parent,x,y,z,w,h,c=>{fill(c,'#193b46');caption(c,str,'#ffdf92')},flat)
}
const leaves=[],pipes=[],facets=[],railStops=[],keys=[],pulls=[],townLights=[],spools=[],pinsFilm=[],strips=[],sockets={}
function socket(parent,id,item,x,y,z,r){
 const g=parts(parent,id,item,x,y,z)
 disk(g,gold,0,0,0,r,.04)
 disk(g,navy,0,0,.028,r*.82,.035)
 art(g,0,0,.053,r*1.45,r*1.45,c=>{
 fill(c,'#193b46')
 if(typeof Path2D!=='undefined'){
 c.scale(2,2);c.strokeStyle='#ffdf92';c.lineWidth=3
 c.stroke(new Path2D(({Winder:'M24 39V22C-1 25 8 1 19 11L24 22L30 11C41 1 47 25 24 22',Prism:'M5 38L24 6L43 38ZM24 6L17 38',Reel:'M24 6a18 18 0 1 0 .1 0M24 18a6 6 0 1 0 .1 0',Belt:'M5 21a19 12 0 1 0 38 0a19 12 0 1 0-38 0M5 21v7a19 12 0 1 0 38 0v-7',Bulb:'M17 34C16 25 10 27 10 17a14 14 0 1 1 28 0C38 26 31 26 31 34ZM18 40H30'})[item]))
 }},false,true)
 sockets[item]=g
}
for(let side of [-1,1]){
 let g=group(sink,side*1.74,.78,1.02,0,'pipes')
 const {panel,pull}=joinery(make);box(g,teal,-side*.86,0,0,1.71,1.36,.09);panel(g,teal,-side*.86,0,.045,1.5,1.14);pull(g,-side*1.65,0,.05,.055);for(const y of [-.5,.5])cyl(g,gold,-side*.02,y,.05,.035,.2,.035,10);leaves.push(g)
}
box(sink,navy,0,.78,.91,3.5,1.37,.04)
for(let i=0;i<15;i++){
 let g=parts(sink,'pipes',i,(i%5-2)*.44,1.2-(i/5|0)*.42,.94)
 let rotor=group(g)
 box(g,blue,0,0,0,.425,.405,.02)
 for(let k of ports(i,Array(15).fill(0))){
 let arm=group(rotor);arm.rotation.z=-k*pi/2
 box(arm,oak,0,.107,.035,.12,.216,.06)
 }
 disk(rotor,gold,0,0,.065,.103)
 let cap=disk(rotor,navy,0,0,.09,.07)
 pipes.push({rotor,cap})
}
const gauges=[-1,1].map((side,i)=>{
 art(sink,side*1.42,1.14,1.01,.49,.186,c=>{
  fill(c,i?'#ffcf76':'#86e3ff');caption(c,i?'OUT':'IN','#123343')
 })
 const g=parts(sink,'pipes',15+i,side*1.42,.78,.99)
 disk(g,gold,0,0,0,.222)
 return Array.from({length:5},(_,n)=>art(g,0,0,.026,.37,.37,c=>{
  fill(c,'#163548');label(c,n,50,51,62,'#ffedbc')
 },false,true))
})
disk(sink,0x58ceff,-1.18,1.2,.97,.12);disk(sink,gold,1.18,.36,.97,.12)
for(let i=0;i<5;i++){
 let g=parts(chest,'music',i,(i-2)*.316,.88,0)
 box(g,cream,0,0,0,.282,.115,.82);box(g,gold,0,.062,-.26,.25,.018,.24)
 nameplate(g,String(i+1),0,.066,.135,.213,.27,true);keys.push(g)
}
socket(chest,'music','Winder',0,.44,.57,.235)
art(lid,0,-.009,.5,1.58,.5,c=>{
 fill(c,'#193b46');caption(c,'PLAY BACKWARDS','#ffdf92')
},true).rotation.x=pi/2
function stamp(kind){return c=>{
  const ink='#ffdb81',bg='#193745'
  fill(c,bg)
  if(!kind){dot(c,48,50,39,ink);dot(c,68,36,34,bg)}
  if(kind===1){dot(c,50,50,23,ink);for(let j=0;j<8;j++){const x=cos(j*pi/4),y=sin(j*pi/4);line(c,ink,8,50+30*x,50+30*y,50+45*x,50+45*y)}}
  if(kind===2){c.fillStyle=ink;c.beginPath();for(let j=0;j<10;j++){const r=j%2?20:48;c.lineTo(50+r*sin(j*pi/5),50-r*cos(j*pi/5))}c.fill()}
 }}
const engine=group(train,0,0,0,0,'train')
box(engine,0xb94024,0,.14,0,.47,.19,.24);box(engine,navy,-.13,.28,0,.21,.16,.24);cyl(engine,gold,.14,.28,0,.055,.19)
for(const [a,b] of switches){
 const at=i=>[(i%3-1)*1.17,((i/3|0)-1)*.78],[x,z]=at(a),[X,Z]=at(b),way=group(train,(x+X)/2,.016,(z+Z)/2,Math.atan2(z-Z,X-x))
 for(const k of [-.05,.05])box(way,dark,0,.006,k,Math.hypot(X-x,Z-z),.03,.03)
}
for(let i=0;i<9;i++){
 let x=(i%3-1)*1.17,z=((i/3|0)-1)*.78
 for(let k of [-1,1]){
 if(i%3<2)box(train,dark,x+.58,.018,z+k*.065,1.15,.03,.026)
 if(i<6)box(train,dark,x+k*.065,.018,z+.39,.026,.03,.77)
 }
 let g=parts(train,'train',i,x,.075,z)
 let stop=box(g,gold,0,0,0,.78,.089,.45)
 nameplate(g,trainNames[i],0,.05,0,.71,.37,true)
 if([2,4,6].includes(i))art(g,.34,.061,.16,.19,.19,stamp(({2:1,4:2,6:0})[i]),true)
 railStops.push({g,stop})
}
const optical=group(mirror,0,2,.145,0,'light')
// Light on its way over glass: bright in the middle, soft at the sides.
const gleam=paint(c=>{const g=c.createLinearGradient(0,0,100,0);for(const [at,a] of [[0,0],[.3,.16],[.42,.55],[.5,1],[.58,.55],[.7,.16],[1,0]])g.addColorStop(at,'rgba(255,'+Math.round(196+50*a)+','+Math.round(96+130*a)+','+a+')');c.fillStyle=g;c.fillRect(0,0,100,100)})
const shining=new T.MeshBasicMaterial({map:gleam,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
function streak(p,x,y,z,n,turn=0,w=.13){const m=mesh(p,new T.PlaneGeometry(w,n),light,x,y,z);m.material=shining;m.rotation.z=turn;m.castShadow=m.receiveShadow=false;m.raycast=()=>{};return m}
mesh(optical,new T.CylinderGeometry(.81,.81,.04,80),navy,0,0,0).rotation.x=pi/2
for(let i=0;i<9;i++){
 let g=parts(optical,'light',i,(i%3-1)*.41,(1-(i/3|0))*.41,.05)
 disk(g,blue,0,0,0,.15);nameplate(g,trainNames[i],0,-.205,.115,.335,.108)
 const vane=box(g,cream,0,0,.038,.3,.05,.066)
 const pin=disk(g,gold,0,0,.086,.046)
 const beam=group(g,0,0,.09);streak(beam,0,.103,.004,.224)
 const incoming=group(g,0,0,.09);streak(incoming,0,.103,.004,.224)
 facets.push({g,vane,pin,beam,incoming})
}
socket(mirror,'light','Prism',-.85,2.41,.24,.19)
const receivers=[.41,-.41].map(y=>disk(optical,gold,.77,y,.04,.088))
const splitter=box(optical,0x58ceff,-.41,.41,.19,.127,.127,.035)
splitter.name='part/light/tile0'
splitter.rotation.z=pi/4
const branch=streak(optical,-.41,.31,.145,.213)
branch.name=splitter.name
streak(optical,-.66,.41,.14,.21,pi/2)
const jewel=mesh(optical,new T.OctahedronGeometry(.146),0x62eeee,-.85,.41,.16)
box(desk,dark,0,.46,.1,2.1,.9,.9)
for(let i=0;i<6;i++){
 const x=i%2?.51:-.51,y=.751-(i/2|0)*.284
 let g=parts(desk,'drawers',i,x,y,.55)
 box(g,wood,0,0,-.23,.98,.272,.53)
 box(g,oak,0,0,.048,.95,.25,.032)
 ball(g,gold,0,0,.09,.061)
 art(g,i%2?.22:-.22,0,.073,.233,.233,stamp([0,1,2,1,2,0][i]))
 pulls.push(g)
}
const filmBody=group(projector,0,0,.47,0,'film')
for(let i=0;i<2;i++){
 let g=group(projector,i? .63:-.63,1.53,0,0,'film')
 disk(g,dark,0,0,0,.5,.24)
 for(const z of [-.12,.12]){disk(g,gold,0,0,z,.55,.035);const rim=mesh(g,new T.TorusGeometry(.545,.026,8,48),gold,0,0,z);rim.castShadow=false;for(let j=0;j<6;j++)disk(g,dark,.344*sin(j*pi/3),.344*cos(j*pi/3),z*1.22,.109,.02)}
 disk(g,gold,0,0,-.16,.1,.08);spools.push(g)
}
socket(projector,'film','Reel',-.63,1.53,.18,.34)
socket(filmBody,'film','Bulb',-.99,.53,0,.207)
socket(filmBody,'film','Belt',.99,.53,0,.207)
const fittedBelt=group(projector,0,1.53,.219,0,'film')
for(let i of [-1,1])box(fittedBelt,dark,0,i*.17,0,1.25,.044,.04)
const lampEye=disk(filmBody,light,-.99,.53,.05,.18)
for(let i=0;i<6;i++){
 let g=parts(filmBody,'film',i,(i%3-1)*.52,i<3?.77:.26,0)
 disk(g,gold,0,0,.03,.15)
 pinsFilm.push(disk(g,blue,0,0,.076,.094))
 strips.push(box(filmBody,dark,0,0,.059,1,.074,.018))
}
const hub=parts(projector,'film',7,-.63,1.53,.3)
disk(hub,gold,0,0,0,.23)
art(hub,0,0,.026,.4,.4,c=>{
 fill(c,'#173847');line(c,'#ffdc8a',9,50,80,50,21,24,47);line(c,'#ffdc8a',9,50,21,76,47)
},false,true)
const switcher=parts(filmBody,'film',6,1.085,.52,.05)
box(switcher,gold,0,0,0,.56,.91,.12)
box(switcher,navy,0,0,.07,.49,.84,.045)
const pilot=disk(switcher,cream,0,.315,.114,.068)
// The lever is a glass key. It lights up when the film can run.
const playGlow=mesh(switcher,new T.PlaneGeometry(1.5,1.25),light,0,.06,.23);playGlow.material=new T.MeshBasicMaterial({map:paint(c=>{const g=c.createRadialGradient(50,50,8,50,50,50);g.addColorStop(0,'#ffd884ff');g.addColorStop(.45,'#ffb84d88');g.addColorStop(1,'#ffb84d00');fill(c,g)}),transparent:true,depthWrite:false,blending:T.AdditiveBlending});playGlow.raycast=()=>{};playGlow.castShadow=playGlow.receiveShadow=false
const playLever=group(switcher,0,.06,.15)
box(playLever,gold,0,0,0,.465,.318,.10)
art(playLever,0,0,.056,.33,.26,c=>{
 fill(c,'#ffbf54');c.fillStyle='#153444';c.beginPath();c.moveTo(32,12);c.lineTo(83,50);c.lineTo(32,88);c.fill()
})
art(switcher,0,-.268,.105,.445,.191,c=>{fill(c,'#193b46');caption(c,'PLAY','#ffe7a6')})
// Each roof shows which stop it stands for: counted from Start at dusk and from Home at dawn.
const stopNumbers=Array.from({length:9},(_,n)=>new T.MeshBasicMaterial({map:paint(c=>{fill(c,'#193b46');label(c,n+1,50,55,82,'#ffdf92')})}))
const phasePlate=[0,1].map(i=>nameplate(town,i?'DAWN':'DUSK',0,.08,1.7,1.1,.29,true))
for(let i=0;i<9;i++){
 const g=parts(town,'final',i,(i%3-1)*1.23,0,((i/3|0)-1)*.99)
 // A lawn, a step, a door at the side, windows all round and five rows of tiles.
 box(g,0x7a9f58,0,.012,0,1.06,.024,.9);box(g,0x9b929a,0,.045,0,.78,.05,.7);box(g,cream,0,.215,0,.72,.35,.64);box(g,dark,0,.372,0,.8,.035,.72)
 for(let j=0;j<5;j++){const m=cyl(g,j%2?tinge(wood,1.18):wood,0,.4+j*.112,0,.65*(1-(j+1)/5.6),.13,.65*(1-j/5.6)+.015,4);m.rotation.y=pi/4}
 box(g,0xa5452d,.17,.72,-.17,.1,.3,.1);box(g,dark,.17,.88,-.17,.13,.03,.13)
 for(const [a,far,list] of [[0,.32,[]],[pi,.32,[-.18,.18]],[pi/2,.36,[-.15,.15]],[-pi/2,.36,[-.17]]]){const f=group(g,0,0,0,a);for(const x of list){box(f,wood,x,.24,far,.17,.2,.02);box(f,0x25435f,x,.24,far+.006,.13,.16,.02);box(f,cream,x,.24,far+.012,.014,.16,.02);box(f,cream,x,.24,far+.012,.13,.014,.02)}
  if(a<0){box(f,i%2?teal:0xa4402f,.14,.19,far,.17,.28,.025);ball(f,gold,.19,.19,far+.02,.014)}}
 box(g,wood,0,.23,.325,.37,.34,.03);box(g,oak,0,.07,.35,.4,.03,.07);for(const x of [-.4,.4])ball(g,0x4f8447,x,.07,.36,.08,.075,.08)
 cyl(g,gold,0,.93,0,.05,.05,.1,10);const lantern=ball(g,gold,0,1.03,0,.115)
 const pane=box(g,gold,0,.23,.33,.31,.28,.05);box(g,wood,0,.23,.357,.018,.28,.01);box(g,wood,0,.23,.357,.31,.018,.01)
 const stop=mesh(g,new T.PlaneGeometry(.27,.27),gold,0,.565,.322);stop.rotation.x=-.61;stop.castShadow=false
 townLights.push({g,lantern,pane,stop})
}
const activeMachine={
 mail:[mail,0,1.65,.5,.33,.04,1.9],
 photos:[photos,0,0,0,pi/2,.04,4.6,6.7],
 pipes:[sink,0,.8,.96,.51,.08,3.45],
 music:[chest,0,.82,0,.63,1.12,2.55],
 train:[train,0,.08,0,.22,1.42,4.12],
 light:[mirror,0,2,.2,.73,.035,2.08],
 drawers:[desk,0,.5,.6,pi/2+.3,.34,2.34],
 film:[projector,0,1.03,.45,.22,.09,3.24],
 final:[town,0,.32,0,.22,1.25,4.55]
}
function paintParts(ease,now){
 winding.visible=!!fitted.Winder
 winding.rotation.z=ease(winding.rotation.z,-(state.wound||0)*pi)
 sunRay.visible=!!D.light
 filmGlow.visible=!!D.film&&state.room===6
 projector.parent.visible=!(D.film&&focus?.id==='film')

 const age=now-pressTime
 const down=age<245&&age>=0&&pressView===view
 if(down)dirty=true
 for(const [k,g] of Object.entries(sockets)){
  g.visible=!fitted[k]
  const want=g.visible&&held(k),beat=want&&view&&!reduce&&shows(g)
  g.children[0].material=mats.get(want?light:gold);g.scale.setScalar(beat?1+.08*sin(now*.006):1)
  if(beat)stir(now)
 }
 if(!state.room)catches.forEach((m,i)=>{
  const lit=view==='mail'&&down&&pressed===i
  m.parent.position.z=ease(m.parent.position.z,lit?.444:.465)
  m.material=mats.get(lit?light:navy)
  ringer[i].material=mats.get(lit?0x58ceff:gold)
 })
 if(!state.room){
  homeLights.forEach((g,i)=>g.visible=!!D[chapterOne[i+1]])
  flag.rotation.x=ease(flag.rotation.x,D.mail?0:-1.75)
 }
 for(const g of feathers)g.visible=!!state.delivered
 if(state.room===1){
  for(const m of showLights)m.visible=!!D.photos
  // A picked picture comes off the wall and hangs a little crooked until it is put somewhere.
  hangings.forEach((g,i)=>{const up=view==='photos'&&pick===i;g.scale.setScalar(ease(g.scale.x,up?1.09:1));g.position.z=ease(g.position.z,up?.3:0);g.rotation.z=ease(g.rotation.z,up?-.045:0)})
 }
 if(state.room===3){
 water.visible=!!D.pipes
 steam.forEach((g,i)=>{
  const t=reduce?.2+i*.13:(now*.00042+i/6)%1
  g.visible=!!D.pipes;g.position.set((i%2?.62:-.62)+.12*sin(t*5+i*2),2.42+t*1.15,0);g.scale.setScalar(.35+1.1*sin(Math.min(1,t*1.15)*pi))
 })
 gauges.forEach((faces,i)=>faces.forEach((m,n)=>m.visible=n===state.valves[i]))
 const a=pieces.pipes||fresh('pipes'),t=trace('pipes',a)
 leaves.forEach((g,i)=>g.rotation.y=ease(g.rotation.y,(view==='pipes'||D.pipes)?(i?1:-1)*1.95:0))
 pipes.forEach(({rotor,cap},i)=>{
 rotor.rotation.z=ease(rotor.rotation.z,-a[i]*pi/2)
 cap.material=mats.get(t.path.includes(i)?0x58ceff:navy)
 })
 }
 if(state.room===5){
 lid.rotation.x=ease(lid.rotation.x,state.wound&&!state.lidClosed?-2.02:0)
 dancer.visible=!!D.music&&!state.lidClosed;dancer.position.y=ease(dancer.position.y,dancer.visible?.9:.4)
 if(!reduce)dancer.rotation.y=now*.0012
 keys.forEach((g,i)=>{
  const lit=down&&pressed===i
  g.position.y=ease(g.position.y,lit?.83:.88)
  g.children[0].material=mats.get(lit?0x58ceff:cream)
 })
 }
 if(state.room===2){
 let a=pieces.train||[0]
 railStops.forEach(({g,stop},i)=>stop.material=mats.get(a.includes(i)?0x58ceff:gold))
 // The engine faces the way it is going. Once the route is right it keeps running it, there and back.
 let [from,to,along]=[a.at(-2)??a[0],a.at(-1),1]
 if(D.train&&!reduce){
  const n=routeOrder.length-1,t=now*.0008%(2*n),s=t<n?t:2*n-t,k=Math.min(n-1,Math.floor(s));[from,to]=t<n?[routeOrder[k],routeOrder[k+1]]:[routeOrder[k+1],routeOrder[k]];along=t<n?s-k:1-s+k
  if(focus)stir(now)
 }
 const p=railStops[from].g.position,q=railStops[to].g.position,x=p.x+(q.x-p.x)*along,z=p.z+(q.z-p.z)*along-.27
 engine.position.set(D.train?x:ease(engine.position.x,x),.12,D.train?z:ease(engine.position.z,z))
 if(from!==to){const want=Math.atan2(p.z-q.z,q.x-p.x);engine.rotation.y=ease(engine.rotation.y,engine.rotation.y+Math.atan2(sin(want-engine.rotation.y),cos(want-engine.rotation.y)))}
 }
 if(state.room===4){
 const a=pieces.light||fresh('light'),t=trace('light',a)
 jewel.visible=!!fitted.Prism
 branch.visible=!!fitted.Prism&&t.split
 receivers.forEach((m,i)=>m.material=mats.get(t.ends.includes(i?8:2)&&fitted.Prism?light:gold))
 facets.forEach(({pin,vane,beam,incoming},i)=>{
 const j=t.path.indexOf(i),lit=j>=0&&fitted.Prism
 pin.material=mats.get(lit?light:navy)
 vane.visible=a[i]%3!==2
 vane.rotation.z=ease(vane.rotation.z,a[i]%3===0?-pi/4:pi/4)
 incoming.visible=beam.visible=!!lit
 beam.rotation.z=-t.lines[j]*pi/2||0
 incoming.rotation.z=-(t.entry[j]+2||0)*pi/2
 })
 pulls.forEach((g,i)=>g.position.z=ease(g.position.z,pieces.drawers?.includes(i)?1.02:.55))
 }
 if(state.room===6){
 const a=pieces.film||[]
 spools[0].visible=!!fitted.Reel;lampEye.visible=!!fitted.Bulb
 fittedBelt.visible=!!fitted.Belt;switcher.visible=!!fitted.Belt
 hub.visible=!!fitted.Reel
 hub.rotation.z=ease(hub.rotation.z,state.flipped?pi:0)
 const ready=filmReady()||D.film
 pilot.material=mats.get(ready?0x58ceff:cream)
 playLever.position.y=ease(playLever.position.y,D.film?-.06:.06)
 playGlow.visible=!!ready&&!D.film;playLever.children[0].material=mats.get(playGlow.visible?light:gold);playGlow.material.opacity=reduce?.8:.65+.3*sin(now*.006)
 playLever.scale.setScalar(ready&&!D.film&&!reduce?1+.05*sin(now*.006):1)
 if(ready&&view==='film'&&!reduce)stir(now)
 for(let s of spools)s.rotation.z=D.film&&!reduce?-now*.002:ease(s.rotation.z,-a.length*.48)
 pinsFilm.forEach((m,i)=>m.material=mats.get(a.includes(i)?light:blue))
 strips.forEach((s,i)=>{
 s.visible=i<a.length
 if(!s.visible)return
 let p=i?pinsFilm[a[i-1]].parent.position:new V(-.63,1.37,0),q=pinsFilm[a[i]].parent.position
 s.position.set((p.x+q.x)*.5,(p.y+q.y)*.5,.058)
 s.scale.x=p.distanceTo(q);s.rotation.z=Math.atan2(q.y-p.y,q.x-p.x)
 })
 }
 if(state.room===7){
 const over=now<night,dawn=state.dusk&&!over,a=over?goalWindows:pieces.final||fresh('final');if(over)dirty=true
 phasePlate.forEach((m,i)=>m.visible=i===Number(dawn))
 townLights.forEach(({g,lantern,pane,stop},i)=>{
 const n=routeOrder.indexOf(i);stop.material=stopNumbers[dawn?8-n:n]
 const lit=lightWave===null?a[i]:routeOrder.indexOf(i)<=lightWave
 lantern.material=pane.material=mats.get(lit?light:navy)
 g.position.y=ease(g.position.y,down&&pressed===i?-.12:0)
 })
 }
}

for(const [id,{at:f,y,w,h,z},color] of [['to13',world.town.post,tints.red],['to11',world.town.cabin,teal],['to16',world.town.dome,teal]]){
 const leaf=hang(f,id,-1,z,w,h,{y,depth:.6});f.name=id;fronts.push(f);doors.at(-1).front=+id.slice(2)
 box(leaf,color,0,y+h/2,z,w,h,.1);box(leaf,light,0,y+h*.76,z+.06,w*.54,h*.22,.02);for(const s of [-1,1])raised(leaf,color,s*w*.21,y+h*.26,z+.05,w*.34,h*.36);box(leaf,gold,-w*.06,y+h*.53,z+.06,w*.3,.07,.02);box(leaf,wood,0,y+h*.76,z+.07,.03,h*.22,.02);box(leaf,wood,0,y+h*.76,z+.07,w*.54,.03,.02);ball(leaf,gold,w*.34,y+h*.46,z+.08,.055)
}
// The evening local, and what it takes to let people in.
const evening=local({...make,batch},world.land);world.wilds.add(evening.root);evening.block(world.floor);fronts.push(evening.root)
evening.leaf.updateWorldMatrix(true,true);fitDoor({leaf:evening.leaf,to:10,turn:-1.3,depth:.7})
// The gate on the western footbridge has its bolt on the far side.
fronts.push(...world.town.pets);world.town.pets=fronts
const {wicket}=world.town;can(wicket.g,'wood',.012,(D,s)=>s.bolt?performance.now()-slid>2000?'It swings both ways now.':'':pip.at.z<wicket.z?unbolt():'It is bolted from the other side.');Object.assign(wicket.g.userData.poke,{name:'Gate',close:1.7});fronts.push(wicket.g)
const lost=post({...make,batch,embody,scene:world.wilds},world,{D,state,fronts,pip,pal,bird,say,panel,save:()=>{save();bag()},tone,redraw:()=>{dirty=true},idle:()=>onFoot()&&wild(state.room)&&!travelling&&msg.hidden})
world.floor.solid([[wicket.x-.9,wicket.z],[wicket.x+.9,wicket.z]],wicket.y-.5,wicket.y+1.2,()=>!state.bolt,true)
function paintWicket(ease){wicket.leaf.rotation.y=ease(wicket.leaf.rotation.y,state.bolt?1.75:0);wicket.bolt.position.x=ease(wicket.bolt.position.x,state.bolt?.95:1.2)}
let slid=0
function unbolt(){slid=performance.now();state.bolt=true;tone(196,.07,0,.06);tone(147,.12,.12,.06);dirty=true;save();return 'You slide the bolt back. Now you can walk all the way round.'}
// The engine that got her name back leads the way from then on, with Grandpa's place in her cab.
function couple({engine}){world.wilds.add(engine);evening.lead=engine;engine.add(cabby);cabby.position.set(-1.12,1,.56);if(evening.berth)evening.put(evening.s)}
// Grandpa drives it. Once the tower is going he leans out of the cab and waves, until you have said goodbye.
const cabTalk=talker(),cabby=can(group(evening.cars[0],1.36,1.14,.84),'horn',.02,()=>cabTalk('“Follow the sign, Pip. The platform is that way.”','“No hurry. We are on time, for once.”'))
cabby.userData.who='Grandpa'
can(evening.cars[0],'horn',0,'The evening local. The way in is from the platform.')
cyl(cabby,navy,0,.02,0,.2,.4,.24,12);ball(cabby,navy,0,.38,.06,.21)
// One arm lies on the edge of the window. There is no room in there for his legs.
const driver=Object.assign(embody(cabby,'grandpa',stander),{sits:.9,rest:{armL:[-1.3,0,.25],foreL:[-.7,0,-1.25]}});driver.group.position.set(0,-.7,-.32);for(const n of ['legL','legR'])driver.bones[n].scale.setScalar(.01)
// A new game opens with the train. Its clock starts on the first drawn frame, so slow devices still see the whole ride.
arrival=!state.started&&!state.done.mail&&!reduce
function arrive(){
 if(!arrival)return
 arrival=false;follow=1;evening.park(berth());document.body?.classList?.toggle('arriving',false);lay()
 intro()
}
if(arrival){document.body?.classList?.toggle('arriving',true);lay();document.fonts?.ready.then(lay)}
const drapes=[]
for(let s of [-1,1]){
 let curtain=group(win,s*1.35,1.29,.32)
 // Folds that hang from rings, drawn together by a cord with a tassel.
 for(let i=0;i<7;i++){const z=.05*(i%2),c=i%2?0x93422b:0xb95738,x=s*(.03+i*.045);rod(curtain,c,[s*(-.1+i*.08),.03,z],[x,-1.86,z],.058);rod(curtain,c,[x,-1.86,z],[s*(-.08+i*.075),-2.73,z],.058);mesh(curtain,new T.TorusGeometry(.05,.01,6,14),gold,s*(-.1+i*.08),.07,z).rotation.y=pi/2}
 for(const y of [-1.83,-1.89])box(curtain,gold,s*.165,y,.03,.4,.045,.2);ball(curtain,gold,s*.02,-1.93,.13,.045);cyl(curtain,0xd9a24c,s*.02,-2.06,.13,.022,.2,.05,10);drapes.push(curtain)
}
rod(win,gold,[-2.06,1.38,.34],[2.06,1.38,.34],.032);for(const s of [-1,1]){ball(win,gold,s*2.1,1.38,.34,.075);rod(win,gold,[s*1.98,1.38,.02],[s*1.98,1.38,.34],.024)}
// A brass and enamel finch comes up on a spring once the tune has been played.
const dancer=group(chest,0,.9,-.4);dancer.userData.mend='finch'
cyl(dancer,gold,0,.08,0,.022,.24);ball(dancer,teal,0,.29,0,.12,.14,.12);ball(dancer,navy,0,.45,.01,.12);ball(dancer,oak,0,.43,.13,.03,.03,.06);cyl(dancer,gold,0,.55,0,.1,.03)
for(const j of [-1,1]){ball(dancer,gold,j*.13,.3,0,.03,.1,.07);ball(dancer,cream,j*.05,.46,.11,.026)}
const winding=group(chest,0,.44,.6,0,'part/music/tile5')
for(let j of [-1,1])mesh(winding,new T.TorusGeometry(.094,.023,6,16),gold,j*.107,0,0)
disk(winding,gold,0,0,0,.037,.12)
box(winding,gold,0,0,0,.52,.35,.12).layers.set(1)
const filmGlow=group(left,-.44,2.65,.78,0,'film')
box(filmGlow,wood,0,0,0,3.9,2.19,.09)
art(filmGlow,0,0,.06,3.73,2,c=>{
 prints.film(c)
 for(let j=0;j<2;j++){
  label(c,j?'DAWN':'DUSK',25+50*j,14,10,'#ffdc8a')
  label(c,j?'HOME':'START',25+j*50,40,9,'#8ce2db')
  label(c,'2  3  5  7',25+j*50,71,11,'#ffdc8a')
 }
})
const sunRay=group(study)
// What the mirror throws on the ledger: a thin bright ray inside softer, wider ones.
for(const [r,opacity] of [[.011,.4],[.035,.18],[.08,.12]])rod(sunRay,light,[.8,2.42,.8],[-2.8,1.28,.2],r).material=new T.MeshBasicMaterial({color:0xffcf7a,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
const minHand=group(clock,0,0,.47)
box(minHand,navy,0,.195,0,.022,.39,.04)
function breeze(now){
 const t=now*.001;if(!reduce)renderer.time=t
 if(arrival){
  // The first picture can take many seconds to draw. None uses up more than a small part of the ride.
  depart=depart?depart+Math.max(0,now-rode-700):now;rode=now
  const flown=Math.min(1,(now-depart)/FLIGHT)
  evening.put(evening.stops.start+4+flown**2*92)
  if(flown>=1)arrive()
  dirty=true;return
 }
 if(!reduce&&!focus&&!dlg.open){
  const hop=Math.max(0,sin(t*3))**5;bird.position.y=.34+.23*hop;bird.userData.figure.flies=.5*hop
  bird.rotation.y=.48+.32*sin(t*1.5)
  drapes.forEach((g,i)=>g.rotation.z=.057*sin(t*1.8+i))
  trees.forEach((g,i)=>g.rotation.z=.046*sin(t*1.27+i))
  pend.rotation.z=.19*sin(t*pi)
  inPlace(i=>built[info(i)?.module]?.ambient?.(t,{room:i,D}))
 }
}
// Sound and gentle help follow the clock, not the frame rate, and rest when the player does.
const sounds=ambience({tone,context:()=>audio,muted:()=>muted,rooms:J.rooms.map(r=>r.bed)})
stopSounds=sounds.stop
setInterval(()=>{
 if(document.hidden||arrival||performance.now()-lastInput>45000)return
 sounds.tick(state.room,{lullaby:D.music?melody.map(i=>[262,294,330,392,440][i]*2):null,storm:!D.name})
 info()?.tick?.(tone)
 if(dlg.open||show||finished()||guided())return
 // The lamp glows for anyone who has been stuck a while. It is only mentioned once, and never over a puzzle or another voice.
 // A walk outside takes longer, and nobody out there is stuck yet.
 stuckFor+=wild(state.room)&&!view?.4:1
 const glow=stuckFor>=150;document.body.classList.toggle('stuck',glow)
 if(glow&&!nudged&&!view&&!focus&&msg.hidden){nudged=true;say('Need a nudge? The lamp at the top can help.',5000)}
},1000)


// ── Interlude · the clock tower ────────────────────────────────────
// Six bells along the far wall, a chained register and a bell-ringer's chart.
const tower=zones[8]
for(let i=0;i<5;i++)box(tower,i%2?0x6f4a3a:0x5d3f30,0,.075,i*1.6-3.2,8.3,.02,1.56)
const bells=group(tower,-3.05,0,.2,pi/2,'register'),belfry=[]
box(bells,wood,0,3.55,0,6.7,.24,.34)
for(let x of [-3.25,3.25])box(bells,dark,x,1.8,0,.26,3.6,.36)
box(bells,dark,0,1.62,.02,6.4,.12,.3)
for(let i=0;i<6;i++){
 const x=(i-2.5)*1.08,g=parts(bells,'register',i,x,3.42,0)
 box(g,wood,0,-.17,0,.42,.13,.13);for(const s of [-1,1])rod(g,dark,[s*.15,.02,.07],[s*.15,-.24,.07],.014)
 const body=group(g,0,-.22,0);make.bell(body,gold,0,0,0,.44-i*.018)
 art(g,0,-1.42,.2,.44,.44,c=>{fill(c,'#193b46');symbol(c,bellFaces[i],50,50,48,'#ffdf92')},false,true)
 belfry.push(body)
}
// The keeper's name appears beneath the bells as it is rung.
const ringFaces=['',...bellFaces].map(t=>new T.MeshBasicMaterial({map:paint(c=>{fill(c,'#102837');if(t)symbol(c,t,50,50,48,'#ffe29c');else{c.fillStyle='#45606a';c.fillRect(30,66,40,6)}})}))
const rung=group(bells,0,.95,.19)
box(rung,gold,0,0,-.02,2.5,.62,.05)
const rungSlots=Array.from({length:4},(_,i)=>{const m=mesh(rung,new T.PlaneGeometry(.5,.5),ringFaces[0],(i-1.5)*.58,0,.012);m.material=ringFaces[0];return m})
const lectern=group(tower,1.35,0,1.25,.8,'lectern')
box(lectern,dark,0,.05,0,.8,.1,.8);box(lectern,wood,0,.13,0,.68,.07,.68)
for(const [y,h,a,b=a] of [[.21,.1,.17,.29],[.29,.06,.21],[.44,.24,.12,.19],[.59,.06,.18],[.65,.06,.13,.18],[.86,.36,.1,.13],[1.06,.05,.16],[1.13,.09,.24,.13]])cyl(lectern,y===.59?gold:wood,0,y,0,a,h,b,20)
// It slopes towards whoever reads, and a ledge keeps the book from sliding off.
const top=group(lectern,0,1.25,0);top.rotation.x=.45
box(top,wood,0,0,0,1.25,.08,.9);box(top,oak,0,.06,.47,1.31,.12,.05);for(const s of [-1,1])box(top,oak,s*.64,.01,0,.05,.12,.94);box(top,gold,0,-.05,0,1.1,.03,.76)
// Shut and clasped until the bells ring its keeper’s name. Then it lies open at the page with one name left on it.
const hide8=0x6e2a26,pagesOpen=group(top,0,.04,0);pagesOpen.userData.own=true
box(pagesOpen,hide8,0,.01,0,1.24,.02,.88);for(const s of [-1,1])for(const q of [-1,1])box(pagesOpen,gold,s*.585,.012,q*.405,.09,.026,.09)
// The leaves rise8 out of the fold and run flat towards the edge.
const rise8=x=>.035+.055*sin(Math.min(1,Math.abs(x)/.1)*pi/2)*(1-.8*(x/.575)**2),sheets8=new T.PlaneGeometry(1.15,.8,24),brim8=Array.from({length:25},(_,i)=>i/24*1.15-.575)
{const {array:a}=sheets8.attributes.position;for(let i=0;i<a.length;i+=3)a[i+2]=rise8(a[i])}
for(const [s,y,c] of [[1,0,0xe8d5a8],[1,.5,0xcdb684],[-1,0,0xe8d5a8],[-1,.5,0xcdb684]]){const up=brim8.map(x=>[x*s,.02+(rise8(x)-.02)*(1-y*.35),s*(.4-y*.002)]),low=brim8.map(x=>[x*s,.02+(rise8(x)-.02)*y*.4,s*(.4-y*.002)]);make.band(pagesOpen,c,up,low)}
box(pagesOpen,0xb94024,.03,.093,.28,.028,.004,.3);box(pagesOpen,0xb94024,.03,.05,.45,.028,.1,.004)
mesh(pagesOpen,sheets8,paint(c=>{fill(c,'#f3e2bd');for(const s of [-1,1]){const g=c.createLinearGradient(50,0,50+s*9,0);g.addColorStop(0,'#7a5a3288');g.addColorStop(1,'#7a5a3200');c.fillStyle=g;c.fillRect(s>0?50:41,0,9,100)}line(c,'#8a5a31',.5,50,0,50,100);for(let j=0;j<9;j++)for(const x of [8,58]){if(x>50&&j>7)continue;line(c,'#5b4636',.9,x,12+j*9,x+34,12+j*9);line(c,'#a2402c',.7,x-2,12.6+j*9,x+36,12.6+j*9)}label(c,'Pip',72,85,11,'#183553')},1.15/.8),0,.002,0).rotation.x=-pi/2
const bookShut=group(top,0,.05,0);bookShut.userData.own=true
box(bookShut,0xeadab2,.02,.075,0,.7,.11,.78);for(const y of [.045,.075,.105])box(bookShut,0xc7b07e,.02,y,0,.704,.006,.784);for(const y of [.012,.14])box(bookShut,hide8,.01,y,0,.76,.024,.85)
// Its back is round, with the cords it is sewn on.
cyl(bookShut,hide8,-.36,.076,0,.076,.85,.076,14).rotation.x=pi/2;for(const z of [-.3,-.1,.1,.3]){cyl(bookShut,0x8a3a30,-.36,.076,z,.086,.035,.086,14).rotation.x=pi/2;box(bookShut,0x8a3a30,-.31,.153,z,.1,.008,.035)}
for(const s of [-1,1])for(const q of [-1,1])if(s>0||q){box(bookShut,gold,.01+s*(s>0?.325:.24),.15,q*.37,.11,.016,.11);ball(bookShut,light,.01+s*(s>0?.325:.24),.158,q*.37,.022,.014,.022)}
art(bookShut,.03,.153,0,.5,.6,c=>{fill(c,'#6e2a26');c.strokeStyle='#e5a145';c.lineWidth=1.3;c.strokeRect(5,4,90,92);c.lineWidth=.6;c.strokeRect(9,7,82,86);c.fillStyle='#e5a145';c.fill(new Path2D('M50 24Q53 24 53 28C68 31 66 48 72 58Q74 62 78 64H22Q26 62 28 58C34 48 32 31 47 28Q47 24 50 24Z'));dot(c,50,68.500,4.500,'#e5a145');for(const x of [18,82])for(const y of [15,85])symbol(c,'star',x,y,11,'#e5a145')},true)
for(const z of [-.2,.2]){box(bookShut,0x4a1d1a,.36,.155,z,.1,.012,.08);box(bookShut,0x4a1d1a,.397,.08,z,.012,.15,.08);box(bookShut,gold,.405,.08,z,.014,.07,.1)}
{const lock=group(bookShut,.405,.08,0,pi/2);box(lock,gold,0,0,0,.17,.12,.02);disk(lock,dark,0,.012,.012,.016,.012);box(lock,dark,0,-.018,.014,.012,.036,.008)}
make.links(lectern,[.68,1.2,.12],[.14,.62,.14],.12);ball(lectern,gold,.68,1.215,.12,.035);disk(lectern,gold,.12,.62,.13,.05,.05)
const chart=group(wallsOf(8)[1],-2.55,2.45,.17,0,'chart')
box(chart,gold,0,0,0,1.5,1.2,.06)
art(chart,0,0,.04,1.4,1.1,c=>{fill(c,'#f4e6c6');label(c,'BELLS',50,12,9,'#8a5a31')
 bellFaces.forEach((f,i)=>{const x=20+(i%3)*30,y=38+Math.floor(i/3)*34;symbol(c,f,x-6,y,12,'#193b46');label(c,bellLetters[i],x+8,y,13,'#a2402c')})})
// The tower clock from inside: a dial, two brass knobs and a pull chain.
const dial=group(wallsOf(8)[1],-.25,0,.22,0,'dial')
disk(dial,dark,0,2.75,0,1.02,.12);disk(dial,gold,0,2.75,.07,.95,.05)
art(dial,0,2.75,.11,1.8,1.8,c=>{fill(c,'#f6e7c4');for(let i=1;i<=12;i++)label(c,i,50+38*sin(i*pi/6),50-38*cos(i*pi/6),10,'#2b3440');for(let i=0;i<60;i++)if(i%5)dot(c,50+46*sin(i*pi/30),50-46*cos(i*pi/30),.6,'#8a7a62')},false,true)
const hourHand=group(dial,0,2.75,.15),minuteHand=group(dial,0,2.75,.17)
box(hourHand,navy,0,.24,0,.1,.5,.03);box(minuteHand,dark,0,.36,0,.045,.74,.03);disk(dial,gold,0,2.75,.2,.07,.05)
const knobs=[0,1].map(k=>{const g=parts(dial,'dial',k,k?.55:-.55,1.5,.12);disk(g,gold,0,0,0,.17,.12);disk(g,dark,0,0,.07,.12,.03);box(g,light,0,.09,.09,.035,.1,.02);const as=()=>'part/dial/tile'+k;[hourHand,minuteHand][k].userData.as=as;art(dial,k?.55:-.55,1.2,.14,.5,.18,c=>{fill(c,'#193b46');caption(c,k?'MIN':'HOUR','#ffdf92')}).userData.as=as;return g})
const chain=parts(dial,'dial',2,-1.1,2.3,.16)
make.links(chain,[0,.03,0],[0,-.54,0],0,.036)
ball(chain,gold,0,-.62,0,.09)
box(chain,gold,0,-.3,0,.36,.75,.04).layers.set(1)
const pendulum=group(dial,0,1.6,.06)
rod(pendulum,gold,[0,0,0],[0,-.9,0],.02);disk(pendulum,gold,0,-.95,0,.16,.04)
const card=group(dial,-2.3,1.52,.06,0,'timetable');card.rotation.z=.06
box(card,cream,0,0,0,.6,.46,.02)
art(card,0,0,.012,.56,.42,c=>{fill(c,'#fbf1d8');label(c,'EVENING LOCAL',50,16,10,'#8a5a31');for(let j=0;j<4;j++)line(c,'#5b4636',1.4,14,40+j*14,86-j*6,40+j*14)})
ball(card,0xa2402c,0,.2,.02,.03)
// A keeper's hatch in the panelling. It leads behind the dial, and stays shut until Chapter VI.
const hatch=group(wallsOf(8)[1],-2.95,.64,.22,0,'to17')
box(hatch,gold,0,0,0,1.04,1.04,.08)
{const leaf=hang(hatch,'to17',-1,.07,.92,.92,{y:-.46,depth:0});box(leaf,teal,0,0,.08,.92,.92,.06);disk(leaf,gold,0,0,.12,.27)
for(let i=0;i<8;i++){const t=group(leaf,.29*sin(i*pi/4),.29*cos(i*pi/4),.12);t.rotation.z=-i*pi/4;box(t,gold,0,0,0,.1,.11,.04)}
disk(leaf,navy,0,0,.15,.1);for(const y of [-.3,.3])box(leaf,gold,-.44,y,.12,.12,.16,.04)}
targets.dial=[dial,0,2.2,0,.02,.06,3.4]
targets.timetable=[card,0,0,0,.02,.04,1.2]
activeMachine.dial=[dial,0,2.15,.1,.02,.05,3.1]
targets.register=[bells,0,2.2,.4,pi/2,.12,7.4]
targets.lectern=[lectern,0,1.22,0,.8,.98,1.7]
targets.chart=[chart,0,0,0,.02,.06,2.2]
activeMachine.register=[bells,0,2.2,.3,pi/2,.08,4.3,6.7]
for(const [o,id,x,y,z] of [[bells,'register',0,4,0],[lectern,'lectern',0,1.9,0],[chart,'chart',0,.95,0],[dial,'dial',0,3.95,0],[card,'timetable',0,.42,0]]){
 points.push(mark(o,id,x,y,z))
}
motifs.register='M24 5v4M14 30q0-17 10-17t10 17l4 6H10ZM20 40a4 4 0 0 0 8 0'
motifs.lectern='M8 14l16 6 16-6v20l-16 6-16-6ZM24 20v20'
motifs.chart='M7 7h34v34H7ZM14 16h6m6 0h8M14 25h6m6 0h8M14 34h6m6 0h8'
motifs.dial=motifs.clock
motifs.timetable='M10 6h28v36H10ZM16 14h16M16 22h16M16 30h10'
function bell(i){[523.25,587.33,659.25,783.99,880,1046.5][i]&&[1,2.76,5.4].forEach((m,k)=>tone([523.25,587.33,659.25,783.99,880,1046.5][i]*m,1.6/(k+1),0,.05/(k+1)))}
const struck=Array(6).fill(-Infinity)
function strike(i){struck[i]=performance.now();bell(i);dirty=true}
// Once the bells have learnt a name they ring it whenever they are touched.
function peal(){bellOrder.forEach((b,i)=>setTimeout(()=>{if(state.room!==8)return;strike(b);if(i===3)feel(true)},i*360))}
function paintTower(ease,now){
 if(state.room!==8)return
 const near=nearby();lectern.visible=!['register','dial','timetable'].includes(near);sidePot.visible=!['register','chart','timetable'].includes(near);bells.visible=near!=='chart'&&near!=='timetable'
 pagesOpen.visible=!!D.register;bookShut.visible=!D.register
 const age=now-pressTime,a=pieces.register||[]
 // Something hung up and pushed: it swings and slowly comes to rest.
 const swung=(at,size,rate,fade)=>{const t=now-at;if(t>fade*5)return 0;dirty=true;return size*Math.exp(-t/fade)*sin(t*rate)}
 belfry.forEach((g,i)=>{if(reduce){const up=now-struck[i]<420;if(up)dirty=true;g.rotation.x=ease(g.rotation.x,up?.38:0)}else g.rotation.z=swung(struck[i],.55,.0095,640)})
 rungSlots.forEach((m,i)=>m.material=ringFaces[D.register?bellOrder[i]+1:(a[i]??-1)+1])
 const t=pieces.dial||[0,0],h=D.dial?lostTime[0]:t[0],m=D.dial?lostTime[1]/5:t[1]
 hourHand.rotation.z=ease(hourHand.rotation.z,-(h+m/12)*pi/6)
 minuteHand.rotation.z=ease(minuteHand.rotation.z,-m*pi/6)
 knobs.forEach((g,i)=>g.rotation.z=ease(g.rotation.z,-(i?m:h)*pi/6))
 chain.position.y=ease(chain.position.y,2.3-(pressView==='dial'&&pressed===2&&age<420?.18:0))
 if(reduce)return
 if(D.dial){pendulum.rotation.z=.22*sin(now*.0032);stir(now)}
 else pendulum.rotation.z=pressView==='dial'?swung(pressTime,pressed===2?.34:.1,.0042,900):0
}
function clockEnd(){tell([['The evening local','The pendulum catches. Gears that have not moved in seven years take up the strain, and every clock in Bellweather ticks forward one minute.<br><br>A whistle, from the end of the lane. You are down all the stairs and out at the garden wall before it stops. The evening local has come in on time, with every lamp lit.<br><br>Someone leans out of the cab and calls. You have not heard that voice since you were small.<br><br>“Pip? You kept my clock running.”',null,{look:'cab'}]],null,[['Go to the station',()=>{closeBoard();travel(9)}],['Look around',closeBoard]])}
function registerEnd(){tell([['The Register','The book opens at a page that was not there before. Every name in Bellweather is crossed out in Grandpa’s hand, so that nobody could read one aloud. One line is fresh, the ink still wet.<br><br><i>Pip. Returned this morning.</i><br><br>Under it, a second line starts to write itself.<br><br><i>Grandpa.</i><br><br>Up on the wall something clicks. The hands of the tower clock have come loose.',null,{look:'lectern'}]],null,[['Look around',closeBoard]])}

// ── Chapters II and III ────────────────────────────────────────────
// Where the train is. It waits wherever Pip got off, and it is nowhere until the tower clock goes.
const berth=()=>D.dial?state.berth||(!D.name&&(state.room===11||state.room===12)?'bridge':'start'):null
let lightWave=null
const luggage=[0x3c6e8f,0xb0483a,0x7c5a94,0x3f7d5c,0xd18a35]
// Everything that stands still is drawn in one piece now, and so is every part that moves or comes and goes by itself.
// What changes its colour stays as it is. The tests notice when something is missing in these lists.
batch(T,[...zones,...trees,bed,mirror,projector.parent,gate,south,east,...passages,...hung.flat(),floor,chair,rug,chest,left,right,desk,photos,win,shelf,clock,frame,door,bird,sidePot,cornerPot,
 roof,flight,pend,hand,minHand,lid,scoreStrip,dancer,winding,engine,hub,switcher,fittedBelt,filmGlow,...drapes,...leaves,...pipes.map(p=>p.rotor),...pulls,...spools,...townLights.map(t=>t.g),...plates.map(m=>m.parent),
 bells,...belfry,lectern,chart,dial,hourHand,minuteHand,...knobs,chain,pendulum,hatch,wicket.g,wicket.leaf,wicket.bolt,...doors.filter(d=>d.front).map(d=>d.leaf)],
 [...catches.map(m=>m.parent),...frames.map(f=>f.pin),...emblems,...plates,...[left,right,south,east].map(w=>w.children[0]),...doors.map(d=>d.way),
 ...pipes.map(p=>p.cap),...keys,...railStops.map(r=>r.stop),...facets.flatMap(f=>[f.vane,f.pin]),...receivers,jewel,...Object.values(sockets),lampEye,...strips,...pinsFilm,pilot,playLever,...townLights.flatMap(t=>[t.lantern,t.pane,t.stop])])
for(const [x,z] of sides){const g=group(scene,x*8.45,0,z*8.45);for(const {children:c} of [floor,boards])g.add(new T.Mesh(c.at(-1).geometry,c.at(-1).material));aprons.push(g)}
// A round room has walls and a door sign of its own.
const flatWalls=[left,right,south,east].flatMap(w=>w.children.filter(o=>o.isMesh&&o!==w.gilt))
const tools={...make,embody,mica,plants,reshade(){sun.shades[0].stale=true},ashore(){pip.put(world.floor,...landingAt(state.room));pip.behind()},world,pip,can,rooms,ways,posts,people,lantern,doors:[],parts,batch,luggage,left,right,floor,walls:zone=>wallsOf(zones.indexOf(zone))}
Object.assign(motifs,J.motifs);Object.assign(targetNames,J.names)
// Out of doors nobody walks through the furniture either.
function settle10(zone,engine){if(wild(zones.indexOf(zone)))world.floor.furnish(zone,o=>o===engine||o===pal);if(engine)world.floor.solid([[20.3,-24.7],[24.8,-24.7],[24.8,-23.3],[20.3,-23.3]],2.8,5,()=>!evening.lead)}
settle10(garden)
// A chapter's scenery is built the first time someone walks into it. Out in the town every part of it can be seen.
const built=[],here=()=>built[info()?.module],raiseAll=()=>modules.forEach((_,n)=>raise(n))
function raise(n){
 if(built[n])return
 const mine=zones.slice(FIRST).filter((_,k)=>J.rooms[k].module===n);for(const z of mine)z.visible=true
 const m=built[n]=modules[n].build({...tools,zones:mine})
 Object.assign(targets,m.targets);Object.assign(activeMachine,m.machines);Object.assign(holds,m.drags)
 for(const [o,id,x,y,z] of m.spots){
  points.push(mark(o,id,x,y,z))
 }
 // What matters later has a word to say before that, to a tap and to the key that uses the nearest thing.
 for(const id in m.targets){
  const at=site(id),[o]=m.targets[id],words=J.early[id]||J.early[at];if(at===undefined)continue
  const p=o.userData.poke??=words&&{sound:'wood',turn:0,words:()=>barred(at)?words:''};if(p&&targetNames[id])Object.assign(p,{name:targetNames[id],until:at})
 }
 m.gates.forEach((at,k)=>doorway(modules[n].roads[k],...at))
 if(m.engine&&D.name)couple(m)
 scene.updateMatrixWorld();for(const d of tools.doors.splice(0))fitDoor(d)
 for(const z of mine)settle10(z,m.engine)
 cold=true
}
// Once the picture is up, the graphics card gets ready for all that can be drawn from here on, so that no door means a wait.
function warm(){cold=false;for(const o of scene.children){const i=zones.indexOf(o);for(const wide of i<0&&o!==world.wilds?[true,false]:[i<0||wild(i)])renderer.prepare(o,cam,wide)}}
function doorway(road,parent,...point){pin(parent,point,0,null);labels.at(-1).gate=road}
doorway(roads[0],garden,2.55,3.3,1.25);doorway(roads[1],garden,2.55,2.5,1.25);doorway(roads[2],hatch,0,.56,.1)
function paintJourney(ease,now){
 const all={D,was,still:reduce,show:!!show,pieces,pick,az,eye:eyes&&cam.position,again:()=>{dirty=true},stir:()=>stir(now),beep:([a,b])=>tone(640,(b-a)*.28,0,.03)}
 // Out in the town every place goes on with what it does. Only the one Pip is in can have something open.
 inPlace(i=>built[info(i)?.module]?.paint(ease,now,{...all,room:i,shut:barred(i),far:wild(i)?world.far(i,pip.at.x,pip.at.z):0,...i===state.room?{view,focus:nearby(),look:gaze?.id||''}:{view:'',look:''}}))
}
function inPlace(fn){
 if(wild(state.room))for(const i in places)fn(+i)
 else fn(state.room)
}
function operateJourney(id,i,a){
 const machine=here(),result=machine.operate(id,i,a,{tone,tell,remember:k=>{state[k]=true},pick:v=>v===undefined?pick:(pick=v)})
 dirty=true;save()
 if(typeof result==='string')return reject(result)
 if(result)return solved(id)
 const note=machine.progress?.(id,a);if(note)say(note,2200)
}
// Pages of story over the place they happen in: [title, words, button, way]. The way is where the last button leads,
// or {to, stay, look, film}: `stay` is a second button that only closes, and `look` is what the camera turns to.
// On an earlier page `to` is the room where the next one is told, and `film` is played there first.
// `ways` are the buttons on the last page, when the chapter does not name them.
function tell([[title,body,button,way],...rest],done=lead,ways){
 const {to,stay,look,film}=Object(way)===way?way:{to:way}
 const on=()=>{if(to)go(to,true);filmed(film,()=>tell(rest,done,ways))}
 if(dlg.open)dlg.close()
 const last=(ways||[[button||'Continue',()=>done?.(to)],...(stay&&done?[[stay,()=>done()]]:[])]).map(([name,fn])=>[name,()=>{told();fn()}])
 panel(title,typeof body==='function'?body({D,state,pages:pages(),total:stories.length}):body,rest.length?[[button||'Continue',on]]:last,[],'tale')
 watch(look)
}
// Only what is in this room, or anywhere in the open air, can be looked at. A story can also be read again from somewhere else.
function watch(id){
 const looks=here()?.looks||{},at=id&&(eyes&&looks[id+' eyes']||looks[id]||targets[id]);let o=at?.[0]
 while(o&&o!==zones[state.room]&&!(wild(state.room)&&(o===world.wilds||wild(zones.indexOf(o)))))o=o.parent
 if(!o){gaze=null;return}
 // A puzzle that was opened in the meantime is put away first.
 if(view)closeBoard()
 const [object,x,y,z,yaw,tilt,width,wide,veil]=at
 gaze={id,at:object.localToWorld(new V(x,y,z)),yaw,tilt,width,wide,veil}
 // Whoever comes and whatever steps aside for this page has done so before a place to see it from is looked for.
 if(eyes){const as=a=>a,now=performance.now();paintTower(as,now);paintJourney(as,now);list=null;gaze=witness(gaze,object)}
 comeRound(yaw);dirty=true
}
// The ending is told where it happened.
const theEnd=()=>{const id=J.ids.at(-1);if(state.room!==locations[id])go(locations[id]);tell(J.scenes[id])}
function townMap(){
 // Every room of the house is the house, the carriage is the station, and the signal box belongs to the bridge.
 const on=i=>i<8?0:i===10?state.berth==='bridge'?12:9:i===11?12:i,far=on(locations[goal()]),{x,z}=pip.at,air=wild(state.room),here=air?world.room(x,z,state.room):on(state.room)
 panel('Town map',drawMap(here,i=>rooms[i],i=>i!==state.room&&!firstStep.has(i)&&!state.seen?.['w'+i],air&&[x,z,pip.az],finished()||far===here?-1:far),[['Stay here']])
 dlg.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{const to=Number(b.dataset.room);dlg.close();travel(to,true)})
}
// The town lights up along the railway, then the last train passes behind the house.
function townWakes(){
 let last=-1
 play(3600,t=>{
  lightWave=Math.floor(t*11);const step=Math.min(8,lightWave)
  if(step>last){last=step;tone([262,294,330,392,440,523,587,659,784][step],1.1,0,.06)}
 },()=>{
  lightWave=null;go(0);ride(-74,60,6400,finish)
 })
}
function paintTrain(now){
 cabby.visible=!!D.dial&&(!!show||(D.name?gaze?.id==='cab':state.berth!=='bridge'))
 driver.waves=gaze?.id==='cab'||!!show;if(!reduce&&driver.waves)stir(now)
}
function whistle(){for(const f of [587,740,880]){tone(f,.35,0,.03);tone(f,1.1,.45,.03)}}
targets.cab=[cabby,0,.12,0,pi+.45,.12,2.5]
// The train comes by, or in, while the camera watches from the garden wall. Distances are counted from where it stops.
const byTheLine={at:new V(-31.5,2.5,26.6),yaw:pi-.62,tilt:.1,width:8.4,lens:38}
function ride(from,to,time,done,name='start',view=byTheLine,inside){
 const end=evening.stops[name];evening.park(name);evening.put(end+from);whistle()
 if(inside&&eyes)aboard();else shot=eyes?witness({...view,width:6.5},evening.root):view
 play(time,t=>{evening.put(end+(to?from+(to-from)*t:from*(1-t)**3));if(inside)aboard()},()=>{evening.park(to?berth():name);done()})
}
// Whoever is on the train sees the line come towards them, over the engine if there is one.
function aboard(){
 if(!eyes)return
 const [x,y,z]=evening.at(evening.s+(evening.lead?3.35:2.25)),at=new V(...evening.at(evening.s+11));at.y+=1.2
 shot={aboard:true,at,width:30,...gazing(at,x,y+(evening.lead?2.75:1.9),z)}
}
function trainArrives(){go(0);ride(-52,0,6200,clockEnd)}
function toTheBridge(){
 // Look down the line until the last signal goes green, then ride on.
 const {at,yaw,tilt,width,clear}=here().signal
 focus={id:'levers',at:at.getWorldPosition(new V),yaw,tilt,width};updateMode();clear(false)
 for(const [f,k] of [[880,0],[1175,.12]])tone(f,.9,1.2+k,.05)
 play(2700,t=>clear(t>.42),()=>{go(12);ride(evening.stops.barn-evening.stops.bridge,0,5200,bridgeStart,'bridge',{at:new V(13.5,3.9,-23.4),yaw:.75,tilt:.13,width:9.5,lens:38,veil:.3},true)},true)
}
function bridgeStart(){
 tell([[titled('Chapter III','Tomorrow'),'The rails stop at the water. It is raining, the bridge is down, and the engine faces the wrong way with nothing written on her side.<br><br>The driver climbs down. He is exactly as tall as you remember, which is wrong, because you have grown.<br><br>“Pip,” he says. “I’ve been trying to get you home on this train for seven years. I never once thought to ask you to help.”','Step down',{look:'driver'}]])
}
function crossing(){
 go(12);couple(here());world.weather('storm',true);whistle()
 shot={at:new V(26.5,3.6,-23.4),yaw:.7,tilt:.16,width:11,lens:38}
 play(6400,t=>{evening.put(evening.stops.bridge+t*t*46);aboard();if(t>.3)world.weather('morning')},()=>{
  state.berth='start';go(0);ride(-56,0,6000,endName,'home',{at:new V(10.2,2.6,26.6),yaw:pi+.58,tilt:.12,width:8.2,lens:38},true)
 })
}
function endName(){
 tell([
  ['Wren','He reads the plate twice, the way you read a postcard.<br><br>“Wren,” he says. “That’s me, isn’t it? It’s on the front of the house.”<br><br>The clock forgets every name it hears spoken. In seven years, nobody had thought to write his down.','Sit with him',{look:'address'}],
  ['The day he kept','“I turned the tower back one day so your train would never reach the water. It worked. But a day has to come from somewhere, and I took the next one.<br><br>It was the day you were meant to say goodbye to me. I thought I was sparing you that. I was only keeping you there.”<br><br>The rain has stopped. The train is slowing down.','Say goodbye',{look:'cab'}],
  ['Tomorrow','You say it. It takes a long time, and then it is said.<br><br>In the morning there is no postcard. Mica does not come up the path. You worry for a moment, and then you work it out and start to laugh.<br><br>The post only comes on Thursdays. It is Friday.'+(lastPage()&&'<br><br>'+lastPage())+'<br><br><small>End of part one. You found '+pages(stories.slice(0,partOne))+' of '+partOne+' story pages'+(state.delivered?' and the secret delivery':'')+'.'+(state.hints?'':' You never asked for a hint.')+'</small>',null,{look:'mail'}]
 ],null,[['Go and find Mica',()=>{closeBoard();travel(13)}],['Stay a while',closeBoard]])
}

// The room each story is told in, and how. A chapter's own stories are told where the puzzle is.
const endings={final:[0,finish],register:[8,registerEnd],dial:[0,clockEnd],levers:[12,bridgeStart],name:[0,endName]}
const tale=id=>J.scenes[id]||endings[id],ending=id=>endings[id]||[locations[id],()=>tell(J.scenes[id])]

// Test hook. Playwright sets window.__BW_TEST__ before load to drive the game
// through real pointer events at positions the scene reports, not guessed pixels.
const elsewhere=o=>wild(state.room)&&zones.some((z,i)=>i!==state.room&&wild(i)&&within(o,z)),onView=f=>scene.traverse(o=>{if(shows(o)&&!elsewhere(o))f(o)})
// The rooms and doors that can be walked to in the open air, starting where one of the open places does.
function onFootFrom(i){
 const [x,z,,y]=world.stops[i],out=new Set([i]);paintJourney((_,to)=>to,performance.now())
 for(const to of new Set([...mates(i),...doors.filter(d=>d.way&&inSight(d)).map(doorTo)])){
  const at=to===undefined||barred(to)?null:afoot(to);if(at&&world.floor.route([x,z],at,y??1.5,.6,world.pull).left<1)out.add(to)
 }
 return out
}
// A thing goes by its own name, and a way out by the place it leads to or by what its sign says.
const called=(k,name)=>{const to=leads(k);return targetNames[real(k)]===name||to!==undefined&&(rooms[to]===name||wayName(to)===name)}
if(window.__BW_TEST__)window.bellweather={
 idle:()=>!dirty&&!travelling&&!arrival&&!show&&!pip.busy()&&!('new' in header.dataset),
 where:()=>({room:state.room,view,focus:focus?.id||'',cursor:cursorKey,zoom,wild:wild(state.room),eyes}),
 // What a story page is looking at, where that is on the screen, and whether the page leaves it in sight.
 gaze:()=>{if(!gaze)return null;const v=gaze.at.clone().project(cam),x=(1+v.x)*w/2,y=(1-v.y)*h/2,b=dlg.getBoundingClientRect();return {id:gaze.id,x,y,clear:x>0&&y>0&&x<w&&y<h&&!(x>b.left&&x<b.right&&y>b.top&&y<b.bottom)}},
 // Who is in the room, and how many things with a tag can be seen in it.
 who:()=>{const out=new Set;onView(o=>{if(o.userData.who)out.add(o.userData.who)});return [...out].sort()},
 lit:tag=>{let n=0;onView(o=>{if(o.userData.tag===tag)n++});return n},
 save:()=>JSON.parse(JSON.stringify(state)),world,pip,evening,post:lost,
 // Where the camera is, and how wide its lens.
 camera:()=>({at:cam.position.toArray(),lens:cam.fov}),
 // Puts Pip down somewhere.
 stand:(x,z,yaw=0,y=1.5)=>{pip.put(wild(state.room)?world.floor:pip.floor,x,z,yaw,y);pip.behind();if(!eyes)pip.pitch=.3;pip.step(.001,performance.now(),pip.az,true,true);if(wild(state.room))district(x,z);dirty=true;return [pip.at.x,pip.at.y,pip.at.z].map(v=>+v.toFixed(2))},
 // Out of doors there is nothing to turn round. Pip goes up to the thing, and the camera looks past Pip's shoulder at it.
 // Through Pip's own eyes it is the same in every room: Pip stands in front of it, or further round and further off, and looks at it.
 face:(name,turn=.6,aside=0)=>{
  const plain=name.replace(/, (locked|done)$/,''),is=k=>acts(k)&&called(k,plain),d=doors.find(d=>d.way&&inSight(d)&&is('to'+doorTo(d)));let to
  if(d){const t=threshold(d);to=[t.x+t.nx*1.6,t.z+t.nz*1.6,t]}
  else{
   // Two things can go by the same name. The one closer to Pip is meant.
   const far=k=>targets[k][0].getWorldPosition(new V).distanceTo(pip.at),[id]=Object.keys(targets).filter(k=>is(k)&&shows(targets[k][0])).sort((a,b)=>far(a)-far(b));if(id)to=beside(id)
   else{let o;scene.traverse(m=>{if(!o&&m.name&&is(m.name)&&shows(m))o=m});if(!o)return false;const c=o.getWorldPosition(new V),n=o.localToWorld(new V(0,0,1)).sub(c);to=[c.x+n.x*1.8,c.z+n.z*1.8,c]}
  }
  const [X,Z,c]=to
  if(eyes){
   const a=Math.atan2(X-c.x,Z-c.z)+turn,r=Math.hypot(X-c.x,Z-c.z)+Math.abs(aside);pip.put(pip.floor,c.x+sin(a)*r,c.z+cos(a)*r,0,wild(state.room)?c.y:pip.floor.base(0,0)+.1)
   pip.face(c.x,c.z,c.y+(d?1.4:0));pip.step(.001,performance.now(),pip.az,true);if(wild(state.room))district(pip.at.x,pip.at.z);jump=dirty=true;return true
  }
  const yaw=Math.atan2(c.x-X,c.z-Z),x=X+aside*cos(yaw),z=Z-aside*sin(yaw);pip.put(world.floor,x,z,yaw,c.y);pip.behind();pip.pitch=.3;pip.az+=turn;pip.step(.001,performance.now(),pip.az,true,true);district(pip.at.x,pip.at.z);dirty=true
  return true
 },
 // Pip looks at a point on a named object. Through Pip's own eyes nothing else is in sight.
 toward:(name,x=0,y=0,z=0)=>{const p=scene.getObjectByName(name).localToWorld(new V(x,y,z));pip.face(p.x,p.z,p.y);pip.step(.001,performance.now(),pip.az,true);jump=dirty=true},
 // The things out of doors that nobody could walk up to, as the story stands now.
 stranded:()=>{
  const hub=mates(state.room).find(j=>!barred(j)),[x,z,,y]=world.stops[hub],out=[]
  for(const id of Object.keys(targets)){
   const o=targets[id][0],i=zones.findIndex(g=>within(o,g));if(!wild(i)||barred(i)||!linked(hub,i)||!shows(o)||!acts(id))continue
   const [a,b]=beside(id),{left}=world.floor.route([x,z],[a,b],y??1.5,.6,world.pull);if(left>1.6)out.push(id+' in '+rooms[i]+', '+left.toFixed(1)+' short')
  }
  return out
 },
 // The scenes that play between two stories.
 film:name=>({wake:townWakes,arrive:trainArrives,ride:toTheBridge,cross:crossing})[name](),
 // Straight to a room the player could walk to by now. False if its door is still shut.
 visit:i=>!locked(i)&&(go(i),true),
 // Where a point in the town is on the screen.
 spot:(x,y,z)=>onto(new V(x,y,z)),
 // Which rooms with a roof can be walked into, by way of which place, and whether Pip can be seen there.
 doors:()=>rooms.flatMap((_,i)=>barred(i)?[]:[...new Set(exits(i))].filter(j=>j!==undefined&&!wild(j)&&!barred(j)).map(j=>[i,j])),plain:()=>inView(...['x','z','y'].map(v=>pip.figure.position[v])),
 locate:screenPoint,
 // Everything that can be used out of doors: which place it belongs to, where Pip stands to use it, and which place that spot counts as.
 grounds:()=>Object.keys(targets).flatMap(id=>{const at=site(id);if(at===undefined||!shows(targets[id][0]))return [];const [x,z]=beside(id);return [{id,at,x,z,is:world.room(x,z)}]}),
 // The same for something known by its name, and what a tap at a point would mean.
 find:name=>{
  const plain=name.replace(/, (locked|done)$/,''),keys=new Set(things().map(keyOf))
  for(const k of keys)if(acts(k)&&called(k,plain)){const p=screenPoint(k);if(p)return p}
  return null
 },
 means:pointed,
 // Where a point on a named object is on the screen, in the object's own units.
 point:(name,x=0,y=0,z=0)=>onScreen([scene.getObjectByName(name),x,y,z]),
 // The scene's outline on screen: [left, top, right, bottom].
 // Out of doors it is Pip who must never be cut off.
 frame:()=>{const p=new V,box=new T.Box3,f=[1e9,1e9,-1e9,-1e9],all=wild(state.room)?[]:things();const worn=o=>{if(o.visible){if(o.geometry)all.push(o);o.children.forEach(worn)}};if(wild(state.room))worn(pip.figure);for(const m of all){if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();box.copy(m.geometry.boundingBox);for(let i=0;i<8;i++){p.set(i&1?box.max.x:box.min.x,i&2?box.max.y:box.min.y,i&4?box.max.z:box.min.z).applyMatrix4(m.matrixWorld).project(cam);const x=(1+p.x)*w/2,y=(1-p.y)*h/2;f[0]=Math.min(f[0],x);f[1]=Math.min(f[1],y);f[2]=Math.max(f[2],x);f[3]=Math.max(f[3],y)}}return f.map(Math.round)},
 solid:(x,y)=>!!sight(x,y),beside:beyondIt,calm:()=>performance.now()<calm,echo,approach,travel,
 // How much of the picture has nothing in it at all, so that the page behind it shows. Out of doors that is never so.
 empty:()=>{renderer.render(scene,cam);const {gl}=renderer,{width:x,height:y}=canvas,dots=new Uint8Array(x*y*4);gl.readPixels(0,0,x,y,gl.RGBA,gl.UNSIGNED_BYTE,dots);let n=0;for(let i=3;i<dots.length;i+=4)if(dots[i]<128)n++;return n/x/y},
 pokes:(x,y)=>{const o=!identify(x,y)&&loose(x,y);return o&&o.userData.poke.sound+o.id},shaking:()=>shaken.length,
 // What the repairs have changed for good, as it can be seen in the room right now.
 mended:()=>{const out={};onView(o=>{const k=o.userData.mend;if(k)out[k]=(out[k]||0)+1});return out},
 // Anything recoloured after its shape was merged into the scenery, which nobody would see.
 // Parts that have another colour, place or visibility than their merged copy, which is what one sees.
 stale:()=>{
  const out=new Set,known=new Set,m=new T.Matrix4,back=new T.Matrix4
  scene.traverse(o=>{
   const {baked,seat}=o.userData;if(!baked)return
   let odd=baked!==o.material&&'colour'
   if(seat){
    const [copy,at]=seat,root=copy.parent;if(!known.has(root)){known.add(root);root.updateWorldMatrix(true,true)}
    if(copy.visible)for(let n=o;n!==root;n=n.parent)if(!n.visible)odd||='hidden'
    if(m.multiplyMatrices(back.copy(root.matrixWorld).invert(),o.matrixWorld).elements.some((v,i)=>Math.abs(v-at[i])>.002))odd||='moved'
   }
   if(odd){let n=o;while(n&&!n.name)n=n.parent;out.add((n?.name||'something')+' '+odd)}
  });return [...out]
 },
 unseen:()=>document.body.classList.contains('unseen'),
 knows:name=>Object.values(targetNames).includes(name.replace(/, (locked|done)$/,''))||[...rooms,'Town'].includes(name.replace(/, locked$/,'')),
 // Where each room leads once the given puzzles are solved: by what stands in it, and by its labels.
 roads:done=>{
  for(const k of Object.keys(D))delete D[k]
  Object.assign(D,done);state.seen=Object.fromEntries(rooms.map((_,i)=>[i,true]))
  const walks=new Map,shell=[left,right,south,east],there=o=>!o||shell.includes(o)||o.visible&&there(o.parent)
  return rooms.map((_,i)=>{
   if(barred(i))return null
   go(i);gate.visible=i===1
   const stands=new Set,says=new Set(labels.filter(l=>l.gate?.from===i&&offered(l.gate)).map(l=>l.gate.to))
   for(const root of [zones[i],left,right,south,east,...hung[i]||[]])root.traverse(o=>{
    if(!o.name||!there(o))return
    const to=leads(o.name)
    if(to!==undefined&&!barred(to))stands.add(to)
   })
   // Out of doors the rest is on foot. Who can get to one open place can get to everything that one leads to.
   if(wild(i)){
    const hub=mates(i).find(j=>!barred(j));if(!walks.has(hub))walks.set(hub,onFootFrom(hub))
    if(walks.get(hub).has(i))for(const to of walks.get(hub))if(to!==i)stands.add(to)
   }
   return {stands:[...stands],says:[...says].filter(n=>!barred(n)),lit:[...bright]}
  })
 },
 // Everything a tap could land on right now, with a point that reaches it, clear of its neighbours if there is one.
 // Whole pixels, because that is all some browsers tell about a click.
 reach:touch=>{
  const found=new Map,clean=new Set,p=new V
  const good=(key,x,y)=>pointed(x,y,touch)===key&&apart(x,y,touch)&&!!clean.add(key)
  const note=(key,x,y)=>found.set(key,{key,x,y,is:real(key),acts:acts(key),says:speaks(key),aids:aids(key),leads:leads(key),own:!!(view||focus)&&own(key)})
  for(const m of things()){
   if(!m.geometry.boundingBox)m.geometry.computeBoundingBox()
   m.geometry.boundingBox.getCenter(p).applyMatrix4(m.matrixWorld).project(cam)
   const x=Math.round((1+p.x)*w/2),y=Math.round((1-p.y)*h/2);if(x<1||y<1||x>w-1||y>h-1||!uncovered(x,y))continue
   const key=identify(x,y);if(!key||clean.has(key))continue
   if(good(key,x,y)||!found.has(key))note(key,x,y)
  }
  // In a close-up the middle of a thing can be behind something while the rest of it shows. Its largest part is tried in nine places.
  if(view||focus){
   const rest=new Map
   for(const m of things()){const key=keyOf(m),big=rest.get(key);if(key&&!found.has(key)&&!(big&&bulk(big)>=bulk(m)))rest.set(key,m)}
   for(const [key,m] of rest)for(let n=0;n<9&&!found.has(key);n++){
    const {min:a,max:b}=m.geometry.boundingBox,u=.1+n%3*.4,v=.1+(n/3|0)*.4;p.set(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*v,(a.z+b.z)/2).applyMatrix4(m.matrixWorld).project(cam)
    const x=Math.round((1+p.x)*w/2),y=Math.round((1-p.y)*h/2);if(x>1&&y>1&&x<w-1&&y<h-1&&uncovered(x,y)&&identify(x,y)===key&&good(key,x,y))note(key,x,y)
   }
  }
  for(const f of found.values()){
   const {key,x,y}=f
   for(let n=0;!clean.has(key)&&n<64;n++){const r=14*(1+(n>>3)),a=n*pi/4,X=Math.round(x+r*cos(a)),Y=Math.round(y+r*sin(a));if(X>1&&Y>1&&X<w-1&&Y<h-1&&good(key,X,Y))Object.assign(f,{x:X,y:Y})}
  }
  return [...found.values()].map(f=>({...f,clean:clean.has(f.key)}))
 }
}
if(reduce&&!state.started&&!D.mail)intro()
go(state.room)
if(D[state.telling]&&tale(state.telling)){const [room,end]=ending(state.telling);go(room);end()}
frameLoop()
