// The people who live only in Bellweather: Grandpa, Wilf without his jacket, Pip in the spare cap, and the feather from the secret letter.
// Those who are in both games stand in ../common/people.js, and how all of them are put together in ../common/figures.js.
import {plan,wear,looks,grown,star,HAIR,METAL,GLOW,GOLD,CREAM,TEAL} from '../common/figures.js'
import {sin,cos,min,abs,pi,tau,bell,sides,each,through,turned,drawn,round,piece,off,mix,ramp,ink,blend} from '../common/sculpt.js'
import '../common/people.js'
import '../common/beasts.js'
import './beasts.js'
export {figures,cast} from '../common/figures.js'

plan.plume={neck:0,head:[1,1,1],bones:{hip:['',0,0,0]}}
plan.capped=plan.pip;looks.capped=looks.pip;plan.baker=plan.wilf;looks.baker=looks.wilf
plan.grandpa=grown({neck:1.11,wide:.135,skin:0xf3c6a2,hair:[0xa8a39c,0xdedad2,0xffffff],skull:{nose:.034,big:2.2},more:{cape:['chest',0,1.05,-.1]}})
looks.grandpa={skin:'#f3c6a2',shade:'#b8604a',iris:['#0f3a48','#1b8488','#8ff0d6'],lash:'#4a3a34',brow:'#0000',cheek:'#ee7a60',lip:'#0000',w:17,h:15,gap:20.5,y:55.5,old:1}
Object.assign(wear,{
 // What the secret letter was sealed with.
 *plume(w){
  const {put,B}=w,hold=B('hip'),S=drawn([[0,0,0,.012],[.0,.1,0,.05,.012],[.004,.26,-.02,.074,.014],[.03,.42,-.06,.05,.011],[.07,.52,-.1,.004,.004]]);put(S,12,14,(u,t)=>through([0x2c7fc4,0x58b7e8,0x9fe0ff].map(ink),ramp(0,1,t)),hold,HAIR,{lift:2,shade:(u,t)=>1-.18*abs(sin(t*40+abs(u*2%1-.5)*9))})
  w.strip(S,each(9,i=>[0,.03+i/8*.94]),.012,.004,0xe9f8ff,hold,0,14)
 },
 // At the oven, and at supper.
 *baker(w){yield* wear.wilf(w,1)},
 // The keeper of the clock: a grey coat with brass buttons and a cape like Pip's, soot on the cuffs, a cap, round spectacles and a beard.
 *grandpa(w){
  const {b,B,put,strip,badge,CHEST,HIP,HEAD,HY,trunk,j}=w,GREY=0x9a8f80,DEEP=0x6d6358,SEA=0x23807f,SOOT=0x2d2a2c,sway=w.sway(1),n=b.neck,m=b.waist
  w.legs(blend(0x4b4650,0x57515c,0x3c3842),.068,.067,.13);w.boots({top:.2,tint:0x4f3b30,low:0x35271f,dark:0x281d18,laces:2,fold:0,strap:0,wide:1.05})
  put(turned([[.72,.116,.1],[.64,.116,.1],[.56,.09,.085],[.5,.03,.03]]),24,8,0x4b4650,HIP)
  const S=w.torso({chest:1.08,belly:1.08});put(S,34,18,(u,t)=>through([SEA,SEA,0x155b5e].map(ink),t),trunk,0,{shade:w.creased})
  // The waistcoat: two points, brass buttons, and a watch on a chain that is always seven minutes past.
  const [vest]=w.flared([m-.04,.121,.108],[m-.13,.128,.118],{tail:a=>.045*bell((min(a,tau-a)-.32)/.2)-.03,late:1});put(vest(),40,5,blend(0x1b6d6e,0x155b5e),HIP);w.line(vest(),.95,.005,.003,GOLD,HIP,METAL,50);for(let i=0;i<4;i++)w.button(S,0,.4+i*.155,.0095,trunk);strip(S,[[.0,.3],[.0,.99]],.003,.004,0x155b5e,trunk,0,14)
  {const L=each(13,i=>{const k=i/12;return S(mix(.005,.105,k),.86+.12*sin(k*pi))});for(let i=0;i<13;i++)put(round(L[i][0],L[i][1],L[i][2]+.007,.0055,.0045,.003),6,4,GOLD,HIP,METAL);const [x,y,z]=[.06,m-.075,.128];put(round(x,y,z,.022,.022,.007),18,7,GOLD,HIP,METAL);put(round(x,y,z+.0045,.0175,.0175,.005),16,6,CREAM,HIP);for(const [a,l] of [[2.65,.011],[.65,.0145]])put(drawn([[x,y,z+.0098,.0012],[x+sin(a)*l,y+cos(a)*l,z+.0098,.0012]],[0,0,1]),5,2,SOOT,HIP)}
  yield
  const coat=w.coat(S,{tint:[GREY,DEEP],open:[.055,.1,.13],low:.25,out:[.235,.22],lining:0xd9b98a,band:DEEP,folds:.06,n:8,lift:.016,tail:a=>.05*bell((abs(a-pi)-.45)/.4)})
  for(let i=0;i<20;i++)badge(coat,(i+.5)/20,.875,i%2?()=>.0045:star(.0125,2,4,.3),i%2?8:18,.0068,GOLD,sway,METAL)
  for(const q of sides)for(let i=0;i<5;i++)w.button(off(S,.016),q*(.078+.0095*i),.3+i*.165,.0125,trunk);for(const u of [.16,.84])w.pocket(coat,u,.2,.05,.26,GREY,DEEP,sway)
  put(piece(turned([[m+.01,.14,.125],[m-.03,.146,.13]]),.27,.73,0,1,.01,0,.02),28,4,DEEP,HIP);for(const u of [.31,.69])w.button(off(turned([[m+.01,.14,.125],[m-.03,.146,.13]]),.01),u,.5,.012,HIP)
  w.sleeves(blend(GREY,GREY,DEEP),.054,.86);w.cuffs(blend(DEEP,0x4a4340,SOOT),.94);w.hands(0x5b4637,1,1)
  yield
  // The cape, with the same clock on the back as Pip's.
  const part=t=>.36+.5*t,wave=(a,t)=>ramp(.3,1,t)*(.03*cos(a*6)+.02*sin(a*9+1)),turn=(u,t)=>mix(part(t),tau-part(t),u),rows=[[.07,.066],[.13,.095],[.19,.12],[.232,.14],[.26,.158]]
  const cape=(u,t)=>{const a=turn(u,t),[x,z]=through(rows,t),k=1+wave(a,t);return [sin(a)*x*k,n+.012-.27*t**1.1-.05*bell((a-pi)/.6)*ramp(.4,1,t),cos(a)*z*k]},drape=(x,y,z)=>z<-.03&&abs(x)<.2?[CHEST,B('cape'),ramp(n-.03,n-.2,y)*ramp(-.03,-.08,z)*ramp(.2,.1,abs(x))]:[CHEST,B(x<0?'armR':'armL'),.5*ramp(.06,.2,abs(x))*ramp(n-.01,n-.1,y)]
  put(cape,52,16,blend(GREY,GREY,DEEP),drape,0,{shade:(u,t)=>1+2*wave(turn(u,t),t)});put(off(cape,-.005,1),40,7,0xd9b98a,drape);w.band(cape,.86,.97,DEEP,drape);for(const t of [.855,.98])w.line(cape,t,.0065,.0065,GOLD,drape,METAL,66);for(const u of [.006,.994])w.edge(cape,u,.04,.98,.008,.006,GOLD,drape)
  const dial=(a,r)=>[.5-sin(a)*r,.55-cos(a)*r*3.7],hand=(a,r)=>strip(cape,[[.5,.55],dial(a,r)],.007,.0095,GOLD,drape,METAL,3);for(let i=0;i<12;i++)badge(cape,...dial(i/12*tau,.041),i%3?()=>.0036:star(.008,2,1,.4),i%3?8:12,.0065,GOLD,drape,METAL);for(const r of [.053,.057])strip(cape,each(33,i=>dial(i/32*tau,r)),.0035,.006,GOLD,drape,METAL,56);hand(3.65,.022);hand(.5,.031);badge(cape,.5,.55,()=>.0075,12,.01,TEAL,drape,GLOW)
  // A turned up collar, and a soft cravat.
  const stand=(u,t)=>{const a=mix(.55,tau-.55,u),h=t*(.075-.03*bell(min(u,1-u)/.1));return [sin(a)*(.072+.04*t),n+h,cos(a)*(.068+.04*t)]};put(stand,36,6,DEEP,CHEST);put(off(stand,-.005,1),36,6,GREY,CHEST);strip(stand,each(17,i=>[.006+.988*i/16,.97]),.0065,.004,GOLD,CHEST,METAL,44)
  w.neck(.05);w.ears();w.scalp(b.hair[1])
  yield
  const cap={y:.072,r:.16,tall:.115,wide:1.2,tint:0x35404f,low:0x232c38,band:0x1f2833,peak:0x1b232d,ax:-.12,az:-.05};w.under(cap)
  for(let i=0;i<10;i++)w.lock(180+(i-4.5)*22+j(6),28,180+(i-4.5)*24+j(10),-34+j(10),.034,{out:.2+j(.1),puff:.12});for(const q of sides){w.lock(q*74,28,q*74,-20,.03,{out:.2,puff:.14});w.lock(q*88,26,q*92,-32,.034,{out:.28,puff:.14})}
  // The beard comes down in two layers, and the moustache lies on it.
  for(const [N,e,o,l,W] of [[11,-46,.34,-62,.036],[9,-26,.3,-56,.034],[7,-22,.2,-46,.03]])for(let i=0;i<N;i++){const k=(i/(N-1)-.5)*2,a=k*(N>10?88:N>8?74:52);w.lock(a,e+14*k*k,a*.62+j(5),l-14*(1-k*k)+j(4),W,{out:o*(1-.35*k*k)+j(.05),puff:.05,thick:.55,drop:(N>10?.1:.05)*(1-k*k)})}
  for(const q of sides)w.lock(q*70,2,q*74,-40,.028,{out:.16,puff:.08,thick:.5});w.moustache(blend(0xffffff,0xf1ede6,0xcfc9bf),.08,-.012,.02)
  w.brows(0xfaf5ea,14);w.nose()
  yield
  w.cap(cap)
  // Spectacles.
  const [p,h,d]=b.head,y=HY-h*.115;for(const q of sides){const x=q*p*.41,z=d*1.0;put((u,t)=>{const a=t*tau,c=u*tau,r=.041+.0032*cos(c);return [x+r*sin(a),y+r*cos(a)*.98,z+.0032*sin(c)-abs(x+r*sin(a))**2*3.2+.008]},6,30,GOLD,HEAD,METAL);put(drawn([[q*(p*.41+.041),y+.006,z-.048,.003],[q*p*.96,y+.008,z*.6,.003],[q*p*1.03,y+.004,-.01,.003]],[0,1,0]),6,8,GOLD,HEAD,METAL)}
  put(drawn([[-.021,y+.004,d*1.045,.003],[0,y+.014,d*1.075,.003],[.021,y+.004,d*1.045,.003]],[0,1,0]),6,8,GOLD,HEAD,METAL)
 },
 // The spare cap is a size too small.
 *capped(w){const cap={tint:0x168883,low:0x0f6a68,az:-.14,ax:-.12};w.under(cap);yield* wear.pip(w,1);w.cap(cap)}
})
