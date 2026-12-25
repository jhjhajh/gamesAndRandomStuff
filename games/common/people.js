// The people who are in both games: Pip, Mica, Rosa, Wilf, Edda, Nils, Ines and Otto. How they are put together stands in figures.js.
// Whoever is in only one of the games is in the folder of that game.
import {plan,wear,looks,grown,ring,star,oak,at3,HAIR,METAL,SKIN,LEATHER,GLOW,GOLD,CREAM,NAVY,NIGHT,HIDE,DARK,RED,TEAL,STITCH} from './figures.js'
import {sin,cos,sqrt,max,min,abs,pi,tau,bell,sides,each,through,turned,drawn,round,piece,edged,facing,off,plus,mix,ramp,ink,blend} from './sculpt.js'

// ── Bones and sizes ────────────────────────────────────────────────
plan.pip={hip:.56,knee:.3,ankle:.075,waist:.7,neck:.985,wide:.112,reach:.36,legs:.064,head:[.148,.166,.152],skin:0xf6cda8,hair:[0x55301f,0x7f4a2b,0xc07a42],more:{
  tail0:['chest',.085,.985,-.09],tail1:['tail0',.135,.87,-.15],tail2:['tail1',.15,.74,-.17],tie0:['chest',.05,.985,-.11],tie1:['tie0',.088,.88,-.165],bag:['hip',-.15,.64,-.05],
  cape:['chest',0,.93,-.1],braid:['head',.14,1.1,.07]
}}
plan.rosa=grown({skirt:1,neck:1.08,wide:.112,legs:.06,skin:0xf4c8a4,hair:[0x4a2620,0x74402e,0xb06a44]})
plan.edda=grown({skirt:1,neck:1.07,wide:.108,legs:.058,skin:0xf6ceb0,hair:[0xa9a5bd,0xdcd8e6,0xffffff],more:{braid:['chest',.1,.98,.06]}})
plan.nils=grown({hip:.67,knee:.355,waist:.83,neck:1.14,wide:.136,legs:.074,head:[.148,.165,.152],skin:0xe2a87c,hair:[0x7a4f2a,0xb07c40,0xe0b266]})
plan.ines=grown({skirt:1,neck:1.05,wide:.108,legs:.058,skin:0xf2c5a0,hair:[0x2c1d1d,0x4a3128,0x7d5540]})
plan.otto={hip:.35,knee:.19,ankle:.06,waist:.45,neck:.63,wide:.09,reach:.25,legs:.05,head:[.142,.145,.142],skull:{chin:.24,cheek:.1},skin:0xf6cba8,hair:[0x3a2620,0x5b3b2a,0x8f6040]}
plan.wilf=grown({skirt:1,hip:.6,knee:.32,waist:.76,neck:1.06,wide:.148,legs:.08,head:[.162,.165,.16],skull:{nose:.036,big:2.6,cheek:.07},skin:0xf6bf9c,hair:[0xb9b2a8,0xe9e4da,0xffffff]})
// A bird has wings for arms, and a beak that opens.
plan.mica={neck:.59,head:[.4,.375,.385],skull:{chin:.06,cheek:.03,nose:0},big:2.3,bones:{
 hip:['',0,.42,0],chest:['hip',0,.6,0],head:['chest',0,.84,0],beak:['head',0,.9,.34],bag:['chest',-.3,.62,.26],tail:['hip',0,.36,-.36],
 ...Object.fromEntries(sides.flatMap(s=>{const n=s<0?'R':'L';return [['wing'+n,['chest',s*.36,.76,-.02]],['tip'+n,['wing'+n,s*.46,.46,-.08]],['leg'+n,['hip',s*.15,.2,.02]],['foot'+n,['leg'+n,s*.15,.05,.03]]]}))
}}

// ── Who wears what ─────────────────────────────────────────────────
Object.assign(wear,{
 // An orange travelling coat with a cape, a postbag, and a scarf that is slightly too long.
 *pip(w,capped){
  const {b,B,put,strip,badge,CHEST,HIP,HEAD,HY,trunk,j}=w,ORANGE=0xf2832e,SUN=0xf9963f,DEEP=0xd65c1c,sway=w.sway()
  // Wide shorts over dark stockings, and tall boots.
  put(turned([[.67,.1,.085],[.61,.106,.09],[.55,.096,.085],[.49,.06,.068],[.45,.02,.03]]),28,10,NAVY,HIP);w.legs(blend(0x3c4258,0x4a5170,0x343a50),.06,.05,.22);w.boots()
  w.sided((q,n)=>{
   const x=q*b.legs,leg=B('leg'+n),puff=(a,t)=>.03*sin(a*9+1)*ramp(.4,1,t);put(drawn([[x*.95,.6,0,.07,.082],[x*1.02,.53,0,.076,.086],[x*1.08,.46,.002,.079,.086],[x*1.1,.405,.004,.074,.08]],[0,0,1],puff),28,10,blend(NAVY,NAVY,NIGHT),leg,0,{shade:(u,t)=>1+2*puff(u*tau,t)})
   const S=turned([[.412,.07,.076,.004,x*1.1],[.415,.079,.085,.004,x*1.1],[.395,.081,.087,.004,x*1.1],[.378,.078,.084,.004,x*1.1],[.38,.06,.065,.004,x*1.1]]);put(S,24,7,CREAM,leg);w.line(S,.45,.006,.0025,GOLD,leg,METAL,28);w.button(S,.25*q,.45,.009,leg)
  })
  yield
  // The coat, closed with two rows of buttons.
  const crease=(a,t)=>.016*sin(a*9+1)*bell((t-.86)/.16)+.01*sin(a*5)*bell((t-.5)/.2),body=turned([[1,.064,.06],[.985,.1,.076],[.95,.126,.09],[.88,.129,.101],[.8,.121,.098],[.72,.108,.091],[.655,.107,.091]],crease)
  put(body,40,20,blend(ORANGE,ORANGE,ORANGE,DEEP),trunk,0,{shade:(u,t)=>1+4*crease(u*tau,t)});put(piece(body,0,0,0,0,.006,(u,t)=>[mix(-1,1,u)*(.1-.035*t),mix(.12,.99,t)]),8,14,SUN,trunk,0,{us:edged(6),ts:edged(12)})
  for(const q of sides){strip(body,[[q*.099,.14],[q*.084,.5],[q*.066,.98]],.0065,.0085,GOLD,trunk,METAL,16);for(let i=0;i<3;i++)w.button(body,q*(.066-.007*i),.36+i*.165,.0115,trunk)}
  // Its skirts: open in front, with two tails behind. Below the hem hangs a finger of lace.
  const [cut,shade]=w.flared([.668,.111,.094],[.468,.2,.185],{open:[.09,.59],tail:a=>.15*bell((abs(a-pi)-.5)/.48)}),coat=cut(),lace=cut(.026,-.004)
  put(coat,60,16,blend(DEEP,ORANGE,ORANGE,DEEP),sway,0,{shade});put(off(coat,-.005,1),48,8,blend(0xc9a070,CREAM,CREAM),sway);put(lace,96,4,CREAM,sway,0,{ts:[.7,.8,.9,.96,1]});put(off(lace,-.002,1),48,2,0xe8d0a6,sway,0,{ts:[.7,.85,1]})
  w.band(coat,.74,.975,NAVY,sway);for(const t of [.735,.985])w.line(coat,t,.007,.0065,GOLD,sway,METAL,80);for(const u of [.006,.994])w.edge(coat,u,0,.985,.008,.006,GOLD,sway)
  for(let i=0;i<18;i++){badge(coat,(i+.5)/18,.86,star(.0135,2,4,.3),20,.0065,GOLD,sway,METAL);if(i)badge(coat,i/18,.86,()=>.0045,8,.0065,CREAM,sway)}
  for(const u of [.105,.895])w.pocket(coat,u,.34,.055,.3,SUN,NAVY,sway)
  yield
  // Two belts, one of them loose, and a roll of letters tied on behind.
  w.belt(turned([[.7,.112,.096],[.685,.114,.098],[.655,.115,.099],[.64,.118,.102]]),HIDE,HIP)
  const sling=turned([[.65,.12,.104],[.62,.127,.11],[.59,.135,.118]]),slant=each(25,i=>[i/24,.5+.42*sin(i/24*tau+.5)]);strip(sling,slant,.02,.011,DARK,HIP,LEATHER,60);strip(sling,slant,.004,.0125,GOLD,HIP,METAL,60)
  const roll=drawn([[-.062,.617,-.132,.004],[-.06,.617,-.132,.02],[0,.617,-.14,.021],[.06,.617,-.132,.02],[.062,.617,-.132,.004]],[0,0,-1]);put(roll,14,10,CREAM,HIP);badge(roll,0,.5,()=>.009,12,.003,RED,HIP);for(const x of [-.028,.028])put(drawn([[x-.005,.617,-.137,.0205],[x-.005,.617,-.137,.0232],[x+.005,.617,-.137,.0232],[x+.005,.617,-.137,.0205]],[0,0,-1]),14,3,RED,HIP)
  w.sleeves(blend(ORANGE,ORANGE,ORANGE,DEEP));w.cuffs(NAVY);w.hands(HIDE,1,1)
  yield
  // The cape: open in front, down to a point behind, with a wide dark collar and a clock sewn on the back.
  const part=t=>.12+.62*t**1.6,wave=(a,t)=>ramp(.3,1,t)*(.035*cos(a*6)+.02*sin(a*10+1)),turn=(u,t)=>mix(part(t),tau-part(t),u),rows=[[.068,.064],[.118,.086],[.17,.108],[.206,.126],[.23,.144],[.246,.16]]
  const cape=(u,t)=>{const a=turn(u,t),[x,z]=through(rows,t),k=1+wave(a,t);return [sin(a)*x*k,1-.225*t**1.12-.055*bell((a-pi)/.55)*ramp(.4,1,t)+.03*ramp(.09,0,min(u,1-u))*ramp(.55,1,t),cos(a)*z*k]}
  // In front and at the sides it lies on the arms, behind it can fly.
  const drape=(x,y,z)=>z<-.03&&abs(x)<.2?[CHEST,B('cape'),ramp(.97,.8,y)*ramp(-.03,-.08,z)*ramp(.2,.1,abs(x))]:[CHEST,B(x<0?'armR':'armL'),.5*ramp(.05,.2,abs(x))*ramp(.98,.9,y)]
  put(cape,56,18,blend(ORANGE,SUN,ORANGE,DEEP),drape,0,{shade:(u,t)=>1+2*wave(turn(u,t),t)});put(off(cape,-.005,1),44,8,blend(0xc9a070,CREAM),drape)
  w.band(cape,.83,.975,CREAM,drape);for(const t of [.825,.985])w.line(cape,t,.007,.0065,GOLD,drape,METAL,70);for(const u of [.005,.995])w.edge(cape,u,.05,.985,.008,.006,GOLD,drape)
  for(let i=0;i<26;i++)badge(cape,(i+.5)/26,.902,i%2?()=>.004:star(.0125,2,2,.4),i%2?8:16,.0055,i%2?RED:NAVY,drape)
  const flap=u=>.29+.05*bell((u-.5)/.16)+.06*bell((min(u,1-u)-.12)/.07);put(piece(cape,0,0,0,0,.009,(u,t)=>[mix(.004,.996,u),flap(u)*t],.015),60,8,NAVY,drape,0,{ts:edged(6)});strip(cape,each(41,i=>[mix(.004,.996,i/40),flap(i/40)*.86]),.005,.011,GOLD,drape,METAL,90)
  const dial=(a,r)=>[.5-sin(a)*r,.6-cos(a)*r*4.1],hand=(a,r)=>strip(cape,[[.5,.6],dial(a,r)],.0065,.0095,GOLD,drape,METAL,3)
  for(let i=0;i<12;i++)badge(cape,...dial(i/12*tau,.0383),i%3?()=>.0034:star(.0075,2,1,.4),i%3?8:12,.0065,GOLD,drape,METAL);strip(cape,each(33,i=>dial(i/32*tau,.0495)),.0045,.006,GOLD,drape,METAL,56);hand(0,.026);hand(2.1,.018);badge(cape,.5,.6,()=>.007,12,.01,TEAL,drape,GLOW)
  for(const q of sides)w.twig(cape,[[.5+q*.05,.8],[.5+q*.08,.7],[.5+q*.088,.54],[.5+q*.07,.4]],.0115,drape,7)
  yield
  // The clasp is a small clock with a light in it.
  const y=.93,z=.128;put(round(0,y,z,.027,.027,.011),24,10,GOLD,CHEST,METAL);put(round(0,y,z+.006,.0205,.0205,.009),20,8,blend(0x9ff5e6,TEAL),CHEST,GLOW)
  for(const q of sides){put(drawn([[q*.024,y+.006,z-.002,.004],[q*.05,y+.012,z-.012,.0045],[q*.072,y+.03,z-.03,.004]],[0,1,0]),8,8,GOLD,CHEST,METAL);put(drawn([[q*.006,y-.024,z,.0075,.002],[q*.012,y-.05,z+.004,.009,.002],[q*.02,y-.083,z+.002,.0105,.002],[q*.021,y-.084,z+.002,.002,.002]]),8,6,RED,CHEST)}
  // The scarf goes round once. Both ends are on bones of their own.
  const knit=(a,t)=>.05*sin(a*9+t*5)+.025*sin(a*23),wool=(u,t)=>1+2*knit(u*tau,t)-.25*ramp(.7,1,t),scarf=turned([[1.015,.072,.068],[1.032,.098,.095],[1.012,.117,.113],[.984,.12,.115],[.966,.1,.092]],knit);put(scarf,72,12,CREAM,CHEST,0,{shade:wool})
  for(const u of [.09,.27,.44,.63,.8])put(piece(scarf,u,u+.045,0,1,.0045),6,12,RED,CHEST,0,{us:edged(3),shade:(k,t)=>wool(u+.045*k,t)})
  for(const [list,wide,...line] of [[['tail0','tail1','tail2'],.037,[.085,1,-.075],[.125,.93,-.128],[.142,.84,-.16],[.15,.735,-.172],[.156,.61,-.176]],[['tie0','tie1'],.033,[.05,1,-.1],[.082,.935,-.148],[.092,.87,-.17],[.098,.8,-.18]]]){
   const S=drawn(line.map((p,i)=>[...p,wide*(i?1:.7),.012]),[0,0,-1]),hold=(x,y,z,u,t)=>{const k=t*(list.length-.4),i=min(list.length-1,k|0);return [B(list[i]),B(list[min(list.length-1,i+1)]),ramp(.55,1,k-i)]}
   put(S,18,22,CREAM,hold,0,{shade:(u,t)=>1-.12*abs(cos(u*tau*4))});for(const t of [.62,.74,.86])put(off((u,k)=>S(u,mix(t,t+.05,k)),.0018),18,2,RED,(x,y,z,u,k)=>hold(x,y,z,u,mix(t,t+.05,k)))
   const [x,y,z]=line.at(-1);for(let i=0;i<8;i++){const X=x+(i/7-.5)*wide*1.84;put(drawn([[X,y+.004,z,.0045],[X+j(.004),y-.014,z,.005],[X+j(.01),y-.034,z-.002,.0025]],[0,0,-1]),6,5,i%2?RED:CREAM,B(list.at(-1)))}
  }
  yield
  // The postbag with a letter looking out, and the strap it hangs by.
  const bag=B('bag'),[X,Y,Z]=[-.2,.53,-.095],tilt=S=>(u,t)=>{const [x,y,z]=S(u,t),c=cos(.12),n=sin(.12);return [X+(x-X)*c-(y-Y)*n,Y+(x-X)*n+(y-Y)*c,z]},box=tilt(round(X,Y,Z,.036,.07,.092,.32)),lid=tilt(round(X-.004,Y+.03,Z,.041,.05,.097,.3))
  put(box,28,16,blend(HIDE,HIDE,0x743f25),bag,LEATHER);put(lid,28,16,DARK,bag,LEATHER);for(const f of [.4,.585])strip(lid,ring(f,28,.55,.95),.004,.002,STITCH,bag,0,40)
  put(tilt(round(X-.046,Y-.012,Z,.007,.021,.017,.45)),12,8,GOLD,bag,METAL);badge(lid,.75,.45,star(.02,3,2,.42),30,.003,GOLD,bag,METAL)
  put(tilt(round(X+.006,Y+.078,Z+.02,.004,.036,.05,.2)),12,8,CREAM,bag);put(tilt(round(X+.001,Y+.095,Z+.045,.003,.009,.011,.3)),8,6,RED,bag)
  for(const list of [[[.075,.955,.045],[.058,.905,.1],[0,.82,.116],[-.06,.74,.106],[-.115,.68,.075],[-.175,.6,0]],[[-.18,.585,-.125],[-.135,.65,-.1],[-.08,.71,-.1],[-.02,.79,-.112],[.05,.88,-.114],[.1,.965,-.06]]])put(drawn(list.map(p=>[...p,.012,.0045])),10,30,HIDE,(x,y)=>[bag,CHEST,ramp(.62,.76,y)],LEATHER)
  w.neck();w.ears();w.scalp()
  yield
  // Hair: the back in three layers, from below. The tips turn out, every one a little differently.
  for(let i=0;i<10;i++)w.lock(180+(i-4.5)*22+j(6),0,180+(i-4.5)*25+j(12),-50+abs(i-4.5)*3.4+j(9),.03,{out:.2+j(.16),puff:.04})
  for(let i=0;i<11;i++)w.lock(180+(i-5)*23+j(6),42,180+(i-5)*26+j(14),-24+j(16),.038,{out:.26+j(.2),puff:.1})
  for(let i=0;i<9;i++)w.lock(188+j(8),80,180+(i-4)*33+j(12),4+j(24),.05,{out:.26+j(.2),puff:.15,top:1})
  for(let i=0;i<7;i++)w.lock(190+j(30),84,180+(i-3)*38+j(14),26+j(14),.032,{out:.34+j(.2),puff:.2,top:1})
  yield
  // The sides, in front of the ears. One lock is long and held by a gold ring.
  for(const q of sides){w.lock(q*62,60,q*76,-26,.028,{out:.1,puff:.09});w.lock(q*82,55,q*98,-20,.036,{out:.22,puff:.12,top:1});w.lock(q*46,68,q*60,2,.026,{out:.1,puff:.12,top:1})}
  const [p,h,d]=b.head,plait=(_,y)=>[HEAD,B('braid'),ramp(HY-.02,HY-.12,y)];put(drawn([[...w.spot(58,34,1.1),.014,.01],[...w.spot(66,2,1.14),.02,.012],[...w.spot(66,-34,1.16),.018,.012],[p*.94,HY-h*.98,d*.52,.013,.01],[p*.9,HY-h*1.32,d*.6,.017,.011],[p*.86,HY-h*1.62,d*.62,.002,.002]],[1,0,.5]),12,22,blend(...b.hair),plait,HAIR,{lift:2})
  put(drawn([[p*.94,HY-h*.95,d*.53,.015],[p*.937,HY-h,d*.53,.0165],[p*.93,HY-h*1.07,d*.54,.015]],[1,0,.5]),12,4,GOLD,B('braid'),METAL)
  // Over the forehead, and two on top that never lie down.
  for(const [a,e,W,c,o] of [[-52,12,.03,0,.1],[-33,6,.034,.5,.08],[-14,11,.036,.6,.1],[3,1,.034,.7,.09],[20,9,.036,.5,.1],[38,4,.034,.2,.09]])w.lock(a*.45+10,82,a,e,W,{out:o,puff:.17,curl:c,top:1})
  w.lock(6,84,-24,20,.022,{out:.2,puff:.22,curl:.8,top:1});w.lock(16,84,30,22,.02,{out:.2,puff:.22,top:1})
  if(!capped){w.lock(20,86,-70,70,.02,{out:.5,puff:.1});w.lock(200,84,140,64,.018,{out:.42,puff:.12})}
 },
 // The postal finch: navy on top, teal wings, a cream front, and one foot that once stood in the ink.
 *mica(w){
  const {B,put,strip,badge,HEAD,HIP,CHEST,HY,j}=w,INK=0x1c3650,SEA=0x127f85,SKY=0x57cfc6,SNOW=0xfff1d8,SAND=0xf0cf9c,BEAK=0xf5a13c,trunk=(x,y)=>[HIP,CHEST,ramp(.4,.66,y)]
  const body=turned([[.97,.2,.2],[.88,.35,.33],[.74,.425,.4,.005],[.56,.465,.445,.015],[.4,.44,.43,.015],[.25,.33,.33,.01],[.15,.16,.17],[.12,.03,.03]])
  // Cream in front, teal behind, with a soft edge between them.
  const cream=ink(SNOW),teal=ink(SEA),deep=ink(INK);put(body,36,20,(u,t)=>{const a=abs(u<.5?u:1-u)*2,k=ramp(.36,.46,a);return cream.map((c,i)=>mix(c,mix(teal[i],deep[i],ramp(.5,1,a)*.6),k))},trunk,HAIR,{lift:2})
  yield
  // Feathers lie on it like tiles, from the bottom up.
  for(let r=6;r--;)for(let i=-3;i<=3;i++){const u=(i+(r%2)*.5)*.052;if(abs(u)<.165)w.feather(body,u+j(.005),.21+r*.105,.16,.03,.014,blend(SNOW,SNOW,r%2?SAND:0xf7dfb6),trunk)}
  for(let r=5;r--;)for(let i=-4;i<=4;i++)w.feather(body,.5+(i+(r%2)*.5)*.058+j(.008),.2+r*.125,.17,.036,.016,blend(INK,SEA,mix(0,1,r)>2?SEA:SKY),trunk)
  yield
  // Each wing is a shield with small feathers above and long ones below.
  w.sided((q,n)=>{
   const wing=B('wing'+n),tip=B('tip'+n),hold=(x,y)=>[wing,tip,ramp(.62,.36,y)]
   const S=drawn([[q*.33,.86,.0,.05,.02],[q*.425,.77,.01,.16,.035],[q*.485,.6,-.02,.2,.035],[q*.495,.44,-.075,.17,.028],[q*.47,.3,-.145,.1,.02],[q*.44,.2,-.2,.012,.008]],[q,0,0]);put(S,20,14,blend(INK,SEA,SEA,INK),hold,HAIR,{lift:2})
   const long=(z0,y0,z1,y1,r,out,...c)=>put(drawn([[q*(.5+out*.3),y0,z0,r*.5,.008],[q*(.532+out),mix(y0,y1,.35),mix(z0,z1,.3),r,.012],[q*(.522+out),mix(y0,y1,.75),mix(z0,z1,.72),r*.95,.011],[q*(.497+out),y1,z1,r*.2,.005]],[q,0,0]),8,8,blend(...c),hold,HAIR,{lift:2})
   for(let i=0;i<7;i++)long(.12-i*.042,.52-i*.012,.1-i*.072,.31-i*.036,.044,i*.0035,INK,SEA,i%2?SEA:0x1d9498,SKY)
   for(let i=0;i<6;i++)long(.13-i*.052,.66-i*.008,.12-i*.062,.42-i*.02,.046,.016-i*.001,SEA,SEA,SKY,SNOW)
   for(let r=4;r--;)for(let i=0;i<5-r%2;i++)w.feather(S,(i-(4-r%2)/2)*.085,.1+r*.095,.17,.05,.022+.006*(r>2),r>2?blend(SEA,SKY,SNOW,SNOW):blend(INK,SEA,0x2fa9a6),wing)
  })
  yield
  // The tail.
  const tail=B('tail');for(let i=-3;i<=3;i++){const k=abs(i);put(drawn([[i*.03,.4,-.36,.03,.012],[i*.06,.31,-.5,.05,.012],[i*.094,.215+k*.004,-.63+k*.012,.056,.011],[i*.108,.17+k*.006,-.7+k*.026,.014,.005]],[0,1,.4]),8,8,blend(INK,SEA,k%2?SEA:SKY,SNOW),tail,HAIR,{lift:2})}
  // Legs like twigs, three toes in front and one behind.
  w.sided((q,n)=>{
   const x=q*.15,leg=B('leg'+n),foot=B('foot'+n),c=q>0?blend(BEAK,0xd9822c):blend(BEAK,INK,INK),toe=q>0?blend(0xd9822c,BEAK,0xb9641c):blend(INK,0x24405f,INK)
   put(drawn([[x,.24,.0,.055,.055],[x,.18,.01,.03,.03],[x,.12,.012,.021,.021],[x,.045,.02,.024,.026]]),10,7,c,leg,LEATHER);for(const y of [.14,.105])put(turned([[y+.008,.024,.024,.012,x],[y,.029,.029,.012,x],[y-.008,.024,.024,.012,x]]),10,3,0xd9822c,leg,LEATHER)
   for(const a of [-.55,0,.55,pi]){const l=a===pi?.09:.155,s=sin(a+q*.12),k=cos(a+q*.12);put(drawn([[x,.036,.02,.026,.024],[x+s*l*.5,.034,.02+k*l*.5,.022,.021],[x+s*l*.86,.026,.02+k*l*.86,.021,.019],[x+s*l*1.06,.012,.02+k*l*1.06,.004,.004]],[0,1,0]),8,7,toe,foot,LEATHER)}
  })
  // A collar with gold lines, and a medal for forty years without a lost letter.
  const collar=turned([[.9,.33,.31],[.885,.37,.352],[.835,.402,.38,.004],[.8,.41,.386,.004],[.795,.39,.37,.004]]);put(collar,40,7,blend(NAVY,NAVY,NIGHT),CHEST);for(const t of [.3,.78])w.line(collar,t,.007,.003,GOLD,CHEST,METAL,56)
  for(const q of sides){put(drawn([[q*.015,.8,.4,.02,.006],[q*.03,.74,.436,.026,.006],[q*.055,.665,.452,.03,.006],[q*.057,.662,.452,.004,.004]]),8,7,RED,CHEST);put(drawn([[q*.012,.812,.402,.012,.01],[q*.065,.835,.394,.042,.014],[q*.1,.815,.385,.034,.012],[q*.112,.805,.38,.006,.006]]),8,7,RED,CHEST)}
  put(round(0,.795,.415,.047,.047,.02),20,8,GOLD,CHEST,METAL);put(round(0,.795,.427,.034,.034,.014),16,7,blend(0x9ff5e6,TEAL),CHEST,GLOW)
  yield
  // The bag hangs across the front and is never empty.
  const bag=B('bag'),C=[-.235,.4,.41],tilt=(S,out=0)=>w.tipped(S,.1,.07,C,-.5),box=tilt(round(...C,.165,.12,.062,.3)),lid=tilt(round(C[0],C[1]+.05,C[2]+.007,.175,.085,.07,.28))
  strip(body,each(13,i=>{const k=i/12;return [mix(.2,-.16,k),mix(.17,.56,k)]}),.05,.02,HIDE,(x,y)=>[bag,CHEST,ramp(.45,.62,y)],LEATHER,26);strip(body,each(13,i=>{const k=i/12;return [mix(.2,.86,k),mix(.17,.6,k**1.3)]}),.05,.03,HIDE,(x,y)=>[bag,CHEST,ramp(.45,.62,y)],LEATHER,34)
  put(box,28,14,blend(HIDE,HIDE,0x6b3a1e),bag,LEATHER);put(lid,28,14,DARK,bag,LEATHER);for(const f of [.42,.6])strip(lid,ring(f,28,-.2,.2),.008,.004,STITCH,bag,0,30)
  put(tilt(round(C[0],C[1]-.02,C[2]+.072,.026,.032,.01,.45)),12,8,GOLD,bag,METAL);badge(lid,0,.4,star(.04,2.5,2,.42),30,.006,GOLD,bag,METAL)
  for(const [x,z,a,h,c] of [[-.07,-.018,.16,.075,CREAM],[.03,-.002,-.1,.095,0xffffff],[.085,.012,.05,.06,0xbfe4e6]]){const L=S=>w.tipped(tilt(S),0,a,[C[0]+x,C[1]+.12,C[2]+z]),y=C[1]+.12+h*.5;put(L(round(C[0]+x,y,C[2]+z,.062,h*.72,.006,.2)),12,6,c,bag);put(L(round(C[0]+x+.034,y+h*.36,C[2]+z+.006,.014,.016,.004,.3)),8,5,RED,bag)}
  yield
  // The beak, small feathers on the back of the head, and the cap.
  const jaw=B('beak'),bill=drawn([[0,.945,.3,.075,.05],[0,.925,.39,.068,.05],[0,.895,.47,.036,.03],[0,.868,.52,.004,.005]],[0,1,.2]);put(bill,16,9,blend(BEAK,BEAK,0xd9822c),HEAD,LEATHER);for(const q of sides)badge(bill,q*.1,.34,()=>.009,8,.002,0x8a4a14,HEAD)
  put(drawn([[0,.898,.3,.055,.025],[0,.882,.39,.044,.022],[0,.872,.455,.006,.006]],[0,-1,0]),12,6,0xd9822c,jaw,LEATHER)
  const cap={y:.17,r:.33,tall:.2,wide:1.2,tint:0x168883,low:0x0c5f60,ax:-.1,az:.07,back:-.015};
  const nape=round(0,HY,0,.4,.375,.385);for(let r=4;r--;)for(let i=-4;i<=4;i++)w.feather(nape,.5+(i+(r%2)*.5)*.062+j(.008),.34+r*.085,.13,.038,.016,blend(INK,INK,r>2?SEA:0x2a5f86),HEAD)
  w.cap(cap)
 },
 // A wine red coat with gold buttons, and a gold hat with oak leaves and an acorn.
 *rosa(w){
  const {b,B,put,strip,badge,CHEST,HIP,HEAD,HY,trunk,j}=w,WINE=0xb23642,DEEP=0x7a2030,sway=w.sway(1),n=b.neck
  w.legs(0x3a2c3c,.052,.042,.2);w.boots({tint:0x6a3730,low:0x4a2622,dark:0x3d1f1e,fold:0,laces:5,wide:.92})
  const [lace,falls]=w.flared([.74,.1,.09],[.27,.165,.155],{folds:.09,n:11});put(lace(),56,10,blend(CREAM,CREAM,0xf3d9b4),sway,0,{shade:falls});put(lace(.022,-.004),88,2,CREAM,sway,0,{ts:[.945,.97,1]})
  yield
  const S=w.torso({chest:1.1,belly:.88});put(S,36,18,CREAM,trunk)
  const coat=w.coat(S,{tint:[WINE,DEEP],open:[.035,.012,.085],low:.32,out:[.2,.19],band:DEEP,folds:.07,n:8})
  for(let i=0;i<8;i++){const u=.12+i*.109;w.twig(coat,[[u,.95],[u+.012,.87],[u+.03,.8]],.0105,sway,5);w.twig(coat,[[u,.95],[u-.012,.87],[u-.03,.8]],.0105,sway,5)}
  for(const q of sides)for(let i=0;i<4;i++)w.button(S,q*(.075-.008*i),.34+i*.17,.0115,trunk)
  strip(coat,[[.5,.02],[.5,.74]],.006,.007,GOLD,sway,METAL,20);for(const q of sides)for(let i=0;i<3;i++)badge(coat,.5+q*.022,.12+i*.17,oak(.013,q*.9),20,.008,GOLD,sway,METAL)
  for(const u of [.125,.875])w.pocket(coat,u,.3,.052,.3,WINE,DEEP,sway);w.belt(turned([[.8,.108,.092],[.785,.111,.096],[.765,.111,.097],[.75,.112,.097]]),0x5a2f2a,HIP,{buckle:.036})
  yield
  // A wide collar in two layers, and a bow with a stone in it.
  {const [cut]=w.flared([n+.012,.066,.063],[n-.13,.185,.142],{open:[.12,.42],folds:.035,n:9,tail:a=>.05*bell((a-pi)/.5)}),K=cut(),hold=(x,y)=>[CHEST,B(x<0?'armR':'armL'),.4*ramp(.06,.17,abs(x))];put(K,56,8,blend(WINE,WINE,DEEP),hold);for(const t of [.86,.97])w.line(K,t,.006,.004,GOLD,hold,METAL,56);const [low]=w.flared([n+.022,.068,.064],[n-.048,.158,.13],{open:[.1,.34],folds:.02,n:9,late:.45});put(low(),52,8,CREAM,hold);w.line(low(),.97,.004,.003,0xe2c79a,hold,0,56)}
  for(const q of sides){put(drawn([[q*.004,n-.018,.098,.008,.006],[q*.03,n-.008,.108,.02,.009],[q*.054,n-.014,.1,.017,.008],[q*.062,n-.018,.094,.004,.004]],[0,0,1]),10,8,DEEP,CHEST);put(drawn([[q*.006,n-.024,.1,.008,.003],[q*.018,n-.06,.115,.012,.003],[q*.026,n-.1,.12,.014,.003],[q*.027,n-.101,.12,.002,.002]]),8,7,DEEP,CHEST)}
  put(round(0,n-.018,.11,.016,.016,.009),14,7,GOLD,CHEST,METAL);put(round(0,n-.018,.1145,.011,.011,.007),12,6,blend(0xffb36a,0xc8402c),CHEST,GLOW)
  w.sleeves(blend(WINE,WINE,WINE,DEEP),.045,.84);w.cuffs(DEEP,.86);w.hands(0x5a2f2a)
  yield
  w.neck(.045);w.ears();w.scalp()
  // Hair in waves to a low bun with a ribbon.
  const hat={y:.07,r:.158,tall:.125,ax:-.16,az:-.13};w.under(hat)
  for(let i=0;i<9;i++)w.lock(180+(i-4)*21+j(6),44,180+(i-4)*9+j(5),-38+j(6),.036,{out:.05,puff:.12})
  for(const q of sides){w.lock(q*58,52,q*84,-30,.034,{out:.1,puff:.1,curl:q*.35});w.lock(q*70,40,q*128,-34,.038,{out:.08,puff:.14});w.lock(q*52,40,q*58,-46,.016,{out:.2,puff:.06,curl:q*-.8})}
  for(const [a,e,W,c] of [[-54,4,.032,-.2],[-36,12,.036,-.1],[-14,18,.036,.1],[8,21,.034,.3],[30,15,.034,.4],[48,5,.03,.4]])w.lock(a*.6+10,44,a,e,W,{out:.1,puff:.1,curl:c,top:1})
  const [,h,d]=b.head;for(let i=0;i<9;i++){const a=i/9*tau;put(drawn(each(6,k=>{const t=k/5,A=a+t*2.4,r=.056*sin(pi*(.18+.7*t));return [sin(A)*r*1.1,HY-h*.62+cos(A)*r,-d*1.02-.055*sin(pi*(.1+.55*t))*1.2,.024*sin(pi*(.12+.78*t)),.014]}),[0,0,-1]),8,9,blend(...b.hair),HEAD,HAIR,{lift:2})}
  put(round(0,HY-h*.6,-d*1.0,.058,.054,.05),16,10,b.hair[1],HEAD,HAIR,{lift:2});for(const q of sides)put(drawn([[q*.006,HY-h*.2,-d*1.05,.006,.006],[q*.04,HY-h*.12,-d*1.12,.02,.008],[q*.07,HY-h*.2,-d*1.1,.003,.004]],[0,0,-1]),8,7,WINE,HEAD)
  yield
  const [crown]=w.hat({...hat,brim:.13,dip:a=>.05+.03*cos(a*2+.6)-.045*cos(a-.7),tint:0xf0ba4e,low:0xcf9433,band:DEEP})
  for(const [u,t,r,a] of [[.14,.72,.052,.9],[.21,.6,.06,.2],[.28,.76,.048,-.8]]){badge(crown,u,t,oak(r,a),40,.013,blend(0x9fae4a,0x6f8a3a),HEAD);badge(crown,u,t,x=>{const k=cos(x-a);return k>0?r*.95*k**24:r*.02},30,.015,GOLD,HEAD,METAL)}
  for(const [u,t] of [[.17,.86],[.235,.88]]){const q=plus(crown(u,t),facing(crown,u,t),.02);put(round(q[0],q[1]-.012,q[2],.0145,.02,.0145,1,(x,y,z)=>[x,y<-.8?y*1.12:y,z]),12,8,blend(0xd99a4a,0xb06f2a),HEAD,LEATHER);put(round(q[0],q[1]+.002,q[2],.0175,.012,.0175),12,7,0x6a4324,HEAD)}
  for(const q of sides)put(round(q*(b.head[0]+.012),HY-.066,-.004,.0085),10,6,GOLD,HEAD,METAL)
 },
 // The baker: a blue jacket over an apron with a loaf on it, a checked cloth round the neck, and a moustache. Without the jacket the sleeves are rolled up.
 *wilf(w,bare){
  const {b,B,put,strip,badge,CHEST,HIP,HEAD,trunk,j}=w,BLUE=0x3f7599,DEEP=0x27506f,LINEN=0xfff6e3,sway=w.sway(1),n=b.neck,m=b.waist
  w.legs(blend(0x5a4a44,0x6b5850,0x4a3c38),.078,.073,.13);w.boots({top:.17,tint:0x7a4a30,low:0x56321f,laces:0,fold:0,strap:0,wide:1.12})
  put(turned([[.74,.17,.11,.02],[.66,.172,.115,.015],[.6,.166,.116,.005],[.52,.12,.1],[.48,.04,.04]]),28,10,0x5f4e47,HIP)
  const S=w.torso({belly:1.26,chest:1.12}),SHIRT=0xf6ead2;put(S,38,20,(u,t)=>ink(cos(u*tau*16)>.86&&t>.1?0xa9c4d6:SHIRT),trunk,0,{shade:w.creased})
  yield
  // The apron: a bib, a skirt and a pocket with a spoon in it.
  const bib=piece(S,0,0,0,0,.007,(u,t)=>[mix(-1,1,u)*mix(.1,.19,t),mix(.34,.99,t)],.03);put(bib,14,14,LINEN,trunk);strip(bib,[[.03,.99],[.03,.5],[.03,.04],[.5,.03],[.97,.04],[.97,.5],[.97,.99]],.006,.004,0x5f93b5,trunk,0,40)
  const skirt=(u,t)=>{const a=(u-.5)*mix(2.5,2.7,t),k=1+t*.05*cos(a*9),e=t**.8;return [sin(a)*mix(.19,.215,e)*k,m-.035-t*.4,cos(a)*mix(.155,.2,e)*k+.012]}
  put(skirt,40,14,blend(LINEN,LINEN,0xf1dfc0),sway,0,{shade:(u,t)=>1+t*.12*cos((u-.5)*23)});put(off(skirt,-.004,1),28,5,0xe6d3b0,sway)
  strip(skirt,[[.012,.02],[.012,.6],[.012,.97],[.3,.985],[.7,.985],[.988,.97],[.988,.6],[.988,.02]],.007,.004,0x5f93b5,sway,0,60);for(const t of [.86,.9])strip(skirt,each(13,i=>[.02+.96*i/12,t]),.006,.004,t>.87?0x5f93b5:RED,sway,0,50)
  w.belt(turned([[m,.188,.123,.034],[m-.012,.193,.128,.034],[m-.034,.196,.132,.034],[m-.046,.194,.13,.034]]),0xdac39a,HIP,{buckle:0,sign:0})
  put(piece(skirt,.36,.64,.18,.46,.008),12,8,LINEN,sway,0,{us:edged(7),ts:edged(5)});strip(skirt,[[.37,.2],[.5,.2],[.63,.2]],.008,.012,0x5f93b5,sway,0,16);strip(skirt,[[.5,.22],[.5,.44]],.004,.0115,STITCH,sway,0,6)
  {const q=skirt(.585,.2),T=S=>w.tipped(S,.05,-.12,q);put(T(drawn([[q[0],q[1]-.03,q[2]+.002,.0055],[q[0],q[1]+.05,q[2]+.004,.006],[q[0],q[1]+.075,q[2]+.004,.017,.007],[q[0],q[1]+.105,q[2]+.004,.019,.008],[q[0],q[1]+.125,q[2]+.004,.004]])),10,12,0xc98d52,sway)}
  // The loaf.
  {const [x,y,z]=S(0,.6),L=w.tipped(round(x,y,z+.009,.05,.03,.02,.9,(i,o,k)=>[i,o*(1-.12*i*i),k*(1+.1*cos(i*12))]),-.12,.08,[x,y,z]);put(L,20,12,blend(0xf0b765,0xdd9444,0xb4692c),trunk);for(const i of [-1,0,1])strip(L,[[.03+i*.055,.3],[-.02+i*.055,.48],[-.05+i*.055,.62]],.007,.002,0xffe6b8,trunk,0,8)}
  yield
  if(bare){
   // Sleeves rolled up over the elbow, and bare arms.
   w.sleeves(SHIRT,.056,.2,.6);w.sided((q,n)=>{const f=(t,r)=>[...w.along(n,t),r],R=drawn([f(.02,.05),f(-.02,.064),f(.1,.069),f(.24,.066),f(.27,.05)]);put(R,24,10,0xe8d6b4,B('fore'+n));w.line(R,.55,.004,.002,0xc9b28a,B('fore'+n),0,30);put(drawn([f(.2,.043),f(.45,.044),f(.75,.034),f(1,.028)]),16,8,b.skin,B('fore'+n),SKIN)})
  }else{
   const coat=w.coat(S,{tint:[BLUE,DEEP],open:[.1,.17,.2],low:.44,out:[.225,.2],lining:0xdfe9ef,trim:0x9fd0e6,lift:.016,folds:.05,n:6});for(const u of [.16,.84])w.pocket(coat,u,.2,.05,.42,BLUE,DEEP,sway)
   // Lapels, and wooden buttons nobody has done up.
   for(const [u,t,r] of [[.175,.66,.018],[.42,.5,.03],[.6,.34,.022]])badge(off(S,.0175),u,t,a=>r*(1+.25*sin(a*3)+.2*sin(a*5+1)),18,.003,0xfff8ea,trunk)
   for(const q of sides){put(piece(S,0,0,0,0,.024,(u,t)=>[q*(mix(.1,.15,t)+(q>0?u:1-u)*(.075*(1-t)+.004)),mix(.05,.52,t)],.08),8,10,DEEP,trunk);for(let i=0;i<4;i++)w.button(off(S,.016),q*(.158+.01*i),.5+i*.13,.0125,trunk,0xc98d52)}
   w.sleeves(blend(BLUE,BLUE,DEEP),.058,.84);w.cuffs(0xf6ead2,.98,0x9fd0e6,0)
  }
  w.hands();w.neck(.056);w.ears();w.scalp(b.hair[1])
  // The cloth round the neck, red and white, with a knot in front.
  const cloth=turned([[n+.02,.07,.066],[n+.026,.09,.088],[n+.004,.116,.11],[n-.028,.125,.115],[n-.04,.105,.09]],(a,t)=>.05*sin(a*7+t*4)),check=(u,t)=>through([0xfff4e2,0xe98f80,0xc8402c].map(ink),(((u*22|0)%2)+((t*5|0)%2))/2);put(cloth,88,10,check,CHEST)
  for(const q of sides)put(drawn([[q*.004,n-.02,.112,.012],[q*.03,n-.05,.126,.024,.007],[q*.055,n-.095,.133,.028,.006],[q*.06,n-.115,.132,.003]]),12,10,check,CHEST);put(round(0,n-.02,.12,.02,.017,.015),12,8,RED,CHEST)
  yield
  // White hair below the cap, bushy brows, and the moustache.
  const cap={y:.075,r:.168,tall:.105,wide:1.24,tint:bare?0xfffaf0:0x2f5573,low:bare?0xe8dcc4:0x1f3d55,band:bare?0xfffaf0:0x1f3d55,trim:bare?0x9fc4d8:GOLD,peak:bare?null:0x1f3d55,sign:0,ax:-.12,az:.1};w.under(cap)
  for(let i=0;i<9;i++)w.lock(180+(i-4)*24+j(8),28,180+(i-4)*26+j(12),-22+j(12),.036,{out:.18+j(.1),puff:.12,tint:blend(b.hair[0],b.hair[1],b.hair[2])})
  for(const q of sides){w.lock(q*74,26,q*76,-26,.03,{out:.2,puff:.14});w.lock(q*88,26,q*92,-34,.034,{out:.26,puff:.14})}w.brows(0xfaf5ea,16);w.nose()
  w.moustache(blend(0xffffff,0xf3eee6,0xd8d0c4),.082,.022,.021);w.cap(cap)
  {const q=w.spot(-34,33,1.17);put(round(...q,.022,.013,.01),12,8,0xe2a04e,HEAD);for(const i of [-1,0,1])put(round(q[0]+i*.01,q[1],q[2]+.008,.0022,.009,.003),6,5,0xffe6b8,HEAD)}
 },
 // At the oven, and at supper.
 // A long night-blue dress, a cloak full of stars, a small telescope, and white hair that comes down to just above the eyes.
 *edda(w){
  const {b,B,put,strip,badge,CHEST,HIP,HEAD,HY,trunk,j}=w,VIOLET=0x7c5a94,PLUM=0x553a72,INK=0x37305f,DEEP=0x241f45,LILAC=0xc9b0de,sway=w.sway(1),n=b.neck,m=b.waist
  w.legs(0x3a3158,.05,.042,.2);w.boots({top:.26,tint:0x4a3a5e,low:0x30264a,dark:0x261d3d,fold:0,laces:3,strap:0,wide:.9})
  const S=w.torso({chest:1.08,belly:.9});put(S,36,18,blend(INK,INK,INK,DEEP),trunk,0,{shade:w.creased})
  // The moon goes through all its shapes along the hem.
  const [cut,shade]=w.flared([m-.035,.104,.09],[.14,.205,.19],{folds:.085,n:9}),dress=cut();put(dress,60,20,blend(INK,INK,INK,DEEP),sway,0,{shade});put(off(dress,-.004,1),40,4,LILAC,sway)
  w.band(dress,.8,.965,DEEP,sway);for(const t of [.795,.97])w.line(dress,t,.0065,.0065,GOLD,sway,METAL,70)
  for(let i=0;i<16;i++){const u=(i+.5)/16,k=(i%8)/4-1;badge(dress,u,.88,()=>.0165,18,.0065,k===-1?0x4a4478:0xffe9b0,sway,k===-1?0:METAL);if(k!==-1&&abs(k)>.01)badge(dress,u+k*.0145*(k<0?1:1),.88,()=>.0165,18,.009,DEEP,sway);badge(dress,i/16,.88,star(.007,2,2,.3),12,.0065,GOLD,sway,METAL)}
  yield
  // A lilac panel in front with a line of stars, and a cord with two tassels. It has its corners where the dress has them, so that it bends the same way.
  put(piece(S,0,0,0,0,.006,(u,t)=>[mix(-1,1,u)*mix(.075,.055,t),mix(.1,.99,t)],.04),8,14,LILAC,trunk);put(piece(dress,-.05,.05,.0,.79,w.rough?.024:.008),6,16,blend(LILAC,LILAC,0xa98cc4),sway,0,{ts:[...each(16,i=>i/15.8),1]})
  for(const q of sides){strip(S,[[q*.077,.1],[q*.068,.5],[q*.057,.99]],.007,.008,GOLD,trunk,METAL,14);strip(dress,[[q*.052,.01],[q*.052,.4],[q*.052,.79]],.007,.009,GOLD,sway,METAL,14)}
  for(let i=0;i<4;i++)badge(S,0,.3+i*.17,star(.013,2,3,.25),16,.008,GOLD,trunk,METAL);for(let i=0;i<5;i++)badge(dress,0,.1+i*.14,star(.011+.003*(i%2),2,3,.25),16,.009,GOLD,sway,METAL)
  const waist=turned([[m,.11,.095],[m-.012,.114,.099],[m-.03,.115,.1],[m-.042,.112,.098]]);w.belt(waist,PLUM,HIP,{buckle:0,sign:0});for(const x of [.02,.034]){const l=.13+x*2;put(drawn([[x,m-.02,.102,.004],[x+.003,m-.06,.112,.004],[x+.004,m-.02-l,.128,.004]]),6,8,GOLD,sway,METAL);put(drawn([[x+.004,m-.02-l,.128,.004],[x+.004,m-.032-l,.13,.0095],[x+.004,m-.075-l,.137,.0085],[x+.004,m-.078-l,.137,.003]]),10,6,0xffd98a,sway)}put(round(.012,m-.02,.103,.014,.014,.009),10,6,GOLD,HIP,METAL)
  // The telescope hangs at the left, and a rolled chart at the right.
  {const [x,y,z]=[.152,m-.1,.055],T=S=>w.tipped(S,.35,.16,[x,y,z]),f=(h,r)=>[x,y+h,z,r];put(T(drawn([f(.075,.003),f(.074,.013),f(.02,.013),f(.019,.0165),f(-.035,.0165),f(-.036,.021),f(-.095,.021),f(-.097,.004)])),14,16,(u,t)=>ink(t>.36&&t<.62||t>.8?0x5b3a2a:GOLD),HIP,METAL);for(const h of [.072,.018,-.036,-.09])put(T(drawn([f(h+.005,.012),f(h+.004,h>.05?.0165:h>-.03?.0195:.0245),f(h-.004,h>.05?.0165:h>-.03?.0195:.0245),f(h-.005,.012)])),14,4,GOLD,HIP,METAL)
   const r=(h,k)=>[-.15,m-.1+h,.04,k],R=S=>w.tipped(S,.3,-.3,[-.15,m-.1,.04]);put(R(drawn([r(.08,.006),r(.08,.021),r(0,.021),r(-.08,.021),r(-.08,.006)])),14,8,CREAM,HIP);put(R(drawn([r(.012,.018),r(.012,.0235),r(-.012,.0235),r(-.012,.018)])),14,4,RED,HIP)}
  w.sleeves(blend(INK,INK,DEEP),.044,.9,.7);w.sided((q,s)=>{const f=(t,r)=>[...w.along(s,t),r,r*1.05],F=B('fore'+s),bell2=drawn([f(.35,.047),f(.36,.052),f(.6,.06),f(.86,.082),f(.95,.094),f(.94,.088),f(.7,.056)]);put(bell2,30,14,(u,t)=>ink(t>.75?LILAC:t>.6?DEEP:INK),F);for(const t of [.61,.74])w.line(bell2,t,.006,.003,GOLD,F,METAL,34);for(let i=0;i<7;i++)badge(bell2,(i+.5)/7,.675,star(.009,2,3,.3),12,.004,GOLD,F,METAL)});w.hands()
  yield
  // The cloak: open in front, with a high collar behind, stars on the outside and lilac inside.
  const drape=(x,y,z)=>y>.8?[CHEST,B(x<0?'armR':'armL'),.42*ramp(.05,.19,abs(x))*ramp(-.12,.0,z)]:[CHEST,HIP,ramp(.8,.62,y)*.85],[wrap,drop]=w.flared([n+.004,.076,.07],[.2,.265,.235],{open:[.5,1.25],folds:.075,n:8,late:.62,tail:a=>.05*bell((a-pi)/.8)}),cloak=wrap()
  put(cloak,72,24,blend(VIOLET,VIOLET,PLUM,PLUM),drape,0,{shade:drop});put(off(cloak,-.006,1),52,14,blend(0x8a6ea8,LILAC,LILAC),drape)
  w.band(cloak,.9,.975,PLUM,drape);for(const t of [.895,.982])w.line(cloak,t,.0065,.0065,GOLD,drape,METAL,80);for(const u of [.004,.996])w.edge(cloak,u,.01,.98,.009,.007,GOLD,drape)
  for(let i=0;i<46;i++){const u=.04+.92*((i*.381966)%1),t=.14+.72*((i+.5)/46)**.8,r=i%5?.0055+.004*(i%3)/2:.019;badge(cloak,u,t,i%5?star(r,2,3,.25):star(r,4,3,.3),i%5?12:32,.006,i%5?0xffe3a0:GOLD,drape,METAL)}
  // The finch among the stars, as it is on the chart.
  {const L=[[.43,.32],[.455,.285],[.505,.33],[.575,.275],[.55,.38],[.5,.44],[.455,.385],[.53,.47]];for(const l of ['01','12','23','34','45','56','60','24','57'])strip(cloak,[...l].map(i=>L[i]),.0035,.006,0xffe3a0,drape,METAL,8);for(const [u,t] of L)badge(cloak,u,t,star(.014,2,3,.3),14,.009,0xfff3cf,drape,GLOW)}
  const stand=(u,t)=>{const a=mix(.95,tau-.95,u),h=t*(.1+.055*bell((a-pi)/1.1)-.05*bell(min(u,1-u)/.12));return [sin(a)*(.075+.062*t**.8),n-.012+h,cos(a)*(.07+.06*t**.8)-.012*t]};put(stand,40,8,blend(PLUM,VIOLET),CHEST);put(off(stand,-.005,1),40,8,LILAC,CHEST);strip(stand,each(21,i=>[.004+.992*i/20,.98]),.009,.004,GOLD,CHEST,METAL,56)
  // Its clasp is a crescent moon on a chain.
  {const y=n-.045,z=.118,M=(u,t)=>{const a=mix(-2.35,2.35,t)+.5,r=.0085*sin(pi*mix(.04,.96,t))+.0015,c=u*tau;return [sin(a)*(.027+r*cos(c)),y-cos(a)*(.027+r*cos(c)),z+r*.8*sin(c)]};put(M,9,22,GOLD,CHEST,METAL);put(round(.006,y+.004,z,.0095,.0095,.007),12,6,blend(0xd8f6ff,0x8fd0ff),CHEST,GLOW);for(const q of sides)put(drawn([[q*.026,y+.012,z-.003,.004],[q*.05,y+.004,z-.012,.0035],[q*.076,y+.018,z-.03,.004]],[0,1,0]),7,8,GOLD,CHEST,METAL)}
  w.neck(.044);w.ears();w.scalp(b.hair[1])
  yield
  // Long and straight behind, a blunt fringe, and one plait over the shoulder with a gold ring.
  for(let i=0;i<11;i++)w.lock(180+(i-5)*23+j(5),24,180+(i-5)*19+j(6),-62+abs(i-5)*2+j(5),.036,{out:.3+j(.08),puff:.12,drop:.05})
  for(let i=0;i<11;i++)w.lock(180+(i-5)*24+j(5),60,180+(i-5)*22+j(6),-34+j(8),.042,{out:.2+j(.08),puff:.14})
  for(let i=0;i<9;i++)w.lock(184,84,180+(i-4)*31+j(6),6+j(10),.05,{out:.16+j(.08),puff:.16,top:1})
  for(const q of sides){w.lock(q*60,56,q*68,-44,.03,{out:.16,puff:.1});w.lock(q*78,50,q*86,-48,.036,{out:.2,puff:.12,top:1});w.lock(q*50,62,q*56,-14,.026,{out:.12,puff:.13,top:1})}
  for(let i=0;i<7;i++)w.lock((i-3)*9,82,(i-3)*14.5,7+abs(i-3)*.6,.033,{out:.07,puff:.17,top:1})
  const [p,h,d]=b.head,tress=(_,y)=>y>n-.02?[HEAD,CHEST,ramp(n+.08,n-.01,y)]:[CHEST,B('braid'),ramp(n-.03,n-.14,y)],path=t=>through([[p*.86,HY-h*.5,d*.36],[p*.8,n+.02,d*.55],[p*.74,n-.07,d*.88],[p*.72,n-.18,d*1.0],[p*.72,n-.3,d*.98]],t)
  for(const o of [0,1])put(drawn(each(15,i=>{const t=i/14,[x,y,z]=path(t),a=t*11+o*pi;return [x+.0125*sin(a),y,z+.009*cos(a),.0165*(1-.35*t),.014*(1-.3*t)]}),[0,0,1]),9,34,blend(...b.hair,0xffffff),tress,HAIR,{lift:2})
  {const [x,y,z]=path(1);put(drawn([[x,y+.012,z,.012],[x,y+.01,z,.0175],[x,y-.01,z,.0175],[x,y-.012,z,.012]]),12,4,GOLD,B('braid'),METAL);put(drawn([[x,y-.008,z,.012],[x,y-.035,z,.018,.014],[x,y-.075,z-.002,.002]]),10,7,blend(b.hair[1],0xffffff),B('braid'),HAIR,{lift:2})}
  // A thin gold band round the head, with a star at the side.
  const crown=round(0,HY+.004,-.004,p*1.2,h*1.19,d*1.2),hoop=each(25,i=>[i/24,.33-.03*cos(i/24*tau)]);strip(crown,hoop,.009,.004,GOLD,HEAD,METAL,60);badge(crown,.13,.32,star(.03,4,3,.3),32,.006,GOLD,HEAD,METAL);badge(crown,.13,.32,()=>.0075,10,.012,0xbfe9ff,HEAD,GLOW)
  for(const q of sides){put(drawn([[q*(p+.012),HY-.056,-.004,.0025],[q*(p+.013),HY-.082,-.004,.0025]]),6,3,GOLD,HEAD,METAL);put(round(q*(p+.013),HY-.09,-.004,.0095,.0095,.005),10,6,0xffe9b0,HEAD,METAL)}
 },
 // A green oilskin over a thick jumper, a dark hat for all weathers, and a rope he has not lost yet.
 *nils(w){
  const {b,B,put,strip,badge,CHEST,HIP,HEAD,trunk,j}=w,SEA=0x3f7d5c,DEEP=0x24543f,WOOL=0xf3e6c8,ROPE=0xd9b071,sway=w.sway(1),n=b.neck,m=b.waist
  w.legs(blend(0x31455f,0x3a5070,0x2a3b52),.07,.05,.3);w.boots({top:.34,tint:0x47545c,low:0x2f3a42,dark:0x222b32,laces:0,fold:0,strap:1,wide:1.1})
  w.sided((q,s)=>{const x=q*b.legs*1.05,S=turned([[.335,.06,.066,0,x],[.352,.074,.08,0,x],[.335,.079,.085,0,x],[.312,.077,.083,0,x],[.3,.066,.072,0,x]],(a,t)=>.03*sin(a*11));put(S,40,7,WOOL,B('shin'+s))})
  put(turned([[.7,.12,.102],[.62,.112,.097],[.54,.07,.07],[.5,.02,.02]]),26,8,0x31455f,HIP)
  // The jumper: ribs, cables and a collar rolled over.
  const knit=(a,t)=>cos(a)<.1?0:.014*sin(a*28)+.06*bell(sin(a*2.5)*2.6)*(.6+.8*abs(sin(t*30+(sin(a*2.5)>0?1.2:0)))),rib=a=>.03*sin(a*26),S=w.torso({chest:1.12,belly:1.06,fold:knit}),wool=(u,t)=>.86+3.2*knit(u*tau,t);put(S,80,40,WOOL,trunk,0,{shade:wool})
  put(turned([[m-.02,.126,.094,.007],[m-.05,.131,.1,.007],[m-.12,.137,.106,.006],[m-.165,.135,.104,.006],[m-.175,.118,.093,.006]],rib),80,8,WOOL,HIP,0,{shade:u=>.9+4*rib(u*tau)})
  const roll=(a,t)=>.022*sin(a*22);put(turned([[n+.055,.058,.055],[n+.072,.077,.074],[n+.055,.092,.089],[n+.012,.1,.096],[n-.018,.106,.098],[n-.026,.09,.085]],roll),66,10,WOOL,(x,y)=>[CHEST,HEAD,.35*ramp(n,n+.07,y)],0,{shade:(u,t)=>1+4*roll(u*tau,t)})
  yield
  const coat=w.coat(S,{tint:[SEA,DEEP],open:[.075,.11,.15],low:.38,out:[.225,.205],lining:0xe8c76a,trim:0x1d4433,lift:.017,folds:.055,n:7});w.line(coat,.9,.004,.007,0x9fd0a8,sway,0,60)
  for(const u of [.17,.83])w.pocket(coat,u,.24,.056,.38,SEA,DEEP,sway)
  // The part over the shoulders keeps the rain off. Brass hooks, all of them open.
  {const [flap]=w.flared([n-.002,.088,.08],[n-.17,.186,.146],{open:[.46,.62],folds:.03,n:6,late:.6,tail:a=>.05*bell((a-pi)/.6)}),K=flap(),hold=(x,y)=>[CHEST,B(x<0?'armR':'armL'),.45*ramp(.07,.17,abs(x))];put(K,48,10,blend(SEA,SEA,DEEP),hold);put(off(K,-.004,1),36,4,0xe8c76a,hold);w.line(K,.965,.007,.004,0x1d4433,hold,0,50);w.line(K,.88,.004,.004,0x9fd0a8,hold,0,50)
   // An anchor is sewn on the back of it.
   strip(K,[[.5,.3],[.5,.84]],.008,.006,GOLD,hold,METAL,10);strip(K,[[.455,.46],[.545,.46]],.008,.006,GOLD,hold,METAL,8);strip(K,each(9,i=>[.5+.075*(i/4-1),.62+.24*cos((i/4-1)*1.4)]),.008,.006,GOLD,hold,METAL,18);badge(K,.5,.24,()=>.011,14,.006,GOLD,hold,METAL);for(const q of sides)badge(K,.5+q*.077,.63,star(.012,1.5,1,.4),12,.007,GOLD,hold,METAL)}
  for(const q of sides)for(let i=0;i<3;i++){const U=q*(.098+.008*i),t=.42+i*.2,s=off(S,.017);put(piece(s,U-.02,U+.026*(q>0?1:.6),t-.014,t+.014,.005),6,4,0x2f3a42,trunk,LEATHER);w.button(s,U+q*.012,t,.0095,trunk)}
  w.sleeves(blend(SEA,SEA,DEEP),.056,.86);w.cuffs(0xe8c76a,.92,0x1d4433,0);w.hands(0x4a3a30,1)
  yield
  // The rope goes over one shoulder, four times round, with a brass snap hook at the end.
  const twist=(u,t)=>1-.22*max(0,sin(t*230+u*tau))
  const diag=k=>t=>{const a=t*pi,c=cos(a),s=sin(a),x=-.105*c+.012*k,y=m+.055+.235*c+.004*k;return [x+(c>0?.018:-.05)*(1-s),y,s*(.13+.018*ramp(m+.08,m-.16,y)+.011*k)+.006]}
  for(let k=0;k<3;k++)put(drawn(each(13,i=>[...diag(k)(i/12),.0105]),[-1,0,0]),7,40,k%2?0xc99b58:ROPE,(x,y)=>[CHEST,HIP,ramp(m+.08,m-.08,y)],0,{shade:twist})
  {const [x,y,z]=[.135,m-.16,.045];put(drawn([[x-.012,y+.03,z+.02,.01],[x,y-.03,z+.03,.01],[x+.006,y-.075,z+.026,.0105]]),7,18,ROPE,sway,0,{shade:twist});put((u,t)=>{const a=t*tau,c=u*tau;return [x+.008+(.019+.0045*cos(c))*sin(a),y-.098+(.024+.0045*cos(c))*cos(a),z+.026+.0045*sin(c)]},7,18,GOLD,sway,METAL)}
  w.neck(.052);w.ears();w.scalp()
  // Sandy hair that the wind has been at, and three days of beard.
  const hat={y:.066,r:.164,tall:.13,ax:-.14,az:.06};w.under(hat)
  for(let i=0;i<10;i++)w.lock(180+(i-4.5)*22+j(9),30,180+(i-4.5)*25+j(16),-30+j(16),.034,{out:.26+j(.2),puff:.1})
  for(const q of sides){w.lock(q*66,34,q*70+j(8),-22,.028,{out:.22,puff:.1});w.lock(q*84,32,q*92,-30,.034,{out:.28,puff:.12})}
  for(const [a,e,W,c] of [[-44,10,.028,-.3],[-26,16,.03,-.2],[-6,12,.032,.3],[16,17,.03,.4],[38,9,.028,.5]])w.lock(a*.7+8,42,a,e,W,{out:.14,puff:.08,curl:c,top:1})
  for(let i=0;i<11;i++){const a=(i-5)*15;w.lock(a,-34-6*cos(a*pi/70),a*.86,-68-8*cos(a*pi/80),.021,{out:.1+.05*bell(a/30),puff:.03,thick:.5,tint:blend(b.hair[0],b.hair[1],b.hair[1])})}
  for(const q of sides)w.lock(q*66,-4,q*62,-44,.018,{out:.04,puff:.03,thick:.5,tint:blend(b.hair[0],b.hair[1])})
  yield
  // Turned up in front, long behind.
  const [crown]=w.hat({...hat,brim:.105,dip:a=>.03-.075*bell(a>pi?(a-tau)/.8:a/.8)+.06*bell((a-pi)/.9),tint:0x33414d,low:0x222d37,band:0x1d2730})
  strip(crown,[[0,.3],[0,.6]],.007,.008,GOLD,HEAD,METAL,8);strip(crown,[[-.02,.36],[.02,.36]],.0065,.008,GOLD,HEAD,METAL,6);strip(crown,each(9,i=>[.045*(i/4-1),.47+.12*cos((i/4-1)*1.4)]),.007,.008,GOLD,HEAD,METAL,18);badge(crown,0,.275,()=>.0085,12,.008,GOLD,HEAD,METAL)
 },
 // A mustard travelling coat with a shawl over it, dark hair in a knot, and Rosa's way of looking at things.
 *ines(w){
  const {b,B,put,strip,badge,CHEST,HIP,HEAD,HY,trunk,j}=w,SUN=0xdca23c,DEEP=0xa86f22,SEA=0x2f8c8a,NIGHTS=0x2f3f5c,sway=w.sway(1),n=b.neck,m=b.waist
  w.legs(0x3d3140,.052,.042,.2);w.boots({tint:0x7b4a32,low:0x583221,dark:0x46281b,fold:1,laces:4,top:.285,wide:.94})
  const [skirt,falls]=w.flared([m-.05,.1,.09],[.3,.165,.155],{folds:.1,n:12});put(skirt(),60,10,blend(NIGHTS,NIGHTS,0x22304a),sway,0,{shade:falls});w.line(skirt(),.93,.006,.004,0x8fb5d8,sway,0,60)
  yield
  const S=w.torso({chest:1.08,belly:.9});put(S,34,16,0xf8efdc,trunk)
  const coat=w.coat(S,{tint:[SUN,DEEP],open:[.075,.02,.12],low:.36,out:[.205,.19],lining:0xf6dfb0,folds:.075,n:8,trim:0x8a5519})
  for(const t of [.87,.92])w.line(coat,t,.004,.007,0xffe0a0,sway,0,60);for(const q of sides)for(let i=0;i<3;i++)w.button(S,q*(.075-.012*i)+.0,.5+i*.17,.0125,trunk,0x7b4a32)
  for(const u of [.14,.86])w.pocket(coat,u,.26,.052,.36,SUN,0xc88a2e,sway)
  // A belt tied in a knot, and a luggage label that nobody has cut off.
  w.belt(turned([[m-.0,.112,.096],[m-.014,.116,.1],[m-.036,.117,.101],[m-.05,.115,.099]]),0xb67a28,HIP,{buckle:0,sign:0});put(round(.03,m-.026,.106,.019,.018,.013),12,8,0xb67a28,HIP);for(const [x,l] of [[.045,.12],[.022,.16]])put(drawn([[.03,m-.03,.106,.009,.005],[x,m-.03-l*.5,.122,.013,.004],[x+.004,m-.03-l,.13,.014,.004],[x+.004,m-.031-l,.13,.004,.002]]),8,8,0xb67a28,sway)
  {const [x,y,z]=[-.075,m-.1,.118],T=S=>w.tipped(S,0,.2,[x,y+.04,z],-.5);put(T(round(x,y,z,.024,.036,.0035,.25)),12,6,CREAM,sway);strip(T(round(x,y,z,.024,.036,.0035,.25)),[[-.09,.42],[.09,.42]],.005,.002,RED,sway,0,4);strip(T(round(x,y,z,.024,.036,.0035,.25)),[[-.07,.6],[.07,.6]],.004,.002,NIGHTS,sway,0,4);put(drawn([[x+.01,y+.06,z-.006,.0022],[x,y+.03,z+.002,.0022]]),5,3,0x8a5519,sway)}
  yield
  w.sleeves(blend(SUN,SUN,DEEP),.046,.86);w.cuffs(DEEP,.84,0xffe0a0);w.hands()
  // The shawl: wound round once, one end down in front and one behind, with a fringe.
  const weave=(a,t)=>.05*sin(a*4+t*7)+.03*sin(a*9-t*5),shawl=turned([[n+.045,.074,.07],[n+.052,.1,.098],[n+.02,.13,.124],[n-.03,.158,.137],[n-.085,.172,.138],[n-.1,.15,.12]],weave),wool=(u,t)=>1+2*weave(u*tau,t),drape=(x,y)=>[CHEST,B(x<0?'armR':'armL'),.35*ramp(.07,.17,abs(x))]
  put(shawl,64,16,(u,t)=>ink((t*9|0)%4===3?0xf4d58a:(u*26|0)%6===0?0x5fc0b4:SEA),drape,0,{shade:wool})
  for(const [q,z,l,x] of [[1,1,.33,.062],[-1,-1,.27,.07]]){const E=drawn([[q*x*.8,n-.01,z*.115,.03,.009],[q*x,n-.08,z*.148,.05,.009],[q*(x+.008),n-.08-l*.5,z*.143,.052,.008],[q*(x+.012),n-.08-l,z*.15,.05,.008]],[0,0,z]);put(E,16,16,(u,t)=>ink((t*11|0)%4===3?0xf4d58a:SEA),(x,y)=>[CHEST,HIP,ramp(m+.12,m-.04,y)],0,{shade:(u,t)=>1-.12*abs(cos(u*tau*3))});for(let i=0;i<8;i++){const X=q*(x+.012)+(i/7-.5)*.094,Y=n-.08-l;put(drawn([[X,Y+.004,z*.15,.004],[X+j(.006),Y-.018,z*.151,.0045],[X+j(.012),Y-.04,z*.15,.002]],[0,0,z]),6,4,i%3?SEA:0xf4d58a,HIP)}}
  put(round(.03,n-.045,.142,.017,.017,.008),14,7,GOLD,CHEST,METAL);badge(round(.03,n-.045,.142,.017,.017,.008),0,.5,oak(.012,0),24,.004,0xb23642,CHEST)
  w.neck(.043);w.ears();w.scalp()
  yield
  // Dark hair, pinned up in a knot on top with a pencil through it. Some of it has come down.
  for(let i=0;i<10;i++)w.lock(180+(i-4.5)*22+j(5),-34+j(5),180+(i-4.5)*13+j(5),40+j(6),.04,{out:-.02,puff:.09})
  for(const q of sides){w.lock(q*70,-20,q*120,52,.04,{out:0,puff:.1});w.lock(q*86,-6,q*150,58,.042,{out:0,puff:.12,top:1});w.lock(q*54,60,q*64,-52,.019,{out:.16,puff:.14,curl:q*-.7,top:1});w.lock(q*150,-20,q*140+j(8),-64,.012,{out:.24,puff:.04,curl:q})}
  for(const [a,e,W,c,o] of [[-50,18,.034,-.3,.08],[-34,14,.034,-.4,.1],[-16,20,.032,-.4,.1],[4,18,.036,.5,.12],[24,11,.036,.6,.1],[42,16,.034,.5,.08]])w.lock(-6+a*.3,80,a,e,W,{out:o,puff:.2,curl:c,top:1})
  {const [,h,d]=b.head,y=HY+h*1.16,z=-d*.42;put(round(0,y+.02,z,.062,.052,.06),18,12,b.hair[1],HEAD,HAIR,{lift:2});for(let i=0;i<8;i++){const a=i/8*tau;put(drawn(each(6,k=>{const t=k/5,A=a+t*2.8,r=.07*sin(pi*(.12+.8*t));return [sin(A)*r,y-.03+.1*t,z+cos(A)*r,.025*sin(pi*(.1+.8*t)),.012]}),[0,1,0]),8,10,blend(...b.hair),HEAD,HAIR)}
   const P=w.tipped(drawn([[-.105,y+.02,z,.0015],[-.092,y+.02,z,.006],[.075,y+.02,z,.006],[.078,y+.02,z,.0075],[.1,y+.02,z,.0075],[.103,y+.02,z,.002]],[0,1,0]),0,.5,[0,y+.02,z],.5);put(P,8,16,(u,t)=>ink(t<.12?0xf0d0a0:t>.82?0xe58a86:t>.76?GOLD:RED),HEAD)}
  for(const q of sides)put(round(q*(b.head[0]+.013),HY-.062,-.004,.009,.013,.006),10,7,blend(0xffb36a,0xc8402c),HEAD,METAL)
 },
 // About four: a duffle coat, mittens on a string, yellow boots, and a hat to grow into.
 *otto(w){
  const {b,B,put,strip,badge,CHEST,HEAD,HY,trunk,j}=w,SKYB=0x5b8fb0,DEEP=0x3d6b8c,FLEECE=0xfff3dc,YOLK=0xf2b63c,CAP=0xc8402c,sway=w.sway(1),n=b.neck,m=b.waist,fluff=(a,t)=>.05*sin(a*13+t*9)+.04*sin(a*7-t*14)
  w.legs((u,t)=>ink((t*9|0)%2?0xf6ead2:0x6f8fae),.052,.044,.1);w.boots({top:.17,tint:YOLK,low:0xd9972a,dark:0xb87a22,trim:0xffe08a,laces:0,fold:0,strap:0,wide:.92,cap:0});w.sided((q,s)=>{const x=q*b.legs*1.05,S=turned([[.166,.05,.055,0,x],[.176,.057,.062,0,x],[.166,.061,.067,0,x],[.154,.058,.064,0,x]]);put(S,20,5,0xffd36e,B('shin'+s),LEATHER)})
  yield
  const S=w.torso({chest:1.12,belly:1.12}),[cut,shade]=w.flared([m-.043,.099,.106],[.225,.158,.156],{open:[.02,.16],folds:.05,n:6}),coat=cut();put(S,32,16,blend(SKYB,SKYB,DEEP),trunk,0,{shade:w.creased});put(coat,44,12,blend(DEEP,SKYB,SKYB,DEEP),sway,0,{shade});put(off(coat,-.005,1),32,6,FLEECE,sway);w.band(coat,.86,1.03,FLEECE,sway,.012);w.line(coat,.84,.005,.004,0xbfd9ea,sway,0,48)
  put(piece(S,0,0,0,0,.005,(u,t)=>[mix(-.03,.06,u),mix(.1,.99,t)]),6,10,DEEP,trunk);for(let i=0;i<3;i++){const t=.36+i*.21,o=off(S,.008);for(const q of sides)strip(o,[[.015,t],[.015+q*.045,t+.02],[.015+q*.07,t]],.006,.003,HIDE,trunk,LEATHER,8);const [x,y,z]=o(.015,t);put(drawn([[x-.024,y,z+.006,.004],[x-.018,y,z+.008,.0085],[x+.018,y,z+.008,.0085],[x+.024,y,z+.006,.004]],[0,0,1]),9,8,0xd9a05b,trunk)}
  for(const u of [.125,.875])w.pocket(coat,u,.24,.06,.46,SKYB,DEEP,sway)
  // A paper boat looks out of one of the pockets.
  {const q=coat(.105,.24),T=S=>w.tipped(S,0,-.12,q,.6);put(T(drawn([[q[0]-.034,q[1]+.034,q[2]+.012,.002],[q[0]-.02,q[1]+.014,q[2]+.012,.014,.006],[q[0]+.02,q[1]+.014,q[2]+.012,.014,.006],[q[0]+.034,q[1]+.034,q[2]+.012,.002]],[0,0,1])),8,10,0xffffff,sway);put(T(drawn([[q[0],q[1]+.012,q[2]+.012,.022,.005],[q[0],q[1]+.034,q[2]+.012,.013,.004],[q[0],q[1]+.058,q[2]+.012,.001]])),8,6,0xf3f6fa,sway)}
  yield
  // The hood is down, and warm inside.
  put(turned([[n+.02,.058,.056],[n+.035,.086,.086,-.012],[n+.018,.118,.118,-.024],[n-.02,.136,.13,-.03],[n-.055,.126,.112,-.03],[n-.062,.1,.09,-.02]],(a,t)=>-.14*bell(a>pi?(a-tau)/.6:a/.6)*ramp(.2,.7,t)),44,12,blend(FLEECE,FLEECE,SKYB,SKYB,DEEP),CHEST);put(turned([[n+.03,.07,.068],[n+.044,.09,.09,-.012],[n+.03,.107,.107,-.02],[n+.016,.09,.09,-.02]],fluff),50,8,FLEECE,CHEST,0,{shade:(u,t)=>1+1.6*fluff(u*tau,t)})
  w.sleeves(blend(SKYB,SKYB,DEEP),.044,.84);w.sided((q,s)=>{const f=(t,r)=>[...w.along(s,t),r],F=B('fore'+s),H=B('hand'+s),[x,y,z]=at3(w,s);put(drawn([f(.72,.04),f(.74,.054),f(.86,.057),f(.98,.052),f(1,.036)],[0,0,1],fluff),30,8,FLEECE,F,0,{shade:(u,t)=>1+1.6*fluff(u*tau,t)})
   put(round(x,y-.048,z+.004,.029,.045,.036,.9),16,12,blend(CAP,CAP,0x9c2f22),H);put(round(x-q*.004,y-.034,z+.034,.014,.025,.015,.9,(i,o,k)=>[i,o,k-.4*o]),10,8,CAP,H);badge(round(x,y-.048,z+.004,.029,.045,.036,.9),q*.25,.5,star(.017,3,2,.25),30,.003,0xffffff,H)})
  w.neck(.042);w.ears();w.scalp()
  // Brown hair that sticks out all round under the hat.
  const hat={y:.05,r:.153,tall:.15,ax:-.16,az:.13};w.under(hat)
  for(let i=0;i<9;i++)w.lock(180+(i-4)*25+j(8),24,180+(i-4)*28+j(14),-26+j(14),.034,{out:.24+j(.16),puff:.1});for(const q of sides){w.lock(q*66,28,q*70,-16,.026,{out:.24,puff:.1});w.lock(q*84,26,q*94,-22,.032,{out:.3,puff:.12})}
  for(const [a,e,W,c] of [[-42,8,.028,-.3],[-20,13,.03,-.2],[4,10,.032,.3],[28,14,.03,.4]])w.lock(a*.7+8,40,a,e,W,{out:.16,puff:.08,curl:c,top:1})
  yield
  // Knitted, too big, and with a bobble.
  const rib=(a,t)=>.02*sin(a*20)*(t>.62?1.6:.6)+.012*sin(t*60),lean=S=>w.tipped(S,hat.ax,hat.az),Y=HY+hat.y,crown=lean(turned([[Y+.235,.01,.01,-.05],[Y+.228,.06,.06,-.045],[Y+.19,.118,.118,-.03],[Y+.12,.158,.158,-.015],[Y+.05,.172,.172,-.008],[Y+.0,.166,.166]],rib)),brim=lean(turned([[Y+.052,.166,.166],[Y+.058,.186,.186],[Y+.03,.195,.195],[Y-.012,.192,.192],[Y-.03,.18,.18],[Y-.026,.16,.16]],rib))
  put(crown,64,26,(u,t)=>ink(t>.5&&t<.72&&(((u*16|0)+(t*20|0))%2)?0xffe9c4:CAP),HEAD,0,{shade:(u,t)=>1+5*rib(u*tau,t)});put(brim,64,10,FLEECE,HEAD,0,{shade:(u,t)=>1+4*rib(u*tau,t)})
  {const [x,y,z]=crown(0,0);for(let i=0;i<26;i++){const a=i*2.4,e=1-i/13,o=sqrt(1-e*e),d=[sin(a)*o,e,cos(a)*o],l=.05+j(.012);put(drawn([[x+d[0]*.02,y+.03+d[1]*.02,z+d[2]*.02,.018],[x+d[0]*l*.8,y+.03+d[1]*l*.8,z+d[2]*l*.8,.015],[x+d[0]*l*1.1,y+.03+d[1]*l*1.1,z+d[2]*l*1.1,.002]],[d[1],-d[0],.1]),6,4,i%3?FLEECE:0xf6d9b0,HEAD)}}
 }
})

// ── Faces ──────────────────────────────────────────────────────────
looks.pip={skin:'#f6cda8',shade:'#c9704a',iris:['#0f3a48','#1b8488','#8ff0d6'],lash:'#3d2019',brow:'#6a3d24',cheek:'#f0805c',lip:'#b4543c',w:21,h:22,gap:20.5,y:55}
looks.wilf={skin:'#f6bf9c',shade:'#c0664c',iris:['#1b3550','#3f7fae','#a8dcf4'],lash:'#4a2f28',brow:'#0000',cheek:'#ee7458',lip:'#0000',w:16.5,h:14.5,gap:19.5,y:54.5,old:1}
looks.edda={skin:'#f6ceb0',shade:'#a8689a',iris:['#2a1a48','#7a56b4','#d8b8ff'],lash:'#3a3048',brow:'#a9a3b8',cheek:'#e8806c',lip:'#a8505a',w:18.5,h:16,gap:20,y:56}
looks.nils={skin:'#e2a87c',shade:'#a8583a',iris:['#123c34','#3f8f6e','#b0ecc8'],lash:'#3f2618',brow:'#8a5a2c',cheek:'#dd6a4c',lip:'#a04a34',w:17,h:14.5,gap:19.5,y:54.5,bold:1.6}
looks.ines={skin:'#f2c5a0',shade:'#b4604a',iris:['#33190f','#96502a','#f8b46a'],lash:'#2a1715',brow:'#3c2620',cheek:'#ec7a60',lip:'#b0463c',w:20,h:20,gap:20,y:55,dots:1}
looks.otto={skin:'#f6cba8',shade:'#c0684a',iris:['#1c3148','#4a7fa8','#b4e2f6'],lash:'#33201a',brow:'#54382a',cheek:'#f0705a',lip:'#b4543c',w:22,h:24,gap:21,y:57,dots:1}
looks.rosa={skin:'#f4c8a4',shade:'#b9604a',iris:['#3a1d12','#a2582a','#ffc27a'],lash:'#35191a',brow:'#5a3024',cheek:'#ec7a60',lip:'#a83a3c',w:19.5,h:19,gap:20,y:55.5}
looks.mica={bird:true,skin:'#1c3650',shade:'#0b1c30',iris:['#4a230c','#d08a22','#ffe48a'],lash:'#0a1826',brow:'#fff1d8',cheek:'#f0805c',lip:'#0000',w:25,h:27,gap:21,y:49}
