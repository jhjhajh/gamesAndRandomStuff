// What falls and flies round Pip: drops, flakes, blown leaves, and dust in the light. Splashes on the ground, drops from the big leaves, and lines that the wind draws.
// Everything is one flat shape with many places, and it is the shader that moves it. Each place looks up what weather is there and shows itself only in its own.

import {VAULT} from './clouds.js'
const {sin,cos,min,hypot,atan2}=Math

// A box of air goes along with the camera. Whatever leaves it on one side comes in again on the other.
const BOX=`
uniform vec4 mid;
const vec3 box=vec3(30.,16.,30.),tight=vec3(17.,13.,17.);
vec3 within(vec3 p,vec3 b){vec3 lo=mid.xyz-b*.5;return lo+mod(p-lo,b);}
float tall(vec2 p){return texture(land,lay(p)).r;}
// One corner of a small sheet that always faces the camera.
vec3 facing(vec3 p,vec2 q,float turn){vec3 v=normalize(p-eye),r=normalize(cross(v,vec3(0.,1.,0.))),u=cross(r,v);float c=cos(turn),s=sin(turn);return p+r*(q.x*c-q.y*s)+u*(q.x*s+q.y*c);}
`
const FAST='uniform highp sampler2D land;'+BOX
// `n` sheets, each `parts` pieces long. Every one gets eight numbers by chance, or `places` for the first four of them.
export const sheets=({T,renderer},scene,rnd)=>{
 renderer.common.mid??=[0,0,0,0]
 return (name,n,bend,skin,{parts=1,places,add,far='',lib=''}={})=>{
  const p=[],uv=[],index=[];for(let i=0;i<=parts;i++){p.push(-1,i/parts,0,1,i/parts,0);uv.push(0,i/parts,1,i/parts);if(i)index.push(i*2-2,i*2-1,i*2,i*2,i*2-1,i*2+1)}
  const g=new T.BufferGeometry(p,uv,index),dice=Float32Array.from({length:n*8},rnd);if(places)places.forEach((v,i)=>dice.set(v,i*4))
  g.setAttribute('spot',new T.BufferAttribute(dice.subarray(0,n*4),4));g.setAttribute('grow',new T.BufferAttribute(dice.subarray(n*4),4))
  const m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:T.DoubleSide});if(add)m.blending=T.AdditiveBlending
  m.look={name,clear:true,firm:true,lib:FAST+lib,far,bend,skin};const mesh=new T.Mesh(g,m);mesh.frustumCulled=mesh.castShadow=false;mesh.renderOrder=60;mesh.raycast=()=>{};scene.add(mesh);return mesh
 }
}
export function air(k,{rnd,ground,outer},{drips=[]}){
 const {common}=k.renderer,many=sheets(k,k.scene,rnd)
 // `lean` tells the other half what kind it is, and how much of it there is.
 many('flying',4200,`{vec4 r=spot,s=grow;float kind=r.w,way=length(vec2(0.));vec3 q;lean=vec3(0.);at=eye;
if(kind<.52){vec3 v=vec3(-1.5,-14.-3.*s.x,.9);q=within(r.xyz*tight+v*time,tight);vec4 w=skies(q.xz);if(w.x>.5&&q.y>tall(q.xz)){
vec3 d=normalize(v),e=normalize(cross(d,q-eye));way=distance(q,eye);at=q+d*(position.y-.5)*(.34+.4*s.y)+e*position.x*(.0042+.0012*way);lean=vec3(0.,(.34+.34*s.z)*smoothstep(1.,2.6,way)*smoothstep(15.,8.,way),0.);tint=vec3(.86,.93,1.);}}
else if(kind<.80){vec3 v=vec3(.5,-.9-.5*s.x,-.25);q=r.xyz*tight+v*time;q.xz+=.45*vec2(sin(time*(.7+s.y)+r.x*40.),cos(time*(.6+s.z)+r.z*40.));q=within(q,tight);vec4 w=skies(q.xz);if(w.y>.5&&q.y>tall(q.xz)){
way=distance(q,eye);at=facing(q,vec2(position.x,position.y*2.-1.)*(.024+.03*s.w*s.w+.0012*way),0.);lean=vec3(1.,.92*smoothstep(.7,2.,way)*smoothstep(15.,10.,way),0.);tint=vec3(.97,.985,1.);}
// Where there is no weather, seeds hang in the air. Somebody blew on them seven years ago.
else if(s.w<.4){q=within(r.xyz*tight,tight);w=skies(q.xz);if(max(max(w.x,w.y),max(w.z,w.w))<.45){q.y=tall(q.xz)+.35+r.y*r.y*4.2;way=distance(q,eye);at=facing(q,vec2(position.x,position.y*2.-1.)*(.045+.03*s.x+.0012*way),(s.z-.5)*1.3);lean=vec3(4.,.8*smoothstep(.8,2.,way)*smoothstep(15.,8.,way),0.);tint=vec3(1.05,1.06,1.02);}}}
else if(kind<.93){float f=5.5+5.*s.x;q=within(r.xyz*box+vec3(gale.x,0.,gale.y)*f*time,box);vec4 w=skies(q.xz);if(w.z>.5){float g=gust(q.xz);
q.y=tall(q.xz)+.25+r.y*r.y*5.+.5*sin(time*(1.4+s.y)+r.x*30.)*(.4+r.y);way=distance(q,eye);at=facing(q,vec2(position.x*cos(time*(5.+4.*s.z)+r.z*20.),position.y*2.-1.)*(.035+.05*s.w),time*(2.+3.*s.y)+r.x*9.);
lean=vec3(2.,smoothstep(.8,2.,way)*smoothstep(15.,10.,way)*(.35+.65*g),0.);tint=s.w<.35?vec3(.62,.75,.25):s.w<.6?vec3(.94,.90,.80):s.w<.8?vec3(.86,.52,.70):vec3(.30,.50,.20);}}
else{q=r.xyz*box+vec3(.10,.05,.07)*time*(1.+s.x);q.xz+=.6*vec2(sin(time*.31+r.x*40.),cos(time*.27+r.z*40.));q=within(q,box);vec4 w=skies(q.xz);if(w.w>.5){q.y=tall(q.xz)+.2+r.y*4.;way=distance(q,eye);
at=facing(q,vec2(position.x,position.y*2.-1.)*(.012+.016*s.x+.001*way),0.);lean=vec3(3.,smoothstep(.8,2.4,way)*smoothstep(15.,9.,way)*(.35+.65*pow(.5+.5*sin(time*(1.+s.y)+r.x*60.),3.)),0.);tint=vec3(1.5,1.18,.62);}}
}`,`{float a=lean.y;vec2 q=st*2.-1.;
if(lean.x<.5)a*=(1.-q.x*q.x)*smoothstep(0.,.5,st.y);
else if(lean.x>1.5&&lean.x<2.5)a*=step(abs(q.x),(1.-q.y*q.y)*.62);
else if(lean.x<3.5)a*=smoothstep(1.,.35,length(q));
else{float t=atan(q.x,q.y+.1),l=length(q+vec2(0.,.1));a*=max(smoothstep(1.,.5,l)*smoothstep(1.7,1.4,abs(t))*(.35+.65*smoothstep(.28,.12,abs(fract(t*2.4)-.5)))*smoothstep(.0,.3,l),smoothstep(.09,.03,abs(q.x))*step(-.95,q.y)*step(q.y,.05)*.8);}
if(a<.01)discard;base=vec4(tint*(above*.95+sunInk*(lean.x<.5?.06:.3)),a);}`)
 // Where drops land: a ring that opens on the ground, and out of its middle a few smaller drops jump up.
 many('splash',760,`{vec4 r=spot;float slot=.34+.2*r.w,t=time/slot+r.y*9.,n=floor(t),f=t-n;vec2 o=fract(r.xz+n*vec2(.6180,.4142)),lo=mid.xz-9.,p=lo+mod(o*18.-lo,18.);vec4 w=skies(p);at=eye;lean=vec3(0.);
if(w.x>.5){float y=tall(p);bool ring=grow.x<.4;vec3 q=vec3(p.x,y+.015,p.y);float way=distance(q,eye),size=.05+.11*f+.03*grow.y;
at=ring?q+vec3(position.x,0.,position.y*2.-1.)*size:facing(q+vec3(0.,.09,0.),vec2(position.x,position.y*2.-1.)*.10*(.8+.5*grow.z),0.);lean=vec3(ring?0.:1.,smoothstep(.6,1.6,way)*smoothstep(9.,6.,way),f);}
}`,`{float a=lean.y,f=lean.z,d=0.;vec2 q=st*2.-1.;
if(lean.x<.5){float l=length(q);d=smoothstep(.25,.0,abs(l-.8))*(1.-f)*.55;}
else for(int i=0;i<4;i++){float s=float(i)-1.5,h=.9+.5*fract(float(i)*.618+st.x*0.);vec2 c=vec2(s*.5*f*1.1,-.9+4.*f*(1.-f)*h);d=max(d,smoothstep(.15,.06,length(q-c))*(1.-f*f));}
a*=d;if(a<.02)discard;base=vec4(vec3(.85,.93,1.)*above*1.15,a*.85);}`)
 // Drops that gather at the rim of a leaf, grow heavy, and let go.
 if(drips.length)many('drip',drips.length,`{float T=1.3+1.7*grow.x,t=mod(time+grow.y*9.,T),hang=T*.55,fell=max(0.,t-hang);vec3 q=spot.xyz;q.y-=4.9*fell*fell;at=eye;lean=vec3(0.);float way=distance(q,eye);
if(way<16.&&q.y>tall(q.xz)&&skies(q.xz).x>.5){float s=.016*min(1.,t/hang)+.0006*way;at=facing(q,vec2(position.x,(position.y*2.-1.)*(1.3+fell*9.))*s,0.);lean=vec3(0.,1.,0.);}}`,`{vec2 q=st*2.-1.;float d=length(q);if(d>1.||lean.y<.5)discard;base=vec4(vec3(.75,.88,.95)*above*(.7+1.1*smoothstep(.5,.1,length(q-vec2(-.3,.35)))),.8);}`,{places:drips.map(([x,y,z])=>[x,y,z,0])})
 // Lines in the air, as if somebody had drawn the wind with a brush: each comes, makes a loop, and is gone.
 many('gusts',22,`{vec4 r=spot,s=grow;float T=2.6+1.6*r.w,t=time/T+r.y*7.,n=floor(t),f=t-n;vec2 o=fract(r.xz+n*vec2(.6180,.4142)),lo=mid.xz-22.,p=lo+mod(o*44.-lo,44.);
float l=9.+5.*s.x,u=position.y*l,c=l*(.45+.2*s.y),big=.5+.5*s.z,a=clamp((u-c)/2.6,0.,1.)*6.2832,g=0.;vec2 e=vec2(-gale.y,gale.x);
// Along its way it rises and sinks a little, and in one place it goes once round.
#define LINE(U) vec3(p+gale.xy*((U)-step(c,U)*min((U)-c,2.6)*.55+big*sin(clamp(((U)-c)/2.6,0.,1.)*6.2832))+e*.5*sin((U)*.35+r.x*9.),0.).xzy+vec3(0.,1.1+2.6*s.w+.35*sin((U)*.5+r.z*9.)+big*(1.-cos(clamp(((U)-c)/2.6,0.,1.)*6.2832)),0.)
vec3 q=LINE(u),z=LINE(u+.08);float y=max(tall(p),tall(p+gale.xy*l));q.y+=y;z.y+=y;vec4 w=skies(q.xz);vec3 d=normalize(z-q),v=normalize(cross(d,q-eye));float way=distance(q,eye);
float seen=smoothstep(.0,.12,position.y)*smoothstep(1.,.85,position.y),head=f*1.7-.2,on=smoothstep(head,head-.06,position.y)*smoothstep(head-.62,head-.25,position.y);
at=q+v*position.x*(.006+.0016*way)*seen;lean=vec3(0.,on*seen*smoothstep(.52,.6,w.z)*smoothstep(1.5,4.,way)*smoothstep(26.,16.,way),0.);}`,`{float a=lean.y*(1.-pow(abs(st.x*2.-1.),2.));if(a<.01)discard;base=vec4(vec3(1.,1.,.98)*(above+sunInk*.25),a*.5);}`,{parts:48})
 // Snow that blows off the highest crests, in long banners.
 const crests=[[-40,-67,.34],[-45,-63.5,.3],[-36.5,-68,.28]].map(([x,z,s])=>[x,ground(x,z),z,s])
 for(const [px,pz] of [[-52,-122],[-18,-126],[-60,-96],[-88,-104]])for(let x=px-15;x<=px+15;x+=6){let best=[0,0];for(let z=pz-16;z<=pz+16;z+=2){const y=outer.tall(x,z);if(y>best[0])best=[y,z]}if(best[0]>19)crests.push([x,best[0],best[1],.8+.5*rnd()])}
 many('banner',crests.length,`{float u=position.y,l=30.*spot.w;vec3 d=vec3(gale.x,.12,gale.y),q=spot.xyz+d*u*l+vec3(0.,(u*2.2-u*u*3.)*spot.w,0.),v=normalize(cross(d,q-eye));float way=distance(q,eye);if(v.y<0.)v=-v;
at=q+v*(position.x*.5+.32)*(1.5+9.*u)*spot.w;lean=vec3(grow.x*9.,smoothstep(6.,20.,way),spot.w);}`,`{float u=st.y,v=st.x*2.-1.,m=textureLod(wool,vec2(u*.42*lean.z-time*.021,st.x*.09*lean.z+lean.x),0.).g,b=textureLod(wool,vec2(u*1.3*lean.z-time*.05,st.x*.31*lean.z+lean.x),0.).g;
float a=smoothstep(.40,.64,m*.55+b*.45+.10*(1.-u))*(1.-v*v)*smoothstep(0.,.05,u)*sqrt(1.-u)*lean.y;if(a<.01)discard;base=vec4((above*.8+sunInk*.42)*vec3(.97,.99,1.),a*clouds().a);}`,{parts:12,places:crests,far:VAULT})
 // The tracks Pip leaves in snow and in sand. After a while they have filled up again.
 const STEPS=72,prints=many('prints',STEPS,`{vec4 r=spot;float age=time-r.w,c=cos(r.z),s=sin(r.z);at=eye;lean=vec3(0.);if(r.w>0.&&age<45.){vec2 q=vec2(position.x*.07,(position.y-.5)*.29),o=r.xy+vec2(c*q.x+s*q.y,c*q.y-s*q.x);
at=vec3(o.x,tall(o)+.02,o.y);at+=normalize(eye-at)*.04;lean=vec3(step(.5,skies(r.xy).y),smoothstep(45.,30.,age),0.);}}`,`{vec2 q=st*2.-1.;float d=min(length((q-vec2(0.,.3))/vec2(.95-.25*step(q.y,.1),.68)),length((q-vec2(0.,-.66))/vec2(.74,.32)));if(d>1.||lean.y<=0.)discard;
base=vec4(above*mix(vec3(.40,.30,.19),vec3(.44,.53,.70),lean.x),lean.y*.62*smoothstep(1.,.7,d));}`,{places:Array.from({length:STEPS},()=>[0,0,0,0])}),marks=prints.geometry.attributes.spot;prints.renderOrder=3
 let last=[0,0],left=1,next=0
 return {
  // `soft` says whether Pip stands on something that keeps a print.
  tick(eye,look,at,soft){
   const x=look.x-eye.x,y=look.y-eye.y,z=look.z-eye.z,s=8/(hypot(x,y,z)||1);common.mid=[eye.x+x*s,eye.y+min(3,y*s)+2,eye.z+z*s,0]
   const u=at.x-last[0],v=at.z-last[1],d=hypot(u,v);if(d<.38)return
   if(soft&&d<1.5){const a=atan2(u,v);left=-left;marks.array.set([at.x+cos(a)*.085*left,at.z-sin(a)*.085*left,a,k.renderer.time],next++%STEPS*4);marks.needsUpdate=true}
   last=[at.x,at.z]
  }
 }
}
