// The animals of Bellweather, modelled the way the people are, see figures.js: a cat that sits and one that sleeps,
// sheep, hens, gulls and a crab. `plans` are their skeletons, `coats` what covers them, and `faces` what is painted on their heads.
import {turned,drawn,round,mix,ramp,ink,blend} from '../common/sculpt.js'
const {sin,cos,acos,ceil,sqrt,max,min,abs,atan2,PI:pi}=Math,tau=pi*2,sides=[-1,1],each=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const HAIR=1,METAL=2,LEATHER=4,GLOW=5,GOLD=0xe9b04e,CREAM=0xfff1d6,WHITE=0xfffaf0,NIGHT=0x1a1c26,PINK=0xe9a092,ORANGE=0xf0983a,RED=0xc8402c

// Joints that come in pairs. A `*` stands for the side.
const two=rows=>Object.fromEntries(sides.flatMap(q=>rows.map(([n,up,x,...at])=>{const s=q<0?'R':'L';return [n+s,[up.replace('*',s),q*x,...at]]})))
export const plans={
 cat:{neck:.318,head:[.1,.086,.088],skull:{chin:.12,cheek:.14,nose:0},bones:{hip:['',0,.06,-.02],chest:['hip',0,.2,.04],head:['chest',0,.325,.05],tail:['hip',0,.04,-.16],tip:['tail',.19,.03,.03],...two([['ear','head',.06,.455,.045]])}},
 puss:{neck:.02,head:[.1,.086,.088],skull:{chin:.12,cheek:.14,nose:0},bones:{hip:['',0,0,0],back:['hip',0,.1,-.06],head:['hip',.09,.07,.1],tip:['hip',-.02,.04,.2],...two([['ear','head',.06,.157,.095]])}},
 sheep:{neck:.74,head:[.145,.16,.15],skull:{chin:.3,cheek:.06,nose:0},bones:{hip:['',0,.6,0],neck:['hip',0,.78,.28],head:['neck',0,.86,.5],jaw:['head',0,.86,.56],tail:['hip',0,.72,-.45],...two([['ear','head',.12,.95,.47],['arm','hip',.16,.45,.24],['leg','hip',.17,.45,-.24]])}},
 hen:{neck:.4,head:[.06,.06,.06],bones:{hip:['',0,.2,0],chest:['hip',0,.27,.08],head:['chest',0,.4,.14],tail:['hip',0,.28,-.14],...two([['wing','hip',.12,.31,.07],['leg','hip',.05,.13,0]])}},
 gull:{neck:.27,head:[.06,.06,.06],bones:{hip:['',0,.13,0],chest:['hip',0,.2,.05],head:['chest',0,.28,.11],beak:['head',0,.325,.18],tail:['hip',0,.17,-.17],...two([['wing','chest',.06,.23,.08],['tip','wing*',.07,.18,-.12],['leg','hip',.036,.1,0]])}},
 flyer:{neck:0,head:[1,1,1],bones:{hip:['',0,0,0]}},
 crab:{neck:0,head:[1,1,1],bones:{hip:['',0,.08,0],head:['hip',0,.13,.08],...two([['claw','hip',.13,.09,.07],['leg','hip',.1,.08,0],['mid','hip',.1,.08,0]])}}
}

// Points spread evenly over a ball.
const seeds=n=>each(n,i=>{const y=1-(i+.5)/n*2,r=sqrt(1-y*y);return [r*sin(i*2.39996),y,r*cos(i*2.39996)]})
// A ball of wool in `n` curls. Gives the surface and how high each point of it lies on its curl.
const wool=(x,y,z,a,b,c,n,deep=.14)=>{
 const list=seeds(n),R=4.4/n,dir=(u,t)=>[sin(t*pi)*sin(u*tau),cos(t*pi),sin(t*pi)*cos(u*tau)]
 const high=(u,t)=>{const d=dir(u,t);let k=-1;for(const p of list)k=max(k,p[0]*d[0]+p[1]*d[1]+p[2]*d[2]);return max(0,1-acos(min(1,k))**2/R)}
 return [(u,t)=>{const d=dir(u,t),k=1+deep*(high(u,t)-.5);return [x+a*d[0]*k,y+b*d[1]*k,z+c*d[2]*k]},high,list]
}
// A round shiny eye with the sky in it.
const bead=({put},q,x,y,z,r,hold,ring)=>{if(ring)put(round(x,y,z,r*.5,r*1.35,r*1.35),10,6,ring,hold);put(round(x+q*r*.2,y,z+r*.1,r*.6,r,r),10,7,NIGHT,hold,LEATHER);put(round(x+q*r*.7,y+r*.38,z+r*.4,r*.24,r*.32,r*.32),6,5,WHITE,hold,GLOW)}
// Three toes in front and one behind.
const toes=({put},x,z,l,r,c,hold)=>{for(const a of [-.6,0,.6,pi]){const k=a===pi?l*.55:l,s=sin(a),o=cos(a);put(drawn([[x,r*1.2,z,r,r*.9],[x+s*k*.6,r*1.1,z+o*k*.6,r*.9,r*.8],[x+s*k,r*.4,z+o*k,r*.2,r*.2]],[0,1,0]),6,5,c,hold,LEATHER)}}
// The head of a cat round what is painted on it: ears, cheeks, a nose and whiskers.
const catHead=(w,x,z,[top,fur,snow],EAR=[top,top])=>{
 const {put,HEAD,HY,B,sided,rough}=w
 put(round(x,HY+.002,z-.012,.103,.09,.09),24,16,(u,t)=>ink(t>.62?snow:abs(sin(u*tau*3.5))>.93&&t<.4?fur:top),HEAD,HAIR,{lift:2})
 sided((q,n)=>{
  const ear=B('ear'+n),i=(q+1)/2,at=(y,k,r,d)=>[x+q*(.055+k),HY+y,z-.012,r,d];put(drawn([at(.04,0,.05,.028),at(.085,.008,.036,.018),at(.125,.017,.018,.01),at(.148,.023,.003,.003)],[q*.3,0,1]),12,8,blend(EAR[i],EAR[i],fur),ear,HAIR,{lift:2})
  put(drawn([[x+q*.058,HY+.056,z+.013,.03,.006],[x+q*.064,HY+.088,z+.003,.022,.005],[x+q*.073,HY+.124,z-.006,.004,.003]],[q*.3,0,1]),8,6,PINK,ear)
  // Tufts at the cheeks, and three whiskers on each side.
  for(const k of [0,1,2])put(drawn([[x+q*.08,HY-.012-k*.02,z+.03-k*.006,.018,.012],[x+q*(.108+k*.002),HY-.022-k*.021,z+.012,.012,.008],[x+q*(.126-k*.004),HY-.04-k*.022,z-.004,.002,.002]],[0,0,1]),6,5,k?snow:top,HEAD,HAIR,{lift:2})
  if(!rough)for(const k of [-1,0,1])put(drawn([[x+q*.03,HY-.03-k*.004,z+.086,.0016],[x+q*.09,HY-.028-k*.012,z+.088,.0013],[x+q*.15,HY-.04-k*.026,z+.07,.0005]]),4,6,WHITE,HEAD)
  put(round(x+q*.017,HY-.034,z+.082,.02,.015,.014),12,8,snow,HEAD,HAIR,{lift:2})
 })
 put(round(x,HY-.018,z+.094,.0095,.0065,.006),10,6,0xd9705f,HEAD,LEATHER)
}
export const coats={
 // Grey with a cream front, four white paws and a bell.
 *cat(w){
  const {put,badge,B,CHEST,HIP,sided,line}=w,FUR=0x5b5460,DARK=0x3b3644,COAT=[FUR,DARK,CREAM],trunk=(x,y)=>[HIP,CHEST,ramp(.08,.24,y)]
  const body=turned([[.345,.052,.054,.05],[.29,.082,.08,.046],[.21,.102,.112,.018],[.125,.122,.146,-.012],[.05,.128,.165,-.024],[.012,.108,.146,-.024],[0,.03,.04,-.02]]),cream=ink(CREAM),grey=ink(FUR),dark=ink(DARK)
  put(body,34,22,(u,t)=>{const a=abs(u<.5?u:1-u)*2,k=ramp(.2,.29,a),s=ramp(.55,.85,sin(t*31))*ramp(.45,.7,a);return cream.map((c,i)=>mix(c,mix(grey[i],dark[i],s),k))},trunk,HAIR,{lift:2})
  yield
  for(let r=4;r--;)for(let i=-2;i<=2;i++)w.feather(body,(i+(r%2)*.5)*.05,.14+r*.11,.15,.034,.012,blend(CREAM,CREAM,0xe8d4b4),trunk)
  sided((q,n)=>{
   put(drawn([[q*.05,.24,.075,.034,.036],[q*.05,.15,.115,.029,.03],[q*.046,.06,.13,.025,.026],[q*.046,.02,.134,.026,.024]]),12,8,blend(FUR,FUR,CREAM,CREAM),trunk,HAIR,{lift:2});put(round(q*.046,.021,.152,.031,.022,.04),14,9,CREAM,HIP,HAIR,{lift:2})
   put(round(q*.098,.082,-.03,.05,.08,.105),18,12,(u,t)=>ink(sin(t*24)>.72?DARK:FUR),HIP,HAIR,{lift:2});put(round(q*.108,.02,.072,.033,.021,.055),14,8,CREAM,HIP,HAIR,{lift:2})
  })
  const tail=B('tail'),tip=B('tip');put(drawn([[0,.04,-.15,.03],[.1,.034,-.17,.031],[.185,.032,-.09,.031],[.2,.032,.03,.03],[.15,.033,.14,.028],[.07,.034,.2,.024],[.03,.036,.21,.006]],[0,1,0]),12,24,(u,t)=>ink(t>.82?CREAM:sin(t*46)>.4?DARK:FUR),(x,y,z,u,t)=>[tail,tip,ramp(.35,.6,t)],HAIR,{lift:2})
  catHead(w,0,.05,COAT);yield
  const strap=turned([[.322,.07,.07,.05],[.312,.078,.077,.05],[.3,.08,.079,.05],[.292,.074,.074,.05]]);put(strap,28,5,RED,CHEST,LEATHER);line(strap,.5,.004,.003,GOLD,CHEST,METAL,30);put(round(0,.286,.133,.017),12,8,GOLD,CHEST,METAL);badge(strap,0,.6,()=>.006,8,.02,GOLD,CHEST,METAL)
 },
 // Cream with ginger patches, asleep in a ring.
 *puss(w){
  const {put,B,HIP,sided,j}=w,GINGER=0xe08a3e,DEEP=0xbd6a2a,FUR=0xfff0d8,back=B('back'),tip=B('tip'),breath=(x,y)=>[HIP,back,ramp(.02,.12,y)],ginger=ink(GINGER),deep=ink(DEEP),snow=ink(FUR)
  // The back goes round behind, from the chest on the right to the rump on the left.
  const body=drawn([[.21,.08,.1,.05,.05],[.215,.095,.0,.085,.08],[.13,.105,-.11,.108,.098],[-.03,.11,-.135,.116,.106],[-.18,.105,-.07,.116,.104],[-.215,.095,.06,.1,.092],[-.14,.075,.15,.06,.06]],[0,1,0])
  const spots=(u,t,q)=>{const a=ramp(.05,.02,min(abs(t-.42)-.17,abs(t-.86)-.08))*ramp(-.35,.1,cos(u*tau)),s=ramp(.3,.8,sin(t*52));return snow.map((c,i)=>mix(c,mix(ginger[i],deep[i],s),a))}
  put(round(0,.055,.02,.17,.05,.13),20,8,FUR,HIP,HAIR,{lift:2});put(body,24,30,spots,breath,HAIR,{lift:2})
  yield
  for(let r=0;r<11;r++)for(let i=-2;i<=2;i++)w.feather(body,(i+(r%2)*.5)*.085+j(.01),.06+r*.075,.1,.05,.012,(u,t)=>{const c=spots(0,.1+r*.075+t*.08);return c.map(v=>v*(1-.16*t*t))},breath)
  put(drawn([[-.2,.055,.12,.045],[-.13,.05,.21,.042],[-.03,.046,.235,.04],[.06,.044,.225,.036],[.13,.042,.21,.026],[.155,.042,.2,.006]],[0,1,0]),12,20,(u,t)=>ink(t>.85?FUR:sin(t*34)>.1?DEEP:GINGER),(x,y,z,u,t)=>[HIP,tip,ramp(.3,.6,t)],HAIR,{lift:2})
  sided(q=>put(round(.09+q*.045,.028,.185,.034,.025,.045),14,9,FUR,HIP,HAIR,{lift:2}))
  catHead(w,.09,.1,[FUR,GINGER,FUR],[GINGER,FUR])
 },
 // A fleece in curls, some of them with a swirl on, and a dark face under a fringe.
 *sheep(w){
  const {put,strip,B,HEAD,HIP,HY,sided,rough}=w,FACE=0x574a56,LEG=0x4a3f4b,SNOW=0xfff3dc,SHADE=0xdcc4a2,neck=B('neck'),jaw=B('jaw'),tail=B('tail'),grow=blend(SNOW,SNOW,0xf6e3c2,0xdfc6a4)
  const fleece=(x,y,z,a,b,c,n,hold,nu,nt,deep)=>{
   // From farther away there are fewer curls, and larger ones.
   const [S,high,list]=wool(x,y,z,a,b,c,rough?ceil(n*.4):n,deep);put(S,nu,nt,grow,hold,HAIR,{lift:2,shade:(u,t)=>mix(.74,1.05,ramp(.1,.75,high(u,t)))})
   if(!rough)list.forEach(([X,Y,Z],i)=>{const u=atan2(X,Z)/tau,t=acos(Y)/pi,k=.5/sqrt(n);if(i%2&&abs(Y)<.86)strip(S,each(8,j=>{const a=j*.95+i,r=(.05+j*.05)*k;return [u+r*sin(a)*.5/sqrt(1-Y*Y),t+r*cos(a)]}),.0085,.005,SHADE,hold,HAIR,16)})
  }
  sided((q,n)=>{for(const [name,x,z] of [['arm',.155,.24],['leg',.165,-.24]]){
   const bone=B(name+n);put(drawn([[q*x,.5,z,.085],[q*x,.36,z,.062],[q*x,.2,z+.004,.046],[q*x,.1,z,.043],[q*x,.06,z+.004,.049]]),12,9,blend(LEG,LEG,FACE,LEG),bone,LEATHER);fleece(q*x,.44,z,.105,.125,.115,10,bone,18,12,.2)
   for(const k of sides)put(round(q*x+k*.02,.032,z+.016,.026,.035,.042,.85),12,8,0x2b232c,bone,LEATHER)
  }})
  yield
  fleece(0,.69,-.02,.35,.31,.47,58,(x,y,z)=>[HIP,neck,ramp(.22,.46,z)*.5],54,40,.17)
  yield
  fleece(0,.77,.36,.2,.2,.17,20,(x,y,z)=>[neck,HEAD,ramp(.36,.5,z)],30,20,.2);fleece(0,.74,-.5,.075,.1,.08,9,tail,16,12,.25)
  // The face goes on into a soft nose.
  put(round(0,HY-.008,.485,.15,.166,.14),26,18,FACE,HEAD,HAIR,{lift:2});put(round(0,HY-.078,.615,.082,.068,.075),22,14,blend(0x73616c,0x857079,0x73616c),jaw,HAIR,{lift:2})
  put(round(0,HY-.052,.686,.03,.016,.012),14,8,0x2b232c,jaw,LEATHER);sided(q=>put(round(q*.017,HY-.052,.694,.006,.008,.004),6,5,0x120d14,jaw));for(const [x,X] of [[0,-.03],[0,.03]])put(drawn([[x,HY-.07,.69,.003],[mix(x,X,.5),HY-.094,.688,.003],[X,HY-.094,.678,.0015]]),5,5,0x2b232c,jaw)
  sided((q,n)=>{
   const ear=B('ear'+n);put(drawn([[q*.11,HY+.05,.47,.03,.022],[q*.18,HY+.055,.475,.05,.02],[q*.25,HY+.03,.485,.044,.014],[q*.305,HY-.005,.49,.004,.004]],[0,-.3,1]),14,9,FACE,ear,HAIR,{lift:2})
   put(drawn([[q*.14,HY+.05,.492,.018,.006],[q*.19,HY+.05,.499,.03,.006],[q*.25,HY+.027,.502,.024,.005],[q*.285,HY+.004,.5,.003,.003]],[0,-.3,1]),10,7,PINK,ear)
  })
  fleece(0,HY+.135,.45,.15,.1,.145,17,HEAD,28,18,.24)
  yield
  const strap=drawn([[0,.785,.45,.17,.17],[0,.785,.45,.196,.196],[0,.785,.435,.206,.206],[0,.785,.42,.21,.21],[0,.785,.41,.19,.19]],[0,1,0]);put(strap,34,6,RED,neck,LEATHER);put(round(0,.545,.45,.036,.04,.036),14,10,GOLD,neck,METAL);put(round(0,.51,.455,.012),8,6,0x8a5a1c,neck,METAL)
 },
 // White feathers with warm tips, laid like tiles from the tail forward.
 *hen(w,tone=[WHITE,0xfff0d4,0xe8b878]){
  const {put,badge,B,HEAD,CHEST,HIP,HY,sided,j}=w,[a,b,c]=tone,trunk=(x,y,z)=>z>.1&&y>.3?[CHEST,HEAD,ramp(.33,.43,y)]:[HIP,CHEST,ramp(0,.13,z)]
  const body=drawn([[0,.47,.145,.045,.045],[0,.4,.142,.062,.058],[0,.3,.125,.1,.092],[0,.225,.045,.135,.118],[0,.225,-.06,.13,.106],[0,.285,-.165,.075,.06],[0,.35,-.22,.012,.01]]),head=round(0,HY,.155,.056,.06,.06)
  put(body,24,22,blend(a,a,b),trunk,HAIR,{lift:2});yield
  for(let r=9;r--;)for(let i=-4;i<4;i++)w.feather(body,.5+(i+(r%2)*.5+.25)*.105+j(.012),.1+r*.082,.12,.062,.013,blend(a,b,r%3?c:b),trunk)
  yield
  sided((q,n)=>{
   const wing=B('wing'+n),leg=B('leg'+n),S=drawn([[q*.11,.32,.085,.018,.012],[q*.143,.285,.03,.066,.022],[q*.148,.265,-.05,.064,.02],[q*.125,.275,-.135,.036,.014],[q*.105,.285,-.185,.004,.004]],[q,0,0]);put(S,14,10,blend(b,a,c),wing,HAIR,{lift:2})
   for(let i=4;i--;)put(drawn([[q*(.15+i*.002),.31-i*.022,-.02-i*.01,.012,.005],[q*(.153+i*.002),.3-i*.024,-.09-i*.004,.021,.006],[q*(.13+i*.003),.3-i*.022,-.18+i*.012,.004,.003]],[q,0,0]),6,6,blend(a,b,c),wing,HAIR,{lift:2})
   put(drawn([[q*.05,.15,0,.034],[q*.05,.09,.004,.013],[q*.05,.02,0,.011]]),8,6,blend(b,ORANGE,0xd0762a),leg,LEATHER);toes(w,q*.05,0,.075,.011,ORANGE,leg)
   bead(w,q,q*.043,HY+.012,.185,.0125,HEAD,0xf6c04e);badge(head,q*.17,.6,()=>.013,10,.002,0xf29a86,HEAD);put(round(q*.014,HY-.045,.205,.011,.022,.01),8,7,RED,HEAD,LEATHER)
  })
  const tail=B('tail');for(let i=-3;i<=3;i++){const k=abs(i);put(drawn([[i*.012,.29,-.15,.018,.008],[i*.03,.36-k*.008,-.225,.032,.009],[i*.047,.43-k*.016,-.265,.026,.007],[i*.055,.455-k*.02,-.272,.003,.003]],[0,.4,-1]),7,7,blend(a,b,c),tail,HAIR,{lift:2})}
  put(head,18,12,a,HEAD,HAIR,{lift:2});put(drawn([[0,HY-.002,.2,.022,.018],[0,HY-.006,.237,.014,.011],[0,HY-.018,.264,.002,.002]],[0,1,0]),10,6,ORANGE,HEAD,LEATHER)
  put(round(0,HY+.062,.15,.0105,.04,.056,1,(x,y,z)=>[x,y*(.72+.36*abs(cos(z*4.6))),z]),12,16,RED,HEAD,LEATHER)
 },
 // One in russet, so that somebody can tell them apart.
 *russet(w){yield* coats.hen(w,[0xc87a44,0xa85a30,0x5a2f22])},
 *gull(w){
  const {put,B,HEAD,CHEST,HIP,HY,sided}=w,GREY=0x9fb2c0,PALE=0xc6d3da,BLACK=0x2c3440,trunk=(x,y,z)=>z>.06&&y>.2?[CHEST,HEAD,ramp(.23,.31,y)]:[HIP,CHEST,ramp(0,.1,z)]
  const body=drawn([[0,.345,.125,.04,.04],[0,.29,.118,.057,.058],[0,.225,.1,.077,.076],[0,.165,.03,.098,.086],[0,.15,-.07,.084,.07],[0,.165,-.17,.046,.032],[0,.175,-.25,.034,.008],[0,.176,-.275,.026,.004]])
  put(body,22,20,blend(WHITE,WHITE,0xeef0ec),trunk,HAIR,{lift:2});for(let r=5;r--;)for(let i=-2;i<=2;i++)w.feather(body,(i+(r%2)*.5)*.07,.2+r*.09,.13,.046,.008,blend(WHITE,0xe9e6dc),trunk)
  yield
  sided((q,n)=>{
   const wing=B('wing'+n),tip=B('tip'+n),hold=(x,y,z)=>[wing,tip,ramp(-.06,-.16,z)],S=drawn([[q*.055,.245,.1,.014,.01],[q*.094,.21,.04,.052,.016],[q*.098,.188,-.04,.056,.016],[q*.07,.182,-.13,.04,.013],[q*.036,.186,-.24,.022,.009],[q*.01,.194,-.33,.003,.003]],[q,.35,0]);put(S,14,14,blend(PALE,GREY,GREY,GREY,BLACK,BLACK),hold,HAIR,{lift:2})
   for(let r=3;r--;)for(let i=-1;i<=1;i++)w.feather(S,(i+(r%2)*.4)*.13,.1+r*.13,.17,.075,.007,blend(GREY,PALE,WHITE),wing)
   for(let i=3;i--;)put(drawn([[q*(.075-i*.008),.2-i*.012,-.11-i*.012,.013,.004],[q*(.05-i*.008),.198-i*.008,-.22-i*.01,.012,.004],[q*(.02-i*.006),.2-i*.004,-.315+i*.018,.002,.002]],[q,.35,0]),6,6,blend(GREY,BLACK,BLACK,WHITE),tip,HAIR,{lift:2})
   const leg=B('leg'+n);put(drawn([[q*.036,.12,0,.024],[q*.036,.07,.004,.009],[q*.036,.014,0,.009]]),8,6,blend(WHITE,ORANGE,ORANGE),leg,LEATHER);put(round(q*.036,.007,.035,.034,.006,.042,1,(x,y,z)=>[x*(.45+.55*z),y,z]),12,6,ORANGE,leg,LEATHER)
   bead(w,q,q*.044,HY+.008,.158,.0115,HEAD,0xf6d25e)
  })
  put(round(0,HY,.13,.058,.056,.064),18,12,WHITE,HEAD,HAIR,{lift:2})
  put(drawn([[0,HY-.004,.18,.02,.018],[0,HY-.004,.225,.014,.014],[0,HY-.012,.258,.01,.012],[0,HY-.034,.268,.002,.002]],[0,1,0]),10,8,(u,t)=>ink(t>.62&&t<.84&&cos(u*tau)<-.1?RED:0xf6c23e),HEAD,LEATHER);put(drawn([[0,HY-.016,.18,.014,.008],[0,HY-.018,.22,.01,.007],[0,HY-.022,.245,.002,.002]],[0,-1,0]),8,5,0xe0a02c,B('beak'),LEATHER)
 },
 // A gull in the air. Its wings reach to 1 on both sides, and the graphics card beats them, see life.js.
 *flyer(w){
  const {put,HIP,sided}=w,GREY=0xaebfcb,BLACK=0x39424c
  put(drawn([[0,.045,.34,.03],[0,.04,.27,.066,.06],[0,.015,.13,.098,.088],[0,0,-.04,.092,.08],[0,.005,-.22,.05,.04],[0,.015,-.34,.085,.01],[0,.016,-.42,.095,.005],[0,.016,-.43,.08,.002]],[0,1,0]),14,16,WHITE,HIP);put(round(0,.055,.315,.062,.06,.075),12,8,WHITE,HIP);put(drawn([[0,.05,.375,.02,.018],[0,.044,.42,.012,.012],[0,.028,.45,.002,.002]],[0,1,0]),8,5,0xf6c23e,HIP)
  sided(q=>{put(drawn([[q*.05,.045,.05,.11,.02],[q*.3,.06,.06,.125,.02],[q*.55,.055,.03,.105,.015],[q*.8,.045,-.05,.07,.011],[q*1.01,.04,-.15,.005,.004]],[0,1,0]),12,16,(u,t)=>ink(t>.8?BLACK:cos(u*tau)<-.2?WHITE:GREY),HIP)
   for(let i=0;i<9;i++){const x=.12+i*.093,z=.03-max(0,x-.4)**2*.32;put(drawn([[q*x,.045,z-.05,.045,.007],[q*(x+.02),.044,z-.14,.04,.006],[q*(x+.045),.042,z-.2+i*.006,.006,.003]],[0,1,0]),6,4,i>6?BLACK:i%2?GREY:0xc6d3da,HIP)}})
 },
 *crab(w){
  const {put,badge,strip,B,HEAD,HIP,sided}=w,SHELL=0xe0692f,LIGHT=0xf6a866,DEEP=0xb8481f
  const S=round(0,.09,0,.155,.068,.115,.94,(x,y,z)=>{const e=ramp(.75,1,abs(x)+z*.4);return [x*(1+.06*e*sin(z*26)),y>0?y:y*.72,z*(1+.05*cos(x*9))]});put(S,34,16,blend(DEEP,SHELL,SHELL,LIGHT),HIP,LEATHER)
  for(const [u,t,r] of [[.5,.16,.022],[.36,.26,.015],[.64,.26,.015],[.44,.3,.009],[.57,.31,.009]])badge(S,u,t,()=>r,12,.002,LIGHT,HIP)
  strip(S,[[-.055,.47],[-.025,.52],[.025,.52],[.055,.47]],.006,.002,0x7a2c14,HIP,0,12)
  sided((q,n)=>{
   put(drawn([[q*.045,.125,.07,.014],[q*.05,.16,.085,.012],[q*.052,.185,.092,.013]]),8,5,SHELL,HEAD,LEATHER);bead(w,q,q*.054,.2,.1,.023,HEAD);badge(S,q*.12,.44,()=>.014,10,.002,0xf58c78,HIP)
   const claw=B('claw'+n);put(drawn([[q*.12,.085,.06,.022],[q*.19,.085,.1,.02],[q*.215,.1,.15,.024]]),8,7,SHELL,claw,LEATHER);put(round(q*.215,.112,.185,.042,.036,.046),14,10,blend(SHELL,SHELL,LIGHT),claw,LEATHER)
   for(const [k,r] of [[1,.02],[-1,.015]])put(drawn([[q*(.215+k*.018),.114,.21,r,r*.9],[q*(.215+k*.036),.116,.255,r*.85,r*.8],[q*(.212+k*.008),.118,.298,r*.12,r*.12]],[0,1,0]),8,7,blend(SHELL,LIGHT,WHITE),claw,LEATHER)
   for(const [i,z] of [[0,.05],[1,-.005],[2,-.06]])put(drawn([[q*.11,.075,z*.8,.017],[q*.2,.105,z*1.25,.014],[q*.25,.05,z*1.6,.011],[q*.268,.002,z*1.75,.003]]),7,8,blend(SHELL,SHELL,DEEP),B((i%2?'mid':'leg')+n),LEATHER)
  })
 }
}
plans.russet=plans.hen

// ── Their faces ──
const drop=(c,color,x,y,a,b,r=0)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,r,0,tau);c.fill()}
// `under` is painted before the eyes and `over` after them. `pupil` is how wide and how tall the black in the eye is.
const cat={brow:'#0000',lip:'#8a4a44',w:22,h:24,gap:21,y:46,pupil:[.17,.62],over(c,l,mood,pen){
 for(const q of sides)pen(l.lip,1.2,50,76,50+q*2,mood===2?84:81,50+q*8,mood===2?79:78);if(mood===2)drop(c,'#e0705f',50,81.5,2.6,2.4)
 for(const q of sides)for(const [x,y] of [[11,72],[14.5,75],[11.5,77.5]])drop(c,l.lip+'88',50+q*x,y,.7,.7)
}}
export const faces={
 cat:{...cat,skin:'#5b5460',shade:'#2a2532',cheek:'#d08a7a',iris:['#3a3408','#c8a020','#fff08a'],lash:'#1c1822',under(c){
  drop(c,'#fff1d6',50,82,26,26);drop(c,'#fff1d6',50,50,5,34);for(const x of [-15,0,15])drop(c,'#3b3644',50+x,14+abs(x)*.25,2.2,12,x*.012);for(const q of sides)for(const y of [58,66])drop(c,'#3b3644',50+q*46,y,9,1.7,q*-.2)}},
 // While it sleeps one eye can still open.
 puss:{...cat,winks:true,skin:'#fff0d8',shade:'#c08a5a',cheek:'#f0907c',iris:['#1c4a30','#5fae6c','#d8f6b0'],lash:'#5a3420',under(c){
  drop(c,'#e08a3e',24,26,30,34,.3);for(const x of [-26,-14,-2])drop(c,'#bd6a2a',44+x,12+abs(x+14)*.2,2.4,12,x*.01);drop(c,'#fff0d8',50,80,24,24)}},
 sheep:{skin:'#574a56',shade:'#231a26',cheek:'#e88a86',iris:['#2a1a0c','#a8742c','#ffdf94'],lash:'#1a121c',brow:'#0000',lip:'#0000',w:22,h:23,gap:24,y:47,pupil:[.6,.26],over(){}}
}
