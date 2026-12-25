// What the weather does to everything one sees, as lines for the shaders. Every material gets them out of doors, whoever made it.
// They read the sheet that `climate.js` keeps: how far inside each weather a point lies, in the usual order. .5 is the line where it ends.
import {X0,Z0,SIZE} from './valley.js'

// The sheet, and two kinds of noise under names of their own: single specks, and soft lumps.
// `gale` is which way the wind blows and how strong its gusts are just now, `bow` how much of a rainbow there is.
export const LIB=`
uniform sampler2D weather,grit,wool;uniform vec4 gale;uniform float bow;
float gleam=1.;
vec2 lay(vec2 p){return (p-vec2(${X0}.,${Z0}.))/${SIZE}.;}
vec4 skies(vec2 p){return texture(weather,lay(p));}
// The same without sharp edges, for what hangs in the air. Beside the valley there is no weather.
vec4 airs(vec2 p,float soft){vec2 q=lay(p),e=abs(q-.5);return smoothstep(.12,.88,textureLod(weather,q,soft))*smoothstep(.5,.47,max(e.x,e.y));}
// How strongly it blows at a point: gusts that run over the land, one after the other.
float gust(vec2 p){return smoothstep(.35,.75,textureLod(wool,p*.013-gale.xy*time*.05,1.).g);}
`
// The air between the eye and something in the direction `way`, `far` away: what falls through it, and how much of what lies behind still gets through.
// It is looked at in seven places, further and further away. Near things cost nothing.
const VEIL=`
const float rings[8]=float[8](4.,10.,17.,26.,38.,54.,76.,108.);
vec4 between(vec3 way,float far){
vec3 c=vec3(0.);float t=1.,turn=atan(way.z,way.x)*.159155,side=eye.z*way.x-eye.x*way.z,glare=max(dot(way,sunWay),0.);
for(int i=0;i<7;i++){float a=rings[i],b=rings[i+1];if(far<a)break;
float d=(a+b)*.5,part=min(far,b)-a;vec3 p=eye+way*d;if(p.y>34.)break;vec4 w=airs(p.xz,2.);
if(w.x>.01){float n=ceil(d*.13),s=turn+side/(6.2832*d);
float fall=textureLod(grit,vec2(s*n+p.y*.0012,p.y*.0034+time*.05),0.).r,fold=textureLod(wool,vec2(s*n*.5,time*.012+d),1.).g;
float k=1.-exp(-w.x*part*.03*(.25+1.1*fold)*(.55+.9*fall)*smoothstep(19.,14.,p.y));c+=t*k*vec3(.20,.265,.315)*(.8+.5*fall);t*=1.-k;}
if(w.y>.01){float k=1.-exp(-w.y*part*.011*(.5+textureLod(wool,p.xz*.012+p.y*.01+vec2(time*.006,0.),1.).g)*smoothstep(34.,24.,p.y));c+=t*k*vec3(.74,.80,.88);t*=1.-k;}
if(w.w>.01){vec2 q=p.xz-sunWay.xz*p.y/sunWay.y;float beam=smoothstep(.42,.72,textureLod(wool,q*.017+time*.0008,1.).r);
float k=1.-exp(-w.w*part*.0052*(.35+1.7*beam)*smoothstep(34.,12.,p.y));c+=t*k*vec3(1.25,.92,.52)*(.8+1.6*glare*glare*glare);t*=1.-k*.75;}
}
return vec4(c,t);}
`
// What it does to a surface. First how much light there is, so that a material's own lines know what weather they are in:
// under the clouds there is less sun, and over the windy land their shadows run.
const LIGHT=`
#if defined(WIDE)&&!defined(CLEAR)
vec4 w4=skies(at.xz),L4=smoothstep(.1,.9,w4),W4=smoothstep(.484,.516,w4);float none=max(0.,1.-L4.x-L4.y-L4.z-L4.w),run=smoothstep(.44,.6,textureLod(wool,(at.xz-sunWay.xz*at.y/sunWay.y)*.0125-gale.xy*time*.016,1.).g);
float dull=.45;
#ifdef PAINT
dull=.24;
#endif
float hold=.5,nag=texture(grit,at.xz*.31+at.y*.27).r-.5;
gleam=1.-.9*L4.x-.4*L4.y-.72*L4.z*run-.16*none+.06*L4.w;dim*=1.-.42*L4.x+.04*L4.y-.1*L4.z*run;
#endif
`
// After a material's own colours comes what lies on them.
const COAT=`
#if defined(WIDE)&&!defined(CLEAR)
#ifdef CEL
base.rgb*=1.-.2*L4.x;
#elif defined(LIT)
if(base.a>.99){
float up=n.y,light=dot(base.rgb,vec3(.3,.55,.15));vec3 v=normalize(near);
base.rgb=mix(base.rgb,light*vec3(1.22,1.13,.96)+.015,dull*none);
base.rgb*=mix(vec3(1.),vec3(1.07,1.,.84),W4.w);
// What is wet is darker, and deeper in colour. The brighter side of the sky shines back from it in small sharp spots, where drops stand on it.
if(W4.x>0.){base.rgb=mix(base.rgb,max(vec3(0.),mix(vec3(light),base.rgb,1.3))*vec3(.50,.58,.63),W4.x);
float far=length(near),low=1.-max(-dot(v,n),0.);low*=low;low*=low;vec3 m=normalize(n+(texture(grit,at.xz*.21+at.y*vec2(.17,.12)).rgb-.5)*.42),day=normalize(vec3(sunWay.x,.5,sunWay.z));
extra+=above*W4.x*(.09*low+.36*pow(max(dot(reflect(v,m),day),0.),30.)*smoothstep(26.,7.,far))*smoothstep(-.2,.5,up);}
// Snow lies on what looks up. Its shade is blue.
float cap=W4.y*smoothstep(hold,hold+.12,up+nag*.4);base.rgb=mix(base.rgb,vec3(.87,.89,.92),cap);extra+=cap*above*dim*vec3(-.2,-.08,.06);
}
#else
base.rgb*=1.-.3*L4.x;
#endif
#endif
`
const AIR=hung=>`vec3 way=normalize(near);base.rgb=mix(base.rgb,mist.rgb+sunInk*vec3(.3,.22,.12)*pow(max(dot(way,sunWay),0.),6.),f);
#ifdef WIDE
${hung}
vec4 v=between(way,length(near));base.rgb=base.rgb*v.a+v.rgb;
#endif
`
// A look that is `bare` has no coat: water, and whatever makes its own. What is `hung` lies in the air behind the rain and in front of the haze.
export const weave=own=>({...own,lib:LIB+(own.lib||''),far:VEIL+(own.far||''),skin:LIGHT+(own.skin||'')+(own.bare?'':COAT),sun:'*gleam',air:AIR(own.hung||'')})

// ── Rock ───────────────────────────────────────────────────────────
// `rub` is noise with its own idea of how far apart the neighbours are: `f` dots of it lie on one of the picture.
// It lies in beds of unequal height. Joints run down through one or two of them, so that blocks stand out, and every block has a face of its own.
// The upper edge of a bed is worn and light, underneath it is dark. `size` is how large all that is: near things are finer than mountains.
// Needs `lean`, `at` and `wide`, changes `c` and `n` by `rock`, which is how much of it there is.
const HASH='float lot(float v){return fract(sin(v*127.1)*43758.5453);}float lot(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}vec4 rub(vec2 p,float f){return textureLod(grit,p/128.,log2(max(f,1.)));}'
export const crag={lib:HASH,skin:(dark,pale,moss,size='1.')=>`
if(rock>0.){vec3 o=at/(${size});vec2 far=wide.xz/(${size})+wide.y/(${size});float f=far.x+far.y,close=1.-smoothstep(.12,.7,f);
// On a side it is painted from the side, on top from above.
bool east=abs(lean.x)>abs(lean.z);vec2 s2=lean.y>.74?o.xz:vec2(east?o.z:o.x,o.y);
vec4 A=pick(s2*1.3),B=rub(s2*5.1,f*2.5),C=rub(lean.y>.74?s2*9.:vec2(s2.x*5.5+B.r*.6,s2.y*13.),f*6.),E=rub(s2*24.,f*12.),D=textureLod(wool,o.xz*.05+o.y*.013,0.);
float y=o.y*.82+(D.g-.5)*2.4+(A.r-.5)*.34+(B.r-.5)*.07,i=floor(y),e=i+.7*(lot(i)-.5);if(y<e){i--;e=i+.7*(lot(i)-.5);}else{float g=i+1.+.7*(lot(i+1.)-.5);if(y>g){i++;e=g;}}
float top=i+1.+.7*(lot(i+1.)-.5),t=(y-e)/(top-e),h=(top-e)/.82,along=(east?o.z:o.x)+(A.g-.5)*.5;
float w=1.+2.6*lot(i*3.+1.),s=along/w+lot(i+7.)*9.,k=floor(s),j=min(s-k,k+1.-s)*w;vec2 id=vec2(k,i);float one=lot(id),two=lot(id+9.);
// Now and then a joint is closed, and two blocks are one.
float nextTo=lot(vec2(s-k<.5?k-.5:k+.5,i));j=nextTo<.35?9.:j;
float gap=min(1.,min(t*h,j*1.4)/(.09+.12*B.g+f)),lip=smoothstep(.17+f,.04,(1.-t)*h)*close;
// Fine beds run across every block, and it is rough to the touch.
vec3 r=mix(${dark},${pale},.25+.45*one+.3*lot(i*5.+3.))*(.74+.18*A.a+.30*C.g+.16*(B.b-.5)+.20*(E.r-.5));
r*=mix(1.,mix(.38,1.,smoothstep(0.,1.,gap)),close)*mix(.78,1.08,smoothstep(0.,.9,t));r+=r*.45*lip*gap;
r=mix(r,${moss}*(.65+.4*B.r+.4*E.g),smoothstep(.42,.72,A.g*.5+t*.45+lean.y*.5)*smoothstep(.0,.45,lean.y+.25*(D.r-.35)));
c=mix(c,r,rock);n=normalize(n+rock*close*(vec3(one-.5,two-.4,lot(id+3.)-.5)*vec3(.75,.4,.75)+vec3(0.,.5*lip-.3*smoothstep(.3,0.,t)+.5*(C.r-.5),0.)+(E.gba-.5)*.35));}
`}
