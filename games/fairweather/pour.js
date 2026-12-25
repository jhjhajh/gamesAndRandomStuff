// What comes out of a jar: a small cloud that comes, lets go and leaves, or a small sun. And the columns of warm air that carry an umbrella up.
// All of it works indoors as well.
import {sheets} from './air.js'
import {smooth} from '../common/land.js'
const {sin,cos,min,max,hypot,floor,PI:pi}=Math

// How long each of them stays, in seconds, and what colour its cloud is.
const LAST=[2.5,2.9,1.9,2.6],TINTS=[0x8795a6,0xffffff,0xe2eee8,0xfff2da]
// What the small sheets are. A drop with its tail, a flake, a ring on the ground, a leaf, a spark, the sun itself, a soft puff, and light that falls.
const DROP=0,FLAKE=1,RING=2,LEAF=3,SPARK=4,SUN=5,PUFF=6,BEAM=7
const MOST=520

// `soil(x,z)` says what is on the ground, and `out()` whether we are out of doors at all.
export function pours(k,{wilds,ground,water,rnd,soil,out}){
 const {T,scene,renderer}=k,{common}=renderer,between=(a,b)=>a+(b-a)*rnd(),still=k.reduce

 // ── A cloud the size of a pillow ──
 const puffs=(()=>{
  const p=[],n=[],index=[],W=16,H=10
  for(const [x,y,z,r] of [[0,.04,0,.35],[-.33,-.03,.05,.25],[.34,-.04,-.03,.26],[-.14,.2,-.05,.24],[.17,.18,.06,.22],[-.55,-.09,-.04,.15],[.56,-.1,.05,.145],[.07,-.05,.23,.22],[-.08,-.04,-.22,.21]]){
   const o=p.length/3;for(let j=0;j<=H;j++)for(let i=0;i<=W;i++){const a=i/W*2*pi,b=j/H*pi,q=[sin(b)*sin(a),cos(b),sin(b)*cos(a)];n.push(...q);p.push(x+q[0]*r,y+q[1]*r,z+q[2]*r)}
   for(let j=0;j<H;j++)for(let i=0;i<W;i++){const a=o+j*(W+1)+i;index.push(a,a+W+1,a+1,a+1,a+W+1,a+W+2)}
  }
  const g=new T.BufferGeometry(p,null,index);g.setAttribute('normal',new T.Float32BufferAttribute(n,3));return g
 })(),inks={}
 // Lit like the big ones: bright on top, blue underneath, and the light comes through where it is thin. It is never quite still.
 const look={name:'puff',clear:true,firm:true,bend:'{vec3 o=at-(model*vec4(0.,0.,0.,1.)).xyz;at+=lean*.09*(textureLod(wool,o.xy*.5+o.z*.3+time*.03,1.).g-.45);}',
  skin:`{vec3 v=normalize(near);float thick=max(-dot(v,n),0.),l=clamp(.42+.42*n.y+.34*dot(n,sunWay)+.5*(textureLod(wool,at.xy*.6+at.z*.4,0.).g-.45),0.,1.);
base.rgb=base.rgb*mix(mix(vec3(.50,.58,.74),vec3(1.12,1.10,1.06),smoothstep(.12,.8,l)),vec3(1.1),pow(1.-thick,3.)*.45)*(above*.86+sunInk*.34);}`}
 function puff(p,x,y,z,size,color=0xffffff){
  const m=inks[color]??=Object.assign(new T.MeshBasicMaterial({color}),{look}),o=new T.Mesh(puffs,m);o.position.set(x,y,z);o.scale.setScalar(size);o.raycast=()=>{};p.add(o);return o
 }

 // ── What falls out of it ──
 // Each is a sheet: where it is and how it is turned, how wide and high, what it is, and how much of it there is.
 const many=sheets(k,scene,rnd),bits=[],dots=many('bits',MOST,`{vec2 q=vec2(position.x,position.y*2.-1.)*grow.xy;lean=vec3(grow.z,grow.w,grow.z>5.5?spot.w:grow.x*97.);at=abs(grow.z-2.)<.5?spot.xyz+vec3(q.x,.015,q.y):facing(spot.xyz,q,grow.z<.5||grow.z>4.5?0.:spot.w);}`,`{
vec2 q=st*2.-1.;float r=length(q),kind=lean.x,a=lean.y,d=0.;vec3 c=vec3(.84,.92,1.);
if(kind<.5)d=(1.-q.x*q.x)*smoothstep(0.,.6,st.y)*.85;
else if(kind<1.5){d=smoothstep(1.,.45,r);c=vec3(.98,.99,1.);}
else if(kind<2.5)d=smoothstep(.26,0.,abs(r-.74))*.8;
else if(kind<3.5){d=step(abs(q.x),(1.-q.y*q.y)*.62);float one=fract(lean.z);c=one<.4?vec3(.55,.70,.24):one<.7?vec3(.93,.90,.80):vec3(.80,.62,.30);}
else if(kind<4.5){d=smoothstep(1.,.15,r);c=vec3(1.7,1.32,.62);}
else if(kind<5.5){float t=atan(q.y,q.x)*1.27324+time*.25,x=abs(fract(t)-.5)*.7854*r,disc=smoothstep(.30,.27,r),ray=smoothstep(.036,.022,x)*smoothstep(.36,.38,r)*smoothstep(.56,.52,r);
d=max(max(disc,ray),.62*smoothstep(1.,.1,r)*smoothstep(1.,.1,r));c=mix(vec3(1.5,1.12,.5),vec3(1.75,1.5,.92),max(disc*(1.-.35*smoothstep(-.1,.28,length(q-vec2(-.08,.09)))),ray));}
else if(kind<6.5){d=smoothstep(1.,.2,r+(textureLod(wool,st*.22+lean.z,0.).g-.45)*.9);c=vec3(.97,.98,1.);}
else{d=(1.-q.x*q.x)*(1.-q.x*q.x)*smoothstep(0.,.25,st.y)*smoothstep(1.,.55,st.y);c=vec3(1.5,1.2,.66);}
a*=d;if(a<.01)discard;base=vec4(c*(above*.95+sunInk*.3),a);}`)
 dots.renderOrder=62
 // A line that the wind draws: it comes along the ground and ends in a curl.
 const lines=[],curls=many('curls',18,`{float f=grow.x*1.55,u=position.y,big=grow.y;
#define WAY(U) (spot.xyz+vec3(gale.x,0.,gale.y)*big*mix(-2.7,.45,min((U)/.55,1.))+vec3(-gale.y,0.,gale.x)*grow.z*(1.-.4*(U))+vec3(0.,(.16+.1*sin((U)*7.+spot.w))*big,0.)+.42*big*(1.-.6*max(0.,(U)-.55)/.45)*(vec3(gale.x,0.,gale.y)*sin(max(0.,(U)-.55)*15.)-vec3(0.,1.,0.)*cos(max(0.,(U)-.55)*15.))+vec3(0.,.42*big,0.))
vec3 q=WAY(u),z=WAY(u+.015),v=normalize(cross(normalize(z-q),q-eye));float way=distance(q,eye),on=smoothstep(f,f-.05,u)*smoothstep(f-.62,f-.2,u);
at=q+v*position.x*(.011+.0016*way)*smoothstep(0.,.1,u)*smoothstep(1.,.9,u);lean=vec3(0.,on*grow.w,0.);}`,`{float a=lean.y*(1.-pow(abs(st.x*2.-1.),2.));if(a<.01)discard;base=vec4(vec3(1.,1.,.98)*(above+sunInk*.25),a*.85);}`,{parts:44})
 curls.renderOrder=61
 // Rows of eight numbers go into the places of a shape.
 const show=(mesh,rows)=>{const {spot,grow}=mesh.geometry.attributes,n=min(rows.length,spot.count);for(let i=0;i<n;i++)for(let j=0;j<4;j++){spot.array[i*4+j]=rows[i][j];grow.array[i*4+j]=rows[i][j+4]}if(n)spot.needsUpdate=grow.needsUpdate=true;mesh.geometry.many=n;mesh.visible=n>0}
 // Something that flies: where, how fast, for how long, how large, how much of it. `drag` slows it down, `sway` makes it flutter.
 const throwOut=(kind,x,y,z,o)=>{if(bits.length<MOST)bits.push({kind,x,y,z,vx:0,vy:0,vz:0,g:0,age:0,life:1,w:.02,h:o.w||.02,a:1,turn:rnd()*6.3,spin:0,grow:0,drag:0,sway:0,low:-99,...o})}

 // ── One pour ──
 const guests=[]
 function shower(jar,{x,y,z},size=1){
  const open=out(),land=open?soil(x,z):'',g=new T.Group;g.position.set(x,y+(jar>2?1.35:1.25)*size,z);scene.add(g);g.scale.setScalar(.01)
  // How low things fall there: on to whatever was meant, and beside it to the ground.
  const low=(a,b)=>{const f=open?max(ground(a,b),water(a,b)??-99):0;return y>f+.3&&hypot(a-x,b-z)<.24*size?y-.1:f}
  puff(g,0,0,0,jar>2?.62:jar>1?.8:1,TINTS[jar]);if(jar>2){g.children[0].position.set(-.3,-.17,.05);puff(g,.36,-.2,-.06,.45,TINTS[3])}
  guests.push({g,jar,x,y,z,size,low,land,age:0,due:0,seed:rnd()*9})
  if(jar===2&&!still)for(let i=0;i<6;i++)lines.push({x,y:low(x,z),z,late:.15+i*.13,age:0,big:size*between(.75,1.15),side:(i%3-1)*.34*size+between(-.1,.1),seed:rnd()*9})
  // Where it was white, spring looks out for as long as it is warm.
  if(jar===3&&land==='snow')for(let i=0;i<5;i++){const a=i*2.4+1,r=.16+.11*i;bloom(x+sin(a)*r,z+cos(a)*r,.5+i*.12)}
 }
 const emit={
  0:o=>{const a=rnd()*6.3,r=rnd()**.5*.5*o.size,x=o.x+cos(a)*r,z=o.z+sin(a)*r*.6;throwOut(DROP,x,o.g.position.y-.16*o.size,z,{vy:-between(4.6,6.2),w:.0085,h:between(.06,.1),low:o.low(x,z),land:'rain',a:.95,life:2})},
  1:o=>{const a=rnd()*6.3,r=rnd()**.5*.52*o.size,x=o.x+cos(a)*r,z=o.z+sin(a)*r*.62,s=between(.014,.034);throwOut(FLAKE,x,o.g.position.y-.14*o.size,z,{vy:-between(.75,1.25),w:s,h:s,sway:between(.2,.5),low:o.low(x,z),land:'snow',life:4})},
  2:o=>{const [u,v]=common.gale,s=between(-.6,.6)*o.size,f=between(2.6,5),far=between(.6,1.8),white=o.land==='snow',a=white?between(.05,.12):between(.022,.05);throwOut(white?PUFF:LEAF,o.x-u*far-v*s,o.low(o.x,o.z)+between(.02,.5),o.z-v*far+u*s,{vx:u*f,vz:v*f,vy:between(.1,.9),w:a,h:a,drag:.7,sway:.3,spin:white?0:between(4,9),grow:white?.25:0,a:white?.5:1,life:between(.7,1.3)})},
  3:o=>{const a=rnd()*6.3,r=rnd()**.5*.55*o.size,wet=o.land==='water'||o.land==='ice',s=wet?.08:between(.008,.016);throwOut(wet?PUFF:SPARK,o.x+cos(a)*r,o.low(o.x,o.z)+.05,o.z+sin(a)*r,{vy:between(.25,.6),w:s,h:s,sway:.3,grow:wet?.16:0,a:wet?.3:.95,life:between(.8,1.5)})}
 },rate=[36,30,15,13],from=[.32,.28,.15,.3],till=[1.85,2.1,1,2]
 // Where a drop lands there is a ring, and two smaller ones jump. A flake stays for a moment.
 const landed={
  rain(b){throwOut(RING,b.x,b.low,b.z,{w:.02,h:.02,grow:.28,life:.42,a:.85,turn:0});for(let i=0;i<2;i++)throwOut(FLAKE,b.x,b.low+.02,b.z,{vx:between(-.5,.5),vz:between(-.5,.5),vy:between(.7,1.4),g:-9,w:.0075,h:.0075,life:.26,a:.8})},
  snow(b){throwOut(FLAKE,b.x,b.low+.012,b.z,{w:b.w,h:b.h*.6,life:.9,a:.95})}
 }
 // A crocus: petals round a bit of yellow, and thin leaves.
 const shoots=[],crocus=()=>{
  const g=new T.Group,c=[0x8a63c4,0xb79be0,0xf4efe2][floor(rnd()*3)];wilds.add(g);k.cyl(g,0x5f9a4c,0,.05,0,.007,.1,.009,6)
  for(let i=0;i<5;i++){const a=i/5*2*pi;k.ball(g,c,sin(a)*.021,.128,cos(a)*.021,.021,.046,.015).rotation.y=a}
  k.ball(g,0xf2b632,0,.15,0,.012,.022,.012);for(let i=0;i<4;i++){const a=i*1.7;k.rod(g,0x4f8a42,[0,0,0],[sin(a)*.05,.1,cos(a)*.05],.004)}
  return g
 }
 function bloom(x,z,late){const g=crocus();g.position.set(x,ground(x,z)-.01,z);g.rotation.y=rnd()*6.3;g.scale.setScalar(.01);g.userData.own=true;shoots.push({g,age:-late,size:between(1.1,1.7)})}

 // ── Warm air ──
 // Strands that wind upwards, a few leaves and feathers among them, and round it all a faint column that can be seen from afar.
 const lifts=[],EACH=24;let columns=null
 const rising=n=>many('rising',n*EACH,`{float kind=floor(grow.z),phase=fract(grow.z),low=spot.y,H=spot.w-low,s=grow.y,u=position.y;vec3 q;lean=vec3(kind,0.,phase);at=eye;
if(grow.w>.01){vec3 side=normalize(vec3(eye.z-spot.z,0.,spot.x-eye.x));
if(kind<.5){at=vec3(spot.x,low+u*H,spot.z)+side*position.x*grow.x*(.92+.2*u);lean.y=grow.w;lean.z=u*H;}
else{float l=kind<1.5?min(H*.6,2.4+3.*s):.0,t=fract(time*(kind<1.5?.9+.6*s:.55+.3*s)*1.9/(H+l)+phase),y=t*(H+l)-l+u*l,R=.30+.66*fract(s*7.3);
#define UP(Y) vec3(spot.x+cos(s*40.+(Y)*.75+time*.5)*grow.x*R*(.9+.25*(Y)/H),low+(Y),spot.z+sin(s*40.+(Y)*.75+time*.5)*grow.x*R*(.9+.25*(Y)/H))
float there=smoothstep(0.,.8,y)*smoothstep(H,H-2.2,y);q=UP(y);float way=distance(q,eye);
if(kind<1.5){vec3 z=UP(y+.1);at=q+normalize(cross(z-q,q-eye))*position.x*(.011+.0023*way);lean.y=grow.w*there*sin(u*3.1416);}
else{float a=time*(1.6+s)+phase*9.,b=(.05+.035*s)*(1.+.02*way);at=facing(q,vec2(position.x*(.5+.5*abs(cos(a)))*(1.-pow(u*2.-1.,2.))*.55,u*2.-1.)*b,a*.7);lean.y=grow.w*there;}}}}`,`{float a=lean.y;vec3 c=vec3(1.12,1.02,.80);
if(lean.x<.5){float x=st.x*2.-1.,y=lean.z,m=textureLod(wool,vec2(st.x*.35,y*.05-time*.16),0.).g;a*=(1.-x*x)*(.05+.30*smoothstep(.35,.75,m))*smoothstep(0.,1.5,y)*smoothstep(1.,.8,st.y);}
else if(lean.x<1.5)a*=.85*(1.-pow(abs(st.x*2.-1.),2.));
else c=lean.z<.4?vec3(1.05,1.03,.98):lean.z<.75?vec3(.60,.74,.28):vec3(.90,.66,.32);
if(a<.01)discard;base=vec4(c*(above*.9+sunInk*.32),a);}`,{parts:32})
 function warm(dt){
  let busy=false
  if(lifts.length&&columns?.n!==lifts.length){const m=rising(lifts.length);if(columns)scene.remove(columns.m);columns={m,n:lifts.length};for(const o of lifts)o.seen??=o.on?1:0;busy=true}
  if(!columns)return false
  for(const o of lifts){const to=o.on?1:0;if(o.seen!==to){o.seen=still?to:to?min(1,o.seen+dt/1.2):max(0,o.seen-dt/.8);busy=true}}
  if(busy)show(columns.m,lifts.flatMap(({x,z,r,low,top,seen},i)=>Array.from({length:EACH},(_,j)=>{const s=(j*.618034+i*.37)%1;return [x,low,z,top,r,s,(j?j<16?1:2:0)+(j*.7548+i*.21)%1*.999,seen]})))
  columns.m.visible=out()&&lifts.some(o=>o.seen>.01);return busy
 }

 return {
  puff,shower,lifts,warm,
  // One moment for all of it. Returns whether anything is still going on.
  drift(dt){
   for(const o of [...guests]){
    const {jar,g,size}=o,t=o.age+=dt,end=LAST[jar],s=still?1:smooth(0,.16,t)*(1+.22*sin(min(1,t/.42)*pi))*(1-smooth(end-.5,end,t))
    g.scale.setScalar(max(.01,size*s));if(!still){g.position.y=o.y+(jar>2?1.35:1.25)*size+.03*sin(t*2.6+o.seed);if(jar===2){const e=max(0,t-.9)**2*3;g.position.x=o.x+common.gale[0]*(e-.5);g.position.z=o.z+common.gale[1]*(e-.5)}}
    if(!still&&t>from[jar]&&t<till[jar]){o.due+=dt*rate[jar]*size;while(o.due>=1){o.due--;emit[jar](o)}}
    if(t>=end){scene.remove(g);guests.splice(guests.indexOf(o),1)}
   }
   for(let i=bits.length;i--;){
    const b=bits[i];b.age+=dt;b.vy+=b.g*dt;const q=Math.exp(-b.drag*dt),f=b.sway*cos(b.age*5+b.turn*9);b.vx*=q;b.vz*=q;b.x+=(b.vx+f)*dt;b.y+=b.vy*dt;b.z+=(b.vz-f*.7)*dt;b.turn+=b.spin*dt;b.w+=b.grow*dt;b.h+=b.grow*dt
    const down=b.land&&b.y<b.low;if(down||b.age>b.life){bits.splice(i,1);if(down)landed[b.land](b)}
   }
   for(let i=lines.length;i--;){const l=lines[i];if((l.age+=dt)>l.late+.95)lines.splice(i,1)}
   for(const o of [...shoots]){const t=o.age+=dt;o.g.scale.setScalar(max(.01,o.size*smooth(0,.7,t)*(1+.12*sin(min(1,max(0,t)/.9)*pi))*(1-smooth(6.2,7.4,t))));if(t>7.4){wilds.remove(o.g);shoots.splice(shoots.indexOf(o),1)}}
   const rows=bits.map(b=>[b.x,b.y,b.z,b.turn,b.w,b.h,b.kind,b.a*smooth(0,.08,b.age)*(1-smooth(b.life*.6,b.life,b.age))])
   for(const o of guests)if(o.jar===3){
    const {x,y,z}=o.g.position,s=o.g.scale.x,low=o.low(o.x,o.z);rows.push([x,y,z,0,.95*s,.95*s,SUN,min(1,s/o.size)])
    for(let i=0;i<6;i++){const a=i*2.4+o.seed,r=(.1+.075*i)*o.size,h=(y-low)/2;rows.push([x+cos(a)*r,low+h,z+sin(a)*r,0,.05+.03*(i%3),h,BEAM,.26*min(1,s/o.size)*(.6+.4*sin(o.age*(2+i*.4)+i*2))])}
   }
   show(dots,rows);show(curls,lines.filter(l=>l.age>l.late).map(l=>[l.x,l.y,l.z,l.seed,(l.age-l.late)/.95,l.big,l.side,1]))
   return guests.length+bits.length+lines.length+shoots.length>0
  }
 }
}
