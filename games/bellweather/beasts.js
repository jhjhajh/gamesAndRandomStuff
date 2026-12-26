// The animals that live only in Bellweather: a cat that sits and one that sleeps, and hens. Sheep, gulls and the crab are in ../common/beasts.js.
import {plan,wear,looks,HAIR,METAL,LEATHER,GOLD,CREAM,RED} from '../common/figures.js'
import {two,bead,toes,drop,WHITE,PINK,ORANGE} from '../common/beasts.js'
import {sin,cos,min,abs,tau,sides,turned,drawn,round,mix,ramp,ink,blend} from '../common/sculpt.js'

Object.assign(plan,{
 cat:{neck:.318,head:[.1,.086,.088],skull:{chin:.12,cheek:.14,nose:0},bones:{hip:['',0,.06,-.02],chest:['hip',0,.2,.04],head:['chest',0,.325,.05],tail:['hip',0,.04,-.16],tip:['tail',.19,.03,.03],...two([['ear','head',.06,.455,.045]])}},
 puss:{neck:.02,head:[.1,.086,.088],skull:{chin:.12,cheek:.14,nose:0},bones:{hip:['',0,0,0],back:['hip',0,.1,-.06],head:['hip',.09,.07,.1],tip:['hip',-.02,.04,.2],...two([['ear','head',.06,.157,.095]])}},
 hen:{neck:.4,head:[.06,.06,.06],bones:{hip:['',0,.2,0],chest:['hip',0,.27,.08],head:['chest',0,.4,.14],tail:['hip',0,.28,-.14],...two([['wing','hip',.12,.31,.07],['leg','hip',.05,.13,0]])}}
})
plan.russet=plan.hen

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
Object.assign(wear,{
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
 *russet(w){yield* wear.hen(w,[0xc87a44,0xa85a30,0x5a2f22])}
})

// ── Their faces ──
const cat={brow:'#0000',lip:'#8a4a44',w:22,h:24,gap:21,y:46,pupil:[.17,.62],over(c,l,mood,pen){
 for(const q of sides)pen(l.lip,1.2,50,76,50+q*2,mood===2?84:81,50+q*8,mood===2?79:78);if(mood===2)drop(c,'#e0705f',50,81.5,2.6,2.4)
 for(const q of sides)for(const [x,y] of [[11,72],[14.5,75],[11.5,77.5]])drop(c,l.lip+'88',50+q*x,y,.7,.7)
}}
Object.assign(looks,{
 cat:{...cat,skin:'#5b5460',shade:'#2a2532',cheek:'#d08a7a',iris:['#3a3408','#c8a020','#fff08a'],lash:'#1c1822',under(c){
  drop(c,'#fff1d6',50,82,26,26);drop(c,'#fff1d6',50,50,5,34);for(const x of [-15,0,15])drop(c,'#3b3644',50+x,14+abs(x)*.25,2.2,12,x*.012);for(const q of sides)for(const y of [58,66])drop(c,'#3b3644',50+q*46,y,9,1.7,q*-.2)}},
 // While it sleeps one eye can still open.
 puss:{...cat,winks:true,skin:'#fff0d8',shade:'#c08a5a',cheek:'#f0907c',iris:['#1c4a30','#5fae6c','#d8f6b0'],lash:'#5a3420',under(c){
  drop(c,'#e08a3e',24,26,30,34,.3);for(const x of [-26,-14,-2])drop(c,'#bd6a2a',44+x,12+abs(x+14)*.2,2.4,12,x*.01);drop(c,'#fff0d8',50,80,24,24)}}
})
