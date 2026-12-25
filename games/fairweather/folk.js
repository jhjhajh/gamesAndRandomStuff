// The people of Fairweather: Tilda. Those who come over from Bellweather stand in ../common/people.js, and how
// all of them are put together in ../common/figures.js.
import {plan,wear,looks,grown,ring,star,oak,HAIR,METAL,SKIN,LEATHER,GLOW,GOLD,CREAM,HIDE,DARK} from '../common/figures.js'
import {sin,cos,max,min,abs,hypot,pi,tau,bell,sides,each,through,turned,drawn,round,piece,facing,off,plus,mix,ramp,ink,blend} from '../common/sculpt.js'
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
 }else{
  tube([at(0,-.03),at(0,.05),at(0,.13),at(.017,.19),at(.06,.216),at(.104,.19),at(.118,.135),at(.118,.1),at(.118,.092).concat(.003)],.0135,WOOD,LEATHER,10,30);for(const y of [-.022,.0])put(turned([[Y+up*y+.009,.013,.013],[Y+up*y+.008,.0172,.0172],[Y+up*y-.008,.0172,.0172],[Y+up*y-.009,.013,.013]]),12,4,GOLD,0,METAL);put(round(.118,Y+up*.098,0,.0155,.011,.0155),10,6,GOLD,0,METAL)
 }
}
// Puts one up in `parent` and gives back its figure. `size` 1 is for somebody grown up. `f.spread(on)` opens and closes it.
export function umbrella(k,parent,{colour='yellow',size=1,duck=colour==='yellow',open=false}={}){
 const name=on=>{const who=['umbrella',colour,duck,on].join(' ');plan[who]??={neck:0,head:[1,1,1],bones:{hip:['',0,0,0]}};wear[who]??=w=>brolly(w,cloths[colour],duck,on);return who}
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
 }
})

// ── Faces ──────────────────────────────────────────────────────────
looks.tilda={skin:'#f6c6a0',shade:'#b5573a',iris:['#1f3a1c','#5f9a3e','#d2f08a'],lash:'#4a2016',brow:'#a8431f',cheek:'#ee6a4c',lip:'#b0503c',w:19.5,h:19,gap:20,y:55,dots:1}

// ── What each of them is known for ─────────────────────────────────
// `habits.tilda(k,figure)` puts somebody into the pose that is their own, with what belongs to it in their hands. What comes back is a function
// that ends it, `(false)`, and takes it up again, `(true)`.
const taken=(f,rest,things,flags={})=>{const was=Object.fromEntries(Object.keys(flags).map(n=>[n,f[n]])),set=on=>{f.rest=on?rest:{};Object.assign(f,on?flags:was);for(const o of things)o.visible=on};set(true);return set}
const held=(k,f,bone,at,turn)=>{const g=new k.T.Group;f.on(bone).add(g);g.position.set(...at);g.rotation.set(...turn);return g}
export const habits={
 // An umbrella over something small at her right, about .7 to the side of her. She has nothing over herself.
 tilda(k,f){const g=held(k,f,'chest',[-.42,.68,.17],[.12,0,.42]);umbrella(k,g,{colour:'clay',size:.84,open:true});return taken(f,{armR:[-.78,-.75,-.4],foreR:[-.29,-.34,-.05],handR:[-.28,0,.32]},[g])}
}
