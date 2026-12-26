// The engine of The Weather That Stayed: input, camera, jars, saves, panels, notebook, hints, map, sound and the test hook.
// It knows no place, no person and no puzzle by name. All of that comes from the areas, put together as J in places.js.
import * as T from '../common/gl.js'
import {batch} from '../common/batch.js'
import {finch} from '../common/acting.js'
import {sorry} from '../common/rescue.js'
import {sharpness} from '../common/pace.js'
import {shapes} from '../common/props.js'
import {can,makers,tints} from '../common/kit.js'
import {greens} from '../common/greens.js'
import {fittings} from '../common/fittings.js'
import {Floor,stroll,around} from '../common/walk.js'
import {J,modules} from './places.js'
import {ambience} from './ambience.js'
import {drawMap,flame,plot} from './map.js'
import {LOST,chimney,flock} from './strays.js'
import {figures} from './folk.js'
import {glide} from './glide.js'
import {KEY,known,rescue} from './saves.js'
import {shells} from './shell.js'
import {jars,jarIcon,kindOf,lines} from './jars.js'
import {outdoors,places,wild} from './world.js'
const $=s=>document.querySelector(s),canvas=$('#world'),hover=$('#hover'),pi=Math.PI,sin=Math.sin,cos=Math.cos
const scene=new T.Scene,cam=new T.PerspectiveCamera(50,1,.1,900),V=T.Vector3
const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
const hemi=new T.HemisphereLight(0xfff6ef,0xb6caff,1.65),sun=new T.DirectionalLight(0xffe1ae,2.45)
sun.way.set(-6,10,5).normalize()
scene.add(hemi,sun)
const make=makers(T,scene);Object.assign(make,fittings(make));const {group,mesh,box,ball,cyl,paint}=make,{shell,door}=shells(make)
const {navy,dark,teal,light}=tints,plants=greens(make)
let storage;try{storage=window.localStorage;storage.getItem('quiet')}catch{storage={getItem(){},setItem(){throw 0},removeItem(){}}}
// `stored` is what this tab last loaded or saved. When something else is in its place, another tab has gone further, and that is never written over.
let stored=storage.getItem(KEY),over=false,unsaved=false
const behind=()=>{const now=storage.getItem(KEY);return over||now!=null&&now!==stored}
// A browser that is full, or keeps nothing, does not stop the game.
function save(){
 if(behind())return
 const text=JSON.stringify(state)
 try{storage.setItem(KEY,text);stored=text;unsaved=false}catch{unsaved=true}
}

// ── Doors ──────────────────────────────────────────────────────────
// A door is a leaf on a hinge, with the light of the next room behind it.
const doors=[],AJAR=.27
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
// An area hands over its leaves, `{leaf,to,turn}`, and the light is made to fit. `bare` is a gate with nothing behind it.
function fitDoor(d){
 const {leaf}=d,back=leaf.matrixWorld.clone().invert(),box=new T.Box3,m=new T.Matrix4
 leaf.traverse(o=>{if(o.isMesh){o.geometry.computeBoundingBox();box.union(o.geometry.boundingBox.clone().applyMatrix4(m.multiplyMatrices(back,o.matrixWorld)))}})
 const {min,max}=box,hinge=group(leaf.parent,...leaf.position.toArray(),leaf.rotation.y)
 d.rest=leaf.rotation.y;d.way=group(hinge,(min.x+max.x)/2,min.y,d.turn*(min.x+max.x)<0?min.z-.02:max.z+.02)
 // What is named after the place behind it can be tapped. A leaf that comes without a name gets it here.
 let named=leaf;while(named&&!/^to\d/.test(named.name))named=named.parent;if(!named)leaf.name=d.way.name='to'+d.to
 d.wide=max.x-min.x;if(!d.bare)Object.assign(d,glowing(d.way,max.x-min.x,(max.y-min.y)-(d.arch?(max.x-min.x)/2:0),d.arch,d.depth??1.2))
 doors.push(d)
}

// ── The picture ────────────────────────────────────────────────────
let cold=true,ambientTime=0
// `focus` is the thing being looked at up close. `gaze` is what an open page of story is about, for as long as it is open.
let focus=null,gaze=null,zoom=1
// What was already solved when the player came into this room. People go home while nobody is looking.
let was={}
// The camera is described by what it looks at (`center`), from which side and how steeply (`az`, `pitch`), how much
// it takes in there from top to bottom (`span`) and how wide its lens is (`fov`, in degrees).
// `shot` is a place the story wants to be seen. `follow` grows to 1 while the camera catches up with Pip.
let view='',az=pi,pitch=.3,span=12,fov=50,follow=0,shot=null,center=new V(0,1.58,0),dirty=true
// Out of doors the camera follows Pip, or it is Pip's own eyes (`own`), as the player likes it best. The browser remembers which. Indoors it is always the eyes.
// `jump` puts the camera where it belongs at once, because Pip has just come through a door.
let ownEyes=storage.getItem('fairweather-eyes')==='yes',eyes=ownEyes,jump=true
// Pip is small. Indoors the eyes are lifted a little, or every table would be a wall.
const lookOut=()=>{pip.eyes=eyes?wild(state.room)?1.5:1.8:0}
let w,h,lastFrame=0,lastShadow='',shiftX=0,shiftY=0,clear={l:0,t:0,r:1,b:1}
// Tests ask for fewer dots, since nobody looks at most of their pictures.
const sharp=sharpness()
function resolution(){
 const ratio=Math.min(devicePixelRatio,2,Math.sqrt((window.__FW_DOTS__||sharp.dots)/(w*h)))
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
let restless=false,settling=false
const stir=now=>{if(now-lastInput<45000)restless=true}
for(const type of ['pointerdown','keydown','wheel'])window.addEventListener(type,()=>{lastInput=performance.now()},{capture:true,passive:true})
// How a place is called in the middle of a sentence.
const theRoom=i=>'the '+rooms[i].replace(/^The /,'').toLowerCase()
// What is left of the screen for the thing itself: below the buttons, above the jars, beside the aside or the page of story that lies over it.
const aside=$('#note'),dlg=$('dialog'),overlay=()=>dlg.open&&dlg.className?dlg:aside.hidden?null:aside
function lay(){
 const phone=w<721&&h>560,low=h<560
 clear={l:0,r:w,t:low?54:phone?62:66,b:h-(low?58:phone?74:88)}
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
function resize(){w=Math.max(1,innerWidth);h=Math.max(1,innerHeight);resolution();lay()}
window.addEventListener('resize',resize);resize()
// Three drawings in a row that fail mean the save does not fit the game, unless it was the graphics card that refused.
let stumbles=0
// How long this device usually takes from one picture to the next. A single hiccup hardly counts. `gap` is how long it took just now.
let ticked=0,beat=17,gap=17
function frameLoop(now=performance.now()){
 const next=requestAnimationFrame(frameLoop)
 // The first picture goes by the page's clock, all others by when the screen began with them. That can be a little before the first one, and no film can begin before its beginning.
 now=Math.max(now,ticked);gap=now-ticked;beat+=(Math.min(600,gap)-beat)*.3;ticked=now;sharp.tick(now)
 try{redraw(now)}catch(e){dirty=true;if(e.graphics){cancelAnimationFrame(next);sorry()}else if(++stumbles===3)rescue();throw e}
}
// Whether Pip can walk just now: nothing is being looked at, told or opened.
const onFoot=()=>!view&&!focus&&!gaze&&!show&&!leaving&&!dlg.open
// Through Pip's eyes, leaning in to something and stepping back begin gently. `nearing` grows from 0 to 1, each time that `beheld` is no longer what is looked at.
let nearing=1,beheld=''
// What a close-up shows. Whatever stepped aside for it is back while a page of the story looks at something else.
const nearby=()=>gaze?'':focus?.id
// Q and E turn by a step. Held down, they keep turning.
let spin=0,spun=0
function redraw(now){
 if(leaving&&now-leaving.at>stride){const {to,cut,door}=leaving;leaving=null;enter(to,cut,door)}
 let air=wild(state.room)
 // Ambient motion runs at a low frame rate and rests after 45 s without input, to spare batteries. Out of doors there is always some wind.
 // The weather may take its time while a page is open, but it needs no more than that either.
 if(!dirty&&!restless&&!show&&!pip.busy()&&!(settling&&now-ambientTime>31)&&!(here()?.busy?.(view,D,reduce||now-lastInput>45000)&&now-ambientTime>45)&&(reduce||focus&&!air||dlg.open||now-ambientTime<(air?31:48)||now-lastInput>45000))return
 ambientTime=now
 // What moves after a rest begins with one picture's worth, however long the rest was. Else the camera would jump most of the way at once.
 const went=dirty,dt=went?Math.min(gap,now-lastFrame):now-lastFrame;lastFrame=now
 // How many seconds this picture stands for. A slow device gets most of them, or Pip would walk in slow motion there.
 const late=Math.min(dt,Math.max(120,beat))/1000
 const step=Math.min(220,Math.max(12,dt)),blend=reduce?1:1-Math.exp(-step/59)
 if(!dlg.open)gaze=null
 dirty=restless=settling=false
 if(queue.length&&!show&&!dlg.open&&!closing)solved(queue.shift())
 if(show){
  dirty=true;show.start??=now
  const t=show.skip?1:Math.min(1,(now-show.start)/show.time)
  show.draw(t);if(show.fly)shot=aloft(show.fly(t))
  if(t===1){const done=show.done;show=shot=null;entitled(false);document.body.classList.remove('cinema');done?.()}
 }
 // Either of the two can have led out of a room or into one.
 air=wild(state.room)
 function ease(a,b,k=blend){if(Math.abs(a-b)<.001)return b;dirty=true;return reduce?b:a+(b-a)*k}
 // Pip first, because outside the camera goes where Pip goes.
 // A tall screen is narrow, so the camera stands further back.
 pip.far=(portrait()?8.8:7)/closeness*(1+.14*pip.air)
 const mechanism=machine(),eye=gaze||focus||shot,walk=!eye&&!view,foot=onFoot()
 // The camera follows gently, so that whoever walks to the side does not go round in a circle.
 lookOut();pip.fast=air?4.6:3.3;pip.eager=.5
 if(spin){dirty=true;if(walk&&foot&&now-spun>300)pip.look(spin*step*.0022,0,now)}
 // A flick of the finger goes on a little by itself.
 if(flick){if(foot&&eyes&&Math.hypot(...flick)>5e-5){pip.look(flick[0]*step,flick[1]*step,now);flick=flick.map(v=>v*Math.exp(-step/190));dirty=true}else flick=null}
 let moved=false,due=late;const room0=state.room
 // In small steps, so that nobody goes through a wall or past a door.
 do{const going=pip.step(Math.min(.12,due),now,pip.az,!foot,walk);if(going)moved=dirty=true;if(foot)roam(now,going);due-=.12}while(due>.001&&state.room===room0&&onFoot()===foot)
 if(wild(state.room)!==air){dirty=true;return}
 // The camera takes its time over a story. Behind Pip it soon keeps up exactly.
 const target=mechanism?mechanism[0].localToWorld(new V(...mechanism.slice(1,4))):eye?eye.at.clone():pip.head.clone()
 // To something far off it cuts, as a film would.
 const seen=view+(focus?.id||'');if(seen!==beheld){beheld=seen;nearing=0}
 nearing=Math.min(1,nearing+step/160)
 const cut=shot?.flown||eyes&&jump||air&&center.distanceTo(target)>14,pan=cut?1:reduce?blend:1-Math.exp(-step/(gaze||shot?380:eyes?90/nearing:59))
 jump=false;follow=walk?cut?1:Math.min(1,follow+step/650):0
 const keen=walk&&!cut?eyes&&leaving?1-Math.exp(-step/150):pan+(1-pan)*follow*follow:pan
 if(leaving){
  dirty=true;const d=leaving.door
  // Through Pip's eyes the next room begins just behind the door.
  if(d&&eyes&&walk){target.lerp(threshold(d),.8);target.y=pip.head.y}
  else if(d)target.lerp(d.way.getWorldPosition(new V),.4)
 }
 const dest=mechanism?mechanism[4]:eye?eye.yaw:pip.az,tilt=mechanism?mechanism[5]:eye?eye.tilt:pip.pitch
 // The wider the lens, the closer the camera gets. Out of doors that keeps it out of the houses across the lane.
 let lens=walk?eyes?sees()*(1+.1*pip.air):(portrait()?64:54)+4*pip.air:eye?.lens||(air?portrait()?44:30:24)
 az=ease(az,az+Math.atan2(sin(dest-az),cos(dest-az)),keen)
 pitch=ease(pitch,tilt,keen)
 const [size,wide]=bounds(),page=overlay(),{l,t:top,r,b}=walk&&!page||shot?.flown?{l:0,r:w,t:0,b:h}:clear
 let most=walk?2*(eyes?.01:pip.near)*Math.tan(lens*pi/360):Math.max(size*h/Math.max(120,b-top),wide*h/(r-l))*(leaving?.84:1)/(view||gaze||shot?1:zoom);const want={x:(w/2-(l+r)/2)/h,y:((top+b)/2-h/2)/h}
 // Pip leans in to a thing, and steps back from a wide one as far as there is room. The lens opens to see all of it from there.
 // What the story shows is seen from one spot. And with a page open nobody backs out through the wall to see more.
 if(eyes&&!walk&&!shot?.flown){
  const far=eye?.away||Math.min(Math.max(LEAN,most),backwards(target,dest,tilt)),open=2*far*Math.tan((lens=Math.max(26,Math.min(portrait()||info().round?76:60,360/pi*Math.atan(most/2/far))))*pi/360)
  if(eye?.away||dlg.open)most=open
 }
 fov=ease(fov,lens,keen);span=ease(span,most,keen);shiftX=ease(shiftX,want.x,pan);shiftY=ease(shiftY,want.y,pan)
 center.lerp(target,keen);if(center.distanceTo(target)>.001)dirty=true
 cameraMoving(!!leaving||(walk?follow<.55&&!reduce:Math.abs(Math.sin((dest-az)/2))>.002||Math.abs(pitch-tilt)>.003||center.distanceTo(target)>.006||Math.abs(span-most)>.01||Math.abs(fov-lens)>.05||Math.abs(shiftX-want.x)>.003||Math.abs(shiftY-want.y)>.003))
 const dir=new V(sin(az)*cos(pitch),sin(pitch),cos(az)*cos(pitch)),away=span/2/Math.tan(fov*pi/360)
 cam.position.copy(center).addScaledVector(dir,away)
 if(air){
  // The camera keeps above the ground, and where a slope would come between it and Pip it looks over that.
  const {x,z}=center,at=cam.position,y=pip.at.y+.45,X=at.x-x,Z=at.z-z;let low=world.ground(at.x,at.z)+.35
  if(walk&&!eyes)for(let t=.2;t<1;t+=.1)low=Math.max(low,Math.min(y+8,y+(world.ground(x+X*t,z+Z*t)+.1-y)/t))
  at.y=Math.max(at.y,low)
 }
 cam.lookAt(center);cam.fov=fov;cam.aspect=w/h;cam.shiftX=shiftX;cam.shiftY=shiftY;cam.updateProjectionMatrix();cam.updateMatrixWorld()
 // What stands against a wall is in the way of a close look that is taken from there.
 if(!air){const {half:[x,z]}=walled[state.room],{x:X,z:Z}=cam.position,near=walk||leaving?0:.6;hung[state.room].forEach((g,i)=>{g.visible=[X>near-x,Z>near-z,Z<z-near,X<x-near][i]})}
 paintAreas(ease,now);paintDoors(ease,now);paintPal(ease,now);shake(now);carry(ease)
 // Whoever stands between the camera and what it looks at steps out of the picture.
 pip.figure.visible=!eyes&&!shot&&!blocks(pip.at)
 list=null;veiled=0;if(world.drift(late))dirty=true
 herd.paint(now,late,az);if(complete&&!herd.aloft()&&!view&&!focus&&!show&&!dlg.open&&!travelling)strayNote()
 if(air){
  if(world.tick(now,late,pip.at,cam.position,moved||dirty||went&&reduce,mechanism||eye?center:pip.at)){if(reduce)dirty=true;else settling=true}
  // Whatever stands in front of what is being looked at lets it show through. Round Pip the gap is just as tall as Pip is in the picture, and low things stay as they are.
  // Nothing is in the way of Pip's own eyes.
  const k=canvas.width/w,near=mechanism||eye,own=eyes&&walk,[x,y]=near?[(clear.l+clear.r)/2,(clear.t+clear.b)/2]:onto(new V(0,.9,0).add(pip.at)),to=(near?center.clone():new V(0,.9,0).add(pip.at)).sub(cam.position)
  // What hangs right in front of the camera cannot be made out. It fades, and a tap goes past it.
  veiled=own||shot?.flown?0:near?away*(near.veil??.62):walk?pip.near*.35:0;world.common.veil=[veiled];world.common.own=[+eyes]
  // A house that stands between the camera and Pip steps aside altogether.
  const way=pip.head.clone().sub(cam.position),reach=way.length(),beside=walk&&!own?world.houses(cam.position,way.normalize(),reach):[],home=world.common.home=Array(16).fill(0),yard=world.common.yard=Array(16).fill(-9)
  beside.forEach(([[x,z,w,d,a,round],l,signs],i)=>{home.splice(i*4,4,x,z,cos(a),sin(a));yard.splice(i*4,4,w,round?w:d,Math.min(1,l*4),signs)})
  world.beside=beside
  world.common.hole=own||shot?.flown?[0,0,0,0]:[x*k,canvas.height-y*k,near?veiled:to.length()-.28,(near?Math.hypot(w,h)*2:h*(1.2/span+(beside.length?0:pip.tight*1.4)))*k];world.common.aim=[...to.normalize().toArray(),near?-999:pip.at.y+.4]
 }else{
  const key=[state.room,view,nearby(),...hung[state.room].map(g=>g.visible),pal.visible&&pal.position.toArray().map(v=>v.toFixed(2)),pip.at.toArray().map(v=>v.toFixed(2)),pip.figure.visible].join('/')
  if(lastShadow!==key){sun.shades[0].stale=true;lastShadow=key}
 }
 if(went&&dirty&&dt<250&&sharp.judge(dt,now,w*h*Math.min(devicePixelRatio,2)**2))resolution()
 paintAim(now);const still=emote(now)
 if(folk.dress(cam,canvas.height,reduce?1e9:Math.max(4,beat*.2)))dirty=true
 liven(dt/1000,now)
 renderer.render(scene,cam);const few=cold?99:1+Math.floor(dt/40);if(cold)warm();if(renderer.sharpen(few))dirty=true;still();settle();pins();offer();if(speaker)placeSpeech();stumbles=0
 if(cursorKey)placeCursor()
}
const LEAN=2.8
// How far one can step back from something before there is a wall or the ceiling.
function backwards(p,az,up){
 if(wild(state.room))return 99
 const {half:[x,z],high}=walled[state.room],d=new V(sin(az)*cos(up),sin(up),cos(az)*cos(up)),to=(v,by,end)=>Math.abs(by)<.001?99:((by>0?end:-end)-v)/by
 return Math.max(1,Math.min(to(p.x,d.x,x-.2),to(p.z,d.z,z-.2),d.y>0?(high-.1-p.y)/d.y:99))
}
// The open puzzle, and what has to fit on the screen: height then width, in the world's own units.
const machine=()=>activeMachine[view]
function bounds(){
 const m=machine(),eye=gaze||focus||shot
 return m?[m[6],m[7]||m[6]*1.08]:eye?[eye.width,eye.wide||eye.width*1.08]:[11.6,12.7]
}
// Where a point of the world is on the screen. What lies behind the camera gets a place past the edge on its own side.
function onto(p){
 const v=p.project(cam),back=v.z>1
 return [(1+(back?v.x>0?-9:9:v.x))*w/2,back?9e3:(1-v.y)*h/2,back]
}
// How wide Pip's own eyes see, from top to bottom. Zooming in is a closer look.
const sees=()=>Math.max(32,Math.min(84,(portrait()?78:66)/closeness))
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
 const W=msg.offsetWidth,H=msg.offsetHeight,left=Math.max(14,Math.min(w-W-14,x-W/2)),top=Math.max(clear.t,Math.min(h-H-70,y-H-14))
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
function play(time,draw,done,still,fly){
 hover.hidden=true;document.body.classList.add('cinema')
 show={time,draw,done,fly,skip:reduce&&!still};dirty=true
}
// Where the camera is while a film flies it: `[x,y,z]` of what it looks at, from which side, how steeply, how wide the picture is there, and its lens.
const aloft=([x,y,z,yaw,tilt,width,lens=44])=>({flown:true,at:new V(x,y,z),yaw,tilt,width,lens})
// The name of the game over the picture, for as long as a film wants it there.
const entitled=on=>{$('#title').classList.toggle('on',!!on)}
// An area can have a short scene for a puzzle that was solved, for a page of its story, or for a move in the middle of a puzzle.
// It can be seen the way one of the area's `looks` is, or fly the camera itself.
const reel=(id,area)=>id&&area?.film?.(id,{tone,title:entitled,jars:deal})
function roll(f,next,area){
 if(!f)return next()
 const look=area.looks?.[f.look];if(look){const [o,x,y,z,yaw,tilt,width]=look;shot=witness({at:o.localToWorld(new V(x,y,z)),yaw,tilt,width},o)}
 play(f.time,f.draw,next,f.still,f.fly)
}
const filmed=(id,next,area=here())=>roll(reel(id,area),next,area)
function chime(){[392,493.88,587.33,784].forEach((n,i)=>tone(n,.85,i*.11))}
// A sheet of paper: words, then a contents list, then what to do next.
// A button is [name, action]. A list row is [name, action, note on the right].
function panel(title,body,buttons,rows=[],kind=''){
 dlg.className=kind;dlg.innerHTML='<h2>'+title+'</h2>'+(body?'<div class="words">'+body+'</div>':'')
 const fill=(kind,items)=>{
  const at=document.createElement('div');at.className=kind
  for(const [name,fn,note] of items){
   // A row without anything to do is a heading.
   if(!fn&&kind==='list'){const s=document.createElement('small');s.className='over';s.textContent=name;at.append(s);continue}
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
function reset(){over=true;storage.removeItem(KEY);location.reload()}

// ── What a tap finds ───────────────────────────────────────────────
const ray=new T.Raycaster()
// The name a player would be pointing at: a puzzle part inside a puzzle, otherwise the object.
// A figure or a label can answer for a part it is not built into, through `userData.as`.
// The parts of an open puzzle that is `afield` go by their full name, `puzzle/tile3`, because they answer from where Pip stands.
function keyOf(o){
 let id='',top
 for(;o;top=o,o=o.parent){if(!o.visible)return '';id||=o.userData.as?.()||o.name;if(o===scene)break}
 // Until Pip can get there, a part of the valley has things to poke and nothing to find out.
 if(!id||wild(state.room)&&barred(zones.indexOf(top))&&!/^to\d/.test(id))return ''
 // So do those that would take what is in the open jar: the weather falls on them from anywhere.
 if(id.startsWith('part/')){const [,puzzle,k]=id.split('/');return puzzle===view?k:(J.afield.has(puzzle)||J.takes[puzzle]?.includes(hand))&&isOpen(puzzle)?puzzle+'/'+k:puzzle}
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
const partKey=/^tile\d+$/,farKey=/^\w+\/tile\d+$/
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
   // The nearest one that lies more that way than any other. What lies further to one side only counts when there is nothing else.
   const off=Math.abs(vx*dy-vy*dx),cost=Math.hypot(along,off)+(off>along?1e4:0)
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
// The light in front of a door is only floor.
let list=null,veiled=0
function things(){
 if(list)return list
 const roots=!wild(state.room)?scene.children.filter(o=>o!==world.wilds&&o!==pip.figure&&(o!==pal||!underfoot())):[...zones.filter((z,i)=>wild(i)&&z.visible&&world.far(i,pip.at.x,pip.at.z)<places[i][3]+SIGHT),world.house,world.posts,pal]
 list=[]
 const take=o=>{if(!o.visible)return;if(o.isMesh&&o.raycast===T.Mesh.prototype.raycast&&!o.userData.floor)list.push(o);for(const c of o.children)take(c)}
 for(const o of roots)if(o.visible){o.updateWorldMatrix(true,true);take(o)}
 return list
}
// How far off something can be and still get weather or a tap.
const SIGHT=45
// What lies along a line of sight, nearest first. Houses and hills hide what is behind them.
// What is drawn see-through, so that Pip stays in view, lets a tap through as well.
function ahead(x,y){
 ray.setFromCamera({x:2*x/w-1,y:1-2*y/h},cam)
 // What has faded in the picture is not there for a tap either. gl.js has the same rule.
 const {hole:[a,b,deep,wide],aim:[i,j,l,foot]}=world.common,{from,way}=ray,k=canvas.width/w,up=canvas.height-y*k-b,inside=Math.hypot((x*k-a)*1.5,up*(up<0?1.5:1))<wide*.87,level=(deep-.15)/Math.max(.2,way.x*i+way.y*j+way.z*l),past=inside?level:0
 // An empty place for a piece of some puzzle cannot be seen. Between the camera and Pip nobody means it.
 const near=wild(state.room)&&!eyes&&!view&&!focus?level-.35:0,vacant=o=>o.layers.mask&2&&!o.userData.baked&&/^part\//.test(o.parent.name)&&!J.afield.has(o.parent.name.split('/')[1])
 const aside=d=>{
  let gone=0,wall=-1,rim=.2,loose=false
  for(const [[X,Z,W,D,a],l,signs] of world.beside){
   const u=from.x+way.x*d-X,v=from.z+way.z*d-Z,tree=signs>5e3,own=signs<999,r=tree?Math.hypot(u,v)-W:Math.max(Math.abs(u*cos(a)-v*sin(a))-W,Math.abs(u*sin(a)+v*cos(a))-D)
   if(own&&r<rim){rim=r;wall=l}else if(r<(!own?.3:from.y+way.y*d>signs?1.1:.65)){gone=Math.max(gone,l);loose=loose||!own&&!tree}
  }
  return (wall>=0&&!(loose&&rim>.06)?wall:gone)>.12
 }
 const hits=ray.intersectObjects(things(),false).filter(({distance:d,object:o})=>d>veiled&&(d>past||o.keep||from.y+way.y*d<foot+.3)&&!(d<near&&vacant(o))&&!aside(d));if(!hits.length||!wild(state.room))return hits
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
// Some things lead to another room, and some do something when they are touched.
const leads=id=>/^to\d/.test(id)?+id.slice(2):undefined
const acts=id=>!!id&&(!!targets[id]||farKey.test(id)||!!J.strays[id]||leads(id)!==undefined)
// The part, or the thing, that belongs to the close-up already open.
const mine=id=>partKey.test(id)||id===(view||focus?.id)
// The solid thing that can be seen at a point. The invisible boxes round small things do not count.
const firm=({object:o})=>(o.userData.baked||!(o.layers.mask&2))&&!o.material.transparent,contact=(x,y)=>ahead(x,y).find(firm),sight=(x,y)=>contact(x,y)?.object
const aids=id=>!!J.links[view]?.includes(id)&&id in clues&&!games[id]
// Whether a point lies beside whatever is being looked at. The gaps between its parts do not, and neither does a near miss.
function beyondIt(x,y){
 const p=new V,dots=[]
 for(const m of things())if(firm({object:m})&&mine(keyOf(m))){
  const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const {min:a,max:b}=g.boundingBox
  for(let i=0;i<8;i++){const q=onto(p.set((i&1?a:b).x,(i&2?a:b).y,(i&4?a:b).z).applyMatrix4(m.matrixWorld));if(!q[2])dots.push(q)}
 }
 const rim=dots.length?around(dots):[]
 return !rim.length||rim.some(([a,b],i)=>{const [c,d]=rim[(i+1)%rim.length];return ((x-a)*(d-b)-(y-b)*(c-a))/(Math.hypot(c-a,d-b)||1)>12})
}
const bulk=o=>o.userData.bulk??=new T.Box3().setFromObject(o).getSize(new V).length()
// The thing a name stands for.
const bodyOf=id=>targets[id]?.[0]||scene.getObjectByName(farKey.test(id)?'part/'+id:id)
const ringOf=r=>Array.from({length:8},(_,i)=>[r*cos(i*pi/4),r*sin(i*pi/4)])
// What a tap means: the thing under it, or else the nearest one within a finger's width.
function pointed(x,y,touch){
 const id=identify(x,y),seen=view?null:sight(x,y),thing=seen&&!acts(keyOf(seen))&&loose(x,y,seen)
 // A thing that answers for itself gives way only to something smaller, and it is never a way out.
 // Anything else solid can still be a near miss, but walking off needs the closest aim.
 // Mica is always about, so somebody who only taps close to them means what is behind.
 const fits=(k,r=0)=>view?partKey.test(k):acts(k)&&(k!=='pal'||r<9)&&(thing?leads(k)===undefined&&bulk(bodyOf(k))<bulk(thing):!seen&&!wild(state.room)||r<12||leads(k)===undefined)
 // Someone standing beside an open puzzle can still be spoken to, and its own clues can be read from there.
 if(fits(id)||view&&id&&(speaks(id)||aids(id)))return id
 // A finger is wide, but a thing it lands on squarely gives way only to a part right beside it.
 // Out of doors the same goes for ground close by. What shows small and far off behind its edge was not meant.
 const step=()=>{const far=contact(x,y)?.distance??200,{from,way}=ray;return Math.min(far,world.clear(from,way,far))},near=touch&&!view&&wild(state.room)?step():200
 for(const r of !touch?[7]:thing||acts(id)?[11]:[11,22])for(const [a,b] of ringOf(r)){const k=identify(x+a,y+b);if(fits(k,r)&&!(r>12&&bodyOf(k)?.getWorldPosition(new V).distanceTo(cam.position)>Math.max(14,near*2.5)))return k}
 return acts(id)&&!thing?id:!touch&&!view&&swung(x,y)?'to'+hot.to:''
}
// A door opens further under the pointer, and can swing out from under it. Where it stood before still means that door.
function swung(x,y){
 if(!hot||shut(hot))return false
 const {leaf,rest=0,turn}=hot,now=leaf.rotation.y,near=contact(x,y)?.distance??1e9,parts=[];leaf.traverse(o=>{if(o.isMesh)parts.push(o)})
 leaf.rotation.y=rest+turn*AJAR;leaf.updateMatrixWorld(true)
 const hit=[[0,0],...ringOf(7)].some(([a,b])=>{ray.setFromCamera({x:2*(x+a)/w-1,y:1-2*(y+b)/h},cam);return ray.intersectObjects(parts,false)[0]?.distance<near+.05})
 leaf.rotation.y=now;leaf.updateMatrixWorld(true);return hit
}
let drag=null,flick=null
// ── Dragging ───────────────────────────────────────────────────────
// Inside a puzzle a drag belongs to the piece under the finger. `holds` says how each puzzle's
// pieces move: carried somewhere, traced in one line, turned about a centre or rolled. A drag
// on anything else counts as a tap, so a shaky finger still works. docs/chapters.md lists the kinds.
let grip=null,gliding=false
const adrift=[],holds={}
const onScreen=([o,x,y,z])=>onto(o.localToWorld(new V(x,y,z)))
const under=(x,y,past)=>{for(const [a,b] of [[0,0],[9,0],[-9,0],[0,9],[0,-9]]){const k=identify(x+a,y+b,past);if(k.startsWith('tile'))return +k.slice(4)}return -1}
function grab(x,y,touch){
 const key=view&&hand<0?pointed(x,y,touch):'';if(!partKey.test(key))return null
 return {key,i:D[view]?-1:+key.slice(4),how:!D[view]&&holds[view]||{},x,y,at:[x,y],over:-1,turned:0,done:0}
}
function press(key,[x,y]=grip?.at||[]){clickFeedback();if(x!==undefined)ripple(x,y,true);operate(view,key,-1,true)}
// Move a part on by n taps, as if only the last one happened.
const hush={tone(){},tell(){},remember(){},say(){},solve(){},film(){},pick:()=>-1,jar:-1,drag:true}
function step(i,n){for(let k=1;k<n;k++)home(view).operate(view,i,pieces[view],hush);press('tile'+i)}
function pull(x,y){
 const g=grip,{how,i}=g,a=pieces[view],count=n=>typeof n==='function'?n(i):n
 if(!g.kind){
  g.item=how.carry?.(i,a)
  const centre=how.turn?.(i,ahead(g.x,g.y)[0]?.object)
  g.kind=g.item?'carry':how.trace?'trace':centre?'turn':how.roll?'roll':'tap'
  if(centre)g.centre=onScreen(centre)
  g.stops=g.item&&how.stops&&[[0,-1],...how.stops(i,a)]
  if(g.kind==='carry'){pick=-1;adrift.splice(0,adrift.length,g);tone(330,.06,0,.04)}
  else if(g.kind==='tap')return press(g.key)
  else if(g.kind==='trace'){if(i!==how.trace(a,pick)&&how.starts?.(i,a))pick=-1;if(i!==how.trace(a,pick)&&(how.only?.(i,a,pick,i)??true))press(g.key)}
 }
 if(g.kind==='trace'){
  // A quick finger skips over parts between two events, so look all along its path.
  const [px,py]=g.at,n=Math.max(1,Math.ceil(Math.hypot(x-px,y-py)/9))
  for(let k=1;k<=n;k++){
   const j=under(px+(x-px)*k/n,py+(y-py)*k/n)
   if(j<0||j===g.over||!view||D[view])continue
   g.over=j;if(j===how.trace(pieces[view],pick)||!(how.only?.(j,pieces[view],pick,i)??true))continue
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
  let n=0;while(how.at(copy,i)!==to&&n<9){home(view).operate(view,i,copy,hush);n++}
  if(n&&n<9)step(i,n)
 }else if(g.stops){
  // Along a line it settles at the nearest stop. Some pieces move on the first tap, so only finish what is still picked.
  const [,to]=g.stops.reduce((a,b)=>Math.abs(b[0]-g.along)<Math.abs(a[0]-g.along)?b:a)
  if(to>=0){operate(view,'tile'+i,-1,true);if(view&&pick>=0)press('tile'+to,[x,y])}
 }else if(g.over>=0){operate(view,'tile'+i,-1,true);if(view)press('tile'+g.over,[x,y])}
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
canvas.onpointerleave=()=>{hover.hidden=true;aimed(null);if(hot){hot=null;dirty=true}}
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
 drag={blocked:travelling,x:e.clientX,y:e.clientY,at:[e.clientX,e.clientY],a:focus?.yaw,m:false,slop:e.pointerType==='touch'?11:6}
 grip=grab(e.clientX,e.clientY,e.pointerType==='touch')
}
canvas.onpointermove=e=>{
 if(drag&&e.pointerType==='mouse'&&!e.buttons)canvas.onpointercancel()
 if(fingers.has(e.pointerId))fingers.set(e.pointerId,e)
 if(fingers.size>=2){setZoom(pinchValue*distance()/Math.max(1,pinch));return}
 if(drag){
  const dx=e.clientX-drag.x
  if(Math.hypot(dx,e.clientY-drag.y)>drag.slop)drag.m=true
  if(view){if(drag.m&&grip){canvas.style.cursor='grabbing';pull(e.clientX,e.clientY)}return}
  if(!drag.m)return
  dirty=true;canvas.style.cursor='grabbing'
  // Round a thing one can lean a little to either side.
  if(focus){const base=targets[focus.id][4];focus.yaw=Math.max(base-.67,Math.min(base+.67,drag.a-dx*2/w));return}
  // The place goes with the finger, whether it is seen past Pip or through Pip's eyes. There a slow finger holds on to it, and a quick one turns it further, or it would take many strokes to look round.
  const [X,Y]=drag.at,now=performance.now(),{t=now-16,v=[0,0]}=drag,k=eyes?-2*Math.tan(fov*pi/360)/h*(1.15+(portrait()?2.1:.6)*Math.min(1,Math.hypot(e.clientX-X,e.clientY-Y)/Math.max(4,now-t))):-3.2/Math.min(w,870),by=[(e.clientX-X)*k,(e.clientY-Y)*k*(eyes?1:.7)]
  pip.look(...by,now);if(eyes){const part=Math.min(1,(now-t)/60);drag.v=v.map((v,i)=>v+(by[i]/Math.max(4,now-t)-v)*part);drag.t=now}
  drag.at=[e.clientX,e.clientY];return
 }
 const id=pointed(e.clientX,e.clientY),room=id?leads(id):undefined,own=id&&(view||focus)&&mine(id),beside=!id&&(view||focus)&&beyondIt(e.clientX,e.clientY)
 const door=e.pointerType==='touch'||room===undefined?null:doorTo(room)||null;if(door!==hot){hot=door;dirty=true}
 if(e.pointerType!=='touch'&&(hand>=0||aim))aimed([e.clientX,e.clientY])
 canvas.style.cursor=beside?'zoom-out':hand>=0?'crosshair':(id?!(view&&own&&!partKey.test(id)):!view&&loose(e.clientX,e.clientY))?'pointer':view?'default':'grab'
 const name=(own?'':room!==undefined?rooms[room]+(locked(room)?', locked':''):nameOf(id))||''
 hover.hidden=!name||e.pointerType==='touch'
 if(!hover.hidden){hover.textContent=name;hover.style.left=Math.min(w-130,e.clientX+10)+'px';hover.style.top=Math.max(0,e.clientY-40)+'px'}
}

// ── The save and the places ────────────────────────────────────────
// A damaged or foreign save starts a fresh game rather than a blank page.
let state=(()=>{try{const s=JSON.parse(storage.getItem(KEY)||'null');if(s&&typeof s==='object'&&s.done&&typeof s.done==='object')return s}catch{}return null})()||{room:0,done:{},notes:{},pieces:{}}
// It can be old, or somebody has had a go at it. Whatever is not the kind of thing it should be is let go.
for(const k of ['notes','pieces','help','seen','strays'])if(state[k]?.constructor!==Object)delete state[k]
if(!Array.isArray(state.at)||state.at.length!==4||!state.at.every(Number.isFinite))delete state.at
// These are counted with.
for(const i in state.help)if(!Number.isFinite(state.help[i]))delete state.help[i]
if(!Number.isFinite(state.hints))delete state.hints
state.notes??={};state.pieces??={};state.strays??={}
const rooms=J.rooms.map(r=>r.name),info=(i=state.room)=>J.rooms[i]
// A save can only put Pip where somebody could have got to.
{const r=state.room;if(!Number.isInteger(r)||!J.rooms[r]||J.rooms[r].needs&&!state.done[J.rooms[r].needs])state.room=0}
const zones=rooms.map(()=>group()),walled=[],hung=[]
// The places in the open air stand where they belong in the valley. The rooms are built apart from it and entered through a door.
for(const i in places)zones[i].position.set(...places[i].slice(0,3))
const D=state.done,N=state.notes,pieces=state.pieces
const folk=figures(make),world=outdoors({...make,plants,scene,renderer,hemi,sun,reduce,batch,embody}),pip=glide({...make,scene,folk,reduce,embody},stroll({...make,scene,folk,reduce,sound:n=>tone(n%2?132:118,.05,0,.011)}),{world,can:()=>winged()&&(D[J.gifts.lent]?'blue':'yellow'),heard:kind=>{dirty=true;flutter[kind]?.()}})
eyes=ownEyes||!wild(state.room)
// The programs that draw all this are built beside the rest of the start, so that nobody has to wait for them.
renderer.prepare(scene,cam,wild(state.room))
// Somebody is drawn as a figure, see folk.js. The simple shapes in the same place stay, unseen: they are what a finger finds, what the
// camera measures and what Pip walks round. `act` is how they move, see acting.js.
function embody(g,who,act){
 // Nobody is ever cut in half to show Pip behind them.
 g.traverse(o=>{if(o.isMesh){o.layers.set(1);o.keep||=1;o.userData.baked=o.material}})
 const f=folk.make(who);f.body.keep=1;f.host=g;f.act=act?.(f);f.group.userData.figure=true;g.userData.figure=f;g.add(f.group);return f
}
// The postal finch.
function mica(g){
 ball(g,teal,0,.52,0,.46,.5,.43);ball(g,navy,0,1,.04,.47);cyl(g,teal,0,1.39,0,.38,.16,.49)
 g.userData.who='Mica';return embody(g,'mica',finch)
}

// ── What there is to know ──────────────────────────────────────────
const {games,links,locations,foundAt,whys,quests,names,motifs}=J,clues={pal:['Mica',()=>micaSays()],...J.clues,...J.stories},stories=Object.keys(J.stories),fresh=(id,was)=>J.fresh[id]?.(was)||[]
// Once a thing has got to where it belongs, its puzzle can go on there. `J.later` gives that place, what is left to do, what the paper says then, and hints of its own.
const later=id=>!D[id]&&pieces[id]&&J.later[id]?.(pieces[id])||[],seatOf=id=>later(id)[0]??locations[id]
// Which puzzle a clue is for: the one its area names, or the first one that it is laid beside.
const solves={...J.solves};for(const id in links)for(const k of links[id])if(k in clues)solves[k]??=id
// A puzzle is open when everything it waits for is solved. There is no single next one.
const isOpen=id=>!D[id]&&(J.after[id]||[]).every(k=>D[k]),openNow=()=>J.ids.filter(isOpen),finished=()=>J.ids.every(k=>D[k])
// A save of an older version can hold what is no longer there, or half a puzzle that does not fit this one.
for(const id in D)if(!J.ids.includes(id))delete D[id]
for(const id of Object.keys(N)){
 if(Object.hasOwn(games,id)&&D[id])N[id]=[games[id][0],games[id][5]]
 else if(Object.hasOwn(clues,id))N[id]=clues[id].map(v=>typeof v==='function'?v(D):v)
 else delete N[id]
}
for(const id in pieces){
 const a=pieces[id],start=fresh(id)
 if(!Object.hasOwn(games,id)||!Array.isArray(a)||(start.length>1?a.length!==start.length:a.length<start.length)||a.length>999||a.some(n=>!(Number.isFinite(n)&&Math.abs(n)<1e4)))delete pieces[id]
}
const titled=(over,title)=>'<small class="over">'+over+'</small>'+title
const nameOf=id=>{const n=names[id]||names[id?.split('/')[0]]||'';return typeof n==='function'?n(D,pieces):n},pages=()=>stories.filter(id=>N[id]).length
const picture=id=>'<svg aria-hidden="true" viewBox="0 0 48 48"><path d="'+(motifs[id]||motifs[id.split('/')[0]]||shapes.circle)+'"/></svg>'

// ── The paper beside a thing ───────────────────────────────────────
// Links are quiet buttons under the words.
function sheet(title,body='',ways=[]){
 aside.hidden=!title;delete aside.dataset.hint;delete aside.dataset.about
 if(title){
  // A blank line is a lot of paper beside a puzzle.
  aside.innerHTML='<h2>'+title+'</h2><div class="words">'+body.replaceAll('<br><br>','<span class="gap"></span>')+'</div>'
  for(const [name,fn] of ways){const b=document.createElement('button');b.textContent=name;b.onclick=fn;(aside.querySelector('.ways')||aside).append(b)}
  aside.scrollTop=0;settleIn(aside)
 }
 lay()
}
// Keep a clue or a story page, and lay it beside the thing it was found on.
function write(id,title,body){
 if(typeof body==='function')body=body(D)
 const story=stories.includes(id),fresh=!N[id]
 N[id]=[title,body];save();if(fresh){progressed();kept()}
 markDoors()
 if(!story)return sheet(title,body+(fresh?'<small class="kept">Kept in your notebook.</small>':''))
 sheet(titled('Story page '+(stories.indexOf(id)+1)+' of '+stories.length,title),body+(fresh&&pages()===stories.length?'<br><br><b>Every page found.</b>':''),[['Story pages',storyPages]])
}
const kept=()=>$('#notes').animate?.([{scale:'1',boxShadow:'0 0 0 0 #ffd98a'},{scale:'1.13',boxShadow:'0 0 0 4px #ffd98a'},{scale:'1',boxShadow:'0 0 0 7px transparent'}],950)
// People and things with nothing to keep answer on the spot. The camera stays where it is.
// A line that helps with a puzzle can be spoken too, if its area lists it in `said`. It is kept as well.
const speaks=id=>id in clues&&!games[id]&&(J.said.includes(id)||!solves[id]&&!stories.includes(id))
function speak(id){
 const text=solves[id]?learn(id):wordsOf(id)
 if(text)say(text,Math.max(3600,1500+text.length*58),targets[id]?.[0])
}
const wordsOf=id=>{const line=clues[id][1];return typeof line==='function'?line(D):line}
// Keep a clue. If its puzzle is open, it is written on the card there and then.
function learn(id){
 const text=wordsOf(id)
 if(!N[id]){progressed();kept()}
 N[id]=[clues[id][0],text];save();markDoors();if(view&&!D[view])bench(id)
 return text
}
// An open puzzle keeps its instruction and every clue found for it at hand. `fresh` is the one found just now.
let tallest=0,spare=0
function bench(fresh){
 const id=view,all=links[id]||[],missing=all.filter(i=>!D[i]&&!N[i]),n=missing.length,rows=missing.map(i=>foundAt[i]??locations[i]),near=rows.filter(r=>r===state.room).length,open=state.folded!==id
  ,nearby=wild(state.room)?' close by':' in this room'
 const card=shown=>sheet('<button class="fold" aria-expanded="'+open+'">'+games[id][0]+'</button>',!open?'':'<div class="instruction">'+games[id][1]
  +(n?'<div class="missing">'+['','One clue is','Two clues are','Three clues are','Four clues are','Five clues are'][n]+' not in your notebook yet'+(near===n?':'+nearby:near?', '+(near>1?near:'one')+' of them'+nearby:rows.every(r=>r===rows[0])?'. Try '+theRoom(rows[0]):', in other places')+'.</div>':'')+'</div>'
  +helpList(id)+shown.map(evidence).join(''),open&&helped(id)?helpMore(id):[])
 // The paper is as tall as all the clues need from the start, so that finding one moves nothing in the scene.
 tallest=0;if(!fresh)spare=0
 if(open&&n){card(all);tallest=aside.offsetHeight}
 const found=all.filter(i=>!missing.includes(i));card(found)
 aside.querySelector('.fold').onclick=fold
 const at=open?found.indexOf(fresh):-1;if(at>=0){const news=aside.querySelectorAll('.fact')[at];news.classList.add('new');reveal(news)}
}
// On a small screen the newest thing can start below the edge of the paper.
function reveal(o){
 const a=o?.getBoundingClientRect(),b=aside.getBoundingClientRect()
 if(a?.bottom>b.bottom-14)aside.scrollTop+=a.top-b.top-16
}
function fold(){state.folded=state.folded===view?'':view;save();bench()}
// An area can say what a clue means for one of its own puzzles. What a solved puzzle has settled is drawn, with the words that go with it.
const outcome=id=>N[id]?.[1]||(games[id]?games[id][5]:wordsOf(id)),proof=id=>D[id]?J.evidence(id):''
const evidence=id=>{
 const [title,words=outcome(id)]=J.recalls[view]?.[id]||[]
 return '<section class="fact"><small>'+(title||games[id]?.[0]||clues[id][0])+'</small><div>'+proof(id)+(words?'<div>'+words+'</div>':'')+'</div></section>'
}

// ── Hints ──────────────────────────────────────────────────────────
// Nobody gets one without asking. A hint comes one step at a time: where to look, how to think, the answer. `state.hinted` is the puzzle of the last one.
let stuckFor=0
function progressed(){stuckFor=0;document.body.classList.remove('stuck')}
const helpNames=['Where to look','How to think','The answer'],helpAsks=['Give me a hint','Another hint','Show the answer']
const helpSteps=id=>(later(id)[3]||J.tips[id]||[]).map(t=>typeof t==='function'?t(D,pieces[id]):t),helpKey=id=>later(id)[3]?id+'+':id,helped=id=>state.help?.[helpKey(id)]||0
const helpList=id=>helped(id)?'<ol class="help">'+helpSteps(id).slice(0,helped(id)).map((t,i)=>'<li><b>'+helpNames[i]+'</b> '+t+'</li>').join('')+'</ol><div class="ways"></div>':''
const helpMore=id=>helped(id)<helpSteps(id).length?[[helpAsks[helped(id)],()=>ask(id)]]:[]
function ask(id){
 state.help={...state.help,[helpKey(id)]:Math.min(helpSteps(id).length,helped(id)+1)};state.hints=(state.hints||0)+1;state.hinted=id
 progressed();save();markDoors();showHelp(id);reveal(aside.querySelector('.help li:last-child'))
}
function showHelp(id){
 if(id===view){state.folded='';return bench()}
 const at=seatOf(id)
 sheet(games[id][0],(at===state.room?'':'<p class="where">'+rooms[at]+'</p>')+helpList(id),[...helpMore(id),...(at===state.room?[]:[['Map',valleyMap]]),['Close',()=>sheet('')]]);aside.dataset.hint=id
}
// The lamp opens the hints at the step reached so far, and a second press goes one further. The answer has its own button.
const hint=id=>{const n=helped(id);!n||(id===view||aside.dataset.hint===id)&&!aside.hidden&&n<2?ask(id):showHelp(id)}
// It is about what Pip looks at, or else about what is open where Pip is. With several of those the player picks one.
function lamp(){
 const at=[view,focus?.id,aside.dataset.about].find(id=>id in games&&isOpen(id));if(at)return hint(at)
 const all=openNow(),near=[k=>seatOf(k)===state.room,k=>info(seatOf(k)).module===info().module].map(f=>all.filter(f)).find(l=>l.length)||all
 if(!all.length)return sheet('Nothing left to solve',pages()<stories.length?'There is still something to read somewhere.':'You have seen all of it.',[['Close',()=>sheet('')]])
 if(near.length===1)return hint(near[0])
 panel('Which one?','',[['Close']],near.map(id=>[quest(id),()=>hint(id),rooms[seatOf(id)]]))
}
$('#hint').onclick=lamp
const quest=id=>later(id)[1]||quests[id]||games[id][0]
// What is wanted for the last hint, until its puzzle is solved: the clues that nobody has read yet, and the thing itself. The way to its place is lit as well.
const guided=()=>state.hinted&&isOpen(state.hinted),wanted=id=>guided()&&(id===state.hinted||!!links[state.hinted]?.includes(id)&&!N[id]&&!D[id])

// ── Looking at something ───────────────────────────────────────────
// `maker` is the area that a thing comes from, wherever it stands by now. `tales` are pages that a thing tells when it is tapped.
const targets={},activeMachine={},points=[],maker={},tales={}
// Where a thing is and how it is seen best. A puzzle that is worked where it stands has no close look, so for that it is the thing its sign hangs on.
function placeOf(id){
 if(targets[id]||!J.afield.has(id))return targets[id]
 const o=points.find(p=>p.id===id)?.o||bodyOf(id+'/tile0');if(!o)return
 const {x0,x1,z0,z1,top,size}=hull(o),e=o.matrixWorld.elements
 return [o,...o.worldToLocal(new V((x0+x1)/2,(top+e[13])/2,(z0+z1)/2)).toArray(),Math.atan2(e[8],e[10]),0,Math.max(.8,Math.min(3,size))]
}
function reward(id){
 const [title,where='']=J.prizes[id]||[];return title?'<div class="prize">'+picture(id)+'<div><strong>'+title+'</strong><small>'+where+'</small></div></div>':''
}
function updateMode(keep){
 cameraMoving()
 document.body?.classList?.toggle('working',!!view)
 if(!view){cursorKey='';$('#cursor').hidden=true}
 document.body?.classList?.toggle('focused',!!focus)
 $('#undo').hidden=!view||!!D[view]||games[view]?.[2]===false;$('#undo').textContent=$('#undo').title=games[view]?.[2]||'Reset'
 const close=!!focus||!!view
 if(header.hidden&&!close)settleIn(header)
 header.hidden=close;back.hidden=!close
 if(!view&&keep!==true)sheet('');else lay()
 $('#destinations').hidden=close
}
const ready=id=>!!games[id]&&isOpen(id)
// One tap does the whole thing: move in, then open the puzzle or read the clue.
function approach(id,seen){
 // Out of doors a thing belongs to the place it stands in, also for somebody who reaches it from outside.
 const at=wild(state.room)?site(id):undefined
 if(at!==undefined&&at!==state.room){if(barred(at)){const why=refusal(at);return why&&say(why)}nowIn(at);if(dlg.open)return}
 maker[id]?.touch?.(id)
 if(id!=='pal'&&targets[id])glance={at:targets[id][0].getWorldPosition(new V),until:performance.now()+2400}
 if(tales[id])return tell(tales[id])
 if(!targets[id])return games[id]?brief(id):read(id)
 if(speaks(id))return speak(id)
 // Whoever goes on trying at something that has to wait is told so.
 if(focus?.id===id&&games[id]&&!D[id]&&!isOpen(id)){hear('wood');return say(notYet(id))}
 focusOn(id,seen)
 if(ready(id))return start(id)
 read(id)
}
// What a puzzle without a close look is about, on paper, for whoever comes by its sign or from a story. Its parts answer where they are.
function brief(id){
 if(!isOpen(id))return read(id)
 sheet(games[id][0],'<div class="instruction">'+(later(id)[2]||games[id][1])+'</div>'+helpList(id)+(links[id]||[]).filter(k=>N[k]||D[k]).map(evidence).join(''),[...helped(id)?helpMore(id):[],['Close',()=>sheet('')]]);aside.dataset.about=id
 // Nothing moves in on it, so at least Pip looks there. On a tall screen it is above the paper then.
 const o=placeOf(id)?.[0],c=o&&middleOf(o);if(c)pip.face(c.x,c.z,portrait()?c.y-.3*Math.hypot(c.x-pip.at.x,c.z-pip.at.z):c.y,.1)
}
function focusOn(id){
 view=''
 const [object,x,y,z,yaw,tilt,width]=targets[id]
 focus={id,at:object.localToWorld(new V(x,y,z)),yaw,tilt,width}
 zoom=1;dirty=true;hover.hidden=true;tone(280,.12);say('');calm=performance.now()+450
 updateMode()
}
// What has to be done before something else can start.
const notYet=id=>{for(let k=id;;){k=J.after[k].find(p=>!D[p]);if(isOpen(k))return 'Something else comes first: “'+games[k][0]+'”.'}}
// What the paper says about something that is not a puzzle ready to be worked.
function read(id,fresh){
 if(!games[id])return id in clues&&write(id,...clues[id])
 if(D[id])return sheet(games[id][0],(fresh?reward(id):'')+'<p>'+outcome(id)+'</p>'+proof(id)+(whys[id]?'<p class="why">'+whys[id]+'</p>':''),fresh?[['Close',()=>sheet('')]]:J.scenes[id]?[['Read it again',()=>tell(J.scenes[id],null,[['Close']])]]:[])
 const why=[J.waits[id]].flat().at(-1);sheet(games[id][0],'<p>'+((typeof why==='function'?why(D):why)||'Nothing moves yet.')+'</p><p class="why">'+notYet(id)+'</p>')
}
// Whatever is being carried goes back where it came from.
function letGo(){drag=null;if(grip){grip.over=-1;grip.stops=null;grip.how={...grip.how,places:null};drop()}}
// Until then a tap beside a close-up leaves it open.
let calm=0
function closeBoard(keep){letGo();view='';focus=null;dirty=true;zoom=1;say('');updateMode(keep)}
$('#undo').onclick=()=>{if(!view||D[view])return;pieces[view]=fresh(view,pieces[view]);pick=-1;save();dirty=true;tone(215,.09);say('Reset',800)};back.onclick=closeBoard
// Zooming brings the camera nearer to Pip or further away. Through Pip's eyes it is a closer look.
let closeness=1
const zoomed=()=>!view&&!focus?closeness:zoom
function setZoom(value){
 if(!view&&!focus){closeness=Math.max(eyes?.8:.43,Math.min(2.1,value));dirty=true;return}
 // Zooming out of a close-up leaves it.
 if(value<.82){fingers.clear();grown=0;return closeBoard()}
 if(view){zoom=Math.min(1,value);return}
 zoom=Math.max(.8,Math.min(2.2,value));dirty=true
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

// ── From place to place ────────────────────────────────────────────
// The name of a place is only there while the place is new.
const placeName=$('#here');let lastNamed=-1
function entitle(i){
 if(i===undefined||i===lastNamed)return
 lastNamed=i;placeName.textContent=rooms[i];placeName.classList.remove('on');void placeName.offsetWidth;placeName.classList.add('on')
}
const visited=i=>!!state.seen?.['w'+i],beenTo=i=>{state.seen={...state.seen,['w'+i]:true}}
// `cut` is a jump in the middle of a story: nobody walked there, so nobody comes in by a door. `by` is the door that Pip went through.
function go(i,cut,by){
 const from=state.room;raise(info(i).module);closeBoard();if(wild(i))raiseAll()
 world.show(wild(i));state.room=i;was={...D};beenTo(i);eyes=ownEyes||!wild(i)
 zones.forEach((g,j)=>{g.visible=j===i||wild(i)&&wild(j);if(walled[j])walled[j].g.visible=j===i})
 document.body.classList.toggle('wild',wild(i));showView();entitle(i)
 // What lies about in a room decides where Pip can stand, so the room is put in order first.
 if(!wild(i))paintAreas((a,b)=>b,performance.now())
 list=null;arrived(cut&&wild(i)?-1:from,by);markDoors();save();welcome(i)
}
// The first visit opens with a few words. They stay unread until the last page is closed.
function welcome(i){
 const words=info(i).arrive;if(words&&!state.seen?.[i]&&state.started)tell(words,to=>{state.seen={...state.seen,[i]:true};save();lead(to)})
}
// Where the last button of a story leads: a room by its number, a thing in this one by its name.
const lead=to=>typeof to==='string'?approach(to):to!=null&&go(to)

// ── The notebook ───────────────────────────────────────────────────
// It begins with what is open. Then come the clues for that, by the place where they were found, and at the end what is only kept.
function notes(){
 const open=openNow(),all=Object.keys(N).filter(id=>solves[id]),now=all.filter(id=>!D[solves[id]]),old=all.filter(id=>D[solves[id]])
 const sorted=(ids,from)=>rooms.flatMap((name,i)=>{const mine=ids.filter(id=>foundAt[id]===i);return mine.length?[[name],...mine.map(id=>[N[id][0],()=>readNote(id,from)])]:[]})
 const archive=()=>panel('Earlier clues','',[['Close'],['Notebook',notes]],sorted(old,archive)),home=herd.home().length
 panel('Notebook',open.length?'':'There is nothing left to do.',[['Close']],[
  ...open.map(id=>[quest(id),()=>openNote(id),rooms[seatOf(id)]]),...sorted(now,notes),
  ...(pages()||old.length||home?[['Kept']]:[]),...(pages()?[['Story pages',storyPages,pages()+' of '+stories.length]]:[]),...(old.length?[['Earlier clues',archive,old.length]]:[]),...(home?[['Small clouds',strayNote,home+' home']]:[])])
}
// What is known about a puzzle that is open.
function openNote(id){
 const all=links[id]||[],found=all.filter(k=>N[k]||D[k]),n=all.length-found.length
 panel(titled(rooms[seatOf(id)],games[id][0]),quest(id)+'.'+(n?'<p>'+(found.length?'There is more to find for it.':'You have found nothing for it yet.')+'</p>':'')+found.map(k=>'<section class="fact"><small>'+(N[k]?.[0]||games[k]?.[0])+'</small><div>'+proof(k)+'<div>'+outcome(k)+'</div></div></section>').join(''),[['Close'],['Give me a hint',()=>hint(id)],['Notebook',notes]])
}
function storyPages(){
 panel('Story pages',stories.map((id,n)=>N[id]?'<section class="fact"><small>'+(n+1)+'. '+N[id][0]+'</small><div>'+N[id][1]+'</div></section>':'').join('')
  +(pages()<stories.length?'<div class="table">'+stories.map((id,n)=>N[id]?'':'<div class="row"><span>Page '+(n+1)+'</span><small>'+(visited(foundAt[id])?rooms[foundAt[id]]:'Somewhere else')+'</small></div>').join('')+'</div>':''),[['Close'],['Notebook',notes]])
}
// A clue leads back to the list it was picked from.
function readNote(id,from){
 const [title,body]=N[id];panel(titled(rooms[foundAt[id]],title),body,[['Close'],['All clues',from]])
}
$('#notes').onclick=notes
const controls=()=>panel('Controls','<div class="table">'+[
 ...(coarse?[['Walk','Tap the ground, or push the ring'],['Look around','Drag'],['Look closer','Tap anything'],['Nearer or farther','Pinch'],['Step back','Tap beside it, or pinch'],...bottled()?[['Weather','Tap a jar, then whatever is to get it']]:[],...winged()?[['Glide','Walk off an edge, or tap where you want to go']]:[],['Through Pip’s eyes','The eye at the top']]:[
  ['Walk','W A S D, or tap the ground'],['Run','Shift'],['Use what is beside you','Space'],['Look closer','Tap anything'],['Look around','Drag, or Q and E'],['Nearer or farther','Scroll'],['Step back','Tap beside it, or Esc'],
  ...bottled()?[['Weather','1 to 4, then tap whatever is to get it']]:[],...winged()?[['Glide','Walk off an edge, or tap where you want to go']]:[],
  ['Through Pip’s eyes','V'],['Map','M'],['Notebook','J'],['Hint','H'],['Show clues and puzzles','L'],['Inside a puzzle','Arrows move, Enter presses']])
].map(([a,b])=>'<div class="row"><span>'+a+'</span><small>'+b+'</small></div>').join('')+'</div>',[['Close']])
$('#menu').onclick=()=>panel('The Weather That Stayed',unsaved?'Your browser is not letting the game save. Keep this tab open.':'',[['Continue']],[
 ['Notebook',notes],['Map',valleyMap],
 ...(wild(state.room)?[['See through Pip’s eyes',changeView,eyes?'On':'Off']]:[]),...(w<721?[['Sound',changeSound,muted?'Off':'On']]:[]),['Show clues and puzzles',toggleTags,state.marks?'On':'Off'],['Controls',controls],
 ...(J.opening?[['Read the beginning again',()=>tell(J.opening,()=>{})]]:[]),...(finished()&&J.scenes[J.ids.at(-1)]?[['Read the ending again',()=>tell(J.scenes[J.ids.at(-1)],()=>{})]]:[]),
 ['Start again',()=>panel('Start again?','This clears everything you have found.',[['Keep my progress'],['Start again',reset]])]
])
function toggleTags(){state.marks=!state.marks;save();document.body.classList.toggle('marks',state.marks);dirty=true;say(state.marks?'Clues and puzzles are marked.':'Marks hidden.',1500)}
document.body.classList.toggle('marks',!!state.marks)
// Every place that Pip has been to has its name on the map, and a tap on it leads there.
function valleyMap(){
 const {x,z}=pip.at,air=wild(state.room),here=plot(air?world.room(x,z,state.room):state.room),busy=i=>J.rooms.some((r,j)=>plot(j)===i&&!barred(j)&&unfinished(j))
 const map=drawMap({here,busy,name:i=>rooms[i],known:i=>i===here||visited(i),spot:air&&[x,z,pip.az],goal:guided()?plot(seatOf(state.hinted)):-1})
 panel('Map',map+(map.includes(flame)?'<p class="key">'+flame+'A lamp burns where there is still something to do.</p>':''),[['Stay here']],[],'atlas')
 dlg.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{const to=Number(b.dataset.room);dlg.close();travel(to,true)})
}
$('#map').onclick=valleyMap

// ── Stories ────────────────────────────────────────────────────────
// Pages over the place they happen in: [title, words, button, way]. The way is where the last button leads,
// or {to, stay, look, film}: `stay` is a second button that only closes, and `look` is what the camera turns to.
// On an earlier page `to` is the room where the next one is told, and `film` is played there first.
// `ways` are the buttons on the last page, when they are not the ones of the page itself.
function tell([[title,body,button,way],...rest],done=lead,ways){
 const {to,stay,look,film}=Object(way)===way?way:{to:way}
 const on=()=>{if(to!=null)go(to,true);filmed(film,()=>tell(rest,done,ways))}
 if(dlg.open)dlg.close()
 // One without a title shows nothing and only leads on. Whoever reads the story again stays where they are.
 if(title===undefined){if(rest.length)return done?on():tell(rest,done,ways);told();return done?.(to)}
 const last=(ways||[[button||'Continue',()=>done?.(to)],...(stay&&done?[[stay,()=>done()]]:[])]).map(([name,fn])=>[name,()=>{told();fn?.()}]),write=words=>typeof words==='function'?words({D,state,known:known(storage),pages:pages(),total:stories.length}):words
 panel(write(title),write(body),rest.length?[[button||'Continue',on]]:last,[],'tale')
 watch(look)
}
// Only what is in this room, or anywhere in the open air, can be looked at. A story can also be read again from somewhere else.
function watch(id){
 const looks=here()?.looks||{},at=id&&(eyes&&looks[id+' eyes']||looks[id]||placeOf(id));let o=at?.[0]
 while(o&&o!==zones[state.room]&&o!==walled[state.room]?.g&&!(wild(state.room)&&(o===world.wilds||wild(zones.indexOf(o)))))o=o.parent
 if(!o){gaze=null;return}
 // A puzzle that was opened in the meantime is put away first.
 if(view)closeBoard()
 const [object,x,y,z,yaw,tilt,width,wide,veil]=at
 gaze={id,at:object.localToWorld(new V(x,y,z)),yaw,tilt,width,wide,veil}
 // Whoever comes and whatever steps aside for this page has done so before a place to see it from is looked for.
 if(eyes){paintAreas(a=>a,performance.now());list=null;gaze=witness(gaze,object)}
 dirty=true
}
// A new game begins with a film and a few pages. Until the last of them is put away it begins like that again.
function begin(){
 const ready=()=>{if(!state.started){state.started=true;save();welcome(state.room)}}
 if(!J.opening)return ready()
 filmed('opening',()=>tell(J.opening,to=>{state.started=true;save();to!=null?lead(to):welcome(state.room)}))
}

// ── Puzzles ────────────────────────────────────────────────────────
let pick=-1
function start(id){
 view=id;pick=-1;zoom=1;dirty=true
 pieces[id]??=fresh(id)
 updateMode();save();home(id)?.start?.(id,{tell})
 const near=D[id]?[]:[J.legible[id]||[]].flat().filter(k=>!N[k]);near.length?near.forEach(learn):bench()
}
// The area that a puzzle belongs to.
const home=id=>built[J.owner(id)]
function reject(message){if(gliding)return;feel(false);tone(124,.16);say(message,2600);void msg.offsetWidth;msg.classList.add('wrong');buzz([12,40,12])}
const buzz=how=>{if(!muted&&window.navigator?.userActivation?.isActive)window.navigator.vibrate?.(how)}
// A ring where the finger landed, so every tap is seen to arrive.
function ripple(x,y,found){if(!reduce)$('#ripple').animate?.([.35,found?1.25:.8].map((s,i)=>({opacity:i?0:found?.95:.5,transform:'translate('+x+'px,'+y+'px) scale('+s+')'})),{duration:found?420:300,easing:'ease-out'})}
function clickFeedback(){if(!muted){buzz(9);tone(580,.035,0,.036);tone(190,.055,.026,.035)}}
window.addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&b!==$('#sound'))clickFeedback()})
// One move on part `key` of a puzzle: a tap, or some weather. True solves it. A text is what the move has to say for itself, and `{no:text}` refuses it.
// `drag` says that it was the end of a drag.
function operate(id,key,jar=-1,drag=false){
 if(!isOpen(id)||!partKey.test(key))return
 const i=+key.slice(4),a=pieces[id]??=fresh(id)
 if(jar<0&&!J.afield.has(id))tone(310+i*19,.1)
 const result=home(id).operate(id,i,a,{D,pieces,tone,tell,jar,drag,solve,say,film:(name,then)=>interlude(name,then,home(id)),remember:k=>{state[k]=true},pick:v=>v===undefined?pick:(pick=v)})
 dirty=true;save()
 if(result===true)return solved(id)
 if(result?.no)return reject(result.no)
 const note=typeof result==='string'?result:home(id).progress?.(id,a);if(note&&!gliding)say(note,2600)
}
// What else a move has solved, one after the other, as soon as nobody is talking any more.
const queue=[],solve=id=>{if(!queue.includes(id))queue.push(id);dirty=true}
let warned=false,closing=0
function solved(id){
 if(D[id])return
 D[id]=true;progressed();markDoors();feel(true);calm=performance.now()+1500;N[id]=[games[id][0],games[id][5]]
 // A scene speaks for itself. Anything else says at once what it gave, while the thing is still in front of you, or after its film.
 const story=J.scenes[id],area=home(id),film=!story&&reel(id,area);if(view===id)updateMode()
 if(story)state.telling=id
 save();chime();if(!story&&!film)read(id,true)
 const end=()=>{
  // A film in the middle of the last move is seen to its end.
  if(show){closing=setTimeout(end,150);return}
  closing=0;dirty=true
  if(view===id){closeBoard(!story&&!film);feel(true);if(eyes&&!story&&!film)regard(id)}
  if(unsaved&&!warned)warned='soon'
  if(story&&dlg.open)dlg.close()
  roll(story?reel(id,area):film,()=>{if(id===J.gifts.jars)showJars(cabinet.hidden);if(story)tell(story);else if(film)read(id,true)},area)
 }
 clearTimeout(closing);closing=setTimeout(end,reduce?480:1300)
}
// A film for a move in the middle of a puzzle. The close look steps aside for it and is back afterwards.
function interlude(name,then,area){const was=[view,focus];view='';focus=null;filmed(name,()=>{[view,focus]=was;dirty=true;then?.()},area)}
// What a repair has changed can be somewhere else than the thing that was mended: a door that is open now, say.
// Pip goes where it can be seen and looks at it. On a tall screen it is above the paper then.
function regard(id){
 const shows=here()?.shows?.[id],door=doors.find(d=>d.way&&inSight(d)&&info(d.to).needs===id),t=door&&threshold(door)
 if(!shows&&!t&&!portrait()||!targets[id])return
 const {x,y,z}=shows?shows[0].localToWorld(new V(...shows.slice(1))):t?{...t,y:t.y+1.2}:beside(id)[2],look=()=>pip.face(x,z,portrait()?y-.3*Math.hypot(x-pip.at.x,z-pip.at.z):y,.1)
 const spot=(shows||t)&&outlook(new V(x,y,z),t?Math.atan2(t.nx,t.nz):Math.atan2(pip.at.x-x,pip.at.z-z),1.2,shows?.[0]||door.leaf)
 if(!spot||Math.hypot(spot[0]-pip.at.x,spot[1]-pip.at.z)<.2||!pip.walk(...spot,look,.15,undefined,true))look()
}
// ── Taps ───────────────────────────────────────────────────────────
function tap(id){
 if(show){show.skip=true;dirty=true;return}
 if(id)misses=0
 if(farKey.test(id))return handle(id)
 // Mica only finds out what is in the bag when somebody asks.
 if(id==='pal'&&herd.packed())id='bag'
 // A small cloud that waits for some weather does not come out for a hand. One hears what it sits in instead, and once it has gone home as well.
 if(J.strays[id]&&!(state.strays[id]&&targets[id])){
  if(J.strays[id][1]==='tap')return handle(id)
  let o=herd.seat(id);while(o&&!o.userData.poke)o=o.parent;if(o)return upTo(o,middleOf(o))
 }
 // What has to be read opens a paper that was folded away. What is said is heard anyway.
 if(aids(id)&&!speaks(id)){tone(280,.12);state.folded='';return learn(id)}
 // A close-up answers for its own parts. Anything else in sight works as it does from across the room.
 if((view||focus)&&mine(id))return view?operate(view,id):approach(focus.id)
 if(!id)return aside.hidden?missed():sheet('')
 const room=leads(id)
 return room===undefined?reach(id,()=>approach(id,true),true):travel(room,false,undefined,entranceOf(id))
}
// A part of a puzzle out in the open answers from where Pip stands. What is further off Pip walks up to first.
// Those of a puzzle that is worked from up on a cliff nobody climbs down to: then the way may only be so many times as long as the straight line.
const NEAR=7
function handle(key){
 const c=middleOf(bodyOf(key)),act=()=>{pip.face(c.x,c.z,c.y,.3);J.strays[key]?meet(key):operate(...key.split('/'))}
 if(!pip.wing&&Math.hypot(c.x-pip.at.x,c.z-pip.at.z)<NEAR||!pip.walk(c.x,c.z,act,NEAR-2,world.pull,true,2,c.y,J.distant.has(key.split('/')[0])?1.7:undefined)){if(pip.wing&&!J.strays[key]){pip.face(c.x,c.z,c.y,.3);nowhere()}else act()}dirty=true
}
const middleOf=o=>{const {x0,x1,z0,z1,top}=hull(o);return new V((x0+x1)/2,(top+o.getWorldPosition(new V).y)/2,(z0+z1)/2)}
// Furniture with nothing to hide still answers. It gives a sound and a small shake.
const noises={
 knock:[0,.16,.32].map(lag=>[164,.06,lag,.07]),paper:[[1480,.03,0,.02],[1720,.03,.04,.02],[1390,.05,.08,.015]],wood:[[196,.09],[131,.08,.03]],glass:[[1568,.3,0,.03],[2093,.22,.05,.02]],metal:[[784,.5,0,.05],[1175,.35,.01,.03]],cloth:[[110,.13,0,.05]],
 plates:[[1760,.14,0,.025],[1976,.12,.06,.025],[1661,.16,.13,.025]],toy:[[523,.12,0,.05],[784,.18,.1,.05]],fire:[[92,.1,0,.05],[165,.05,.09,.04],[78,.1,.17,.05]],stone:[[147,.06,0,.06],[98,.09,.02,.05]],water:[[523,.05,0,.03],[349,.08,.06,.03],[440,.06,.15,.02]],
 hum:[[98,.5,0,.05],[147,.5,0,.03]],weight:[[147,1.1,0,.06],[220,.8,0,.03]],horn:[[147,.7,0,.05],[220,.7,.02,.04],[294,.5,.05,.02]],cogs:[0,1,2,3].map(i=>[330-i*18,.05,i*.09,.05]),bell:[[1047,1,0,.05],[2093,.5,.01,.02],[1047,1,.3,.03]],baa:[0,1,2,3,4,5].map(i=>[i%2?340:372,.075,i*.055,.028-i*.003]),leaf:[[349,.05,0,.02],[415,.05,.05,.02],[370,.05,.1,.02]]
}
noises.leaves=noises.flowers=noises.grass=noises.leaf;noises.splash=noises.water;noises.snow=noises.sand=noises.cloth;noises.ice=noises.glass;noises.house=noises.knock;noises.animal=noises.baa
const hear=kind=>{for(const [f,d,lag=0,volume=.06] of noises[kind]||noises.wood)tone(f,d,lag,volume)}
// Everyone near hops when something works and shakes their head when it does not.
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
let shaken=[],shookAt=0
function loose(x,y,o=sight(x,y)){
 while(o&&!o.userData.poke)o=o.parent
 return o
}
// Out of doors Pip goes up to it first.
function poke(x,y){
 const o=loose(x,y);if(!o)return false
 const hit=!focus&&contact(x,y);upTo(o,hit&&ray.from.clone().addScaledVector(ray.way,hit.distance),hit?.face)
 return true
}
// Which way a surface looks that was hit there. One that lies flat is best seen from where Pip is.
const frontOf=(at,face)=>face&&Math.hypot(face.x,face.z)>.6?Math.atan2(face.x,face.z):Math.atan2(pip.at.x-at.x,pip.at.z-at.z)
// Pip goes to where that point of a thing can be seen well, `most` away from it, and looks at it. False when there is no way there.
function goSee(at,o,size,face,then,most=9){
 const look=Object.assign(()=>{pip.face(at.x,at.z,at.y,.3);then?.()},{at}),spot=outlook(at,frontOf(at,face),size,o,most),pull=wild(state.room)?world.pull:undefined
 // For a look at something nobody goes further away from it than they were when they tapped it.
 if(spot&&(Math.hypot(spot[0]-pip.at.x,spot[1]-pip.at.z)<.2||!then&&Math.hypot(spot[0]-at.x,spot[1]-at.z)>Math.hypot(pip.at.x-at.x,pip.at.z-at.z))){pip.halt();look();return true}
 if(spot?pip.walk(...spot,look,.15,pull,true):pip.walk(at.x,at.z,look,Math.min(2.2,most-.3),pull,true,2,at.y))return true
 return !then&&at.distanceTo(pip.at)<12&&(pip.halt(),look(),true)
}
// What is further off, or shows only its side, Pip walks up to first.
function upTo(o,at,face){
 // What hangs on a rock in the sea can be read from the shore.
 if(o.userData.poke.far&&at&&!pip.wing){if(eyes)pip.face(at.x,at.z,at.y,.3);return knock(o)}
 if(pip.wing&&at){if(!pip.walk(at.x,at.z,()=>{pip.face(at.x,at.z);knock(o)},1.1,world.pull,true,2,at.y)){pip.face(at.x,at.z,at.y,.3);knock(o)}return}
 if(eyes&&at){if(at.distanceTo(pip.at)<(o.userData.poke.close||4.5)&&(!face||cos(frontOf(at,face)-Math.atan2(pip.at.x-at.x,pip.at.z-at.z))>.5)||!goSee(at,o,hull(o).size,face,()=>knock(o),o.userData.poke.close)){if(cos(Math.atan2(at.x-pip.at.x,at.z-pip.at.z)-pip.az-pi)<.92)pip.face(at.x,at.z,at.y,.3);knock(o)}return}
 if(!at||at.distanceTo(pip.at)<(o.userData.poke.close||4.5)||!pip.walk(at.x,at.z,()=>{pip.face(at.x,at.z);knock(o)},1.1,world.pull,true,2,at.y))knock(o)
}
function knock(o){
 const {sound,mates,words,who,sit,front=pi}=o.userData.poke
 misses=0;if(!focus)sheet('')
 const said=typeof words==='function'?words(D,state):words;if(said)say(said,3600,who,who||o)
 // The camera takes its place behind the seat, unless there is a wall. Then `front` says which side is better.
 if(sit&&pip.seat!==sit){pip.halt();pip.seat=sit;const a=sit()[3]+(eyes?pi:front)-pip.az;pip.swing(Math.atan2(sin(a),cos(a)))}
 jolt(mates||[o]);hear(sound)
}
function jolt(list){shake(Infinity);shaken=list.map(g=>({g,rest:g.rotation.z}));shookAt=performance.now();dirty=true}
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
canvas.onpointerup=e=>{
 fingers.delete(e.pointerId);if(dlg.open)return letGo()
 const blocked=drag?.blocked,click=drag&&!drag.m&&(view||!travelling&&!blocked);if(!reduce&&drag?.v&&performance.now()-drag.t<60)flick=drag.v.map(v=>Math.max(-.007,Math.min(.007,v)))
 drag=null;dirty=true;drop();if(!click)return
 const {clientX:x,clientY:y}=e,touch=e.pointerType==='touch';if(echo(x,y))return
 steering=false;if(hand>=0&&!show)return pour(x,y,touch)
 const k=pointed(x,y,touch),free=!k&&!show,near=view||focus
 // A tap beside a close-up steps back. The second half of a double tap does not, and a solved puzzle does so by itself.
 if(free&&near&&beyondIt(x,y)){ripple(x,y);if(!travelling&&!blocked&&performance.now()>calm){clickFeedback();closeBoard();clicked=[x,y,performance.now()]}return}
 if(free&&!view&&poke(x,y)){ripple(x,y,true);return}
 ripple(x,y,!!k);if(free&&near)return view||missed()
 if(free&&aside.hidden&&strollTo(x,y))return
 // A tap above the middle of a wheel fetches what stands there, and any other tap what comes from below.
 const i=view&&!D[view]&&partKey.test(k)?+k.slice(4):-1,rim=i>=0&&holds[view]?.above?.(i);if(rim&&y<onScreen(rim)[1])return step(i,holds[view].roll-1)
 if(k){clickFeedback();if(focus&&!view&&mine(k))poke(x,y)}
 tap(k)
}
// A phone gives a finger's near miss to the closest button. Beside a label, what lies under the finger is what was meant.
let stray=false
$('#destinations').addEventListener('pointerdown',e=>{
 const r=e.target.closest('button')?.getBoundingClientRect(),{clientX:x,clientY:y}=e
 stray=!!r&&e.pointerType==='touch'&&(x<r.left||x>r.right||y<r.top||y>r.bottom)&&!!pointed(x,y,true)
 if(stray)canvas.onpointerdown(e)
})
$('#destinations').addEventListener('click',e=>{if(stray&&e.detail){stray=false;e.stopPropagation()}},true)
// Q and E turn the view by a step, or lean a little to the side of what is being looked at.
function rotate(i){
 if(view)return closeBoard()
 dirty=true;if(focus)focus.yaw=targets[focus.id][4]+i*.56;else pip.swing(-i*pi/(eyes?8:4))
}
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
 if(show){show.skip=true;dirty=true;return}
 // Moving the ring takes the keyboard back from whichever button was pressed last.
 if(view&&/^Arrow/.test(e.key)){e.preventDefault();document.activeElement?.blur?.();return moveCursor(...{ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key])}
 if(view&&cursorKey&&(e.key==='Enter'||e.key===' ')&&document.activeElement===document.body){e.preventDefault();const p=screenPoint(cursorKey);if(hand>=0)return p&&pour(p.x,p.y);if(p){clickFeedback();ripple(p.x,p.y,true)}tap(cursorKey);return}
 const way=strides[e.code],key=e.key.toLowerCase(),side={ArrowLeft:-1,ArrowRight:1}[e.key]
 // Setting off steps back from whatever is being looked at.
 if(way&&!view){e.preventDefault();document.activeElement?.blur?.();if(focus)closeBoard()
  // Whoever sees through Pip's eyes turns with these two.
  if(eyes&&side){spin=side;spun=0;dirty=true;return}if(!pip.keys.has(way)){pip.keys.add(way);steering=dirty=true}return}
 if((key===' '||key==='enter')&&onFoot()&&document.activeElement===document.body){e.preventDefault();return use()}
 // Escape puts away one thing at a time: first the jar, then the paper and the close look.
 if(key==='escape'){if(hand>=0)return take(-1);sheet('');closeBoard()}
 if(/^[1-4]$/.test(key)&&!e.repeat)take(key-1)
 if(key==='+'||key==='=')setZoom(zoomed()*1.2)
 if(key==='-')setZoom(zoomed()/1.2)
 const turning=i=>{if(!e.repeat){rotate(i);spin=i;spun=performance.now()}}
 const press={q:()=>turning(-1),e:()=>turning(1),j:notes,l:toggleTags,m:valleyMap,h:()=>e.repeat||lamp(),v:()=>e.repeat||changeView()}[key];press?.()
})
const showView=()=>{document.body.classList.toggle('eyes',eyes);$('#eyes').setAttribute('aria-pressed',ownEyes)}
function changeView(){
 if(!wild(state.room))return
 eyes=ownEyes=!eyes;try{storage.setItem('fairweather-eyes',eyes?'yes':'no')}catch{}
 // Either way one goes on looking to the same side.
 showView();markDoors();lookOut();closeness=1;pip.halt();pip.pitch=eyes?.05:.3;dirty=true
 if(!eyes)pip.clear()
 say(eyes?'You see through Pip’s eyes.':'You walk along with Pip.',2200)
}
$('#eyes').onclick=changeView

// ── Signs ──────────────────────────────────────────────────────────
// Every thing that hides something, and every way out, has a small button on the picture for the Tab key. They can be seen when somebody asks for
// that in the menu. After a hint, whatever it was about can be seen as well, and the sign over the way to it.
const labels=[]
function pin(parent,point,gate){
 const el=document.createElement('button');el.className='destination';el.hidden=true;el.onclick=()=>travel(Number(el.dataset.room))
 $('#destinations').append(el);labels.push({parent,point:new V(...point),gate,el})
}
const serve=(o,id)=>hand>=0?rainOn(o,middleOf(o),id):tap(id)
function mark(o,id,x,y,z){
 const b=document.createElement('button');b.className='spot';b.hidden=true
 b.onclick=()=>serve(o,id);$('#destinations').append(b)
 return {o,id,b,p:x===undefined?null:new V(x,y,z)}
}
// Through Pip's eyes a thing can be off to one side, or behind one's back. What was asked for waits at the edge then.
// The rest is out of the picture, but the Tab key still gets to it.
function offside(at){
 if(!eyes)return ''
 if(at[2])at[1]=h*.42
 return at[0]<0?'left':at[0]>w?'right':''
}
function marks(placed,right){
 for(const {o,id,b,p} of points){
  const visible=!view&&!drag&&!show&&!(N[id]&&stories.includes(id))&&(p||isOpen(id.split('/')[0]))&&shows(o)&&(!wild(state.room)||!sealed(o)&&o.getWorldPosition(new V).distanceTo(pip.at)<16)
  if(!visible){b.hidden=true;continue}
  const done=D[id]||N[id],asks=wanted(id),at=onto(p?o.localToWorld(p.clone()):middleOf(o)),out=offside(at)
  if(!eyes&&at[2]){b.hidden=true;continue}
  const away=!!out&&!asks||!p;let x=Math.max(50,Math.min((asks?right:w)-50,at[0])),y=at[1]
  b.dataset.side=out||(asks&&x<at[0]-20?'right':'');b.toggleAttribute('data-away',away)
  // What lies under a paper is marked at the paper's upper edge.
  const low=Math.min(h-(h<560?66:142),aside.hidden?h:clear.b),high=w<721&&h>560?100:67
  y=Math.max(high,Math.min(low,y))
  // A thing that is done gives up its pin when there is no room close by. What was asked for always gets a place.
  const pos=away?y:Array.from({length:asks?21:done?3:5},(_,k)=>y+(k+1>>1)*(k%2?-44:44)).find(k=>k>=high&&k<=low&&!placed.some(([X,Y,W])=>Math.abs(X-x)<W+25&&Math.abs(Y-k)<42))??(asks?y:undefined)
  if(pos===undefined){b.hidden=true;continue}
  if(state.marks&&!away||asks)placed.push([x,pos,40])
  b.hidden=false;b.dataset.important=String(asks)
  const label=nameOf(id)+(done?', done':'')
  if(b.title!==label){b.title=label;b.setAttribute('aria-label',label);b.setAttribute('data-done',done?'yes':'no');b.innerHTML=picture(id)}
  b.style.transform='translate(-50%,-50%) translate('+Math.round(x)+'px,'+Math.round(pos-17)+'px)'
 }
}
const shows=o=>!o||o.visible&&shows(o.parent)
// A way to another room can wait for a puzzle, or change once one is solved.
const offered=({to,when})=>(!info(to).shown||!!D[info(to).shown])&&(!when||!!when(D))
function caption(el,i){
 const name=rooms[i],shut=locked(i);el.dataset.room=i;if(el.dataset.name===name+shut)return
 el.dataset.name=name+shut;el.innerHTML=(shut?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6ZM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></svg>':'')+name
 el.setAttribute('aria-label',name+(shut?', locked':''))
}
// Out of doors a hint hangs one sign over the place to go to. It waits at the edge while that is out of the picture.
pin(scene,[0,0,0]);const beacon=labels.at(-1)
function lightTheWay(placed,right,foot){
 const {el}=beacon,to=wild(state.room)&&guided()&&!show?firstStep.get(seatOf(state.hinted)):undefined;el.hidden=to===undefined;if(el.hidden)return
 const d=!wild(to)&&doorTo(to),at=d?d.way.getWorldPosition(new V).add(new V(0,2.7,0)):zones[to].localToWorld(new V(0,3.2,0)),[X,Y,back]=onto(at);caption(el,to)
 const half=el.offsetWidth/2,x=Math.max(half+16,Math.min(right-half-16,X));let y=Math.max(w<721&&h>560?120:90,Math.min(foot-10,back?h*.45:Y))
 while(placed.some(([X,Y,W])=>Math.abs(X-x)<W+half+6&&Math.abs(Y-y)<47))y+=16
 el.dataset.side=X<x-4?'left':X>x+4?'right':''
 el.dataset.important='true';placed.push([x,y,half]);el.style.transform='translate(-50%,-100%) translate('+Math.round(x)+'px,'+Math.round(y)+'px)'
}
// Where the name of the place, the buttons and the jars are is measured again only when one of them has changed.
const fixtures=[placeName,$('nav'),$('#jars')];let fixed=null
const refix=()=>{fixed=null;dirty=true},sizes=new ResizeObserver(refix);fixtures.forEach(e=>sizes.observe(e));window.addEventListener('resize',refix)
function pins(){
 if(focus||view)return
 // Middle, foot and half width of everything that can be seen, to keep clear of.
 const placed=[...fixed??=fixtures.map(e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2+17,r.width/2]})],right=aside.hidden?w:clear.r,foot=Math.min(h-120,aside.hidden?h:clear.b)
 for(const {el,parent,point,gate:way} of labels){
  const room=state.room
  if(el===beacon.el){lightTheWay(placed,right,foot);continue}
  el.hidden=(wild(room)?way.from!==room&&!(wild(way.from)&&!barred(way.from))||parent.getWorldPosition(new V).distanceTo(pip.at)>16:room!==way.from)||!!show||!shows(parent)||!offered(way);if(el.hidden)continue
  const i=way.to,at=onto(parent.localToWorld(point.clone())),out=offside(at),wants=asked(i)&&!wild(room),away=!!out&&!wants
  el.dataset.important=String(wants);el.toggleAttribute('data-away',away);caption(el,i)
  const half=el.offsetWidth/2
  let x=Math.max(half+8,Math.min((wants?right:w)-half-8,at[0])),y=Math.max(w<721&&h>560?112:80,Math.min(foot,at[1]))
  el.dataset.side=out||(eyes&&wants&&x<at[0]-20?'right':'')
  while(!away&&placed.some(([X,Y,W])=>Math.abs(X-x)<W+half+6&&Math.abs(Y-y)<47))y+=48
  if(!away&&(state.marks||wants))placed.push([x,y,half])
  el.style.transform='translate(-50%,-100%) translate('+Math.round(x)+'px,'+Math.round(y)+'px)'
 }
 marks(placed,right)
}

// ── Ways ───────────────────────────────────────────────────────────
const locked=i=>!!info(i)?.needs&&!D[info(i).needs],barred=locked
// What to say at a place that is not open yet. It can depend on how far the story has come.
const refusal=i=>{const why=info(i)?.locked;return typeof why==='function'?why(D):why}
const lamps=[],clouded=new T.MeshLambertMaterial({color:0xd8cfae,transparent:true}),burning=new T.MeshBasicMaterial({color:0xfff1c4,transparent:true})
// Out of doors there is no doorway to light, so a way out carries a lamp. It burns while there is something to find that way.
function lantern(p,to,x,y,z,r=.11){
 const g=group(p,x,y,z),glass=ball(g,light,0,0,0,r),glow=ball(g,light,0,0,0,r*2.1);g.userData.own=true
 for(const [h,a,b,l] of [[-.95,.55,.75,.3],[.95,.3,.85,.45],[1.3,.12,.12,.4]])cyl(g,navy,0,h*r,0,a*r,l*r,b*r,12)
 glass.material=clouded;glow.material=new T.MeshBasicMaterial({color:0xffcf70,transparent:true,opacity:.34,depthWrite:false})
 lamps.push({to,glass,glow})
}
world.posts.traverse(o=>{const to=leads(o.name);if(to!==undefined)lantern(o,to,1.24,-.27,0,.075)})
// The rooms that still have something to do or read, and which way to walk for each of them.
const unfinished=i=>openNow().some(id=>seatOf(id)===i||(links[id]||[]).some(k=>foundAt[k]===i&&!N[k]&&!D[k]))
// The ways out of a room are its doors, by `exits`, and the signs on its `roads`. In the open air everything can be walked to.
const exits=i=>{const all=info(i).exits;return typeof all==='function'?all(D):all||[]}
const mates=i=>wild(i)?Object.keys(places).map(Number):[i],onward=i=>[...exits(i),...J.roads.filter(r=>r.from===i&&offered(r)).map(r=>r.to)]
const nextRooms=i=>[...new Set(mates(i).flatMap(j=>[j,...onward(j)]))].filter(n=>n!==i&&!barred(n))
// `firstStep` is the way to take from here for each room that can be reached, and `bright` the ways that something is left to do on.
let bright=new Set,firstStep=new Map
function wayfind(){
 bright=new Set;firstStep=new Map([[state.room]]);let edge=nextRooms(state.room).map(n=>[n,n])
 while(edge.length)edge=edge.flatMap(([n,first])=>{if(firstStep.has(n))return [];firstStep.set(n,first);if(unfinished(n))bright.add(first);return nextRooms(n).map(m=>[m,first])})
}
// Whoever asked for a hint sees which way to leave, in every room on the way.
// An arm of the signpost and a lamp stand for everything there is in that corner of the valley, its rooms as well.
const alight=to=>!barred(to)&&[...bright].some(i=>i===to||wild(state.room)&&wild(to)&&info(i).module===info(to).module)
const asked=to=>to!==undefined&&guided()&&to===firstStep.get(seatOf(state.hinted))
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
$('#use').onclick=use
const inSight=d=>shows(d.way.parent),shut=d=>locked(d.to)||!offered(d)
// Several doors can lead to one room. The one that can be gone through comes first, and of those the nearest.
const doorTo=to=>doors.filter(d=>d.to===to&&inSight(d)).sort((a,b)=>shut(a)-shut(b)||a.way.getWorldPosition(new V).distanceTo(pip.at)-b.way.getWorldPosition(new V).distanceTo(pip.at))[0]
// The door that a tap has found, by what its leaf is named after.
const entranceOf=id=>{for(const {object:o} of ray.intersectObjects(things(),false))for(const d of doors)if(d.to===leads(id)&&within(o,d.leaf.parent))return d}
function paintDoors(ease,now){
 for(const d of doors){
  const {leaf,wall,spill}=d;if(!inSight(d))continue
  const closed=shut(d),on=!closed&&bright.has(d.to),want=leaving?.door===d?.95:closed?0:hot===d?.5:AJAR
  d.open=d.seen===state.room?ease(d.open,want):want;d.seen=state.room
  const t=(now-(d.tried||-1e9))/420,rattle=t<1&&!reduce?.035*sin(t*26)*(1-t):0;if(rattle)dirty=true
  leaf.rotation.y=(d.rest||0)+d.turn*d.open+rattle
  const air=wild(d.to)
  if(wall)wall.material=closed&&leaving?.door!==d?glimpse('',0x33241f):air?glimpse('air',on?0xffffff:0xa8a8a8):glimpse('',on?0xffd58a:0x9c6d4a)
  if(spill){spill.visible=!closed;spill.material.opacity=(on?.62:.16)*Math.min(1,d.open*2.6)}
 }
}
function markDoors(){
 wayfind();herd.settle()
 for(const {to,glass,glow} of lamps){const on=alight(to);glass.material=on?burning:clouded;glow.visible=on}
 dirty=true
}
// ── On foot ────────────────────────────────────────────────────────
// What Pip can walk on in a room with a roof. It is worked out the first time somebody goes in.
const floors=[]
const floorIn=i=>wild(i)?world.floor:floors[i]??=(()=>{
 const {half:[x,z]}=walled[i],f=new Floor({x:-x,z:-z,w:2*x,d:2*z,cell:.1,base:(u,v)=>Math.abs(u)<x-.05&&Math.abs(v)<z-.05?0:-99})
 // Doors swing, so they do not count. Whoever gets that close goes through.
 const leaves=doors.map(d=>d.leaf)
 for(const g of [zones[i],...hung[i]])f.furnish(g,o=>o===pal||leaves.includes(o)||!o.visible&&o!==g&&!o.userData.own&&!hung[i].includes(o))
 return f
})()
// A door seen from the room it opens into: its middle, the way it faces and half its width.
function threshold(d){
 const e=(d.way.updateWorldMatrix(true,false),d.way.matrixWorld.elements),l=Math.hypot(e[8],e[10])||1
 // It always faces into the room.
 const turn=!wild(state.room)&&e[12]*e[8]+e[14]*e[10]>0?-1/l:1/l
 return {x:e[12],y:e[13],z:e[14],nx:e[8]*turn,nz:e[10]*turn,half:(d.wide||1)*Math.hypot(e[0],e[2])/2}
}
// Where Pip is walking to. The door swings open and the camera leans in, then the next room comes up.
let leaving=null
const stride=380
// Where to stand to go somewhere from here. Nothing when there is no walking there.
function afoot(i,d=wild(i)&&wild(state.room)?null:doorTo(i)){
 if(!d)return wild(i)&&wild(state.room)?world.stops[i]:null
 const {x,z,nx,nz}=threshold(d);return [x+nx*.9,z+nz*.9]
}
let heading=null
// Having got there on foot, Pip and the camera turn to the place itself.
// `goal` is what one set off for, when that is known.
function admire(i,{x,z}=zones[i].position,goal){
 if(eyes&&goal)return goal.id?reach(goal.id,()=>{}):pip.face(goal.at.x,goal.at.z,goal.at.y)
 pip.face(x,z);if(!eyes)pip.swing(Math.atan2(sin(Math.atan2(x-pip.at.x,z-pip.at.z)+pi-pip.az),cos(Math.atan2(x-pip.at.x,z-pip.at.z)+pi-pip.az)))
}
// The map also leads to a place that somebody has walked to before it was open. Nothing opens there yet.
function enter(i,cut,by){
 if(!wild(i)||!barred(i))return go(i,cut,by)
 if(!wild(state.room))go(+Object.keys(places).find(j=>!barred(j)),true)
 pip.put(world.floor,...landingAt(i));pip.behind();pip.landed();jump=dirty=true
}
// `fast` is for the map. Otherwise a way that can be walked is walked, and asking again skips it. Nobody gets to a rock in the sea by asking.
function travel(i,fast,goal,door=wild(i)&&wild(state.room)?undefined:doorTo(i)){
 if(!Number.isInteger(i)||leaving||i===state.room&&!(wild(i)&&(fast||world.room(pip.at.x,pip.at.z,i)!==i)))return
 const been=fast&&wild(i)&&barred(i)&&visited(i),no=been?'':locked(i)||!fast&&door&&shut(door)?door?.locked||refusal(i)||'You cannot get there yet.':''
 const air=wild(state.room),front=!fast&&air&&!wild(i)&&afoot(i,door),retreat=()=>{if(view||focus)closeBoard()}
 // Somebody far away goes and sees for themselves that it is locked. With reduced motion they are there before `walk` returns.
 if(no&&front&&Math.hypot(pip.at.x-front[0],pip.at.z-front[1])>6&&!(heading===i&&pip.busy())&&pip.walk(...front,()=>{retreat();heading=null;travel(i,false,goal,door)},.45,world.pull,true)===true){retreat();heading=i;dirty=true;return}
 if(no){
  if(door){door.tried=performance.now();const {x,z}=threshold(door);if(eyes&&Math.hypot(x-pip.at.x,z-pip.at.z)<5)pip.face(x,z)}
  dirty=true;tone(104,.08,0,.06);tone(98,.09,.1,.05);return say(no)
 }
 const open=air&&wild(i)
 if(!fast&&(!reduce||open)&&!(heading===i&&pip.busy())){
  const to=afoot(i,door),up=open?to[3]:undefined,off=()=>to?Math.hypot(pip.at.x-to[0],pip.at.z-to[1],open?pip.at.y-up:0):0,far=off(),miss=()=>{admire(i,undefined,goal);if(off()>3)nowhere()}
  if(pip.wing||far>(air?2.4:1.2)){
   const way=pip.walk(to[0],to[1],()=>{heading=null;open?miss():travel(i,false,goal,door)},.45,air?world.pull:undefined,true,2,up,open)
   if(way){retreat();dirty=true;if(!reduce){heading=i;if(far>16)say('Off to '+theRoom(i)+'. Tap again to be there at once.')}return}
   // Where nothing leads across, Pip goes to the place that lies in front of it and looks over from there.
   if(open){const by=J.rooms[i].from,[x,z]=world.stops[by]||[1e4,1e4];return by===state.room||locked(by)||pip.wing||Math.hypot(x-to[0],z-to[1])>Math.hypot(pip.at.x-to[0],pip.at.z-to[1])?miss():travel(by,false,goal)}
  }
 }
 heading=null;tone(262,.24);tone(392,.28,.09)
 if(eyes&&door){const t=threshold(door);pip.face(t.x,t.z)}
 const cut=i===state.room||!!fast;if(reduce)return enter(i,cut,door)
 leaving={to:i,at:performance.now(),door,cut};dirty=true
 // Pip's own eyes go through the dark of a doorway. Seen from outside, the picture gives way to the sky behind it.
 const lit=(v,offset)=>({...eyes?{filter:`brightness(${v})`}:{opacity:v},offset});canvas.animate?.([lit(1,0),lit(1,.42),lit(0,.6),lit(1,1)],stride/.6)
}
// The door Pip comes out of. A door can say in `by` which one on the other side is its own, where two lead to the same room.
const cameBy=(from,by)=>{const all=doors.filter(d=>d.to===from&&inSight(d));return by?.by&&all.find(d=>d.by===by.by)||(wild(state.room)&&by?all.find(d=>within(d.way,zones[state.room])):null)||all[0]}
// The usual spot in an open place. Pip's own eyes are not some steps behind Pip, so they stop that much sooner, as far as there is room.
function landingAt(i){
 const [x,z,yaw,y]=world.stops[i],u=sin(yaw),v=cos(yaw);if(!eyes)return [x,z,yaw,y]
 // A place that is not open yet is only entered well inside of it.
 const from=barred(i)?-1:i,on=to=>world.floor.stand(x-u*to,z-v*to,y,1.2),ground=on(0);let back=0,least=9
 for(let to=0;to<=1.75;to+=.25){const at=on(to);if(at===null||Math.abs(at-ground)>.3||world.room(x-u*to,z-v*to,from)!==i)break;const cost=clutter(x-u*to,z-v*to,at,yaw,2.8,world.floor)-.4*to;if(cost<least){least=cost;back=to}}
 return [x-u*back,z-v*back,yaw,y]
}
// Pip comes in by the door that leads back to where they were. After a cut in the story it is the usual spot.
function arrived(from,by){
 const i=state.room,f=floorIn(i),stop=world.stops[i];jump=true;lookOut()
 if(wild(i)&&i===from&&pip.floor===f&&world.room(pip.at.x,pip.at.z,i)===i)return
 // Whoever comes through a door looks at the room rather than at the wall across from it: at its middle, or where there is most to see.
 const enters=d=>{
  const {x,y,z,nx,nz}=threshold(d),ahead=Math.atan2(nx,nz),up=Math.max(.3,y)
  // Through Pip's eyes they are some steps in already, clear of the door they came by, and look where there is room to look.
  if(!wild(i)){
   const start=[x+nx*1.15,z+nz*1.15],free=f.stand(...start,up,1);let best,least=99
   // Whoever is in there should be in the picture, if there is a place to see them from.
   const others=folk.all.filter(o=>o.bones.armR&&o.host?.visible&&within(o.host,zones[i])).map(o=>o.host.getWorldPosition(new V))
   const missed=(X,Z,Y,a)=>others.filter(o=>{
    const u=o.x-X,v=o.z-Z,far=Math.hypot(u,v),by=Math.atan2(u,v)-a
    return Math.abs(Math.atan2(sin(by),cos(by)))>(portrait()?.33:.6)||f.gape(X,Y+1.7,Z,u/far,v/far,far)<far-.6
   }).length/(others.length||1)
   for(const r of [1.15,1.5,1.85,2.2])for(const s of [0,.5,-.5,1,-1]){
    const X=x+nx*r+nz*s,Z=z+nz*r-nx*s,Y=f.stand(X,Z,up,1);if(Y===null||Math.abs(Y-y)>.4||free!==null&&!f.straight(start,[X,Z],free))continue
    const by=Math.atan2(-X,-Z)-ahead,to=ahead+Math.max(-1.1,Math.min(1.1,Math.atan2(sin(by),cos(by))))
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
 const spot=!pip.floor&&wild(i)&&state.at,saved=spot&&f.stand(...f.nearest(spot[0],spot[1],spot[3]))!==null&&spot,back=i!==from&&(cameBy(from,by)||wild(from)&&!wild(i)&&doors.find(d=>inSight(d)&&wild(d.to)))
 if(saved)pip.put(f,...saved)
 else if(back&&back.way)enters(back)
 else if(stop)pip.put(f,...landingAt(i))
 // Straight into a room, as from the map or a page of the story: by the nearest way in.
 else{const d=doors.find(d=>inSight(d));d?enters(d):pip.put(f,0,0,0,.5)}
 pip.behind(wild(i)&&!saved&&back?.way?back.view??.5:pi);if(!eyes)pip.pitch=.3
 pip.step(.001,performance.now(),pip.az,true,true)
 if(wild(i)){district(pip.at.x,pip.at.z);remember()}
}
const peek=new T.Raycaster;peek.layers.enable(1)
// Where Pip stands is part of the save.
function remember(){const {x,y,z}=pip.at;state.at=[x,z,pip.yaw,y].map(v=>+v.toFixed(2))}
// Pip goes up to a thing before using it.
function beside(id){
 const [o,x,y,z,yaw,,width]=placeOf(id),c=o.localToWorld(new V(x,y,z)),r=Math.min(2.2,.75+width*.26)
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
 // A search that finds no way has been everywhere one can get to, so the next spots need none of their own. And nobody climbs down to look up at something.
 let been;for(const [,x,z] of spots.sort((a,b)=>a[0]-b[0])){
  const y=floor.stand(x,z,floor.base(x,z)+.1,1.2);if(y===null||y<-9||been&&!been[floor.at(x,z)]||y<Math.min(at.y-4,c.y-6)||!fine(x,z,y))continue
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
 // Out of the air Pip comes down first.
 if(pip.wing){if(!pip.walk(...beside(id).slice(0,2),()=>{pip.face(c.x,c.z,c.y,.2);then()},.5,undefined,true,2,c.y))nowhere();return}
 // What somebody tapped they could see. So Pip only leans in to it, and stepping back leads to the same place and the same view as before. Out of doors that goes for what is close by.
 if(eyes&&tapped&&(far<5||!wild(state.room))){pip.halt();return then()}
 const look=()=>pip.face(c.x,c.z,c.y,.2),turn=Object.assign(()=>{look();then()},{at:c}),[o,,,,yaw,,size]=placeOf(id),spot=eyes&&outlook(c,yaw,size,o);let [x,z]=spot||beside(id)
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
 if(!pip.walk(x,z,turn,.5,undefined,true,2,c.y,Infinity))turn()
}
// Walking about: which place this is, and whether there is a door in front of Pip's nose.
let bumped=null,noted=0
// Whether that place is right before a door, or in it. Then it returns where the door is.
function inDoor(d,x,z,far=.85){const t=threshold(d),u=x-t.x,w=z-t.z,deep=u*t.nx+w*t.nz;return deep>-.4&&deep<far&&Math.abs(u*t.nz-w*t.nx)<=t.half&&Math.abs(t.y-pip.at.y)<=1.6&&t}
function roam(now,moved){
 if(!moved)return
 const {x,z}=pip.at
 if(wild(state.room)){district(x,z);if(now-noted>1500&&!pip.wing){noted=now;remember();save()}}
 const {yaw,pace:v}=pip;if(v<.4||pip.quiet||pip.wing)return
 let at=null
 for(const d of doors){
  if(!inSight(d))continue
  const t=inDoor(d,x,z);if(!t||sin(yaw)*t.nx+cos(yaw)*t.nz>-.5)continue
  // Nobody backs out through a door they cannot see.
  if(eyes&&!pip.led()&&sin(pip.az)*t.nx+cos(pip.az)*t.nz<.3)continue
  at=d
 }
 if(!at){bumped=null;return}
 if(at===bumped)return
 bumped=at;travel(at.to,false,undefined,at)
}
// Which of the open-air places Pip is in. Between them the last one counts.
let barredAt=-1
function district(x,z){
 const i=world.room(x,z,state.room)
 if(i===undefined||i===state.room){barredAt=-1;return}
 if(barred(i)){if(barredAt!==i){barredAt=i;beenTo(i);entitle(i);const why=refusal(i);if(why)say(why)}return}
 nowIn(i)
}
function nowIn(i){barredAt=-1;state.room=i;beenTo(i);entitle(i);was={...D};markDoors();save();if(!pip.wing)welcome(i)}
// Without a walk to watch, Pip is there at once and looks round then.
pip.landed=()=>roam(performance.now(),true);pip.waits=()=>dlg.open||!!show
// Back on the ground. What a place has to say to somebody who arrives waits for that.
pip.down=()=>{
 if(!wild(state.room))return
 // Whoever came down with their back to a cliff would have the camera in it.
 if(!eyes){const from=pip.az;pip.clear();const by=Math.atan2(sin(pip.az-from),cos(pip.az-from));if(by&&!reduce){pip.az=from;pip.swing(by)}}
 district(pip.at.x,pip.at.z);remember();save();if(barredAt<0)welcome(state.room)
}
pip.short=()=>say('There is no way over there from here.',1800)
// Nothing leads to where somebody wants to go. In the air it always is a matter of height.
function nowhere(){pip.wing?say('“You would have to be higher up for that,” says Mica.',3600,null,pal):say('There is no way across from here.')}
// What the umbrella and those under it sound like. Nobody drowns. Mica is waterproof.
let dips=0
const wet=['“That was the sea,” says Mica, and pulls.','“Tap the place you want to get to,” says Mica. “The umbrella finds the way.”','“You float,” says Mica. “Good to know.”','“Left sleeve,” says Mica. “It is the stronger one.”','Mica says nothing. They have done this before.']
const flutter={
 open:()=>sounds.brolly(true),shut:()=>sounds.brolly(false),down(){tone(98,.12,0,.05);tone(147,.07,.02,.025);hear('cloth')},
 sea(){hear('water');tone(196,.3,.05,.04);say(wet[dips++%wet.length],3600)},ice(){hear('ice');say('The lake holds. You cross it sitting down.',3200)},
 // The first time that warm air holds somebody.
 held(){if(!state.held){state.held=1;say('“It holds,” says Mica. “Now tap wherever you want to go.”',5200,null,pal)}}
}
// The place whose group a thing is built in, and whether Pip cannot get there yet.
const zoneOf=o=>{while(o&&o.parent!==scene)o=o.parent;return zones.indexOf(o)},sealed=o=>{const i=zoneOf(o);return i>=0&&barred(i)}
// Which of the open-air places a thing stands in. What has gone to the table is there, and no longer where it was built.
function site(id){
 const o=placeOf(id)?.[0],i=o?zoneOf(o):-1;if(!wild(i)&&!(o&&within(o,world.house)))return
 const {x,z}=o.getWorldPosition(new V);return world.room(x,z)??(i<0?undefined:i)
}
// Whoever taps the wall or the roof of a house wants to go there, and one goes to a house by its door. `near` of a door says how far its house reaches. False when it has none.
function callAt({x,z}){
 const all=doors.filter(d=>inSight(d)).map(d=>{const t=threshold(d);return [Math.hypot(t.x-x,t.z-z)-(d.near??4.5),d]}).sort((a,b)=>a[0]-b[0]);return all[0]?.[0]<0&&visit(all[0][1])
}
const visit=d=>{if(!seekOut(d.to,undefined,d)){const {x,z}=threshold(d);pip.face(x,z)}return true}
const hulls=new Map
function hull(o){
 const at=o.getWorldPosition(new V);let k=hulls.get(o)
 // An empty group only marks a spot. It counts as large as what it belongs to.
 if(!k){const b=new T.Box3;let whole=o;while(b.setFromObject(whole).min.x>b.max.x&&whole.parent)whole=whole.parent
  const {min,max}=b;hulls.set(o,k={at,min,max,size:Math.max(max.x-min.x,max.z-min.z)})}
 return {x0:k.min.x+at.x-k.at.x,x1:k.max.x+at.x-k.at.x,z0:k.min.z+at.z-k.at.z,z1:k.max.z+at.z-k.at.z,top:k.max.y+at.y-k.at.y,size:k.size}
}
// The nearest thing that can be used from here, with its name. The same key or button always uses it, or pours on it with a jar in hand.
// It is for whoever steers Pip. A finger or a mouse goes straight to the thing itself.
let near=null,steering=false,handy,shards
// What has a name of its own, and the parts of the puzzles that are worked where they stand.
const inside=()=>[...zones,...hung.flat()],named=()=>handy??=new Set([...inside(),world.house,world.posts].flatMap(r=>{const all=[];r.traverse(o=>{if(o.userData.poke?.name)all.push(o)});return all}))
const loosePieces=()=>shards??=inside().flatMap(r=>{const all=[];r.traverse(o=>{const [,id,k]=/^part\/(\w+)\/(tile\d+)$/.exec(o.name)||[];if(J.afield.has(id))all.push([id+'/'+k,o])});return all})
function offer(){
 const chip=$('#use');let best=null,least=1.75
 if(steering&&onFoot()&&!travelling&&!pip.seat&&!pip.led()&&!pip.wing){
  const {x,y,z}=pip.at,sx=sin(pip.yaw),sz=cos(pip.yaw),air=wild(state.room)
  const weigh=(id,c,far,o)=>{const l=Math.hypot(c.x-x,c.z-z)||1,ahead=((c.x-x)*sx+(c.z-z)*sz)/l,cost=far+.55*(1-ahead);if(eyes&&l>.6){const [X,,behind]=onto(new V(c.x,y+.9,c.z));if(behind||X<0||X>w)return}if(far<1.55&&cost<least){least=cost;best={id,o}}}
  const off=o=>{const b=hull(o);return [{x:(b.x0+b.x1)/2,z:(b.z0+b.z1)/2},Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.z0-z,0,z-b.z1))]}
  for(const id in targets){
   const [o,a,b,c,yaw]=targets[id];if(!shows(o)||air&&o!==pal&&sealed(o)||!within(o,scene))continue
   const p=o.localToWorld(new V(a,b,c));if(Math.abs(p.y-y-.8)>2.6)continue
   if(hull(o).size>3){if((x-p.x)*sin(yaw)+(z-p.z)*cos(yaw)<0)continue;weigh(id,p,Math.hypot(p.x-x,p.z-z)-.5,o)}
   else weigh(id,...off(o),o)
  }
  // Things that only have a name can be used as well: a gate, a bench, somebody's front door.
  for(const o of named()){const {poke:k}=o.userData;if(!shows(o)||o.getWorldPosition(new V).distanceTo(pip.at)>4||k.until&&!barred(k.until))continue;const [c,far]=off(o);weigh('',c,far-(k.first?.7:0),o)}
  for(const [key,o] of loosePieces())if(isOpen(key.split('/')[0])&&shows(o)&&o.getWorldPosition(new V).distanceTo(pip.at)<4)weigh(key,...off(o),o)
  if(hand<0)for(const d of doors){if(!inSight(d))continue;const t=threshold(d);if((x-t.x)*t.nx+(z-t.z)*t.nz<-.2||Math.abs(t.y-y)>1.6)continue;weigh('door',t,Math.hypot(t.x-x,t.z-z)-.4,d)}
 }
 near=best;chip.hidden=!best;if(!best)return
 const {id,o}=best,name=(hand<0?'':jars[hand].name+': ')+(id==='door'?rooms[o.to]+(shut(o)?', locked':''):id?nameOf(id):o.userData.poke.name)
 if(chip.title!==name){chip.title=name;chip.innerHTML='<kbd>Space</kbd><span>'+name+'</span>';chip.setAttribute('aria-label',name)}
 // It lies at Pip's feet, where it never covers a clue.
 const [X,Y]=eyes?[w/2+Math.min(210,w*.18),h*.72]:onto(pip.at.clone());chip.style.transform='translate(-50%,0) translate('+Math.round(Math.max(90,Math.min(w-90,X)))+'px,'+Math.round(Math.max(110,Math.min(h-110,Y+16)))+'px)'
}
function use(){
 if(!near){steering=true;offer();if(!near)return}
 const {id,o}=near;if(id!=='door'&&hand>=0)return serve(o,id)
 clickFeedback();if(id==='door')return travel(o.to,false,undefined,o)
 pip.halt();if(id)return tap(id)
 const {x0,x1,z0,z1}=hull(o);upTo(o,new V((x0+x1)/2,pip.at.y,(z0+z1)/2))
}
// Something with a name, seen from far away: Pip sets off for it. A house keeps its door shut until Pip is standing in front of it.
function seekOut(i,goal,d=wild(i)?null:doorTo(i)){
 if(world.room(pip.at.x,pip.at.z,state.room)===i)return false
 if(!d&&wild(i)&&!barred(i)){travel(i,false,goal);return true}
 const t=d?threshold(d):undefined,back=eyes?3:2.2,to=t?[t.x+t.nx*back,t.z+t.nz*back]:world.stops[i]
 const off=()=>Math.hypot(pip.at.x-to[0],pip.at.z-to[1]);if(!to||off()<3)return false
 const there=()=>{admire(i,t,goal);if(off()>2.4)nowhere()},way=pip.walk(to[0],to[1],there,.45,world.pull,true)
 if(!way)there()
 else if(way===true&&!reduce)say('Off to '+theRoom(i)+'.')
 return true
}
// A tap on the ground, and Pip walks there.
function strollTo(x,y){
 const solid=contact(x,y),{from,way}=ray,air=wild(state.room);let far=solid?.distance??200,to=null,bare=true,sea
 if(air){
  // Warm air is a place to go to like any other.
  const sees=world.clear(from,way,far),land=world.spot(from,way,Math.min(far,sees+.7)),open=land?from.distanceTo(land):Math.min(far,sees),lift=rising(solid,land,open)
  if(lift){if(pip.ride(lift))return true;if(pip.wing){nowhere();return true}}
  // Seen from the side a door is only a sliver.
  const edge=eyes&&!solid&&doors.find(d=>{if(!inSight(d))return;const t=threshold(d),[X,Y,behind]=onto(new V(t.x,t.y+1.1,t.z));return !behind&&Math.abs(X-x)<44&&Math.abs(Y-y)<130&&Math.hypot(t.x-from.x,t.z-from.z)<14});if(edge)return visit(edge)
  // A house or a hill in the line of sight is what was meant, not the meadow behind it.
  const i=world.landmark(from,way,land?open+1:Math.min(far,sees+1));if(i!==undefined&&seekOut(i,eyes&&wild(i)&&tapped(zones[i])))return true
  to=land;bare=!!to
  to||=(solid||sees<far)&&from.clone().addScaledVector(way,Math.min(far,sees))
  // Boards and flagstones are ground as well, and not a part of the house they lie in front of.
  if(!bare&&solid?.face.y>.8*solid?.face.length()){const h=pip.floor.stand(to.x,to.z,to.y+.1,.4);bare=h!==null&&Math.abs(h-to.y)<.25}
  sea=!to||world.ground(to.x,to.z)<world.tide-.15
  const on=sea&&!solid&&!pip.wing?world.landmark(from,way,far,true):undefined;if(on!==undefined&&seekOut(on,eyes&&tapped(zones[on])))return true
 }
 else if(way.y<0||solid){const floor=way.y<0?(from.y-.05)/-way.y:Infinity;bare=floor<far+.15;to=from.clone().addScaledVector(way,Math.min(far,floor))}
 // The sea answers with a splash.
 if(sea&&way.y<0&&(from.y-world.tide)/-way.y<far+1){if(pip.wing){const t=(from.y-world.tide)/-way.y;pip.toward(from.x+way.x*t,world.tide,from.z+way.z*t)}else hear('water');return true}
 if(!to&&pip.wing){const l=Math.hypot(way.x,way.z)||1;pip.toward(pip.at.x+way.x/l*70,pip.at.y-13,pip.at.z+way.z/l*70);return true}
 if(!to)return false
 // In front of a wall Pip's own eyes would see nothing but the wall. And only a tap on the doorway itself leads through a door.
 const off=Math.hypot(to.x-pip.at.x,to.z-pip.at.z),out=doors.some(d=>inSight(d)&&inDoor(d,to.x,to.z,.4)),pull=air?world.pull:undefined
 if(!bare&&air&&callAt(to))return true
 // Nobody climbs down from a cliff to stand before the foot of a rock in the sea.
 if(eyes&&!bare&&!pip.wing&&!(sea&&pip.foot>world.tide+3)){if(goSee(to,solid?.object,4,solid?.face))return true}
 else{
  // Through Pip's eyes a walk ends with the view still the way that was tapped, and not with a post or a wall right before it.
  const u=(to.x-pip.at.x)/(off||1),v=(to.z-pip.at.z)/(off||1),{floor}=pip;let end=[to.x,to.z],least=9
  if(eyes&&off>1&&!out)for(let back=0;back<2.5;back+=.4)for(const side of [0,.45,-.45,.9,-.9]){
   const x=to.x-u*back+v*side,z=to.z-v*back-u*side,y=floor.stand(x,z,to.y,1.2);if(y===null||Math.abs(y-to.y)>.5)continue
   const cost=clutter(x,z,y,Math.atan2(u,v))+.25*back+.3*Math.abs(side);if(cost<least){least=cost;end=[x,z]}
  }
  if(pip.walk(...end,eyes&&off>1?()=>{if(!pip.looked())pip.face(end[0]+u*4,end[1]+v*4)}:null,.3,pull,!out,2,to.y,Infinity))return true
 }
 if(off<3)return false
 if(eyes)pip.face(to.x,to.z,to.y,.3)
 tone(150,.05,0,.03);pip.wing?nowhere():pip.short();return true
}
// The warm air that is meant at a point of the picture where one sees as far as `open`. Only whoever stands in it, or right beside it, looks through it at what is behind.
// Ground under the finger hides what is further off. And a column right in front of the camera is what one looks through, not what one looks at.
function rising(solid,land,open){
 const {from,way}=ray,lift=winged()&&columnAt(from,way,open,eyes?0:Math.min(5,from.distanceTo(pip.at)-1)),here=lift&&Math.hypot(pip.at.x-lift.x,pip.at.z-lift.z)<lift.r+2,behind=here&&(solid||land)
 return !(behind&&(solid||world.ground(behind.x,behind.z)>world.tide-.15))&&lift
}
// The column of warm air that a line of sight goes through, if there is one between `near` and `far`.
const columnAt=(from,way,far,near=0)=>world.lifts.map(l=>{
 const x=from.x-l.x,z=from.z-l.z,a=way.x**2+way.z**2,b=x*way.x+z*way.z,q=b*b-a*(x*x+z*z-l.r**2),t=(-b-Math.sqrt(q))/a,y=from.y+way.y*t;return l.on&&q>0&&t>near&&t<far&&y>l.low&&y<l.top&&[t,l]
}).filter(Boolean).sort((a,b)=>a[0]-b[0])[0]?.[1]
// What was tapped in a place far off: the thing itself, if it has a name, and where in the picture.
function tapped(zone){
 const all=[];zone.traverse(o=>{if(o.isMesh&&shows(o))all.push(o)})
 const hit=ray.intersectObjects(all)[0],id=hit&&keyOf(hit.object);return hit&&{id:targets[id]?id:'',at:ray.from.clone().addScaledVector(ray.way,hit.distance)}
}

// ── Mica ───────────────────────────────────────────────────────────
// Mica comes along everywhere. They fly beside Pip, come down when Pip stands about for a while, look at whatever is touched and have a word to say about it.
const pal=group();mica(pal);pal.name='pal';pal.scale.setScalar(.64);for(const o of pal.children)delete o.userData.baked
box(pal,teal,0,.76,0,.95,1.6,.95).layers.set(1);pal.traverse(o=>{o.keep=true})
targets.pal=[pal,0,.7,0,0,.2,2.6];names.pal??='Mica';people.push(pal)
let glance=null,remarked=0,mused=performance.now()
const said=new Set
const micaSays=()=>{const all=openNow().filter(id=>seatOf(id)===state.room).flatMap(id=>J.remarks[id]||[]);return all.length?all[remarked++%all.length]:'“There is always a next place,” says Mica.'}
// Now and then they say something unasked about what Pip stands in front of, when all is quiet and somebody is still there. Never the same thing twice.
function muse(now=performance.now()){
 if(now-mused<75000||now-lastInput<9000||now-lastInput>60000||dlg.open||show||view||focus||!msg.hidden||!aside.hidden||!pal.visible||pip.wing||pip.busy())return
 for(const id of openNow()){
  const words=seatOf(id)===state.room&&J.remarks[id]?.find(t=>!said.has(t)),c=words&&wild(state.room)&&targets[id]&&beside(id)[2];if(!words||c&&Math.hypot(c.x-pip.at.x,c.z-pip.at.z)>9)continue
  said.add(words);mused=now;return say(words,5600,null,pal)
 }
}
// Whoever would stand between the camera and the thing in a close-up steps aside. Out of doors that is anybody at all.
function blocks({x,z}){
 const m=machine(),yaw=m?m[4]:gaze?undefined:focus?.yaw;if(yaw===undefined)return false
 const c=m?m[0].localToWorld(new V(m[1],m[2],m[3])):focus.at,wide=m?m[7]||m[6]:focus.width,X=x-c.x,Z=z-c.z,near=X*sin(yaw)+Z*cos(yaw)
 // Something on the ground is looked at from above, so its far side has to be free as well.
 return near>(m?.[5]>.9?-.6*wide:.2)&&(wild(state.room)||Math.abs(X*cos(yaw)-Z*sin(yaw))<wide*.46)
}
const wing=new V;let idleFrom=0,palAt=0,palRoom=-1
// In a room Mica keeps this far away from Pip's eyes. Whoever gets closer taps through them, to the floor behind.
const APART=1.8,underfoot=()=>eyes&&Math.hypot(pal.position.x-pip.at.x,pal.position.z-pip.at.z)<APART
// Where in a room they are in the picture and in nobody's way: to one side, some steps off, and not in front of a door or of something that is still to be done.
function corner(yaw){
 const {at:{x,y,z},floor,foot}=pip,narrow=portrait()?.52:1,all=[]
 const ways=[...doors.filter(inSight).map(threshold),...openNow().filter(id=>targets[id]&&shows(targets[id][0])&&within(targets[id][0],zones[state.room])).map(id=>beside(id)[2])]
 for(const r of [2.9,2.4,1.95])for(const turn of [.62,-.62,.8,-.8,1.1,-1.1,1.6,-1.6]){
  const a=yaw+turn*narrow,X=x+sin(a)*r,Z=z+cos(a)*r;if(floor.stand(X,Z,y,1.2)===null||!floor.straight([x,z],[X,Z],foot))continue
  const before=ways.filter(w=>{const by=Math.atan2(w.x-x,w.z-z)-a;return Math.hypot(w.x-x,w.z-z)>r-.5&&cos(by)>cos(.12+.5/r)}).length
  all.push([before*2+Math.abs(turn)*.6+(2.9-r)*.5,X,Z])
 }
 // Where there is no room for that they wait behind Pip.
 return all.sort((a,b)=>a[0]-b[0])[0]?.slice(1)||[x-sin(yaw)*.8,z-cos(yaw)*.8]
}
function paintPal(ease,now){
 const dt=Math.min(250,now-palAt),{floor}=pip,air=wild(state.room);palAt=now
 pal.visible=!!floor&&!blocks(pal.position);if(!pal.visible)return
 // Into a room they come with Pip, and out in the open they only follow.
 const fresh=palRoom!==(air?0:state.room+1);if(fresh){palRoom=air?0:state.room+1;pal.position.copy(pip.at).add(new V(0,2,0))}
 if(pip.pace>.1||pip.wing)idleFrom=now
 const far=3.3,rests=!pip.wing&&(now-idleFrom>(air?1500:350)||reduce),r=rests?.95:pip.wing?1.7:.75,off=eyes?Math.hypot(wing.x-pip.at.x,wing.z-pip.at.z):0
 // Through Pip's eyes nobody would see them beside Pip. They fly ahead, and wait where they have come down.
 // When Pip turns to something else, they get out of the way.
 const [X,Z]=pip.aim||[wing.x,wing.z],to=Math.atan2(X-pip.at.x,Z-pip.at.z),hides=Math.hypot(X-wing.x,Z-wing.z)>1.2&&cos(Math.atan2(wing.x-pip.at.x,wing.z-pip.at.z)-to)>(portrait()?.96:.88);pip.aim=null
 const land=(x,z)=>floor.stand(x,z,pip.at.y,1.2)
 if(eyes&&!air){if(!off||fresh||off>5||off<APART||hides){const [x,z]=corner(hides?to:pip.yaw);wing.set(x,0,z)}}
 else if(!off||pip.pace>.1||off>far+1.7||off<far*.5||hides)for(const [turn,by] of [...eyes?[.64,-.64,1,-1,1.4,-1.4].map(t=>[t*(portrait()?.5:1),far]):[],[pip.wing?-pi/2+.25:-pi/2-.5,r]]){
  const a=(hides?to:pip.yaw)+turn;wing.set(pip.at.x+sin(a)*by,0,pip.at.z+cos(a)*by);if(by===r||land(wing.x,wing.z)!==null&&floor.straight([pip.at.x,pip.at.z],[wing.x,wing.z],pip.foot))break
 }
 const under=air?Math.max(pip.at.y-.3,world.ground(wing.x,wing.z)):land(wing.x,wing.z)??0
 wing.y=rests?under+.1:pip.at.y+(eyes?1.7:pip.wing?.75:1.35)+(reduce?0:.07*sin(now*.006))
 // A bench has room for two.
 const s=pip.seat?.(),room=s?.[5]
 if(room&&eyes){const x=s[0]+sin(s[3]+.7)*2.6,z=s[2]+cos(s[3]+.7)*2.6;wing.set(x,(air?world.ground(x,z):0)+.1,z)}
 else if(room)wing.set(s[0]+cos(s[3])*room,s[1]+.06,s[2]-sin(s[3])*room)
 const k=reduce||fresh?1:1-Math.exp(-dt*(pip.wing?.012:.0062));pal.userData.figure.flies=+(!rests||pal.position.y-wing.y>.12||pal.position.distanceTo(wing)>.6);pal.position.lerp(wing,k);if(pal.position.distanceTo(wing)>.02)dirty=true
 // They look at whatever was touched last, and otherwise at whoever is looking.
 if(glance&&now>=glance.until)glance=null
 if(glance)dirty=true
 const o=glance?.at||(eyes?pip.at:null),want=room&&!eyes?s[3]:!rests?pip.yaw:o?Math.atan2(o.x-pal.position.x,o.z-pal.position.z):az,by=Math.atan2(sin(want-pal.rotation.y),cos(want-pal.rotation.y));pal.rotation.y+=by*(reduce?1:k*1.1);pal.rotation.x=rests?0:.22
}

// ── Weather ────────────────────────────────────────────────────────
// Four jars, from the moment Pip has them. With one in hand a tap does not touch, it pours, until the jar is put away.
let hand=-1,dealt=0
const bottled=()=>!!D[J.gifts.jars],winged=()=>!!D[J.gifts.glider]
const cabinet=$('#jars'),corks=jars.map(({name,does},i)=>{
 const b=document.createElement('button');b.className='jar';b.title=name;b.setAttribute('aria-label',name+'. '+does);b.setAttribute('aria-pressed','false')
 b.innerHTML=jarIcon(i)+'<kbd>'+(i+1)+'</kbd>';b.onclick=()=>take(i);cabinet.append(b);return b
})
const hop=(b,delay)=>reduce||b.animate([{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'translateY(-7px)',offset:.7},{opacity:1,transform:'none'}],{duration:520,delay,fill:'backwards',easing:'ease-out'})
// They come one after the other when Pip gets them.
function showJars(fresh){cabinet.hidden=!bottled();cabinet.classList.remove('dealt');corks.forEach((b,i)=>{b.hidden=false;if(fresh)hop(b,300+i*170)});lay()}
// The film in which Pip gets them can hand them over one by one: the first `n` are in their corner then.
function deal(n){cabinet.hidden=false;cabinet.classList.add('dealt');corks.forEach((b,i)=>{const was=b.hidden||i>=dealt;b.hidden=i>=n;if(was&&!b.hidden)hop(b,0)});dealt=n}
function take(i){
 if(cabinet.hidden||show)return
 hand=i===hand?-1:i;corks.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===hand)));document.body.dataset.jar=hand<0?'':jars[hand].name.toLowerCase()
 near=null;dirty=true;if(aim?.until)aim=null;if(hand<0){say('');return tone(262,.08,0,.04)}
 sounds.jar(hand,.4);if(!(state.poured>5))say(jars[hand].does,2600)
}
// What some weather would fall on at a point of the picture: whatever lies there, up to as far as one can see it well. In the open air that can be the ground.
// `point` is empty where there is only sky, and `lift` is the warm air in front of it, if there is any.
function beneath(x,y,touch){
 const key=pointed(x,y,touch),hit=contact(x,y),{from,way}=ray,at=hit&&from.clone().addScaledVector(way,hit.distance),far=hit?.distance??200
 const thing=key&&bodyOf(key),self=!eyes&&!view&&!focus&&!key&&onPip(from,way,far),open=wild(state.room)&&!thing&&!self,sees=open?world.clear(from,way,far):0,land=open&&world.spot(from,way,Math.min(far,sees+.7))
 const ground=(!hit||sees<far-.3)&&land,lift=open&&rising(hit,land,land?from.distanceTo(land):Math.min(far,sees))
 const point=self?pip.head.clone():ground||(thing&&!(hit&&within(hit.object,thing))?middleOf(thing):at)
 return {key,point,lift,flat:!!ground,o:self?pip.figure:thing||(ground?null:hit?.object),far:!!point&&point.distanceTo(from)>SIGHT+pip.far}
}
function pour(x,y,touch){
 const {key,point,flat,o,far,lift}=beneath(x,y,touch);clickFeedback();ripple(x,y,!!(point||lift))
 // Nobody pours anything into warm air. A tap there means the way up, and the jar goes back to its place.
 if(lift&&pip.ride(lift))return take(-1)
 if(!point)return say(wild(state.room)?'Up there it would only fall down again.':'',1800)
 if(far)return say('That is too far away. It would be rained out on the way.',2400)
 // A finger hides what it points at, so the ring comes afterwards.
 if(touch)aim={until:performance.now()+900,spot:{point,flat}}
 rainOn(o,point,key)
}
// A ring in the colour of the jar lies round whatever would get the weather: flat on the ground, upright on a thing.
const halo=mesh(scene,new T.PlaneGeometry(1,1),paint(c=>{for(const [l,ink] of [[17,'#ffffff24'],[11,'#ffffff38'],[7,'#14263c55'],[3.4,'#ffffff']]){c.strokeStyle=ink;c.lineWidth=l;c.beginPath();c.arc(50,50,40,0,2*pi);c.stroke()}}),0,0,0)
Object.assign(halo.material,{transparent:true,depthTest:false,depthWrite:false});Object.assign(halo,{visible:false,castShadow:false,renderOrder:70,raycast(){}});halo.userData.own=true
const inks=[0xa6d4f4,0xffffff,0x9cecc8,0xffd873].map(c=>new T.Color(c)),upright=new V(0,0,1),lying=new V
let aim=null
const aimed=at=>{aim=at&&{at};dirty=true}
function paintAim(now){
 const by=steering&&near&&near.id!=='door';halo.visible=false;if(aim?.until&&now>aim.until)aim=null
 // Films and pages are no place for it, and neither is a close look at something that has no use for weather.
 const close=view||focus?.id;if(hand<0||show||dlg.open||travelling||!aim&&!by||close&&!J.takes[close]&&!J.pours[close])return
 // It is looked up again only when the pointer or the camera has moved.
 if(aim?.at){const seen=[...aim.at,...cam.position.toArray(),az,pitch].map(v=>v.toFixed(2)).join();if(aim.seen!==seen)Object.assign(aim,{seen,spot:beneath(...aim.at)})}
 const {point,flat,far,lift}=aim?.spot||{point:middleOf(near.o)};if(!point||far||lift)return
 // Never so small that it cannot be seen, and never larger than what it is about.
 const dot=2*point.distanceTo(cam.position)*Math.tan(fov*pi/360)/h,rise=(a,b)=>flat&&world.water(point.x,point.z)===null?(world.ground(point.x-a,point.z-b)-world.ground(point.x+a,point.z+b))/.8:0
 halo.visible=true;halo.material.color.copy(inks[hand]);halo.scale.setScalar(Math.max(38*dot,Math.min(104*dot,flat?1.25:.8))*(reduce?1:1+.045*sin(now*.0042)))
 halo.position.copy(point);if(flat){halo.position.y+=.05;halo.quaternion.setFromUnitVectors(upright,lying.set(rise(.4,0),1,rise(0,.4)).normalize())}else halo.quaternion.copy(cam.quaternion)
 if(aim?.until)dirty=true
}
const onPip=(from,way,far)=>{const p=pip.at.clone().add(new V(0,.75,0)).sub(from),t=p.dot(way);p.addScaledVector(way,-t);return t>0&&t<far&&Math.hypot(p.x,p.y*.45,p.z)<.36}
// `o` is the thing, or nothing for the ground, and `key` its name if it has one. The cloud takes a moment to let go.
let pouring=0
function rainOn(o,at,key=''){
 const jar=hand,air=wild(state.room);state.poured=(state.poured||0)+1
 world.shower(jar,at,1);if(air)world.mark(jar,at.x,at.z,.9);sounds.jar(jar);if(!eyes&&!view&&!focus)pip.face(at.x,at.z);dirty=true
 pouring++;const done=()=>{pouring--;dirty=true;answer(jar,o,at,key)};reduce?done():setTimeout(done,430)
}
// Three kinds of answer, from the most particular to the most general: a puzzle that takes this jar, what the thing itself says to it, and what everything of its kind says.
const heard=new Map,through=new Map
// What can only be knocked on goes by the name of its group, for `pours`.
const groupOf=o=>{while(o&&!J.pours[o.name])o=o.parent;return o?.name}
// What hits nothing else in a room can mean the room itself: `air` of a room is a puzzle and its part. If it is a function it is asked first, whatever was hit.
const besides=(at,jar,key)=>{const {air}=info(),hit=typeof air==='function'?air(at,jar,key):!key&&air;return hit&&[hit[0],'tile'+hit[1]]}
function answer(jar,o,at,key){
 let [id,part]=besides(at,jar,key)||(partKey.test(key)?[view,key]:key.split('/'));const air=wild(state.room);if(!part&&!J.pours[id])id=groupOf(o)||id
 const lost=herd.wants(jar,key,at);if(lost)meet(lost)
 else if(part&&isOpen(id)&&J.takes[id]?.includes(jar))operate(id,part,jar)
 else{
  let words=J.pours[id]?.[jar];if(typeof words==='function')words=words(D,state)
  if(Array.isArray(words)){const n=through.get(words)||0;through.set(words,n+1);words=words[n%words.length]}
  const kind=o===pip.figure?'Pip':o?kindOf(o):air?world.soil?.(at.x,at.z)||'grass':'wood';words??=lines[kind]?.[jar]
  // The same line is said once or twice. After that one only sees it happen.
  const n=heard.get(words)||0;heard.set(words,n+1);if(words&&n<2)say(words,3200,null,o)
 }
 // Wind moves whatever hangs or stands about, as a tap would.
 const light=jar===2&&!lost&&!part&&o&&loose(0,0,o),poked=light&&light.userData.poke;if(poked&&!poked.who&&!poked.step&&poked.turn)jolt(poked.mates||[light])
 const zone=zones.findIndex(z=>within(o,z)),room=zone>=0?zone:air?world.room(at.x,at.z)??state.room:state.room;built[info(room).module]?.rain?.(id,jar,at)
 // Rain and sun on the same spot, one right after the other.
 const now=performance.now(),{jar:other,at:there,when}=lastPour;lastPour={jar,at,when:now}
 if(jar!==other&&jar%3===0&&other%3===0&&now-when<9000&&at.distanceTo(there)<1.4){lastPour.jar=-1;bow(at);const n=heard.get('bow')||0;heard.set('bow',n+1);if(n<2)say('“That one is not in the cabinet,” says Mica.',3600,pal)}
}
let lastPour={jar:-1,at:null,when:-1e9}
// A rainbow the size of a bucket. It turns to whoever looks, and is gone again after a few seconds.
const arc=group(scene);arc.visible=false
{const m=mesh(arc,new T.PlaneGeometry(1.5,.75),paint(c=>{['#d8574a','#eb9440','#f4d35e','#7dbb6b','#4f9ecb','#7a6bb5'].forEach((color,i)=>{c.strokeStyle=color;c.lineWidth=5.4;c.globalAlpha=.86;c.beginPath();c.ellipse(50,100,46-i*2.6,92-i*5.2,0,pi,0);c.stroke()})},2),0,.36,0);m.material.transparent=true;m.material.depthWrite=false;m.raycast=()=>{}}
let arcFrom=-1e9
function bow(at){arc.position.copy(at);arcFrom=performance.now();arc.visible=true;[523,659,784,988,1175].forEach((f,i)=>tone(f,.5,i*.07,.03))}
function paintBow(now){
 if(!arc.visible)return
 const t=(now-arcFrom)/1000;arc.visible=t<6;arc.rotation.y=az;arc.children[0].material.opacity=Math.min(1,t*2.5,(6-t)*.8);stir(now)
}

// ── The areas ──────────────────────────────────────────────────────
// What Pip hears: the four weathers, the sea, the air rushing past, and the quiet of a room.
const sounds=ambience({tone,context:()=>muted?null:audio,air(){
 const {x,y,z}=pip.at;if(!wild(state.room))return [0,0,0,0,0,0,1]
 return [...world.climate(x,z),Math.max(0,1-Math.max(0,y-1)/9)*Math.max(0,Math.min(1,(x-26)/22)),pip.wing?1:0,0]
}});stopSounds=sounds.stop
let ticks=0
setInterval(()=>{
 if(document.hidden)return
 if(audio)sounds.tick()
 if(ticks%8===5)muse()
 // The first thing solved is the time to say so. A story is told to its end first.
 if(warned==='soon'&&!dlg.open&&!show&&!closing){warned=true;say('Your browser is not letting the game save. Keep this tab open, or you will lose your place.',7000)}
 // Whoever gets nowhere for a while sees the lamp wink, once.
 if(++ticks%4===0&&!dlg.open&&!show&&performance.now()-lastInput<60000&&openNow().length&&++stuckFor>200)document.body.classList.add('stuck')
},250)
// Everything an area builds with. docs/chapters.md and docs/fairweather-build.md say how.
const tools={...make,embody,mica,plants,
 // Something that happens a moment later. It is told whether nobody has touched anything since: a view that turns by then would take away their aim.
 say,soon(ms,then){const since=lastInput;setTimeout(()=>{then(lastInput===since);dirty=true},ms)},
 reshade(){sun.shades[0].stale=true},ashore(){pip.put(world.floor,...landingAt(state.room));pip.behind()},world,pip,can,rooms,people,lantern,doors:[],D,pieces,
 door(...at){const d=door(...at);tools.doors.push(d);return d},parts:(parent,id,n,x,y,z)=>group(parent,x,y,z,0,'part/'+id+'/tile'+n),batch,walls:zone=>hung[zones.indexOf(zone)],who:{}}
// The scenery of an area is built the first time somebody walks into it. Out in the valley every part of it can be seen.
const built=[],here=()=>built[info().module],raiseAll=()=>modules.forEach((_,n)=>raise(n))
function raise(n){
 if(built[n])return
 const mine=zones.filter((_,k)=>J.rooms[k].module===n);for(const z of mine)z.visible=true
 J.rooms.forEach((r,i)=>{
  if(r.module!==n||wild(i))return
  const s=r.round?{g:group(),walls:[],half:(r.size||[8,8]).slice(0,2).map(v=>v/2),high:r.size?.[2]||4.4}:shell(scene,r);walled[i]=s
  // The room itself is one piece, and its paper another. What hangs on a wall can be put away by itself.
  if(!r.round)batch(T,[s.g],s.walls.map(o=>o.children[0]))
  hung[i]=(r.round?[[-1,0,pi/2],[0,-1,0],[0,1,pi],[1,0,-pi/2]].map(([x,z,a])=>group(s.g,x*s.half[0],0,z*s.half[1],a)):s.walls).map(o=>r.round?o:group(o))
 })
 const m=built[n]=modules[n].build({...tools,zones:mine})
 Object.assign(targets,m.targets);Object.assign(activeMachine,m.machines);Object.assign(holds,m.drags);Object.assign(tales,m.tales)
 for(const id in m.targets)maker[id]=m
 for(const spot of m.spots||[])points.push(mark(...spot))
 // What matters later has a word to say before that, to a tap and to the key that uses the nearest thing.
 for(const id in m.targets){
  const at=site(id),[o]=m.targets[id],words=J.early[id]||J.early[at];if(at===undefined)continue
  const p=o.userData.poke??=words&&{sound:'wood',turn:0,words:()=>barred(at)?words:''};if(p&&names[id])Object.assign(p,{name:names[id],until:at})
 }
 (m.gates||[]).forEach(([parent,...point],k)=>pin(parent,point,modules[n].roads[k]))
 scene.updateMatrixWorld();for(const d of tools.doors.splice(0))fitDoor(d)
 // Out of doors nobody walks through the furniture either.
 for(const z of mine)if(wild(zones.indexOf(z)))world.floor.furnish(z,o=>o===pal||doors.some(d=>d.leaf===o))
 handy=shards=null;cold=true;herd.settle()
 // The parts of a puzzle that is worked where it stands have a button as well. It only shows while the Tab key is on it.
 for(const [key,o] of loosePieces())if(!points.some(p=>p.id===key))points.push(mark(o,key))
}
// Once the picture is up, the graphics card gets ready for all that can be drawn from here on, so that no door means a wait.
function warm(){cold=false;for(const o of scene.children){const i=zones.indexOf(o);for(const wide of i<0&&o!==world.wilds?[true,false]:[i<0||wild(i)])renderer.prepare(o,cam,wide)}}
function paintAreas(ease,now){
 const all={D,was,still:reduce,show:!!show,pieces,pick,az,eye:eyes&&cam.position,jar:hand,again:()=>{dirty=true},stir:()=>stir(now),tone,beep:([a,b])=>tone(640,(b-a)*.28,0,.03)}
 // Out in the valley every area goes on with what it does, wherever Pip is. What is open or looked at concerns the one it belongs to.
 const air=wild(state.room),{module}=info();built.forEach((area,n)=>{
  if(!area||!air&&n!==module)return
  const mine=Object.keys(places).filter(i=>info(i).module===n),room=n===module?state.room:+mine[0],own=id=>id&&(maker[id]?maker[id]===area:n===module)?id:''
  area.paint(ease,now,{...all,room,shut:barred(room),far:air?Math.min(...mine.map(i=>world.far(i,pip.at.x,pip.at.z))):0,view:own(view),focus:own(nearby()),look:own(gaze?.id)})
 })
 paintBow(now)
}
// Small clouds that got lost. The notebook counts those that are home, and there is a page once that is all of them.
const herd=flock(make,{world,pal,pip,scene,state,reduce,bodyOf,middleOf,again(){dirty=true}})
let complete=false
function meet(id){
 if(state.strays[id])return
 state.strays[id]=true;save();say(J.strays[id][2],5200,null,id==='bag'?pal:herd.seat(id));[392,523,659,784].forEach((f,i)=>tone(f,.16,i*.09,.03));feel(true)
 herd.leave(id);complete=herd.home().length===LOST
}
const COUNT=['','One has','Two have','Three have','Four have','Five have','Six have','Seven have','Eight have','Nine have','Ten have']
function strayNote(){
 const home=herd.home(),n=home.length;complete=false
 panel('Small clouds',chimney(n)+(n===LOST?'<p><i>Una counts eleven. Ivo makes it twelve. Mica gets back down off the chimney.</i></p>':'<p>'+COUNT[n]+' gone home. '+(n>1?'They sit':'It sits')+' on the chimney of the Weather House.</p>')
  +home.map(id=>'<section class="fact"><small>'+(rooms[J.strays[id][0]]||J.strays[id][0])+'</small><div>'+J.strays[id][2]+'</div></section>').join(''),[['Close'],['Notebook',notes]])
}

// ── For the tests ──────────────────────────────────────────────────
// Playwright sets window.__FW_TEST__ before the page loads. It drives the game through real pointer events, at places on the screen that the scene reports.
const elsewhere=o=>wild(state.room)&&zones.some((z,i)=>i!==state.room&&wild(i)&&within(o,z)),onView=f=>scene.traverse(o=>{if(shows(o)&&!elsewhere(o))f(o)})
// The rooms and doors that can be walked to in the open air, starting where one of the places does.
function onFootFrom(i){
 const [x,z,,y]=world.stops[i],out=new Set([i]);paintAreas((_,to)=>to,performance.now())
 for(const to of new Set([...mates(i),...doors.filter(inSight).map(d=>d.to)])){
  const at=barred(to)?null:afoot(to);if(at&&world.floor.route([x,z],at,y??1.5,.6,world.pull).left<1)out.add(to)
 }
 return out
}
// A point that is nothing in particular, for the part that a puzzle calls the room itself.
function elsewhereIn(key){
 for(let y=90;y<h-100;y+=17)for(let x=30;x<w-30;x+=17)if(uncovered(x,y)&&!pointed(x,y)){const at=contact(x,y);if(at&&besides(ray.from.clone().addScaledVector(ray.way,at.distance))?.join('/')===key)return {x,y}}
 return null
}
// A thing goes by its own name, and a way out by the place it leads to.
const called=(k,name)=>{const to=leads(k);return k===name||nameOf(k)===name||to!==undefined&&rooms[to]===name}
if(window.__FW_TEST__)window.fairweather={
 idle:()=>(!dirty||!!pip.wing&&!reduce)&&!travelling&&!show&&!pouring&&!closing&&(!queue.length||dlg.open)&&!pip.busy()&&!('new' in header.dataset),
 where:()=>({room:state.room,view,focus:focus?.id||'',cursor:cursorKey,zoom,wild:wild(state.room),eyes,hand}),
 // What a story page is looking at, where that is on the screen, and whether the page leaves it in sight.
 gaze:()=>{if(!gaze)return null;const v=gaze.at.clone().project(cam),x=(1+v.x)*w/2,y=(1-v.y)*h/2,b=dlg.getBoundingClientRect();return {id:gaze.id,x,y,clear:x>0&&y>0&&x<w&&y<h&&!(x>b.left&&x<b.right&&y>b.top&&y<b.bottom)}},
 // Who is in the room, and how many things with a tag can be seen in it.
 who:()=>{const out=new Set;onView(o=>{if(o.userData.who)out.add(o.userData.who)});return [...out].sort()},
 lit:tag=>{let n=0;onView(o=>{if(o.userData.tag===tag)n++});return n},
 save:()=>JSON.parse(JSON.stringify(state)),
 // Where a small cloud sits, and what it wants.
 lost:id=>{const o=herd.seat(id);return o&&[...middleOf(o).toArray(),J.strays[id][1],shows(o)]},world,pip,open:openNow,clues:()=>Object.fromEntries(J.ids.map(id=>[id,(links[id]||[]).map(k=>[k,foundAt[k]??locations[k]])])),
 // Where the camera is, and how wide its lens.
 camera:()=>({at:cam.position.toArray(),lens:cam.fov}),
 // Puts Pip down somewhere.
 stand:(x,z,yaw=0,y=wild(state.room)?world.ground(x,z)+.4:.5)=>{pip.put(pip.floor,x,z,yaw,y);pip.behind();if(!eyes)pip.pitch=.3;pip.step(.001,performance.now(),pip.az,true,true);if(wild(state.room))district(x,z);dirty=true;return [pip.at.x,pip.at.y,pip.at.z].map(v=>+v.toFixed(2))},
 // Pip stands before a thing, or further round and further off, and looks at it. Out of doors the camera looks past Pip's shoulder.
 face:(name,turn=.6,aside=0)=>{
  const plain=name.replace(/, (locked|done)$/,''),is=k=>{k=k.replace(/^part\//,'');return acts(k)&&called(k,plain)},d=doors.filter(d=>inSight(d)&&is('to'+d.to)).sort((a,b)=>shut(a)-shut(b))[0];let to
  if(d){const t=threshold(d);to=[t.x+t.nx*1.6,t.z+t.nz*1.6,t]}
  else{
   // Two things can go by the same name. The one closer to Pip is meant.
   const far=k=>targets[k][0].getWorldPosition(new V).distanceTo(pip.at),[id]=Object.keys(targets).filter(k=>is(k)&&shows(targets[k][0])).sort((a,b)=>far(a)-far(b));if(id)to=beside(id)
   else{let o;scene.traverse(m=>{if(!o&&m.name&&is(m.name)&&shows(m))o=m});if(!o)return false;const c=o.getWorldPosition(new V),n=o.localToWorld(new V(0,0,1)).sub(c);to=[c.x+n.x*1.8,c.z+n.z*1.8,c]}
  }
  const [X,Z,c]=to
  if(eyes){
   const a=Math.atan2(X-c.x,Z-c.z)+turn,r=Math.hypot(X-c.x,Z-c.z)+Math.abs(aside);pip.put(pip.floor,c.x+sin(a)*r,c.z+cos(a)*r,0,wild(state.room)?c.y:.1)
   pip.face(c.x,c.z,c.y+(d?1.4:0));pip.step(.001,performance.now(),pip.az,true);if(wild(state.room))district(pip.at.x,pip.at.z);jump=dirty=true;return true
  }
  const yaw=Math.atan2(c.x-X,c.z-Z),x=X+aside*cos(yaw),z=Z-aside*sin(yaw);pip.put(world.floor,x,z,yaw,c.y);pip.behind();pip.pitch=.3;pip.az+=turn;pip.step(.001,performance.now(),pip.az,true,true);district(pip.at.x,pip.at.z);dirty=true
  return true
 },
 // Pip looks at a point on a named object.
 toward:(name,x=0,y=0,z=0)=>{const p=scene.getObjectByName(name).localToWorld(new V(x,y,z));pip.face(p.x,p.z,p.y);pip.step(.001,performance.now(),pip.az,true);jump=dirty=true},
 // The things out of doors that nobody could walk up to, as the story stands now.
 stranded:()=>{
  const hub=mates(state.room).find(j=>!barred(j)),[x,z,,y]=world.stops[hub],out=[]
  for(const id of Object.keys(targets)){
   const o=targets[id][0],i=zones.findIndex(g=>within(o,g));if(!wild(i)||barred(i)||!shows(o))continue
   const [a,b]=beside(id),{left}=world.floor.route([x,z],[a,b],y??1.5,.6,world.pull);if(left>1.6)out.push(id+' in '+rooms[i]+', '+left.toFixed(1)+' short')
  }
  return out
 },
 // Straight to a room the player could walk to by now. False if its door is still shut.
 visit:i=>!locked(i)&&(go(i,true),true),
 // Where a point in the valley is on the screen.
 spot:(x,y,z)=>onto(new V(x,y,z)),
 locate:key=>screenPoint(key)||elsewhereIn(key),
 // Everything that can be used out of doors: which place it belongs to, where Pip stands to use it, and which place that spot counts as.
 grounds:()=>Object.keys(targets).flatMap(id=>{const at=site(id);if(at===undefined||!shows(targets[id][0]))return [];const [x,z]=beside(id);return [{id,at,x,z,is:world.room(x,z)}]}),
 // Where on the screen something is that is known by its name, and what a tap at a point would mean.
 find:name=>{
  const plain=name.replace(/, (locked|done)$/,''),keys=new Set(things().map(keyOf))
  for(const k of [plain,...keys])if((acts(k)||partKey.test(k))&&called(k,plain)){const p=screenPoint(k);if(p)return p}
  return elsewhereIn(plain)
 },
 means:pointed,
 // Where a point on a named object is on the screen, in the object's own units.
 point:(name,x=0,y=0,z=0)=>onScreen([scene.getObjectByName(name),x,y,z]),
 // Pip's outline on the screen: [left, top, right, bottom].
 frame:()=>{const p=new V,box=new T.Box3,f=[1e9,1e9,-1e9,-1e9];pip.figure.traverse(m=>{if(!m.geometry||!shows(m))return;if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();box.copy(m.geometry.boundingBox);for(let i=0;i<8;i++){p.set(i&1?box.max.x:box.min.x,i&2?box.max.y:box.min.y,i&4?box.max.z:box.min.z).applyMatrix4(m.matrixWorld).project(cam);const x=(1+p.x)*w/2,y=(1-p.y)*h/2;f[0]=Math.min(f[0],x);f[1]=Math.min(f[1],y);f[2]=Math.max(f[2],x);f[3]=Math.max(f[3],y)}});return f.map(Math.round)},
 solid:(x,y)=>!!sight(x,y),beside:beyondIt,calm:()=>performance.now()<calm,echo,approach,travel,
 // How much of the picture has nothing in it at all, so that the page behind it shows. That must never be.
 empty:()=>{renderer.render(scene,cam);const {gl}=renderer,{width:x,height:y}=canvas,dots=new Uint8Array(x*y*4);gl.readPixels(0,0,x,y,gl.RGBA,gl.UNSIGNED_BYTE,dots);let n=0;for(let i=3;i<dots.length;i+=4)if(dots[i]<128)n++;return n/x/y},
 pokes:(x,y)=>{const o=!identify(x,y)&&loose(x,y);return o&&o.userData.poke.sound+o.id},shaking:()=>shaken.length,
 // What the repairs have changed for good, as it can be seen in the room right now.
 mended:()=>{const out={};onView(o=>{const k=o.userData.mend;if(k)out[k]=(out[k]||0)+1});return out},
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
 knows:name=>Object.values(names).includes(name.replace(/, (locked|done)$/,''))||rooms.includes(name.replace(/, locked$/,'')),
 // Where each room leads once the given puzzles are solved: by what stands in it, and by its signs.
 roads:done=>{
  for(const k of Object.keys(D))delete D[k]
  Object.assign(D,done);state.seen=Object.fromEntries(rooms.map((_,i)=>[i,true]))
  const walks=new Map
  return rooms.map((_,i)=>{
   if(barred(i))return null
   go(i,true);const stands=new Set(doors.filter(d=>inSight(d)&&!shut(d)).map(d=>d.to)),says=new Set(labels.filter(l=>l.gate?.from===i&&offered(l.gate)).map(l=>l.gate.to))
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
  const note=(key,x,y)=>found.set(key,{key,x,y,acts:acts(key),says:speaks(key),aids:aids(key),leads:leads(key),own:!!(view||focus)&&mine(key)})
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
showView();showJars();go(state.room)
if(!state.started)begin()
else if(D[state.telling]&&J.scenes[state.telling]){const id=state.telling;if(!J.afield.has(id)&&state.room!==locations[id])go(locations[id],true);tell(J.scenes[id])}
frameLoop()
