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
float k=1.-exp(-w.x*part*.03*(.25+1.1*fold)*(.55+.9*fall)*smoothstep(26.,17.,p.y));c+=t*k*vec3(.20,.265,.315)*(.8+.5*fall);t*=1.-k;}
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
const AIR=`vec3 way=normalize(near);base.rgb=mix(base.rgb,mist.rgb+sunInk*vec3(.3,.22,.12)*pow(max(dot(way,sunWay),0.),6.),f);
#ifdef WIDE
vec4 v=between(way,length(near));base.rgb=base.rgb*v.a+v.rgb;
#endif
`
// A look that is `bare` has no coat: water, and whatever makes its own.
export const weave=own=>({...own,lib:LIB+(own.lib||''),far:VEIL+(own.far||''),skin:LIGHT+(own.skin||'')+(own.bare?'':COAT),sun:'*gleam',air:AIR})

// ── The clouds ─────────────────────────────────────────────────────
// Every weather has its own, right above it: rain dark and low, snow pale and soft, over the wind torn and quick, over the sun hardly any.
// They fill the space over the valley, and a line of sight goes through them step by step. Returns the colour, and how much of what is behind gets through.
export const CLOUDS=`
vec4 heap(vec3 p){
vec4 w=airs(p.xz,2.5);if(w.x+w.y+w.z<.02)return vec4(0.);
vec2 q=p.xz*.02+p.y*vec2(.012,.017);float big=textureLod(wool,q+time*.0006,1.).r,fine=textureLod(wool,q*3.7-time*.0011,1.).r,n=big*.68+fine*.32-.5;
vec2 z=(p.xz-gale.xy*time*2.6)*.027+p.y*vec2(.03,-.02);float torn=textureLod(wool,z,1.).g*.7+textureLod(wool,z*3.3,1.).r*.3-.5;
vec3 y=(vec3(p.y)-vec3(23.,30.,37.))/vec3(6.5,5.,4.);y=1.-y*y;
float a=w.x*1.5+y.x*.75-1.25+n*1.5,b=w.y*1.35+y.y*.8-1.35+n*1.7,c=w.z*1.2+y.z*.9-1.62+torn*3.2;
a=clamp(a*1.6,0.,1.)*step(.02,w.x);b=clamp(b*1.4,0.,1.)*step(.02,w.y);c=clamp(c*1.5,0.,1.)*step(.02,w.z);
float all=a+b+c;if(all<.004)return vec4(0.);
float high=clamp((p.y-17.)/13.,0.,1.),lit=smoothstep(-.12,.3,n);
vec3 r=mix(vec3(.10,.135,.17),mix(vec3(.24,.3,.35),vec3(.62,.62,.6),lit),high*high),s=mix(vec3(.55,.62,.72),vec3(.98,.97,.95),clamp((p.y-24.)/10.+n,0.,1.)),t=mix(vec3(.5,.6,.7),vec3(1.15,1.1,1.02),clamp((p.y-33.)/6.+torn*1.6,0.,1.));
return vec4((r*a+s*b+t*c)/all,min(1.,all));}
vec4 clouds(vec3 way,float far){
vec3 lo=(vec3(${X0-4}.,16.,${Z0-4}.)-eye)/way,hi=(vec3(${X0+SIZE+4}.,42.,${Z0+SIZE+4}.)-eye)/way,m=min(lo,hi),M=max(lo,hi);
float t0=max(max(m.x,m.y),max(m.z,0.)),t1=min(min(min(M.x,M.y),M.z),far);if(t1<=t0)return vec4(0.,0.,0.,1.);
float n=clamp(floor((t1-t0)*.22),6.,22.),s=(t1-t0)/n,t=t0+s*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),keep=1.;vec3 c=vec3(0.);
for(int i=0;i<22;i++){if(float(i)>=n||keep<.03)break;vec4 h=heap(eye+way*t);if(h.a>0.){float k=1.-exp(-h.a*s*.42);c+=keep*k*h.rgb;keep*=1.-k;}t+=s;}
return vec4(c,keep);}
`
