// The animals of Fairweather: frogs, slugs, a goat, a hare, a magpie, a badger, bees, a crab that has booked a towel, and a sheep in a scarf. How they are put
// together stands in ../common/figures.js. Under the models are the movements, in the manner of ../common/acting.js. All of it comes out through folk.js.
import {plan,wear,looks,HAIR,SKIN,LEATHER,GLOW,CREAM,RED} from '../common/figures.js'
import {sin,cos,max,min,abs,hypot,atan2,pi,tau,bell,sides,each,through,turned,drawn,round,off,plus,mix,ramp,ink,blend} from '../common/sculpt.js'
import {two,bead,toes,PINK} from '../common/beasts.js'

// What Bruno knits with, one colour after the other. It is a rule of his.
const threads=[RED,0xf2bf4e,0x2c7276,CREAM,0x7a5a96,0xe27f3c,0x6b9350,0x3f70a4]
export const YARN=threads.map(ink)
// Cloth with `n` stripes round it, two colours in turn, with sharp edges between them. The rough version has two rows of corners to a stripe,
// a quarter of a stripe further on than one would think, so that all of them come out equally wide.
export const steps=(n,rough)=>rough?each(4*n+1,i=>i/4/n):[0,...each(n-1,i=>[(i+.35)/n,(i+.68)/n,(i+1)/n-.0008,(i+1)/n+.0008]).flat(),(n-.5)/n,1],striped=(n,list,rough)=>(u,t)=>list[(t*n+(rough?.25:0)|0)%list.length]
// Something that is no person. There is one version of it, with bones for what moves.
export const thing=(more,rough)=>({plain:!rough,rough,neck:0,head:[1,1,1],bones:{hip:['',0,0,0],...more}})

// ── Frogs ──────────────────────────────────────────────────────────
// On the back is a ring of eight places, the first one towards the nose and on from there as a clock goes. Those in `spots` are filled in.
plan.frog=thing({sac:['hip',0,.075,.14],...two([['eye','hip',.086,.18,.12],['leg','hip',.1,.08,-.11],['shin','leg*',.205,.075,-.005],['foot','shin*',.16,.035,-.135],['arm','hip',.1,.07,.1]])},.55)
const SKINS=[[0x5fae45,0x3c7d34,0xe9efb4],[0x3f9a78,0x24695a,0xdff0cf],[0x9cb53a,0x66801f,0xf4efb6],[0x4b9ab0,0x2b6579,0xe2efe0]]
const toad=function*({put,strip,badge,B,sided},spots,[SKIN_,DEEP,PALE]){
 const S=round(0,.1,-.01,.16,.083,.185,.9,(x,y,z)=>[x*(1-.2*max(0,z)**2),y*(y<0?.82:1),z]),up=v=>Math.sign(v)*abs(v)**1.11,on=(x,z)=>{const X=up(x/.16),Z=up((z+.01)/.185);return [atan2(X,Z)/tau,Math.asin(hypot(X,Z))/pi]},[a,b,c]=[SKIN_,DEEP,PALE].map(ink)
 put(S,40,24,(u,t)=>{const k=ramp(.63,.56,t),d=ramp(.1,.5,t)*.75;return c.map((v,i)=>mix(v,mix(a[i],b[i],d),k))},0,LEATHER)
 for(let i=0;i<8;i++){const full=spots.includes(i+1),q=on(-.098*sin(i*pi/4),.098*cos(i*pi/4)-.056);badge(S,...q,()=>full?.0365:.0105,full?24:10,.003,DEEP,0);if(full)badge(S,...q,()=>.029,24,.0055,0xf7e58c,0,GLOW)}
 yield
 // A light drop points from the nose to the place where one begins to count.
 badge(S,0,.4,a=>.0085*(1+2.6*max(0,cos(a))**5),30,.0035,PALE,0);strip(S,[[-.19,.46],[-.155,.505],[-.08,.525],[0,.52],[.08,.525],[.155,.505],[.19,.46]],.0065,.003,0x2c4a22,0,0,30);for(const q of sides)badge(S,q*.022,.4,()=>.0045,8,.003,0x2c4a22,0)
 put(round(0,.063,.17,.066,.058,.06),18,12,blend(PALE,0xfff3c4,0xf3d796),B('sac'),SKIN)
 sided((q,n)=>{
  // The ball of the eye is green behind. When it rolls down, the eye is shut.
  const x=q*.086,y=.18,z=.12,eye=B('eye'+n),at=(k,h=0)=>[x+q*.52*k,y+.4*k+h,z+.755*k];put(round(x*.98,y-.013,z-.01,.041,.041,.042),16,10,blend(SKIN_,DEEP),0,LEATHER);put(round(x,y,z,.0355),16,12,SKIN_,eye,LEATHER);put(round(...at(.008),.0322),16,12,0xf2b632,eye,LEATHER);put(round(...at(.0258),.0187,.0108,.016),12,8,0x17191c,eye,LEATHER);put(round(...at(.0385,.012),.0056),6,5,0xffffff,eye,GLOW);strip(round(x,y,z,.0355),[[q*.33,.49],[q*.365,.44],[q*.41,.42],[q*.455,.44],[q*.49,.49]],.0055,.0015,DEEP,eye,0,14)
  // The hind legs are folded, and one long foot lies beside each.
  const leg=B('leg'+n),shin=B('shin'+n),foot=B('foot'+n),arm=B('arm'+n),pad=(x,y,z,h,r=.0125)=>put(round(x,y,z,r,r*.6,r),8,6,PALE,h,LEATHER)
  put(drawn([[q*.085,.08,-.13,.03,.03],[q*.13,.085,-.1,.055,.045],[q*.185,.085,-.04,.045,.038],[q*.212,.075,.0,.024,.024],[q*.214,.07,.012,.008,.008]],[0,1,0]),14,12,blend(SKIN_,SKIN_,DEEP),leg,LEATHER);for(const [k,o] of [[.3,.02],[.62,-.01]])put(round(q*(.1+.12*k),.127-.012*k,-.12+.12*k+o,.017,.004,.012),10,5,DEEP,leg)
  put(drawn([[q*.21,.072,.004,.02],[q*.205,.062,-.05,.026],[q*.18,.045,-.11,.017],[q*.158,.034,-.14,.013]],[0,1,0]),12,9,blend(SKIN_,DEEP),shin,LEATHER)
  put(drawn([[q*.158,.032,-.14,.014],[q*.185,.018,-.085,.0165,.011],[q*.205,.012,-.035,.02,.008]],[0,1,0]),10,7,blend(DEEP,SKIN_),foot,LEATHER);for(const [X,Z] of [[.196,.022],[.236,.01],[.262,-.026]]){put(drawn([[q*.203,.012,-.04,.011,.007],[q*mix(.203,X,.6),.009,mix(-.04,Z,.6),.0065],[q*X,.008,Z,.005]],[0,1,0]),7,5,SKIN_,foot,LEATHER);pad(q*X,.008,Z,foot)}
  put(drawn([[q*.095,.08,.09,.03],[q*.135,.055,.115,.023],[q*.15,.03,.14,.0165],[q*.148,.014,.158,.014]],[0,0,1]),12,9,blend(SKIN_,SKIN_,DEEP),arm,LEATHER);for(const [X,Z] of [[.112,.186],[.142,.2],[.178,.186]]){put(drawn([[q*.148,.013,.156,.01],[q*X,.008,Z,.005]],[0,1,0]),7,4,SKIN_,arm,LEATHER);pad(q*X,.008,Z,arm,.011)}
 })
}
// A lily leaf, as it looks on a head.
plan.lily=thing()
wear.lily=function*({put,strip}){
 const S=(u,t)=>{const a=mix(.16,tau-.16,u)+pi,r=.108*t*(1+.03*cos(a*9)*t);return [sin(a)*r,.03*(1-t*t)-.01*sin(a*3)*t*t+.014*ramp(.8,1,t),cos(a)*r]}
 put(S,40,8,blend(0xa6cf5a,0x6fae3f,0x5a9a3c,0xa7603a),0,LEATHER);put(off(S,-.005,1),24,4,0x8c4a4a,0);for(let i=0;i<9;i++)strip(S,[[(i+.5)/9,.06],[(i+.5)/9,.5],[(i+.5)/9,.93]],.005,.002,0xc9e58c,0,0,8);put(drawn([[0,.03,0,.007],[.006,.055,-.004,.006],[.024,.07,-.008,.005]]),7,6,0x7fae46,0,LEATHER)
}

// ── Slugs ──────────────────────────────────────────────────────────
// One that lies along `way`, seven points from the tail to the nose, with its back towards `up`. The two stalks are bones, so that the eyes can look about.
export function slug({put,strip,badge,B},way,up,G,[tint,pale,dark]=[0xe08a3c,0xf6d49a,0x8a4420],H=G){
 const wide=[[.004,.003],[.023,.017],[.033,.028],[.032,.029],[.026,.026],[.021,.021],[.004,.004]],S=drawn(way.map((p,i)=>[...p,...wide[i]]),up),[a,c,D]=[tint,pale,dark].map(ink),[hx,hy,hz]=way[5]
 put(S,16,16,u=>a.map((v,i)=>mix(v,c[i],ramp(.27,.31,abs(u<.5?u:1-u)))),G,SKIN);put(drawn([1.1,2,3,3.4].map((t,i)=>[...plus(through(way,t/6),up,.8*[.013,.021,.021,.014][i]),...[[.012,.006],[.028,.017],[.028,.018],[.01,.008]][i]]),up),16,9,u=>c.map((v,i)=>mix(mix(v,a[i],.62),D[i],ramp(.13,.2,abs(u<.5?u:1-u)))),G,SKIN)
 for(let i=0;i<9;i++)badge(S,.02+.13*((i*.618)%1)*(i%2?1:-1),.12+i*.05,()=>.0045+.002*(i%3),8,.003,dark,G)
 strip(S,each(7,i=>[-.12+.24*i/6,.875+.022*cos((i-3)*.9)]),.0025,.002,0x7a3a1c,H,0,8)
 for(const q of sides){const k=B(q<0?'eyeR':'eyeL'),x=hx+q*.012,y=hy+.004,z=hz+.004;put(drawn([[x,y,z-.008,.0065],[x+q*.007,y+.028,z-.002,.0048],[x+q*.01,y+.045,z+.004,.0045]]),8,6,tint,(_,Y)=>[H,k,ramp(y+.002,y+.02,Y)],SKIN);put(round(x+q*.0105,y+.05,z+.005,.0105),10,8,0xfffaf0,k);put(round(x+q*.011,y+.051,z+.0125,.0055),8,6,0x2a1a14,k)
  put(drawn([[hx+q*.007,y-.004,z+.012,.003],[hx+q*.012,y-.012,z+.022,.0025],[hx+q*.013,y-.014,z+.025,.001]]),5,3,tint,H,SKIN)}
}
const crawl=(w,tints)=>{const [t,f]=[w.B('tail'),w.B('front')];slug(w,[[0,.004,-.165],[0,.017,-.12],[0,.027,-.06],[0,.029,0],[0,.026,.045],[0,.028,.076],[0,.024,.098]],[0,1,0],(x,y,z)=>z<0?[0,t,ramp(-.01,-.09,z)]:[0,f,ramp(0,.06,z)],tints,f)}
// Three with a house on their back and a number on both sides of it, for a race.
const DIGITS=[[[-.65,-.5],[-.1,-.8],[.13,-1],[.15,-.7],[.15,1]],[[-.8,-.7],[-.1,-1.05],[.75,-.6],[.1,.2],[-.8,.88],[-.7,1],[.95,.98]],[[-.8,-.8],[0,-1.05],[.7,-.55],[.05,-.13],[.05,-.02],[.85,.45],[0,1.05],[-.9,.75]]]
;[[0xe08a3c,0xf6d49a,0x8a4420],[0x8d6a9c,0xe6cfe0,0x553a66],[0x7f9152,0xe9e5b4,0x46552c]].forEach((tints,i)=>{
 const shell=[[0xf7dca0,0xd9604a,0x9c3440],[0xf3e3b8,0x4aa39a,0x23646c],[0xf6e2b2,0xe0a23a,0xa85a28]][i]
 plan['slug'+i]=plan['snail'+i]=thing({tail:['hip',0,.02,-.05],front:['hip',0,.02,.04],...two([['eye','front',.012,.032,.08]])},.5);wear['slug'+i]=function*(w){crawl(w,tints)}
 wear['snail'+i]=function*(w){
  const {put,strip}=w,S=drawn([...each(36,n=>{const k=n/35,a=2.05-15.5*(1-k),r=.056*k**1.25,p=.004+.022*k**1.15;return [0,.088+cos(a)*r,-.05+sin(a)*r,p,p*1.25]}),[0,.05,.006,.02,.024],[0,.05,.006,.002,.002]],[1,0,0]);crawl(w,tints);yield;put(S,16,90,(u,t)=>blend(...shell)(u,min(1,t*1.05)).map(v=>v*(.86+.2*sin(t*150)**2)),0,LEATHER)
  for(const q of sides){const x=q*.032,T=drawn([[x,.118,-.05,.022,.002],[x,.112,-.05,.029,.003],[x,.062,-.05,.029,.003],[x,.056,-.05,.022,.002]],[q,0,0]);put(T,16,6,CREAM,0);strip(T,DIGITS[i].map(([a,b])=>[a*.075,.5+b*.115]),.0085,.0015,0x2c3350,0,0,40)}
 }
})

// ── On the snow hill ───────────────────────────────────────────────
// Bruno has knitted something for each of them.
Object.assign(plan,{
 goat:{neck:.89,head:[.1,.135,.115],skull:{chin:.42,cheek:.02,nose:0},bones:{hip:['',0,.6,0],neck:['hip',0,.72,.22],head:['neck',0,.98,.36],jaw:['head',0,.97,.42],tail:['hip',0,.74,-.36],...two([['ear','head',.085,1.075,.33],['arm','hip',.1,.52,.19],['leg','hip',.1,.52,-.25]])}},
 hare:{neck:.29,head:[.088,.09,.088],skull:{chin:.14,cheek:.16,nose:0},bones:{hip:['',0,.1,-.04],chest:['hip',0,.2,0],head:['chest',0,.31,.045],tail:['hip',0,.09,-.13],...two([['ear','head',.034,.45,.03],['tip','ear*',.05,.555,.014],['arm','chest',.05,.2,.07],['leg','hip',.075,.09,-.01]])}},
 badger:{neck:.2,head:[.1,.092,.1],skull:{chin:.3,cheek:.05,nose:0},bones:{hip:['',0,.24,0],neck:['hip',0,.27,.17],head:['neck',0,.27,.3],tail:['hip',0,.27,-.33],...two([['ear','head',.075,.365,.25],['arm','hip',.1,.18,.15],['leg','hip',.105,.18,-.2]])}},
 magpie:{neck:.27,head:[.06,.06,.06],bones:{hip:['',0,.15,0],chest:['hip',0,.2,.04],head:['chest',0,.27,.075],beak:['head',0,.325,.14],tail:['hip',0,.18,-.13],...two([['wing','chest',.06,.23,.05],['tip','wing*',.07,.18,-.12],['leg','hip',.032,.12,.005]])}}
})
// A scarf round a neck. `lean` is 0 for a neck that stands up and 1 for one that lies, and `end` is how far its ends hang down.
const knit=k=>(u,t)=>.9+.16*abs(cos(u*tau*3+t*k)),wools=l=>l.map(i=>YARN[i])
const muffler=({put,rough},[x,y,z],rx,rz,wide,n,list,hold,lean,end,fat=.42)=>{
 const s=sin(lean*pi/2),c=cos(lean*pi/2),W=wools(list),band=(rows,front,n,many)=>put(drawn(rows,front),12,0,striped(n,W,rough),hold,0,{ts:steps(n,rough),shade:knit(many)})
 band(each(17,i=>{const a=i/16*tau;return [x+sin(a)*rx,y-s*cos(a)*rz,z+c*cos(a)*rz,wide*(1+.12*sin(a*2+1)),wide*fat]}),[0,-s,c],n,n*5)
 for(const [q,l] of [[.5,1],[-.1,.74]]){const X=x+q*wide*2,Y=y-s*rz,Z=z+c*rz+wide*.4,e=end*l;band([[X,Y+wide*.3,Z-wide*.2,wide*.6,wide*.3],[X+q*.01,Y-e*.3,Z+wide*.36,wide*.78,wide*.2],[X+q*.03,Y-e,Z+wide*.2,wide*.86,wide*.18]],[0,0,1],5,30);for(let i=0;i<5;i++)put(drawn([[X+q*.03+(i-2)*wide*.38,Y-e+.003,Z+wide*.2,wide*.13],[X+q*.03+(i-2)*wide*.44,Y-e-wide*.8,Z+wide*.2,wide*.07]],[0,0,1]),5,2,i%2?threads[list[0]]:CREAM,hold)}
}
Object.assign(wear,{
 // A goat with horns that go back in a bow, a beard, long wool on both sides, and four stockings.
 *goat(w){
  const {put,B,HEAD,HIP,HY,sided,rough,j}=w,FAWN=0xbd7a42,SNOW=0xf6e9d0,DEEP=0x5e3a22,neck=B('neck'),jaw=B('jaw'),tail=B('tail'),[f,c,d]=[FAWN,SNOW,DEEP].map(ink)
  const coat=(u,t)=>{const a=abs(u<.5?u:1-u),k=ramp(.3,.38,a+.02*sin(t*40)),l=ramp(.05,.025,a);return f.map((v,i)=>mix(mix(v,d[i],l),c[i],k))}
  put(drawn([[0,.76,.27,.05,.05],[0,.7,.25,.11,.12],[0,.63,.15,.145,.165],[0,.605,0,.165,.18],[0,.61,-.16,.165,.175],[0,.635,-.29,.135,.145],[0,.665,-.365,.06,.07],[0,.67,-.38,.01,.01]],[0,1,0]),30,20,coat,(x,y,z)=>[HIP,neck,ramp(.14,.3,z)*.5],HAIR,{lift:2})
  put(drawn([[0,1.05,.33,.07,.08],[0,.93,.315,.076,.088],[0,.8,.26,.1,.12],[0,.68,.19,.12,.12]],[0,0,-1]),22,12,coat,(x,y)=>y>.88?[neck,HEAD,ramp(.88,1,y)]:[HIP,neck,ramp(.64,.8,y)],HAIR,{lift:2})
  yield
  // The long wool, in locks.
  for(const q of sides)for(let r=0;r<2;r++)for(let i=0;i<9;i++){const z=mix(.17,-.33,(i+r*.5)/9)+j(.02),y=.62-r*.07+j(.05);put(drawn([[q*(.142+r*.012),y+.03,z,.022,.012],[q*(.172+r*.004),y-.05,z-.008+j(.02),.036,.014],[q*(.166-r*.008),y-.15+j(.03),z-.02+j(.03),.024,.01],[q*.15,y-.2+j(.04),z-.035+j(.03),.002,.002]],[q,0,0]),7,6,blend(FAWN,FAWN,r?SNOW:0xd9a56a),HIP,HAIR,{lift:2})}
  for(let i=0;i<7;i++){const a=(i-3)*.42;put(drawn([[sin(a)*.09,.84,.27+.09*cos(a),.022,.012],[sin(a)*.12,.74,.27+.115*cos(a),.03,.016],[sin(a)*.11,.62+j(.03),.25+.11*cos(a),.002,.002]],[sin(a),0,cos(a)]),7,6,blend(FAWN,SNOW,SNOW),neck,HAIR,{lift:2})}
  yield
  sided((q,n)=>{for(const [name,x,z] of [['arm',.095,.18],['leg',.1,-.26]]){
   const bone=B(name+n),k=name==='leg';put(drawn([[q*x*.9,.6,z,.07,.09],[q*x,.47,z+(k?.01:0),.05,.06],[q*x,.33,z-(k?.02:0),.036,.036],[q*x,.12,z,.032,.032],[q*x,.05,z+.004,.036,.036]],[0,0,1]),12,10,blend(FAWN,FAWN,DEEP,DEEP),bone,HAIR,{lift:2})
   const S=turned([[.4,.042,.044,z-(k?.012:0),q*x],[.405,.056,.058,z-(k?.012:0),q*x],[.36,.057,.06,z-(k?.016:0),q*x],[.24,.049,.05,z-(k?.012:0),q*x],[.13,.053,.054,z,q*x],[.1,.058,.06,z,q*x],[.098,.04,.04,z,q*x]]);put(S,16,0,striped(9,wools([5,3,2,3]),rough),bone,0,{ts:steps(9,rough),shade:(u,t)=>.88+.18*abs(cos(u*tau*6))})
   for(const o of sides)put(round(q*x+o*.017,.027,z+.01,.02,.029,.034,.85),10,7,0x3a2a26,bone,LEATHER)
  }})
  yield
  put(round(0,HY+.005,.335,.1,.132,.105),20,14,FAWN,HEAD,HAIR,{lift:2});put(drawn([[0,HY-.035,.42,.074,.07],[0,HY-.066,.5,.06,.052],[0,HY-.088,.555,.051,.043],[0,HY-.092,.585,.02,.02]],[0,1,0]),18,12,SNOW,HEAD,HAIR,{lift:2})
  put(round(0,HY-.072,.583,.029,.017,.014),12,8,0xc98379,HEAD,LEATHER);sided(q=>put(round(q*.014,HY-.073,.595,.005,.0075,.004),6,5,0x4c2a28,HEAD));put(round(0,HY-.122,.505,.044,.028,.064),14,10,SNOW,jaw,HAIR,{lift:2});put(drawn([[-.042,HY-.1,.535,.002],[-.026,HY-.11,.57,.0035],[0,HY-.102,.584,.0035],[.026,HY-.11,.57,.0035],[.042,HY-.1,.535,.002]]),5,10,0x7a4a3c,HEAD)
  for(let i=0;i<5;i++){const a=(i-2)*.018;put(drawn([[a,HY-.125,.52-abs(a)*.6,.013,.01],[a*1.1,HY-.2,.525-abs(a)*.5,.014,.01],[a*.6+j(.012),HY-.3+abs(a)*2,.505,.002,.002]],[a*20,0,1]),7,6,blend(SNOW,SNOW,0xd8bd93),jaw,HAIR,{lift:2})}
  sided((q,n)=>{
   // Rings all the way up the horns.
   put(drawn([[q*.036,HY+.09,.335,.03],[q*.052,HY+.2,.32,.0285],[q*.078,HY+.3,.255,.0245],[q*.104,HY+.36,.15,.019],[q*.124,HY+.365,.04,.012],[q*.134,HY+.335,-.035,.002]],[q,0,0],(a,t)=>.2*sin(t*36)**2-.1),12,rough?20:60,blend(0x6d5c50,0x9c8671,0xd9c4a0,0xefdfc0),HEAD,LEATHER)
   const ear=B('ear'+n);put(drawn([[q*.08,HY+.05,.33,.024,.018],[q*.145,HY+.045,.335,.038,.016],[q*.21,HY+.015,.345,.032,.012],[q*.255,HY-.02,.35,.003,.003]],[0,-.3,1]),12,8,FAWN,ear,HAIR,{lift:2});put(drawn([[q*.105,HY+.045,.349,.014,.005],[q*.15,HY+.041,.352,.023,.005],[q*.21,HY+.013,.358,.018,.004],[q*.24,HY-.008,.355,.002,.002]],[0,-.3,1]),8,6,PINK,ear)
  })
  // A forelock between the horns.
  for(const x of [-.03,0,.03])put(drawn([[x*.6,HY+.115,.36,.014,.01],[x,HY+.13,.42,.02,.012],[x*1.3+j(.01),HY+.095,.462,.015,.009],[x*1.5+j(.02),HY+.05+j(.02),.478,.002,.002]],[0,.6,1]),7,8,blend(FAWN,FAWN,SNOW),HEAD,HAIR,{lift:2})
  put(drawn([[0,.71,-.35,.032,.02],[0,.79,-.395,.034,.022],[0,.86,-.4,.024,.016],[0,.905,-.375,.002,.002]],[0,.5,-1]),10,8,blend(FAWN,SNOW),tail,HAIR,{lift:2})
 },
 // A white hare with black tips to its ears, sitting up.
 *hare(w){
  const {put,B,HEAD,CHEST,HIP,HY,sided,rough,j}=w,FUR=0xf5efe8,SHADE=0xc9bfc9,trunk=(x,y)=>y>.24?[CHEST,HEAD,ramp(.27,.35,y)*.6]:[HIP,CHEST,ramp(.1,.22,y)]
  put(turned([[.35,.05,.05,.035],[.28,.068,.07,.022],[.2,.088,.1,.004],[.115,.108,.128,-.018],[.045,.104,.12,-.028],[.006,.07,.085,-.028],[0,.02,.02,-.028]]),26,18,(u,t)=>{const k=ramp(.15,.45,abs(u<.5?u:1-u))*.8;return ink(FUR).map((v,i)=>mix(v,ink(SHADE)[i],k))},trunk,HAIR,{lift:2})
  for(let r=3;r--;)for(let i=0;i<5;i++){const a=(i-2+(r%2)*.5)*.38,y=.25-r*.045;put(drawn([[sin(a)*.06,y+.02,.02+.075*cos(a),.016,.008],[sin(a)*.076,y-.025,.022+.092*cos(a),.022,.01],[sin(a)*.074,y-.07+j(.01),.02+.1*cos(a),.002,.002]],[sin(a),0,cos(a)]),6,5,blend(FUR,0xffffff),CHEST,HAIR,{lift:2})}
  yield
  sided((q,n)=>{
   const leg=B('leg'+n),arm=B('arm'+n),ear=B('ear'+n),tip=B('tip'+n);put(round(q*.086,.092,-.02,.046,.085,.092,1,(x,y,z)=>[x,y,z*(1-.12*y)]),18,14,blend(FUR,FUR,SHADE),leg,HAIR,{lift:2});put(round(q*.074,.02,.066,.026,.02,.08,.95,(x,y,z)=>[x*(1+.2*z),y*(1-.3*z),z]),14,10,FUR,leg,HAIR,{lift:2})
   put(drawn([[q*.05,.215,.065,.026,.026],[q*.049,.13,.098,.021,.022],[q*.043,.05,.114,.017,.017],[q*.042,.016,.122,.02,.016],[q*.042,.004,.126,.01,.004]],[0,0,1]),12,10,blend(FUR,0xffffff),arm,HAIR,{lift:2});for(const o of [-1,0,1])put(drawn([[q*.042+o*.009,.018,.137,.002],[q*.042+o*.0095,.008,.142,.002]]),4,2,SHADE,arm)
   const hold=(x,y)=>[ear,tip,ramp(.53,.58,y)];put(drawn([[q*.028,HY+.06,.03,.018,.014],[q*.04,HY+.12,.026,.031,.014],[q*.051,HY+.2,.014,.0335,.0125],[q*.06,HY+.27,.0,.022,.01],[q*.064,HY+.315,-.01,.003,.003]],[q*.4,0,1]),14,16,(u,t)=>ink(t>.8?0x2f2830:FUR),hold,HAIR,{lift:2});put(drawn([[q*.033,HY+.085,.043,.009,.004],[q*.044,HY+.13,.04,.02,.004],[q*.055,HY+.2,.0275,.0215,.004],[q*.061,HY+.245,.016,.003,.003]],[q*.4,0,1]),8,8,PINK,hold)
   put(round(q*.021,HY-.03,.128,.026,.021,.021),12,9,0xffffff,HEAD,HAIR,{lift:2});if(!rough)for(const k of [-1,0,1])put(drawn([[q*.03,HY-.03-k*.004,.142,.0014],[q*.08,HY-.028-k*.01,.14,.0011],[q*.13,HY-.04-k*.02,.122,.0004]]),4,5,0xffffff,HEAD)
   for(const k of [0,1,2])put(drawn([[q*.07,HY-.02-k*.018,.07-k*.008,.017,.012],[q*(.096+k*.001),HY-.034-k*.02,.052,.012,.008],[q*(.106-k*.004),HY-.052-k*.02,.04,.002,.002]],[q,0,.6]),6,5,k?FUR:0xffffff,HEAD,HAIR,{lift:2})
  })
  put(round(0,HY+.004,.036,.09,.088,.084),20,14,blend(FUR,FUR,SHADE),HEAD,HAIR,{lift:2});put(round(0,HY-.013,.146,.0095,.0068,.006,1,(x,y,z)=>[x*(.6+.4*y+.2),y,z]),10,6,0xe07f7c,HEAD,LEATHER);put(round(0,HY-.052,.122,.017,.014,.018),10,7,0xffffff,HEAD,HAIR,{lift:2});put(round(0,HY-.043,.139,.005,.007,.003),6,5,0xffffff,HEAD,LEATHER)
  for(let i=-1;i<2;i++)w.lock(i*8,60,i*22+6,22,.016,{out:.2,puff:.16,tint:blend(FUR,0xffffff)})
  yield
  const tail=B('tail');put(round(0,.1,-.158,.046,.05,.042,1,(x,y,z)=>{const k=1+.07*sin(9*atan2(y,x))*(1-z*z);return [x*k,y*k,z]}),36,12,blend(0xffffff,0xffffff,SHADE),tail,HAIR,{lift:2})
  muffler(w,[0,.288,.026],.071,.074,.026,22,[2,3],CHEST,.1,.1)
 },
 // A badger, low and broad, with a long nose for things that are under other things.
 *badger(w){
  const {put,B,HEAD,HIP,HY,sided,rough,j}=w,GREY=0x8e8a96,PALE=0xc6c2c8,BLACK=0x2b272e,SNOW=0xfaf5ec,neck=B('neck'),tail=B('tail'),[g,p,d]=[GREY,PALE,BLACK].map(ink),hold=(x,y,z)=>[HIP,neck,ramp(.08,.24,z)]
  const body=drawn([[0,.29,.25,.075,.07],[0,.275,.19,.115,.115],[0,.255,.08,.148,.135],[0,.25,-.06,.165,.142],[0,.255,-.2,.158,.14],[0,.27,-.3,.11,.1],[0,.28,-.345,.04,.04],[0,.28,-.35,.01,.01]],[0,1,0]);put(body,30,20,u=>{const a=abs(u<.5?u:1-u),k=ramp(.1,.24,a),b=ramp(.29,.33,a);return g.map((v,i)=>mix(mix(v,p[i],k),d[i],b))},hold,HAIR,{lift:2})
  yield
  // Coarse hair, laid like tiles from behind.
  const m=rough?4:7;for(let r=9;r--;)for(let i=-m;i<=m;i++)w.feather(body,(i+(r%2)*.5)*.27/m+j(.02),.08+r*.083+j(.03),.15+j(.04),.1/m,.011,blend(0x807c88,j(1)>0?GREY:PALE,0xd8d4d8),hold)
  yield
  sided((q,n)=>{for(const [name,x,z] of [['arm',.095,.14],['leg',.105,-.2]]){
   const bone=B(name+n);put(drawn([[q*x*.9,.25,z,.055,.07],[q*x,.15,z+.004,.05,.056],[q*x,.06,z+.004,.04,.042],[q*x,.028,z+.02,.042,.05],[q*x,.006,z+.022,.034,.044]],[0,0,1]),14,10,BLACK,bone,HAIR,{lift:2})
   for(const o of [-1.5,-.5,.5,1.5])put(drawn([[q*x+o*.016,.022,z+.062,.0055],[q*x+o*.0175,.016,z+.084,.0045],[q*x+o*.018,.004,z+.1,.001]]),5,4,0xe9dfc8,bone,LEATHER)
  }
   const ear=B('ear'+n);put(round(q*.078,HY+.078,.25,.026,.028,.014),12,8,(u,t)=>ink(t<.34?SNOW:BLACK),ear,HAIR,{lift:2});put(round(q*.079,HY+.072,.263,.013,.014,.006),8,6,PINK,ear)
   for(const k of [0,1,2])put(drawn([[q*.078,HY-.028-k*.018,.3-k*.012,.02,.014],[q*(.11+k*.002),HY-.05-k*.02,.27,.014,.01],[q*(.118-k*.004),HY-.075-k*.02,.255,.002,.002]],[q,0,.5]),6,5,k===1?PALE:SNOW,HEAD,HAIR,{lift:2})
  })
  // The black bands go on over the top of the head.
  put(round(0,HY+.004,.28,.101,.093,.1),30,16,(u,t,q)=>abs(abs(q[0])-.05)<.024&&q[1]>HY-.03?d:ink(SNOW),HEAD,HAIR,{lift:2})
  put(drawn([[0,HY-.022,.35,.066,.055],[0,HY-.038,.42,.046,.04],[0,HY-.046,.475,.034,.029],[0,HY-.046,.505,.012,.012]],[0,1,0]),18,12,SNOW,HEAD,HAIR,{lift:2});put(round(0,HY-.034,.505,.023,.018,.015),12,8,BLACK,HEAD,LEATHER);put(round(-.006,HY-.027,.517,.006,.004,.003),6,4,0xffffff,HEAD,GLOW);put(drawn([[-.028,HY-.06,.45,.002],[-.014,HY-.069,.478,.003],[0,HY-.066,.489,.003],[.014,HY-.069,.478,.003],[.028,HY-.06,.45,.002]]),5,10,0x5a4a4c,HEAD)
  put(drawn([[0,.29,-.33,.034],[0,.285,-.39,.04,.036],[0,.265,-.45,.026,.022],[0,.255,-.475,.003,.003]],[0,1,0]),10,8,blend(GREY,PALE,SNOW),tail,HAIR,{lift:2})
  muffler(w,[0,.28,.215],.112,.112,.034,24,[0,1],neck,.8,.055)
 },
 // A magpie: black and white from afar, and blue and green from close by.
 *magpie(w){
  const {put,B,HEAD,CHEST,HIP,HY,sided}=w,BLACK=0x23232e,SNOW=0xfffaf2,BLUE=0x2f62b4,GREEN=0x1f8478,VIOLET=0x5a4a9c,trunk=(x,y,z)=>z>.03&&y>.22?[CHEST,HEAD,ramp(.24,.31,y)]:[HIP,CHEST,ramp(-.02,.07,z)],[a,c]=[BLACK,SNOW].map(ink)
  const body=drawn([[0,.33,.08,.035,.035],[0,.28,.075,.05,.05],[0,.225,.062,.07,.07],[0,.175,.015,.082,.077],[0,.165,-.06,.066,.058],[0,.18,-.125,.036,.03],[0,.185,-.15,.01,.01]],[0,.6,1]);put(body,24,22,(u,t,q)=>q[1]<.225-.2*max(0,-q[2])&&q[1]>.12+q[2]*.1-.03&&abs(u<.5?u:1-u)<.36?c:a,trunk,HAIR,{lift:2})
  for(let r=3;r--;)for(let i=-2;i<=2;i++)w.feather(body,(i+(r%2)*.5)*.075,.38+r*.1,.13,.045,.008,SNOW,trunk);for(let i=-3;i<=3;i++)w.feather(body,i*.075,.2,.15,.045,.01,BLACK,trunk)
  yield
  sided((q,n)=>{
   const wing=B('wing'+n),tip=B('tip'+n),leg=B('leg'+n),hold=(x,y,z)=>[wing,tip,ramp(-.05,-.14,z)],S=drawn([[q*.05,.25,.06,.014,.01],[q*.082,.215,.02,.05,.018],[q*.086,.19,-.045,.052,.016],[q*.062,.182,-.12,.034,.012],[q*.034,.19,-.19,.004,.004]],[q,.3,0]);put(S,14,14,blend(BLACK,BLACK,BLUE,GREEN),hold,LEATHER)
   for(let i=-1;i<=1;i++)w.feather(S,i*.11,.08,.26,.08,.008,SNOW,wing);for(let i=4;i--;)put(drawn([[q*(.082-i*.006),.2-i*.013,-.05-i*.012,.013,.004],[q*(.064-i*.007),.195-i*.011,-.13-i*.008,.014,.004],[q*(.036-i*.007),.198-i*.007,-.205+i*.016,.002,.002]],[q,.3,0]),6,6,blend(BLUE,i%2?GREEN:BLUE,BLACK),tip,LEATHER)
   put(drawn([[q*.032,.14,.0,.022],[q*.032,.08,.006,.008],[q*.032,.015,.002,.007]]),8,6,BLACK,leg,LEATHER);toes(w,q*.032,.002,.045,.007,0x2f2f38,leg);bead(w,q,q*.043,HY+.01,.096,.0125,HEAD,0x8b93ad)
  })
  put(round(0,HY,.078,.054,.054,.058),20,14,BLACK,HEAD,LEATHER);put(drawn([[0,HY-.004,.12,.019,.018],[0,HY-.004,.158,.014,.013],[0,HY-.012,.188,.007,.007],[0,HY-.02,.2,.001,.001]],[0,1,0]),10,8,0x33333d,HEAD,LEATHER);put(drawn([[0,HY-.016,.12,.014,.008],[0,HY-.018,.155,.01,.007],[0,HY-.02,.182,.002,.002]],[0,-1,0]),8,5,0x23232c,B('beak'),LEATHER)
  // The tail is as long as the rest of the bird.
  const tail=B('tail');for(const [i,l] of [[-3,.2],[3,.2],[-2,.25],[2,.25],[-1,.29],[1,.29],[0,.32]])put(drawn([[i*.005,.185-abs(i)*.003,-.12,.012,.004],[i*.011,.2-abs(i)*.004,-.12-l*.5,.017,.004],[i*.0135,.22-abs(i)*.005,-.12-l*.94,.016,.004],[i*.0135,.224-abs(i)*.005,-.12-l,.004,.002]],[0,1,.1]),7,8,blend(BLUE,GREEN,VIOLET,BLACK),tail,LEATHER)
  yield
  // Its hat is for somebody with a smaller head.
  const top=HY+.035,cap=w.tipped(turned([[top+.052,.004,.004,.07],[top+.045,.024,.024,.07],[top+.024,.04,.041,.07],[top,.043,.044,.07]]),-.16,.12);put(cap,20,0,striped(4,wools([0,3]),w.rough),HEAD,0,{ts:steps(4,w.rough),shade:(u)=>.9+.16*abs(cos(u*tau*6))});put(w.tipped(turned([[top+.012,.04,.041,.07],[top+.012,.049,.05,.07],[top-.004,.05,.051,.07],[top-.006,.04,.041,.07]]),-.16,.12),24,5,RED,HEAD,0,{shade:u=>.85+.25*abs(cos(u*tau*9))});put(w.tipped(round(0,top+.062,.07,.018),-.16,.12),12,9,CREAM,HEAD)
 }
})
// Bees: one to look at closely, and one that is hardly more than a dot, for `cast`.
const AMBER=0xf3b02f,BROWN=0x4a2e22
plan.bee=thing({head:['hip',0,.066,.05],tail:['hip',0,.066,-.03],...two([['wing','hip',.018,.105,.012],['horn','head',.013,.085,.092]])},.5);plan.smallbee=thing()
wear.bee=function*(w){
 const {put,strip,B,HEAD,sided,j}=w,tail=B('tail'),fur=blend(0xc97f22,0xf0ae3c,0xffd884)
 const A=drawn([[0,.07,-.022,.02,.02],[0,.07,-.04,.047,.042],[0,.064,-.092,.056,.048],[0,.056,-.145,.043,.037],[0,.05,-.186,.017,.015],[0,.048,-.2,.002,.002]],[0,1,0],(a,t)=>.05*abs(sin(t*3.5*tau)));put(A,24,0,striped(7,[BROWN,AMBER].map(ink)),tail,LEATHER,{ts:steps(7)})
 put(round(0,.072,.012,.046,.043,.048),18,12,fur,0,HAIR,{lift:2});for(let r=0;r<5;r++)for(let i=0;i<20;i++){const a=(i+r*.5)/20*tau,z=.052-r*.018,k=[.5,.82,.99,1,.84][r],x=sin(a)*.045*k,y=cos(a)*.042*k;put(drawn([[x*.94,.072+y*.94,z+.004,.0062,.004],[x*1.1,.072+y*1.1,z-.008,.0058,.004],[x*1.16+j(.006),.072+y*1.16+j(.006),z-.021,.001,.001]],[sin(a),cos(a),0]),4,3,j(1)>0?fur:blend(0xb9701c,0xf6bd4c,0xffe3a0),0,HAIR,{lift:2})}
 yield
 put(round(0,.066,.077,.035,.031,.027),18,12,blend(0x8a5a26,BROWN),HEAD,LEATHER);for(let i=0;i<7;i++)put(drawn([[(i-3)*.007,.09,.082,.006,.005],[(i-3)*.0085,.103,.088,.005,.004],[(i-3)*.0095,.111,.096,.001,.001]],[0,.4,1]),5,4,fur,HEAD,HAIR,{lift:2})
 sided((q,n)=>{
  put(round(q*.0275,.069,.083,.0135,.0215,.018),14,10,0x1d1719,HEAD,LEATHER);put(round(q*.0355,.081,.09,.0045,.006,.0045),6,5,0xffffff,HEAD,GLOW)
  put(drawn([[q*.012,.084,.094,.0034],[q*.02,.104,.108,.0032],[q*.026,.108,.116,.0036],[q*.04,.1,.15,.0042],[q*.043,.096,.158,.002]],[0,1,0]),6,12,BROWN,B('horn'+n),LEATHER)
  // Two wings on each side lie one on the other.
  const wing=B('wing'+n);for(const [y,l,k,c] of [[.107,.8,.72,0xc9dfea],[.112,1,1,0xe6f3f8]]){const S=drawn([[q*.018,y,.012,.006,.002],[q*(.018+.032*l),y+.004,.012-.045*l,.019*k,.0018],[q*(.018+.058*l),y+.003,.012-.108*l,.0275*k,.0016],[q*(.018+.064*l),y,.012-.15*l,.017*k,.0014],[q*(.018+.064*l),y,.012-.16*l,.003,.001]],[0,1,0]);put(S,14,14,blend(0xb9d2de,c,0xffffff),wing,LEATHER);for(const [a,e] of [[.0,.9],[.13,.8],[-.13,.72]])strip(S,[[a*.2,.05],[a,.45],[a*1.2,e]],.0022,.0009,0x8fa9b8,wing,0,10)}
  for(const [i,z,Z] of [[0,.035,.075],[1,.012,.01],[2,-.008,-.06]])put(drawn([[q*.03,.05,z,.007],[q*(.066+i*.004),.052,mix(z,Z,.5),.006],[q*(.082+i*.004),.026,Z*.9,.0048],[q*(.094+i*.003),.004,Z,.003]],[0,1,0]),6,10,BROWN,0,LEATHER)
  put(round(q*.083,.036,-.036,.0115,.013,.017),10,8,0xffd24a,0)
 })
}
wear.smallbee=function*({put}){put(drawn([[0,0,.032,.004],[0,0,.02,.017],[0,0,-.004,.02],[0,0,-.028,.014],[0,0,-.042,.002]],[0,1,0]),6,10,striped(5,[BROWN,AMBER,BROWN,AMBER,BROWN].map(ink)),0);for(const q of sides)put(drawn([[q*.006,.018,.012,.004,.001],[q*.026,.03,-.004,.012,.001],[q*.042,.032,-.018,.002,.001]],[0,1,0]),4,3,0xf2fafd,0)}

// The crab of the first game, on a towel. It has something to shut its eyes with. And its sheep, which got a scarf as well.
plan.bather={...plan.crab,rough:.55,bones:{...plan.crab.bones,...two([['lid','head',.054,.2,.1]])}};plan.woolly=plan.sheep;looks.woolly=looks.sheep
wear.bather=function*(w){yield* wear.crab(w);w.sided((q,n)=>{const S=round(q*.054,.2,.1,.0262),lid=w.B('lid'+n);w.put(S,14,10,blend(0xf08a4c,0xe0692f),lid,LEATHER);w.strip(S,[[-.14,.36],[-.07,.45],[0,.48],[.07,.45],[.14,.36]],.005,.002,0x7a2c14,lid,0,14)})}
wear.woolly=function*(w){yield* wear.sheep(w);yield;muffler(w,[0,.79,.425],.202,.202,.07,24,[4,3,5,3],w.B('neck'),1,.17,.62)}

const beastly={brow:'#0000',lip:'#0000',over(){}},patch=(c,color,...p)=>{c.fillStyle=color;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=4)c.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);c.fill()}
looks.goat={...beastly,skin:'#bd7a42',shade:'#4a2c1a',cheek:'#e8987a',iris:['#3a220c','#c08a2a','#ffe89a'],lash:'#2a1810',w:21,h:22,gap:25,y:44,pupil:[.66,.24],under:c=>patch(c,'#f6e9d0',45,0,50,30,38,60,30,80,28,100,50,100,72,100,70,80,62,60,50,30,55,0)}
looks.badger={...beastly,skin:'#faf5ec',shade:'#77707a',cheek:'#eda09a',iris:['#1a0f0a','#8a5524','#f0b85c'],lash:'#17131a',w:19,h:21,gap:25,y:44,under(c){for(const q of sides)patch(c,'#2b272e',50+q*13,0,50+q*12,40,50+q*9,84,50+q*20,96,50+q*30,80,50+q*42,50,50+q*37,0)}}
looks.hare={...beastly,skin:'#f5efe8',shade:'#8d7f8c',cheek:'#f2a49c',iris:['#1c1010','#6b3f22','#d9a05c'],lash:'#2a1c20',w:21,h:27,gap:26,y:47}

// ── How they move ──────────────────────────────────────────────────
const quick=f=>(dt,k)=>f.still?1:min(1,dt*k)
// How far something has been carried, and how fast.
const travelled=f=>{let x,z,far=0;return dt=>{const e=f.group.matrixWorld.elements,gone=x===undefined?0:hypot(e[12]-x,e[14]-z);x=e[12];z=e[14];if(gone<1)far+=gone;return [dt>0&&gone<1?gone/dt:0,far]}}
// A frog's throat swells while it `croaks`. With a `leaf` on its head it is silent and looks up at it. `hops` is how far it is on its way through the air, from 0 to 1,
// and `naps` shuts its eyes.
export function croaker(f){
 const {bones:B,n}=f,soon=quick(f);let sac=0,cover=0,shut=0,look=0
 return (dt,now)=>{
  now+=n*1370;const t=f.still?0:now*.001,p=f.hops||0,crouch=bell((p-.07)/.05)+bell((p-.94)/.05),air=p?sin(pi*ramp(.12,.88,p)):0,ext=ramp(.12,.3,p)*ramp(.85,.6,p)
  sac+=((f.croaks&&!f.leaf?1:0)-sac)*soon(dt,f.croaks?15:8);cover+=((f.leaf?1:0)-cover)*soon(dt,9);shut+=((f.naps||!f.still&&now%5300<130?1:0)-shut)*soon(dt,f.naps?5:26);look+=((f.look||0)-look)*soon(dt,6)
  B.hip.position.y=.3*air-.02*crouch-.008*cover;B.hip.rotation.x=-.2*sac-.35*ext+.05*crouch;B.sac.scale.setScalar(.62+.035*sin(t*11)*(1-sac)+.68*sac)
  if(f.hat){f.hat.visible=cover>.02;f.hat.position.y=.45*(1-cover)**2;f.hat.rotation.set(.12+.04*sin(t*1.3),0,.1*sin(t*.9)*cover+1.5*(1-cover))}
  sides.forEach((q,i)=>{const s='RL'[i];B['eye'+s].rotation.set(2.4*shut-.55*cover*(1-shut),.5*look-q*.35*cover,0);B['leg'+s].rotation.y=q*1.95*ext;B['shin'+s].rotation.y=-q*2.45*ext;B['foot'+s].rotation.y=q*2.9*ext;B['arm'+s].rotation.set(1.1*ext,0,q*.3*ext)})
 }
}
// A slug draws itself together and stretches as it goes, looks about with one eye at a time, and takes both in while something has `startled` it.
export function creeper(f){
 const {bones:B,n}=f,soon=quick(f),moved=travelled(f),{tail:{position:a},front:{position:b}}=B,[z0,z1]=[a.z,b.z];let shy=0
 return (dt,now)=>{
  const [,far]=moved(dt),t=f.still?0:now*.001+n*7,k=sin(far*42+n);shy+=((f.startled?1:0)-shy)*soon(dt,f.startled?16:2);b.z=z1+.016*k-.022*shy;a.z=z0+.016*sin(far*42+n-1.3)+.016*shy;B.front.rotation.set(-.08*max(0,k)+.03*sin(t*.9),.3*(f.look||0)+.16*sin(t*.43),0)
  sides.forEach((q,i)=>{const e=B['eye'+'RL'[i]];e.rotation.set(.25*sin(t*(.7+.2*i)+i),0,-q*(.05+.22*sin(t*.53+i*2)));e.scale.setScalar(1-.7*max(shy,.8*bell((t%(9+i*4)-3)/.35)))})
 }
}
const winks=(f,now)=>!f.still&&now%4300<120?1:0
// A goat chews, and looks down on whoever comes. `perched` puts its four feet on one spot, and `shakes` gets rid of what lies on its horns.
export function climber(f){
 const {bones:B,n}=f,{hip,neck,head}=B,{y}=hip.position,soon=quick(f),moved=travelled(f);let turn=0,up=0,shake=0,go=0
 return (dt,now)=>{
  now+=n*1900;const [speed,far]=moved(dt),t=f.still?0:now*.001,flick=s=>f.still?0:.5*bell(((t+s)%5.3-1)/.09),k=far*6.5,w=shake*sin(now*.043)
  up+=((f.perched?1:0)-up)*soon(dt,4);shake+=((f.shakes&&!f.still?1:0)-shake)*soon(dt,f.shakes?14:5);turn+=((f.look||0)-turn)*soon(dt,4);go+=(min(1,speed*1.4)-go)*soon(dt,8)
  hip.position.y=y-.045*up+.014*go*abs(sin(k));hip.rotation.set(0,0,.1*w);neck.rotation.set(.05*sin(t*.8)-.1*up,turn*.5,.2*w);head.rotation.set(.08*sin(t*.37)+.2*shake,turn*.5+.35*w,.5*w)
  B.jaw.rotation.set(.05+.05*sin(t*6)+(f.talks?.22+.12*sin(t*15):0),.18*sin(t*6+1),0);B.earR.rotation.z=.1-flick(0)+.9*w;B.earL.rotation.z=-.1+flick(2.6)+.9*w;B.tail.rotation.set(0,0,.5*sin(t*14)*bell((t%6-2)/.4)+w)
  sides.forEach((q,i)=>{const s=.5*go*sin(k+i*pi);B['arm'+'RL'[i]].rotation.set(.37*up+s,0,-q*.17*up);B['leg'+'RL'[i]].rotation.set(-.43*up-s,0,-q*.17*up)});f.mood(winks(f,now))
 }
}
// A hare listens with one ear at a time, and washes its face when it thinks that nobody looks. It goes in leaps, and `startled` it shoots up.
export function bounder(f){
 const {bones:B,n}=f,{hip,chest,head}=B,{y,z}=hip.position,soon=quick(f),moved=travelled(f);let turn=0,run=0,up=0
 return (dt,now)=>{
  now+=n*2900;const [speed,far]=moved(dt),t=f.still?0:now*.001,p=far*1.5%1,air=sin(p*pi);run+=(min(1,speed*1.5)-run)*soon(dt,12);up+=((f.startled?1:0)-up)*soon(dt,f.startled?20:3);turn+=((f.look||0)-turn)*soon(dt,7)
  const wash=(1-run)*(1-up)*(turn>.1||turn<-.1?0:ramp(.93,.97,sin(t*.33+n))),rub=sin(t*11)
  hip.position.y=y+run*(.05+.2*air)+.05*up;hip.position.z=z-.05*run;hip.rotation.x=run*(1.05-.5*cos(p*pi))-.06*up;chest.rotation.set(.03*sin(t*2.2)+.2*run+.16*wash,.2*turn,0)
  head.rotation.set(-run*(1.1-.4*cos(p*pi))-.12*up+.34*wash+.02*sin(t*29)*ramp(.2,.4,sin(t*1.3)),turn*.8+.25*wash*rub,.08*sin(t*.6)*(1-run));B.tail.rotation.x=.3*run+.2*bell((t%5-1)/.12)
  sides.forEach((q,i)=>{const s='RL'[i],hear=sin(t*(.7+.23*i)+i*2);B['ear'+s].rotation.set(-1.0*run+.1*up-.25*wash,q*(.35*hear)*(1-run-up*.5),-q*(.1*hear-.12*up));B['tip'+s].rotation.x=-.3*run+(1-up)*(1-run)*.9*ramp(.75,.95,sin(t*.41+i*2.4));B['leg'+s].rotation.x=run*(1.5*cos(p*pi)-.55);B['arm'+s].rotation.set(run*(-1.5+1.1*(p<.5?-cos(p*tau):1))-2.45*wash-.22*wash*rub*q,0,-q*.42*wash)});f.mood(wash>.5?1:winks(f,now))
 }
}
// A badger follows its nose, looks up now and then, and scratches in the ground while it `digs`.
export function digger(f){
 const {bones:B,n}=f,{hip,neck,head}=B,{y}=hip.position,soon=quick(f),moved=travelled(f);let turn=0,go=0,dig=0,high=0
 return (dt,now)=>{
  now+=n*2300;const [speed,far]=moved(dt),t=f.still?0:now*.001,k=far*11;turn+=((f.look||0)-turn)*soon(dt,5);go+=(min(1,speed*1.6)-go)*soon(dt,8);dig+=((f.digs?1:0)-dig)*soon(dt,6);high+=((!f.digs&&(f.look||sin(t*.31+n)>.3)?1:0)-high)*soon(dt,3)
  const sniff=(1-high)*sin(t*.9);hip.position.y=y-.03*dig;hip.rotation.set(.14*dig,.1*go*sin(k),.07*go*sin(k)+.02*dig*sin(t*9));neck.rotation.set(mix(.3,-.12,high)+.18*dig,turn*.45+.3*sniff,0);head.rotation.set(mix(.18,.02,high)+.05*sin(t*13)*(1-high)+.03*sin(t*1.7),turn*.5+.25*sniff,.08*sin(t*.7)*high);B.tail.rotation.y=.25*sin(t*2.1)+.3*dig*sin(t*9)
  sides.forEach((q,i)=>{const w=.55*go*sin(k+i*pi);B['arm'+'RL'[i]].rotation.x=w-dig*(.5+.55*sin(t*9+i*pi));B['leg'+'RL'[i]].rotation.x=-w-.14*dig;B['ear'+'RL'[i]].rotation.x=-.5*bell(((t+i*1.7)%4.9-1)/.08)});f.mood(winks(f,now))
 }
}
// A bee on a plate of wax. `dances` is [degrees, shakes]: a run in that direction, counted from straight ahead and to the right as somebody sees it who looks down on its back,
// with so many shakes from side to side, and then back in a bow, once on this side and once on that. Without it the bee only stands about, and with reduced motion it stands and points that way.
export function waggler(f){
 const {bones:B,n}=f,{hip}=B;let p=0,way=0
 return (dt,now)=>{
  now+=n*1100;const t=f.still?0:now*.001,[turn,count]=f.dances||[0,0],long=.09+.045*count,ran=count*.5,all=ran+1.5;let x=0,z=0,aim=0,run=0,side=1;p=f.still?0:(p+dt)%(all*2)
  if(count&&!f.still){side=p<all?1:-1;const q=p%all;if(q<ran){run=1;const a=q/ran*count*tau;x=.018*sin(a);z=long*(q/ran-.5);aim=.42*cos(a)}else{const a=ramp(ran,all,q)*pi;x=side*(.1+.02*count)*sin(a);z=long/2*cos(a);aim=atan2(side*(.1+.02*count)*cos(a),-long/2*sin(a))}}
  const o=-turn*pi/180,c=cos(o),s=sin(o);way+=atan2(sin(aim-way),cos(aim-way))*(f.still?1:min(1,dt*(run?26:9)));hip.position.x=x*c+z*s;hip.position.z=z*c-x*s;hip.rotation.y=way+o;B.tail.rotation.y=run&&.35*cos(p%all/ran*count*tau+.8)
  sides.forEach((q,i)=>{const b='RL'[i];B['wing'+b].rotation.set(0,q*(.1+.25*run)+(run?.1*sin(now*.19):0),q*(run?.12+.12*sin(now*.23):.02));B['horn'+b].rotation.set(.18*sin(t*(2.1+i*.4)+i),q*.2*sin(t*1.3+i*2),0)});B.head.rotation.y=.12*sin(t*1.1)*(1-run)
 }
}
// A crab lies on its towel and holds it for somebody. In the shade (`shaded`) it folds its claws, `naps` shuts its eyes, and `lifts` raises one claw: this one is taken.
export function lounger(f){
 const {bones:B,n}=f,soon=quick(f),y=B.hip.position.y;let fold=0,shut=0,up=0
 return (dt,now)=>{
  now+=n*1700;const t=f.still?0:now*.001;fold+=((f.shaded?1:0)-fold)*soon(dt,5);shut+=((f.naps||winks(f,now)?1:0)-shut)*soon(dt,18);up+=((f.lifts?1:0)-up)*soon(dt,9)
  B.hip.position.y=y-.034+.003*sin(t*1.5);B.head.rotation.set(.12*fold+.05*sin(t*1.1),0,.09*sin(t*.8)*(1-fold))
  sides.forEach((q,i)=>{const s='RL'[i];B['lid'+s].scale.setScalar(mix(.5,1,shut));B['leg'+s].rotation.z=B['mid'+s].rotation.z=q*.21;B['claw'+s].rotation.set(-.1*fold-(i?0:1.1*up)-.1*max(0,sin(t*1.1+i*2))*(1-fold),-q*(1.05*fold)+q*.35*(1-fold),q*.12*(1-fold))})
 }
}
// The figure of one frog: `spots` are the places that are filled in, `tint` picks one of four colours. It has its movement, and `f.leaf=true` puts the leaf on.
export function frog(k,parent,{spots=[],tint=0,size=1}={}){
 const who='frog '+tint+' '+spots;plan[who]??=plan.frog;wear[who]??=w=>toad(w,spots,SKINS[tint%4]);const g=new k.T.Group;parent.add(g);g.scale.setScalar(size);const f=k.embody(g,who,croaker),h=f.on('hip'),hat=f.hat=new k.T.Group,put=new k.T.Group;h.add(put);put.position.set(0,.215,.14);put.add(hat);k.embody(hat,'lily');hat.visible=false;return f
}
