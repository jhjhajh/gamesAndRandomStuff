// The people of Fairweather: Tilda, Bruno, Signe, Otis, and the twins Una and Ivo. Those who come over from Bellweather stand in ../common/people.js, and how
// all of them are put together in ../common/figures.js.
import {plan,wear,looks,grown,ring,star,oak,at3,less3,HAIR,METAL,SKIN,LEATHER,GLOW,GOLD,CREAM,HIDE,DARK,RED,STITCH} from '../common/figures.js'
import {sin,cos,sqrt,max,min,abs,hypot,atan2,pi,tau,bell,sides,each,through,turned,drawn,round,piece,edged,facing,off,plus,mix,ramp,ink,blend} from '../common/sculpt.js'
import '../common/people.js'
import '../common/beasts.js'
export {figures,cast} from '../common/figures.js'

// ── Bones and sizes ────────────────────────────────────────────────
plan.tilda=grown({skirt:1,hip:.6,knee:.325,waist:.77,neck:1.05,wide:.142,legs:.076,head:[.156,.163,.156],skull:{cheek:.08,chin:.3},skin:0xf6c6a0,hair:[0x8f3216,0xcc562a,0xf59a62],more:{
 braid:['head',.15,1.13,.0],tie0:['head',-.15,1.13,.0],gerald:['chest',.195,1.05,-.03],eyeR:['gerald',.217,1.114,.066],eyeL:['gerald',.241,1.114,.066]
},also(f){
 // Gerald looks about with one eye at a time, and now and then he takes one in.
 const {gerald,eyeR,eyeL}=f.bones;return (_,now)=>{const t=f.still?0:now*.001;gerald.rotation.y=.12*sin(t*.31);[eyeR,eyeL].forEach((e,i)=>{e.rotation.set(.22*sin(t*(.7+.2*i)+i),0,(i?-1:1)*(.1+.28*sin(t*.53+i*2)));e.scale.y=1-.75*bell((t%(9+i*4)-3)/.35)})}
}})
plan.bruno=grown({skirt:1,hip:.67,knee:.36,ankle:.09,waist:.87,neck:1.19,wide:.176,reach:.46,legs:.088,head:[.16,.168,.16],skull:{nose:.03,big:2.2,cheek:.07},skin:0x96603f,blush:0x7a432c,hair:[0x3a2417,0x553624,0x7d5a3e],more:{
 tail0:['chest',.13,1.17,-.13],tail1:['tail0',.156,.62,-.232],tail2:['tail1',.172,.33,-.255],tail3:['tail2',.18,.07,-.3]
}})
// Whatever hangs loose on her has bones of its own to the left of her, where the wind blows it.
plan.signe=grown({skirt:1,hip:.75,knee:.4,ankle:.085,waist:.94,neck:1.25,wide:.112,reach:.45,legs:.06,head:[.142,.164,.146],skin:0xf9d6bc,hair:[0xd9c48e,0xf7eccb,0xffffff],more:{
 hair0:['head',.16,1.44,-.03],hair1:['hair0',.33,1.45,-.07],fly0:['chest',.04,1.12,-.13],fly1:['fly0',.24,1.12,-.2],hem0:['hip',.12,.84,0],line:['hip',.09,.9,.1]
},also(f){
 // It comes in gusts, and does not leave any of it alone.
 const B=f.bones;return (_,now)=>{const t=f.still||f.of.who==='calm'?0:now*.001,g=t&&.75+.3*sin(t*1.3)+.2*sin(t*3.7),wave=(n,a,s,o)=>B[n].rotation.set(0,a*g*sin(t*s-o),.7*a*g*sin(t*s*1.3-o-1));wave('hair0',.09,8,0);wave('hair1',.17,8,1.1);wave('fly0',.12,7,2);wave('fly1',.3,7,3.3);wave('hem0',.1,9,1);wave('line',.2,8.5,4);const h=B.hem0.rotation,l=B.legL.rotation;h.x=.6*l.x;h.z+=.7*l.z}
}})
// A round man. His apron goes along with whichever leg is further forward. The hat slides over his eyes when he sleeps, and then he snores and talks.
plan.otis=plan.eyes=grown({skirt:1,hip:.56,knee:.3,ankle:.075,waist:.735,neck:1.02,wide:.156,reach:.4,legs:.084,head:[.166,.16,.158],skull:{cheek:.1,chin:.17,nose:.02,big:2},skin:0xf0a884,blush:0xd9785c,hair:[0xb07a3c,0xdcae64,0xf7da9c],more:{hat:['head',0,1.25,.02],apron:['hip',0,.705,.17]},also(f){
 const {hat,apron,chest,head,legR,legL}=f.bones,{y,z}=hat.position;return (_,now)=>{
  const b=f.still||!f.naps?0:sin(now*.0015),k=min(1,abs(hat.rotation.x)*2);apron.rotation.x=.58*min(0,legR.rotation.x,legL.rotation.x);hat.position.y=y+.012*k;hat.position.z=z+.075*k
  chest.rotation.x-=.02*b;head.rotation.x+=.035*b;if(f.naps&&f.talks&&!f.still&&now%340<190)f.mood(3)
 }
}})
// The twins have the same bones and the same face.
plan.una=plan.ivo=grown({skirt:1,hip:.56,knee:.3,ankle:.075,waist:.735,neck:.985,wide:.112,reach:.385,legs:.056,head:[.15,.162,.15],skull:{chin:.27,nose:.014},skin:0xb27a52,blush:0x8a5638,hair:[0x7f858f,0xb9bfc8,0xf4f6f8],more:{cape:['chest',0,.93,-.07]}})

// ── What more than one of them wears ───────────────────────────────
// A hat for rain: a round crown sewn from six pieces, and a brim that is turned up in front and comes down over the neck.
const souwester=(w,{y=.062,r=.172,tall=.135,front=.05,behind=.15,up=.035,down=.085,ax=-.08,az=0,back=-.012,tint,low,lining,thread})=>{
 const {b,HEAD,HY,put}=w,Y=HY+y,k=b.head[2]/b.head[0],lean=S=>w.tipped(S,ax,az),row=(h,f)=>[Y+h*tall,r*f,r*f*k,back]
 const seam=(a,t)=>-.035*bell(sin(a*3)/.16)*ramp(.05,.3,t),crown=lean(turned([row(1,.02),row(.985,.4),row(.85,.76),row(.58,.96),row(.25,1.02),row(-.05,1.01)],seam))
 const rim=lean((u,t)=>{const a=u*tau,s=t<.5?t*2:2-t*2,f=.5-.5*cos(a),R=r+mix(front,behind,f**1.3)*s*(1+.015*sin(a*7)),h=mix(up,-down,ramp(0,1,f**.8))*s**1.25;return [sin(a)*R,Y+h+(t<.5?.006:-.005),cos(a)*R*k+back]})
 put(crown,36,16,blend(tint,tint,low),HEAD,LEATHER,{shade:(u,t)=>1+3*seam(u*tau,t)});put(rim,52,16,(u,t)=>ink(t<.47?tint:t<.53?low:lining),HEAD,LEATHER)
 for(const t of [.14,.26,.38,.47])w.line(rim,t,.004,.0025,thread,HEAD,0,60)
 return [crown,rim]
}
// A cabbage leaf that grows from the neck outwards at the angle `a`: `long` and `wide`, how far it rises at first and then falls, and `n` veins to a side.
// Its rim is wavy, and it is thick enough to be seen from both sides.
const leaf=(w,a,[r,y],long,wide,[rise,fall],tint,vein,hold,n=3)=>{
 const s=sin(a),c=cos(a),at=t=>[r+long*(1-(1-t)**1.5)*.92,y+rise*sin(t*pi*.8)-fall*t**1.8],shape=t=>through([[.45],[.85],[1.08],[1.15],[1.1],[.9],[.1]],t)[0]*wide
 const S=(u,t)=>{const k=u*tau,x=sin(k),[R,h]=at(t),[p,q]=at(min(1,t+.02)),[f,g]=at(max(0,t-.02)),l=hypot(p-f,q-g)||1,N=.005*cos(k)+.011*abs(x)**3*sin(t*15+x*2+a*5)+.014*x*x,W=shape(t)*x*(1+.05*sin(t*15+a)*abs(x)),d=R-N*(q-g)/l;return [s*d+c*W,h+N*(p-f)/l,c*d-s*W]}
 w.put(S,20,18,tint,hold);w.strip(S,[[0,.02],[0,.5],[0,.93]],.011,.003,vein,hold,0,8)
 for(let i=0;i<n;i++)for(const q of sides){const t=.1+i*.62/n;w.strip(S,[[q*.012,t],[q*.07,t+.1],[q*.125,t+.2]],.0055,.0025,vein,hold,0,4)}
}

// What Bruno knits with, one colour after the other. It is a rule of his. And what every rope in the valley is made of.
const YARN=[RED,0xf2bf4e,0x2c7276,CREAM,0x7a5a96,0xe27f3c,0x6b9350,0x3f70a4].map(ink),ROPE=0xe3bf82
// Glasses that sit before the eyes. `box` below 1 makes them square, and a `lens` fills them. `T` puts them somewhere else.
const glasses=({b,HEAD,HY,put},{r,tall=r,box=1,thick=.004,rim,lens,kind=METAL,T=S=>S,hold=HEAD,y=-.08,far=.96,folded,drops=[]})=>{
 const [hw,hh,hd]=b.head,Y=HY+y*hh,p=v=>Math.sign(v)*abs(v)**box
 for(const q of sides){
  const X=q*hw*.405,c=cos(q*.26),s=sin(q*.26),at=(a,k,h)=>{const i=p(sin(a))*r*k;return [X+i*c+h*s,Y+p(cos(a))*tall*k*(1+.12*q*i/r),hd*far+h*c-i*s]},end=at(q*pi/2,1,0)
  put(T(drawn(each(25,i=>[...at(i/24*tau,1,0),thick,thick*1.3]),[0,0,1])),8,44,rim,hold,kind)
  if(lens){put(T((u,t)=>at(u*tau,sin(t*pi/2),.004+.012*cos(t*pi/2))),28,6,(u,t)=>through(lens.map(ink),.5-.5*cos(u*tau)*t),hold,GLOW);for(const [a,k,R] of [[-.75,.62,.0085],[-.3,.66,.004],[2.4,.66,.004]])put(T(round(...at(a,k,.0105),R*1.2,R,.003)),8,6,0xffffff,hold,GLOW)}
  for(const [a,k,R] of drops)put(T(round(...at(a*q+q,k,.003),R,R*1.25,R*.7,1,(x,y,z)=>[x*(1-.4*max(0,y)),y,z])),9,7,0xd6f1ff,hold,GLOW)
  if(!folded)put(T(drawn([[end[0]-q*.002,Y+tall*.35,end[2]-.002,thick*1.3],[q*hw*1.0,Y+tall*.35,end[2]*.55,thick],[q*hw*1.05,Y+tall*.3,-.012,thick],[q*hw*1.03,Y-tall*.1,-.03,thick*.8]],[0,1,0])),7,12,rim,hold,kind)
 }
 const x=hw*.405-r*.94;put(T(drawn([[-x,Y+tall*.3,hd*(far+.02),thick],[0,Y+tall*.5,hd*(far+.075),thick*1.1],[x,Y+tall*.3,hd*(far+.02),thick]],[0,1,0])),7,10,rim,hold,kind)
}
// A weather glass the size of a coin, with its hand turned to `to`, and the brows of somebody of sixty.
const glass=({put,badge},S,u,t,hold,to)=>{const q=S(u,t),f=facing(S,u,t),[x,y,z]=plus(q,f,.0168);put(round(...plus(q,f,.006),.021,.021,.009),18,8,GOLD,hold,METAL);badge(off(S,.0125),u,t,()=>.0165,18,.002,CREAM,hold);put(drawn([[x,y,z,.0022],[x+sin(to)*.013,y+cos(to)*.013,z,.0008]],[0,0,1]),5,2,RED,hold)}
const brows=(w,wide,...tint)=>{for(const q of sides)for(let i=0;i<4;i++)w.lock(q*(11+i*8),14+1.8*i-i*i,q*(26+i*8),19-1.5*i*i,wide,{out:.06,puff:.04,thick:.7,tint:blend(...tint)})}
// A hat of straw, woven round and round. `rows` is its crown, [how high, how wide] from the top down, and `dip(a)` how far the brim hangs down on each side.
const straw=(w,{y=.064,r=.172,tall=.1,rows,brim=.092,dip=()=>0,fold,ax=-.07,az=.08,back=-.004,tint=0xf3d58c,low=0xc99f58,hold=w.HEAD})=>{
 const Y=w.HY+y,lean=S=>w.tipped(S,ax,az),weave=t=>(u,v)=>.9+.12*abs(cos(v*t)),crown=lean(turned(rows.map(([h,f])=>[Y+h*tall,r*f,r*f*.95,back]),fold))
 w.put(crown,40,24,tint,hold,0,{shade:weave(34)});w.put(lean((u,t)=>{const a=u*tau,s=t<.5?t*2:2-t*2,R=r*.98+brim*s;return [sin(a)*R,Y+(t<.5?.009:-.006)*(1-s**9)+.002-dip(a)*s**1.5,cos(a)*R*.95+back]}),56,22,blend(tint,tint,low,low),hold,0,{shade:weave(40)});return crown
}
// A bow: two loops with a knot between them at `at`, and two ends of the length `long`.
const bow=(put,[x,y,z],r,long,tint,hold,back=1)=>{for(const q of sides){put(round(x+q*r*.95,y+r*.12,z,r,r*.62,r*.34,1,(i,o,k)=>[i,o*(.3+.7*ramp(-1,.3,i*q)),k*(.5+.5*ramp(-1,.3,i*q))]),14,10,tint,hold);if(long)put(drawn([[x+q*r*.1,y,z,r*.2,r*.12],[x+q*r*.5,y-long*.5,z+back*.012,r*.4,r*.1],[x+q*r*.85,y-long,z+back*.016,r*.5,r*.08]],[0,0,back]),8,8,tint,hold)}put(round(x,y,z+back*r*.1,r*.3,r*.34,r*.36),10,8,tint,hold)}
// Cloth with `n` stripes round it, two colours in turn, with sharp edges between them. The rough version has two rows of corners to a stripe,
// a quarter of a stripe further on than one would think, so that all of them come out equally wide.
const steps=(n,rough)=>rough?each(4*n+1,i=>i/4/n):[0,...each(n-1,i=>[(i+.35)/n,(i+.68)/n,(i+1)/n-.0008,(i+1)/n+.0008]).flat(),(n-.5)/n,1],striped=(n,list,rough)=>(u,t)=>list[(t*n+(rough?.25:0)|0)%list.length]
const awning=({put,rough},S,n,nt,two,hold,shade)=>{const f=striped(n,two.map(ink),rough);put(S,0,nt,u=>f(0,u),hold,0,{shade,us:steps(n,rough)})}
const stripy=({put,rough},S,nu,n,two,hold,shade)=>put(S,nu,0,striped(n,two.map(ink),rough),hold,0,{shade,ts:steps(n,rough)})

// Something that is no person. There is one version of it, with bones for what moves.
const thing=more=>({plain:1,neck:0,head:[1,1,1],bones:{hip:['',0,0,0],...more}})

// ── Umbrellas ──────────────────────────────────────────────────────
// One that is closed stands on its tip with the handle up. In one that is open the hand is at 0. The crook of the handle opens towards +x, and a duck looks that way.
const cloths={blue:[0x3f7fc0,0x28548c],red:[0xcf3f38,0x8f2530],purple:[0x7d57ad,0x523678],green:[0x3f9a63,0x256843],yellow:[0xffcf33,0xf0932b],clay:[0xc9774a,0x8f4a30]}
function* brolly({put,strip,line,badge},[cloth,edge],duck,open){
 const WOOD=blend(0xb77a43,0x8a5530),pale=0xfff0cf,hem=duck?edge:pale,tube=(p,r,tint,kind,n=8,m=p.length*4)=>put(drawn(p.map(q=>q.length>3?q:[...q,r])),n,m,tint,0,kind),up=open?-1:1,Y=open?.02:.66
 tube([[0,open?-.03:.03,0],[0,.4,0],[0,open?.66:.69,0]],.0075,open?0x8a8f98:0x6a6f78,METAL,8,2)
 if(open){
  const S=(u,t)=>{const a=u*tau,s=sin(a*4)**2,v=t*(1-.075*s*t),r=.5*v*(1-.05*s);return [sin(a)*r,.65-.235*(1-cos(v*1.22))/.656-.012*s*sin(t*pi),cos(a)*r]}
  put(S,64,12,blend(cloth,cloth,cloth,edge),0,0,{shade:(u,t)=>1-.12*sin(u*tau*4)**2});put(off(S,-.005,1),64,8,blend(edge,cloth),0,0,{shade:()=>1.5});put(round(0,.638,0,.035,.008),12,4,edge,0)
  strip(S,ring(.93,64),.02,.003,hem,0,0,64);strip(S,ring(.985,64),.008,.005,edge,0,0,64)
  for(let i=0;i<8;i++){const u=i/8,[x,y,z]=S(u,1),[X,q,Z]=S(u,.52);strip(S,[[u,.03],[u,.5],[u,.99]],.006,.004,edge,0,0,10);put(round(x,y-.002,z,.0085),8,6,GOLD,0,METAL);tube([[0,.36,0],[X*.5,mix(.36,q,.52)-.004,Z*.5],[X,q-.008,Z]],.0026,0x9aa0a8,METAL,5,3)}
  put(turned([[.37,.009,.009],[.368,.015,.015],[.34,.014,.014],[.338,.009,.009]]),12,4,0x6a6f78,0,METAL);put(turned([[.71,.002,.002],[.705,.006,.006],[.665,.008,.008],[.66,.022,.022],[.645,.045,.045]]),12,8,(u,t)=>ink(t<.6?GOLD:edge),0,METAL)
 }else{
  // Rolled up: eight folds that wind round the stick, and a strap with a button.
  const fold=(a,t)=>.2*abs(sin(a*4+t*3))-.1,S=turned([[.6,.012,.012],[.605,.036,.036],[.58,.043,.043],[.46,.038,.038],[.28,.03,.03],[.12,.019,.019],[.06,.009,.009]],fold);put(S,48,14,blend(cloth,cloth,edge),0,0,{shade:(u,t)=>.78+1.5*(fold(u*tau,t)+.1)})
  const T=turned([[.6,.044,.044],[.33,.036,.036],[.06,.012,.012]]);line(S,.05,.008,.004,hem,0,0,48);put(piece(T,0,1,.3,.38,.007,0,1e-9),24,4,edge,0);put(round(0,.42,.049,.011,.011,.006),10,6,GOLD,0,METAL)
  tube([[0,.07,0,.009],[0,.05,0,.0085],[0,.012,0,.006],[0,0,0,.002]],0,GOLD,METAL,8,6)
 }
 yield
 const at=(x,y,z=0)=>[x,Y+up*y,z]
 if(duck){
  // Its neck bends the way the crook of the others does.
  const [X,H]=open?[.088,-.062]:[.022,.835],hy=open?Y+H:H,neck=open?[[0,.06,0,.0085],[0,.0,0,.013],[.004,-.055,0,.0155],[.036,-.095,0,.0165],[.074,-.08,0,.018],[.086,-.05,0,.02]]:[[0,.62,0,.0085],[0,.67,0,.0135],[-.004,.72,0,.0165],[.004,.77,0,.018],[.018,.81,0,.02]],YOLK=blend(0xffdf62,0xf7bb2a)
  put(drawn(neck),12,18,YOLK,0,HAIR,{lift:2});const head=round(X,hy,0,.046,.042,.04,1,(x,y,z)=>[x*(1+.06*y),y,z]);put(head,20,14,YOLK,0,HAIR,{lift:2})
  for(const [y,k,c] of [[-.004,1,0xf08a24],[-.014,.86,0xd96c18]])put(drawn([[X+.03,hy+y,0,.02*k,.011],[X+.058,hy+y-.003,0,.0235*k,.007],[X+.084,hy+y+.002,0,.02*k,.0055],[X+.09,hy+y+.003,0,.004,.002]],[0,1,0]),12,8,c,0,LEATHER)
  for(const q of sides){put(round(X+.02,hy+.014,q*.032,.0085,.0105,.0065),10,8,0x1c1a20,0,LEATHER);put(round(X+.025,hy+.019,q*.0375,.0028),6,4,0xffffff,0,GLOW)}
  for(const [a,l] of [[-.5,.03],[0,.04],[.5,.028]])tube([[X-.012,hy+.034,0,.008],[X-.02+a*.02,hy+.034+l*.7,0,.007],[X-.034+a*.03,hy+.036+l,0,.002]],0,0xffe88a,HAIR,6)
  put(turned(open?[[.075,.01,.01],[.074,.016,.016],[.056,.016,.016],[.055,.01,.01]]:[[.65,.01,.01],[.649,.017,.017],[.63,.017,.017],[.629,.01,.01]]),12,4,edge,0)
  // The tag hangs on both sides, and it says 5.
  const a=open?.062:.638,z=open?.021:.05;for(const q of sides){const S=drawn([[0,a-.022,q*z,.014,.002],[0,a-.03,q*z,.031,.003],[0,a-.1,q*(z+.004),.031,.003],[0,a-.104,q*(z+.004),.029,.0015]],[0,0,q]);put(S,16,6,CREAM,0);tube([[q*.004,a+.003,q*.012],[0,a-.012,q*(z-.002)],[0,a-.03,q*(z+.003)]],.002,RED,0,5,4);strip(S,[[.08,.39],[.08,.39],[-.07,.39],[-.07,.39],[-.08,.485],[-.08,.485],[.02,.47],[.095,.53],[.04,.605],[-.085,.595]],.009,.0015,RED,0,0,40)}
 }else{
  tube([at(0,-.03),at(0,.05),at(0,.13),at(.017,.19),at(.06,.216),at(.104,.19),at(.118,.135),at(.118,.1),at(.118,.092).concat(.003)],.0135,WOOD,LEATHER,10,30);for(const y of [-.022,.0])put(turned([[Y+up*y+.009,.013,.013],[Y+up*y+.008,.0172,.0172],[Y+up*y-.008,.0172,.0172],[Y+up*y-.009,.013,.013]]),12,4,GOLD,0,METAL);put(round(.118,Y+up*.098,0,.0155,.011,.0155),10,6,GOLD,0,METAL)
 }
}
// Puts one up in `parent` and gives back its figure. `size` 1 is for somebody grown up. `f.spread(on)` opens and closes it.
export function umbrella(k,parent,{colour='yellow',duck=colour==='yellow',size=duck?.62:1,open=false}={}){
 const name=on=>{const who=['umbrella',colour,duck,on].join(' ');plan[who]??=thing();wear[who]??=w=>brolly(w,cloths[colour],duck,on);return who}
 const g=new k.T.Group;parent.add(g);const f=k.embody(g,name(open));f.group.scale.setScalar(size);f.spread=on=>f.change(name(on));return f
}

// ── Slugs ──────────────────────────────────────────────────────────
// One that lies along `way`, seven points from the tail to the nose, with its back towards `up`. The two stalks are bones, so that the eyes can look about.
function slug({put,strip,badge,B},way,up,G,[tint,pale,dark]=[0xe08a3c,0xf6d49a,0x8a4420]){
 const wide=[[.004,.003],[.023,.017],[.033,.028],[.032,.029],[.026,.026],[.021,.021],[.004,.004]],S=drawn(way.map((p,i)=>[...p,...wide[i]]),up),[a,c]=[tint,pale].map(ink),[hx,hy,hz]=way[5]
 put(S,16,16,u=>a.map((v,i)=>mix(v,c[i],ramp(.32,.45,abs(u<.5?u:1-u)))),G,SKIN);put(drawn([1.1,2,3,3.4].map((t,i)=>[...plus(through(way,t/6),up,.8*[.013,.021,.021,.014][i]),...[[.012,.006],[.028,.017],[.028,.018],[.01,.008]][i]]),up),14,9,blend(dark,tint),G,SKIN)
 for(let i=0;i<9;i++)badge(S,.02+.13*((i*.618)%1)*(i%2?1:-1),.12+i*.05,()=>.0045+.002*(i%3),8,.003,dark,G)
 strip(S,each(7,i=>[-.12+.24*i/6,.9-.02*cos((i-3)*.9)]),.0025,.002,0x7a3a1c,G,0,8)
 for(const q of sides){const k=B(q<0?'eyeR':'eyeL'),x=hx+q*.012,y=hy+.004,z=hz+.004;put(drawn([[x,y,z-.008,.0065],[x+q*.007,y+.028,z-.002,.0048],[x+q*.01,y+.045,z+.004,.0045]]),8,6,tint,(_,Y)=>[G,k,ramp(y+.002,y+.02,Y)],SKIN);put(round(x+q*.0105,y+.05,z+.005,.0105),10,8,0xfffaf0,k);put(round(x+q*.011,y+.051,z+.0125,.0055),8,6,0x2a1a14,k)
  put(drawn([[hx+q*.007,y-.004,z+.012,.003],[hx+q*.012,y-.012,z+.022,.0025],[hx+q*.013,y-.014,z+.025,.001]]),5,3,tint,G,SKIN)}
}

// ── Who wears what ─────────────────────────────────────────────────
Object.assign(wear,{
 // A moss green oilskin with a collar of cabbage leaves, a sou'wester with peas on it, two red plaits, and Gerald.
 *tilda(w){
  const {b,B,put,strip,badge,CHEST,HIP,HEAD,HY,trunk,j}=w,MOSS=0x7f9a45,DEEP=0x4d672b,LIME=0xd3e08e,LEAF=0xa7bd58,MUSTARD=0xe3ab3e,CLAY=0xc9603c,ROOT=0xd9486a,SOLE=0xf0d9b0,sway=w.sway(1),n=b.neck,m=b.waist
  // Rubber boots with a pale sole, and thick socks that look out of them.
  w.legs(0x6a5642,.068,.056,.2);w.boots({top:.25,tint:CLAY,low:0x9c432b,dark:SOLE,laces:0,fold:0,strap:0,cap:0,wide:1.26})
  w.sided((q,s)=>{const x=q*b.legs*1.05,shin=B('shin'+s),S=turned([[.25,.07,.076,0,x],[.262,.08,.086,0,x],[.25,.084,.09,0,x],[.226,.083,.089,0,x],[.218,.07,.076,0,x]]),rib=a=>.035*sin(a*13),K=turned([[.325,.055,.06,0,x],[.336,.074,.08,0,x],[.318,.083,.089,0,x],[.285,.082,.088,0,x],[.255,.066,.072,0,x]],rib)
   put(S,26,6,SOLE,shin,LEATHER);put(K,40,8,CREAM,shin,0,{shade:u=>1+4*rib(u*tau)});w.line(K,.52,.012,.0025,MUSTARD,shin,0,40)
   const shoe=round(x*1.05,.05,.032,.0585,.05,.121,.8);strip(shoe,each(9,i=>[-.2+.4*i/8,.36+.05*cos((i-4)*.5)]),.008,.006,SOLE,B('foot'+s),LEATHER,14)
  })
  yield
  const S=w.torso({chest:1.14,belly:1.1});put(S,30,12,MUSTARD,trunk)
  const coat=w.coat(S,{tint:[MOSS,DEEP],open:[0,.004,.03],low:.345,out:[.258,.243],lining:MUSTARD,trim:LIME,band:DEEP,folds:.06,n:7,lift:.012})
  // Radishes along the hem, and a pumpkin on the back.
  for(let i=0;i<12;i++){const u=(i+.5)/12;badge(coat,u,.885,a=>.0165*(1-.35*max(0,-cos(a))+.55*max(0,-cos(a))**8),18,.0065,ROOT,sway);for(const q of sides)badge(coat,u+q*.008,.835,oak(.0125,q*.6),14,.0075,LEAF,sway);badge(coat,u,.945,()=>.0035,6,.009,CREAM,sway);if(i)badge(coat,i/12,.88,star(.008,2,2,.3),10,.0065,MUSTARD,sway)}
  for(const [x,c,l] of [[-.031,0xc8681e,.007],[.031,0xc8681e,.007],[-.017,0xe0832a,.0085],[.017,0xe0832a,.0085],[0,0xf2a03e,.01]])badge(coat,.5+x,.42,a=>.05/hypot(cos(a),sin(a)*1.75),22,l,c,sway)
  badge(coat,.5,.275,a=>.018*(.4+.6*abs(cos(a))),10,.012,DEEP,sway);badge(coat,.468,.27,oak(.034,.9),30,.012,LEAF,sway);strip(coat,each(15,i=>{const a=i*.52,r=.034*(1-i/17);return [.545+r*sin(a)*.62,.27-r*cos(a)*1.9]}),.005,.011,LEAF,sway,0,34)
  // The flap in front with three brass hooks.
  const o=off(S,.012);put(piece(S,0,0,0,0,.02,(u,t)=>[mix(-.03,.045,u),mix(.12,.99,t)],.05),8,12,MOSS,trunk);strip(o,[[.043,.14],[.043,.5],[.043,.98]],.005,.012,LIME,trunk,0,10)
  for(let i=0;i<3;i++){const t=.42+i*.2,s=off(S,.02);put(piece(s,-.035,.05,t-.022,t+.022,.005),8,5,DEEP,trunk,LEATHER);put(piece(s,-.018,.03,t-.013,t+.013,.011),6,5,GOLD,trunk,METAL);w.button(s,.038,t,.01,trunk)}
  for(const u of [.14,.86])w.pocket(coat,u,.2,.055,.36,MOSS,DEEP,sway)
  yield
  w.belt(turned([[m+.005,.158,.112,.012],[m-.012,.164,.118,.012],[m-.034,.166,.12,.012],[m-.05,.163,.118,.012]]),HIDE,HIP,{buckle:.034})
  // On the belt a trowel, and a bag with two carrots in it.
  {const [x,y,z]=[-.175,m-.05,-.02],T=S=>w.tipped(S,-.12,.12,[x,y,z]),f=(h,r,k=r)=>[x-.012,y+h,z,k,r];put(T(drawn([f(.085,.003),f(.08,.014),f(.03,.0125),f(-.005,.011),f(-.01,.006)])),12,10,blend(0xd49a5c,0xb06f3a),HIP);put(T(drawn([f(0,.01),f(-.02,.01),f(-.022,.006)])),12,4,GOLD,HIP,METAL);put(T(drawn([f(-.02,.005),f(-.05,.006,.012),f(-.062,.005,.03),f(-.115,.005,.031),f(-.15,.003,.002)],[1,0,0])),14,10,blend(0x8fa0a8,0xc4d0d4,0xe6eef0),HIP,METAL);put(T(drawn([f(.018,.013),f(.017,.02),f(-.012,.02),f(-.013,.013)])),14,4,DARK,HIP,LEATHER)
   const [X,Y,Z]=[.183,m-.095,-.01],R=S=>w.tipped(S,0,.1,[X,Y,Z]);for(const [a,h,k] of [[-.03,.075,.2],[.024,.065,-.25]]){const C=S=>w.tipped(R(S),k,0,[X,Y+.03,Z+a]);put(C(drawn([[X,Y+h,Z+a,.004],[X,Y+h-.004,Z+a,.016],[X,Y+h-.03,Z+a,.0165],[X,Y,Z+a,.01]])),12,8,blend(0xf28a34,0xe0701e),HIP);for(let i=0;i<5;i++){const A=i*tau/5+k;put(C(drawn([[X,Y+h-.004,Z+a,.004],[X+sin(A)*.02,Y+h+.035,Z+a+cos(A)*.02,.008,.004],[X+sin(A)*.045,Y+h+.06,Z+a+cos(A)*.045,.002]],[sin(A),.2,cos(A)])),6,5,blend(DEEP,LEAF),HIP)}}
   put(R(round(X,Y,Z,.036,.058,.064,.55,(i,j,k)=>[i*(1-.15*j),j,k*(1-.1*j)])),26,12,blend(0xd9c49a,0xbf9f6c),HIP);strip(R(round(X,Y,Z,.036,.058,.064,.55,(i,j,k)=>[i*(1-.15*j),j,k*(1-.1*j)])),ring(.3),.008,.003,HIDE,HIP,0,34);badge(R(round(X,Y,Z,.036,.058,.064,.55,(i,j,k)=>[i*(1-.15*j),j,k*(1-.1*j)])),.25,.6,oak(.022,.5),30,.003,MOSS,HIP)}
  w.sleeves(blend(MOSS,MOSS,DEEP),.058,.84);w.cuffs(DEEP,1,LIME);w.hands(0xd9a14a)
  yield
  // Leaves round the shoulders in two rows, and a third round the neck.
  const drape=(x,y)=>[CHEST,B(x<0?'armR':'armL'),.5*ramp(.08,.2,abs(x))]
  for(let i=0;i<7;i++){const a=(i+.5)/7*tau;leaf(w,a,[.07,n-.035],.155+.025*abs(sin(a)),.085,[.05,.13],blend(DEEP,MOSS,MOSS),LEAF,drape)}
  for(let i=0;i<6;i++){const a=i/6*tau;leaf(w,a,[.06,n-.012],.108,.072,[.04,.05],blend(MOSS,LEAF,LEAF),LIME,drape,2)}
  yield
  {const roll=(a,t)=>.025*sin(a*20);put(turned([[n+.05,.058,.055],[n+.062,.078,.075],[n+.044,.092,.088],[n+.004,.098,.092],[n-.02,.085,.08]],roll),54,8,MUSTARD,(x,y)=>[CHEST,HEAD,.35*ramp(n,n+.06,y)],0,{shade:(u,t)=>1+4*roll(u*tau,t)})}
  w.neck(.05);w.ears();w.scalp()
  const hat={y:.062,r:.172,tall:.135,ax:-.1,az:-.05};w.under(hat)
  // Parted behind, and drawn over to the plaits.
  for(const q of sides){for(let i=0;i<6;i++)w.lock(180-q*3,30-i*12,180-q*(66+i*3),-2-i*5,.034,{out:.03,puff:.12});w.lock(q*70,30,q*84,-26,.03,{out:.14,puff:.1});w.lock(q*56,34,q*62,-24,.018,{out:.18,puff:.08,curl:q*-.6})}
  for(const [a,e,W,c] of [[-46,6,.03,-.3],[-27,13,.034,-.3],[-7,17,.034,.2],[14,16,.034,.4],[34,10,.032,.4]])w.lock(a*.7+6,42,a+j(5),e+j(4),W,{out:.13,puff:.08,curl:c,top:1})
  yield
  // Three strands each, held by a ribbon, with a tuft that turns up.
  w.sided((q,s)=>{const bone=B(q>0?'braid':'tie0'),hold=(_,y)=>[HEAD,bone,ramp(HY-.06,HY-.16,y)],path=t=>through([[q*.132,HY-.03,-.05],[q*.172,HY-.1,.02],[q*.176,HY-.2,.105],[q*.18,HY-.3,.14],[q*.2,HY-.385,.145]],t)
   for(const o of [0,1,2])put(drawn(each(13,i=>{const t=i/12,[x,y,z]=path(t),a=t*13+o*tau/3;return [x+.017*sin(a),y,z+.013*cos(a),.021*(1-.25*t),.018*(1-.2*t)]}),[0,0,1]),9,26,blend(...b.hair,b.hair[1]),hold,HAIR,{lift:2})
   const [x,y,z]=path(1);put(drawn([[x,y+.014,z,.014],[x,y+.012,z,.024],[x,y-.012,z,.024],[x,y-.014,z,.014]]),14,4,ROOT,bone);for(const f of sides)put(drawn([[x,y,z+.02,.006,.005],[x+f*.026,y+.012,z+.026,.016,.007],[x+f*.046,y+.002,z+.022,.003,.003]],[0,0,1]),8,6,ROOT,bone)
   for(const f of [-1,0,1])put(drawn([[x,y-.008,z,.014],[x+q*.012+f*.008,y-.04,z+.004,.017,.013],[x+q*.036+f*.014,y-.07,z+.01+f*.004,.003]],[0,0,1]),8,8,blend(b.hair[1],b.hair[2]),bone,HAIR,{lift:2})
  })
  const [crown]=souwester(w,{...hat,tint:MOSS,low:DEEP,lining:MUSTARD,thread:LIME});w.line(crown,.8,.011,.004,HIDE,HEAD,LEATHER,50)
  // Peas in flower on one side of it, and on the other a form she has put away somewhere safe.
  const at=(u,t,l)=>plus(crown(u,t),facing(crown,u,t),l),pea=(a,c,k=1)=>{const p=at(...a,.012),q=at(...c,.014),m=at((a[0]+c[0])/2,(a[1]+c[1])/2,.018);put(drawn([[...p,.002],[...m,.014*k,.011],[...q,.002]],facing(crown,...a)),10,8,blend(LEAF,LIME),HEAD);for(const t of [.3,.5,.7])put(round(...plus(through([p,m,q],t),facing(crown,...a),.009),.008*k),8,6,LIME,HEAD)}
  strip(crown,[[.79,.78],[.83,.6],[.88,.55],[.93,.68],[.97,.55]],.006,.006,LEAF,HEAD,0,24);strip(crown,each(9,i=>{const a=i*.75,r=.028*(1-i/10);return [.985+r*sin(a)*.8,.5-r*cos(a)*2]}),.0045,.006,LEAF,HEAD,0,22)
  for(const [u,t,r,a] of [[.81,.66,.034,-.9],[.865,.46,.032,.2],[.915,.72,.03,1.6]])badge(crown,u,t,oak(r,a),26,.009,blend(LIME,LEAF),HEAD);pea([.83,.7],[.875,.88]);pea([.905,.48],[.945,.38],.85)
  {const q=at(.855,.62,.013),f=facing(crown,.855,.62),F=(a,r)=>x=>{const k=cos(x-a);return k>0?r*(.35+.65*k**.5):r*.2};for(let i=0;i<5;i++)badge(off(crown,.012),.855,.62,F(i/5*tau,.026),16,.003+.001*i,0xfff6ee,HEAD);put(round(...plus(q,f,.006),.009),8,6,0xffd45e,HEAD)}
  {const P=(u,t)=>at(.19+(u-.5)*.085+.012*t,.84-.36*t+.05*u,.007+.012*t);put(P,5,6,0xfff4dc,HEAD);put(off(P,-.002,1),4,4,0xe8d2a4,HEAD);for(const t of [.4,.58,.76])strip(P,[[.2,t],[t>.7?.55:.78,t]],.004,.002,0x5c7fa0,HEAD,0,3)}
  yield
  // Gerald. He is good company and holds on well.
  slug(w,[[.138,1.045,-.125],[.16,1.053,-.08],[.186,1.063,-.03],[.21,1.073,.014],[.223,1.09,.045],[.229,1.108,.066],[.232,1.112,.082]],[.2,1,0],B('gerald'))
 },
 // A sheepskin coat with the wool inside, a hat with a bobble, two mittens that are no pair, frost in the beard, and the scarf.
 *bruno(w){
  const {b,B,put,strip,badge,CHEST,HIP,HEAD,HY,trunk,j,sided}=w,HONEY=0xbf7d43,DEEP=0x8a5228,FLEECE=0xfff3dc,SEA=0x2c7276,FROST=0xeef6fb,FELT=0x8d99a6,sway=w.sway(1),n=b.neck,m=b.waist
  const fluff=(a,t)=>.045*sin(a*9+t*9)+.035*sin(a*5-t*14),woolly=(u,t)=>1+1.6*fluff(u*tau,t)
  // Felt boots with a red seam, and trousers with room in them.
  w.legs(blend(0x46536b,0x4f5d78,0x3a465c),.092,.064,.24);w.boots({top:.27,tint:FELT,low:0x66717e,dark:0x4a3a34,laces:0,fold:0,strap:0,cap:0,wide:1.36})
  sided((q,s)=>{const x=q*b.legs*1.05,shin=B('shin'+s),K=turned([[.27,.07,.076,0,x],[.29,.088,.094,0,x],[.272,.099,.105,0,x],[.235,.099,.105,0,x],[.215,.08,.086,0,x]],fluff),R=turned([[.21,.082,.09,0,x],[.13,.074,.084,-.002,x]]);put(K,36,8,FLEECE,shin,0,{shade:woolly});w.line(R,.2,.008,.002,RED,shin,0,30)
   for(let i=0;i<9;i++)strip(R,[[i/9,.42],[(i+.5)/9,.7],[(i+1)/9,.42]],.005,.002,i%2?0xf2bf4e:RED,shin,0,6)})
  put(turned([[m-.06,.17,.13,.02],[.72,.18,.14,.01],[.62,.17,.13],[.54,.1,.09],[.5,.02,.02]]),28,9,0x46536b,HIP)
  yield
  // The jumper is his own work: a row of snow stars, and dots between them.
  const S=turned([[n+.02,.066,.062],[n-.005,.12,.085],[n-.045,.166,.106],[n-.12,.187,.127,.004],[mix(n-.12,m,.5),.198,.138,.026],[m+.02,.204,.128,.04],[m-.045,.204,.126,.041]]),rib=(a,t)=>.012*sin(a*40);put(S,60,20,(u,t)=>ink(t>.8&&t<.84||t>.42&&t<.46?RED:0xf4e6c8),trunk,0,{shade:u=>1+3*rib(u*tau)})
  put(turned([[m+.0,.195,.12,.04],[m-.03,.212,.142,.036],[m-.1,.214,.146,.026],[m-.15,.207,.142,.02],[m-.16,.185,.125,.02]],a=>.03*sin(a*30)),84,8,blend(0xf4e6c8,0xf4e6c8,0xe2cfa8),HIP,0,{shade:u=>1+4*.03*sin(u*tau*30)})
  for(let i=-3;i<=3;i++){badge(S,i*.034,.55,star(.02,3,3,.2),24,.006,SEA,trunk);badge(S,(i+.5)*.034,.64,()=>.004,6,.006,RED,trunk)}
  const coat=w.coat(S,{tint:[HONEY,DEEP],open:[.055,.07,.085],low:.42,out:[.29,.265],lining:FLEECE,trim:0,lift:.026,folds:.03,n:5}),o=off(S,.026)
  put(piece(coat,.004,.996,.84,1.03,.016,0,.012),70,8,FLEECE,sway,0,{shade:woolly});w.line(coat,.815,.005,.004,STITCH,sway,0,60);w.line(coat,.79,.004,.004,STITCH,sway,0,60)
  for(const u of [.004,.996]){strip(coat,each(5,i=>[u,i/4*.86]),.036,.014,FLEECE,sway,0,18);const q=u<.5?1:-1;strip(S,each(5,i=>[q*mix(.055,.07,i/4),mix(.06,.98,i/4)]),.036,.036,FLEECE,trunk,0,14)}
  // Seams with double stitches: over the shoulders, down the back, and round a patch on the elbow.
  for(const k of [0,.018])strip(o,each(17,i=>[.1+.8*i/16,.36+.05*sin(i/16*pi)+k]),.004,.004,STITCH,trunk,0,40);for(const x of [-.006,.006]){strip(o,[[.5+x,.44],[.5+x,.98]],.004,.004,STITCH,trunk,0,8);strip(coat,[[.5+x,.0],[.5+x,.78]],.004,.004,STITCH,sway,0,10)}
  // A snow star on the back of it, sewn on in felt.
  for(let i=0;i<6;i++){const a=i/6*tau,at=(r,k=0)=>[.5+sin(a+k)*r*.066,.4-cos(a+k)*r*.27];strip(coat,[at(0),at(.45),at(.9)],.011,.006,FLEECE,sway,0,8);for(const q of sides){strip(coat,[at(.52),at(.8,q*.42)],.009,.006,FLEECE,sway,0,4);strip(coat,[at(.24),at(.42,q*.62)],.008,.006,FLEECE,sway,0,4)}badge(coat,...at(1.02),()=>.0085,10,.007,RED,sway)}badge(coat,.5,.4,()=>.013,12,.009,RED,sway)
  for(const u of [.15,.85])w.pocket(coat,u,.2,.058,.42,HONEY,DEEP,sway)
  {const K=turned([[m+.1,.226,.122,.022],[m+.05,.238,.146,.022],[m+.01,.25,.18,.012],[m-.04,.262,.204,.002]]);put(piece(K,.16,.84,0,1,.004),36,6,blend(HONEY,HONEY,DEEP),HIP);put(piece(K,.2,.8,.5,.96,.01),40,6,DEEP,HIP,LEATHER,{us:edged(34),ts:edged(5)});for(const t of [.58,.88])strip(K,each(21,i=>[.21+.58*i/20,t]),.004,.0125,STITCH,HIP,0,50);for(const u of [.22,.78])w.button(off(K,.008),u,.73,.014,HIP,0xd9a566)}
  yield
  // Wooden toggles on loops of cord.
  for(let i=0;i<3;i++){const t=.46+i*.2;for(const q of sides){const U=q*.082;strip(o,[[U,t],[U+q*.03,t+.012],[U+q*.05,t]],.007,.005,DARK,trunk,LEATHER,8);const [x,y,z]=off(S,.036)(U,t);if(q>0)put(drawn([[x-.02,y-.012,z,.005],[x-.015,y-.009,z,.0095],[x+.015,y+.009,z,.0095],[x+.02,y+.012,z,.005]],[0,0,1]),10,8,0xd9a566,trunk);else badge(off(S,.04),U,t,()=>.011,10,.004,DARK,trunk,LEATHER)}}
  w.sleeves(blend(HONEY,HONEY,DEEP),.072,.84,.7);sided((q,s)=>{const f=(t,r)=>[...w.along(s,t),r],F=B('fore'+s),H=B('hand'+s),[x,y,z]=at3(w,s),c=q<0?RED:SEA,C=q<0?0x8f2a22:0x1d5054;put(drawn([f(.7,.062),f(.715,.084),f(.86,.088),f(.98,.083),f(1.0,.056)],[0,0,1],fluff),36,8,FLEECE,F,0,{shade:woolly})
   // The mittens.
   put(drawn([f(.94,.044),f(.97,.052),f(1.06,.05),f(1.1,.044)],[0,0,1],a=>.05*sin(a*12)),34,6,C,H);const M=round(x-q*.004,y-.056,z+.006,.036,.062,.05,.88);put(M,20,14,blend(c,c,C),H);put(drawn([[x-q*.006,y-.02,z+.036,.016],[x-q*.012,y-.045,z+.058,.019],[x-q*.016,y-.07,z+.064,.016],[x-q*.017,y-.082,z+.062,.004]]),10,8,c,H);badge(M,q*.25,.52,star(.026,3,3,.2),30,.003,CREAM,H);w.line(M,.24,.006,.002,CREAM,H,0,26)})
  yield
  // The collar: wool, turned out.
  put(turned([[n+.03,.07,.068,-.012],[n+.03,.12,.12,-.02],[n+.0,.17,.16,-.026],[n-.05,.196,.176,-.026],[n-.092,.19,.158,-.02],[n-.1,.16,.13,-.01]],(a,t)=>fluff(a,t)-.2*bell(a>pi?(a-tau)/.7:a/.7)*ramp(.3,.8,t)),64,14,FLEECE,(x,y)=>[CHEST,B(x<0?'armR':'armL'),.3*ramp(.1,.2,abs(x))],0,{shade:woolly})
  // The scarf goes round almost three times. One end is in front. The other goes over the shoulder and down behind until there is no more down.
  const bands=(k,o=0)=>(u,t)=>YARN[(t*k+o|0)%8],knit=k=>(u,t)=>.9+.16*abs(cos(u*tau*3+t*k)),coil=each(34,i=>{const t=i/33,a=2.4+t*tau*2.65,r=.112+.04*t+.008*sin(t*9);return [sin(a)*r*1.08,n+.075-.1*t+.01*sin(a*1.5)-.045*max(0,cos(a)),cos(a)*r-.012,.026,.036]})
  put(drawn(coil,[0,1,0]),12,96,bands(21),(x,y)=>[CHEST,HEAD,.25*ramp(n,n+.08,y)],0,{shade:knit(90)})
  const fall=drawn([[-.075,n-.03,.135,.03,.016],[-.105,n-.09,.188,.046,.014],[-.108,m+.1,.205,.052,.013],[-.112,m-.06,.215,.054,.013],[-.118,.62,.245,.055,.012],[-.122,.44,.275,.056,.012]],[0,0,1]);put(fall,16,78,bands(15,3),(x,y,z)=>y>m?trunk(x,y):sway(x,y,z),0,{shade:knit(60)})
  const down=[[.06,n+.03,-.12,.03,.018],[.12,n-.02,-.175,.046,.016],[.14,.95,-.2,.052,.014],[.15,.72,-.225,.055,.013],[.165,.48,-.245,.056,.013],[.175,.25,-.262,.057,.013],[.18,.08,-.3,.057,.012],[.18,.022,-.4,.057,.011],[.165,.02,-.52,.057,.011],[.13,.02,-.64,.057,.011]],list=['chest','tail0','tail1','tail2','tail3'].map(B),along=(x,y,z,u,t)=>{const k=[0,.13,.44,.66,.76],i=max(0,k.findLastIndex(v=>t>=v)),c=min(4,i+1);return [list[i],list[c],c===i?0:ramp(k[c]-.09,k[c],t)]}
  put(drawn(down,[0,.35,-1]),16,130,bands(26,5),along,0,{shade:knit(100)})
  for(let i=0;i<9;i++){const X=(i/8-.5)*.1;put(drawn([[-.122+X,.445,.275,.0055],[-.122+X+j(.004),.42,.279,.0065],[-.122+X+j(.012),.385,.28,.002]]),6,4,[RED,CREAM,SEA][i%3],sway);put(drawn([[.13+X*.96,.02,-.638,.0055],[.128+X,.018,-.665,.0065],[.12+X+j(.014),.01,-.7,.002]],[0,1,0]),6,4,[RED,CREAM,SEA][i%3],list[4])}
  yield
  w.neck(.06);w.ears();w.scalp()
  const hat={y:.062,r:.174,tall:.15,ax:-.13,az:.07};w.under(hat)
  for(let i=0;i<9;i++)w.lock(180+(i-4)*24+j(8),24,180+(i-4)*26+j(12),-30+j(12),.036,{out:.14+j(.1),puff:.1});for(const q of sides){w.lock(q*68,28,q*76,-18,.028,{out:.14,puff:.08});w.lock(q*86,26,q*92,-30,.034,{out:.18,puff:.1})}
  for(const [a,e,W,c] of [[-34,15,.03,-.3],[-12,18,.03,-.2],[12,16,.032,.3]])w.lock(a*.7+8,42,a,e,W,{out:.12,puff:.06,curl:c,top:1})
  // The beard comes down over the scarf in three layers, white where his breath has frozen, and leaves room for a smile.
  const [L,M,H]=b.hair,ice=blend(L,M,M,M,H,H,0xa89c92,FROST),[,h,d]=b.head
  for(const [N,wide,e,rise,long,W] of [[11,84,-44,26,1.95,.033],[8,62,-43,12,1.7,.034],[6,42,-46,2,1.42,.031]])for(let i=0;i<N;i++){const k=(i/(N-1)-.5)*2,A=k*wide*pi/180,p=w.spot(k*wide,e+rise*k*k,1.03),R=d*(1.24-.12*k*k),q=[sin(A*.72)*R+j(.012),HY-h*long*(1-.36*k*k)+j(.02),cos(A*.72)*R]
   put(drawn([[...p,W*.55,W*.3],[(p[0]*.6+q[0]*.4)*1.13,mix(p[1],q[1],.36),(p[2]*.6+q[2]*.4)*1.13,W,W*.6],[(p[0]*.2+q[0]*.8)*1.07,mix(p[1],q[1],.74),(p[2]*.2+q[2]*.8)*1.06,W*.8,W*.5],[...q,W*.08,W*.08]],[sin(A),.1,cos(A)]),10,11,N>7?ice:blend(L,M,M,H,0x9a8878),HEAD,HAIR,{lift:2})}
  for(const q of sides)w.lock(q*78,4,q*74,-36,.027,{out:.12,puff:.06,thick:.5,tint:blend(L,M)});for(const q of sides)for(const i of [0,1,2])put(drawn([[q*.004,HY-h*(.37+.03*i),d*1.05,.007,.006],[q*(.03-.002*i),HY-h*(.36+.055*i),d*(1.1-.012*i),.0125,.011],[q*(.062-.008*i),HY-h*(.47+.055*i),d*(1.03-.01*i),.0125,.011],[q*(.084-.012*i),HY-h*(.7+.03*i),d*.95,.003,.003]],[q*.4,0,1]),9,10,ice,HEAD,HAIR,{lift:2});put(round(0,HY-h*.2,d*1.06,.022,.0185,.02,.95),14,10,blend(0xb57350,0xc4704e),HEAD,SKIN)
  yield
  const knots=(a,t)=>.018*sin(a*26)+.01*sin(t*70),lean=S=>w.tipped(S,hat.ax,hat.az),Y=HY+hat.y,crown=lean(turned([[Y+.205,.01,.01,-.03],[Y+.198,.07,.07,-.028],[Y+.16,.13,.13,-.02],[Y+.09,.17,.17,-.012],[Y+.03,.182,.182,-.006],[Y-.01,.176,.176]],knots)),brim=lean(turned([[Y+.05,.176,.176],[Y+.056,.196,.196],[Y+.03,.205,.205],[Y-.012,.202,.202],[Y-.03,.19,.19],[Y-.026,.17,.17]],a=>.03*sin(a*24)))
  put(crown,72,30,(u,t)=>{const z=((u*24)%1+1)%1,v=t*30|0;return ink(t<.34?SEA:t<.4?CREAM:t<.62?abs(z-.5)*8>abs(v-15)?0xf2bf4e:RED:t<.68?CREAM:SEA)},HEAD,0,{shade:(u,t)=>1+5*knots(u*tau,t)});put(brim,72,10,RED,HEAD,0,{shade:u=>1+3*.03*sin(u*tau*24)})
  {const [x,y,z]=crown(0,0);for(let i=0;i<34;i++){const a=i*2.4,e=1-i/17,o=sqrt(1-e*e),d=[sin(a)*o,e,cos(a)*o],l=.062+j(.014),c=[x-.008,y+.042,z-.004];put(drawn([[...plus(c,d,.02),.021],[...plus(c,d,l*.8),.018],[...plus(c,d,l*1.12),.002]],[d[1],-d[0],.1]),6,4,[FLEECE,0xf2bf4e,FLEECE,RED,FLEECE,SEA][i%6],HEAD)}}
  // Snow has settled where he keeps still.
  for(const [u,t,r] of [[.2,.13,.03],[.27,.2,.022],[.78,.12,.034],[.7,.18,.02]])badge(o,u,t,a=>r*(1+.2*sin(a*3)+.16*sin(a*5+1)),18,.006,0xffffff,trunk)
 },
 // A striped jumper under three turns of rope, an old signal flag for a cape, goggles, and hair that the wind has combed since the Thursday.
 // In `calm` air all of it hangs down.
 *signe(w,calm){
  const {b,B,put,strip,CHEST,HIP,HEAD,HY,trunk,j,sided,rough}=w,SEA=0x2f6394,FOAM=0xfff4dd,CORAL=0xe0523c,SLATE=0x55617a,sway=w.sway(1),n=b.neck,m=b.waist,twist=(u,t)=>1-.24*max(0,sin(t*150+u*tau))
  // Laced boots, socks with a stripe, and trousers that fill with wind.
  w.boots({top:.31,tint:0x9a6238,low:0x6f4325,dark:0x52301c,fold:0,laces:5,wide:.94});sided((q,s)=>{
   const x=q*b.legs*1.05,rib=a=>.03*sin(a*13),K=turned([[.375,.045,.05,0,x],[.383,.052,.057,0,x],[.352,.058,.063,0,x],[.32,.063,.068,0,x],[.296,.05,.056,0,x]],rib),v=calm?0:1,puff=(a,t)=>v*.13*bell((t-.62)/.28)*(sin(a)+.35*sin(a*3+t*7))+.03*sin(a*7)*ramp(.5,1,t);stripy(w,K,34,4,[FOAM,CORAL],B('shin'+s))
   const T=drawn([[q*.05,.79,0,.064,.072],[q*.06,.68,0,.07,.076],[x*1.02+.012*v,.57,0,.078,.082],[x*1.04+.02*v,.46,.0,.078,.08],[x*1.04+.006*v,.385,.002,.062,.067],[x*1.04,.372,.002,.056,.061]],[0,0,1],puff),leg=(_,y)=>y<.5?[B('leg'+s),B('shin'+s),.75*ramp(.47,.37,y)]:[HIP,B('leg'+s),ramp(.77,.64,y)]
   put(T,28,16,blend(SLATE,0x66738f,SLATE),leg,0,{shade:(u,t)=>1+1.4*puff(u*tau,t)});w.line(T,.83,.02,.004,0x3f495e,leg,0,26)
  })
  yield
  // The jumper: a roll at the neck, ribs at the hem, and long enough to sit on.
  const S=w.torso({chest:1.06,belly:.92}),crease=w.creased;stripy(w,S,38,9,[FOAM,SEA],trunk,crease)
  const lee=a=>calm?0:(.5+.5*sin(a))**2,blown=(a,t)=>t*t*(.2*lee(a)+(calm?0:.035*sin(a*4+t*5))),[cut,falls]=w.flared([m-.035,.108,.088],[.7,.146,.136],{folds:.05,n:6}),H=(u,t)=>{const [x,y,z]=cut()(u,t),k=1+blown(u*tau,t);return [x*k,y+.075*t*t*lee(u*tau),z*k]},hang=calm?HIP:(x,y)=>[HIP,B('hem0'),.7*ramp(0,.16,x)*ramp(m,.72,y)]
  stripy(w,H,46,6,[SEA,FOAM],hang,falls);put(off(H,-.005,1),34,5,0xe2cfa6,hang);{const rib=a=>.018*sin(a*34),R=(u,t)=>{const q=H(u,.9+.14*t),f=facing(H,u,.9);return plus(q,f,.006*sin(t*pi)+.004+.2*rib(u*tau))};put(R,80,6,FOAM,hang,0,{shade:u=>1+5*rib(u*tau)});put(off(R,-.012,1),40,3,0xe2cfa6,hang)}
  w.sleeves(striped(7,[SEA,FOAM].map(ink),rough),.045,.88,1.2,{ts:steps(7,rough)});sided((q,s)=>{const f=(t,r)=>[...w.along(s,t),r],F=B('fore'+s),rib=a=>.03*sin(a*15);put(drawn([f(.8,.036),f(.82,.047),f(.94,.043),f(1.03,.04),f(1.04,.03)],[0,0,1],rib),40,8,FOAM,F,0,{shade:u=>1+3*rib(u*tau)})});w.hands(0x9a6238,1,1)
  yield
  {const roll=(a,t)=>.025*sin(a*20);put(turned([[n+.055,.054,.052],[n+.07,.073,.07],[n+.05,.088,.085],[n+.004,.095,.09],[n-.022,.08,.075]],roll),58,9,SEA,(x,y)=>[CHEST,HEAD,.35*ramp(n,n+.07,y)],0,{shade:(u,t)=>1+4*roll(u*tau,t)})}
  // The rope: three turns and a knot, and a snap hook. What is left over is blown away with the rest.
  if(calm!==2){
   for(let i=0;i<3;i++)put(drawn(each(21,k=>{const a=k/20*tau,q=turned([[m+.05,.122,.1],[m-.05,.122,.1]])(k/20,0);return [q[0],m-.03+.022*i+.006*sin(a*2+i*2),q[2],.0115]}),[0,1,0]),7,60,i%2?0xcfa765:ROPE,HIP,0,{shade:twist})
   const K=[-.045,m-.006,.112];for(const [a,r] of [[.5,.026],[2.4,.022],[-1.1,.024]])put(drawn(each(7,i=>{const c=i/6*tau;return [K[0]+cos(c)*r*cos(a)-.006*sin(a),K[1]+cos(c)*r*sin(a),K[2]+.006+sin(c)*.017,.0105]}),[0,0,1]),7,20,ROPE,HIP,0,{shade:twist})
   put(drawn(calm?[[-.03,m-.02,.12,.0105],[-.02,m-.1,.135,.0105],[-.015,m-.2,.148,.0105],[-.02,m-.28,.15,.0105]]:[[-.03,m-.02,.12,.0105],[.05,m-.05,.15,.0105],[.15,m-.03,.15,.0105],[.25,m-.06,.12,.0105],[.35,m-.03,.1,.0105]]),7,30,ROPE,calm?sway:B('line'),0,{shade:twist})
   {const [x,y,z]=calm?[-.02,m-.3,.15]:[.375,m-.03,.095],l=calm?sway:B('line');put(round(x,y,z,.014),8,6,CORAL,l);const X=.075,Y=m-.028,Z=.118;put((u,t)=>{const a=t*tau,c=u*tau;return [X+(.017+.0045*cos(c))*sin(a),Y-.02+(.027+.0045*cos(c))*cos(a),Z+.0045*sin(c)]},7,18,GOLD,HIP,METAL)}
  }
  // Flags she may need, rolled up, in a case on her back.
  {const C=[-.1,.98,-.135],T=S=>w.tipped(S,-.12,-.42,C),f=(h,r)=>[C[0],C[1]+h,C[2],r];for(const [x,z,h,c] of [[-.016,0,.2,CORAL],[.016,.008,.17,0xf2c14e],[.002,-.018,.23,SEA]]){put(T(drawn([[C[0]+x,C[1],C[2]+z,.005],[C[0]+x,C[1]+h+.03,C[2]+z,.005],[C[0]+x,C[1]+h+.034,C[2]+z,.001]])),7,4,0xd9b27a,CHEST);put(T(drawn([[C[0]+x,C[1],C[2]+z,.014],[C[0]+x,C[1]+h-.03,C[2]+z,.015],[C[0]+x,C[1]+h,C[2]+z,.012],[C[0]+x,C[1]+h+.003,C[2]+z,.004]])),9,8,blend(FOAM,c,c),CHEST,0,{shade:(u,t)=>1-.2*max(0,sin(u*tau*2+t*9))})}
   put(T(drawn([f(.115,.028),f(.12,.036),f(.1,.038),f(-.13,.036),f(-.16,.03),f(-.165,.004)])),18,14,blend(0xa06a3c,0x7a4c2a),CHEST,LEATHER);for(const h of [.085,-.115])put(T(drawn([f(h+.012,.036),f(h+.011,.0405),f(h-.011,.0405),f(h-.012,.036)])),18,4,0x52301c,CHEST,LEATHER);strip(S,each(9,i=>[mix(.36,.88,i/8),mix(.86,.06,i/8)]),.017,.009,0x7a4c2a,trunk,LEATHER,30)}
  yield
  // The flag. In a wind it stands off her shoulders, otherwise it hangs down her back.
  const c=[CORAL,FOAM].map(ink),quarter=(u,t)=>c[(u>.5)^(t>.5)?1:0],lines=k=>rough?0:[...each(k+1,i=>i/k*.5-(i===k?.001:0)),...each(k+1,i=>.5+i/k*.5+(i?0:.001))],fly=(x,y,z,u,t)=>calm?[CHEST,B('fly0'),.12*ramp(1.05,.7,y)]:x<.18?[CHEST,B('fly0'),ramp(.0,.1,x)]:[B('fly0'),B('fly1'),ramp(.18,.34,x)]
  const F=calm?(u,t)=>{const a=(u-.5)*mix(2.7,1.5,t**.6),r=mix(.112,.2,t**.7)*(1+.05*t*cos(a*7));return [sin(a)*r*(1+.15*t),n-.005-.47*t-.03*(1-t)*abs(a),-cos(a)*(r*.72+.035)-.02*t]}:(u,t)=>{const k=1-u,e=max(0,k)**.9,v=.07*k*sin(k*8.5-t*2.2);return [-.06+.05*t+.5*e-.03*t*k,n-.005-.03*t-.3*t*(.75+.4*k)+.1*k*k-.04*k,-.085-.06*t-.17*e+v]}
  put(F,20,20,quarter,fly,0,{us:lines(9)||undefined,ts:lines(9)||undefined});put(off(F,-.006,1),20,20,(u,t)=>quarter(1-u,t),fly,0,{us:lines(9)||undefined,ts:lines(9)||undefined});for(const l of [each(9,i=>[.985,i/8]),each(9,i=>[.015,i/8]),each(9,i=>[i/8,.985])])strip(F,l,.012,.003,0xf7e3bb,fly,0,24)
  for(const q of sides)put(drawn([[q*.075,n+.005,.03,.012,.006],[q*.05,n-.022,.085,.017,.008],[q*.012,n-.04,.108,.014,.008]],[0,.4,1]),8,8,q<0?CORAL:FOAM,CHEST);put(round(0,n-.043,.112,.019,.016,.013),12,8,CORAL,CHEST);for(const q of sides)put(drawn([[q*.006,n-.05,.114,.012,.005],[q*.02+(calm?0:.03),n-.08,.12,.018,.005],[q*.026+(calm?0:.085),n-.1+(calm?-.03:.02),.115,.004,.003]],[0,0,1]),8,7,q<0?FOAM:CORAL,CHEST)
  w.neck(.043);w.ears();w.scalp(b.hair[0])
  yield
  // Hair. `blow` takes a lock round the head to the side the wind goes to, and lets it go there.
  const strands=blend(b.hair[0],b.hair[1],b.hair[1],b.hair[2]),air=(x,y)=>x<.26?[HEAD,B('hair0'),ramp(.15,.24,x)]:[B('hair0'),B('hair1'),ramp(.3,.42,x)]
  const blow=(a0,e0,a1,e1,long,wide,up=0,puff=.06)=>{const rows=each(4,i=>{const t=i/3;return [...w.spot(mix(a0,a1,t),mix(e0,e1,t),1.05+puff*sin(t*pi)+.05*t),wide*[.12,.85,1.1,1][i],wide*[.1,.4,.42,.42][i]]}),q=rows[3],o=j(6);for(let i=1;i<5;i++){const t=i/4;rows.push([q[0]+long*t*.97,q[1]+up*t+.035*sin(t*5+o)*t,q[2]-long*.24*t+.03*sin(t*4+o*2)*t,wide*[.9,.72,.45,.03][i-1],wide*[.34,.28,.2,.03][i-1]])}
   put(drawn(rows,less3(w.spot((a0+a1)/2,(e0+e1)/2,1),HY)),9,18,strands,air,HAIR,{lift:puff>.1?0:2})}
  if(calm){
   // A curtain of fine strands with a lining, and on it the locks: from the crown to the strap, and on from there.
   const fine=(a,t)=>.03*sin(a*31)+.025*sin(a*13+t*4),S=(u,t)=>{const a=mix(1.3,tau-1.3,u),r=mix(1.08,1.26,t)*(1+fine(a,t)*t);return [sin(a)*b.head[0]*r,HY+.03-t*(.245+.025*sin(a*17)),cos(a)*b.head[2]*r-.012]};put(S,72,8,strands,HEAD,HAIR,{lift:2,shade:(u,t)=>1+5*fine(mix(1.3,tau-1.3,u),t)});put(off(S,-.006,1),24,3,b.hair[0],HEAD,HAIR,{lift:2})
   for(let i=0;i<13;i++)w.lock(180+(i-6)*17.5+j(6),12+j(8),180+(i-6)*17+j(12),-58+j(14),.033+j(.012),{out:.27+j(.12),puff:.05,thick:.32,drop:.075+j(.05),curl:j(.5)})
   for(let i=0;i<13;i++)w.lock(186,84,180+(i-6)*21+j(8),mix(-22,12,abs(i-6)/6)+j(12),.044,{out:.1+j(.06),puff:.09,thick:.3,top:1})
   for(const q of sides){w.lock(q*160,82,q*60,30,.055,{out:.05,puff:.12,top:1});w.lock(q*150,78,q*88,16,.055,{out:.08,puff:.1,top:1});w.lock(q*60,56,q*70,-46,.028,{out:.2,puff:.1,curl:q*.3});w.lock(q*80,50,q*88,-52,.036,{out:.28,puff:.1,top:1})}
  }else{
   for(let i=0;i<8;i++)blow(-56-i*7-j(8),mix(66,-46,i/7)+j(9),mix(-250,-262,i/7),mix(36,-40,i/7)+j(14),.24+j(.08),.048+j(.012),mix(.09,-.02,i/7),.06+j(.05))
   for(let i=0;i<8;i++)blow(-128-j(50),mix(76,-40,i/7)+j(8),-252+j(8),mix(46,-34,i/7)+j(16),.3+j(.1),.05+j(.014),mix(.13,0,i/7),.11+j(.05))
   for(let i=0;i<7;i++)blow(-70+i*8,mix(56,80,i/6),102+i*7,mix(16,52,i/6)+j(6),.27+j(.1),.044,.04+.02*i,.17)
   for(let i=0;i<4;i++)blow(86,30-i*18,104+j(8),20-i*17,.16+j(.08),.03,.03-.02*i,.08);for(let i=0;i<4;i++)w.lock(-90-i*4,6-i*13,-150-i*6,-22-i*10,.034,{out:.03,puff:.05});w.lock(-60,50,-84,-20,.026,{out:.05,puff:.07});w.lock(-70,30,-112,-30,.03,{out:.03,puff:.08})
  }
  // Over the forehead it goes the same way, in the wind and out of it.
  for(const [a,e,W,l] of [[4,20,.03,.02],[24,15,.034,.05],[44,10,.034,.08],[62,4,.032,.12]])w.lock(-46+a*.35,64+a*.12,a,e,W,{out:calm?.1:.12+l,puff:.13,curl:.5,top:1})
  w.lock(-50,56,-58,-6,.024,{out:.1,puff:.1})
  yield
  // Goggles, pushed up, on a strap that goes round behind.
  const g=calm?1.25:1.22,band=w.tipped(round(0,HY,-.006,b.head[0]*g,b.head[1]*g,b.head[2]*(g+.02)),-.42),o=each(25,i=>[i/24,.42]);strip(band,o,.03,.006,0x7a4c2a,HEAD,LEATHER,56);for(const t of [.405,.435])strip(band,o.map(([u])=>[u,t]),.003,.008,STITCH,HEAD,0,50)
  for(const q of sides){const u=q*.068,c=plus(band(u,.42),facing(band,u,.42),.022),f=facing(band,u,.42),s=[f[2],0,-f[0]].map(v=>v/hypot(f[0],f[2])),v=[f[1]*s[2],f[2]*s[0]-f[0]*s[2],-f[1]*s[0]],at=(a,r,h)=>c.map((x,i)=>x+(s[i]*sin(a)+v[i]*cos(a))*r+f[i]*h),torus=(R,r,h)=>(u,t)=>at(t*tau,R+r*cos(u*tau),h+r*sin(u*tau))
   put(torus(.0445,.0105,.012),9,28,GOLD,HEAD,METAL);put(torus(.047,.009,-.002),8,26,0x52301c,HEAD,LEATHER);put((u,t)=>at(u*tau,.043*sin(t*pi/2),.012+.012*cos(t*pi/2)),20,6,(u,t)=>through([0x1c5a8c,0x4aa6d6,0xb8f0ff].map(ink),.5-.5*cos(u*tau)*sin(t*pi/2)),HEAD,GLOW)
   for(const [a,R,r] of [[-.65,.024,.0085],[-.05,.027,.0045],[2.5,.027,.004]])put(round(...at(a,R,.021),r,r*.8,r*.7),8,6,0xffffff,HEAD,GLOW)}
  put(round(...plus(band(0,.42),facing(band,0,.42),.012),.013,.007,.009),10,6,GOLD,HEAD,METAL)
 },
 // The same Signe once the wind has stopped.
 *calm(w){yield* wear.signe(w,1)},
 // And once she has untied her rope.
 *free(w){yield* wear.signe(w,2)},
 // Striped like the awning of his van, with a cone on the apron that has not melted, a boater, and sunglasses. In `eyes` they hang from the apron.
 *otis(w,bare){
  const {b,B,put,strip,CHEST,HIP,HEAD,HY,trunk,j,sided,rough}=w,ROSE=0xe8798c,MILK=0xfff3e2,MINT=0xaadfc8,DEEP=0x6db79c,BERRY=0xb5324f,SAND=0xe6d2a8,WAFFLE=0xdf9c4c,lap=(x,y)=>[HIP,B('apron'),ramp(.71,.6,y)],n=b.neck,m=b.waist,hat=B('hat')
  // Canvas shoes, and trousers that are rolled up in case there is time to paddle.
  w.boots({top:.16,tint:0xfbf3e2,low:0xe3d3b4,dark:0xc58a58,trim:BERRY,laces:0,fold:0,strap:0,wide:1.14});w.legs(blend(SAND,SAND,0xd3bb88),.09,.075,.14)
  sided((q,s)=>{const x=q*b.legs*1.06,R=turned([[.165,.07,.074,0,x],[.17,.084,.089,0,x],[.14,.088,.093,0,x],[.112,.085,.09,0,x],[.108,.07,.075,0,x]],(a,t)=>.02*sin(a*4+q));put(R,24,8,0xf4e6c8,B('shin'+s));w.line(R,.45,.004,.002,0xcdb27c,B('shin'+s),0,30)})
  const H=turned([[.72,.206,.13,.045],[.62,.204,.136,.034],[.55,.182,.128,.018],[.485,.12,.1,.005],[.45,.03,.03]]);put(H,30,10,SAND,HIP);for(const u of [.39,.61]){put(piece(H,u-.05,u+.05,.3,.62,.006),8,6,SAND,HIP,0,{us:edged(5),ts:edged(4)});strip(H,[[u-.05,.33],[u,.35],[u+.05,.33]],.006,.0085,0xb99c66,HIP,0,10);w.button(H,u,.4,.007,HIP,BERRY)}
  const S=w.torso({belly:1.48,chest:1.18}),at=(u,t,h)=>plus(S(u,t),facing(S,u,t),h);awning(w,S,26,20,[ROSE,MILK],trunk,w.creased)
  yield
  // The apron: a bib on two straps that cross behind, a skirt with an edge like an awning, and a pocket for the scoop.
  const piping=(S,path,hold,k=36)=>strip(S,path,.008,.005,MILK,hold,0,k),bib=piece(S,0,0,0,0,.012,(u,t)=>[mix(-1,1,u)*mix(.1,.2,t**.7),mix(.31,.99,t)],.03);put(bib,16,14,MINT,trunk);piping(bib,[[.03,.99],[.03,.5],[.03,.05],[.5,.035],[.97,.05],[.97,.5],[.97,.99]],trunk)
  for(const q of sides)strip(S,[[.085,.35],[.1,.2],[.165,.075],[.3,.055],[.4,.2],[.5,.5],[.6,.94]].map(([u,t])=>[q*u,t]),.032,.008-.001*q,q<0?MINT:0x9ad6bc,trunk,0,40)
  const reach=(u,t)=>(u-.5)*mix(2.6,2.85,t),fall=(u,t)=>t*.045*cos(reach(u,t)*8+.5),skirt=(u,t)=>{const a=reach(u,t),k=1+fall(u,t),e=t**.8;return [sin(a)*mix(.232,.252,e)*k,m-.03-t*(.335+.02*abs(sin(a*6.3))),cos(a)*mix(.186,.22,e)*k+.012]}
  put(skirt,44,14,blend(MINT,MINT,0x93cfb6),lap,0,{shade:(u,t)=>1+2.4*fall(u,t)});put(off(skirt,-.004,1),28,5,0x8cc9b0,lap);awning(w,off((u,t)=>skirt(u,.85+.15*t),.004),18,3,[MILK,ROSE],lap,u=>1+2.4*fall(u,1));for(const t of [.845,.995])strip(skirt,each(19,i=>[.012+.976*i/18,t]),.007,.007,t>.9?ROSE:MILK,lap,0,64)
  for(const u of [.012,.988])strip(skirt,each(4,i=>[u,.02+.94*i/3]),.008,.005,MILK,lap,0,16)
  const tie=turned([[m,.23,.136,.053],[m-.012,.236,.141,.053],[m-.036,.238,.144,.051],[m-.048,.234,.14,.051]]);put(tie,44,5,blend(0x9ad6bc,0x86c7ab),HIP);bow(put,[0,m-.015,-.1],.066,.2,blend(MINT,MINT,DEEP),HIP,-1)
  put(piece(skirt,.33,.6,.13,.42,.009),12,8,MINT,lap,0,{us:edged(7),ts:edged(5)});strip(skirt,[[.335,.16],[.465,.16],[.595,.16]],.009,.013,MILK,lap,0,14)
  {const q=skirt(.41,.15),T=S=>w.tipped(S,.02,.14,q),f=(h,r)=>[q[0],q[1]+h,q[2]+.004,r];put(T(drawn([f(-.012,.009),f(.03,.01),f(.045,.0065),f(.07,.0055)])),9,10,0xc98a4e,lap,LEATHER);put(T(round(q[0],q[1]+.092,q[2]+.01,.033,.029,.027)),16,10,0xdfe6ea,lap,METAL);put(T(round(q[0],q[1]+.103,q[2]+.0115,.0315,.029,.0275,1,(x,y,z)=>[x,max(y,-.1),z])),16,12,0xf7a3b2,lap)}
  // Lemon, vanilla, pistachio.
  {const C=drawn([[...at(0,.93,.003),.002],[...at(0,.82,.014),.021,.013],[...at(0,.71,.02),.04,.019],[...at(0,.695,.016),.037,.014]],[0,0,1]);put(C,16,10,blend(WAFFLE,0xecb468),trunk);for(let i=-3;i<4;i++)for(const q of sides)strip(C,[[i*.07-q*.09,.2],[i*.05,.55],[i*.07+q*.09,.95]],.0045,.0025,0xb06a26,trunk,0,8)}
  for(const [t,r,c] of [[.665,.047,0xb4d580],[.565,.042,0xfff1c6],[.47,.036,0xffdc50]]){const [x,y,z]=at(0,t,.012),f=(h,k)=>[y+r*h,r*k,r*k*.52,z,x];put(turned([f(.95,.02),f(.86,.5),f(.5,.87),f(0,1),f(-.36,1),f(-.5,1.17),f(-.68,1.14),f(-.74,.85)],(a,t)=>.05*sin(a*7+r*99)*ramp(.55,.75,t)),30,14,c,trunk)}
  yield
  {const f=striped(12,[ROSE,MILK].map(ink),rough);w.rolled(u=>f(0,u),MILK,ROSE,{us:steps(12,rough)})}w.hands();w.neck(.058);w.ears();w.scalp(b.hair[1])
  {const L=turned([[n+.034,.062,.06],[n+.04,.074,.072],[n+.006,.1,.097],[n-.018,.106,.106],[n-.022,.09,.09]],(a,t)=>-.5*bell(a>pi?(a-tau)/.16:a/.16)*ramp(.25,1,t));put(L,48,8,MILK,CHEST);const o=[0,n-.012,.121];bow(put,o,.046,0,BERRY,CHEST);if(!rough)for(const q of sides)for(const [x,y] of [[.03,.012],[.052,.024],[.058,-.004],[.076,.01],[.04,-.012]])put(round(q*x,o[1]+y,o[2]+.0155-.09*(x-.045)**2/.045,.0042,.0042,.002),7,5,MILK,CHEST)}
  yield
  // Sandy hair that has seen a lot of salt, brows, and a nose that has seen a lot of sun.
  w.brows(blend(0xc08a48,0xd9a860),14);w.under({y:.066,r:.17,tall:.1,ax:-.07,az:.08,back:-.006})
  for(let i=0;i<11;i++)w.lock(180+(i-5)*21+j(8),6+j(6),180+(i-5)*20+j(24),-36+j(10),.034,{out:.1+j(.1),puff:.12,curl:j(2)});for(let i=0;i<11;i++)w.lock(180+(i-5)*22+j(8),28,180+(i-5)*22+j(26),-12+j(12),.037,{out:.2+j(.12),puff:.16,curl:j(2.4)})
  for(const q of sides){w.lock(q*72,20,q*78,-20,.024,{out:.03,puff:.08});w.lock(q*76,28,q*96,2,.03,{out:.22,puff:.16,curl:-q*.9});w.lock(q*92,28,q*76,-4,.03,{out:.3,puff:.16,curl:q*1.1});w.lock(q*98,18,q*112,-16,.032,{out:.26,puff:.14,curl:q*.8})}w.lock(20,38,-14,20,.026,{out:.18,puff:.17,curl:-.6});w.lock(24,38,42,18,.024,{out:.16,puff:.14,curl:.7});w.lock(8,38,14,22,.02,{out:.2,puff:.12,curl:.6})
  put(round(0,HY-b.head[1]*.2,b.head[2]*1.05,.027,.0225,.024,.95),16,12,blend(0xe8705c,0xd4493f),HEAD,SKIN)
  yield
  // The boater, woven round and round.
  const crown=straw(w,{rows:[[1,.02],[1.02,.5],[1,.93],[.94,.985],[.5,1],[-.04,1.005]],hold:hat})
  {const C=(u,t)=>crown(u-.2,t);w.band(C,.62,.965,BERRY,hat,.004);w.band(C,.73,.86,MILK,hat,.0065)}
  bow((S,a,c,t,h)=>put(w.tipped(S,0,0,[0,0,0],-1.25),a,c,t,h),[0,HY+.106,.176],.036,0,BERRY,hat)
  const [X,Y0,Z]=at(.012,.39,.026),far=b.head[2]*.96,T=S=>{const f=w.tipped(S,-.16,.16,[0,HY-.013,far]);return (u,t)=>{const q=f(u,t);return [q[0]*.8+X,(q[1]-HY)*.8+Y0,(q[2]-far)*.8+Z]}}
  glasses(w,{r:.052,tall:.04,box:.72,thick:.0062,rim:0xfff6e6,lens:[0x0a1020,0x1f2f50,0x7d95bb],kind:LEATHER,...bare&&{T,hold:CHEST,folded:1}})
 },
 *eyes(w){yield* wear.otis(w,1)},
 // The rain side: a navy cape with a silver edge of drops and a cloud on the back, a sou'wester, a grey bob, and glasses it has rained on.
 *una(w){
  const {b,B,put,strip,badge,CHEST,HEAD,trunk,j,sided}=w,INK=0x2b4272,DEEP=0x1b2c52,RAIN=0xa9cfe6,SILVER=0xd3dce6,SLATE=0x6684a0,WELLY=0x3f6f8c,sway=w.sway(1),n=b.neck,m=b.waist
  const drop=r=>a=>r*(1+1.15*max(0,1-abs(atan2(sin(a),cos(a))))**1.5)
  w.legs(0x24324e,.058,.046,.2);w.boots({top:.25,tint:WELLY,low:0x2d5570,dark:0x22405a,trim:SILVER,laces:0,fold:0,strap:0,wide:1});sided((q,s)=>w.line(turned([[.262,.05,.055,0,q*.059],[.262,.058,.063,0,q*.059],[.236,.058,.064,0,q*.059],[.236,.05,.055,0,q*.059]]),.5,.026,.002,RAIN,B('shin'+s),0,26))
  // A dress in the colour of wet slate, with folds.
  const S=w.torso();put(S,28,14,SLATE,trunk,0,{shade:w.creased});const [cut,shade]=w.flared([m-.03,.114,.095],[.29,.176,.158],{folds:.1,n:13}),D=cut();put(D,72,12,blend(SLATE,SLATE,0x4d6a88),sway,0,{shade});put(off(D,-.006,1),72,4,0x3c5674,sway);for(const t of [.86,.92])w.line(D,t,.006,.004,SILVER,sway,0,64);for(let i=0;i<6;i++)w.button(i<3?S:D,0,i<3?.42+i*.2:i*.19-.52,.0088,i<3?trunk:sway,SILVER)
  w.sleeves(blend(SLATE,SLATE,0x4d6a88),.045,.86);w.cuffs(blend(INK,DEEP),.86,SILVER,0);w.hands()
  yield
  // The cape reaches to the hip, longer behind, and meets under the clasp.
  const part=t=>.05+.5*t**1.6,turn=(u,t)=>mix(part(t),tau-part(t),u),wave=(a,t)=>ramp(.25,1,t)*(.045*cos(a*9+.3)+.02*sin(a*5)),rows=[[.072,.072],[.15,.114],[.196,.136],[.226,.156],[.246,.17],[.262,.186]]
  const cape=(u,t)=>{const a=turn(u,t),[x,z]=through(rows,t),k=1+wave(a,t);return [sin(a)*x*k,n+.018-(.4-.06*cos(a))*t**1.35,cos(a)*z*k-.012*t]}
  const drape=(x,y,z)=>z<-.02&&abs(x)<.12?[CHEST,B('cape'),ramp(n-.05,n-.25,y)*ramp(.12,.05,abs(x))]:[CHEST,B(x<0?'armR':'armL'),.62*ramp(.05,.17,abs(x))*ramp(n-.01,n-.12,y)]
  const dark=(u,t)=>1+2*wave(turn(u,t),t);put(cape,64,18,blend(INK,INK,DEEP),drape,0,{shade:dark});put(off(cape,-.005,1),44,8,RAIN,drape,0,{shade:dark})
  for(const t of [.86,.985])w.line(cape,t,.0065,.006,SILVER,drape,METAL,72);for(const u of [.006,.994])w.edge(cape,u,.04,.985,.008,.006,SILVER,drape);for(let i=0;i<21;i++)badge(cape,(i+.5)/21,.925,drop(i%2?.0068:.0095),14,.006,i%2?RAIN:SILVER,drape,i%2?0:METAL)
  // The cloud, and what comes out of it.
  for(const [u,t,r] of [[.455,.5,.027],[.5,.465,.037],[.545,.505,.028],[.52,.52,.024],[.48,.52,.024]])badge(cape,u,t,()=>r,22,.006+r*.05,0xeef4fa,drape);for(const [i,u] of [.448,.482,.516,.55].entries())for(const k of [0,1])badge(cape,u-.006*k,.595+.075*k+.03*(i%2),drop(.0085),14,.007,RAIN,drape,METAL)
  yield
  // A collar that stands up, with the clasp: a small weather glass that says wet.
  const stand=(u,t)=>{const a=mix(.42,tau-.42,u),h=t*(.05-.03*bell(min(u,1-u)/.12));return [sin(a)*(.07+.03*t),n+.006+h,cos(a)*(.068+.03*t)-.002]};put(stand,36,6,DEEP,CHEST);put(off(stand,-.005,1),36,6,INK,CHEST);strip(stand,each(17,i=>[.006+.988*i/16,.97]),.0065,.004,SILVER,CHEST,METAL,44)
  glass(w,turned([[n+.03,.06,.068],[n-.05,.12,.1]]),0,.5,CHEST,-2)
  w.neck(.045);w.ears();w.scalp(b.hair[1])
  yield
  // The bob ends at the chin, all of it, and turns in.
  const hat={y:.066,r:.166,tall:.112,front:.045,behind:.14,up:.012,down:.09,ax:-.06,tint:INK,low:DEEP,lining:RAIN,thread:0x7793bd};brows(w,.0085,0x8b9098,0xc3c8cf);w.under({y:.06,r:.166,tall:.13,ax:-.06,az:0,back:-.012})
  for(let i=0;i<17;i++){const a=62+i*14.75;w.lock(a+j(4),26,a+j(3),-50+j(4)-6*bell((a-180)/60),.036,{out:-.03+j(.02),puff:.15,thick:.42,drop:.02})}for(let i=0;i<9;i++){const a=68+i*28;w.lock(a+j(8),28,a+j(6),-30+j(8),.036,{out:.06+j(.03),puff:.17,thick:.36})}
  for(const q of sides)w.lock(q*56,34,q*62,-40,.024,{out:.0,puff:.12});w.lock(-8,38,-48,20,.028,{out:.06,puff:.1});w.lock(6,38,44,22,.026,{out:.06,puff:.1})
  yield
  const [crown,rim]=souwester(w,hat);for(let i=0;i<6;i++)strip(crown,[[i/6,.12],[i/6,.45],[i/6,.9]],.0045,.0025,0x7793bd,HEAD,0,12);for(const [u,t,r] of [[.04,.5,.0062],[.93,.62,.0075],[.13,.7,.005],[.86,.42,.005],[.99,.78,.0068],[.3,.55,.006],[.7,.6,.007],[.5,.5,.006],[.42,.72,.0075],[.58,.75,.005]]){const q=crown(u,t);put(round(q[0],q[1]-.002,q[2],r,r*1.25,r),8,6,0xd6f1ff,HEAD,GLOW)}for(const u of [.03,.955])put(round(...plus(rim(u,.5),[0,-1,0],.007),.0052,.0085,.0052,1,(x,y,z)=>[x*(1-.5*max(0,y)),y,z]),8,7,0xd6f1ff,HEAD,GLOW)
  glasses(w,{r:.0455,thick:.0034,rim:0xe3c07a,drops:[[-1.9,.62,.0062],[-.75,.74,.0045],[.9,.72,.0056],[1.75,.5,.004]]})
 },
 // The sun side: a cream jacket with a sun on the back, a yellow waistcoat, a hat of straw, and a white moustache. His weather glass says fine.
 *ivo(w){
  const {b,B,put,strip,badge,CHEST,HIP,HEAD,trunk,j,sided}=w,LINEN=0xfdf3dd,DEEP=0xe8d5ae,SUN=0xf7c233,AMBER=0xe58a2e,TAN=0xc79f6b,SKY=0x5fa9d3,THREAD=0xd39b3c,sway=w.sway(1),n=b.neck,m=b.waist
  w.legs(blend(TAN,TAN,0xab8452),.068,.063,.095);w.boots({top:.125,tint:0xfdf6e8,low:0xe9dcc2,dark:0x8f5c34,trim:SUN,laces:0,fold:0,strap:0,wide:.95});put(turned([[.71,.112,.096],[.65,.114,.096],[.59,.108,.086],[.545,.085,.066],[.52,.02,.02]]),24,10,TAN,HIP);sided((q,s)=>{const x=q*b.legs*1.06;put(turned([[.125,.058,.062,0,x],[.128,.066,.07,0,x],[.098,.068,.072,0,x],[.094,.058,.062,0,x]]),20,5,0xb98f58,B('shin'+s))})
  // The waistcoat comes to two points. Above it there is a shirt, with a tie the colour of a good day.
  const S=w.torso({chest:1.05,belly:1.04});put(S,30,16,SUN,trunk,0,{shade:w.creased});const [vest]=w.flared([m-.035,.117,.1],[m-.13,.124,.108],{tail:a=>.05*bell((min(a,tau-a)-.32)/.19)-.03,late:1,folds:0});put(vest(),40,5,blend(SUN,0xe5aa22),HIP);w.line(vest(),.95,.005,.003,THREAD,HIP,0,50)
  put(piece(S,0,0,0,0,.004,(u,t)=>[mix(-1,1,u)*mix(.1,.004,t),mix(.0,.56,t)],.03),12,8,0xffffff,trunk);for(const q of sides)strip(S,[[q*.1,.03],[q*.058,.28],[q*.006,.56]],.007,.006,THREAD,trunk,0,10)
  put(drawn([[0,n-.006,.079,.012,.008],[0,n-.024,.094,.016,.009],[0,n-.034,.098,.01,.006],[0,n-.09,.108,.017,.005],[0,n-.16,.11,.02,.004]],[0,0,1]),10,10,SKY,trunk);for(let i=0;i<4;i++)w.button(S,0,.63+i*.115,.0088,trunk)
  {const L=each(11,i=>{const k=i/10;return S(mix(.005,.13,k),.78+.13*sin(k*pi))});for(const [x,y,z] of L)put(round(x,y,z+.006,.0052,.0042,.003),6,4,GOLD,trunk,METAL)}glass(w,off(vest(),.004),.075,.3,HIP,.9)
  yield
  const C=w.coat(S,{tint:[LINEN,DEEP],open:[.085,.115,.15],low:.42,out:[.186,.166],lining:0xf7d98f,trim:THREAD,lift:.016,folds:.05,n:6});for(const u of [.17,.83])w.pocket(C,u,.2,.05,.4,LINEN,DEEP,sway)
  for(const q of sides){put(piece(S,0,0,0,0,.024,(u,t)=>[q*(mix(.085,.118,t)+(q>0?u:1-u)*(.075*(1-t)+.004)),mix(.03,.62,t)],.08),8,10,0xfffaf0,trunk);strip(S,[[q*.162,.05],[q*.163,.13],[q*.147,.3],[q*.12,.6]],.005,.026,THREAD,trunk,0,12);w.button(off(S,.016),q*.135,.8,.011,trunk,0x9a6a3c)}
  // A sunflower in the buttonhole, and the sun itself where Una has the rain.
  {const P=off(S,.027);badge(P,.128,.2,a=>.026*(.62+.38*abs(cos(a*5))),40,.002,SUN,trunk);badge(P,.128,.2,a=>.02*(.6+.4*abs(sin(a*5))),40,.0045,0xffe07a,trunk);badge(P,.128,.2,()=>.0095,12,.0075,0x6a3f1e,trunk);const B=off(S,.016);badge(B,.5,.47,a=>.036+.03*max(0,cos(a*8))**1.5,96,.003,AMBER,trunk);badge(B,.5,.47,a=>.036+.017*max(0,-cos(a*8))**1.5,96,.0045,SUN,trunk);badge(B,.5,.47,()=>.033,28,.0065,0xffd64f,trunk)}
  w.sleeves(blend(LINEN,LINEN,DEEP),.048,.86);w.cuffs(blend(0xfffaf0,LINEN),.84,THREAD);w.hands()
  yield
  // The collars, one in the other.
  {const L=(k,h)=>turned([[n+.028+h,.06*k,.058*k],[n+.034+h,.069*k,.067*k],[n+.004+h,.088*k,.086*k],[n-.02+h,.1*k,.097*k],[n-.024+h,.085*k,.083*k]],(a,t)=>-.6*bell(a>pi?(a-tau)/.2:a/.2)*ramp(.2,1,t));put(L(.98,.004),40,8,0xffffff,CHEST);put(piece(L(1.12,-.004),.1,.9,0,1,.002,0,.03),40,8,0xfffaf0,CHEST)}
  w.neck(.045);w.ears();w.scalp(b.hair[1])
  yield
  const WHITE=blend(0xd9d6d0,0xf6f4ef,0xffffff);brows(w,.0105,0xe6e2da,0xffffff);w.under({y:.05,r:.152,tall:.1,ax:-.1,az:-.05,back:-.006})
  for(let i=0;i<13;i++)w.lock(180+(i-6)*17+j(8),24,180+(i-6)*17+j(10),-36+j(8),.033,{out:.1+j(.1),puff:.13,tint:WHITE});for(const q of sides){w.lock(q*74,26,q*78,-22,.024,{out:.06,puff:.1,tint:WHITE});w.lock(q*86,28,q*92,-24,.032,{out:.18,puff:.15,tint:WHITE})}w.lock(6,38,-30,22,.024,{out:.1,puff:.12,tint:WHITE});w.lock(8,38,34,24,.022,{out:.1,puff:.12,tint:WHITE})
  // A moustache that goes up at both ends whenever he says that it will hold.
  for(const q of sides)for(let i=0;i<3;i++)put(drawn([[1,-24-i*3,.012],[13,-26-i*3.6,.0155],[26-i*2,-23-i*4,.0118],[36-i*4,-15-i*5,.0068],[40-i*5,-7-i*6,.0015]].map(([a,e,r],k)=>[...w.spot(q*a,e,1.045+.02*sin(k*.8)-.012*i),r*(1-.14*i),r*.7]),[0,0,1]),9,14,WHITE,HEAD,HAIR,{lift:2})
  yield
  const pinch=(a,t)=>-.13*(bell((a-.55)/.35)+bell((a-tau+.55)/.35))*bell((t-.42)/.17),H=straw(w,{y:.06,r:.158,tall:.115,rows:[[.86,.02],[.88,.3],[1.0,.6],[.95,.82],[.66,.95],[.2,1],[-.04,1.03]],fold:pinch,brim:.125,dip:a=>.05*cos(a)**2-.016,ax:-.1,az:-.05,tint:0xf6e2ae,low:0xcfae72}),R=(u,t)=>H(u+.3,t);w.band(R,.7,.93,AMBER,HEAD,.004);for(const t of [.7,.935])w.line(R,t,.005,.006,0xfff3d6,HEAD,0,40)
  badge(R,0,.81,a=>.022*(.62+.38*abs(cos(a*5))),40,.007,SUN,HEAD);badge(R,0,.81,()=>.0085,12,.0115,0x6a3f1e,HEAD)
 }
})

// ── Faces ──────────────────────────────────────────────────────────
looks.tilda={skin:'#f6c6a0',shade:'#b5573a',iris:['#1f3a1c','#5f9a3e','#d2f08a'],lash:'#4a2016',brow:'#a8431f',cheek:'#ee6a4c',lip:'#b0503c',w:19.5,h:19,gap:20,y:55,dots:1}
looks.bruno={skin:'#96603f',shade:'#4f2918',iris:['#1c0f08','#8a5024','#f0b866'],lash:'#1a0e08',brow:'#2e1c13',cheek:'#c0603c',lip:'#7a3426',w:17,h:15,gap:19.5,y:54,bold:1.9}
looks.signe={skin:'#f9d6bc',shade:'#c0705a',iris:['#143650','#4a9cd0','#d8f6ff'],lash:'#5e4634',brow:'#d2b880',cheek:'#f07a62',lip:'#b9544a',w:19.5,h:18.5,gap:20,y:55.5}
plan.calm=plan.free=plan.signe;looks.calm=looks.free=looks.signe
looks.una=looks.ivo={skin:'#b27a52',shade:'#7a4028',iris:['#22343f','#6f9aa6','#e4fbf6'],lash:'#3b2620',brow:'#0000',cheek:'#c8593c',lip:'#8c3f32',w:18,h:16.5,gap:20,y:54.5,old:1}
// Where his sunglasses have been for seven years he is as pale as he ever was.
looks.otis=looks.eyes={skin:'#f0a884',shade:'#b9563e',iris:['#0f4550','#3aa7a4','#c8fff0'],lash:'#6b4526',brow:'#0000',cheek:'#ee6a50',lip:'#a5403a',w:18,h:16,gap:20,y:54,old:1,under(c){c.fillStyle='#fbd6ba';c.beginPath();for(const q of sides){c.moveTo(50+q*20,40);c.ellipse(50+q*20,54,16.5,12.5,q*.08,0,tau);c.rect(50+q*20,49,q*32,5)}c.rect(42,48,16,5);c.fill()}}

// ── What each of them is known for ─────────────────────────────────
// `habits.tilda(k,figure)` puts somebody into the pose that is their own, with what belongs to it in their hands. What comes back is a function
// that ends it, `(false)`, and takes it up again, `(true)`.
// Two needles, what hangs on them, the pile it has come to, and the ball. It is measured from the feet of somebody who sits .28 lower than he stands.
plan.knitting=thing({pinR:['hip',-.08,.83,.39],pinL:['hip',.08,.83,.39]})
wear.knitting=function*({put,strip,B}){
 const band=(rows,front,n,o,many)=>put(drawn(rows.map(p=>[...p,.055,.0105]),front),14,n,(u,t)=>YARN[t*many+o&7],0,0,{shade:(u,t)=>.9+.16*abs(cos(u*tau*3+t*many*4))})
 band([[0,.85,.42],[.02,.8,.43],[.07,.755,.455],[.12,.69,.485],[.15,.56,.5],[.17,.42,.495],[.18,.29,.5]],[0,.2,1],56,0,24);for(let i=0;i<7;i++){const x=.19+.016*sin(i*2.6),y=.294+.0215*i,z=.015*sin(i*1.9),q=i%2?-1:1;band([[x,y-.004,.635-q*.13+z],[x+.004,y+.003,.635+z],[x,y,.635+q*.13+z],[x,y+.011,.635+q*.142+z]],[0,1,0],16,i*3,9)}
 for(const q of sides){const k=B(q<0?'pinR':'pinL');put(drawn([[q*.13,.785,.365,.003],[q*.128,.786,.366,.0058],[-q*.06,.875,.435,.0052],[-q*.1,.893,.45,.001]],[0,1,0]),8,8,0xe0b47a,k);put(round(q*.133,.783,.363,.0125),10,8,RED,k)}
 const [x,y,z]=[-.27,.345,.42],ball=round(x,y,z,.066);put(ball,18,12,0xf2bf4e,0);for(let i=0;i<6;i++)strip(ball,each(17,k=>{const a=k/16*tau;return [i/6+.09*sin(a),.5+.42*cos(a+i)]}),.008,.004,i%2?0xf7d27c:0xdca53a,0,0,30);put(drawn([[x+.03,y+.05,z+.02,.0035],[-.2,.5,.53,.0035],[-.1,.71,.53,.0035],[-.05,.85,.44,.0035]]),6,16,0xf2bf4e,0)
}
// A deckchair: canvas that hangs between two rails, on two frames that cross, and a strut that keeps them from closing.
plan.deckchair=thing()
wear.deckchair=function*(w){
 const {put}=w,BEECH=blend(0xe2b578,0xc99455),bar=(a,b,r=.016,d=.022)=>put(drawn([[...a,r*.5,d*.5],[...a.map((v,i)=>mix(v,b[i],.01)),r,d],[...a.map((v,i)=>mix(v,b[i],.99)),r,d],[...b,r*.5,d*.5]],[0,1,.01]),8,8,BEECH,0,LEATHER)
 const line=[[.86,-.7],[.7,-.6],[.53,-.45],[.36,-.3],[.19,-.18],[.105,-.06],[.115,.07],[.215,.215]],S=(u,t)=>{const [y,z]=through(line,t),k=(u-.5)*2;return [k*.262,y+.018*k*k*sin(t*pi),z]}
 awning(w,S,11,18,[0x2f7f8c,0xfff3e2],0,(u,t)=>1-.12*sin(t*pi));awning(w,off(S,-.004,1),11,18,[0x2f7f8c,0xfff3e2],0,()=>.9)
 for(const q of sides){bar([q*.285,.89,-.725],[q*.285,.0,.25]);bar([q*.31,.235,.235],[q*.31,.0,-.44]);bar([q*.3,.5,-.36],[q*.325,.04,-.4],.012,.014)}
 for(const [y,z,x] of [[.867,-.71,.31],[.22,.225,.335],[.04,.21,.3],[.04,-.4,.335]])put(drawn([[-x,y,z,.008],[-x+.004,y,z,.0155],[x-.004,y,z,.0155],[x,y,z,.008]],[0,0,1]),9,6,BEECH,0,LEATHER)
}
// Something long that can be laid through any points: a rope, or a scarf that is long enough for everybody.
const LINKS=26,linked=(x,y,z,u,t)=>{const a=t*(LINKS-1),i=min(LINKS-2,a|0);return [i+1,i+2,a-i]}
plan.rope=plan.wrap=thing(Object.fromEntries(each(LINKS,i=>['l'+i,['hip',i/(LINKS-1),0,0]])))
wear.rope=function*({put}){put(drawn([[0,0,0,.0115],[1,0,0,.0115]]),7,LINKS*5,ROPE,linked,0,{shade:(u,t)=>1-.24*max(0,sin(t*560+u*tau))})}
wear.wrap=function*({put,rough}){put(drawn([[0,0,0,.056,.012],[1,0,0,.056,.012]]),14,0,striped(56,YARN,rough),linked,0,{ts:steps(56,rough),shade:(u,t)=>.9+.16*abs(cos(u*tau*3+t*400))})}
// `line(k,parent).through(points)` lays it, as often as it is asked to. With `scarf` it is Bruno's, wide and striped, standing on its edge.
export function line(k,parent,{scarf}={}){
 const f=k.embody(parent,scarf?'wrap':'rope')
 f.through=points=>{for(let i=0;i<LINKS;i++){const t=i/(LINKS-1),a=through(points,min(1,t+.01)),b=through(points,max(0,t-.01)),[x,y,z]=a.map((v,k)=>v-b[k]),l=f.bones['l'+i];l.position.set(...through(points,t));l.rotation.set(0,atan2(-z,x),Math.asin(y/hypot(x,y,z)))}return f}
 return f
}
// The two on the beam of the little weather house, a thumb high, turned from wood and painted. They are a bit too stiff.
plan.woodenUna=plan.woodenIvo=thing()
const wooden=(w,ivo)=>{
 const put=(S,a,c,tint,o)=>w.put((u,t)=>S(u,t).map(v=>v*.1),a,c,tint,0,LEATHER,o),pin=(a,b,r,tint)=>put(drawn([[...a,r],[...a.map((v,i)=>mix(v,b[i],.5)),r*.92],[...b.map((v,i)=>mix(a[i],v,.97)),r*.8],[...b,.002]]),9,6,tint),SKINNED=0xb27a52
 put(turned([[.05,.01,.01],[.05,.17,.17],[.03,.18,.18],[.005,.18,.18],[0,.01,.01]]),26,6,ivo?0xf2c14e:0x5f93b5)
 if(ivo){put(turned([[.3,.1,.09],[.2,.098,.085],[.06,.09,.08],[.05,.08,.07]]),20,6,0xc79f6b);put(turned([[.6,.045,.045],[.59,.1,.08],[.52,.118,.092],[.36,.12,.095],[.24,.135,.11],[.235,.1,.09]]),24,10,(u,t)=>ink(min(u,1-u)<.09&&t>.12&&t<.72?0xf6c02f:0xfdf3dd),{us:[0,.05,.088,.092,.15,.25,.4,.5,.6,.75,.85,.908,.912,.95,1]});put(piece(turned([[.55,.112,.09],[.36,.122,.097]]),-.012,.012,.05,.7,.006),4,4,0x5fa9d3)}
 else{put(turned([[.6,.05,.05],[.57,.1,.085],[.44,.155,.14],[.3,.185,.17],[.29,.15,.14]]),26,10,0x2b4272);put(turned([[.31,.13,.12],[.16,.165,.155],[.05,.18,.17],[.045,.1,.1]]),24,6,0x6684a0);for(const y of [.32,.1])put(turned([[y+.02,.1,.1],[y+.018,y>.2?.186:.182,y>.2?.172:.173],[y,y>.2?.189:.185,y>.2?.175:.176],[y-.003,.1,.1]]),26,4,0xd3dce6)}
 put(round(0,.7,0,.115,.12,.112),18,14,SKINNED);put(round(0,.685,.112,.017),8,6,0xc98a5e)
 for(const q of sides){put(round(q*.042,.715,.104,.0115,.0155,.006),8,6,0x22252c);pin([q*.115,.54,0],ivo||q<0?[q*.17,.3,.02]:[.17,.5,.16],.032,ivo?0xf6e6c4:0x2b4272)}
 if(ivo){put(round(0,.72,-.02,.124,.105,.115,1,(x,y,z)=>[x,y,min(z,.2)]),18,10,0xf4f2ec);for(const q of sides)put(drawn([[0,.655,.115,.012],[q*.04,.648,.118,.017],[q*.075,.668,.1,.004]]),7,6,0xffffff);put(turned([[.9,.01,.01],[.9,.08,.075],[.88,.095,.09],[.8,.1,.095],[.795,.19,.185],[.78,.195,.19],[.775,.05,.05]]),26,10,0xf6e2ae);put(turned([[.835,.09,.09],[.834,.102,.097],[.806,.104,.099],[.805,.09,.09]]),26,4,0xe58a2e)}
 else{put(round(0,.7,-.012,.135,.13,.128,1,(x,y,z)=>[x,max(y,-.75),z>.45?.45:z]),20,12,0xb9bfc8);for(const q of sides)put((u,t)=>{const a=t*tau,c=u*tau,r=.034+.0055*cos(c);return [q*.043+r*sin(a),.715+r*cos(a),.112+.0055*sin(c)]},6,18,GOLD);put((u,t)=>{const a=u*tau,s=min(1,t*1.6),f=.5-.5*cos(a),e=max(0,(t-.62)/.38),r=.128*sin(s*pi/2)+e*mix(.03,.11,f);return [sin(a)*r,.79+.1*cos(s*pi/2)-e*mix(-.01,.06,f),cos(a)*r-.01]},28,14,0x2b4272)
  pin([.17,.36,.17],[.17,1.26,.17],.011,0x9a6a3c);put((u,t)=>{const a=u*tau,k=1-.09*sin(a*4)**2*t,r=.36*sin(t*1.25)*k;return [.17+sin(a)*r,1.2-.24*(1-cos(t*1.35))-.02*sin(a*4)**2*t,.17+cos(a)*r]},33,8,(u)=>ink((u*8|0)&1?0xfff1d6:0xc8402c),{us:each(33,i=>i%4?i/32:i/32+(i&&i<32?.0005:0))});put((u,t)=>{const a=-u*tau,k=1-.09*sin(a*4)**2*t,r=.355*sin(t*1.25)*k;return [.17+sin(a)*r,1.195-.24*(1-cos(t*1.35))-.02*sin(a*4)**2*t,.17+cos(a)*r]},33,4,0xa8352a)}
}
wear.woodenUna=function*(w){wooden(w)};wear.woodenIvo=function*(w){wooden(w,1)}
const STRAIGHT={hip:[0,0,0],chest:[-.04,0,0],legR:[0,0,0],legL:[0,0,0],footR:[0,-.08,0],footL:[0,.08,0],armR:[.03,0,-.02],armL:[.03,0,.02],foreR:[-.05,0,0],foreL:[-.05,0,0],handR:[0,0,0],handL:[0,0,0]}
const GRIP=[-.235,1.29,.05],LIFT={armR:[-2.03,.88,-.78],foreR:[-.28,-.59,.13],handR:[-.01,-.12,.55]}
const taken=(f,rest,things,flags={})=>{const was=Object.fromEntries(Object.keys(flags).map(n=>[n,f[n]])),set=on=>{f.rest=on?rest:{};Object.assign(f,on?flags:was);for(const o of things)o.visible=on};set(true);return set}
const held=(k,f,bone,at,turn)=>{const g=new k.T.Group;f.on(bone).add(g);g.position.set(...at);g.rotation.set(...turn);return g}
export const habits={
 // An umbrella over something small at her right, about .7 to the side of her. She has nothing over herself.
 tilda(k,f){const g=held(k,f,'chest',[-.42,.68,.17],[.12,0,.42]);umbrella(k,g,{colour:'clay',size:.84,open:true});return taken(f,{armR:[-.78,-.75,-.4],foreR:[-.29,-.34,-.05],handR:[-.28,0,.32]},[g])},
 // On the step of his hut, which is .3 high and behind his heels. He knits, and it does not get any shorter.
 bruno(k,f){
  const g=new k.T.Group;f.group.add(g);g.position.y=-.28;const {bones:{pinR,pinL}}=k.embody(g,'knitting')
  f.also=(_,now)=>{if(!g.visible)return;f.bones.hip.position.y-=.28;const t=f.still?0:now*.001;pinR.rotation.set(.05*sin(t*5.1),.09*sin(t*5.1+1),.1*sin(t*5.1));pinL.rotation.set(.05*sin(t*5.1+2),.09*sin(t*5.1+3),.1*sin(t*5.1+2.4))}
  return taken(f,{chest:[.1,0,0],armR:[-.56,.47,.23],foreR:[-.61,-.31,.17],handR:[-.41,-.19,.34],armL:[-.61,.13,-.23],foreL:[-.28,.26,-.53],handL:[-.15,.08,-.43],tail0:[0,0,.06],tail1:[1.6,0,1.45],tail2:[0,0,1.45],tail3:[-3,0,0]},[g],{sits:.2,lap:1.46})
 },
 // Asleep in a deckchair that stands where he stands, with the hat over his eyes. When he `talks`, it is in his sleep.
 otis(k,f){
  const g=new k.T.Group,{also}=f;f.group.add(g);k.embody(g,'deckchair');f.also=(dt,now)=>{also(dt,now);if(g.visible)f.bones.hip.position.y-=.3}
  return taken(f,{hip:[-.55,0,0],chest:[-.25,0,0],head:[.42,.1,.14],hat:[.7,0,.05],armR:[-.24,.23,.05],foreR:[-.79,-.32,.72],handR:[.31,.05,.51],armL:[-.32,.35,-.05],foreL:[-.46,-.15,-.93],handL:[.29,-.1,-.58],legR:[-1.15,-.1,0],shinR:[1.35,0,0],footR:[.1,-.2,0],legL:[-1.2,.1,0],shinL:[1.2,0,0],footL:[.25,.25,0]},[g],{sits:0,lap:1.5,naps:true})
 },
 // Into the wind along her rope, which is made fast at `to`, measured from her feet. The wind blows to her left.
 signe(k,f,to=[-1.8,1.3,0]){
  const g=new k.T.Group;f.group.add(g);const rope=line(k,g),{bones:B,also}=f,v=new k.T.Vector3,palm=n=>f.group.worldToLocal(B[n].localToWorld(v.set(0,-.045,.012))).toArray(),knot=()=>f.group.worldToLocal(B.hip.localToWorld(v.set(-.045,.19,.125))).toArray()
  f.also=(dt,now)=>{also(dt,now);if(!g.visible)return;const t=f.still?0:now*.001,w=.02*sin(t*1.3)+.012*sin(t*3.7);B.hip.rotation.z+=w;B.hip.position.y-=.02;B.head.rotation.z-=.14;const a=knot(),l=palm('handL'),r=palm('handR'),m=i=>r.map((c,k)=>mix(c,to[k],i)-(k===1?.05*sin(i*pi)*(1-w*12):0));rope.through([a,[(a[0]+l[0])/2,(a[1]+l[1])/2-.05,(a[2]+l[2])/2+.03],l,r,m(.25),m(.5),m(.75),to])}
  return taken(f,{hip:[.04,-.2,.2],chest:[.08,-.25,.05],armR:[-.46,.73,-.56],foreR:[-.94,-.36,-.51],handR:[-.18,-.05,-.14],armL:[-.29,-.96,-.1],foreL:[-1.39,-.01,.15],handL:[-.31,-.09,.08],legL:[.06,.2,.2],shinL:[.05,0,0],footL:[-.12,.2,-.36],legR:[-.22,0,-.12],shinR:[.2,0,0],footR:[0,0,-.06]},[g])
 },
 // Very straight, as on the end of a beam. Una can have an umbrella of some `colour`: an `open` one is over herself, a closed one she holds out to whoever is in front of her.
 una(k,f,{colour,open}={}){
  if(!colour)return taken(f,STRAIGHT,[])
  const g=held(k,f,'chest',open?[-.15,.9,.2]:[-.1,.16,.4],open?[-.08,0,-.1]:[.06,0,0]);umbrella(k,g,{colour,open,duck:false});return taken(f,{...STRAIGHT,...open?{armR:[-.02,.39,-.08],foreR:[-2.03,.03,0],handR:[-.01,0,-.16]}:{armR:[-1.05,.21,.27],foreR:[-.44,-.23,.02],handR:[-.18,.04,-.19]}},[g])
 },
 ivo:(k,f)=>taken(f,STRAIGHT,[])
}

// ── Under the small yellow one ─────────────────────────────────────
// Pip's umbrella: `closed` on the back and `open` in the right hand, both to be shown and hidden, and how Pip hangs from it. While Pip is in the air `pose` takes the
// place of the walker's `move`. `lean` is 1 for a sharp turn to Pip's right and -1 for one to the left. The legs swing after it, and the free arm steers.
export function glider(f,k){
 const {bones:B}=f,closed=held(k,f,'cape',[.0,.6,-.215],[.1,0,.33]),open=held(k,f,'chest',GRIP,[0,0,0])
 umbrella(k,closed).group.rotation.y=2.1;umbrella(k,open,{open:true}).group.rotation.y=-1.2;open.visible=false
 let last=-1e4,up=0,swing=0,way=0,from
 return {closed,open,pose(lean,now){
  // Whoever jumps off gets there in a quarter of a second, from whatever they were doing.
  const dt=min(.05,(now-last)/1000),t=f.still?0:now*.001;if(now-last>250){up=0;swing=lean;way=0;from={}}last=now
  for(let i=3;i--;){way+=((lean-swing)*46-way*6)*dt/3;swing+=way*dt/3}up=f.still?1:min(1,up+dt*4)
  const late=lean-swing,wave=(i,n=.05)=>f.still?0:n*sin(t*9-i*1.1)+n*.6*sin(t*5.3-i),z=.32*swing-.1,e=up*up*(3-2*up),[x,y]=GRIP,h=f.of.bones.hip[2]
  const to={hip:[.12,-.1*swing,z],chest:[-.1,-.12*lean,.05*lean],head:[-.04,-.3*lean,-.22*swing+.08],...LIFT,armL:[-.25+.06*sin(t*1.7),0,1.75+.45*lean+.05*sin(t*2.3)],foreL:[-.25,0,.25-.2*lean],handL:[.1,0,-.2],
   legR:[.36+.07*sin(t*2.2),0,.3*late-.04],shinR:[.62-.1*sin(t*2.2),0,0],footR:[.6,0,0],legL:[.1-.07*sin(t*2.2),0,.3*late+.07],shinL:[.3+.12*sin(t*2.2),0,0],footL:[.55,0,0],
   tail0:[1.25+wave(0),0,.35-.25*swing],tail1:[-.3+wave(1,.16),0,.1-.2*swing],tail2:[.5+wave(2,.24),0,-.15],tie0:[1.05+wave(1),0,-.25-.2*swing],tie1:[-.1+wave(2,.2),0,0],cape:[.5+wave(0,.04),0,-.12*swing],braid:[.7+wave(3),0,-.2*swing],bag:[.2,0,-.12+.25*late]}
  for(const n in to){const r=B[n].rotation,a=from[n]??=[r.x,r.y,r.z];r.set(...to[n].map((v,i)=>mix(a[i],v,e)))}
  // The hand stays where it is, and the rest of Pip swings below it.
  B.hip.position.x=e*(x*.6-x*cos(z)+(y-h)*sin(z));B.hip.position.y=mix(h,y+.05-x*sin(z)-(y-h)*cos(z),e)
  open.rotation.set(-.12+.03*sin(t*2.9),0,.06*lean-.17+.03*sin(t*2.1));open.scale.setScalar(mix(.3,1,e)+.15*sin(up*pi))
 }}
}
