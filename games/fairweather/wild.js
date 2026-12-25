// What grows and lies about in the valley: rocks, trees of the right kind for every weather, reeds, big leaves, mushrooms and flowers.
import {scatter} from '../common/land.js'
import {stacks} from './stone.js'
import {herd,SHOWN} from './herd.js'
import {spots,heaps,slates,pads,runs,river,pools,rocks,crags,stairs,places,kept,boat} from './valley.js'
const {sin,cos,abs,min,max,hypot,floor,ceil,atan2,sqrt,PI:pi}=Math

export function wild(k,land,W){
 const {T,mesh,plants}=k,{ground,free,rnd,stone,green,lib,along}=land,C=k.c,{trunks}=W
 const between=(a,b)=>a+rnd()*(b-a),pick=l=>l[floor(rnd()*l.length)]
 const ink=c=>{const q=new T.Color(c);return [q.r,q.g,q.b]},inks=(...l)=>l.map(ink)

 // ── How they look ──
 // Leaves right in front of the camera thin out. In the wind crowns lean over and come back, everywhere else they hardly stir, and where there is no weather they do not.
 const leafy=new T.MeshLambertMaterial({vertexColors:true});leafy.look={name:'leafy',lib:'uniform float own;'+SHOWN,skin:`dull=.55;nag=(texture(wool,at.xz*.27+at.y*vec2(.19,-.23)).g-.5)*1.5+nag*.12;hold=.44;{float d=length(near)*(1.+5.*own),f=st.x;if(d<4.4)f=min(f,smoothstep(2.2,4.4,d));if(f<1.)thin(f);
// Where there is no weather, seven years of mist have made everything silver, and dew hangs in it that nothing shakes off.
if(none>.01){float silver=.22;
#ifdef PAINT
if(part.z==0.){silver=.6;extra+=.5*none*step(.95,texture(grit,part.xy*.9).r)*smoothstep(13.,4.,d);}
#endif
base.rgb=mix(base.rgb,mix(vec3(.36,.49,.44),vec3(.82,.92,.83),smoothstep(.05,.7,dot(base.rgb,vec3(.35,.5,.15)))),silver*none);}}`,bend:`tint*=mod(abs(grow.w),2.);st.x=shown(grow.w,distance(spot.xyz,eye));
{float h=max(0.,p.y-spot.y);vec4 w=airs(spot.xz,0.);float g=gust(spot.xz),live=min(1.,w.x+w.y*.4+w.z*2.+w.w);
at.xz+=h*h*.0045*live*vec2(sin(time*1.2+spot.x*.4),cos(time*.9+spot.z*.5))+gale.xy*w.z*min(h*h,h*2.4)*(.05+.13*g);
#ifdef PAINT
if(part.z==0.)at+=.022*live*(1.+2.*w.z*g)*vec3(sin(time*2.3+p.x*7.+p.y*5.),sin(time*2.9+p.z*8.+p.x*3.),cos(time*2.1+p.z*6.+p.y*4.));
#endif
}`}
 const crag=new T.MeshLambertMaterial({vertexColors:true});crag.look={name:'crag',lib:lib+green+SHOWN,skin:`
if(st.x<1.)thin(st.x);
dull=.45;vec3 lean=n;vec3 wide=abs(dFdx(near))+abs(dFdy(near));vec4 fine=.5*(grain(at.xz*17.+at.y*vec2(13.,-9.))+grain(mat2(.8,.6,-.6,.8)*at.xz*11.+at.y*vec2(5.,7.))),mid=grain(at.xz*5.+at.y*vec2(4.,-3.));float rock=1.;vec3 c=vec3(0.);
${stone}
// Grass and moss sit on top of what is flat, more of it where it rains.
{float e=(mid.r-.5)*.5+(fine.g-.5)*.2;c=mix(c,turf(at.xz,.4,L4)*(.8+.3*fine.r),smoothstep(.8,.9,lean.y+e*.5+.1*L4.x-.12*L4.w-.1*none)*(1.-.7*L4.y));}
base.rgb=c*tint.r;`,bend:'tint=vec3(1.);st.x=1.;\n#ifdef MANY\ntint*=mod(abs(grow.w),2.);st.x=shown(grow.w,distance(spot.xyz,eye));\n#endif\n'}
 const {form}=scatter(k,leafy),{strew}=herd(k,()=>k.scene.visible)
 // Each kind has a simple shape as well, for far away and for its shadow: the same lumps with few large leaves, and sticks with four sides. `plain` is true while that one is made.
 let plain=false
 // At the ends of balls and cones there are triangles without any surface.
 const tidy=g=>{const p=g.attributes.position.array,l=g.index.array,same=(a,b)=>abs(p[a*3]-p[b*3])+abs(p[a*3+1]-p[b*3+1])+abs(p[a*3+2]-p[b*3+2])<1e-6;g.setIndex([...l].filter((_,i)=>{const t=i-i%3;return !same(l[t],l[t+1])&&!same(l[t+1],l[t+2])&&!same(l[t],l[t+2])}));return g}
 const made=f=>{const a=tidy(form(f));plain=true;a.simple=tidy(form(f));plain=false;return a}
 // Nobody counts the sides of a twig, or of a berry.
 const knobs={},knob=n=>knobs[n]??=new T.SphereGeometry(1,n,ceil(n*.6)),ball=(g,c,x,y,z,a,b=a,d=a)=>{const m=mesh(g,knob(a<.06?plain?4:5:plain?5:10),c,x,y,z);m.scale.set(a,b,d);return m}
 const cyl=(g,c,x,y,z,r,h,b=r,n=12)=>k.cyl(g,c,x,y,z,r,h,b,plain?min(n,5):n),rod=(g,c,a,b,r)=>{const m=k.rod(g,c,a,b,r);m.geometry=new T.CylinderGeometry(r,r,hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),plain?4:7,1,plain);return m}

 // ── Rocks ──
 // A stone is what is left of a ball after some flat cuts. `cuts` is how many, and w, h and d how large it is.
 function boulder(seed,w,h,d,cuts,n=14,m=9){
  let s=seed;const r=()=>(s=s*16807%2147483647)/2147483647,planes=[[0,1,0,.62+.2*r()]];r();r()
  for(let i=0;i<cuts;i++){const y=1-2*(i+.5)/cuts,a=i*2.4+r()*.9,q=sqrt(1-y*y);planes.push([q*sin(a),y*.8+.12*r(),q*cos(a),.62+.34*r()])}
  const p=[],q=[],index=[]
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const a=i/n*2*pi,b=j/m*pi,v=[sin(b)*sin(a),cos(b),sin(b)*cos(a)];let best=1.15,N=v
   for(const [x,y,z,c] of planes){const o=v[0]*x+v[1]*y+v[2]*z;if(o>.05&&c/o<best){best=c/o;N=[x,y,z]}}
   p.push(v[0]*best*w,v[1]*best*h,v[2]*best*d);const l=hypot(N[0]/w,N[1]/h,N[2]/d);q.push(N[0]/w/l,N[1]/h/l,N[2]/d/l)
  }
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;index.push(a,b,a+1,a+1,b,b+1)}
  const g=new T.BufferGeometry(p,null,index);g.setAttribute('normal',new T.Float32BufferAttribute(q,3));return g
 }
 const cut=(n,m,...o)=>{const g=boulder(...o);g.simple=boulder(...o.slice(0,5),n,m);return g}
 const stones={
  round:cut(8,5,5,1,.78,.92,11),slab:cut(8,5,17,1.5,.5,1.1,9),tooth:cut(8,5,29,.72,1.9,.62,9),block:cut(8,5,41,.95,1,.85,7),
  small:cut(5,3,53,.3,.2,.26,8,9,6)
 }

 const piles=stacks(k,land,W,crag)
 // ── What stands where ──
 // Nothing may stand in the way of a puzzle: not on level ground, not where something rolls, not in a river or on a path.
 const taken=[[boat[0],boat[1],2.6],...kept,...crags.map(([x,z,,r])=>[x,z,r*1.7])],steep=(x,z)=>hypot(ground(x+.6,z)-ground(x-.6,z),ground(x,z+.6)-ground(x,z-.6))/1.2,lines=[runs.bench,runs.van,runs.ditch,runs.spill,stairs]
 const points=[...Object.entries(spots).filter(([n])=>!/house|chimney|tunnel|buffers/.test(n)).map(([,s])=>s),...heaps,...slates]
 const level=(x,z,r)=>pads.some(([a,b,w,d])=>abs(x-a)<w+r&&abs(z-b)<d+r)
 const open=(x,z,r,{tilt=.7,low=1.1,pad=.5}={})=>free(x,z)&&free(x+r,z)&&free(x-r,z)&&free(x,z+r)&&free(x,z-r)&&ground(x,z)>low&&steep(x,z)<tilt&&!level(x,z,pad)
  &&!points.some(([a,b])=>hypot(a-x,b-z)<r+1.4)&&!lines.some(l=>along(l,x,z)[0]<r+1.1)&&!pools.some(([a,b,w,d])=>hypot((x-a)/(w+r),(z-b)/(d+r))<1.05)
  &&along(river,x,z)[0]>2.6+r&&!taken.some(([a,b,w])=>hypot(a-x,b-z)<w+r)
 const list={},put=(kind,x,z,{s=1,h=s,b=1,r=.5,turn=rnd()*6.3,sink=.06,solid=0}={})=>{(list[kind]??=[]).push([x,ground(x,z)-sink,z,turn,s,h,b]);taken.push([x,z,r]);if(solid)trunks.push([x,z,solid])}
 // Some of a kind round a point, closer together towards the middle.
 const some=(x,z,r,many,f,o={})=>{for(let i=0,n=0;i<many*4&&n<many;i++){const a=rnd()*2*pi,d=r*rnd()**.65,X=x+cos(a)*d,Z=z+sin(a)*d;if(open(X,Z,o.r??.8,o)){f(X,Z);n++}}}
 const weather=(x,z)=>{const c=land.sky.at(x,z);return c.findIndex(v=>v>.5)}

 // Trees. Each is one shape for the whole valley.
 const leaves={rain:inks(0x0f4a34,0x2f7f45,0x86bb4a),pale:inks(0x7f9a8a,0xb7cbb0,0xeef3dc),wind:inks(0x1f5040,0x47845a,0xa2bf6a),gold:inks(0x3d5a26,0x7f9a34,0xe0cf58),fir:inks(0x10383a,0x235e4c,0x5c9a68)}
 const crown=(g,l,o)=>mesh(g,plants.crown(l,plain?{...o,gap:o.gap*2.2,long:o.long*1.9,round:[5,3]}:o),0xffffff,0,0,0),trunk=(g,c,l,n=9)=>mesh(g,new T.LatheGeometry(l.map(([r,y])=>new T.Vector2(r,y)),plain?5:n),c,0,0,0)
 const bark=0x6b4a38,grey=0x8a7f74
 const trees={
  // A willow: long strands hang from a round head down to where one can walk between them.
  willow:made(g=>{
   trunk(g,bark,[[.55,-.2],[.34,.3],[.25,1.2],[.24,2.2],[.32,3]]);for(let i=0;i<5;i++){const a=i*1.26+.3;rod(g,bark,[0,2.5,0],[1.25*sin(a),4,1.25*cos(a)],.09)}
   crown(g,[[0,4.5,0,1.5,.95],[1.05,4.1,.5,1.05,.8],[-.9,4.15,.75,1.05,.8],[.1,4.05,-1.15,1.1,.8]],{inks:leaves.rain,hang:1.3,gap:.3,long:.42})}),
  fir:made(g=>{trunk(g,C.dark,[[.3,-.2],[.19,.25],[.13,1.2],[.08,4]],8);const h=plants.boughs([[.95,1.5,.5],[1.6,1.28,.5],[2.25,1.08,.5],[2.9,.88,.5],[3.5,.68,.48],[4.05,.5,.46],[4.55,.33,.45],[5.05,.18,.5]],plain?7:12,leaves.fir,plain?5:8);mesh(g,h,0xffffff,0,0,0)}),
  // On the ridge everything has grown away from the wind.
  bent:made(g=>{let x=0,y=-.2;for(let i=0;i<6;i++){const u=x+.06+i*.13,v=y+.62;rod(g,bark,[x,y,.05*sin(i)],[u,v,.05*sin(i+1)],.2-.022*i);x=u;y=v}
   crown(g,[[1.5,3.15,0,.85,.4],[2.5,3.4,.3,.9,.36],[2.1,3.75,-.35,.75,.34],[3.4,3.65,-.1,.7,.28],[.9,2.7,-.4,.5,.3]],{inks:leaves.wind,hang:.1,gap:.24,long:.34,low:-.7})}),
  // Stone pines: a bare trunk and a flat green umbrella.
  pine:made(g=>{let x=0,y=-.2;for(let i=0;i<6;i++){const u=x+.1*sin(i*.9+.4),v=y+.8;rod(g,0x8f5f42,[x,y,0],[u,v,0],.2-.018*i);x=u;y=v}for(let i=0;i<5;i++){const a=i*1.26;rod(g,0x8f5f42,[x,y-.5,0],[x+1.05*sin(a),y+.32,1.05*cos(a)],.06)}
   crown(g,[[x,y+.75,0,1.35,.5],[x+1.15,y+.5,.4,.95,.42],[x-1.05,y+.52,.55,.95,.42],[x+.15,y+.5,-1.2,1,.42],[x-.1,y+.48,1.25,.85,.38]],{inks:leaves.gold,hang:-.2,gap:.27,long:.34,low:-.55})}),
  palm:made(g=>{let x=0,y=-.2;for(let i=0;i<8;i++){const u=x+.02+.035*i,v=y+.6;rod(g,i%2?0x9a7350:0x8a6545,[x,y,0],[u,v,0],.17-.008*i);x=u;y=v}
   const f=plants.fern(g,x,y-.1,0,2.1,plain?9:17);f.rotation.x=.08;for(let i=0;i<4;i++)ball(g,0x8a5a2c,x+.16*sin(i*1.6),y-.1,.16*cos(i*1.6),.11)}),
  // The trees in between have had neither rain nor wind for seven years. They are thin, and hold their leaves quite still.
  thin:made(g=>{trunk(g,0xcfc6b4,[[.26,-.2],[.15,.3],[.1,1.6],[.07,3]],8);for(const [y,r] of plain?[]:[[.7,.13],[1.3,.115],[1.95,.1],[2.4,.09]])cyl(g,0x5a5048,.01,y,0,r,.07,r,8);for(let i=0;i<4;i++){const a=i*1.7+.4;rod(g,0xcfc6b4,[0,1.7+i*.25,0],[.6*sin(a),2.6+i*.3,.6*cos(a)],.035)}
   crown(g,[[.35,3,.2,.62,.5],[-.45,3.25,-.1,.58,.5],[.05,3.75,-.3,.6,.55],[.1,4.3,.15,.42,.45]],{inks:leaves.pale,gap:.19,long:.27,hang:.35})}),
  // An old round one with thick boughs, for climbing.
  old:made(g=>{trunk(g,grey,[[.75,-.3],[.46,.2],[.36,.9],[.38,1.7],[.3,2.3]],10);for(let i=0;i<5;i++){const a=i*1.26+.2;rod(g,grey,[.1*sin(a),1.7,.1*cos(a)],[1.35*sin(a),3+.25*(i%2),1.35*cos(a)],.13)}for(let i=0;i<5;i++){const a=i*1.26+.7;rod(g,grey,[.2*sin(a),.12,.2*cos(a)],[.95*sin(a),-.12,.95*cos(a)],.11)}
   // One more lump, for the bough that would end below the leaves. The swing hangs from it.
   crown(g,[...Array.from({length:9},(_,i)=>[(i>6?.6:1.4)*sin(i*2.4),3.35+i*.17,(i>6?.6:1.4)*cos(i*2.4),i>6?.95:1.1,.8]),[1.5*sin(1.46),3.62,1.5*cos(1.46),.78,.56]],{inks:leaves.pale,gap:.21,long:.3,low:-.6})}),
 }
 const bushes={
  bush:made(g=>crown(g,Array.from({length:4},(_,i)=>[.34*sin(i*1.9),.3+.05*i,.32*cos(i*1.9),.46,.42]),{long:.24,gap:.19,low:-.4,inks:leaves.pale})),
  wet:made(g=>crown(g,Array.from({length:4},(_,i)=>[.4*sin(i*1.9),.36+.06*i,.38*cos(i*1.9),.52,.48]),{long:.3,gap:.2,low:-.4,inks:leaves.rain})),
  // Gorse, with a yellow flower on every second twig.
  gorse:made(g=>{crown(g,Array.from({length:3},(_,i)=>[.38*sin(i*2.1),.28,.36*cos(i*2.1),.48,.36]),{long:.17,gap:.15,low:-.3,hang:-.3,inks:leaves.wind});for(let i=0;i<34;i+=plain?3:1){const a=i*2.4,r=.75*sqrt((i+.5)/34);ball(g,0xf2c230,r*sin(a),.66-.42*r*r,r*cos(a),plain?.069:.045)}}),
  sage:made(g=>crown(g,Array.from({length:3},(_,i)=>[.3*sin(i*2.1),.24,.3*cos(i*2.1),.4,.32]),{long:.2,gap:.16,low:-.3,hang:-.6,inks:leaves.gold})),
  fern:made(g=>plants.fern(g,0,0,0,.95,plain?8:18)),
  reed:made(g=>{for(let i=0;i<7;i+=plain?2:1){const a=i*.9,x=.2*cos(a),z=.2*sin(a),l=1.1+.35*(i%3);mesh(g,new T.ConeGeometry(.022,l,3),i%2?0x5d8f4a:0x7ba65a,x,l/2,z).rotation.z=-.08*cos(a);if(i%2)cyl(g,0x7a4a2c,x*1.2,l*.94,z,.038,.24,.038,6)}}),
  // Tall dry grass that nobody has cut and nothing has bent.
  straw:made(g=>{for(let i=0;i<13;i+=plain?3:1){const a=i*2.4,r=.05+.025*i,l=.7+.3*((i*.618)%1),x=r*cos(a),z=r*sin(a);const m=mesh(g,new T.ConeGeometry(plain?.034:.02,l,3),i%3?0xd3d6b6:0xb9c4a4,x*1.4,l/2,z*1.4);m.rotation.set(.16*sin(a),0,-.16*cos(a));if(i%2)ball(g,0xe9e6cc,x*2.1,l*.98,z*2.1,.028,.09,.028)}}),
  // Dandelion clocks. For seven years nothing has blown on them.
  clock:made(g=>{for(let i=0;i<5;i++){const a=i*2.4,r=.09+.07*i,x=r*cos(a),z=r*sin(a),h=.3+.1*((i*.618)%1);if(!plain)cyl(g,0x9aa872,x,h/2,z,.009,h,.011,3);ball(g,0xf4f2ea,x,h+.05,z,.068)}}),
  // Big red caps with white spots.
  cap:made(g=>{for(const [x,z,s] of [[0,0,1],[.42,.2,.55],[-.2,.44,.38]]){cyl(g,0xf0e4cc,x,.24*s,z,.1*s,.56*s,.15*s,10);const m=mesh(g,new T.SphereGeometry(1,plain?7:16,plain?3:6,0,2*pi,0,pi/2),0xc23a26,x,.46*s,z);m.scale.set(.42*s,.3*s,.42*s);cyl(g,0xead9b8,x,.455*s,z,.4*s,.03*s,.2*s,14);for(let i=0;i<7;i++){const a=i*2.4,q=i?.27*s:0;ball(g,0xf6ecd8,x+q*sin(a),(.76-(i?.075:0))*s,z+q*cos(a),.045*s,.025*s,.045*s)}}}),
  stump:made(g=>{trunk(g,bark,[[.6,-.15],[.4,.1],[.33,.45],[.32,.5]],10);cyl(g,0xd9b483,0,.5,0,.31,.02,.31,14);cyl(g,0xb98a5a,0,.512,0,.17,.01,.17,12);for(let i=0;i<4;i++){const a=i*1.6;rod(g,bark,[.25*sin(a),.1,.25*cos(a)],[.8*sin(a),-.1,.8*cos(a)],.08)}}),
  log:made(g=>{const m=cyl(g,grey,0,.2,0,.2,2.3,.24,10);m.rotation.z=pi/2;for(const s of [-1,1])cyl(g,0xd9b483,s*1.152,.2,0,.2-.02*s,.02,.2-.02*s,12).rotation.z=pi/2;rod(g,grey,[.3,.3,0],[.55,.66,.2],.05)}),
  drift:made(g=>{rod(g,0xc9bda8,[-.9,.1,0],[.2,.16,.12],.085);rod(g,0xc9bda8,[.2,.16,.12],[.95,.34,-.06],.06);rod(g,0xc9bda8,[-.1,.15,.08],[.2,.5,-.3],.04);rod(g,0xc9bda8,[.6,.25,.03],[.85,.1,.4],.035)}),
  lily:made(g=>{for(const [x,z,r] of [[0,0,.42],[.62,.3,.3],[-.3,.6,.34],[.2,-.6,.26]]){const s=new T.CircleGeometry(r,14,.3,5.7),m=mesh(g,s,0x4f8f46,x,.02,z);m.rotation.set(-pi/2,0,x*3)}for(let j=0;j<2;j++)for(let i=0;i<8;i++){const a=i*pi/4+j*.4,m=ball(g,j?0xf6cbd2:0xf2a0b2,.1+.12*(1-j*.4)*sin(a),.09+j*.05,.06+.12*(1-j*.4)*cos(a),.045,.075,.03);m.rotation.y=a}})
 }
 // Leaves as large as umbrellas. How far out a dot lies and in which direction says where the veins run, and which way it is bent.
 function fronds(M=18,rings=[0,.34,.66,.9,1],U=3,V=4){
  const p=[],uv=[],q=[],index=[],tips=[]
  const corner=(v,n,a,b)=>{p.push(...v);q.push(...n);uv.push(a,b)}
  for(let i=0;i<6;i++){
   const a=i*2.4+.3,s=sin(a),c=cos(a),d=.22+.13*i,h=[1.95,1.15,1.6,.85,1.35,.7][i],R=.86-.07*i,droop=.18+.05*(i%3)
   // Outwards is z. It hangs down to the tip, is hollow along the middle, and its rim is curled.
   const at=(t,r)=>{const o=r*R*(1+.42*max(0,cos(t))**3-.5*max(0,-cos(t))**7),X=sin(t)*o,Z=cos(t)*o+.12,Y=h-droop*Z*(1+.9*Z)+.32*X*X-.22*r**6*R+.035*sin(t*9+i)*r*r;return [d*s+X*c+Z*s,Y,d*c-X*s+Z*c]}
   for(const t of [0,1.1,-1.3])tips.push(at(t,1));const m=p.length/3
   for(const r of rings)for(let j=0;j<=M;j++){const t=(j/M*2-1)*pi,e=max(r,.12),[A,B,C,D]=[at(t+.08,e),at(t-.08,e),at(t,e+.04),at(t,e-.04)],u=A.map((v,n)=>v-B[n]),w=C.map((v,n)=>v-D[n]),n=[u[2]*w[1]-u[1]*w[2],u[0]*w[2]-u[2]*w[0],u[1]*w[0]-u[0]*w[1]].map(v=>-v),l=hypot(...n);corner(at(t,r),n.map(v=>v/l*(n[1]<0?-1:1)),j/M*2-1,r)}
   for(let r=0;r<rings.length-1;r++)for(let j=0;j<M;j++){const o=m+r*(M+1)+j;index.push(o,o+M+1,o+1,o+1,o+M+1,o+M+2)}
   const foot=p.length/3;for(let r=0;r<=U;r++)for(let j=0;j<=V;j++){const t=r/U,k=j/V*2*pi,w=.045-.02*t,X=s*d*t*t+(.12*s)*t*t,Z=c*d*t*t+(.12*c)*t*t;corner([X+cos(k)*w,h*t-.1*(1-t)-.02,Z+sin(k)*w],[cos(k),0,sin(k)],3,t);if(r&&j<V){const o=foot+(r-1)*(V+1)+j;index.push(o,o+V+1,o+1,o+1,o+V+1,o+V+2)}}
  }
  const g=new T.BufferGeometry(p,uv,index);g.setAttribute('normal',new T.Float32BufferAttribute(q,3));g.core=index.length;g.tips=tips;return g
 }
 const NOD='tint=vec3(mod(abs(grow.w),2.),shown(grow.w,distance(spot.xyz,eye)),0.);{float h=max(0.,p.y-spot.y);vec4 w=airs(spot.xz,0.);float g=gust(spot.xz);at.xz+=gale.xy*w.z*h*(.06+.16*g)+h*h*.004*(w.x+w.w)*vec2(sin(time*1.2+spot.x),cos(time*.9+spot.z));'
 const wide=new T.MeshLambertMaterial({side:T.DoubleSide});wide.look={name:'frond',lib:'uniform float own;'+SHOWN,bend:NOD+`
// Every now and then a drop hits one, and it nods.
float hit=fract(time*.7+spot.x*3.+floor(h*2.3)*.37);at.y-=w.x*st.y*.055*h*exp(-5.*hit)*sin(hit*26.)*step(st.x,2.);}`,skin:`
dull=.5;{float d=length(near)*(1.+5.*own),f=tint.y;if(d<3.)f=min(f,smoothstep(1.2,3.,d));if(f<1.)thin(f);}
if(st.x>2.)base.rgb=mix(vec3(.17,.25,.07),vec3(.20,.10,.10),st.y*.6);
else{float a=st.x*4.5,to=abs(fract(a+.5)-.5)/4.5*3.1416*st.y,vein=smoothstep(.022-.012*st.y,.004,to),row=fract(st.y*6.5-abs(fract(a+.5)-.5)*2.6),fine=smoothstep(.10,.0,min(row,1.-row))*(1.-smoothstep(.006,.02,length(dFdx(near))));
vec4 m=texture(grit,at.xz*.05+st*.1);
vec3 c=mix(vec3(.035,.135,.045),vec3(.17,.36,.075),clamp(.25+.5*st.y+(m.r-.5)*.7,0.,1.));
c=mix(c,vec3(.42,.56,.24),vein*.75+fine*.28);c=mix(c,vec3(.44,.46,.14),smoothstep(.95,1.,st.y)*.5);
bool under=dot(n,near)>0.;if(under){n=-n;c=c*1.25+vec3(.03,.10,.0)*gleam;}
// It bulges between its veins, and drops stand on it like beads.
n=normalize(n+vec3(m.g-.5,0.,m.b-.5)*.12+(fract(a+.5)-.5)*.5*vec3(cos(a*.7),0.,-sin(a*.7)));
if(!under&&W4.x>0.){vec2 q=at.xz*11.,o=floor(q);vec4 l=textureLod(grit,(o*3.+.5)/128.,0.);vec2 e=q-o-.3-.4*l.rg;float r=.10+.16*l.b;if(length(e)<r&&l.a>.45){n=normalize(n+vec3(e.x,0.,e.y)/r*.9);c*=1.25;}}
base.rgb=c;}
base.rgb*=tint.x;`}
 // The hanging twigs of a willow: thin strands, and on both sides of each small leaves that point down.
 function twigs(step=1,N=4){
  const p=[],uv=[],q=[],index=[]
  for(let i=0;i<92;i+=step){
   const a=i*2.4,r=1.15+1.15*((i*.618)%1)**.7,x=r*sin(a),z=r*cos(a),y=4.55-.2*r*r,l=1.7+1.7*((i*.38)%1)-(r<1.5?.5:0),t=a+1.2*sin(i*7),w=step>1?.17:.085,m=p.length/3
   for(let j=0;j<=N;j++){const v=j/N,o=.32*sin(v*1.9)*(r/2.3);for(const s of [-1,1]){p.push(x+sin(a)*o+cos(t)*w*s,y+.12*sin(v*3)-l*v,z+cos(a)*o-sin(t)*w*s);q.push(sin(a)*.8,.45,cos(a)*.8);uv.push(s,l*v+i*.37)}if(j){const o=m+j*2;index.push(o-2,o-1,o,o,o-1,o+1)}}
  }
  const g=new T.BufferGeometry(p,uv,index);g.setAttribute('normal',new T.Float32BufferAttribute(q,3));g.core=index.length;return g
 }
 const strand=new T.MeshLambertMaterial({side:T.DoubleSide});strand.look={name:'strand',lib:'uniform float own;'+SHOWN,bend:NOD+'float low=max(0.,4.4-p.y+spot.y);at.xz+=low*low*(.006+.03*w.z*g)*(w.x+w.y+w.w+3.*w.z)*vec2(sin(time*1.3+p.x*1.7+low),cos(time*1.1+p.z*1.9+low*.8));}',skin:`
dull=.55;{float d=length(near)*(1.+5.*own),f=tint.y;if(d<3.4)f=min(f,smoothstep(1.4,3.4,d));if(f<1.)thin(f);}
{float s=abs(st.x),v=(st.y+(st.x>0.?.055:0.))*9.-s*.75,f=fract(v),leaf=smoothstep(.0,.16,.40*(1.-s*s)*min(1.,.35+s*3.)-abs(f-.5)),far=smoothstep(.012,.05,length(dFdx(near)));
thin(mix(max(leaf,smoothstep(.16,.08,s)),.62,far));vec4 l=texture(grit,vec2(floor(v)*.13+step(0.,st.x)*.4,st.y*.02));
base.rgb=mix(vec3(.07,.20,.07),vec3(.30,.46,.12),clamp(.2+l.r*.6+s*.3,0.,1.))*tint.x;}`}
 const bloom=(...c)=>made(g=>{for(let i=0;i<5;i++){const a=i*2.4,r=.1+.09*i,h=.24+.1*((i*.618)%1);if(!plain)cyl(g,0x5f8f4a,r*cos(a),h/2,r*sin(a),.009,h,.012,3);plants.bloom(g,c[i%c.length],r*cos(a),h,r*sin(a),.1,.5);g.children.at(-1).geometry=knob(4)}})
 Object.assign(bushes,{iris:bloom(0x6a5acd,0x8f7fe0,0xf4e9ff),poppy:bloom(0xe8502e,0xf08a3a,0xffd24a),daisy:bloom(0xfff6e2,0xffe9b0),heather:bloom(0xb565a8,0xd58ac6)})

 // ── Placing ──
 const tree=(kind,x,z,o={})=>{const s=between(.85,1.25)*(o.s||1);put(kind,x,z,{s,h:s*between(.9,1.14),b:between(.86,1.1),r:1.1,solid:.34*s,...o,...{s}})}
 const small=(kind,x,z,o={})=>{const s=between(.75,1.25)*(o.s||1);put(kind,x,z,{s,h:s*between(.85,1.2),b:between(.85,1.12),r:.35,...o,...{s}})}
 const rock=(kind,x,z,s,o={})=>put(kind,x,z,{s,h:s*between(.8,1.2),b:between(.9,1.08),sink:.22*s,r:s*.9,solid:(kind==='slab'?1.1:kind==='tooth'?.55:.8)*s,...o})
 // The rain garden: willows by the water, big leaves, and ferns where it is dark.
 for(const [x,z] of [[-42.8,12.6],[-28.6,.6],[-44.4,4.4],[-31.4,17.6],[-51,12],[-24.6,-7.4],[-50.6,-12.6]])if(open(x,z,.5,{pad:-.6}))tree('willow',x,z,{s:1.05,r:2})
 some(-52,14,7,5,(x,z)=>tree('willow',x,z,{r:2}));some(-37,24,8,5,(x,z)=>tree('willow',x,z,{r:2}));some(-34,-17,6,4,(x,z)=>tree('willow',x,z,{r:2}))
 for(const [x,z,r,n] of [[-39,15,6,12],[-29,2,5,8],[-45,0,5,8],[-52,2,4,7],[-35,-7,7,12],[-24,9,4,7],[-33,22,7,9]])some(x,z,r,n,(x,z)=>small('big',x,z,{r:.8,s:1.05}),{r:.5,pad:-.4})
 for(const [x,z,r,n] of [[-40,-10,8,16],[-30,20,8,14],[-50,8,8,14],[-26,-4,6,12]])some(x,z,r,n,(x,z)=>small('fern',x,z,{s:1.1}),{r:.3,pad:-.3})
 some(-38,2,16,18,(x,z)=>small('wet',x,z,{r:.6}));some(-36,8,18,14,(x,z)=>small('cap',x,z,{s:pick([.7,1,1.5])}),{r:.4,pad:-.2});some(-36,4,18,26,(x,z)=>small('iris',x,z),{r:.25,pad:-.4})
 // Reeds stand in the shallow water all round the pond.
 {const [a,b,w,d,h]=pools[0];for(let i=0;i<90;i++){const t=i*2.4,q=between(.9,1.12),x=a+sin(t)*w*q,z=b+cos(t)*d*q;if(sin(t*.5+1)>-.25&&ground(x,z)<h+.25&&!kept.some(([a,b,c])=>hypot(a-x,b-z)<c))(list.reed??=[]).push([x,min(ground(x,z),h)-.08,z,rnd()*6.3,between(.8,1.2),between(.8,1.3),between(.85,1.1)])}}
 // The snow hill: firs in groups, more of them towards the mountains.
 for(const [x,z,r,n] of [[-53,-37,6,14],[-54,-54,5,12],[-43,-47,4,6],[-22,-71,8,14],[-51,-72,6,9],[-15,-57,4,5],[-37,-33,5,7],[-24,-52.6,3,3],[-12,-46,4,5],[-46,-29,6,9],[-56,-26,5,8]])some(x,z,r,n,(x,z)=>tree('fir',x,z,{r:1.15,solid:.8}),{r:.8,tilt:1})
 // The windy ridge: pines that have given in, and gorse.
 const [gx,gz]=k.renderer.common.gale,off=atan2(-gz,gx)
 for(const [x,z] of [[22.6,-65],[41.6,-64.4],[14.6,-61.5],[13.4,-54.6],[26.6,-45.6],[38,-44.4],[20,-41.4],[31,-40.6]])if(open(x,z,.5,{tilt:1.1,pad:-.8}))tree('bent',x,z,{turn:between(-.25,.25)+off,r:1.3})
 some(20,-68,7,5,(x,z)=>tree('bent',x,z,{turn:between(-.2,.3)+off,r:1.3}),{tilt:.9});some(32,-40,10,6,(x,z)=>tree('bent',x,z,{turn:between(-.2,.3)+off,r:1.3}),{tilt:.9})
 some(26,-44,14,30,(x,z)=>small('gorse',x,z,{r:.6}),{tilt:.9,pad:.1});some(27,-62,13,16,(x,z)=>small('gorse',x,z,{r:.6}),{tilt:.9,pad:-.9});some(27,-50,17,26,(x,z)=>small('heather',x,z),{r:.25,tilt:.9,pad:-1})
 // The sunny cove: stone pines and a few palms. None of them stands between the terrace and whoever looks at it from the south.
 // None before the terrace, and none among the flowers round the hives. They stay in the count, so that everything else grows where it did.
 const bare=(x,z)=>x>28&&x<36&&z>8&&z<18||x>19&&x<29.5&&z>19&&z<30
 for(const [x,z,r,n] of [[24,25,6,7],[40,24,7,9],[52,27,5,5],[31,-10,4,4],[45,-11,5,5],[31,18,5,4],[21,12.5,3,2]])some(x,z,r,n,(x,z)=>tree('pine',x,z,{r:1.4,...bare(x,z)&&{s:.001}}),{r:.8,low:1.5})
 for(const [x,z] of [[40.6,3.2],[42.4,1.6],[40.8,18.4],[50.4,20.2],[43.4,-7.6],[37,15.4]])if(open(x,z,.4,{low:.5,pad:-.4}))tree('palm',x,z,{r:1,solid:.22,low:.5})
 some(34,14,14,24,(x,z)=>small('sage',x,z,{r:.5}),{pad:.2});some(32,8,17,34,(x,z)=>small('poppy',x,z),{r:.25,pad:-.6});some(48,3,8,5,(x,z)=>small('drift',x,z>1.5?z-8:z,{r:.9}),{low:.25,r:.4,pad:-1});some(48,-14,7,5,(x,z)=>small('drift',x,z,{r:.9}),{low:.25,r:.4})
 // In between: thin trees, straw, and dandelion clocks by the hundred.
 for(const [x,z,r,n] of [[14,12,5,5],[-15,8,4,3],[16,-24,4,4],[-13,-28,5,5],[4,-31,6,5],[-17,19,4,3],[12,-10,3,2],[24,30,5,5],[-28,31,5,4],[-24,-26,4,4],[-2,-40,5,5],[-14,-19,3,2],[24,-20,6,6],[33,-22,4,4]])some(x,z,r,n,(x,z)=>tree('thin',x,z))
 for(const [x,z] of [[4.6,10.6],[-17.6,13],[11.4,-26]])if(open(x,z,.8))tree('old',x,z,{r:2.6,solid:.5,s:1.1})
 some(0,4,19,70,(x,z)=>small('straw',x,z,{r:.3}),{r:.2});some(2,-26,20,50,(x,z)=>small('straw',x,z,{r:.3}),{r:.2});some(-3,6,17,80,(x,z)=>small('clock',x,z,{r:.2}),{r:.15,pad:-1});some(4,-28,20,34,(x,z)=>small('clock',x,z,{r:.2}),{r:.15})
 some(0,8,18,14,(x,z)=>small('bush',x,z,{r:.6}));some(3,-28,18,14,(x,z)=>small('bush',x,z,{r:.6}));some(2,2,20,26,(x,z)=>small('daisy',x,z),{r:.2,pad:-1})
 for(const [x,z,r,n] of [[8,8,9,2],[-16,-24,6,2],[-52,-46,8,2],[-30,24,8,2]]){some(x,z,r,n,(x,z)=>small('stump',x,z,{r:.7,solid:.36}));some(x,z,r,n-1,(x,z)=>small('log',x,z,{r:1.3,solid:.5}),{r:1})}
 // Boulders lie where they have rolled to: below what is steep, and by the water.
 for(let i=0,n=0;i<2600&&n<120;i++){
  const x=between(-58,56),z=between(-78,42),near=max(steep(x+2.2,z),steep(x-2.2,z),steep(x,z+2.2),steep(x,z-2.2));if(near<.62&&rnd()>.04)continue
  const s=between(.35,1.15)*(rnd()<.14?1.7:1);if(open(x,z,s*.8,{tilt:.8,low:.4})){rock(pick(['round','block','slab']),x,z,s);n++;if(rnd()<.6)for(let j=0;j<3;j++){const a=rnd()*6.3,X=x+cos(a)*s*1.5,Z=z+sin(a)*s*1.5;if(open(X,Z,.1,{low:.3}))put('small',X,Z,{s:between(.6,1.4),r:.2})}}
 }
 // Boulders hold the stairs from the station on both sides.
 {const [[a,b,h],[c,d,l]]=stairs,w=hypot(c-a,d-b);for(const o of [-1,1])for(let t=.02;t<1.04;t+=.125){const q=o*between(1.42,1.6),s=between(.36,.62),x=a+(c-a)*t-(d-b)/w*q,z=b+(d-b)*t+(c-a)/w*q;(list[pick(['round','block','slab'])]??=[]).push([x,max(ground(x,z)-.12,h+(l-h)*t-.34),z,rnd()*6.3,s,s*between(.8,1.15),between(.9,1.08)]);taken.push([x,z,s]);trunks.push([x,z,s*.7])}}
 // The dry river is full of stones, and of what it has brought down.
 river.slice(1).forEach((b,i)=>{const a=river[i],l=hypot(b[0]-a[0],b[1]-a[1]);for(let n=0;n<l*1.5;n++){const t=rnd(),o=(rnd()+rnd()-1)*1.5*b[3],x=a[0]+(b[0]-a[0])*t-(b[1]-a[1])/l*o,z=a[1]+(b[1]-a[1])*t+(b[0]-a[0])/l*o,s=between(.18,.5)*(rnd()<.12?2:1)
  if(ground(x,z)<.3||taken.some(([u,v,w])=>hypot(u-x,v-z)<w)||hypot(x-spots.bridge[0],z-spots.bridge[1])<1.6)continue;s>.3?rock(pick(['round','round','slab']),x,z,s,{solid:s>.55?s*.8:0}):put('small',x,z,{s:s*4,r:.2})}})
 // Stones along both sides of the paths.
 for(const {w,p} of land.lanes)for(let i=2;i<p.length-2;i++)if(rnd()<.62){const q=p[i],r=p[i+1],l=hypot(r.x-q.x,r.z-q.z)||1,s=rnd()<.5?-1:1,o=w/2+between(.22,.55),x=q.x-(r.z-q.z)/l*s*o,z=q.z+(r.x-q.x)/l*s*o;if(!taken.some(([a,b,c])=>hypot(a-x,b-z)<c)&&!points.some(([a,b])=>hypot(a-x,b-z)<1))put('small',x,z,{s:between(.4,1),r:.15,sink:.05})}
 // Waterlilies in the pond, away from where the choir sits.
 {const [a,b,w,d,h]=pools[0];list.lily=[];for(let i=0;i<9;i++){const t=i*.7+2.2,q=.74+.12*(i%3);list.lily.push([a+sin(t)*w*q,h+.01,b+cos(t)*d*q,i*2.1,between(.8,1.2)])}}

 const wood=['willow','fir','bent','pine','palm','thin','old']
 const leaf=fronds(),drips=[];leaf.simple=fronds(7,[0,.7,1],1,3);strew(leaf,list.big,{look:wide,far:16})
 // Water runs off the tips of the leaves.
 for(const [x,y,z,a,s,h] of list.big)for(const [u,v,w] of leaf.tips)if(rnd()<.55)drips.push([x+(cos(a)*u+sin(a)*w)*s,y+v*h-.03,z+(cos(a)*w-sin(a)*u)*s])
 for(const [x,y,z,,s,h] of list.willow)for(let i=0;i<9;i++){const t=rnd()*6.3,r=(1.3+.9*rnd())*s;drips.push([x+sin(t)*r,y+(1.5+rnd())*h,z+cos(t)*r])}
 {const g=twigs();g.simple=twigs(3,2);strew(g,list.willow,{look:strand,far:28})}delete list.big
 // Trees are full of leaves up to thirty metres away, bushes up to twenty, and flowers and small stones a little less.
 const flat=['clock','lily','straw','iris','poppy','daisy','heather']
 for(const [n,l] of Object.entries(list)){const s=trees[n]||bushes[n],tall=wood.includes(n);s?strew(s,l,{look:leafy,cast:!flat.includes(n),far:tall?32:flat.includes(n)?16:20,big:tall}):strew(stones[n],l,{look:crag,cast:n!=='small',far:n==='small'?16:24})}
 // Whether flowers grow at a point.
 const petals=(x,z)=>['iris','poppy','daisy','heather'].some(n=>list[n]?.some(([a,,b])=>hypot(a-x,b-z)<.55))
 return {petals,drips,piles,form,made,strew,open,taken,steep,between,pick,crag,leafy,boulder,weather,put,list,places,atan2,rocks}
}
