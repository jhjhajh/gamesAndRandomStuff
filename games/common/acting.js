// How the people of Bellweather move. A figure is a skin over bones, see figures.js. Here the bones are turned.
import {ramp} from './sculpt.js'
const {sin,cos,abs,min,max,floor,PI:pi}=Math,wrap=a=>Math.atan2(sin(a),cos(a)),bell=x=>Math.exp(-x*x),sides=['R','L']

// Something that hangs and swings: it follows where it should be, a little late, and a little too far.
const loose=(stiff,calm)=>{let at=0,way=0;return (to,dt)=>{for(let n=max(0,Math.ceil(dt/.02)),h=dt/n;n--;){way+=((to-at)*stiff-way*calm)*h;at+=way*h}return at}}

// Eyes shut for a moment, now and then twice.
const blinks=now=>{const b=now%4300;return b<120||b>260&&b<360&&now%12900<4300}

// One who walks. The feet stay on the ground, so the legs decide how high the body is. `move` is told how fast it goes, where to look
// and, for somebody who sits, how far they lean. It tells how many steps there have been.
export function walker({bones:B,mood,group,of}){
 const [up,low,sole]=[-B.shinR.position.y,-B.footR.position.y,.075],hip=of.bones.hip[2],turn=(n,x=0,y=0,z=0)=>B[n]?.rotation.set(x,y,z)
 const tails=['tail0','tail1','tail2','tie0','tie1','cape','braid'].map(n=>[n,loose(n==='cape'?70:46,n==='cape'?11:6.5),loose(40,6)]),bag=loose(120,9)
 let phase=0,speed=0,lean=0,yaw=0,rate=0,glad=0,calm=0,joy=0
 function move(dt,now,v,look=0,still,sits,lap=1.5){
  speed+=(v-speed)*min(1,dt*10);phase+=speed*dt*3.1;calm=speed>.1||still?0:calm+dt
  joy+=((now<glad&&!still&&speed<1?1:0)-joy)*min(1,dt*9)
  const k=ramp(0,2.4,speed),jog=ramp(1.8,4.4,speed),run=ramp(5,7.2,speed),s=sin(phase),c=cos(phase),t=still?0:now*.001,air=still?0:min(1.15,speed*.2)
  // Who only stands puts the weight on the right leg: the left one bends and turns out, the hip sinks a little on that side, and shoulders and head make up for it.
  const ease=sits===undefined?1-k:0,free=of.skirt?0:ease,breath=still?0:sin(t*2)*(1-k),y=group.rotation.y;rate+=((dt?wrap(y-yaw)/dt:0)-rate)*min(1,dt*9);yaw=y
  lean+=((.05*k+.13*jog+.13*run)-lean)*min(1,dt*8)
  let least=9
  const legs=sides.map((n,i)=>{
   const q=i?-1:1,a=phase+(i?pi:0),fore=-sin(a)*(.46+.22*jog+.2*run)*k-.08*jog-.1*run-i*.2*free,bend=.02+(.1+max(0,cos(a+.4))*(.72+.5*jog+.4*run))*k+i*.27*free
   const foot=-(fore+bend)*(cos(a)<0?.92:.55)*k-i*.07*free+.5*bell(wrap(a+1.75)/.55)*k-.22*bell(wrap(a-1.2)/.5)*k,flat=fore+bend+foot
   least=min(least,-(up*cos(fore)+low*cos(fore+bend)+sole*cos(flat)+max(.11*sin(flat),-.05*sin(flat))));return [n,fore,bend,foot,q]
  })
  const tilt=sits===undefined?lean*.3:sits*.4
  if(sits===undefined){
   for(const [n,fore,bend,foot,q] of legs){const out=q>0?-.13:.3;turn('leg'+n,fore-tilt,out*free,.045*ease);turn('shin'+n,bend);turn('foot'+n,foot,out*(ease-free))}
   B.hip.position.y=hip+(-least-(up+low+sole+.01))*k+(.045*jog+.04*run)*s*s+.003*breath;B.hip.position.x=c*.012*k
  }else{
   // On a seat the thighs lie, and the feet dangle. Under a skirt both do the same, or it would come apart between them.
   for(const [n,,,,w] of legs){const q=of.skirt?0:w;turn('leg'+n,-lap-tilt,q*-.07);turn('shin'+n,lap-.08+.09*sin(t*1.7+q)*ramp(1.3,1.5,lap));turn('foot'+n,.12)}
   B.hip.position.y=hip;B.hip.position.x=0
  }
  const twist=s*(.07+.05*jog)*k,sway=c*.03*k,idle=still?0:(1-k)*sin(t*.45)
  turn('hip',tilt,twist,-sway*.7-.045*ease);turn('chest',(sits===undefined?lean*.7:sits*.6)+.012*breath,-twist*2.2+.03*idle,sway*1.5+.012*idle+.075*ease)
  sides.forEach((n,i)=>{
   const q=i?1:-1,w=q*s;if(sits!==undefined){turn('arm'+n,-.42-.9*joy,0,q*(.02+.9*joy));turn('fore'+n,-.62-.7*joy,0,-q*.22);turn('hand'+n,.2);return}
   turn('arm'+n,-w*(.4+.3*jog+.2*run)*k+.26*jog+.12*run+.02*breath-.5*joy,0,q*(.02-.1*ease+.1*jog+.05*run+.012*breath+1.7*joy));turn('fore'+n,-(i?.34:.22)*(1-k)-(.18+1.05*jog+.25*run)*k-max(0,w)*.25*k-.5*joy,-q*.25*jog,q*.5*joy);turn('hand'+n,-.05,0,-q*.06*jog)
  })
  // The head keeps to what it looks at. Who stands about for long enough looks round.
  const about=calm>5&&!look?.42*sin((calm-5)*.55)*ramp(5,7,calm):0,head=B.head.rotation
  head.y+=(look+about+twist*1.2-head.y)*(still?1:min(1,dt*7));head.x=-(sits||lean)*.75+.012*breath+(look?.03:0);head.z=-sway*.6-.05*ease
  const drag=max(-.5,min(.5,-rate*.055))
  tails.forEach(([n,x,z],i)=>{
   const deep=n==='braid'?.4:n==='cape'?.34:[.66,.22,.16,.6,.26][i],wave=still?0:sin(now*(.0017+.0055*k)-i*.9)*(n==='cape'?.018+.035*k:.035+(.07+.05*(i%3))*k)
   turn(n,x(air*deep+wave+(n==='braid'?-lean*.9:0),dt),i%3===1&&i<5?-.3*air:0,z(drag*(i<5?.6:.3)+(still||i>4?0:.03*sin(t*1.1-i)),dt))
  })
  turn('bag',still?0:.1*s*k,0,bag(-.13*abs(c)*k*(.5+jog),dt))
  mood(!still&&blinks(now)?1:now<glad?2:0)
  return {step:Math.floor(phase/pi),speed}
 }
 return {move,cheer:until=>{glad=until}}
}

// Everybody else. The figure itself says how things are: `look` is how far the head turns, `talks` whether they are speaking, `glad` whether
// something has just worked, `naps` whether their eyes are shut, and `still` that nothing may move. Nobody does the same as anybody else at the same time.
const moody=(f,now)=>f.mood(f.naps?1:f.still?0:blinks(now)?1:f.talks&&now%340<190?3:f.glad?2:0)

// Somebody who stands about, takes a few steps when their place changes, or sits: `sits` is how far they lean, `lap` how high their knees are.
// They look at whoever comes close, use a hand to talk or, with `waves`, to wave, and throw up both when something works. `rest` holds turns that stay, for a hand that carries something,
// and `reads` is a letter that is held up for as long as it can be seen.
const reading={armR:[-.3,0,.03],foreR:[-1.5,0,.5],handR:[.1,0,0]}
export function stander(f){
 const {bones:B,n}=f,{move,cheer}=walker(f),add=(n,x,y=0,z=0)=>{const r=B[n].rotation;r.x+=x;r.y+=y;r.z+=z};let x,z,say=0,aim=0,up=0,wave=0,held={}
 return (dt,now)=>{
  const {still,sits}=f,rest=f.reads?.visible?reading:f.rest,busy=rest.armR||rest.armL,e=f.group.matrixWorld.elements,gone=x===undefined?0:Math.hypot(e[12]-x,e[14]-z),soon=k=>still?1:min(1,dt*k);x=e[12];z=e[14];now+=n*1733
  aim+=((f.look||0)-aim)*soon(4);say+=((f.talks&&!still?1:0)-say)*soon(5);if(f.glad)cheer(now+60)
  move(dt,now,dt>0&&gone<1?min(2.6,gone/dt):0,aim*.7,still,sits,f.lap);add('chest',f.naps?.12:0,aim*.25)
  // The free hand goes along with the words.
  const t=now*.001,q=rest.armR?'L':'R',s=q==='R'?1:-1,k=say*(sits===undefined?1:.6);add('arm'+q,-k*(.3+.12*sin(t*2.3)),0,-s*k*.12);add('fore'+q,-k*(1.05+.3*sin(t*3.7)),0,-s*k*.15*sin(t*1.9));add('head',f.naps?.22:k*.05*sin(t*4.1),0,f.naps?.1:k*.04*sin(t*2.7))
  wave+=((f.waves?1:0)-wave)*soon(6);add('arm'+q,-.1*wave,0,-s*2.1*wave);add('fore'+q,.4*wave,0,-s*(.35+(still?0:.4*sin(t*8)))*wave)
  if(busy)held=rest;up+=((busy?1:0)-up)*soon(5)
  for(const b in held)'xyz'.split('').forEach((a,i)=>{const r=B[b].rotation;r[a]+=(held[b][i]-r[a])*up})
  moody(f,now)
 }
}

// A bird looks about in jerks, beats its wings while it `flies`, opens its beak to speak, and can `kick` with the foot that is black.
export function finch(f){
 const {bones:B,n}=f,turn=(n,x=0,y=0,z=0)=>B[n]?.rotation.set(x,y,z),hip=B.hip.position.y;let air=0,head=0,tilt=0
 return (dt,now)=>{
  now+=n*977;const soon=k=>f.still?1:min(1,dt*k);air+=((f.still?0:f.flies||(f.glad?.35:0))-air)*soon(8)
  const t=f.still?0:now*.001,beat=sin(t*21)*air,breath=f.still?0:sin(t*2.4)*(1-air),jerk=floor(t*.8)
  head+=((f.look||(f.still||jerk%3?0:.5*sin(jerk*7.3)))-head)*soon(13);tilt+=((f.still?0:.13*sin(jerk*12.9))-tilt)*soon(12)
  B.hip.position.y=hip+.007*breath-.03*beat;turn('chest',.015*breath);turn('head',-.2*air,head,tilt);turn('beak',f.talks&&!f.still?.24+.2*sin(t*17):0)
  sides.forEach((s,i)=>{const q=i?1:-1;turn('wing'+s,.12*air,0,q*(.02+.02*breath+1.05*air+.7*beat));turn('tip'+s,0,0,q*(.3*air-.45*cos(t*21)*air));turn('leg'+s,.85*air-(i?0:f.kick||0));turn('foot'+s,.5*air)})
  turn('tail',.35*air+.05*breath,.06*sin(t*1.1)*(1-air));turn('bag',-.25*air+.04*beat,0,.03*breath);f.mood&&moody(f,now)
 }
}

// ── The animals ──
const eased=f=>(dt,k)=>f.still?1:min(1,dt*k)
// How fast something is carried about, and how far it has come.
const carried=f=>{let x,z,far=0;return dt=>{const e=f.group.matrixWorld.elements,gone=x===undefined?0:Math.hypot(e[12]-x,e[14]-z);x=e[12];z=e[14];if(gone<1)far+=gone;return [dt>0&&gone<1?gone/dt:0,far]}}

// A cat flicks an ear and the end of its tail, and watches whoever comes close. One that `naps` only breathes, and opens an eye when it `wakes`.
export function purr(f){
 const {bones:B,n}=f,soon=eased(f);let head=0,up=0
 return (dt,now)=>{
  now+=n*1310;const t=f.still?0:now*.001,flick=s=>f.still?0:.35*bell(((t+s)%6.1-1)/.08),[x,y,z]=f.rest.head||[0,0,0]
  head+=((f.naps&&!f.wakes?0:.8*(f.look||0))-head)*soon(dt,5);up+=((f.wakes?1:0)-up)*soon(dt,6);B.head.rotation.set(x+.015*sin(t*1.6)-.42*up,y+head,z*(1-.7*up));B.earR.rotation.z=-flick(0);B.earL.rotation.z=flick(3.4)
  B.tip.rotation.y=.16*sin(t*1.1)+.22*sin(t*3.7)*ramp(.5,1,sin(t*.4));if(B.back)B.back.position.y=.1+.006*sin(t*1.6)
  f.mood(f.wakes?3:f.naps||!f.still&&blinks(now)?1:0)
 }
}

// A sheep grazes, and looks up when somebody comes close or speaks to it. Then it says its one word. Either way it chews.
export function grazer(f){
 const {bones:B,n}=f,{neck,head}=B,{y,z}=neck.position,soon=eased(f);let low=0,turn=0,was,cry=-9e3
 return (dt,now)=>{
  now+=n*2311;const t=f.still?0:now*.001,flick=s=>f.still?0:.5*bell(((t+s)%4.7-1)/.09);if(f.called&&!was)cry=now;was=f.called;const baa=f.still?0:bell((now-cry-420)/260)
  low+=((!f.still&&!f.look&&!f.called&&sin(t*.23+n*2)<.6?1:0)-low)*soon(dt,2.2);turn+=((f.look||0)-turn)*soon(dt,4)
  neck.position.y=y-.4*low;neck.position.z=z+.13*low;neck.rotation.set(.6*low,turn*.4,0);head.rotation.set(.3*low+.03*sin(t*2.6)*low-.3*baa,turn*.5,.06*sin(t*.7)*(1-low));B.jaw.rotation.set(.05*sin(t*7)+(.45+.06*sin(now*.09))*baa,.1*sin(t*7+1),0)
  B.earR.rotation.z=.12+.2*low-flick(0);B.earL.rotation.z=-.12-.2*low+flick(2.2);B.tail.rotation.y=.5*sin(t*13)*bell((t%7-2)/.5);f.mood(!f.still&&blinks(now)?1:0)
 }
}

// A hen nods as it walks, and `pecks` tells how far its beak is on the way to the ground.
export function pecker(f){
 const {bones:B}=f,soon=eased(f),moved=carried(f);let fast=0,turn=0
 return (dt,now)=>{
  const [speed,far]=moved(dt),t=f.still?0:now*.001,k=far*15,p=f.pecks||0;fast+=(min(1,speed)-fast)*soon(dt,9);turn+=((f.look||0)*(1-p)-turn)*soon(dt,8)
  B.hip.rotation.x=.55*p;B.chest.rotation.x=.75*p+.14*fast*sin(k*2);B.head.rotation.set(.35*p-.14*fast*sin(k*2),turn+.35*Math.round(sin(t*.9))*(1-p)*(1-fast),0);B.tail.rotation.x=-.2*p+.1*fast*sin(k*2)
  sides.forEach((s,i)=>{const q=i?1:-1;B['leg'+s].rotation.x=-.55*p+q*.75*fast*sin(k);B['wing'+s].rotation.z=q*(.03+.5*fast*abs(sin(k*1.4)))})
 }
}

// The crab runs sideways on six legs, and holds up both claws while something has startled it.
export function scuttle(f){
 const {bones:B}=f,soon=eased(f),moved=carried(f);let up=0
 return (dt,now)=>{
  const [,far]=moved(dt),t=f.still?0:now*.001;up+=((f.startled?1:0)-up)*soon(dt,14);B.head.rotation.set(-.2*up+.06*sin(t*1.7),0,.08*sin(t*1.1))
  sides.forEach((s,i)=>{const q=i?1:-1,k=far*42+i*pi;B['leg'+s].rotation.z=q*.3*sin(k);B['mid'+s].rotation.z=-q*.3*sin(k);B['claw'+s].rotation.set(-.9*up-.12*max(0,sin(t*1.3+i*2)),0,q*(.5*up+.05*sin(t*2+i)))})
 }
}
