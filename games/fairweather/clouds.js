// The clouds over the valley. Every weather has a kind of its own, right above it: rain dark and low, snow in white heaps, over the wind torn and quick, over the sun hardly any.
// They are soft, so few dots are enough. They are worked out first, by themselves, once for each picture, and what lies behind them reads what came out: the sky and the mountains.
import {dice} from '../common/land.js'
import {LIB} from './weave.js'
import {X0,Z0,SIZE} from './valley.js'
const {floor,max,sqrt,ceil}=Math

// A block of round heads that press against each other, 32 dots each way. It goes on without a seam on every side. Big heads in one channel, smaller ones in the other.
function heads(){
 const N=32,data=new Uint8Array(N**3*2),rnd=dice(5)
 ;[4,8].forEach((n,c)=>{
  const at=Array.from({length:n**3},()=>[rnd(),rnd(),rnd()]),s=n/N
  for(let z=0,i=c;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++,i+=2){
   const X=x*s,Y=y*s,Z=z*s,a=floor(X),b=floor(Y),d=floor(Z);let best=9
   for(let w=-1;w<2;w++)for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const p=at[((d+w+n)%n*n+(b+v+n)%n)*n+(a+u+n)%n],q=(a+u+p[0]-X)**2+(b+v+p[1]-Y)**2+(d+w+p[2]-Z)**2;if(q<best)best=q}
   data[i]=255*max(0,1-best)
  }
 })
 return data
}
const EDGE='#version 300 es\nout vec2 q;void main(){q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(q,0.,1.);}'
// `heap` says for a point in the air how thick the cloud is there, and what colour. `n` are the heads, and those a little nearer to the sun tell which side of them is lit.
const FILL=`#version 300 es
precision highp float;precision highp sampler3D;
in vec2 q;out vec4 result;uniform vec3 eye,ahead,right,up,above,sunInk,sunWay;uniform float time;uniform sampler3D block;
${LIB}
vec2 heads(vec3 p){vec2 a=texture(block,p*.0156).rg,b=texture(block,p*.0531+.3).rg;return vec2(a.r*.6+a.g*.4,(a.r*.5+a.g*.27+b.r*.15+b.g*.08-.42)*1.9);}
float lit(vec3 p,float a){vec2 b=texture(block,(p+sunWay*4.5)*.0156).rg;return a-(b.r*.6+b.g*.4);}
vec4 heap(vec3 p){
vec2 o0=texture(block,p*vec3(.021,.03,.021)).rg-.7;vec4 w=airs(p.xz+vec2(o0.x+o0.y*.5,o0.y-o0.x*.4)*22.,3.2);float all=0.;vec3 c=vec3(0.);
if(w.x>.02&&p.y<36.){float h=(p.y-16.)/19.;vec3 o=p+vec3(time*.25,0.,time*.12);vec2 n=heads(o);float top=.30+.70*airs(p.xz,5.).x,d=clamp((n.y-1.+(1.5-.5*w.w-.42*bow)*w.x*smoothstep(-.02,.09,h+.09*(n.x-.6))*smoothstep(top,top*.35,h))*3.4,0.,1.);
if(d>0.){float l=clamp(.42+lit(o,n.x)*2.1+(h-.45)*.9,0.,1.);c+=d*mix(vec3(.10,.13,.17)+.09*n.y+bow*vec3(.22,.21,.22),mix(vec3(.24,.30,.36)+bow*.2,vec3(1.0,.96,.90),l*l),smoothstep(.04,.62,h));all+=d;}}
if(w.y>.02&&p.y>30.){float h=(p.y-31.)/15.;vec3 o=p*vec3(1.,1.1,1.)+vec3(time*.2+20.,0.,9.);vec2 n=heads(o);float d=clamp((n.y-1.+.86*w.y*smoothstep(0.,.16,h)*smoothstep(1.,.35,h))*4.,0.,1.);
if(d>0.){float l=clamp(.5+lit(o,n.x)*2.2+(h-.45)*.7,0.,1.);c+=d*mix(vec3(.50,.58,.70),vec3(1.08,1.05,1.0),l);all+=d;}}
if(w.z>.02&&p.y>28.){float h=(p.y-29.)/10.;vec2 r=p.xz-gale.xy*time*3.4;vec3 o=vec3(dot(r,gale.xy)*.36,p.y*1.3+dot(r,gale.xy)*.12,dot(r,vec2(-gale.y,gale.x)));vec2 n=heads(o);float d=clamp((n.y-1.+.80*w.z*smoothstep(0.,.3,h)*smoothstep(1.,.5,h))*3.,0.,1.);
if(d>0.){float l=clamp(.55+lit(o,n.x)*1.7+(h-.5)*.6,0.,1.);c+=d*mix(vec3(.44,.54,.67),vec3(1.2,1.14,1.04),l);all+=d;}}
if(w.w>.02&&p.y>32.){float h=(p.y-33.)/7.;vec3 o=p+vec3(40.+time*.3,0.,0.);vec2 n=heads(o);float d=clamp((n.y-1.+.52*w.w*smoothstep(0.,.3,h)*smoothstep(1.,.4,h))*3.,0.,1.);
if(d>0.){float l=clamp(.6+lit(o,n.x)*1.6,0.,1.);c+=d*mix(mix(vec3(.74,.70,.70),vec3(1.3,1.14,.92),l),mix(vec3(.62,.42,.50),vec3(1.5,.74,.42),l),dusk);all+=d;}}
return all>0.?vec4(c/all,min(1.,all)):vec4(0.);}
void main(){
vec3 way=normalize(ahead+right*q.x+up*q.y),lo=(vec3(${X0-4}.,16.,${Z0-4}.)-eye)/way,hi=(vec3(${X0+SIZE+4}.,46.,${Z0+SIZE+4}.)-eye)/way,m=min(lo,hi),M=max(lo,hi);
float t0=max(max(m.x,m.y),max(m.z,0.)),t1=min(min(M.x,M.y),M.z);if(t1<=t0){result=vec4(0.,0.,0.,1.);return;}
float n=clamp(ceil((t1-t0)*.36),8.,46.),s=(t1-t0)/n,t=t0+s*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),keep=1.;vec3 c=vec3(0.);
for(int i=0;i<46;i++){if(float(i)>=n||keep<.02)break;vec4 h=heap(eye+way*t);if(h.a>0.){float k=1.-exp(-h.a*s*.42);c+=keep*k*h.rgb;keep*=1.-k;}t+=s;}
result=vec4(sqrt(c*(above*.85+sunInk*.42)*.5),keep);}`
// For whoever lies behind the clouds: their colour, and how much of what is behind gets through.
export const VAULT=`
uniform sampler2D vault;uniform vec2 full;
vec4 clouds(){vec2 q=gl_FragCoord.xy/full,h=.6/vec2(textureSize(vault,0));vec4 k=.25*(texture(vault,q+h)+texture(vault,q-h)+texture(vault,q+vec2(h.x,-h.y))+texture(vault,q+vec2(-h.x,h.y)));return vec4(k.rgb*k.rgb*2.,k.a);}
`
// Paints them whenever a picture is made in which `seen()` is true.
export function vault({renderer,scene,hemi,sun},seen){
 const sheet={data:true,version:0},data=heads(),{common}=renderer;let pass,block,frame,size='',made
 common.full=[1,1];renderer.sheets.vault=sheet
 const set=(gl,kind,how)=>{for(const [n,v] of [['MIN_FILTER',gl.LINEAR],['MAG_FILTER',gl.LINEAR],['WRAP_S',how],['WRAP_T',how],['WRAP_R',how]])if(n!=='WRAP_R'||kind===gl.TEXTURE_3D)gl.texParameteri(kind,gl['TEXTURE_'+n],v)}
 // Everything is made anew when a phone has taken the drawing away in the meantime. In a room nothing is painted, but the renderer lays out this sheet with all the others,
 // so whether the sheet is there says nothing about the rest.
 function begin(gl){
  const id=gl.createProgram();pass={id,at:null,halves:[[gl.VERTEX_SHADER,EDGE],[gl.FRAGMENT_SHADER,FILL]].map(([type,text])=>{const s=gl.createShader(type);gl.shaderSource(s,text);gl.compileShader(s);gl.attachShader(id,s);return s})};gl.linkProgram(id)
  gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_3D,block=gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage3D(gl.TEXTURE_3D,0,gl.RG8,32,32,32,0,gl.RG,gl.UNSIGNED_BYTE,data);set(gl,gl.TEXTURE_3D,gl.REPEAT)
  sheet.gpu={life:renderer.life,id:gl.createTexture(),version:0};gl.bindTexture(gl.TEXTURE_2D,sheet.gpu.id);set(gl,gl.TEXTURE_2D,gl.CLAMP_TO_EDGE);size='';frame=gl.createFramebuffer()
 }
 const was=scene.onBeforeRender
 scene.onBeforeRender=(...all)=>{
  was.apply(scene,all);if(!seen())return
  const {gl}=renderer,cam=all[2],{width:w,height:h}=renderer.domElement,k=max(3,sqrt(w*h/110000)),W=ceil(w/k),H=ceil(h/k),e=cam.matrixWorld.elements,p=cam.projectionMatrix.elements
  if(made!==renderer.life){made=renderer.life;begin(gl)}
  common.full=[w,h];Object.values(renderer.sheets).forEach((t,i)=>renderer.bind(t,3+i))
  gl.activeTexture(gl.TEXTURE15)
  if(size!==W+'x'+H){size=W+'x'+H;gl.bindTexture(gl.TEXTURE_2D,sheet.gpu.id);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,frame);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,sheet.gpu.id,0)}
  gl.bindTexture(gl.TEXTURE_2D,null);gl.bindTexture(gl.TEXTURE_3D,block);gl.bindFramebuffer(gl.FRAMEBUFFER,frame);gl.viewport(0,0,W,H)
  renderer.put('test',false,g=>g.disable(g.DEPTH_TEST));renderer.put('write',false,g=>g.depthMask(false));renderer.put('mix',0,g=>g.disable(g.BLEND));renderer.put('cull',false,g=>g.disable(g.CULL_FACE));renderer.put('soft',false,g=>g.disable(g.SAMPLE_ALPHA_TO_COVERAGE))
  renderer.share(pass,cam.projectionMatrix);const u=pass.at,ink=(at,c,n)=>gl.uniform3f(at,c.r*n/Math.PI,c.g*n/Math.PI,c.b*n/Math.PI),axis=(at,i,f)=>gl.uniform3f(at,e[i]*f,e[i+1]*f,e[i+2]*f)
  gl.uniform1i(u.block,15);axis(u.eye,12,1);axis(u.ahead,8,-1);axis(u.right,0,1/p[0]);axis(u.up,4,1/p[5]);ink(u.above,hemi.color,hemi.intensity);ink(u.sunInk,sun.color,sun.intensity);gl.uniform3f(u.sunWay,sun.way.x,sun.way.y,sun.way.z)
  gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindFramebuffer(gl.FRAMEBUFFER,null)
 }
}
