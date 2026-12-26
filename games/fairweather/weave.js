// What the weather does to everything one sees, as lines for the shaders. Every material gets them out of doors, whoever made it.
// They read the sheet that `climate.js` keeps: how far inside each weather a point lies, in the usual order. .5 is the line where it ends.
import {X0,Z0,SIZE} from './valley.js'

// The sheet, and two kinds of noise under names of their own: single specks, and soft lumps.
// `gale` is which way the wind blows and how strong its gusts are just now, `bow` how much of a rainbow there is. `dusk` is evening in the cove, seen from
// somewhere else, and `woke` how far the land in between has come back to life.
export const LIB=`
uniform sampler2D weather,grit,wool;uniform vec4 gale;uniform float bow,dusk,woke;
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
// The bow stands opposite the sun, 42 degrees round. The sky is brighter inside it, and outside there is a second one with its colours the other way round.
vec3 hues(float x){vec3 d=abs(vec3(x)-vec3(.80,.52,.24));return vec3(smoothstep(.34,.0,d.x)+.4*smoothstep(.2,.0,abs(x-.05)),smoothstep(.32,.0,d.y),smoothstep(.36,.0,d.z));}
vec3 arc(vec3 way){float a=degrees(acos(clamp(-dot(way,sunWay),-1.,1.)));return hues((a-39.4)/3.8)+.24*hues((55.6-a)/5.2)+.16*smoothstep(40.5,24.,a)*vec3(1.,.98,.92);}
const float rings[8]=float[8](4.,10.,17.,26.,38.,54.,76.,108.);
vec4 between(vec3 way,float far){
vec3 c=vec3(0.);float t=1.,turn=atan(way.z,way.x)*.159155,side=eye.z*way.x-eye.x*way.z,glare=max(dot(way,sunWay),0.);
for(int i=0;i<7;i++){float a=rings[i],b=rings[i+1];if(far<a)break;
float d=(a+b)*.5,part=min(far,b)-a;vec3 p=eye+way*d;if(p.y>34.)break;vec4 w=airs(p.xz,2.);
if(w.x>.01){float n=ceil(d*.13),s=turn+side/(6.2832*d);
float fall=textureLod(grit,vec2(s*n+p.y*.0012,p.y*.0034+time*.05),0.).r,fold=textureLod(wool,vec2(s*n*.5,time*.012+d),1.).g;
float k=1.-exp(-w.x*part*(.03-.016*bow)*(.25+1.1*fold)*(.55+.9*fall)*smoothstep(19.,14.,p.y));c+=t*k*mix(vec3(.20,.265,.315),vec3(.66,.66,.62),.75*bow)*(.8+.5*fall);t*=1.-k;}
if(w.y>.01){float k=1.-exp(-w.y*part*.011*(.5+textureLod(wool,p.xz*.012+p.y*.01+vec2(time*.006,0.),1.).g)*smoothstep(34.,24.,p.y));c+=t*k*vec3(.74,.80,.88);t*=1.-k;}
if(w.w>.01){vec2 q=p.xz-sunWay.xz*p.y/sunWay.y;float beam=smoothstep(.42,.72,textureLod(wool,q*.017+time*.0008,1.).r);
float k=1.-exp(-w.w*part*.0040*(.30+1.8*beam)*smoothstep(34.,12.,p.y));c+=t*k*mix(vec3(1.16,.90,.58),vec3(1.4,.55,.26),dusk)*(.74+.7*glare*glare*glare);t*=1.-k*.75;}
}
if(bow>0.&&far>20.)c+=bow*arc(way)*(above*.16+sunInk*.15)*smoothstep(20.,95.,far)*smoothstep(-.12,.04,way.y);
return vec4(c,t);}
`
// What it does to a surface. First how much light there is, so that a material's own lines know what weather they are in:
// under the clouds there is less sun, and over the windy land their shadows run.
const LIGHT=`
#if defined(WIDE)&&!defined(CLEAR)
// No line in nature is quite straight. w4 is how far inside each weather this is, W4 whether it is, and L4 the same with a soft edge.
vec4 w4=skies(at.xz+(textureLod(wool,at.xz*.19+at.y*.07,0.).rg-.5)*.55),L4=smoothstep(.1,.9,w4),W4=smoothstep(.484,.516,w4);
// The light goes by what hangs over a place, and that is larger than a puddle somebody has made.
vec4 S4=smoothstep(.12,.88,textureLod(weather,lay(at.xz),3.));
float still=max(0.,1.-L4.x-L4.y-L4.z-L4.w),none=still*(1.-woke),run=smoothstep(.44,.6,textureLod(wool,(at.xz-sunWay.xz*at.y/sunWay.y)*.0125-gale.xy*time*.016,1.).g);
float dull=.45;
#ifdef PAINT
dull=.24;
#endif
float hold=.5,nag=texture(grit,at.xz*.31+at.y*.27).r-.5;
gleam=1.-.9*S4.x*(1.-.8*S4.w)*(1.-.62*bow)-.22*S4.y-.72*S4.z*run-.14*none+.06*S4.w;dim*=1.-.42*S4.x*(1.-.7*S4.w)*(1.-.7*bow)+.04*S4.y-.1*S4.z*run+.05*none;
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
base.rgb=mix(base.rgb,light*vec3(1.10,1.16,1.08)+.02,dull*none);
if(woke>0.)base.rgb*=mix(vec3(1.),vec3(.70,.98,.44),min(1.,dull*1.7)*still*woke);
if(dusk>0.)base.rgb*=mix(vec3(1.),vec3(1.04,.60,.40),dusk*smoothstep(24.,12.,distance(at.xz,vec2(38.,6.))));
base.rgb*=mix(vec3(1.),vec3(1.06,1.,.89),W4.w);
// What is wet is darker, and deeper in colour. The brighter side of the sky shines back from it in small sharp spots, where drops stand on it.
if(W4.x>0.){base.rgb=mix(base.rgb,max(vec3(0.),mix(vec3(light),base.rgb,1.3))*vec3(.50,.58,.63),W4.x);
float far=length(near),low=1.-max(-dot(v,n),0.);low*=low;low*=low;vec3 m=normalize(n+(texture(grit,at.xz*.21+at.y*vec2(.17,.12)).rgb-.5)*.42),day=normalize(vec3(sunWay.x,.5,sunWay.z));
extra+=above*W4.x*(.09*low+.36*pow(max(dot(reflect(v,m),day),0.),30.)*smoothstep(26.,7.,far))*smoothstep(-.2,.5,up);}
// Snow lies on what looks up. Its shade is blue, and here and there a crystal catches the sun. In the rain it turns to slush.
float deep1=up+nag*.4-hold,cap=W4.y*smoothstep(0.,min(.12,.02+.004*length(near)),deep1);cap*=1.-W4.x*smoothstep(.42,.62,textureLod(wool,at.xz*.6,0.).g+nag*.2);
base.rgb*=1.-.42*W4.y*smoothstep(-.10,0.,deep1)*(1.-cap);
if(cap>0.){vec4 k=texture(grit,at.xz*.37+at.y*.29);base.rgb=mix(base.rgb,vec3(.90,.91,.92)*mix(1.,.72,W4.x),cap);extra+=cap*(above*dim*vec3(-.21,-.085,.055)+sunInk*gleam*step(.965,k.r)*step(.5,fract(k.g*7.+dot(v,vec3(9.,5.,7.))))*smoothstep(15.,5.,length(near))*.5);}
// Where nothing ever happens the dew has never dried.
if(none>.6&&up>.2){vec4 k=texture(grit,at.xz*.29+at.y*.23);extra+=above*step(.972,k.b)*step(.45,fract(k.g*7.+dot(v,vec3(9.,5.,7.))))*smoothstep(13.,4.,length(near))*.9;}
}
#else
base.rgb*=1.-.3*L4.x;
#endif
#endif
`
const AIR=hung=>`vec3 way=normalize(near);base.rgb=mix(base.rgb,mist.rgb+sunInk*vec3(.3,.22,.12)*pow(max(dot(way,sunWay),0.),6.),f);
#ifdef WIDE
${hung}
float away=length(near),low=clamp((3.9-at.y)/max(.7,eye.y-at.y),0.,1.)*away*smoothstep(.25,.9,at.y);
// Between the weathers a thin mist lies in the hollows. It does not move.
if(low>.3){vec4 w=airs(at.xz,2.);vec2 e=abs(lay(at.xz)-.5);float m=textureLod(wool,at.xz*.021,0.).g,k=(1.-exp(-low*.085*smoothstep(.34,.72,m)))*max(0.,1.-w.x-w.y-w.z-w.w)*(1.-woke)*step(max(e.x,e.y),.49);base.rgb=mix(base.rgb,(above*.62+sunInk*.17)*vec3(.93,1.,1.),k*.8);}
vec4 v=between(way,away);base.rgb=base.rgb*v.a+v.rgb;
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
// One side of it, painted from straight ahead: `s2` is where a dot lies on that side, `along` how far along it is. Returns the colour, and `push` is which way it turns.
const SIDE=`
vec3 side(vec3 o,vec2 s2,float along,float up,float f,float close,vec3 dark,vec3 pale,vec3 moss,out vec3 push){
vec4 A=pick(s2*1.3),B=rub(s2*5.1,f*2.5),C=mix(rub(vec2(s2.x*5.5+B.r*.6,s2.y*11.),f*6.),rub(o.xz*8.,f*5.),smoothstep(.35,.7,up)),E=rub(s2*24.,f*12.),G=rub(s2*83.,f*41.),H=vec4(.5),D=textureLod(wool,o.xz*.05+o.y*.013,0.);
// Right in front of the camera there is a finer grain, a thin crack in every joint, and lichen with a sharp edge.
float here=smoothstep(.014,.003,f);if(here>0.)H=rub(s2*290.,f*145.);
float y=o.y*.82+(D.g-.5)*2.4+(A.r-.5)*.34+(B.r-.5)*.07,i=floor(y),e=i+.7*(lot(i)-.5);if(y<e){i--;e=i+.7*(lot(i)-.5);}else{float g=i+1.+.7*(lot(i+1.)-.5);if(y>g){i++;e=g;}}
float top=i+1.+.7*(lot(i+1.)-.5),t=(y-e)/(top-e),h=(top-e)/.82;along+=(A.g-.5)*.5;
float w=1.+2.6*lot(i*3.+1.),s=along/w+lot(i+7.)*9.,k=floor(s),j=min(s-k,k+1.-s)*w;vec2 id=vec2(k,i);float one=lot(id),two=lot(id+9.);
// Now and then a joint is closed, and two blocks are one.
float nextTo=lot(vec2(s-k<.5?k-.5:k+.5,i));j=nextTo<.35?9.:j;
float gap=min(1.,min(t*h,j*1.4)/(.065+.11*B.g+f)),lip=smoothstep(.17+f,.04,(1.-t)*h)*close;
// Fine beds run across every block, and it is rough to the touch.
vec3 r=mix(dark,pale,.25+.45*one+.3*lot(i*5.+3.))*(.74+.18*A.a+.30*C.g+.16*(B.b-.5)+.20*(E.r-.5)+.26*(G.r-.5)*smoothstep(.03,.006,f));
r*=mix(1.,mix(.38,1.,smoothstep(0.,1.,gap)),close)*mix(.78,1.08,smoothstep(0.,.9,t));r+=r*.45*lip*gap;
r*=(1.+here*(.55*(H.r-.5)-.28*smoothstep(.72,.82,H.g)))*(1.-.6*smoothstep(.034,.010,f)*smoothstep(.022+f,.006,min(t*h,j*1.4)+(E.g-.5)*.022));
r=mix(r,mix(vec3(.76,.77,.64),vec3(.80,.60,.27),step(.62,two))*(.62+.5*G.g+.4*here*(H.b-.5)),.6*close*smoothstep(.655,.675+2.*f,B.a*.5+E.b*.35+G.r*.15+(D.b-.5)*.25)*gap);
push=vec3(one-.5,two*.3-.1,lot(id+3.)-.5)*vec3(.75,.4,.75)+vec3(0.,.5*lip-.3*smoothstep(.3,0.,t)+.5*(C.r-.5),0.)+(E.gba-.5)*.35+(G.gba-.5)*.4*smoothstep(.03,.006,f)+(H.gba-.5)*.45*here;
// Moss lies in patches, most of it on what looks up and along the upper edges, and none in the gaps.
return mix(r,moss*(.62+.38*B.r+.3*E.g+.3*(G.g-.5)+.4*here*(H.r-.5))*mix(.5,1.,gap),smoothstep(.60,.74,D.g*.55+t*.28+up*.34+(A.g-.5)*.4+(E.r-.5)*.16)*smoothstep(.0,.45,up+.25*(D.r-.35)));}
`
export const crag={lib:HASH+SIDE,skin:(dark,pale,moss,size='1.')=>`
if(rock>0.){vec3 o=at/(${size}),dark=${dark},pale=${pale},moss=${moss},push,push2,r;float l1=length(dFdx(near)),l2=length(dFdy(near)),f=2.*pow(min(l1,l2),.6)*pow(max(l1,l2),.4)/(${size}),close=1.-smoothstep(.12,.7,f);
// On top it is painted from above, on a side from that side. Where two sides meet, both are.
// Which side that is, its corners say as well as its soft shape, or there would be streaks where the two do not agree.
vec3 g=normalize(cross(dFdx(near),dFdy(near)));g=normalize(lean+g*sign(dot(g,lean)));
float turn=smoothstep(.36,.64,g.x*g.x/max(dot(g.xz,g.xz),1e-4)+(pick(o.xz*4.+o.y*3.).r-.5)*.16);
if(g.y>.78)r=side(o,o.xz,o.x,g.y,f,close,dark,pale,moss,push);
else{if(turn<1.)r=side(o,o.xy,o.x,g.y,f,close,dark,pale,moss,push);
if(turn>0.){vec3 q=side(o,o.zy,o.z,g.y,f,close,dark,pale,moss,push2);if(turn<1.){r=mix(r,q,turn);push=mix(push,push2,turn);}else{r=q;push=push2;}}}
c=mix(c,r,rock);n=normalize(n+rock*close*push);}
`}
