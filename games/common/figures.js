// How the people of both games are put together: skeletons, a wardrobe, faces, and what turns all that into something that can be drawn.
// Each figure is one skin over a small skeleton, facing +z, with the feet at 0. Sizes are in the units of the town, about a metre.
// Who there is stands in people.js and beasts.js, and in the folder of each game. They all put themselves into the three tables below.
import {sin,cos,sqrt,max,min,abs,hypot,pi,tau,bell,sides,each,skin,through,turned,drawn,round,piece,edged,facing,off,plus,mix,ramp,ink,blend} from './sculpt.js'
// `plan` holds bones and sizes, `wear` what covers them, and `looks` what is painted on the face. A plan may have `also(f)`, for somebody who
// has more that moves than arms and legs: what it gives back is called after every step of the usual movement. Something small is `plain`:
// there is only one version of it, and it takes no place among the few that are seen large. `rough` is the share of its lines that the version for a distance keeps.
export const plan={},wear={},looks={}
// What a part is made of, for the light: cloth, hair, metal, skin, leather, something that glows.
export const HAIR=1,METAL=2,SKIN=3,LEATHER=4,GLOW=5
export const GOLD=0xe9b04e,CREAM=0xfff1d6,NAVY=0x2a4869,NIGHT=0x1d3350,HIDE=0x8a5130,DARK=0x54301f,RED=0xc8402c,TEAL=0x54d8c8,STITCH=0xd9a878
export const ring=(t,n=24,a=0,b=1)=>each(n+1,i=>[mix(a,b,i/n),t])
export const star=(r,points=2,thin=2,least=.35)=>a=>r*(least+(1-least)*abs(cos(a*points))**thin)

// ── The skeleton ───────────────────────────────────────────────────
// [parent, x, y, z] of every joint while the arms hang down.
const joints=({bones,hip,knee,ankle,waist,neck,wide,reach,legs,more})=>bones||({
 hip:['',0,hip,0],chest:['hip',0,waist,0],head:['chest',0,neck,0],
 ...Object.fromEntries(sides.flatMap(s=>{const n=s<0?'R':'L';return [
  ['arm'+n,['chest',s*wide,neck-.055,0]],['fore'+n,['arm'+n,s*(wide+reach*.17),neck-.055-reach*.49,-.006]],['hand'+n,['fore'+n,s*(wide+reach*.27),neck-.055-reach*.95,.03]],
  ['leg'+n,['hip',s*legs,hip-.01,0]],['shin'+n,['leg'+n,s*(legs+.004),knee,.004]],['foot'+n,['shin'+n,s*(legs+.006),ankle,-.008]]
 ]})),...more
})
export const grown=o=>({hip:.64,knee:.345,ankle:.08,waist:.8,neck:1.1,wide:.125,reach:.41,legs:.07,head:[.146,.162,.15],skin:0xf2c39c,...o})

// ── The wardrobe ───────────────────────────────────────────────────
// Everything a figure can be dressed in, cut to the measure of its own skeleton.
function tailor(who,far){
 const b=plan[who],rough=far&&!b.plain&&(b.rough||.42),bones=joints(b),names=Object.keys(bones),at=n=>bones[n].slice(1),B=n=>names.indexOf(n),s=skin(rough),{put,strip,badge}=s,big=b.big||1
 const HEAD=B('head'),CHEST=B('chest'),HIP=B('hip'),HY=b.neck+b.head[1]*1.024,sided=f=>sides.forEach((q,i)=>f(q,'RL'[i]))
 // Small differences, the same ones every time.
 let seed=77;const j=n=>((seed=seed*16807%2147483647)/2147483647-.5)*n
 const w={b,at,B,s,put,strip,badge,big,rough,HEAD,CHEST,HIP,HY,sided,j}
 // Between the hip and the chest, and between the hip and a leg.
 w.trunk=(x,y)=>[HIP,CHEST,ramp(b.waist-.03,b.waist+.07,y)]
 // What hangs from the waist goes along with the legs, more in front than behind. The clothes of somebody who sits (`front` is 1) lie on them.
 w.sway=(front=.62,back=.34)=>(x,y,z)=>{const n=x<0?'R':'L',k=mix(back,front,ramp(-.05,.04,z));if(front===1&&y<b.knee-(k===1?-.03:.02))return k===1?[B('leg'+n),B('shin'+n),ramp(b.knee+.03,b.knee-.08,y)]:[HIP,B('shin'+n),k];return [HIP,B('leg'+n),ramp(b.waist-.04,b.knee+.1,y)*(front===1?1:ramp(0,.07,abs(x)))*k]}
 // On a surface: a round button, a line and a band all the way round, an edge from top to bottom.
 w.button=(S,u,t,r,hold,c=GOLD)=>{r*=big;const f=facing(S,u,t),q=S(u,t);put(round(...plus(q,f,.006*big),r,r,r*.6),10,6,c,hold,METAL);if(!rough)put(round(...plus(q,f,.006*big+r*.45),r*.45,r*.45,r*.3),6,4,0x9a6424,hold,METAL)}
 w.line=(S,t,wide,lift,c,hold,kind=METAL,n=60)=>strip(S,ring(t),wide*big,lift*big,c,hold,kind,n)
 w.band=(S,t0,t1,c,hold,lift=.004,kind=0,n=60)=>put(piece(S,.004,.996,t0,t1,lift,0,.015),n,4,c,hold,kind,{ts:[0,.06,.5,.94,1]})
 w.edge=(S,u,t0,t1,wide,lift,c,hold)=>strip(S,each(4,i=>[u,mix(t0,t1,i/3)]),wide,lift,c,hold,METAL,16)
 // A twig sewn on with gold thread: leaves in pairs along a line.
 w.twig=(S,path,r,hold,n=8)=>{
  strip(S,path,r*.28,.006,GOLD,hold,METAL,path.length*5)
  for(let i=1;i<n;i++){const [u,t]=through(path,i/n),[a,c]=through(path,min(1,i/n+.02)),q=S(u,t),o=S(a,c),way=Math.atan2(hypot(o[0]-q[0],o[2]-q[2])*Math.sign(a-u||1),o[1]-q[1])
   for(const f of sides)badge(S,u,t,x=>{const k=cos(x-way-f*.85);return k>0?r*1.5*k**3:r*.12},14,.006,GOLD,hold,METAL)}
 }
 // One leg of a pair of trousers, down to `end`.
 w.legs=(tint,r0,r1,end)=>sided((q,n)=>{const x=q*b.legs,m=mix(b.hip,b.knee,.5);put(drawn([[x*.97,b.hip+.04,0,r0,r0*1.1],[x*1.02,m,.004,mix(r0,r1,.35),mix(r0,r1,.35)*1.06],[x*1.04,b.knee+.02,.006,mix(r0,r1,.7),mix(r0,r1,.7)*1.06],[x*1.06,end,0,r1,r1*1.06]]),14,14,tint,(_,y)=>[B('leg'+n),B('shin'+n),ramp(b.knee+.05,b.knee-.05,y)])})
 // Boots: a shaft up to `top`, a shoe with a sole, and whatever else is asked for.
 w.boots=({top=b.knee-.038,tint=HIDE,low=0x743f25,dark=DARK,trim=GOLD,laces=4,fold=1,strap=1,wide=1,cap=1}={})=>sided((q,n)=>{
  const x=q*b.legs,shin=B('shin'+n),foot=B('foot'+n),a=b.ankle,k=wide,shaft=drawn([[x*1.05,top,.002,.056*k,.061*k],[x*1.05,mix(top,a,.33),-.002,.057*k,.063*k],[x*1.06,mix(top,a,.7),-.006,.05*k,.056*k],[x*1.07,a,.002,.048*k,.058*k],[x*1.07,a*.67,.008,.046*k,.06*k]])
  put(shaft,18,10,blend(tint,tint,low),(_,y)=>[shin,foot,ramp(a+.035,a-.005,y)],LEATHER)
  if(fold){const S=turned([[top+.021,.054*k,.059*k,0,x*1.05],[top+.027,.063*k,.069*k,0,x*1.05],[top+.006,.069*k,.075*k,0,x*1.05],[top-.019,.071*k,.077*k,0,x*1.05],[top-.028,.064*k,.07*k,0,x*1.05]]);put(S,24,8,dark,shin,LEATHER);for(const t of [.3,.86])w.line(S,t,.0055,.002,trim,shin,METAL,28)}
  for(let i=0;i<laces;i++)for(const f of sides)strip(shaft,[[-.045*f,.22+i*.13],[.045*f,.3+i*.13]],.0065,.004,CREAM,i>2?foot:shin,0,3)
  const shoe=round(x*1.09,.046,.032,.047*k,.05,.098*k,.82,(i,o,z)=>[i*(1+.12*z),max(-.8,o*(z>0?1-.3*z*z:1.12)),z])
  put(shoe,20,12,blend(tint,tint,low),foot,LEATHER);put(round(x*1.09,.012,.032,.052*k,.0135,.104*k,.6,(i,o,z)=>[i*(1+.12*z),o,z]),26,6,dark,foot,LEATHER)
  if(cap){put(piece(shoe,-.16,.16,.3,.72,.005),14,8,dark,foot,LEATHER,{us:edged(8),ts:edged(5)});strip(shoe,[[-.16,.36],[-.09,.31],[0,.3],[.09,.31],[.16,.36]],.006,.007,trim,foot,METAL,16)}
  if(strap){put(turned([[a+.037,.053*k,.063*k,.004,x*1.07],[a+.038,.057*k,.068*k,.004,x*1.07],[a+.019,.057*k,.069*k,.005,x*1.07],[a+.018,.053*k,.064*k,.005,x*1.07]]),20,4,dark,foot,LEATHER);put(round(x*1.07+q*.057*k,a+.028,.012,.007,.015,.014,.5),8,6,trim,foot,METAL)}
 })
 // The lower part of a coat or a dress, from [height, half width, half depth] to [height, half width, half depth]. `open` says how far it
 // stands open in front, above and below, `tail(a)` how much longer it is at one side, and `folds` how deep it falls in folds.
 w.flared=([y,wx,wz],[Y,WX,WZ],{open:[o0,o1]=[0,0],tail=()=>0,folds=.06,n=7,late=.8}={})=>{
  const turn=(u,t)=>{const g=mix(o0,o1,t**1.4);return mix(g,tau-g,u)},fold=(a,t)=>t*folds*(cos(a*n+.4)+.47*sin(a*4))
  const S=(more=0,out=0)=>(u,t)=>{const a=turn(u,t),k=1+fold(a,t),e=t**late;return [sin(a)*(mix(wx,WX,e)+out)*k,y-t*(y-Y+tail(a)+more*(.7+.3*abs(sin(a*17)))),cos(a)*(mix(wz,WZ,e)+out)*k-.13*tail(a)*t]}
  return [S,(u,t)=>1+1.8*fold(turn(u,t),t)-.3*ramp(.14,0,t)]
 }
 // Sleeves down to `end` (1 is the wrist), and what is at the end of them. `bag` tells how much they bag, and `lines` where they are divided.
 w.along=(n,k)=>{const [a,c]=[at('fore'+n),at('hand'+n)];return a.map((v,i)=>mix(v,c[i],k))}
 w.sleeves=(tint,r=.05,end=.86,bag=1,lines)=>sided((q,n)=>{
  const arm=B('arm'+n),fore=B('fore'+n),[x,y,z]=at('arm'+n),e=at('fore'+n),half=[x,y,z].map((v,i)=>mix(v,e[i],.4)),fold=(a,t)=>bag*(.05*sin(t*34+a)*bell((t-.5)/.12)+.02*sin(a*5+t*9))
  put(drawn([[x-q*.034,y-.004,z,r*.52,r*.72],[...half,r,r*1.06],[...e,r*.9,r*.96],[...w.along(n,end*.58),r*.96,r],[...w.along(n,end),r*1.04,r*1.06]],[0,0,1],fold),20,26,tint,(x,y,z,u,t)=>t<.25?[CHEST,arm,.35+t*2.6]:[arm,fore,ramp(.42,.6,t)],0,{...lines,shade:(u,t)=>1+2*fold(u*tau,t)})
 })
 // Sleeves rolled up over the elbow, and bare arms.
 w.rolled=(tint,roll,seam,lines)=>{w.sleeves(tint,.056,.2,.6,lines);sided((q,n)=>{const f=(t,r)=>[...w.along(n,t),r],R=drawn([f(.02,.05),f(-.02,.064),f(.1,.069),f(.24,.066),f(.27,.05)]);put(R,24,10,roll,B('fore'+n));w.line(R,.55,.004,.002,seam,B('fore'+n),0,30);put(drawn([f(.2,.043),f(.45,.044),f(.75,.034),f(1,.028)]),16,8,b.skin,B('fore'+n),SKIN)})}
 // Turned back cuffs, wider than the sleeve.
 w.cuffs=(tint,k=1,trim=GOLD,button=1)=>sided((q,n)=>{
  const f=(t,r)=>[...w.along(n,t),r*k,r*k*1.02],fore=B('fore'+n),S=drawn([f(1,.036),f(1.02,.058),f(.98,.062),f(.76,.068),f(.72,.066),f(.76,.062),f(.98,.05),f(1.02,.036)]);put(S,26,16,tint,fore)
  if(trim)for(const t of [.3,.52])w.line(S,t,.006,.003,trim,fore,METAL,34);if(button)w.button(S,q*.25,.42,.01,fore)
 })
 // Hands: `glove` is the colour of a glove, and `tips` keeps the fingers out of it.
 w.hands=(glove,tips,sign)=>sided((q,n)=>{
  const [x,y,z]=at('hand'+n),hand=B('hand'+n),skin=b.skin,c=glove||skin,kind=glove?LEATHER:SKIN,K=glove?1.08:1,o=[x,y,z],more=S=>(u,t)=>S(u,t).map((v,i)=>o[i]+(v-o[i])*1.17)
  if(glove){const f=(t,r)=>[...w.along(n,t),r,r];put(drawn([f(.96,.034),f(1.0,.037),f(1.07,.036),f(1.08,.028)]),16,5,tips?CREAM:glove,hand)}
  else put(drawn([[...w.along(n,.8),.03],[...w.along(n,1),.0235],[x,y-.02,z+.002,.022,.027]]),12,6,skin,hand,SKIN)
  const palm=more(round(x+q*.004,y-.042,z+.004,.02*K,.034,.03*K,.8));put(palm,14,10,c,hand,kind);if(sign)badge(palm,q*.25,.42,star(.013,2,1,.45),20,.003,GOLD,hand,METAL)
  const list=(tips?[c,c,skin,skin,skin,skin]:[c,c]).map(ink),tint=(u,t)=>through(list,ramp(.36,.4,t))
  for(let f=0;f<4;f++){const d=z+.027-f*.0165,l=[.042,.048,.045,.036][f],X=x+q*.006,Y=y-.006;put(more(drawn([[X,Y-.05,d,.0088*K],[X-q*.002,Y-.066,d,.0095*K],[X-q*.006,Y-.066-l*.5,d,.0088*K],[X-q*.013,Y-.064-l*.92,d+.001,.007*K],[X-q*.0155,Y-.066-l,d+.001,.002]])),8,10,tint,hand,tips?SKIN:kind)}
  put(more(drawn([[x-q*.004,y-.03,z+.022,.01*K],[x-q*.008,y-.046,z+.036,.0108*K],[x-q*.013,y-.066,z+.042,.0092*K],[x-q*.016,y-.076,z+.043,.003]])),8,8,tips?skin:c,hand,tips?SKIN:kind)
 })
 // The upper part of a body, from the neck to below the waist. `chest` and `belly` say how round it is.
 const crease=(a,t)=>.016*sin(a*9+1)*bell((t-.86)/.16)+.01*sin(a*5)*bell((t-.5)/.2);w.creased=(u,t)=>1+4*crease(u*tau,t)
 w.torso=({chest=1,belly=1,fold=crease}={})=>{const n=b.neck,W=b.wide,m=b.waist,f=(belly-1)*.12;return turned([[n+.015,.064,.06],[n,W-.012,.076],[n-.035,W+.014,.09],[n-.105,W+.017,.101*chest],[mix(n-.105,m,.45),(W+.009)*mix(1,belly,.5),.098*mix(chest,belly,.6),f*.7],[m+.02,(W-.004)*belly,.092*belly,f],[m-.045,(W-.005)*belly,.092*belly,f]],fold)}
 // A coat over the body `S`. `open` tells how far it stands open at the neck, at the waist and at the hem, in parts of the way round, `low` how far down it comes and `out` how wide the hem is.
 w.coat=(S,{tint:[c,d],lining=CREAM,open:[o0,o1,o2]=[0,0,0],low,out,tail,folds,n,band,trim=GOLD,lift=.009})=>{
  const sway=w.sway(1),[,y,z]=S(0,.95),[x]=S(.25,.95),[cut,shade]=w.flared([y,x+lift+.003,z+lift+.003],[low,...out],{open:[o1*tau,o2*tau],tail,folds,n}),C=cut()
  put(piece(S,0,0,0,0,lift,(u,t)=>{const o=mix(o0,o1,t)||.002;return [mix(o,1-o,u),mix(.03,.98,t)]},.02),36,18,blend(c,c,d),w.trunk,0,{shade:(u,t)=>1+4*crease(u*tau,t)})
  put(C,52,14,blend(d,c,c,d),sway,0,{shade});put(off(C,-.005,1),36,6,blend(0xc9a070,lining),sway)
  if(band)w.band(C,.78,.97,band,sway);if(trim){for(const t of band?[.77,.985]:[.985])w.line(C,t,.007,.0065,trim,sway,METAL,64);if(o2)for(const u of [.006,.994])w.edge(C,u,0,.985,.008,.006,trim,sway);if(o0)for(const q of sides)strip(S,each(4,i=>[q*mix(o0,o1,i/3),mix(.05,.98,i/3)]),.008,lift+.004,trim,w.trunk,METAL,14)}
  return C
 }
 // A belt lies on the body that `S` describes.
 w.belt=(S,tint,hold,{t0=0,t1=1,buckle=.05,sign=1}={})=>{
  const m=(t0+t1)/2,h=t1-t0;put(piece(S,0,1,t0,t1,.006,0,1e-9),44,4,tint,hold,LEATHER,{ts:[0,.08,.5,.92,1]});for(const t of [.14,.86])w.line(S,t0+h*t,.003,.0085,STITCH,hold,0)
  if(buckle){put(piece(S,-buckle,buckle,t0-.08*h,t1+.08*h,.013),8,8,GOLD,hold,METAL,{us:edged(4),ts:edged(4)});put(piece(S,-buckle*.64,buckle*.64,t0+.14*h,t1-.14*h,.0155),8,8,tint,hold,LEATHER,{us:edged(4),ts:edged(4)})}
  if(sign)badge(S,0,m,star(.011,2,3),24,.019,GOLD,hold,METAL)
 }
 // A pocket with a flap that comes to a point, on the surface S.
 w.pocket=(S,u,t,wide,tall,tint,flap,hold)=>{
  const a=wide*1.13,f=tall*.42;put(piece(S,u-wide,u+wide,t,t+tall,.008),8,8,tint,hold,0,{us:edged(7),ts:edged(6)});put(piece(S,u-a,u+a,0,1,.014,(p,k)=>[mix(u-a,u+a,p),t-.05+k*(f*.8+f*.48*(1-abs(p*2-1)))]),10,5,flap,hold,0,{us:edged(8),ts:edged(4)})
  strip(S,each(9,i=>[u-a+a*i/4,t-.057+f*.8+f*.46*(1-abs(i/4-1))]),.0055,.0165,GOLD,hold,METAL,24);w.button(S,u,t+f*.42,.009,hold)
 }
 // Neck and ears.
 w.neck=(r=.049)=>put(turned([[b.neck+.085,r,r],[b.neck+.015,r*.97,r*.97,-.004],[b.neck-.035,r*1.2,r*1.13,-.004]]),14,4,b.skin,(x,y)=>[CHEST,HEAD,ramp(b.neck-.005,b.neck+.045,y)],SKIN)
 w.ears=()=>sided(q=>{const x=q*b.head[0]*.985;put(round(x,HY-.02,-.008,.017,.034,.024,.9,(i,o,z)=>[i+q*(z<0?-z*.5:0),o,z*(1+.25*o)]),12,10,b.skin,HEAD,SKIN);if(!rough)put(round(x+q*.013,HY-.018,-.004,.006,.02,.012),8,6,b.blush||0xe39f7c,HEAD,SKIN)})
 // The same surface leaned over, round the middle of the head or some other point.
 w.tipped=(S,ax=0,az=0,[X,Y,Z]=[0,HY,0],ay=0)=>{const c=cos(ax),n=sin(ax),C=cos(az),N=sin(az),k=cos(ay),m=sin(ay);return (u,t)=>{const [x,y,z]=S(u,t),p=x-X,q=z-Z,a=p*k+q*m,d=q*k-p*m,b=(y-Y)*c-d*n;return [X+a*C-b*N,Y+a*N+b*C,Z+(y-Y)*n+d*c]}}
 // A cap with a band, a peak and a badge. `y` says how high above the middle of the head it sits, and `r` how wide it is there.
 // Hair that is made after `under` stays below it.
 const HAT={y:.095,r:.158,tall:.125,ax:-.1,az:0,back:-.008};let hat=null
 w.under=o=>{hat={...HAT,...o}}
 w.cap=o=>{
  const {y,r,tall,wide=1.18,tint=TEAL,low=tint,band=NAVY,trim=GOLD,peak=NAVY,sign=1,ax,az,back}={...HAT,...o}
  const Y=HY+y,k=b.head[2]/b.head[0],row=(h,f,z=back)=>[Y+h*tall,r*f,r*f*k,z],lean=S=>w.tipped(S,ax,az),crease=(a,t)=>.022*sin(a*7+1)*bell((t-.62)/.2)
  const top=lean(turned([row(1,.02),row(1.01,.55),row(.96,wide*.86),row(.8,wide),row(.58,wide*.98),row(.34,1.03),row(.2,1.0)],crease)),ribbon=lean(turned([row(.4,.98),row(.4,1.045),row(.2,1.055),row(0,1.045),row(-.02,.95)]))
  put(top,32,14,blend(tint,tint,low),HEAD);put(ribbon,32,8,band,HEAD);for(const t of [.3,.76])w.line(ribbon,t,.006,.003,trim,HEAD,METAL,40);w.button(top,0,.012,.013,HEAD)
  if(peak!==null){const p=lean(round(0,Y+.004*big,r*k*.66,r*.92,.0085*big,r*.78,.92,(i,o,z)=>[i*(1-.12*max(0,z)),o-3.2*i*i-2.6*max(0,z)**2,z]));put(p,30,10,peak,HEAD,LEATHER);strip(p,each(13,i=>[-.215+.43*i/12,.47]),.006*big,.002*big,trim,HEAD,METAL,26)}
  for(const q of sides)w.button(ribbon,q*.19,.5,.009,HEAD)
  if(sign){badge(ribbon,0,.42,()=>.026*big,20,.005*big,trim,HEAD,METAL);badge(ribbon,0,.42,star(.022*big,2.5,2,.42),20,.0085*big,band,HEAD);badge(ribbon,0,.42,()=>.0055*big,10,.011*big,TEAL,HEAD,GLOW)}
 }
 // A hat with a brim. `dip(a)` tells how far the brim hangs down at each side, and `band` is the colour of the ribbon.
 w.hat=({y=.075,r=.158,tall=.12,top=.84,brim=.12,dip=()=>.03,tint,low=tint,band,ax=-.12,az=0,back=-.01})=>{
  const Y=HY+y,k=b.head[2]/b.head[0],lean=S=>w.tipped(S,ax,az),row=(h,f)=>[Y+h*tall,r*f,r*f*k,back],crown=lean(turned([row(.94,.02),row(1.02,top*.55),row(.98,top*.92),row(.78,top*1.05),row(.4,.97),row(0,1.02),row(-.1,1)],(a,t)=>.03*cos(a*2)*bell((t-.3)/.2)))
  const rim=lean((u,t)=>{const a=u*tau,s=t<.5?t*2:2-t*2,R=r+brim*s;return [sin(a)*R,Y+(t<.5?.007:-.004)-dip(a)*s**1.6,cos(a)*R*k+back]})
  put(crown,30,14,blend(tint,tint,low),HEAD);put(rim,48,14,(u,t)=>through([tint,tint,low,low].map(ink),t),HEAD);w.line(rim,.47,.006,.002,low,HEAD,0,56)
  if(band){w.band(crown,.7,.93,band,HEAD,.005);for(const t of [.69,.94])w.line(crown,t,.005,.0065,GOLD,HEAD,METAL,40)}
  return [crown,rim]
 }
 // A moustache: four locks to a side, from under the nose outwards. The upper ones are longest and turned up by `up`.
 w.moustache=(tint,wide=.075,up=.02,r=.018)=>{const [,h,d]=b.head,y=HY-h*.42;for(const q of sides)for(let i=0;i<4;i++){const k=1.12-.2*i,o=-.0065*i;put(drawn([[q*.003,y+.006+o,d*1.03,r*.45,r*.4],[q*wide*.32*k,y+.004+o*1.5,d*1.085-i*.002,r*.74,r*.6],[q*wide*.74*k,y-.004+o*1.9+up*.25,d*1.0,r*.6,r*.5],[q*wide*1.08*k,y+up*(1-.25*i)+o*2,d*.87,r*.08,r*.08]],[0,0,1]),10,9,tint,HEAD,HAIR,{lift:2})}}
 // A round nose that has seen a lot of weather.
 w.nose=()=>put(round(0,HY-b.head[1]*.2,b.head[2]*1.06,.021,.0175,.019,.95),14,10,blend(0xf0b08c,0xe58d70),HEAD,SKIN)
 // Bushy brows: short locks one behind the other, out and a little down.
 w.brows=(tint,e=15)=>{for(const q of sides)for(let i=0;i<5;i++){const a=10+i*7;w.lock(q*a,e+1.6*i-.5*i*i,q*(a+17),e+5+1.2*i-1.15*i*i,.0105-.0007*i,{out:.075,puff:.045,thick:.75,tint})}}
 // A feather that lies on the surface S: from [u, t] down, `long` and `wide` in parts of the surface, and lifted at its end.
 w.feather=(S,u,t,long,wide,up,tint,hold,slant=0)=>{
  put((a,k)=>{const x=(a-.5)*2,U=u+x*wide*(.7+.3*min(1,k*1.6))+slant*k,V=t+long*k*(.55+.45*sqrt(1-.98*x*x));return plus(S(U,V),facing(S,U,V),up*(.12+.88*k)*(1-.45*x*x))},6,4,tint,hold,HAIR,{lift:2})
 }
 // ── Hair ──
 // Every lock starts at one place on the head and ends at another, both told as [how far round, how high up] in degrees. In between it follows the skull.
 const [hw,hh,hd]=b.head,[low,mid,tip]=b.hair||[0,0,0]
 w.spot=(az,el,r)=>{const a=az*pi/180,e=el*pi/180;return [hw*r*sin(a)*cos(e),HY+hh*r*sin(e),hd*r*cos(a)*cos(e)]}
 // `out` lifts the tip off the head, `puff` the middle, `curl` bends it sideways. Only the locks on top catch the bright ring.
 w.lock=(a0,e0,a1,e1,wide,{out=.12,puff=.09,thick=.4,curl=0,top=0,tint=blend(low,mid,mid,tip),hold=HEAD,drop=0}={})=>{
  const rows=each(8,i=>{const t=i/7,k=[.5,.85,1,1,.88,.68,.4,.03][i]*wide,q=w.spot(mix(a0,a1,t**1.1)+curl*sin(t*pi)*18,mix(e0,e1,t),1.05+puff*sin(t*pi)+out*t*t);q[1]-=drop*t*t
   if(hat){const {y,r,ax,az,back,tall}=hat,R=r*b.head[2]/b.head[0],over=q[1]-HY-y+q[2]*sin(ax)-q[0]*sin(az),l=hypot(q[0]/r,(q[2]-back)/R),s=mix(1,min(1,.79/l),ramp(-.045,.004,over));q[0]*=s;q[2]=back+(q[2]-back)*s;q[1]-=max(0,over-tall*.55)}
   return [...q,k,k*thick]})
  put(drawn(rows,less3(w.spot((a0+a1)/2,(e0+e1)/2,1),HY),a=>-.12*abs(sin(a*1.5))),9,10,tint,hold,HAIR,{lift:top?0:2})
 }
 // What the locks lie on. It stays behind the face.
 w.scalp=(tint=low,k=1)=>put(round(0,HY+.012,-.012,hw*1.05*k,hh*1.03*k,hd*1.05*k,1,(x,y,z)=>{const c=ramp(.15,.62,z)*ramp(.42,-.1,y);return [x*(1-.12*c),y,z-(z>0?c*.32:0)]}),28,20,tint,HEAD,HAIR,{lift:2})
 return {...w,bones,names}
}
// The outline of an oak leaf that points along `a`.
export const oak=(r,a)=>x=>{const k=x-a;return r*(.5+.5*abs(cos(k)))*(1+.17*cos(k*9))*(cos(k)<0?.72:1)}
export const at3=(w,s)=>w.at('hand'+s)
export const less3=(q,y)=>[q[0],q[1]-y,q[2]]
// The front of a head is flat enough to be painted on, the chin small and the cheeks full.
const skull=([w,h,d],{chin=.34,cheek=.05,nose=.016,big=1}={})=>round(0,0,0,1,1,1,1,(x,y,z)=>{
 const low=ramp(.1,-1,y),front=ramp(-.2,.8,z),r=1-chin*low*low*(.55+.45*front)+cheek*bell((y+.36)/.3)*front
 return [x*r*w,y*h*(1+.05*front*low),z*d*(1-.16*low*(1-front)-.07*front*bell((y-.05)/.35))+low*front*d*.05+nose*Math.exp(-(x*x/.012+(y+.2)**2/.02)/big)*ramp(.5,.9,z)]
})

// ── Faces ──────────────────────────────────────────────────────────
// Each is painted four times on one sheet: awake, with closed eyes, glad, and talking.
function face(c,l,mood){
 const {w,h,gap,y}=l,soft=(x,y,r,color,a,k=1)=>{c.save();c.translate(x,y);c.scale(1,k);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,color+a);g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}
 const pen=(color,wide,...p)=>{c.strokeStyle=color;c.lineWidth=wide;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(p[0],p[1]);if(p.length>6)c.bezierCurveTo(...p.slice(2));else c.quadraticCurveTo(...p.slice(2));c.stroke()}
 c.fillStyle=l.skin;c.fillRect(0,0,100,100);l.under?.(c)
 // A bird has a mask of small pale feathers round its eyes.
 if(l.bird)for(const [color,far,n] of [['#e9c795',1.06,30],['#fff1d8',.98,30],['#fffaf0',.8,24]])for(const q of sides){
  const x=50+q*(gap-1),X=w*.8*far,Y=h*.92*far;c.fillStyle=color;c.beginPath();c.ellipse(x,y+3,X,Y,0,0,tau);c.fill()
  for(let i=0;i<n;i++){const a=i/n*tau;c.save();c.translate(x+X*cos(a),y+3+Y*sin(a));c.rotate(a);c.beginPath();c.ellipse(0,0,3.4,2.5,0,0,tau);c.fill();c.restore()}
 }
 // The hair throws its shade on the forehead.
 if(!l.bird&&!l.over){const g=c.createLinearGradient(0,22,0,46);g.addColorStop(0,l.shade+'77');g.addColorStop(1,l.shade+'00');c.fillStyle=g;c.fillRect(0,0,100,46)}
 for(const q of sides){
  const x=50+q*gap,X=n=>x+q*w*n,Y=n=>y+h*n
  soft(50+q*(gap+5),y+h*.82,11,l.cheek,'66',.62)
  for(const i of [-1,0,1])pen(l.cheek+'88',.5,50+q*(gap+5)+i*2.6+.9,y+h*.76,50+q*(gap+5)+i*2.6,y+h*.81,50+q*(gap+5)+i*2.6-.9,y+h*.88)
  if(mood===1||mood===2||l.winks&&mood>2&&q<0){
   const up=mood===2?-1:1;pen(l.lash,2.1,X(-.52),Y(.12+.1*up),X(-.2),Y(.12+up*.36),X(.3),Y(.12+up*.36),X(.58),Y(.1));if(mood===1)pen(l.lash,1.2,X(.58),Y(.1),X(.68),Y(.12),X(.74),Y(.05))
  }else{
   c.save();c.beginPath();c.moveTo(X(-.5),Y(.1));c.bezierCurveTo(X(-.42),Y(-.5),X(.3),Y(-.62),X(.54),Y(-.04));c.bezierCurveTo(X(.52),Y(.36),X(.2),Y(.52),X(-.04),Y(.5));c.bezierCurveTo(X(-.34),Y(.48),X(-.48),Y(.34),X(-.5),Y(.1));c.closePath();c.fillStyle='#fffaf3';c.fill();c.clip()
   // The iris is dark above and glows below, with rays in it, and the sky in it twice.
   const ix=X(-.02),iy=Y(.01),rx=w*.4,ry=h*.52,g=c.createLinearGradient(0,iy-ry,0,iy+ry);l.iris.forEach((s,i)=>g.addColorStop([.15,.55,1][i],s))
   c.fillStyle=g;c.beginPath();c.ellipse(ix,iy,rx,ry,0,0,tau);c.fill()
   for(let i=0;i<22;i++){const a=i/22*tau,k=.55+.35*(i%3)/2;pen(i%2?l.iris[2]+'55':l.iris[0]+'44',.45,ix+rx*.45*cos(a),iy+ry*.45*sin(a),ix+rx*.7*cos(a),iy+ry*.7*sin(a),ix+rx*k*1.05*cos(a),iy+ry*k*1.05*sin(a))}
   c.strokeStyle=l.iris[0];c.lineWidth=1.2;c.beginPath();c.ellipse(ix,iy,rx-.4,ry-.4,0,0,tau);c.stroke()
   c.fillStyle=l.iris[0];c.beginPath();c.ellipse(ix,iy-h*.02,rx*(l.pupil?.[0]||.4),ry*(l.pupil?.[1]||.42),0,0,tau);c.fill()
   soft(ix,iy+ry*.68,rx*.75,l.iris[2],'ee',.55)
   const s=c.createLinearGradient(0,Y(-.55),0,Y(-.02));s.addColorStop(0,'#2a1830bb');s.addColorStop(1,'#2a183000');c.fillStyle=s;c.fillRect(X(0)-w,Y(-.6),2*w,h*.6)
   c.fillStyle='#fff';c.beginPath();c.ellipse(ix-w*.14,iy-ry*.36,rx*.34,ry*.24,-.3,0,tau);c.fill();c.beginPath();c.ellipse(ix+w*.16,iy+ry*.38,rx*.16,ry*.12,0,0,tau);c.fill();c.beginPath();c.ellipse(ix+w*.13,iy-ry*.5,rx*.09,ry*.07,0,0,tau);c.fill()
   c.restore()
   if(l.old){
    // Old eyes: the upper lid is heavy and sinks towards the outside, with a fine line for an edge and a fold above.
    c.fillStyle=l.skin;c.beginPath();c.moveTo(X(-.62),Y(.1));c.bezierCurveTo(X(-.5),Y(-.8),X(.34),Y(-.9),X(.74),Y(.2));c.bezierCurveTo(X(.5),Y(-.2),X(-.12),Y(-.52),X(-.62),Y(.1));c.fill();soft(X(.1),Y(-.5),w*.62,l.shade,'44',.5)
    pen(l.lash,1.35,X(-.57),Y(.12),X(-.22),Y(-.4),X(.3),Y(-.32),X(.66),Y(.17));pen(l.shade+'cc',.8,X(-.52),Y(-.42),X(-.1),Y(-.86),X(.42),Y(-.72),X(.8),Y(-.06));continue
   }
   c.fillStyle=l.lash;c.beginPath();c.moveTo(X(-.57),Y(.12));c.bezierCurveTo(X(-.47),Y(-.62),X(.3),Y(-.78),X(.62),Y(-.16));c.lineTo(X(.78),Y(-.24));c.quadraticCurveTo(X(.7),Y(-.04),X(.53),Y(.06));c.bezierCurveTo(X(.3),Y(-.52),X(-.34),Y(-.43),X(-.57),Y(.12));c.fill()
   pen(l.lash,1,X(.6),Y(-.1),X(.72),Y(-.06),X(.8),Y(-.12));pen(l.lash+'aa',.7,X(.5),Y(.2),X(.38),Y(.46),X(.1),Y(.53));pen(l.shade+'aa',.7,X(-.34),Y(-.66),X(.1),Y(-.9),X(.6),Y(-.48))
  }
  // Brows go up when somebody is glad.
  if(l.old)continue
  const b=mood===2?-1.6:0,o=.12*((l.bold||1)-1);c.fillStyle=l.brow;c.beginPath();c.moveTo(X(-.5),Y(-.88-o)+b);c.quadraticCurveTo(X(.1),Y(-1.24-o)+b,X(.68),Y(-.88)+b);c.quadraticCurveTo(X(.1),Y(-1.07+o)+b,X(-.52),Y(-.76+o)+b);c.fill()
  if(l.dots)for(const [i,k] of [[-.5,.94],[-.2,1.06],[.12,.98],[-.62,1.12],[-.05,1.18]]){c.fillStyle=l.shade+'66';c.beginPath();c.arc(X(i),Y(k)-2,.62,0,tau);c.fill()}
 }
 if(l.bird)return
 if(l.over)return l.over(c,l,mood,pen)
 // The years show at the corners of the eyes, below them, and beside the nose.
 if(l.old){
  soft(50,y+9,8.5,l.cheek,'66',.8)
  for(const q of sides){
   const X=n=>50+q*(gap+w*n),Y=n=>y+h*n;for(const i of [-1,0,1])pen(l.shade+'99',.65,X(.8),Y(.14+i*.09),X(.98),Y(.13+i*.17),X(1.16),Y(.04+i*.34))
   pen(l.shade+'88',.75,X(-.42),Y(.66),X(-.06),Y(.92),X(.34),Y(.86),X(.6),Y(.56));pen(l.shade+'99',.9,50+q*7,y+11.5,50+q*11.5,y+14,50+q*14.5,y+19)
  }
 }
 pen(l.shade+'99',.9,48.9,y+14,50.4,y+15.7,51.7,y+14.1);soft(50,y+11.6,2,'#ffffff','66')
 const m=y+24.5
 if(mood===2){c.fillStyle='#8f3a2e';c.beginPath();c.moveTo(43.5,m-1);c.quadraticCurveTo(50,m+1,56.5,m-1);c.quadraticCurveTo(54,m+7,50,m+7);c.quadraticCurveTo(46,m+7,43.5,m-1);c.fill();c.fillStyle='#f0836e';c.beginPath();c.ellipse(50,m+5.4,3.4,1.7,0,0,tau);c.fill()}
 else if(mood===3){c.fillStyle='#8f3a2e';c.beginPath();c.ellipse(50,m+1.4,3.1,2.6,0,0,tau);c.fill();c.fillStyle='#f0836e';c.beginPath();c.ellipse(50,m+2.8,2,1.1,0,0,tau);c.fill()}
 else{pen(l.lip,1.15,45.2,m,50,m+2.8,54.8,m);pen(l.shade+'66',.8,48.2,m+3.8,50,m+4.4,51.8,m+3.8)}
}

// ── Putting one together ───────────────────────────────────────────
// Between two parts of a figure there is a `yield`, so that the finer version can be made a little at a time while the game goes on.
// Every part of one figure, one after another. What comes out at the end is the skin.
export function* sculpt(who,rough){const w=tailor(who,rough);for(const _ of wear[who](w))yield;return w.s.done()}
const build=(T,{p,n,c,uv,j,index})=>{const g=new T.BufferGeometry(p,uv,index);for(const [k,list] of [['normal',n],['color',c]])g.setAttribute(k,new T.Float32BufferAttribute(list,3));if(j)g.setAttribute('joint',new T.BufferAttribute(new Uint8Array(j),4));return g}
// Something that needs no bones, because the graphics card moves it.
export function cast(T,who){const it=sculpt(who,true);for(;;){const {done,value}=it.next();if(done)return build(T,{...value,uv:null,j:null})}}
export function figures({T,paint}){
 const kinds={},all=[],cloth=new T.MeshLambertMaterial({vertexColors:true});cloth.cel=true
 const none=build(T,{p:[0,0,0],n:[0,1,0],c:[1,1,1],uv:[0,0],j:[0,0,0,0],index:[0,0,0]})
 const kind=who=>kinds[who]??=(()=>{
  const b=plan[who],bones=joints(b),names=Object.keys(bones),l=looks[who],{plain}=b;if(!l)return {who,bones,names,plain}
  const h=skin(),[w,hh,d]=b.head;h.put(skull(b.head,b.skull),40,32,0xffffff,0,SKIN);const {p,n,uv,index,c}=h.done()
  // The face is laid on from the front. What looks back gets the plain edge of the sheet. Light falls on it as if it were nearly flat, so the nose throws no hard shade.
  for(let i=0;i<p.length/3;i++){const [x,y,z]=p.slice(i*3,i*3+3),q=[x/w*.62,y/hh*.4,z/d],l=hypot(...q);uv[i*2]=z<0?(x<0?.005:.995):.5+x/w*.495;uv[i*2+1]=.5+y/hh*.495;for(let k=0;k<3;k++)n[i*3+k]=q[k]/l}
  const map=paint(c=>{for(let i=0;i<4;i++){c.save();c.scale(.5,.5);c.translate(i%2*100,(i>>1)*100);c.beginPath();c.rect(0,0,100,100);c.clip();face(c,l,i);c.restore()}});map.repeat.set(.5,.5)
  return {who,bones,names,skirt:b.skirt,map,face:build(T,{p,n,c,uv,index}),centre:[0,b.neck+b.head[1]*1.024-bones.head[2],0]}
 })()
 function make(who,scale=1){
  const of=kind(who),group=new T.Group,bones=of.names.map(()=>new T.Group),rest=of.names.map(n=>of.bones[n].slice(1)),B=Object.fromEntries(of.names.map((n,i)=>[n,bones[i]]))
  of.names.forEach((n,i)=>{const [up,...at]=of.bones[n],from=up?of.bones[up].slice(1):[0,0,0];(B[up]||group).add(bones[i]);bones[i].position.set(...at.map((v,k)=>v-from[k]))})
  const body=new T.Skin(none,cloth,bones,rest),f={who,of,group,bones:B,body,rest:{},n:all.length,look:0,seen:false};group.add(body);group.scale.setScalar(scale)
  if(of.map){
   const m=new T.MeshLambertMaterial({vertexColors:true,map:of.map});m.cel=true;m.slide=new T.Vector2(0,.5);f.face=new T.Mesh(of.face,m);f.face.position.set(...of.centre);B.head.add(f.face)
   f.mood=i=>m.slide.set(i%2/2,i>1?0:.5)
  }
  for(const o of [body,f.face])if(o){o.castShadow=true;o.raycast=()=>{}}
  // A group that goes along with a bone, for what somebody carries. Places in it are measured from the feet, as on the figure itself.
  f.on=n=>{const g=new T.Group;g.position.set(...of.bones[n].slice(1).map(v=>-v));B[n].add(g);return g}
  // How somebody holds themself, as turns of their bones. It stays until the next one.
  f.pose=(p={})=>{f.rest=p;for(const n of of.names)B[n].rotation.set(...p[n]||[0,0,0]);return f}
  // The same person in other clothes.
  f.change=to=>{if(f.of.who!==to){f.of=kind(to);body.geometry=none}}
  f.also=plan[who].also?.(f);all.push(f);return f
 }
 // Nobody is modelled before they are needed. Whoever comes into the picture gets the rough version at once. Those who are seen large get the fine one,
 // `most` of them at a time, and what is left of `ms` milliseconds goes into the rough versions of all the others. Tells whether there is more to do.
 function dress(cam,tall,ms,most=3){
  const until=performance.now()+ms,near=[],at=new T.Vector3,size=cam.projectionMatrix.elements[5]*tall*.7
  const work=(k,key)=>{const job=k.job?.key===key?k.job:k.job={key,it:sculpt(k.who,key==='low')};for(;;){const {done,value}=job.it.next();if(done){k[key]=build(T,value);k.job=null;return true}if(performance.now()>until)return false}}
  for(const f of all){
   let o=f.group;while(o.visible&&o.parent)o=o.parent
   f.seen=o.visible&&o instanceof T.Scene;if(!f.seen)continue
   const k=f.of;while(!k.low)work(k,'low')
   f.body.geometry=f.body.low=k.low;f.group.getWorldPosition(at);const big=size/at.distanceTo(cam.position);if(big>300&&!k.plain)near.push([big,f])
  }
  let left=false
  for(const [,f] of near.sort((a,b)=>b[0]-a[0]).slice(0,most)){const k=f.of;if(k.fine||(left?false:work(k,'fine')))f.body.geometry=k.fine;else left=true}
  if(!left)for(const f of all)if(!f.of.low&&!work(f.of,'low')){left=true;break}
  return left
 }
 return {make,dress,all}
}
