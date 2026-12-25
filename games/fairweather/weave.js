// What the weather does to everything one sees, as lines for the shaders. Every material gets them out of doors, whoever made it.
// They read the sheet that `climate.js` keeps: how far inside each weather a point lies, in the usual order. .5 is the line where it ends.
import {X0,Z0,SIZE} from './valley.js'

// The sheet, and two kinds of noise under names of their own: single specks, and soft lumps.
// `gale` is which way the wind blows and how strong its gusts are just now, `bow` how much of a rainbow there is.
const LIB=`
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
float up=n.y,nag=texture(grit,at.xz*.31+at.y*.27).r-.5;vec3 v=normalize(near);float low=1.-max(-dot(v,n),0.);low*=low;low*=low;
base.rgb=mix(base.rgb,vec3(dot(base.rgb,vec3(.3,.55,.15))),.2*none);
base.rgb*=mix(vec3(1.),vec3(1.07,1.,.84),W4.w);
base.rgb*=mix(vec3(1.),vec3(.6,.66,.72),W4.x);extra+=above*W4.x*(.04+.55*low)*smoothstep(-.3,.6,up);
// Snow lies on what looks up. Its shade is blue.
float cap=W4.y*smoothstep(.5,.66,up+nag*.4);base.rgb=mix(base.rgb,vec3(.87,.89,.92),cap);extra+=cap*above*dim*vec3(-.2,-.08,.06);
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
// It lies in beds of unequal height. Joints run down through one or two of them, so that blocks stand out, and every block has a face of its own.
// The upper edge of a bed is worn and light, underneath it is dark. `size` is how large all that is: near things are finer than mountains.
// Needs `lean`, `at` and `wide`, changes `c` and `n` by `rock`, which is how much of it there is.
const HASH='float lot(float v){return fract(sin(v*127.1)*43758.5453);}float lot(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}'
export const crag={lib:HASH,skin:(dark,pale,moss,size='1.')=>`
if(rock>0.){vec3 o=at/(${size});vec2 far=wide.xz/(${size})+wide.y/(${size});float f=far.x+far.y,close=1.-smoothstep(.12,.7,f);
vec4 A=pick(o.xz*1.3+o.y*.4),B=pick(o.xz*5.1+o.y*vec2(3.1,2.3)),D=textureLod(wool,o.xz*.05+o.y*.013,0.);
float y=o.y*.82+(D.g-.5)*2.4+(A.r-.5)*.34+(B.r-.5)*.07,i=floor(y),e=i+.7*(lot(i)-.5);if(y<e){i--;e=i+.7*(lot(i)-.5);}else{float g=i+1.+.7*(lot(i+1.)-.5);if(y>g){i++;e=g;}}
float top=i+1.+.7*(lot(i+1.)-.5),t=(y-e)/(top-e),h=(top-e)/.82,along=abs(lean.x)>abs(lean.z)?o.z+(A.g-.5)*.5:o.x+(A.b-.5)*.5;
float w=1.+2.6*lot(i*3.+1.),s=along/w+lot(i+7.)*9.,k=floor(s),j=min(s-k,k+1.-s)*w;vec2 id=vec2(k,i);float one=lot(id),two=lot(id+9.);
// Now and then a joint is closed, and two blocks are one.
float nextTo=lot(vec2(s-k<.5?k-.5:k+.5,i));j=nextTo<.35?9.:j;
float gap=min(1.,min(t*h,j*1.4)/(.09+.12*B.g+f)),lip=smoothstep(.17+f,.04,(1.-t)*h)*close;
vec3 r=mix(${dark},${pale},.25+.45*one+.3*lot(i*5.+3.))*(.84+.2*A.a+.16*(B.b-.5)*close);
r*=mix(1.,mix(.38,1.,smoothstep(0.,1.,gap)),close)*mix(.78,1.08,smoothstep(0.,.9,t));r+=r*.45*lip*gap;
r=mix(r,${moss}*(.75+.5*B.r),smoothstep(.42,.72,A.g*.5+t*.45+lean.y*.5)*smoothstep(.0,.45,lean.y+.25*(D.r-.35)));
c=mix(c,r,rock);n=normalize(n+rock*close*(vec3(one-.5,two-.4,lot(id+3.)-.5)*vec3(.75,.4,.75)+vec3(0.,.5*lip-.3*smoothstep(.3,0.,t),0.)));}
`}

// ── The clouds ─────────────────────────────────────────────────────
// Every weather has its own, right above it: rain dark and low, snow pale and soft, over the wind torn and quick, over the sun hardly any.
// They fill the space over the valley, and a line of sight goes through them step by step. Returns the colour, and how much of what is behind gets through.
export const CLOUDS=`
vec4 heap(vec3 p){
vec4 w=airs(p.xz,2.5);float r=w.x+w.y+w.z;if(r<.03)return vec4(0.);
// Round heads, seen from the side and from below. The same a little nearer to the sun tells which side of them is lit.
vec2 q=vec2(p.x*.9+p.z*.42,p.y*1.35+p.z*.3)*.0165+vec2(time*.0008,0.),u=p.xz*.015+p.y*.006;
float a=textureLod(wool,q,0.).b,b=textureLod(wool,u,0.).b,fine=textureLod(wool,q*3.3+u,1.).b,n=a*.62+b*.46+fine*.14-.62,lit=clamp(.45+(a-textureLod(wool,q+vec2(.02,.016),0.).b)*2.2+n*.7,0.,1.);
// Over the windy land nothing but shreds is left, and they fly.
if(w.z>.02){vec2 o=p.xz-gale.xy*time*3.2,l=vec2(dot(o,gale.xy),dot(o,vec2(-gale.y,gale.x)));float shred=textureLod(wool,l*vec2(.0055,.019)+p.y*vec2(.004,.016),0.).g*.75+textureLod(wool,l*vec2(.02,.06)+p.y*.03,0.).r*.3-.52;n=mix(n,shred*2.1,w.z/r);lit=mix(lit,clamp(.55+shred*2.4,0.,1.),w.z/r);}
// How far up in its own cloud a point is: from -1 at the bottom to 1 at the top.
vec3 y=(vec3(p.y)-vec3(23.5,30.,36.))/vec3(6.5,5.5,4.),v=1.-y*y*mix(vec3(1.),vec3(1.7,1.4,1.),step(y,vec3(0.))),k=clamp((vec3(1.45,1.3,1.)*w.xyz+v*vec3(.75,.75,.7)-vec3(1.28,1.3,1.42)+n*vec3(2.6,2.4,2.2))*vec3(2.,1.5,1.1),0.,1.)*step(.02,w.xyz);
float all=k.x+k.y+k.z;if(all<.004)return vec4(0.);
y=.5+.5*clamp(y,-1.,1.);
vec3 dark=mix(vec3(.085,.115,.15),mix(vec3(.19,.24,.285),vec3(.60,.62,.62),lit*(.35+.65*y.x)),smoothstep(.08,.95,y.x)),pale=mix(vec3(.50,.57,.67),vec3(1.02,1.,.97),clamp(lit*.8+y.y*.5-.15,0.,1.)),quick=mix(vec3(.48,.58,.70),vec3(1.2,1.14,1.05),clamp(lit*.9+y.z*.4-.1,0.,1.));
return vec4((dark*k.x+pale*k.y+quick*k.z)/all,min(1.,all));}
vec4 clouds(vec3 way,float far){
vec3 lo=(vec3(${X0-4}.,17.,${Z0-4}.)-eye)/way,hi=(vec3(${X0+SIZE+4}.,41.,${Z0+SIZE+4}.)-eye)/way,m=min(lo,hi),M=max(lo,hi);
float t0=max(max(m.x,m.y),max(m.z,0.)),t1=min(min(min(M.x,M.y),M.z),far);if(t1<=t0)return vec4(0.,0.,0.,1.);
float n=clamp(floor((t1-t0)*.3),6.,20.),s=(t1-t0)/n,t=t0+s*(.2+.6*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))),keep=1.;vec3 c=vec3(0.);
for(int i=0;i<20;i++){if(float(i)>=n||keep<.03)break;vec4 h=heap(eye+way*t);if(h.a>0.){float k=1.-exp(-h.a*s*.5);c+=keep*k*h.rgb;keep*=1.-k;}t+=s;}
return vec4(c*(above*.85+sunInk*.42),keep);}
`
