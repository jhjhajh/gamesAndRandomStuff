// What grows and lies about in the valley: rocks, trees of the right kind for every weather, reeds, big leaves, mushrooms and flowers.
import {scatter} from '../common/land.js'
import {spots,heaps,slates,pads,runs,river,pools,rocks,stairs,places,kept} from './valley.js'
const {sin,cos,abs,min,max,hypot,floor,atan2,sqrt,PI:pi}=Math

export function wild(k,land,W){
 const {T,mesh,cyl,ball,rod,plants}=k,{ground,free,rnd,stone,green,lib,along}=land,C=k.c,{trunks}=W
 const between=(a,b)=>a+rnd()*(b-a),pick=l=>l[floor(rnd()*l.length)]
 const ink=c=>{const q=new T.Color(c);return [q.r,q.g,q.b]},inks=(...l)=>l.map(ink)

 // ── How they look ──
 // Leaves right in front of the camera thin out. In the wind crowns lean over and come back, everywhere else they hardly stir, and where there is no weather they do not.
 const leafy=new T.MeshLambertMaterial({vertexColors:true});leafy.look={name:'leafy',lib:'uniform float own;',skin:'{float d=length(near)*(1.+5.*own);if(d<4.4)thin(smoothstep(2.2,4.4,d));}',bend:`tint*=grow.w;
{float h=max(0.,p.y-spot.y);vec4 w=airs(spot.xz,0.);float g=gust(spot.xz),live=.12+min(1.,w.x+w.y*.4+w.z*2.+w.w);
at.xz+=h*h*.0045*live*vec2(sin(time*1.2+spot.x*.4),cos(time*.9+spot.z*.5))+gale.xy*w.z*min(h*h,h*2.4)*(.05+.13*g);
#ifdef PAINT
if(part.z==0.)at+=.022*live*(1.+2.*w.z*g)*vec3(sin(time*2.3+p.x*7.+p.y*5.),sin(time*2.9+p.z*8.+p.x*3.),cos(time*2.1+p.z*6.+p.y*4.));
#endif
}`}
 const crag=new T.MeshLambertMaterial({vertexColors:true});crag.look={name:'crag',lib:lib+green,skin:`
vec3 wide=abs(dFdx(near))+abs(dFdy(near));vec4 fine=grain(at.xz*17.+at.y*vec2(13.,-9.)),mid=grain(at.xz*5.+at.y*vec2(4.,-3.));float rock=1.;vec3 c=vec3(0.);
${stone}
// Grass and moss sit on top of what is flat, more of it where it rains.
{float e=(mid.r-.5)*.5+(fine.g-.5)*.2;c=mix(c,turf(at.xz,.4,L4)*(.8+.3*fine.r),smoothstep(.8,.9,lean.y+e*.5+.1*L4.x-.12*L4.w-.1*none)*(1.-.7*L4.y));}
base.rgb=c*tint.r;`,bend:'tint=vec3(1.);\n#ifdef MANY\ntint*=grow.w;\n#endif\n'}
 const {form,strew}=scatter({...k,scene:k.scene},leafy)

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
 const stones={
  round:boulder(5,1,.78,.92,11),slab:boulder(17,1.5,.5,1.1,9),tooth:boulder(29,.72,1.9,.62,9),block:boulder(41,.95,1,.85,7),
  small:boulder(53,.3,.2,.26,8,9,6)
 }

 // ── What stands where ──
 // Nothing may stand in the way of a puzzle: not on level ground, not where something rolls, not in a river or on a path.
 const taken=kept.slice(),steep=(x,z)=>hypot(ground(x+.6,z)-ground(x-.6,z),ground(x,z+.6)-ground(x,z-.6))/1.2,lines=[runs.bench,runs.van,runs.ditch,runs.spill,stairs]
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
 const leaves={rain:inks(0x0f4a34,0x2f7f45,0x86bb4a),pale:inks(0x5d7050,0x93a26a,0xd0cf96),wind:inks(0x1f5040,0x47845a,0xa2bf6a),gold:inks(0x3d5a26,0x7f9a34,0xe0cf58),fir:inks(0x10383a,0x235e4c,0x5c9a68)}
 const crown=(g,l,o)=>mesh(g,plants.crown(l,o),0xffffff,0,0,0),trunk=(g,c,l,n=9)=>mesh(g,new T.LatheGeometry(l.map(([r,y])=>new T.Vector2(r,y)),n),c,0,0,0)
 const bark=0x6b4a38,grey=0x8a7f74
 const trees={
  // A willow: long strands hang from a round head down to where one can walk between them.
  willow:form(g=>{
   trunk(g,bark,[[.55,-.2],[.34,.3],[.25,1.2],[.24,2.2],[.32,3]]);for(let i=0;i<5;i++){const a=i*1.26+.3;rod(g,bark,[0,2.5,0],[1.25*sin(a),4,1.25*cos(a)],.09)}
   crown(g,[[0,4.5,0,1.5,.95],[1.05,4.1,.5,1.05,.8],[-.9,4.15,.75,1.05,.8],[.1,4.05,-1.15,1.1,.8]],{inks:leaves.rain,hang:1.3,gap:.3,long:.42})
   const p=[],c=[],n=[],index=[];for(let i=0;i<46;i++){const a=i*2.4,r=1.25+.95*((i*.618)%1),x=r*sin(a),z=r*cos(a),y=4.35-.25*r,l=1.5+1.5*((i*.38)%1),w=.1+.05*(i%3),t=a+.8,m=p.length/3,[A,B]=[leaves.rain[1],leaves.rain[2]]
    for(let j=0;j<4;j++){const v=j/3,o=v*(1-v)*.35;for(const s of [-1,1]){p.push(x+sin(a)*o+cos(t)*w*s*(1-v*.7),y-l*v,z+cos(a)*o-sin(t)*w*s*(1-v*.7));n.push(sin(a)*.8,.5,cos(a)*.8);c.push(...A.map((q,h)=>(q+(B[h]-q)*v*.7)*(.7+.4*v)))}if(j)index.push(m+j*2-2,m+j*2-1,m+j*2,m+j*2,m+j*2-1,m+j*2+1,m+j*2-2,m+j*2,m+j*2-1,m+j*2,m+j*2+1,m+j*2-1)}}
   const h=new T.BufferGeometry(p,null,index);h.setAttribute('normal',new T.Float32BufferAttribute(n,3));h.setAttribute('color',new T.Float32BufferAttribute(c,3));h.green=true;mesh(g,h,0xffffff,0,0,0)}),
  fir:form(g=>{trunk(g,C.dark,[[.3,-.2],[.19,.25],[.13,1.2],[.08,4]],8);const h=plants.boughs([[.95,1.5,.5],[1.6,1.28,.5],[2.25,1.08,.5],[2.9,.88,.5],[3.5,.68,.48],[4.05,.5,.46],[4.55,.33,.45],[5.05,.18,.5]],12,leaves.fir);mesh(g,h,0xffffff,0,0,0)}),
  // On the ridge everything has grown away from the wind.
  bent:form(g=>{let x=0,y=-.2;for(let i=0;i<6;i++){const u=x+.06+i*.13,v=y+.62;rod(g,bark,[x,y,.05*sin(i)],[u,v,.05*sin(i+1)],.2-.022*i);x=u;y=v}
   crown(g,[[1.5,3.15,0,.85,.4],[2.5,3.4,.3,.9,.36],[2.1,3.75,-.35,.75,.34],[3.4,3.65,-.1,.7,.28],[.9,2.7,-.4,.5,.3]],{inks:leaves.wind,hang:.1,gap:.24,long:.34,low:-.7})}),
  // Stone pines: a bare trunk and a flat green umbrella.
  pine:form(g=>{let x=0,y=-.2;for(let i=0;i<6;i++){const u=x+.1*sin(i*.9+.4),v=y+.8;rod(g,0x8f5f42,[x,y,0],[u,v,0],.2-.018*i);x=u;y=v}for(let i=0;i<5;i++){const a=i*1.26;rod(g,0x8f5f42,[x,y-.5,0],[x+1.05*sin(a),y+.32,1.05*cos(a)],.06)}
   crown(g,[[x,y+.75,0,1.35,.5],[x+1.15,y+.5,.4,.95,.42],[x-1.05,y+.52,.55,.95,.42],[x+.15,y+.5,-1.2,1,.42],[x-.1,y+.48,1.25,.85,.38]],{inks:leaves.gold,hang:-.2,gap:.27,long:.34,low:-.55})}),
  palm:form(g=>{let x=0,y=-.2;for(let i=0;i<8;i++){const u=x+.02+.035*i,v=y+.6;rod(g,i%2?0x9a7350:0x8a6545,[x,y,0],[u,v,0],.17-.008*i);x=u;y=v}
   const f=plants.fern(g,x,y-.1,0,2.1,17);f.rotation.x=.08;for(let i=0;i<4;i++)ball(g,0x8a5a2c,x+.16*sin(i*1.6),y-.1,.16*cos(i*1.6),.11)}),
  // The trees in between have had neither rain nor wind for seven years. They are thin, and hold their leaves quite still.
  thin:form(g=>{trunk(g,0xcfc6b4,[[.26,-.2],[.15,.3],[.1,1.6],[.07,3]],8);for(const [y,r] of [[.7,.13],[1.3,.115],[1.95,.1],[2.4,.09]])cyl(g,0x5a5048,.01,y,0,r,.07,r,8);for(let i=0;i<4;i++){const a=i*1.7+.4;rod(g,0xcfc6b4,[0,1.7+i*.25,0],[.6*sin(a),2.6+i*.3,.6*cos(a)],.035)}
   crown(g,[[.35,3,.2,.62,.5],[-.45,3.25,-.1,.58,.5],[.05,3.75,-.3,.6,.55],[.1,4.3,.15,.42,.45]],{inks:leaves.pale,gap:.3,long:.28,hang:.5})}),
  // An old round one with thick boughs, for climbing.
  old:form(g=>{trunk(g,grey,[[.75,-.3],[.46,.2],[.36,.9],[.38,1.7],[.3,2.3]],10);for(let i=0;i<5;i++){const a=i*1.26+.2;rod(g,grey,[.1*sin(a),1.7,.1*cos(a)],[1.35*sin(a),3+.25*(i%2),1.35*cos(a)],.13)}for(let i=0;i<5;i++){const a=i*1.26+.7;rod(g,grey,[.2*sin(a),.12,.2*cos(a)],[.95*sin(a),-.12,.95*cos(a)],.11)}
   crown(g,Array.from({length:9},(_,i)=>[(i>6?.6:1.4)*sin(i*2.4),3.35+i*.17,(i>6?.6:1.4)*cos(i*2.4),i>6?.95:1.1,.8]),{inks:leaves.pale,gap:.3,long:.34})}),
 }
 const bushes={
  bush:form(g=>crown(g,Array.from({length:4},(_,i)=>[.34*sin(i*1.9),.3+.05*i,.32*cos(i*1.9),.46,.42]),{long:.24,gap:.19,low:-.4,inks:leaves.pale})),
  wet:form(g=>crown(g,Array.from({length:4},(_,i)=>[.4*sin(i*1.9),.36+.06*i,.38*cos(i*1.9),.52,.48]),{long:.3,gap:.2,low:-.4,inks:leaves.rain})),
  // Gorse, with a yellow flower on every second twig.
  gorse:form(g=>{crown(g,Array.from({length:3},(_,i)=>[.38*sin(i*2.1),.28,.36*cos(i*2.1),.48,.36]),{long:.17,gap:.15,low:-.3,hang:-.3,inks:leaves.wind});for(let i=0;i<34;i++){const a=i*2.4,r=.75*sqrt((i+.5)/34);ball(g,0xf2c230,r*sin(a),.66-.42*r*r,r*cos(a),.045)}}),
  sage:form(g=>crown(g,Array.from({length:3},(_,i)=>[.3*sin(i*2.1),.24,.3*cos(i*2.1),.4,.32]),{long:.2,gap:.16,low:-.3,hang:-.6,inks:leaves.gold})),
  fern:form(g=>plants.fern(g,0,0,0,.95,18)),
  // Leaves one could stand under. Rain drums on them.
  big:form(g=>{
   for(let i=0;i<6;i++){
    const a=i*2.4+.3,h=1+.32*(i%3),r=.35+.13*i,x=r*sin(a),z=r*cos(a),R=.62+.1*(i%2);rod(g,0x5f8f3f,[x*.2,-.1,z*.2],[x,h,z],.035)
    const p=[x,h-.12,z],c=[...leaves.rain[1].map(v=>v*.6)],q=[0,1,0],index=[],N=11;for(let j=0;j<=N;j++){const b=j/N*2*pi,o=R*(1+.1*(j%2)-.25*(j===0||j===N?1:0)),X=o*sin(b),Z=o*cos(b),lift=.18-.24*(X*sin(a)+Z*cos(a))/R;p.push(x+X,h+lift,z+Z);q.push(sin(b)*.3,.9,cos(b)*.3);c.push(...leaves.rain[2].map((v,n)=>v*(.75+.2*(j%2))*(n===1?.95:1)));if(j)index.push(0,j,j+1,0,j+1,j)}
    const m=new T.BufferGeometry(p,null,index);m.setAttribute('normal',new T.Float32BufferAttribute(q,3));m.setAttribute('color',new T.Float32BufferAttribute(c,3));m.green=true;mesh(g,m,0xffffff,0,0,0)}}),
  reed:form(g=>{for(let i=0;i<7;i++){const a=i*.9,x=.2*cos(a),z=.2*sin(a),l=1.1+.35*(i%3);mesh(g,new T.ConeGeometry(.022,l,3),i%2?0x5d8f4a:0x7ba65a,x,l/2,z).rotation.z=-.08*cos(a);if(i%2)cyl(g,0x7a4a2c,x*1.2,l*.94,z,.038,.24,.038,6)}}),
  // Tall dry grass that nobody has cut and nothing has bent.
  straw:form(g=>{for(let i=0;i<13;i++){const a=i*2.4,r=.05+.025*i,l=.7+.3*((i*.618)%1),x=r*cos(a),z=r*sin(a);const m=mesh(g,new T.ConeGeometry(.02,l,3),i%3?0xd9cc9c:0xc3b783,x*1.4,l/2,z*1.4);m.rotation.set(.16*sin(a),0,-.16*cos(a));if(i%2)ball(g,0xe6dcb4,x*2.1,l*.98,z*2.1,.028,.09,.028)}}),
  // Dandelion clocks. For seven years nothing has blown on them.
  clock:form(g=>{for(let i=0;i<5;i++){const a=i*2.4,r=.09+.07*i,x=r*cos(a),z=r*sin(a),h=.3+.1*((i*.618)%1);cyl(g,0x9aa872,x,h/2,z,.009,h,.011,5);ball(g,0xf4f2ea,x,h+.05,z,.068)}}),
  // Big red caps with white spots.
  cap:form(g=>{for(const [x,z,s] of [[0,0,1],[.42,.2,.55],[-.2,.44,.38]]){cyl(g,0xf0e4cc,x,.24*s,z,.1*s,.56*s,.15*s,10);const m=mesh(g,new T.SphereGeometry(1,16,8,0,2*pi,0,pi/2),0xc23a26,x,.46*s,z);m.scale.set(.42*s,.3*s,.42*s);cyl(g,0xead9b8,x,.455*s,z,.4*s,.03*s,.2*s,14);for(let i=0;i<7;i++){const a=i*2.4,q=i?.27*s:0;ball(g,0xf6ecd8,x+q*sin(a),(.76-(i?.075:0))*s,z+q*cos(a),.045*s,.025*s,.045*s)}}}),
  stump:form(g=>{trunk(g,bark,[[.6,-.15],[.4,.1],[.33,.45],[.32,.5]],10);cyl(g,0xd9b483,0,.5,0,.31,.02,.31,14);cyl(g,0xb98a5a,0,.512,0,.17,.01,.17,12);for(let i=0;i<4;i++){const a=i*1.6;rod(g,bark,[.25*sin(a),.1,.25*cos(a)],[.8*sin(a),-.1,.8*cos(a)],.08)}}),
  log:form(g=>{const m=cyl(g,grey,0,.2,0,.2,2.3,.24,10);m.rotation.z=pi/2;for(const s of [-1,1])cyl(g,0xd9b483,s*1.152,.2,0,.2-.02*s,.02,.2-.02*s,12).rotation.z=pi/2;rod(g,grey,[.3,.3,0],[.55,.66,.2],.05)}),
  drift:form(g=>{rod(g,0xc9bda8,[-.9,.1,0],[.2,.16,.12],.085);rod(g,0xc9bda8,[.2,.16,.12],[.95,.34,-.06],.06);rod(g,0xc9bda8,[-.1,.15,.08],[.2,.5,-.3],.04);rod(g,0xc9bda8,[.6,.25,.03],[.85,.1,.4],.035)}),
  lily:form(g=>{for(const [x,z,r] of [[0,0,.42],[.62,.3,.3],[-.3,.6,.34],[.2,-.6,.26]]){const s=new T.CircleGeometry(r,14,.3,5.7),m=mesh(g,s,0x4f8f46,x,.02,z);m.rotation.set(-pi/2,0,x*3)}for(let j=0;j<2;j++)for(let i=0;i<8;i++){const a=i*pi/4+j*.4,m=ball(g,j?0xf6cbd2:0xf2a0b2,.1+.12*(1-j*.4)*sin(a),.09+j*.05,.06+.12*(1-j*.4)*cos(a),.045,.075,.03);m.rotation.y=a}})
 }
 const bloom=(...c)=>form(g=>{for(let i=0;i<5;i++){const a=i*2.4,r=.1+.09*i,h=.24+.1*((i*.618)%1);cyl(g,0x5f8f4a,r*cos(a),h/2,r*sin(a),.009,h,.012,4);plants.bloom(g,c[i%c.length],r*cos(a),h,r*sin(a),.1,.5)}})
 Object.assign(bushes,{iris:bloom(0x6a5acd,0x8f7fe0,0xf4e9ff),poppy:bloom(0xe8502e,0xf08a3a,0xffd24a),daisy:bloom(0xfff6e2,0xffe9b0),heather:bloom(0xb565a8,0xd58ac6)})

 // ── Placing ──
 const tree=(kind,x,z,o={})=>{const s=between(.85,1.25)*(o.s||1);put(kind,x,z,{s,h:s*between(.9,1.14),b:between(.86,1.1),r:1.1,solid:.34*s,...o,...{s}})}
 const small=(kind,x,z,o={})=>{const s=between(.75,1.25)*(o.s||1);put(kind,x,z,{s,h:s*between(.85,1.2),b:between(.85,1.12),r:.35,...o,...{s}})}
 const rock=(kind,x,z,s,o={})=>put(kind,x,z,{s,h:s*between(.8,1.2),b:between(.9,1.08),sink:.22*s,r:s*.9,solid:(kind==='slab'?1.1:kind==='tooth'?.55:.8)*s,...o})
 // The rain garden: willows by the water, big leaves, and ferns where it is dark.
 for(const [x,z] of [[-42.8,12.6],[-28.6,.6],[-44.4,4.4],[-31.4,17.6],[-51,12],[-24.6,-7.4],[-50.6,-12.6]])if(open(x,z,.5,{pad:-.6}))tree('willow',x,z,{s:1.05,r:2})
 some(-52,14,7,5,(x,z)=>tree('willow',x,z,{r:2}));some(-37,24,8,5,(x,z)=>tree('willow',x,z,{r:2}));some(-34,-17,6,4,(x,z)=>tree('willow',x,z,{r:2}))
 for(const [x,z,r,n] of [[-39,15,6,12],[-29,2,5,8],[-45,0,5,8],[-52,2,4,7],[-35,-7,7,12],[-24,9,4,7],[-33,22,7,9]])some(x,z,r,n,(x,z)=>small('big',x,z,{r:.8,s:1.15}),{r:.5,pad:-.4})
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
 // The sunny cove: stone pines and a few palms.
 for(const [x,z,r,n] of [[24,25,6,7],[40,24,7,9],[52,27,5,5],[31,-10,4,4],[45,-11,5,5],[31,18,5,4],[21,12.5,3,2]])some(x,z,r,n,(x,z)=>tree('pine',x,z,{r:1.4}),{r:.8,low:1.5})
 for(const [x,z] of [[40.6,3.2],[42.4,1.6],[40.8,18.4],[50.4,20.2],[43.4,-7.6],[37,15.4]])if(open(x,z,.4,{low:.5,pad:-.4}))tree('palm',x,z,{r:1,solid:.22,low:.5})
 some(34,14,14,24,(x,z)=>small('sage',x,z,{r:.5}),{pad:.2});some(32,8,17,34,(x,z)=>small('poppy',x,z),{r:.25,pad:-.6});some(48,3,8,5,(x,z)=>small('drift',x,z,{r:.9}),{low:.25,r:.4,pad:-1});some(48,-14,7,5,(x,z)=>small('drift',x,z,{r:.9}),{low:.25,r:.4})
 // In between: thin trees, straw, and dandelion clocks by the hundred.
 for(const [x,z,r,n] of [[14,12,5,5],[-15,8,4,3],[16,-24,4,4],[-13,-28,5,5],[4,-31,6,5],[-17,19,4,3],[12,-10,3,2],[24,30,5,5],[-28,31,5,4],[-24,-26,4,4],[-2,-40,5,5],[-14,-19,3,2],[24,-20,6,6],[33,-22,4,4]])some(x,z,r,n,(x,z)=>tree('thin',x,z))
 for(const [x,z] of [[9.6,2.6],[-14.6,4.6],[11.4,-26]])if(open(x,z,.8))tree('old',x,z,{r:2.6,solid:.5,s:1.1})
 some(0,4,19,70,(x,z)=>small('straw',x,z,{r:.3}),{r:.2});some(2,-26,20,50,(x,z)=>small('straw',x,z,{r:.3}),{r:.2});some(-3,6,17,80,(x,z)=>small('clock',x,z,{r:.2}),{r:.15,pad:-1});some(4,-28,20,34,(x,z)=>small('clock',x,z,{r:.2}),{r:.15})
 some(0,8,18,14,(x,z)=>small('bush',x,z,{r:.6}));some(3,-28,18,14,(x,z)=>small('bush',x,z,{r:.6}));some(2,2,20,26,(x,z)=>small('daisy',x,z),{r:.2,pad:-1})
 for(const [x,z,r,n] of [[8,8,9,2],[-16,-24,6,2],[-52,-46,8,2],[-30,24,8,2]]){some(x,z,r,n,(x,z)=>small('stump',x,z,{r:.7,solid:.36}));some(x,z,r,n-1,(x,z)=>small('log',x,z,{r:1.3,solid:.5}),{r:1})}
 // Boulders lie where they have rolled to: below what is steep, and by the water.
 for(let i=0,n=0;i<2600&&n<120;i++){
  const x=between(-58,56),z=between(-78,42),near=max(steep(x+2.2,z),steep(x-2.2,z),steep(x,z+2.2),steep(x,z-2.2));if(near<.62&&rnd()>.04)continue
  const s=between(.35,1.15)*(rnd()<.14?1.7:1);if(open(x,z,s*.8,{tilt:.8,low:.4})){rock(pick(['round','block','slab']),x,z,s);n++;if(rnd()<.6)for(let j=0;j<3;j++){const a=rnd()*6.3,X=x+cos(a)*s*1.5,Z=z+sin(a)*s*1.5;if(open(X,Z,.1,{low:.3}))put('small',X,Z,{s:between(.6,1.4),r:.2})}}
 }
 // Stones along both sides of the paths.
 for(const {w,p} of land.lanes)for(let i=2;i<p.length-2;i++)if(rnd()<.62){const q=p[i],r=p[i+1],l=hypot(r.x-q.x,r.z-q.z)||1,s=rnd()<.5?-1:1,o=w/2+between(.22,.55),x=q.x-(r.z-q.z)/l*s*o,z=q.z+(r.x-q.x)/l*s*o;if(!taken.some(([a,b,c])=>hypot(a-x,b-z)<c)&&!points.some(([a,b])=>hypot(a-x,b-z)<1))put('small',x,z,{s:between(.4,1),r:.15,sink:.05})}
 // Waterlilies in the pond, away from where the choir sits.
 {const [a,b,w,d,h]=pools[0];list.lily=[];for(let i=0;i<9;i++){const t=i*.7+2.2,q=.74+.12*(i%3);list.lily.push([a+sin(t)*w*q,h+.01,b+cos(t)*d*q,i*2.1,between(.8,1.2)])}}

 const wood=['willow','fir','bent','pine','palm','thin','old']
 for(const [n,l] of Object.entries(list)){const s=trees[n]||bushes[n];s?strew(s,l,{cell:wood.includes(n)?34:24,cast:!['clock','lily','straw','iris','poppy','daisy','heather'].includes(n),far:wood.includes(n)?44:26}):strew(stones[n],l,{look:crag,cell:n==='small'?22:40,cast:n!=='small'})}
 return {form,strew,open,taken,steep,between,pick,crag,leafy,boulder,weather,put:put,list,places,atan2,rocks}
}
