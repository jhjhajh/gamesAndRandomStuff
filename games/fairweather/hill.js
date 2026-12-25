// The snow hill and the tea hut. This file holds words, scenery and how things move. The answers live in hill-rules.js.
import {spots as S,heaps,runs,RAIN,SNOW,WIND,SUN} from './valley.js'
import {tracks,guest,star,bench,under,places,nights,firs,roll,after as pushed,frost} from './hill-rules.js'
import {stander,grazer,finch} from '../common/acting.js'
import {talker} from '../common/props.js'
import {tone as shade,joinery} from '../common/joinery.js'
import {habits,climber,bounder,digger} from './folk.js'

const HILL=4,HUT=5,rules={tracks,guest,star,bench}
const {PI:pi,sin,cos,min,max,abs,hypot,atan2,floor,sqrt,round}=Math,tau=pi*2
const count=(n,f)=>Array.from({length:n},(_,i)=>f(i)),both=f=>{f(-1);f(1)},clamp=(v,a=0,b=1)=>min(b,max(a,v)),mix=(a,b,t)=>a+(b-a)*t,soft=t=>{t=clamp(t);return t*t*(3-2*t)},span=(t,a,b)=>clamp((t-a)/(b-a))

export const ids=['tracks','guest','star','bench']
export const after={tracks:['fine'],guest:['tracks'],star:['guest'],bench:['star']}
export const afield=['bench'],takes={tracks:[SNOW,WIND],guest:[SNOW],bench:[SNOW,WIND,SUN]}
export const rooms=[
 {name:'The snow hill',needs:'fine',exits:[HUT],arrive:[
  ['The snow hill','<p>The snow begins at a line, as if somebody had drawn it.</p><p>Every tree has a scarf on. So has the signpost, and a sheep.</p><p><i>“I had a lot of wool,” says the man on the step of the hut. “And then I had a lot of time.”</i></p>','Look around',{look:'yard'}]
 ]},
 {name:'The tea hut',needs:'tracks',exits:[HILL],size:[6.4,5.6,3],paper:'board',wall:0xa98f8c,panel:0x7d6a78,trim:0xe6d9e4,floor:0x9a6a48,ceiling:0xb79a8a,beams:0x5d4038,arrive:[
  ['The tea hut','<p>It is warm in here. The teapot has a jumper on, and so has the axe.</p><p><i>“Excuse us,” says Bruno to the table, and pushes the wool to one side.</i></p>','Look around']
 ]}
]
export const roads=[]
export const locations={tracks:HILL,guest:HILL,star:HUT,bench:HILL}
export const foundAt={inch:HILL,frost:HUT,view:HUT,brunoDiary:HUT,bruno:HUT}
export const quests={tracks:'Find out who has the key',guest:'Build Bruno a guest',star:'Cut the star that hung there',bench:'Find the bench and get it to the table'}
export const links={tracks:['inch'],guest:[],star:['frost'],bench:['view']}
export const legible={tracks:'inch',star:'frost'}
export const said=['inch']

// ── The view from the bench ────────────────────────────────────────
// It is painted from the real places, as they stand when one looks from the first heap. The same outlines go on the canvas in the hut and into the notebook.
// How far something lies to the right, and how high, both in degrees.
const eye=[heaps[0][0],heaps[0][1],heaps[0][2]+1.3],sight=([x,z],y)=>{const u=x-eye[0],v=z-eye[1];return [atan2(v,u)*180/pi,atan2(y-eye[2],hypot(u,v))*180/pi]}
const strokes=(()=>{
 const n=v=>+v.toFixed(1),X=a=>n((a+12)/.3),Y=e=>n((16-e)/.3),spot=(p,y)=>{const [a,e]=sight(p,y);return [X(a),Y(e)]},rect=(x,y,w,h)=>'M'+n(x)+' '+n(y)+'h'+w+'v'+n(h)+'h'+-w+'Z'
 const [x,top]=spot(S.chimney,S.chimney[2]),[,foot]=spot(S.house,S.house[2]),[a,b]=spot(S.needle,S.needle[2]),[t]=spot(S.fir,14)
 return [
  ['#c9deea','M0 0H200V100H0Z'],['#f3f7fa','M60 22q6-9 16-6q8-9 18-1q12-2 14 7Z M128 12q8-7 15-2q10-2 11 5h-28Z'],['#5f9bae',rect(0,Y(-.6),200,14)],['#8c9c74','M0 '+Y(-2)+'q14-6 26-5t22 8t30 14H0Z'],
  ['#e0bd74','M118 72q24-16 44-15t38 3v20H118Z'],['#6f6878','M'+(a-3.4)+' '+(b+13)+'l1.400-13h4l2 13Z'],['#cf3f38','M'+(a+1)+' '+(b-8)+'l2.600 3.600l-2.600 4l-2.600-4Z'],['#a5ba82','M0 72q50-9 98-3t102-4v35H0Z'],['#8aa56c','M'+(x-34)+' '+(foot+3)+'q34-13 68 0v12h-68Z'],
  ['#8f5f45',rect(x-11,top+9,22,foot-top-8)],['#54404f','M'+(x-15)+' '+(top+10)+'l12-8.500h6l12 8.500Z'],['#e9d9c0',rect(x-7,top+14,4,6)+rect(x+3,top+14,4,6)],['#9a4a3a',rect(x-2.5,top,5,4)],
  ['#fff',rect(x-.7,top-5,1.4,5)],['#cf3f38',rect(x-.7,top-4,1.4,1.2)+rect(x-.7,top-1.6,1.4,1.2)],['#d99a54','M'+(x-3.4)+' '+(top-10)+'h6.800l-3.400 7Z'],['#f3b9c0','M'+(x-4)+' '+(top-10)+'a4 4.600 0 0 1 8 0Z'],['#fff4de','M'+(x-2.8)+' '+(top-13)+'a2.800 3.400 0 0 1 5.600 0Z'],
  ['#e8eef6','M0 86q52-13 104-3t96 2v15H0Z'],['#c3d2e6','M0 94q60-9 120-1t80 0v7H0Z'],
  ['#5d4238','M'+(t-4)+' 96q1-16-2-26q-2-12 5-22q5-10 1-26l-3-22h8l4 22q3 18-2 28q-5 9-2 20q3 12 2 27Z'],['#2c5a4a','M0 0h'+n(t+34)+'q-8 12-20 12q2 8-13 12q-5 8-18 7q-9 6-'+n(t-17)+' 5Z'],['#e8f0f5','M0 2h'+n(t+26)+'q-14 7-30 7q-14 7-'+n(t-4)+' 6Z'],['#c8402c','M'+(t-6)+' 62q6 3 12 0v6q-6 3-12 0Z M'+(t-1)+' 66l5 11l3.500-1.500l-4-11Z']
 ]
})()
const painting='<svg viewBox="0 0 200 100" style="display:block;margin:0 auto 8px;width:min(100%,260px);height:auto;stroke:none;border:4px solid #7a5238" role="img" aria-label="A view over the valley. A house with an ice cream on its chimney, and a rock to the right of a crooked fir.">'+strokes.map(([c,d])=>'<path fill="'+c+'" d="'+d+'"/>').join('')+'</svg>'

// ── Words ──────────────────────────────────────────────────────────
const him=talker()
const days=[['Sunday','The roof dripped. I sat outside in my shirt.'],['Monday','All wet. The sheep looks thinner.'],['Tuesday','<i>Frozen together.</i>'],['Wednesday','Swept the step. Swept the step.'],['Thursday','<i>Empty. Something has been rubbed out here.</i>']]
export const clues={
 inch:['What Bruno says','“It snows an inch every night. So what’s under today is yesterday.”<br><br>“Things don’t stay put up here. Whoever comes by first takes it along as far as they’re going, and then they’ve had enough of it.”'],
 frost:['The frost on the window','A paper star used to hang here with a lamp behind it, so that people found the way up in the dark. It fell to bits. The frost on the middle pane has kept its shape.'],
 view:['The view from the bench',painting+'Bruno painted it. The big ice cream over the cove stands right on the chimney of the Weather House, as if the house had bought one. The Needle is just to the right of a crooked fir.'],
 brunoDiary:['Bruno’s diary','<div class="table">'+days.map(([a,b])=>'<div class="row"><b>'+a+'</b><span style="text-align:right">'+b+'</span></div>').join('')+'</div>'],
 bruno:['A form from the hill','“Snow on Saturday. It is the sledge race, if anybody comes.”<br><br>“Sun on one day and no more. One is enough to find things. With two there is no race.”'],
 host:['Bruno',D=>him(...D.signal&&!D.reply?['“It takes a while with mittens on,” says Bruno, and looks up at his flags.']
  :D.bench?['“It’s down there now,” says Bruno. “I can see it from here.”','“I’ve started on a small one,” says Bruno. “It has ears.”']
  :D.star?['“There was a bench,” says Bruno. “It was for the picnic. You could see everything from it.”','“I painted it,” says Bruno. “So that I’d know.”']
  :D.guest?['“A star used to hang there,” says Bruno. “It fell to bits. The frost has kept it.”','“I’ve been careful with that window,” says Bruno. “I breathe the other way.”']
  :['“There used to be guests,” says Bruno.','“It’s a nice step,” says Bruno. “I know it very well now.”'])]
}
export const names={tracks:'The clearing',guest:'The lawn',star:'Paper and scissors',bench:'A heap of snow','bench/tile0':(D,pieces)=>pieces.bench?.[0]?'The bench':'A heap of snow',inch:'Bruno',host:'Bruno',frost:'The window',view:'A painting',brunoDiary:'Bruno’s diary',bruno:'Bruno’s form',well:'Small cloud',goat:'Small cloud'}
export const motifs={
 tracks:'M24 24q9 0 11 9t-11 7q-13 2-11-7t11-9ZM12 24a3 4 0 1 0 .1 0ZM19 14a3 4 0 1 0 .1 0ZM29 14a3 4 0 1 0 .1 0ZM36 24a3 4 0 1 0 .1 0Z',guest:'M24 25a10 9 0 1 0 .1 0ZM24 12a7 7 0 1 0 .1 0ZM16 13H32M19 13V5H29V13',star:'M24 4V44M4 24H44M10 10L38 38M38 10L10 38',
 inch:'M10 32Q12 12 24 12T38 32ZM10 32H38V38H10ZM24 12a3 3 0 1 0-.1 0',frost:'M8 8H40V40H8ZM24 8V40M8 24H40',view:'M6 10H42V38H6ZM10 34L20 20L28 30L33 25L38 34',brunoDiary:'M10 8H36V40H10ZM16 8V40M21 16H31M21 23H31',bruno:'M12 6H36V42H12ZM17 15H31M17 22H31M17 29H26'
}
motifs.host=motifs.inch
export const games={
 tracks:['Three nights of snow','<i>“I’m not digging up the whole hill,” says Bruno. “Show me the way it went.”</i><br><br>The key hung on the post. Put a peg where it lay after each night, the oldest first. The wind takes last night’s snow off, and snow puts it back.',null,null,null,'The key went from the post to the stile, then to the sledge, then to the stump. It was in a boot.'],
 guest:['Somebody for tea','<i>“There used to be guests,” says Bruno.</i><br><br>Push a ball from square to square. There has to be room to stand behind it. Good snow makes it a size bigger. He would like a big one below, a middle one on that and a small one on top. Snow on the lawn, and all is as it was.',null,null,null,'A guest in three pieces, with a scarf. It does not say much.'],
 star:['The star in the window','The paper is folded four times. Tap where the scissors should go, and then unfold it. Another sheet costs nothing.','New sheet',null,null,'It hangs in the window with the lamp behind it. One can see it from the whole valley.'],
 bench:['The bench','Five heaps of snow, and one of them has a bench in it. It belongs at the table in the meadow.',null,null,null,'It stands at the table in the meadow now.']
}
export const tips={
 tracks:['It went from the post three nights ago. That night lies two layers down. The wind takes off one at a time.','Where two of them set out from the same place, look whose prints lie on top. The other one was there first.','The stile, the sledge, the stump.'],
 guest:['One ball has to stay small. One gets one patch, and one gets two.','The small one must never cross a patch. Work out first which ball can reach two of them and still come out of the corner.','The one in the middle first: right, left, left, down, down, right, left, left. Then the one on the left: down three times. Then the last one: down, and left three times.'],
 star:['The frost on the middle pane has kept the shape of the old star.','Every cut comes out eight times. On the long edge it lands in the arms, on the other edge between them.','Long edge: the first and the last. Other edge: the middle one. The rim slanting. Leave the point.'],
 bench:['The painting in the hut is the view from the bench. From the right heap the big ice cream stands exactly on the chimney of the Weather House.','Stand at a heap and look at the Weather House. As long as the ice cream is to the left of the chimney, the bench is further to the right.','The heap furthest to the west, by the crooked fir. Sun first, then wind.']
}
export const whys={
 tracks:'The lower prints were there first: the magpie at the post, the goat at the stile, the badger at the sledge.',
 star:'Every cut came out eight times. On the long fold it landed in the arms, on the other one between them.'
}
export const waits={guest:'Three small balls of snow. Somebody has made a start.',star:'Paper, scissors and a lamp. Bruno would like to see to his guest first.'}
export const remarks={
 tracks:['“I know the magpie,” says Mica. “It never signs for anything.”','“Four sets of feet and no address,” says Mica.'],
 guest:['“Something that only stands about,” says Mica. “We have one of those at the post office.”','“I would push,” says Mica. “I have no hands.”'],
 star:['“I fold things,” says Mica. “I do not cut them. That is an offence.”'],
 bench:['“I would sit down for a minute,” says Mica. “If there were something to sit on.”','“A picture is a kind of address,” says Mica.']
}
export const scenes={
 tracks:[['The other boot','<p>The key is in a boot, frozen in like a bone in a stew.</p><p><i>“So that’s where that went,” says Bruno. He says it to the boot.</i></p>','Go inside',{to:HUT,look:'boot',stay:'Stay out here'}]],
 guest:[['Company','<p>Bruno ties a scarf round it and puts a cup of tea down in front of it.</p><p><i>“It doesn’t say much,” he says after a while. “Nor do I. It’s going very well.”</i></p>','Leave them to it',{look:'company'}]],
 star:[['Eight arms','<p>Bruno hangs it in the window and puts the lamp behind it. Light goes out over the snow and down the hill.</p>','Look out',{to:HILL,film:'arm',look:'lit'}],
  ['Eight arms','<p>Far below in the garden somebody lifts an umbrella.</p><p><i>“That’s Tilda,” says Bruno. “I’d know that arm.”</i></p>','Go back in',{to:HUT,look:'arm'}],
  ['The scarf','<p>He looks at the yellow umbrella for a long time. Then he puts his knitting down. The wool rolls under the stove, and nobody goes after it.</p><p><i>“You asked me for a scarf,” he says. “You said the longest one there is. I didn’t like to stop.”</i></p>','Sit with him',{look:'stove'}],
  ['Noon','<p><i>“The first flakes came at noon that day. In March, that’s not nothing. But I thought, I won’t make a fuss.”</i></p><p>He has a form as well. It is stuck to the window, and he breathes on it until it comes off.</p>','Read it',{to:'bruno',look:'stove',stay:'Not now'}]],
 bench:[['The bench','<p>It stops at the table by itself, as if it had been told.</p><p><i>“That’s it,” says Bruno from the top of the hill.</i> You can hear him quite well.</p>','Get off',{to:9,look:'arrived'}]]
}
export const fresh=Object.fromEntries(ids.map(id=>[id,()=>rules[id].start()]))
export const strays={
 well:[HILL,SUN,'It comes up as steam and has to think for a moment about what it was.'],
 goat:[HILL,SNOW,'The goat shakes itself, and something small lets go of its horns.']
}
export const pours={
 host:['“That’s new,” says Bruno, and looks up.','“Thank you,” says Bruno. “I have some.”','He holds on to the needles. The scarf holds on to him.','A drop falls from his beard. He waits for the next one.'],
 brunoDiary:['The ice takes it and keeps it.','It was shut already.','Wednesday turns over and turns back. Tuesday stays where it is.','It drips, and stops. That is a very old Tuesday.'],
 frost:['It freezes on the way down. The star stays where it is.','Another layer of ferns, all round the star.','The pane rattles. “Careful,” says Bruno to the window.','One corner drips. Bruno holds his mitten in front of it.'],
 star:['The paper goes soft. There is another sheet.','It could be a snowflake now and save itself the trouble.','It opens a little and thinks better of it.','It curls at the corners.']
}
pours.inch=pours.host

// ── Building ───────────────────────────────────────────────────────
// The eight places as they stand round the clearing, clockwise from the far left. No two trails of one night cross that way.
const ring=['stile','post','stump','woodpile','sledge','well','trough','signpost'],LEAN=.22,INCH=.24
const where=places.map(n=>{const a=ring.indexOf(n)*pi/4-pi/8;return [4*sin(a),-4.3*cos(a)+(cos(a)<-.5?.45:0)]})
const WIDE=9.8,LONG=10.2,MID=-.25,SQUARE=1.15,onLawn=i=>[(i%5-2)*SQUARE,(floor(i/5)-2)*SQUARE]
// ── The star ───────────────────────────────────────────────────────
// One sixteenth of the paper: its point is in the middle of the star, one edge runs up the middle of an arm and the other one between two arms.
// `on` says which of the eight places are cut. Each hole is only half there, and its other half is on the next layer.
const NOTCH=pi/8,holes={a:[.27,.51,.76],b:[.25,.4,.55]},polar=(r,off,edge)=>{const [x,y]=edge?[r*sin(NOTCH)-off*cos(NOTCH),r*cos(NOTCH)+off*sin(NOTCH)]:[off,r];return [x,y]}
const notch=(edge,i)=>{const r=holes[edge?'b':'a'][i],d=edge?.055:.085;return [polar(r-d,0,edge),polar(r,edge?.05:.062,edge),polar(r+d,0,edge)]}
const wedge=on=>[...on[0]?[polar(.12,0),polar(.12,0,1)]:[[0,0]],...[0,1,2].flatMap(i=>on[4+i]?notch(1,i):[]),...on[7]?[polar(.62,0,1),polar(1,0)]:[1,.66,.33,0].map(t=>[.97*sin(NOTCH*t),.97*cos(NOTCH*t)]),...[2,1,0].flatMap(i=>on[1+i]?notch(0,i).reverse():[])]
// Draws the paper as far as it has been opened: `n` layers of sixteen. The last pair is still on its way, `t` says how far.
function unfolded(c,r,on,n,color,t=1){
 const p=new Path2D('M'+wedge(on).map(([x,y])=>(x*r).toFixed(3)+' '+(-y*r).toFixed(3)).join('L')+'Z')
 for(let i=0;i<n;i++){c.save();c.rotate((i+i%2)*NOTCH);c.scale(i%2?-1:1,1);if(t<1&&i>n-3){const a=i%2?NOTCH:0;c.rotate(a);c.scale(max(.05,t),1);c.rotate(-a)}c.fillStyle=color;c.strokeStyle=color;c.lineWidth=r*.006;c.lineJoin='round';c.fill(p);c.stroke(p);c.restore()}
}
const yarn=[0xb94024,0xf2bf4e,0x2c7276,0xffedbe,0x7a5a96,0xe27f3c,0x6b9350,0x3f70a4]
export function build(k){
 const {T,group,mesh,box,cyl,disk,ball,rod,wisp,art,parts,can,c:C,world,plants,hoop,facets}=k,[out,room]=k.zones,{put,ground}=world,V=T.Vector3
 const WHITE=0xeef2f8,plank=0x8f6f62,trim=0xcdbbd6,ink=c=>{const q=new T.Color(c);return 'vec3('+[q.r,q.g,q.b].map(v=>v.toFixed(3))+')'},own=o=>{o.userData.own=true;return o},ghost=(p,...at)=>{const m=box(p,WHITE,...at);m.layers.set(1);return m}

 // A surface of `nx` by `ny` squares. `f` says where a point of it lies, and where on the picture if that is not simply how far along it is.
 const sheet=(nx,ny,f,round=0)=>{const p=[],uv=[],index=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const [x,y,z,s=i/nx,t=j/ny]=f(i/nx,j/ny);p.push(x,y,z);uv.push(s,t)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;index.push(a,b,a+1,a+1,b,b+1)}const g=new T.BufferGeometry(p,uv,index,[[0,nx,ny,round]]);const m=g.computeVertexNormals();if(round)for(let i=0;i<=nx;i++)m.set([0,1,0],i*3);g.setAttribute('normal',new T.Float32BufferAttribute(m,3));return g}
 // How much higher or lower the ground is beside a thing than under it.
 const slope3=(g,x,z)=>{const p=g.localToWorld(new V(x,0,z));return ground(p.x,p.z)-g.getWorldPosition(new V).y}

 // ── Wool ──
 // One ball after the other, always in the same order. It is a rule of his. `kind` is the ball a thing begins with, and from 8 on it has plain stripes.
 // Every stitch is a V, drawn by the shader. Whatever is knitted in one place is one shape.
 const woolly=new T.MeshLambertMaterial({side:T.DoubleSide})
 woolly.look={name:'yarn',lib:`const vec3 yarn[8]=vec3[8](${yarn.map(ink)});
const uvec2 motif[5]=uvec2[5](uvec2(472516608u,136977535u),uvec2(1042024448u,3571583u),uvec2(296371200u,1157700u),uvec2(1048512512u,136068636u),uvec2(2228360u,2228360u));`,skin:`
{if(!gl_FrontFacing)n=-n;float kind=floor(st.x/256.);vec2 q=vec2(st.x-kind*256.,st.y);float f=abs(fract(q.x)-.5),y=q.y+f*1.2,far=smoothstep(.3,.95,max(fwidth(q.x),fwidth(q.y))),turn=fract(y)*2.-1.;
int row=int(floor(y)),band=row>>3,k=int(kind),a=(band*3+k)&7,m=(band+k)%5,i=(row&7)*8+(int(floor(q.x))&7);vec3 c=yarn[a];
if(k<8){bool on=((i<32?motif[m].x>>uint(i):motif[m].y>>uint(i-32))&1u)==1u;c=mix(c,yarn[a==3?0:3],mix(on?1.:0.,.3,far));}
float leg=1.-pow(abs(f*4.-1.),2.),h=leg*sqrt(max(0.,1.-turn*turn));base.rgb=c*mix(.4+.72*h,.86,far);}`}
 // It is only put together after everything else has been merged, because it has a surface of its own.
 const knits=[],skein=(zone,{late,skin=woolly}={})=>{
  const p=[],uv=[],index=[],sheets=[],v=new V;zone.updateWorldMatrix(true,false);const home=zone.matrixWorld.clone().invert()
  // A strip of `nx` by `ny` squares, `s` stitches wide and `t` rows high. `f` says where a point of it lies in the thing `o`.
  const knit=(o,nx,ny,s,t,kind,f,round=0)=>{
   const from=p.length/3;o.updateWorldMatrix(true,false)
   for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){v.set(...f(i/nx,j/ny)).applyMatrix4(o.matrixWorld).applyMatrix4(home);p.push(v.x,v.y,v.z);uv.push(i/nx*s+256*kind+.01,j/ny*t+.01)}
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=from+j*(nx+1)+i,b=a+nx+1;index.push(a,a+1,b,a+1,b+1,b)}
   sheets.push([from,nx,ny,round])
  }
  const about=r=>round(tau*r/.075),up=h=>max(3,round(h/.062))
  const s={
   knit,
   // Round something: from height `y` on `h` high. `r` can depend on how far up it is.
   wrap(o,y,h,r,kind=0,x=0,z=0,n=14){const at=typeof r==='function'?r:()=>r;knit(o,n,5,about(at(.5)),up(h),kind,(u,v)=>{const a=u*tau,q=at(v)+.05*sqrt(4*v*(1-v)+.02);return [x+q*sin(a),y+h*v+.03*sin(a*2+kind),z+q*cos(a)]},1)},
   // An end that hangs down from a point, on the side `a`.
   tail(o,x,y,z,a,l,w=.2,kind=0){knit(o,2,4,round(w/.075),up(l),kind,(u,v)=>{const s=(u-.5)*w,d=.05+.05*sin(v*4);return [x+s*cos(a)+d*sin(a),y-l*(1-v),z-s*sin(a)+d*cos(a)]})},
   // A hat with a rolled brim, `h` high.
   cap(o,y,h,r,kind=0,x=0,z=0){const line=[[1.02,0],[1.13,.07],[1.13,.2],[1,.27],[.98,.45],[.86,.7],[.58,.9],[.2,1],[0,1.01]];knit(o,14,8,about(r),up(h+r),kind,(u,v)=>{const [q,t]=line[round(v*8)],a=u*tau;return [x+q*r*sin(a),y+h*t,z+q*r*cos(a)]},1);ball(o,yarn[(kind+3)%8],x,y+h*1.06,z,r*.34)},
   done(){if(!p.length)return;const m=mesh(zone,new T.BufferGeometry(p,uv,index,sheets),0xffffff,0,0,0);m.geometry.setAttribute('normal',new T.Float32BufferAttribute(m.geometry.computeVertexNormals(),3));m.material=skin;m.layers.enable(1);m.raycast=()=>{};if(late)m.userData.late=late;return m}
  };knits.push(s.done);return s
 }
 const wool=skein(out),laid=new T.MeshLambertMaterial({side:T.DoubleSide}),trail=skein(out,{skin:laid});laid.look={...woolly.look,name:'laid',bare:true}
 // What has to be read stays free of snow.
 const plain=map=>{const m=new T.MeshLambertMaterial({map,transparent:true});m.look={name:'plain',bare:true};return m}

 // ── Snow that keeps what has been trodden into it ──
 // `map` holds the heights: grey is level, darker lies deeper. `heights` says how to read it. The light comes in low, so every dent has a bright side and a dark one.
 // The rows of a drawing run down and those of a texture up, so it is read upside down. Otherwise the goat sets out where it should arrive.
 const trodden=(name,map,w,l,turn,{lib='',bend='',heights='return texture(m,vec2(q.x,1.-q.y)).r;',skin=''})=>{
  const m=new T.MeshLambertMaterial({map});m.look={name,bare:true,lib:lib+`\nfloat H(sampler2D m,vec2 q){${heights}}`,bend,skin:`
{vec2 px=vec2(${(.018/w).toFixed(6)},${(.018/l).toFixed(6)});vec3 ax=vec3(${cos(turn).toFixed(4)},0.,${(-sin(turn)).toFixed(4)}),az=vec3(${sin(turn).toFixed(4)},0.,${cos(turn).toFixed(4)});float flat_=smoothstep(.6,.9,n.y),h=H(map,st),gx=H(map,st+vec2(px.x,0.))-H(map,st-vec2(px.x,0.)),gz=H(map,st+vec2(0.,px.y))-H(map,st-vec2(0.,px.y)),o=0.;
vec2 s=vec2(dot(sunWay,ax)/${w.toFixed(2)},dot(sunWay,az)/${l.toFixed(2)});for(int i=1;i<6;i++)o=max(o,(H(map,st+s*float(i)*.03)-h)*2.6-float(i)*.13);
n=normalize(n-flat_*2.1*(gx*ax+gz*az)+vec3(texture(wool,at.xz*.31).r-.5,0.,texture(wool,at.zx*.27).r-.5)*.16);gleam*=1.-flat_*.8*clamp(o,0.,1.);
base.rgb=vec3(.95,.97,1.)*mix(vec3(1.),vec3(.44,.57,.88),flat_*clamp((.47-h)*2.6,0.,1.));extra+=above*dim*vec3(.08,.06,.015);
${skin}
#ifdef WIDE
base.rgb=mix(base.rgb,vec3(.42,.56,.26),W4.w*.85);base.rgb*=1.-.25*W4.x;
#endif
}`};return m
 }
 const canvas=(w,h,f)=>{const el=document.createElement('canvas');el.width=w;el.height=h;const c=el.getContext('2d',{willReadFrequently:true});f(c);return [el,c]}

 // ── The clearing ──
 const glade=put(out,S.clearing[0],S.clearing[1],LEAN),spots8=where.map(([x,z],i)=>parts(glade,'tracks',i,x,0,z))
 // The four kinds of feet, each in a square of one by one, pointing up.
 const feet={
  goat:'M-.04 .4C-.36 .5-.42-.04-.13-.48C-.02-.2-.03 .1-.04 .4ZM.04 .4C.36 .5 .42-.04 .13-.48C.02-.2 .03 .1 .04 .4Z',
  hare:'M-.2-.5c.17 0 .17 .52 0 .52s-.17-.52 0-.52ZM.2-.5c.17 0 .17 .52 0 .52s-.17-.52 0-.52ZM.06 .12c.12 0 .12 .2 0 .2s-.12-.2 0-.2ZM-.06 .32c.12 0 .12 .2 0 .2s-.12-.2 0-.2Z',
  magpie:'M-.05 .5L-.05 .04L-.4-.24L-.33-.33L-.05-.11L-.05-.5H.05L.05-.11L.33-.33L.4-.24L.05 .04L.05 .5Z',
  badger:'M-.31 .22q0-.27 .31-.27t.31 .27q0 .22-.31 .22t-.31-.22Z'+[-2,-1,0,1,2].map(i=>{const a=i*.46,x=.37*sin(a),y=.12-.4*cos(a),n=v=>v.toFixed(2);return 'M'+n(x-.075)+' '+n(y)+'a.075 .085 0 1 0 .15 0a.075 .085 0 1 0-.15 0ZM'+n(x*1.26-.02)+' '+n(y-.15)+'h.04v-.1h-.04Z'}).join('')
 }
 const DOT=80,trails=canvas(WIDE*DOT,LONG*DOT,c=>{
  const {width:w,height:h}=c.canvas,all=nights.map(list=>{
   c.setTransform(1,0,0,1,0,0);c.fillStyle='#808080';c.fillRect(0,0,w,h)
   list.forEach(([who,from,to],j)=>{
    // Two that set out from the same place go the first steps on top of each other, whoever was first below.
    const a=where[places.indexOf(from)],b=where[places.indexOf(to)],unit=(q,l=hypot(...q))=>q.map(v=>v/l),way=q=>unit([q[0]-a[0],q[1]-a[1]]),mate=list.find((t,i)=>i!==j&&t[1]===from),late=mate&&list.indexOf(mate)<j,v=way(b),u=mate?unit(way(where[places.indexOf(mate[2])]).map((n,i)=>n+v[i])):v
    const far=hypot(b[0]-a[0],b[1]-a[1]),q=[a,[a[0]+u[0]*far*.4,a[1]+u[1]*far*.4],[b[0]*.7,b[1]*.7],b],at=t=>[0,1].map(i=>(1-t)**3*q[0][i]+3*(1-t)**2*t*q[1][i]+3*(1-t)*t*t*q[2][i]+t**3*q[3][i])
    const line=count(121,i=>at(i/120)),long=[0];line.forEach((p,i)=>{if(i)long.push(long[i-1]+hypot(p[0]-line[i-1][0],p[1]-line[i-1][1]))})
    const all=long[120],leap={hare:1.3,magpie:.86,goat:.98,badger:.92}[who],sway={hare:0,magpie:.1,goat:.13,badger:.17}[who],start=.95+(late?.36:0),n=max(1,round((all-start-1.05)/leap))
    for(let s=0;s<=n;s++){
     const d=start+s*(all-start-1.05)/n,i=clamp(long.findIndex(l=>l>=d),1,119),[x,z]=line[i],m=atan2(line[i+1][0]-line[i-1][0],-(line[i+1][1]-line[i-1][1])),side=(s%2?1:-1)*sway+(late?.16*(b[0]>a[0]?1:-1):0)
     c.setTransform(1,0,0,1,0,0);c.translate((x+cos(m)*side+WIDE/2)*DOT,(z+sin(m)*side-MID+LONG/2)*DOT);c.rotate(m);c.scale(.8*DOT,.8*DOT);const print=new Path2D(feet[who])
     // Whoever comes later treads flat what was there.
     if(late){c.fillStyle='#808080';c.beginPath();c.ellipse(0,0,.46,.6,0,0,tau);c.fill()}
     c.lineJoin='round';for(const [col,wide] of [['#8c8c8c',.2],['#9c9c9c',.11]]){c.strokeStyle=col;c.lineWidth=wide;c.stroke(print)}c.fillStyle='#262626';c.fill(print);c.strokeStyle='#555';c.lineWidth=.025;c.stroke(print)
    }
   })
   return c.getImageData(0,0,w,h)
  })
  // The three nights lie in one picture, last night in red, the one before in green, the oldest in blue.
  const {data}=all[0];for(let i=0;i<data.length;i+=4){data[i+2]=data[i];data[i]=all[2].data[i];data[i+1]=all[1].data[i]}
  c.setTransform(1,0,0,1,0,0);c.putImageData(all[0],0,0)
 })[0]
 world.common.nights=[0,0,1,0]
 const nightly=new T.CanvasTexture(trails);nightly.anisotropy=8
 {
  // The last row hangs down in front, where he has cut the snow with his shovel.
  const m=own(mesh(glade,sheet(64,69,(u,t)=>{const v=min(1,t*69/68);const x=(u-.5)*WIDE,z=(v-.5)*LONG+MID,e=(u*2-1)**4+min(0,v*2-1)**4;return [x,t===1?-1:min(0,slope3(glade,x,z))*soft((e-.5)*2),z,u,v]}),WHITE,0,0,0));m.raycast=()=>{};m.castShadow=false
  // `nights` is how much was off before, how much is off now, and how far the wind has come from one to the other.
  m.material=trodden('nights',nightly,WIDE,LONG,LEAN,{lib:`uniform vec4 nights;
float blown(vec2 q){float s=dot(q-.5,vec2(.86,.42))+(textureLod(wool,q*.9,0.).r-.5)*.5;return smoothstep(s-.04,s+.04,nights.z*2.-1.);}
float rim(vec2 q){q=q*2.-1.;q.y=min(q.y,0.);q=q*q*q*q;return 1.-smoothstep(.5,1.,q.x+q.y);}`,
   bend:`{float l=mix(nights.x,nights.y,blown(st));at.y+=p.y<-.5?-.2:(rim(st)*((3.-l)*${INCH}+.05)+.04*rim(st)*(textureLod(wool,st*.7,0.).g-.5)*2.)-.05;}`,
   heights:'float l=blown(q)>.5?nights.y:nights.x;vec3 c=texture(m,vec2(q.x,1.-q.y)).rgb;return l<-.5||l>2.5?.5:l<.5?c.r:l<1.5?c.g:c.b;',
   skin:`float lvl=blown(st)>.5?nights.y:nights.x;const vec3 dye[5]=vec3[5](vec3(1.),vec3(.95,.98,1.03),vec3(.98,.93,1.05),vec3(.93,1.,.95),vec3(1.));
if(flat_>.5)base.rgb*=dye[int(lvl+1.5)];else{float d=(at.y-${(ground(S.clearing[0],S.clearing[1])).toFixed(2)})/${INCH};int i=int(clamp(3.-floor(d),0.,4.));base.rgb*=dye[i]*(.82+.18*smoothstep(0.,.16,fract(d))*smoothstep(1.,.9,fract(d)));}`})
  m.material.color.set(0xffffff)
 }
 const yardOf=parts(glade,'tracks',8,0,0,0);yardOf.userData.kind='snow';ghost(yardOf,0,.35,MID,WIDE-1,.3,LONG-.6)
 for(const g of spots8){ghost(g,0,.75,0,1.7,.06,1.7);g.userData.kind='wood'}
 // Everything that has words on it is one shape as well, and all its words stand on one sheet. `cells` says where: x, y, how wide and how high, out of a hundred.
 const cells={start:[0,0,60,13],finish:[0,14,72,13],tea:[0,28,30,9],none:[32,28,42,9],tag:[0,38,46,18],cup:[62,40,26,26],key:[48,40,13,20],1:[0,58,14,14],2:[15,58,14,14],3:[30,58,14,14]}
 const notices=zone=>{
  const p=[],uv=[],index=[],v=new V;zone.updateWorldMatrix(true,false);const home=zone.matrixWorld.clone().invert()
  return {
   // A sheet `w` wide on something that faces +z, seen from there only.
   at(o,name,x,y,z,w){const [a,b,c,d]=cells[name],h=w*d/c,n=p.length/3;o.updateWorldMatrix(true,false);for(const [i,j] of [[0,0],[1,0],[0,1],[1,1]]){v.set(x+(i-.5)*w,y+(j-.5)*h,z).applyMatrix4(o.matrixWorld).applyMatrix4(home);p.push(v.x,v.y,v.z);uv.push((a+i*c)/100,1-(b+(1-j)*d)/100)}index.push(n,n+1,n+2,n+1,n+3,n+2)},
   done(draw){const m=mesh(zone,new T.BufferGeometry(p,uv,index),draw,0,0,0);m.material=new T.MeshLambertMaterial({map:draw});m.raycast=()=>{};m.layers.enable(1);return m}
  }
 }
 const written=k.paint(c=>{
  const {fill,label,line}=k,sign=(name,s,ground,color,n)=>{const [a,b,w,h]=cells[name];c.fillStyle=ground;c.fillRect(a,b,w,h);if(s)label(c,s,a+w/2,b+h/2+.6,n,color)}
  fill(c,'#8a6a58');sign('start','START','#f7f1e2','#b23a2c',10);sign('finish','FINISH','#f7f1e2','#2c7276',10);sign('tea','TEA','#d9b483','#4a3026',7);sign('none','NO TEA','#d9b483','#4a3026',7)
  sign('tag','','#fff6dd');label(c,'For Tilda,',23,44,6,'#7a5a96');label(c,'when it is finished.',23,51,4.4,'#7a5a96')
  sign('cup','','#f3e6cf');c.fillStyle='#b23a2c';c.fill(new Path2D('M66 50h15v7q0 6-7.500 6t-7.500-6Z'));line(c,'#b23a2c',1.6,81,52,84.5,52,84.5,57,81,57);for(const x of [70,74,78])line(c,'#9a8a90',1,x,47.500,x-1,45.500,x+1,43.500)
  sign('key','','#ead7b4');line(c,'#5a4034',1.5,54.500,49,54.500,57,57.200,57);line(c,'#5a4034',1.5,54.500,54.500,56.700,54.500);c.beginPath();c.arc(54.5,46,2.8,0,tau);c.stroke()
  for(const n of [1,2,3])sign(n,''+n,['#c8402c','#2c7276','#7a5a96'][n-1],'#fff6dd',11)
 })
 const words=notices(out)

 // ── What stands round the clearing ──
 let bucket,pail,sled
 {
  const [post,stile,well,sledge,stump,pile,trough,sign]=spots8,leg=(g,...at)=>rod(g,...at)
  // The post has a hook and the outline of a key on it.
  post.rotation.z=.05;box(post,C.wood,0,.85,0,.28,1.8,.28);box(post,C.oak,0,1.28,.16,.42,.62,.05);words.at(post,'key',0,1.28,.19,.36);rod(post,C.gold,[0,1.5,.16],[0,1.52,.3],.02);wool.cap(post,1.72,.3,.23,0);wool.wrap(post,.78,.22,.2,3)
  // A stile without a fence.
  both(s=>{both(q=>{rod(stile,C.wood,[s*.46,0,q*.5],[s*.46,1.5,q*.06],.05);for(let i=0;i<4;i++){const t=(i+.6)/4.4;if(s>0)box(stile,C.oak,0,1.5*t,q*(.5-.44*t),1.06,.06,.2)}});rod(stile,C.wood,[s*.46,1.4,0],[s*.46,2.05,0],.05);wool.cap(stile,2,.16,.085,s+2,s*.46)});box(stile,C.oak,0,1.5,0,1.1,.07,.34);wool.wrap(stile,1.62,.24,.07,6,.46)
  // The well is low, so that nobody can hide behind it.
  const stone=cyl(well,0x928b93,0,.5,0,.72,1.06,.78,20);stone.userData.laid=3;cyl(well,0xa9a2aa,0,1.05,0,.8,.12,.8,20);cyl(well,0x2a2f45,0,1.112,0,.54,.01,.54,20)
  both(s=>{box(well,C.wood,s*.66,1.45,0,.1,1.1,.14);wool.wrap(well,1.42,.3,.085,s+4,s*.66,0,8)});rod(well,C.oak,[-.8,1.86,0],[.86,1.86,0],.07);rod(well,C.steel,[.86,1.86,0],[.86,1.62,0],.025);rod(well,C.steel,[.86,1.62,0],[1.06,1.62,0],.03);for(let i=0;i<5;i++)hoop(well,0xc9b28c,-.12+i*.06,1.86,0,.085,.018,tau,12).rotation.y=pi/2
  bucket=own(group(well,.02,1.86,0));rod(bucket,0xc9b28c,[0,0,0],[0,-.46,0],.012);hoop(bucket,C.steel,0,-.6,0,.15,.012,pi,14);cyl(bucket,C.oak,0,-.74,0,.16,.28,.13,14);cyl(bucket,C.steel,0,-.66,0,.163,.03,.16,14);cyl(bucket,0x54404f,0,-.598,0,.145,.004,.145,14);pail=own(cyl(bucket,0x8fc0d8,0,-.6,0,.14,.05,.14,14))
  // The sledge lies on top of whatever snow there is, and goes down with it.
  sled=own(group(sledge,0,0,0,-.75));both(s=>{k.tube(sled,0xb23a2c,[[s*.32,.05,-.85],[s*.32,.05,.2],[s*.32,.07,.62],[s*.32,.3,.92],[s*.32,.52,.84],[s*.32,.5,.68]],.05);for(const z of [-.6,.1])box(sled,C.wood,s*.32,.17,z,.07,.24,.1)});for(let i=0;i<5;i++)box(sled,i%2?0xd9694a:C.oak,0,.31,-.72+i*.27,.86,.05,.2);rod(sled,C.oak,[-.36,.5,.74],[.36,.5,.74],.035);k.tube(sled,0xe9d9c0,[[-.3,.5,.78],[-.42,.12,1.25],[.1,.06,1.5],[.4,.1,1.2],[.3,.5,.78]],.018)
  wool.wrap(sledge,-.1,1.5,.055,1,-.72,-.35,8);wool.cap(sledge,1.42,.16,.09,1,-.72,-.35)
  // The stump, with its rings on top.
  mesh(stump,new T.LatheGeometry([[.86,-.1],[.62,.12],[.54,.5],[.55,1.04]].map(q=>new T.Vector2(...q)),14),0x6b4a38,0,0,0);[[.53,0xd9b483],[.4,0xb98a5a],[.28,0xd9b483],[.14,0xb98a5a]].forEach(([r,c],i)=>cyl(stump,c,.02,1.045+i*.006,0,r,.03,r,16))
  for(let i=0;i<5;i++){const a=i*1.3;leg(stump,0x6b4a38,[.4*sin(a),.12,.4*cos(a)],[1*sin(a),-.12,1*cos(a)],.12)}wool.wrap(stump,.72,.24,.55,2)
  // The woodpile, with a blanket.
  for(let j=0;j<4;j++)for(let i=0;i<5-j%2;i++){const x=(i-(4-j%2)/2)*.3,r=.145+.012*((i*3+j)%3),m=cyl(pile,[0x7a5140,0x6b4a38,0x8a6250][(i+j)%3],x,.16+j*.265,0,r,1.1,r,10);m.rotation.x=pi/2;both(s=>{cyl(pile,0xd9b483,x,.16+j*.265,s*.555,r*.86,.015,r*.86,10).rotation.x=pi/2;cyl(pile,0xb98a5a,x,.16+j*.265,s*.562,r*.4,.015,r*.4,8).rotation.x=pi/2})}
  both(s=>both(q=>{box(pile,C.wood,s*.8,.66,q*.36,.08,1.5,.08)}));wool.knit(pile,10,14,20,30,5,(u,v)=>{const s=(v-.5)*1.9,d=max(0,abs(s)-.6);return [(u-.5)*1.24+.03*sin(v*9),1.2-d*.9-.03*cos(u*tau),Math.sign(s)*(min(.6,abs(s))+d*.12)]})
  // A trough with a skin of ice, and the pipe that has not run since.
  both(s=>{box(trough,C.wood,0,.95,s*.3,1.8,.36,.07);box(trough,C.wood,s*.86,.95,0,.07,.36,.6);both(q=>rod(trough,C.wood,[s*.6,0,q*.34],[s*.6,.85,q*-.16],.05))});box(trough,C.wood,0,.8,0,1.76,.06,.6);const ice=box(trough,0xb4d8ea,0,1.06,0,1.68,.03,.54);ice.userData.kind='ice'
  box(trough,C.wood,-.62,.8,-.5,.14,1.7,.14);rod(trough,C.steel,[-.62,1.5,-.5],[-.62,1.5,-.12],.045);mesh(trough,new T.ConeGeometry(.05,.42,8),0xcfe8f2,-.62,1.27,-.12).rotation.x=pi;wool.wrap(trough,.86,.2,v=>.075,7,-.62,-.5,8);wool.cap(trough,1.6,.2,.13,4,-.62,-.5)
  wool.knit(trough,18,3,24,5,4,(u,v)=>[(u-.5)*1.5,.78+.26*v+.02*sin(u*20),.36+.02*sin(u*31)])
  // The signpost points two ways, and one of them is better.
  cyl(sign,C.wood,0,1.25,0,.075,2.6,.1,8);wool.cap(sign,2.48,.32,.13,2);wool.wrap(sign,1.02,.34,.11,1);wool.tail(sign,.05,1.2,.05,.5,.55,.18,1)
  for(const [y,a,s,name,w] of [[2.2,.5,1,'tea',.86],[1.78,-.42,-1,'none',1.14]]){const arm=group(sign,0,y,0,a);box(arm,C.oak,s*(w/2+.02),0,0,w+.16,.3,.06);const tip=cyl(arm,C.oak,s*(w+.1),0,0,.212,.06,.212,4);tip.rotation.x=pi/2;words.at(arm,name,s*(w/2+.06),0,.034,w);words.at(group(arm,0,0,0,pi),name,-s*(w/2+.06),0,.034,w)}
 }
 // The stick in the snow. Each night has a stripe of its own, and the wind lays them bare one by one.
 const stick=can(group(glade,.1,0,LONG/2+MID-.42),'wood',.02,'An inch a night. It has a hat for the depth it has got to.');cyl(stick,C.oak,0,.8,0,.13,1.7,.15,12)
 for(const [i,c] of [8,9,10,11,11,11].entries())wool.wrap(stick,(i<3?2-i:i)*INCH+.015,INCH-.02,.13,i<3?[10,9,8][2-i]:c,0,0,12);wool.cap(stick,1.5,.34,.17,5)
 // Three pegs with a number each. They wait far enough from each other for a finger.
 const flags3=[0,1,2].map(i=>{const g=own(parts(glade,'tracks',9+i,0,0,0)),w=notices(g);g.userData.home=[-4.6+i*.85,2.85+i*.6];rod(g,C.oak,[0,-.3,0],[0,1.12,0],.045);cyl(g,C.wood,0,1.14,0,.06,.08,.045,8);box(g,[0xc8402c,0x2c7276,0x7a5a96][i],.27,.87,0,.52,.5,.03);w.at(g,i+1,.27,.87,.02,.46);w.at(group(g,0,0,0,pi),i+1,-.27,.87,.02,.46);w.done(written);ghost(g,.16,.6,0,.7,1.3,.5);return g})

 // ── The hut from outside ──
 // The door looks east and the window south. It leans, but it has leaned for a long time.
 const hut=put(out,S.hut[0],S.hut[1]),b=group(hut,0,.24,0);b.rotation.set(-.012,0,.03)
 box(hut,0x8b8590,0,.02,0,4.9,.56,4.5).userData.laid=3
 for(let i=0;i<8;i++)box(b,shade(plank,.92+.05*(i*5%4)),.02*sin(i*2.1),.18+i*.28,0,4.5+.05*(i%2),.27,4.1+.05*(i%2))
 for(let i=0;i<6;i++){const w=4.3-i*.72;box(b,shade(plank,.94+.05*(i*3%4)),0,2.42+i*.28,0,w,.27,4.1+.05*(i%2))}
 both(s=>both(q=>box(b,trim,s*2.24,1.14,q*2.04,.2,2.36,.2)))
 // The roof: boards with a lilac edge, and seven winters on it.
 const slope=.72,ridge=4.1,eave=s=>ridge-abs(s)*slope*2.9
 both(s=>{const r=group(b,s*1.45,ridge-slope*1.45,0);r.rotation.z=-s*Math.atan(slope);box(r,0x6d5560,0,-.02,0,3.62,.1,5);both(q=>{box(r,trim,0,0,q*2.52,3.66,.18,.08);for(let i=0;i<4;i++)box(r,shade(trim,.9),-1.4+i*.92,-.13,q*2.52,.4,.1,.07)})})
 own(mesh(b,sheet(26,18,(u,t)=>{const s=u*2-1,v=t*2-1,e=(1-s**12)**.5*(1-v**14)**.5,x=s*(2.92+.1*e);return [x,ridge-slope*sqrt(x*x+.09)+.06+(.5+.05*sin(s*4+v*3)+.04*sin(v*7))*e-.05*(1-e),v*(2.52+.1*e+.05*sin(s*5))]}),WHITE,0,0,0))
 // Icicles hang from the eaves. They ring when somebody runs a finger along them.
 const icicles=both=>count(9,i=>{const l=.28+.4*abs(sin(i*2.7+both));const m=mesh(b,new T.ConeGeometry(.05,l,7),0xbfe0f0,both*3,eave(1)-l/2-.02,-2.1+i*.5+.1*sin(i*5));m.rotation.x=pi;return m})
 for(const s of [-1,1]){const g=can(group(b,0,0,0),'glass',.004,'Seven years long, all of them.');for(const m of icicles(s))g.add(m)}
 // The chimney has a jumper on.
 const stack=group(b,-1.1,2.9,-.9);for(let i=0;i<6;i++){const m=box(stack,shade(0xa0523f,.9+.06*(i%3)),.05*sin(i*1.9),.18+i*.34,.04*cos(i*2.3),.62,.35,.6);m.rotation.y=.07*sin(i*3);m.userData.laid=4}
 box(stack,0x6d5560,.03,2.18,0,.8,.12,.78);cyl(stack,0x54404f,0,2.36,0,.15,.3,.19,12);wool.knit(stack,16,5,44,14,6,(u,v)=>{const a=u*tau,q=(abs(cos(a))**5+abs(sin(a))**5)**-.2*.4;return [q*sin(a)+.03,1.02+v*.86,q*cos(a)]},1)
 const smoke=count(5,i=>{const w=wisp(stack,0xd8d4de,.05,2.6+i*.5,0,.2+i*.07,.5);w.userData.own=true;return w})
 let hung=false
 // Three panes towards the valley. What is on them changes, see the table inside.
 const pane=group(b,.1,1.42,2.09),outlook=k.paint(c=>{
  const {fill,line}=k;fill(c,'#f0b868')
  for(const [i,x] of [17,50,83].entries()){const g=c.createRadialGradient(x,60,2,x,60,44),on=hung&&i===1;g.addColorStop(0,on?'#fffbe6':'#ffe7ac');g.addColorStop(1,on?'#ffb84e':'#e09a4e');c.fillStyle=g;c.fillRect(x-17,0,34,100);c.fillStyle='#eef6fbcc';for(let j=0;j<9;j++){const a=j*2.1+i;c.beginPath();c.ellipse(x+15*cos(a)*(j%2?1:.9),j%2?96-3*(j%3):4+2*(j%3),5+j%4,7+4*(j%3),a,0,tau);c.fill()}}
  c.save();c.translate(50,50);c.scale(.5,1);unfolded(c,30,frost,16,hung?'#fff':'#f4fafde0');c.restore()
  for(const x of [33.500,66.500])line(c,'#7d6a72',3,x,0,x,100)
 },2)
 own(mesh(pane,new T.PlaneGeometry(2.3,1.15),outlook,0,0,.035));box(pane,trim,0,0,0,2.56,1.4,.06);both(s=>{box(pane,trim,s*1.24,0,.05,.1,1.4,.1);box(pane,trim,0,s*.66,.05,2.56,.1,.12);const h=group(pane,s*1.3,0,.03,s*.35);box(h,0x7a5a96,s*.42,0,0,.78,1.36,.05);for(let i=0;i<4;i++)box(h,0x8f6fae,s*.42,-.5+i*.33,.03,.66,.2,.03)});box(pane,WHITE,0,-.74,.1,2.7,.1,.26)
 // A bench made of snow, for guests. It has a cushion.
 const seat=can(put(out,S.hut[0]+.15,S.hut[1]+2.66),'snow',.004,'It holds. It is cold in two places.');for(const [y,z,h,d] of [[.2,0,.42,.78],[.66,-.3,.7,.26]]){box(seat,WHITE,0,y,z,2.1,h,d);both(s=>cyl(seat,WHITE,s*1.05,y,z,d/2,h,d/2,14))}
 wool.knit(seat,10,8,30,12,2,(u,v)=>{const x=u*2-1,z=v*2-1,e=(1-x**8)*(1-z**8);return [x*.62,.42+.1*e**.4,-z*.3+.06]});seat.userData.poke.name='A bench of snow'
 seat.userData.poke.sit=()=>{const p=seat.getWorldPosition(new V);return [p.x-.3,p.y+.5,p.z+.1,0,0,.72]}
 // The door, the step, and a sign with a cup that swings.
 const porch=group(hut,2.42,.02,-.55,pi/2);k.door(porch,HUT,0,.02,{wide:1.05,high:2.02,color:0x7a5a96,frame:trim,near:4,locked:'It is locked. “I’d ask you in,” says Bruno. “I’d ask myself in.”'})
 const step=box(hut,shade(C.wood,1.1),2.95,.15,.05,.95,.3,2.9);step.userData.laid=0;for(let i=0;i<3;i++)box(hut,C.oak,2.64+i*.31,.31,.05,.28,.03,2.94)
 rod(b,0x54404f,[2.2,2.02,2.02],[3.2,2.02,2.5],.03);rod(b,0x54404f,[2.2,1.62,2.02],[2.95,2.0,2.38],.02)
 const cup=can(group(b,2.98,2,2.4,pi/2-.45),'wood',.16,D=>D.tracks?'“Any time,” says Bruno.':'“There’s tea,” says Bruno. “It’s inside. So is the door handle, in a way.”');both(s=>hoop(cup,C.steel,s*.22,-.07,0,.05,.012,tau,10));box(cup,C.oak,0,-.44,0,.68,.68,.06);words.at(cup,'cup',0,-.44,.035,.6);words.at(group(cup,0,0,0,pi),'cup',0,-.44,.035,.6)

 // ── Bruno ──
 // He sits on his step. When somebody looks into the clearing he comes along, and after that he goes back.
 const step0=[S.hut[0]+3.55,S.hut[1]+.95,pi/2-.25],bruno=own(group(out,0,0,0,0,'host')),told=group(bruno,0,0,0,0,'inch');bruno.userData.who='Bruno'
 cyl(told,C.wood,0,.62,0,.36,1.24);ball(told,C.wood,0,1.5,0,.27);const he=k.embody(told,'bruno',stander),knitting=habits.bruno(k,he);k.people.push(bruno)
 const rim=glade.localToWorld(new V(3.5,0,5.6)),ways=[[step0[0],step0[1]],[S.hut[0]+3.9,S.hut[1]-1.8],[S.hut[0]+3.2,S.hut[1]-4],[rim.x,rim.z]],length=ways.map((q,i)=>i?hypot(q[0]-ways[i-1][0],q[1]-ways[i-1][1]):0),path=length.reduce((a,b)=>a+b)
 let gone=0
 // Puts him `d` steps along his way to the clearing.
 const walkTo=d=>{let i=1,l=d;while(i<3&&l>length[i]){l-=length[i];i++}const [a,b]=[ways[i-1],ways[i]],t=clamp(l/length[i]),x=mix(a[0],b[0],t),z=mix(a[1],b[1],t),sits=d<=0;bruno.position.set(x-out.position.x,ground(x,z)-out.position.y,z-out.position.z);knitting(sits);return sits?step0[2]:d>=path?LEAN+pi-.5:atan2(b[0]-a[0],b[1]-a[1])}
 bruno.rotation.y=walkTo(0)

 // ── The scarf, and everything else that has one ──
 const scarfWay=[[-27.7,-45.7,.62],[-27.6,-44.6],[-28.6,-43.5],[-31,-43.3],[-33.4,-43.6],[-34.5,-45],[-35,-46.8],[-36.4,-48],[-37.8,-49.4],[-39.2,-52],[-40.2,-54.4],[-41.9,-56.4],[-41.2,-59.2],[-39.4,-61.6],[-39.6,-64.4],[-40,-66.6]]
 {
  const line=new T.CatmullRomCurve3(scarfWay.map(([x,z,y=0])=>new V(x,y,z))),long=line.getLength(),edge=(t,s)=>{const p=line.getPointAt(t),q=line.getTangentAt(t),l=hypot(q.x,q.z),w=.19*s*(1+.1*sin(t*90)),x=p.x-q.z/l*w,z=p.z+q.x/l*w,over=1.13*soft((.42-abs(hypot(p.x+35.75,p.z+47.4)))/.34);return [x-out.position.x,ground(x,z)-out.position.y+.05+.025*sin(t*long*2.6+s)+p.y+over,z-out.position.z]}
  trail.knit(out,2,170,5,round(long/.062),8,(u,v)=>edge(v,1-u*2))
 }
 // His fence. It keeps nothing in and nothing out, and the scarf goes over it.
 for(let i=0;i<4;i++){const x=-35.2-i*.36,z=-44.2-i*2.1,y=ground(x,z)-out.position.y,g=group(out,x-out.position.x,y,z-out.position.z,.17);box(g,C.wood,0,.5,0,.14,1.3,.14).rotation.z=.05*sin(i*4);wool.cap(g,1.08,.17,.1,i*3)
  if(i<3){const x2=-35.2-(i+1)*.36,z2=z-2.1,d=ground(x2,z2)-ground(x,z);for(const h of [.42,.86])rod(g,shade(C.wood,1.15),[0,h,0],[.02,h+d,-2.13],.045)}}
 // Every fir on the hill, wherever it grows.
 for(const [i,[x,y,z,a,s,h,b]] of (world.wild.list.fir||[]).entries())if(world.climate(x,z)[1]>.5){const r=.21*s*b+.02,X=x-out.position.x,Y=y-out.position.y+.06,Zz=z-out.position.z;wool.wrap(out,Y+.34*h,.4*s,r,i%8,X,Zz,11);wool.tail(out,X+(r+.03)*sin(a),Y+.52*h,Zz+(r+.03)*cos(a),a,.5*s,.24*s,i%8)}

 // The crooked fir. Up here everybody knows it: a bare trunk with two bends in it, and all its boughs above one's head.
 {
  const g=put(out,S.fir[0],S.fir[1]),at=[[0,-.3],[.05,.7],[.42,1.5],[1.05,2.1],[1.12,2.9],[.7,3.7],[.5,4.6],[.62,5.6],[.7,6.6]],bark=0x5d4238;at.slice(1).forEach(([x,y],i)=>{const [u,v]=at[i];rod(g,bark,[0,v,u],[0,y,x],.25-.024*i);ball(g,bark,0,y,x,.24-.024*i)})
  for(const [i,r,tilt] of [[4,1.35,.34],[5,1.15,-.28],[6,.95,-.1],[7,.72,.12],[8,.42,.06]]){const [x,y]=at[i],m=mesh(g,plants.boughs([[-.25,r,.55],[.25,r*.72,.5]],12,[0x10383a,0x235e4c,0x5c9a68].map(c=>{const q=new T.Color(c);return [q.r,q.g,q.b]})),0xffffff,0,y,x);m.rotation.x=tilt}
  rod(g,bark,[0,2.1,1.05],[.1,2.5,2],.07);wool.wrap(g,.3,.55,.27,0);wool.tail(g,.3,.75,.05,1.35,.62,.26,0);world.floor.solid([[-.3,-.3],[.3,-.3],[.3,.3],[-.3,.3]].map(([x,z])=>[S.fir[0]+x,S.fir[1]+z]),13,18,undefined,true)
 }

 // ── The race ──
 // From the first heap down to where the snow stops. Little flags on both sides, and nobody has come.
 const track=new T.CatmullRomCurve3(runs.bench.map(([x,z])=>new V(x,0,z))),beside=(t,s)=>{const p=track.getPointAt(t),q=track.getTangentAt(t),l=hypot(q.x,q.z);return [p.x-q.z/l*s,p.z+q.x/l*s,atan2(q.x,q.z)]}
 for(let i=0;i<9;i++)both(s=>{const [x,z,a]=beside(.055+i*.052,s*1.75),g=put(out,x,z,a);rod(g,C.oak,[0,-.2,0],[.04*s,.92,0],.025);facets(g,yarn[(i*3+(s>0?0:1))%8],[[[0,.9,0],[0,.6,0],[-.42*s,.74,.05]],[[0,.6,0],[0,.9,0],[-.42*s,.74,.05]]])})
 for(const [t,name,c,w] of [[.028,'start',0,2.5],[.545,'finish',2,3]]){const [x,z,a]=beside(t,0),y=ground(x,z)-out.position.y,g=group(out,x-out.position.x,y,z-out.position.z,a);both(s=>{const [u,v]=beside(t,s*1.9),d=ground(u,v)-ground(x,z);cyl(g,C.wood,-s*1.9,1.3+d/2,0,.06,2.7-d,.08,8);wool.cap(g,2.6,.26,.12,c+s+1,-s*1.9);wool.wrap(g,1.1,.4,.08,c+4,-s*1.9,0,8)})
  const board=group(g,0,2.3,0);box(board,0xf7f1e2,0,0,0,3.7,.62,.04);words.at(board,name,0,0,.03,w);words.at(group(board,0,0,0,pi),name,0,0,.03,w)}

 // ── Five heaps ──
 const heapsAt=heaps.map(([x,z],i)=>{const g=parts(out,'bench',i,0,0,0);g.position.set(x-out.position.x,ground(x,z)-out.position.y,z-out.position.z);return g})
 const mounds=heapsAt.map((g,i)=>own(mesh(g,sheet(22,10,(u,q)=>{const a=u*tau,r=(1.7+.16*sin(a*2+i)+.1*sin(a*3+i*2))*q;return [r*sin(a)*1.12,(1.08+.1*sin(i*3))*(1-q**3)*(1+.12*sin(a+i)*q)-.12*q+slope3(g,r*sin(a)*1.12,r*cos(a)),r*cos(a)]},2),WHITE,0,0,0)))
 // One can see over a heap, so none of them opens for Pip. That would show what is in it.
 for(const m of mounds)m.keep=true
 // What lies in them, and how far it looks out as long as there is snow on it: sideways, up, forwards, and how far it leans.
 const cover=[[0,-.1,.72,0],[0,-.05,.5,0],[.1,.74,-.1,-.25],[0,.02,-.66,0],[0,.93,0,.25]]
 // What was for the picnic: it has runners.
 const seat5=own(group(out,0,0,0));k.bench(seat5,1.9);both(s=>{k.tube(seat5,0x8f3a2e,[[s*.72,.07,-.6],[s*.72,.05,.2],[s*.72,.08,.62],[s*.72,.3,.95],[s*.72,.42,.86]],.045);k.tube(seat5,C.steel,[[s*.72,.02,-.6],[s*.72,0,.2],[s*.72,.03,.64],[s*.72,.24,.99]],.02)});rod(seat5,0x8f3a2e,[-.72,.36,.92],[.72,.36,.92],.03)
 // A smaller one, for a smaller person.
 const small=own(group(heapsAt[2],0,0,0,-.6));{const g=group(small,0,0,0);k.bench(g,1.9);g.scale.setScalar(.46)}
 // His wheelbarrow, and the scarf that keeps it warm.
 const barrow=own(group(heapsAt[3],0,0,0,1.2));{const g=barrow;box(g,0x4f8a5c,0,.52,0,.62,.06,.9);both(s=>{box(g,0x4f8a5c,s*.36,.68,0,.05,.34,.96).rotation.z=-s*.22;rod(g,C.oak,[s*.27,.44,.5],[s*.36,.62,-1.05],.035);rod(g,C.wood,[s*.3,.5,-.4],[s*.32,0,-.46],.03)});box(g,0x4f8a5c,0,.68,.48,.72,.34,.05).rotation.x=.25;box(g,0x4f8a5c,0,.66,-.46,.68,.3,.05);const w=k.wheel(g,0,.24,.78,.25);w.rotation.y=pi/2}
 // The last one has nothing in it but a hat.
 const lost=own(group(heapsAt[4],0,0,0,2))
 skein(barrow).wrap(barrow,.74,.2,v=>.3,6,.1,.1);skein(lost).cap(lost,0,.3,.24,2)

 // ── The lawn beside the hut ──
 const yard=put(out,-22.9,-47.8),row=5*SQUARE;yard.position.y+=.3;const squares=count(25,i=>{const g=parts(yard,'guest',i,onLawn(i)[0],0,onLawn(i)[1]);g.userData.kind='snow';ghost(g,0,.06,0,SQUARE,.1,SQUARE);return g})
 {
  // Trodden hard, with lines scratched into it, and a bank all round of what he has pushed away.
  const w=row+2.4,scratched=canvas(512,512,c=>{
   c.fillStyle='#808080';c.fillRect(0,0,512,512);const u=512/w,at=v=>(v/w+.5)*512;let r=77;const rnd=()=>(r=r*16807%2147483647)/2147483647
   for(let i=0;i<170;i++){c.save();c.translate(at((rnd()-.5)*row),at((rnd()-.5)*row));c.rotate(rnd()*6);c.fillStyle=i%3?'#767676':'#878787';for(const y of [-.12,.1]){c.beginPath();c.ellipse(0,y*u,.08*u,(y<0?.13:.07)*u,0,0,tau);c.fill()}c.restore()}
   c.lineCap='round';for(const [s,d] of [['#9a9a9a',.13],['#3c3c3c',.05]])for(let i=0;i<=5;i++)for(const q of [0,1]){c.strokeStyle=s;c.lineWidth=d*u;c.beginPath();for(let j=0;j<=16;j++){const a=at((j/16-.5)*row),b=at((i-2.5)*SQUARE+.05*sin(j*1.3+i*2+q));q?c.lineTo(a,b):c.lineTo(b,a)}c.stroke()}
  })[0],map=new T.CanvasTexture(scratched);map.anisotropy=8
  const m=mesh(yard,sheet(44,44,(u,v)=>{let x=(u-.5)*w,z=(v-.5)*w;const d=max(abs(x),abs(z))-row/2,ex=max(0,abs(x)-row/2),ez=max(0,abs(z)-row/2),f=ex&&ez?max(ex,ez)/hypot(ex,ez):1,wavy=1-.16*soft(d)*(1+sin(x*1.9+z*2.3));if(d>0){x+=Math.sign(x)*ex*(f*wavy-1);z+=Math.sign(z)*ez*(f*wavy-1)}const k=abs(d-.62)<.55?cos((d-.62)/.55*pi/2)**2:0;return [x,mix(.05+k*(.26+.07*sin(x*3+z)+.05*sin(z*5))*(.12+.88*soft((x+row/2+.1)*2)),slope3(yard,x,z)-.12,soft((d-.8)/.7)),z]}),0xffffff,0,0,0);m.material=trodden('trodden',map,w,w,0,{});m.layers.enable(1);m.raycast=()=>{}
  firs.forEach((on,i)=>{if(!on)return;const g=group(squares[i],0,.05,0,i*1.7);cyl(g,C.wood,0,.1,0,.07,.24,.09,8);mesh(g,plants.boughs([[.2,.46,.3],[.45,.33,.26],[.68,.2,.24]],9,[0x10383a,0x235e4c,0x5c9a68].map(c=>{const q=new T.Color(c);return [q.r,q.g,q.b]})),0xffffff,0,0,0);wool.cap(g,.78,.2,.12,i)})
 }
 // Good snow: deep, loose, and it sparkles.
 const drift=[13,15,22].map(i=>{const g=own(group(squares[i],0,.04,0));mesh(g,sheet(16,6,(u,q)=>{const a=u*tau;return [.56*q*sin(a)*(1+.08*sin(a*3+i)),.24*(1-q**2.4)+.02*sin(a*4+i)*q*(1-q)*4,.56*q*cos(a)*(1+.08*cos(a*2+i))]},2),0xf8fbff,0,0,0).layers.enable(1);return g})
 // Three balls. Twigs and grass stick in them, so that one sees them roll.
 const SIZE=[0,.27,.4,.54],balls=[5,12,18].map((home,i)=>{const g=own(group(yard,0,0,0)),b=own(group(g,0,0,0));g.userData.as=()=>'part/guest/tile'+g.userData.at;ball(b,WHITE,0,0,0,1);for(let j=0;j<9;j++){const a=j*2.4+i,y=1-(j+.5)/4.5,r=sqrt(1-y*y),v=[r*sin(a),y,r*cos(a)];rod(b,j%3?0x8a7a4a:0x5d4238,v.map(q=>q*.96),[v[0]*1.05+.1*cos(a),v[1]*1.05+.06,v[2]*1.05-.1*sin(a)],.03)}
  for(const m of b.children)m.layers.enable(1);return {g,b,home,x:0,z:0,s:0}})
 // The way a push can go, and where one has to stand for it.
 const chalk=plain(k.paint(c=>{c.clearRect(0,0,100,100);c.strokeStyle='#c8402c';c.lineWidth=13;c.lineJoin=c.lineCap='round';c.beginPath();c.moveTo(24,62);c.lineTo(50,34);c.lineTo(76,62);c.stroke()})),soles=plain(k.paint(c=>{c.clearRect(0,0,100,100);c.fillStyle='#fff';for(const x of [30,70]){c.beginPath();c.ellipse(x,38,13,24,0,0,tau);c.fill();c.beginPath();c.ellipse(x,76,11,12,0,0,tau);c.fill()}}))
 const flat=(m,w)=>{const o=mesh(yard,new T.PlaneGeometry(w,w),chalk.map,0,.13,0);o.material=m;o.rotation.order='YXZ';o.rotation.x=-pi/2;o.raycast=()=>{};o.layers.enable(1);return own(o)},ways4=[[1,0],[-1,0],[0,1],[0,-1]].map(([x,z])=>{const o=flat(chalk,.62);o.rotation.y=atan2(-x,-z);return {x,z,o}}),feet2=flat(soles,.62)
 // A board with an arrow that bends back.
 const undo=own(parts(yard,'guest',25,-3,0,3.35)),arrow=group(undo,0,.5,0);arrow.rotation.x=-.6;rod(undo,C.wood,[0,-.2,-.06],[0,.5,-.06],.045);box(arrow,C.oak,0,0,0,.9,.66,.05);mesh(arrow,new T.PlaneGeometry(.82,.58),0xffffff,0,0,.03).material=plain(k.paint(c=>{k.fill(c,'#f3e6cf');c.strokeStyle='#b23a2c';c.lineWidth=8;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(74,74);c.bezierCurveTo(92,30,56,24,26,44);c.stroke();c.beginPath();c.moveTo(42,24);c.lineTo(25,45);c.lineTo(48,58);c.stroke()}));ghost(undo,0,.5,.1,1.1,.9,.8)
 // What it comes to: somebody who only stands about.
 let nose4
 const friend=own(group(yard,0,0,0,.25,'friend'));{
  const g=friend,coal=0x2b2532;[[.42,.54],[1.17,.4],[1.72,.29]].forEach(([y,r],i)=>ball(g,WHITE,0,y,0,r,r*.93));both(s=>{ball(g,coal,s*.105,1.8,.245,.05,.062,.03);ball(g,0xffffff,s*.105+.016,1.825,.273,.015);rod(g,0x5d4238,[s*.05,1.945,.2],[s*.17,1.915,.17],.012);const a=[s*.36,1.24,.04],b=[s*.86,1.24+(s>0?.52:.3),.24];rod(g,0x5d4238,a,b,.03);for(const q of [-.14,.02,.16])rod(g,0x5d4238,b,[b[0]+s*(.12-abs(q)*.2),b[1]+.14-abs(q)*.2,b[2]+q],.018)})
  nose4=own(group(g,0,1.72,.26));mesh(nose4,new T.ConeGeometry(.05,.34,10),0xf07f2c,0,.17,0);for(let i=-4;i<5;i++){const a=i*.17,p=.026*i*i-.5;ball(g,coal,.295*sin(a)*cos(p),1.72+.275*sin(p),.295*cos(a)*cos(p),.022)}for(const y of [1.02,1.2])ball(g,coal,0,y,.385-(y-1)*.1,.032)
  const w=skein(g,{late:.5});w.wrap(g,1.42,.19,.27,1);w.tail(g,-.12,1.5,.3,-.2,.62,.2,1);w.cap(g,1.9,.26,.2,4)
  // The tea stands on a stump of snow, and it steams.
  const c=own(group(g,0,0,0));c.userData.late=.72;cyl(c,WHITE,.72,.24,.62,.2,.4,.24,16);cyl(c,0xf3e6cf,.72,.455,.62,.13,.02,.09,16);cyl(c,C.red,.72,.53,.62,.075,.13,.055,16);cyl(c,0x8a4a22,.72,.592,.62,.062,.01);hoop(c,C.red,.805,.53,.62,.035,.012,tau,10)
 }
 const tea=[0,1].map(i=>{const w=wisp(friend,0xe8e8f0,.72,.7+i*.16,.62,.07+i*.03,.4);w.userData.own=true;return w})

 // ── Animals ──
 // Each has a scarf of its own, or something else that was finished that week.
 const beast=(g,who,moves,words,name,big=1)=>{own(g);box(g,C.cream,0,.5,0,.5,.8,.8);const f=k.embody(g,who,moves);k.people.push(g);f.group.scale.setScalar(big);g.userData.poke={sound:'animal',turn:0,words,who:g,name};return f}
 // One sheep stands by the path. The other one was asleep.
 beast(put(out,-24.4,-41.1,.9),'woolly',grazer,'It was cold. It is a sheep, but it was cold.','A sheep',1.05)
 const woken=own(group(heapsAt[1],0,.02,0,.7));beast(woken,'woolly',grazer,'It would like to go on with that.','A sheep')
 // The badger and the magpie know where the key went, and nobody has asked them.
 beast(put(out,-37.9,-60.3,2.2),'badger',digger,'It has buried something here. It is not the key.','A badger')
 const thief=beast(group(spots8[2],.38,1.93,0,-.5),'magpie',finch,'It looks at the buttons on your coat, one after the other.','A magpie')
 // The goat stands where it cannot stand. Whenever nobody looks it stands somewhere else.
 const goat=group(out,0,0,0,0,'goat'),billy=beast(goat,'goat',climber,'It says nothing. It is standing on that on purpose.','The goat'),perch=new V;billy.perched=true
 const top=(o,...at)=>()=>o.localToWorld(perch.set(...at)).sub(out.position),perches=[[top(stack,.03,2.5,0),1.1],[top(spots8[7],0,2.8,0),-.7],[top(seat,.7,1.02,-.3),.4],[top(out,...(([x,z])=>[x-out.position.x,ground(x,z)-out.position.y+2.86,z-out.position.z])(beside(.028,1.9))),1.9]]
 let stands=0,moved=0
 const climb=i=>{stands=i;const [at,turn]=perches[i];goat.position.copy(at());goat.rotation.y=turn}
 climb(0)
 // Where the scarf ends somebody has moved in.
 const [ex,ez]=scarfWay.at(-1),end=put(out,ex,ez,.5),hare=group(end,0,.05,-.1),springy=beast(hare,'hare',bounder,'It lives in the end of the scarf. Nobody has told Bruno.','A hare')
 {wool.knit(end,14,5,22,9,8,(u,v)=>{const a=(u-.5)*5,r=.34-.05*v;return [r*sin(a),.02+.2*v,-.1+.34*cos(a)*(r/.34)]});const g=group(end,.45,.12,.1,.4);g.rotation.x=-1.15;box(g,0xfff6dd,0,0,0,.56,.24,.012);words.at(g,'tag',0,0,.008,.52)}

 // ── The mast ──
 // It stands where one can see it from the ridge. What hangs on it is Signe's business.
 const mast=put(out,-19.4,-51.9);cyl(mast,0xf2ede6,0,3.6,0,.055,7.4,.09,10);ball(mast,C.gold,0,7.34,0,.1);cyl(mast,C.wood,0,.3,0,.16,.7,.2,10);wool.wrap(mast,.75,.4,.11,3);wool.cap(mast,7.16,.26,.1,1)

 // ── The tea hut ────────────────────────────────────────────────────
 // Whoever comes in sees the stove and Bruno in front of it, the window on the left and the wool on the right.
 const [,north,south,east]=k.walls(room),joiner=joinery(k),yarns=skein(room),stool=(g,h,r,c)=>{cyl(g,c,0,h-.03,0,r,.06,r*.96,20);for(let i=0;i<3;i++){const a=i*2.1+.4;rod(g,shade(c,.8),[r*.55*sin(a),h-.05,r*.55*cos(a)],[r*.85*sin(a),0,r*.85*cos(a)],.028)}},poke=(g,sound,turn,words,name)=>{can(g,sound,turn,words);if(name)g.userData.poke.name=name;return g}
 k.door(east,HILL,-.95,.05,{wide:1.05,high:2.05,color:0x7a5a96,frame:trim})
 yarns.knit(room,44,6,150,19,8,(u,v)=>{const a=u*tau,r=.12+1.12*v;return [-.35+r*sin(a),.05+.008*sin(a*5),-.35+r*cos(a)]},1)
 // The stove is tiled, and nothing in here is as warm.
 const stove=group(room,-2.72,0,.5,pi/2,'stove');box(stove,0x6d5560,0,.08,0,1.24,.16,.9);box(stove,0x2c7276,0,.86,0,1.1,1.4,.76);for(let j=0;j<4;j++)for(let i=0;i<3;i++){if(i===1&&j<2)continue;const t=box(stove,shade(0x3b8b8a,.92+.07*((i*2+j*3)%4)),(i-1)*.36,.36+j*.34,.385,.33,.31,.04);t.userData.laid=4;box(stove,shade(0x58aaa2,1+.05*(j%2)),(i-1)*.36,.36+j*.34,.41,.2,.18,.02)}both(s=>{for(let j=0;j<4;j++)for(let i=0;i<2;i++)box(stove,shade(0x3b8b8a,.9+.07*((i+j)%3)),s*.56,.36+j*.34,(i-.5)*.36,.04,.31,.33)})
 box(stove,trim,0,1.6,0,1.24,.1,.9);box(stove,0x2b2532,0,.5,.39,.36,.56,.05);const embers=own(box(stove,0xffb84e,0,.5,.42,.26,.4,.02));for(let i=0;i<4;i++)box(stove,0x2b2532,-.09+i*.06,.5,.434,.016,.42,.012);disk(stove,C.gold,.15,.5,.44,.022,.04)
 cyl(stove,0x54404f,.2,2.3,-.1,.11,1.36,.11,14);cyl(stove,0x54404f,.2,2.55,-.1,.15,.07,.15,14);const glow=new T.PointLight(0xff9a4a,9,5.5);stove.add(glow);glow.position.set(.1,.6,1)
 const kettle=poke(group(stove,-.25,1.65,.1),'metal',.05,'It has a jumper on so that it does not get cold.','The kettle');cyl(kettle,C.copper,0,.12,0,.13,.24,.17,18);ball(kettle,C.wood,0,.3,0,.03);rod(kettle,C.copper,[.12,.12,0],[.26,.23,0],.025);hoop(kettle,C.wood,0,.24,0,.13,.014,pi,14);yarns.wrap(kettle,.03,.18,.15,5,0,0,12)
 const steam=count(3,i=>{const w=wisp(stove,0xf4f0ee,.02+.03*i,2+i*.16,.1,.06+i*.035,.45);w.userData.own=true;w.layers.enable(0);return w})
 // Wool that has not been knitted yet, from floor to ceiling and in his order.
 {const g=group(north,-1.72,0,.24);for(let j=0;j<5;j++)box(g,C.oak,0,.42+j*.5,0,2.5,.05,.42);both(s=>box(g,C.wood,s*1.27,1.25,0,.06,2.4,.44));box(g,C.wood,0,2.46,0,2.6,.06,.46)}
 count(5,j=>{const g=poke(group(north,-1.72,.45+j*.5,.26),'cloth',.012,['There is a system. It goes red, yellow, teal, cream.','One rolls out, looks round, and is put back.','“That one’s for Thursday,” says Bruno.','It is heavier than it looks. It is seven years.','It is wool all the way through.'][j],'Wool');for(let i=0;i<9;i++){if((i*5+j*7)%11===0)continue;const r=.115+.012*((i*3+j)%3),b=ball(g,shade(yarn[(i+j*3)%8],1),(i-4)*.27,r,.02*sin(i*4+j),r);b.rotation.set(i,j,i*2);for(const a of [.4,1.5])hoop(g,shade(yarn[(i+j*3)%8],.8),(i-4)*.27,r,.02*sin(i*4+j),r*.98,.009,tau,14).rotation.set(a+i,a*2+j,0)}return g})
 // What one sees from the bench.
 const picture=group(north,.75,1.98,.05,0,'view');box(picture,C.oak,0,0,0,1.52,.84,.06);art(picture,0,0,.034,1.36,.68,c=>{c.scale(.5,1);for(const [col,d] of strokes){c.fillStyle=col;c.fill(new Path2D(d))}})
 // A sideboard with the samovar on it. The tea in it is seven years old, and the glasses are clean.
 const side=group(north,.75,0,.32);box(side,C.wood,0,.45,0,1.6,.86,.5);box(side,C.oak,0,.9,0,1.72,.06,.58);both(s=>{joiner.panel(side,C.wood,s*.4,.48,.25,.7,.68);ball(side,C.gold,s*.09,.5,.3,.025)})
 const urn=poke(group(side,-.35,.93,0,0,'samovar'),'metal',.02,['It has been hot since that Thursday.','“It’s strong by now,” says Bruno.'][0],'The samovar');mesh(urn,new T.LatheGeometry([[.13,0],[.14,.03],[.07,.07],[.08,.1],[.2,.2],[.22,.34],[.19,.46],[.12,.5],[.1,.53],[.13,.55],[.13,.57],[0,.58]].map(q=>new T.Vector2(...q)),22),C.gold,0,0,0);both(s=>hoop(urn,C.wood,s*.23,.36,0,.05,.014,tau,12));rod(urn,C.gold,[0,.17,.17],[0,.15,.3],.02);ball(urn,C.wood,0,.21,.26,.022)
 const pot=poke(group(side,.12,.93,.04,.5),'cloth',.05,'It is wearing a jumper. It has sleeves for the handle and the spout.','The teapot');ball(pot,0xf3e6cf,0,.13,0,.14,.12,.14);rod(pot,0xf3e6cf,[.1,.1,0],[.25,.2,0],.025);hoop(pot,0xf3e6cf,-.17,.13,0,.06,.014,tau,12);yarns.cap(pot,.04,.2,.13,7)
 const glasses=poke(group(side,.52,.93,.02),'plates',.03,'Eleven. He has washed them every day.','Tea glasses');for(let i=0;i<11;i++){const x=(i%4-1.5)*.1,z=((i>>2)-.8)*.11;cyl(glasses,0xe2ecec,x,.055,z,.034,.11,.028,10);cyl(glasses,C.gold,x,.03,z,.038,.05,.034,10)}
 // The table by the stove, and what he wrote down.
 const round3=group(room,-.3,0,-1.4);cyl(round3,C.oak,0,.71,0,.56,.05,.55,28);cyl(round3,C.wood,0,.36,0,.05,.68,.08,12);for(let i=0;i<3;i++){const a=i*2.1;rod(round3,C.wood,[0,.16,0],[.4*sin(a),.02,.4*cos(a)],.035)}
 const book=group(round3,.08,.735,.06,.35,'brunoDiary');both(s=>{const p=box(book,0xfbf3df,s*.145,.05,0,.28,.03,.38);p.rotation.z=s*.09;const c=box(book,0x5b3f7c,s*.15,.03,0,.31,.014,.42);c.rotation.z=s*.09;for(let j=0;j<6;j++)box(book,0xb8a7a0,s*.145,.067+s*.0-(s<0?.0:0),-.13+j*.05,.2-.03*(j%3),.002,.007).rotation.z=s*.09});box(book,C.red,0,.045,0,.012,.05,.4)
 // It lies in a block of ice, in a puddle. Ice stays blue in any light.
 const ice=(o,opacity)=>{own(o);o.material=new T.MeshBasicMaterial({color:0x9fdcff,transparent:true,opacity});o.layers.enable(0);return o},block=ice(mesh(book,new T.BoxGeometry,0x9fdcff,0,.09,0),.6);block.scale.set(.74,.19,.54);ice(cyl(book,0xffffff,.02,.004,.02,.46,.004,.46,26),.5).scale.z=.8
 for(const [x,z,l] of [[-.3,-.17,.2],[-.25,-.19,.11],[.3,.2,.12]]){const r=box(book,0xffffff,x,.187,z,.018,.002,l);r.rotation.y=.8;own(r)}
 const mug=poke(group(round3,-.3,.735,-.12),'plates',.06,'It is warm. It is not yours.');cyl(mug,0xf3e6cf,0,.06,0,.06,.12,.05,16);cyl(mug,0x8a4a22,0,.118,0,.05,.008);hoop(mug,0xf3e6cf,.07,.06,0,.035,.01,tau,10);yarns.wrap(mug,.01,.08,.056,2,0,0,8)
 // Where one sits: a stool for him, an armchair for nobody in particular.
 const perch3=group(room,-2.62,0,1.86,2.15);stool(perch3,.32,.27,C.oak)
 const chair=poke(group(room,-2.45,0,-1.55,.75),'cloth',.01,'It sighs, and so does Bruno.','An armchair');box(chair,0x7a5a96,0,.28,0,.82,.34,.78);box(chair,0x8f6fae,0,.49,.05,.6,.12,.62);box(chair,0x7a5a96,0,.76,-.34,.82,.72,.16).rotation.x=-.14;both(s=>{box(chair,0x7a5a96,s*.38,.5,.02,.16,.34,.74);ball(chair,0x8f6fae,s*.38,.67,.38,.085);cyl(chair,C.wood,s*.33,.06,.32,.035,.12);cyl(chair,C.wood,s*.33,.06,-.32,.035,.12)});yarns.knit(chair,10,12,22,28,3,(u,v)=>{const s=v*1.5;return [(u-.5)*.62,s<.75?.4+s:1.16-.5*(s-.75)**2,s<.75?-.24-.1*s:-.32-.14*(s-.75)/.75-.06]});chair.userData.poke.sit=()=>[-2.41,.56,-1.51,.75,-.06]
 // His bed, along the wall with the door.
 const bed=poke(group(room,2.72,0,1.62),'cloth',.006,'It is made. He has made it two thousand times.','The bed');box(bed,C.wood,0,.24,0,.86,.3,2.1);box(bed,0xf3eadf,0,.44,0,.8,.14,2);both(s=>box(bed,C.wood,0,.5,s*1.06,.9,s>0?1:.72,.07));ball(bed,0xffffff,0,.56,.74,.32,.1,.2);yarns.knit(bed,12,12,34,64,0,(u,v)=>{const x=(u-.5)*1.16,d=max(0,abs(x)-.42);return [Math.sign(x)*(min(.42,abs(x))+d*.15)*1.03,.53+.02*sin(v*20)*cos(u*9)-d*1.6,-1.02+v*1.5]})
 // On hooks: a coat, a shovel, two odd mittens. The axe leans in the corner, with its cover on.
 {const g=group(east,1.55,1.9,.05);box(g,C.wood,0,0,0,1.5,.14,.05);for(let i=0;i<5;i++)rod(g,C.gold,[(i-2)*.3,-.02,.03],[(i-2)*.3,.03,.12],.014)
 for(const [i,l,w,kind,wo] of [[0,.62,.24,1,'A scarf. It is a short one. It is four metres.'],[1,.3,.15,4,'One mitten.'],[2,.3,.15,6,'The other one. It is not related.'],[4,.5,.26,7,'A jumper for something with six legs. He does not say what.']]){const o=poke(group(g,(i-2)*.3,-.02,.1),'cloth',.09,wo);ghost(o,0,-l/2,0,w,l,.12);yarns.knit(o,4,6,round(w/.05),round(l/.05),kind,(u,v)=>[(u-.5)*w*(.7+.3*(1-v)),-l*(1-v),.03*cos((u-.5)*pi)])}}
 const axe=poke(group(room,-2.98,0,-.62,.9),'wood',.05,'“It gets cold,” says Bruno. “It’s metal.”','The axe');rod(axe,C.oak,[.1,0,0],[-.12,1.05,0],.026);box(axe,C.steel,-.08,.98,.03,.05,.2,.24);yarns.knit(axe,10,4,20,5,1,(u,v)=>{const a=u*tau;return [-.08+.06*sin(a),.85+.26*v,.05+.17*cos(a)]},1)
 // Socks on a line over the stove.
 const line2=[[-3.05,2.45,-.5],[-1.6,2.5,2.65]];rod(room,0xe9d9c0,...line2,.008);count(6,i=>{const t=.2+i*.115,p=line2[0].map((v,j)=>mix(v,line2[1][j],t)),o=poke(group(room,...p,.44+pi/2),'cloth',.16,['Dry.','Nearly dry.','Its other half is on Bruno.','Dry.','A small one. Something is coming along nicely.','Dry since Tuesday.'][i]),w=skein(o),l=.34-.12*(i===4);w.knit(o,8,8,12,round(l/.045),i,(u,v)=>{const a=u*tau,f=clamp((.38-v)/.38);return [.055*sin(a),-l*(1-v)*(1-.12*f),.035*cos(a)+.14*f*f*(cos(a)>0?1:.35)]},1);ghost(o,0,-l/2,.04,.16,l,.2);return o})
 // A lamp over the table. A tall screen looks at the desk from behind it, so it steps aside for that.
 const above=[own(rod(room,0x54404f,[-.3,3,-1.4],[-.3,2.3,-1.4],.012))],shade2=own(mesh(room,new T.CylinderGeometry(.09,.3,.22,18,1,true),0x7a5a96,-.3,2.2,-1.4));shade2.material=new T.MeshLambertMaterial({color:0xb98ad0,side:T.DoubleSide});above.push(shade2,own(ball(room,0xffe3a0,-.3,2.12,-1.4,.07)));const lamp2=new T.PointLight(0xffcf8a,5,4.4);room.add(lamp2);lamp2.position.set(-.3,1.95,-1.4)

 // ── The window ──
 // Three panes, and frost on all of them. The one in the middle has kept the star that used to hang there.
 const PANE=.86,TALL=1.12,wide3=3*PANE,sash=group(south,0,2.1,.02)
 const fern=(c,x,y,l,a,deep)=>{const X=x+l*sin(a),Y=y-l*cos(a);c.lineWidth=.004+.007*deep;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.5*sin(a-.14),y-l*.5*cos(a-.14),X,Y);c.stroke();if(deep)for(let i=1;i<7;i++){const t=i/7.5;for(const s of [-1,1])fern(c,x+l*t*sin(a),y-l*t*cos(a),l*.42*(1-t*.75),a+s*(.75+.1*sin(i)),deep-1)}}
 const icy=k.paint(c=>{
  c.translate(50,50);c.scale(100/wide3,100/TALL);const sky=c.createLinearGradient(0,-TALL/2,0,TALL/2);sky.addColorStop(0,'#8fb6da');sky.addColorStop(.62,'#dfeaf4');sky.addColorStop(.63,'#d2dff0');sky.addColorStop(1,'#a9c0e0');c.fillStyle=sky;c.fillRect(-2,-1,4,2)
  for(let i=0;i<9;i++){const x=-1.2+i*.31,h=.2+.1*abs(sin(i*2.7));c.fillStyle='#5d8296';c.beginPath();c.moveTo(x-h*.3,.2);c.lineTo(x,.2-h);c.lineTo(x+h*.3,.2);c.fill()}
  c.lineCap='round'
  for(let p=-1;p<2;p++){
   c.save();c.beginPath();c.rect(p*PANE-PANE/2,-TALL/2,PANE,TALL);c.clip();c.translate(p*PANE,0)
   // Behind the star the glass is only misted, and darker than what has frozen to it.
   c.fillStyle=p?'#e6f0f866':'#6f97bccc';c.fillRect(-1,-1,2,2);c.strokeStyle=p?'#ffffffd8':'#dcebf7b0'
   for(let i=0;i<(p?13:18);i++){const a=i/(p?13:18)*tau+p,w=PANE*.5,h=TALL*.5,q=1/max(abs(sin(a))/w,abs(cos(a))/h);fern(c,sin(a)*q,-cos(a)*q,p?.26+.14*sin(i*5):.13+.05*sin(i*3),a+pi+.35*sin(i*4),2)}
   if(!p){c.shadowColor='#fff';c.shadowBlur=6;unfolded(c,.4,frost,16,'#fbfdff');c.shadowBlur=0;c.strokeStyle='#a9c8e2a0';for(let i=0;i<8;i++){const a=i*pi/4;c.lineWidth=.004;c.beginPath();c.moveTo(.05*sin(a),.05*cos(a));c.lineTo(.36*sin(a),.36*cos(a));c.stroke()}}
   c.restore()
  }
 },wide3/TALL)
 const glass=group(sash,0,0,0,0,'frost');const panes=own(mesh(glass,new T.PlaneGeometry(wide3,TALL),icy,0,0,.03))
 for(let i=0;i<4;i++)box(sash,trim,(i-1.5)*PANE,0,.05,i%3?.06:.12,TALL+.14,.07);both(s=>box(sash,trim,0,s*(TALL/2+.05),.05,wide3+.24,.1,.08));box(sash,C.oak,0,-TALL/2-.12,.12,wide3+.5,.05,.26)
 both(s=>{const g=poke(group(sash,s*(wide3/2+.2),.68,.12),'cloth',.03,'He knitted them as well. They let the wind in, but slowly.','A curtain');yarns.knit(g,8,8,12,30,s>0?2:6,(u,v)=>[(u-.5)*.34*(1.1-.25*sin(v*pi)),-1.36*(1-v),.045*cos(u*tau*2)]);ghost(g,0,-.66,0,.34,1.3,.14)});rod(sash,C.wood,[-wide3/2-.45,.7,.12],[wide3/2+.45,.7,.12],.018)
 // His form is stuck to the left pane. He has to breathe on it.
 const form=own(group(sash,-PANE-.05,-.2,.055,.0,'bruno'));form.rotation.z=.1;box(form,0xf7f0dc,0,0,0,.34,.44,.006);art(form,0,0,.005,.34,.44,c=>{k.fill(c,'#f7f0dc');k.label(c,'OBSERVATIONS',50,16,11,'#8a7a86');k.line(c,'#b23a2c',4,12,17,88,17);k.label(c,'WISHES',50,34,14,'#4a3026');for(let i=0;i<4;i++)k.line(c,'#6b5a66',2.4,14,50+i*11,86-(i*17)%30,50+i*11)})

 // ── The table under it: paper, scissors and a lamp ──
 const desk=group(south,0,0,.5);joiner.board(desk,2.7,.84,.74,C.oak,C.wood,.08)
 const easel=group(desk,0,.84,.36);easel.rotation.x=-.62;box(easel,0x4f3f5e,0,.5,-.02,2.3,1.12,.035);both(s=>box(easel,C.oak,s*1.17,.5,0,.05,1.16,.07));box(easel,C.oak,0,-.06,.03,2.38,.05,.12);box(easel,C.oak,0,1.08,0,2.38,.05,.07)
 // The wedge lies with its point to the left. Its long fold is below, the other one above.
 const LEN=1.52,[PX,PY]=[-.76,-.17],put2=([x,y])=>[PX+y*LEN,PY+x*LEN],tip2=i=>put2(i?i<4?notch(0,i-1)[1]:i<7?notch(1,i-4)[1]:[polar(.8,0,1)[0]*.72,.86]:[0,.0])
 const tab=[[-.98,-.17],[-.36,-.42],[.0,-.42],[.38,-.42],[-.6,.33],[-.2,.36],[.2,.39],[.94,.16]]
 const shears=(c,x,y,r,col)=>{c.save();c.translate(x,y);c.rotate(-.6);c.scale(r,r);c.strokeStyle=col;c.lineWidth=.2;c.lineCap='round';for(const s of [-1,1]){c.beginPath();c.ellipse(-.5,s*.38,.24,.2,0,0,tau);c.stroke();c.beginPath();c.moveTo(-.3,s*.26);c.lineTo(.8,-s*.26);c.stroke()}c.restore()}
 const drawnBoard=canvas(1024,512,()=>{}),boardMap=new T.CanvasTexture(drawnBoard[0]);boardMap.anisotropy=8
 const drawBoard=a=>{
  const c=drawnBoard[1],s=1024/2.24,trail=(...pts)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,1024,512);c.setTransform(s,0,0,-s,512,256);c.lineJoin=c.lineCap='round'
  const shape=wedge(a.slice(0,8)).map(put2),fill=(dx,dy,col)=>{c.fillStyle=col;c.beginPath();shape.forEach(([x,y],i)=>i?c.lineTo(x+dx,y+dy):c.moveTo(x+dx,y+dy));c.closePath();c.fill()}
  // Eight layers, one on the other.
  fill(.02,-.03,'#0004');fill(.012,-.012,'#c9b8a0');fill(.006,-.006,'#e6dac4');fill(0,0,'#fffaf0')
  c.lineWidth=.007;c.strokeStyle='#d8c9b0';trail(put2(polar(a[0]?.14:.03,.004)),put2(polar(.95,.004)));trail(put2(polar(.03,.006,1)),put2(polar(a[7]?.6:.95,.006,1)))
  const cuts8=[[polar(.12,0),polar(.12,0,1)],...[0,1].flatMap(e=>[0,1,2].map(i=>notch(e,i))),[polar(.62,0,1),polar(1,0)]].map(l=>l.map(put2))
  cuts8.forEach((l,i)=>{
   const [x,y]=tab[i],on=a[i],m=i&&i<7?l[1]:l[0].map((v,j)=>(v+l[1][j])/2),e=hypot(x-m[0],y-m[1])
   c.lineWidth=.009;c.strokeStyle=on?'#ffd9a8':'#b9a6c8';c.setLineDash([]);trail(m,[x-(x-m[0])/e*.1,y-(y-m[1])/e*.1])
   if(!on){c.setLineDash([.026,.028]);c.lineWidth=.014;c.strokeStyle='#c8402c';trail(...l);c.setLineDash([])}
   c.fillStyle=on?'#e8703a':'#f6ecdc';c.beginPath();c.arc(x,y,.095,0,tau);c.fill();shears(c,x,y,.062,on?'#fff6dd':'#7a5a96')
  })
  boardMap.needsUpdate=true
 }
 const plan2=own(mesh(easel,new T.PlaneGeometry(2.24,1.12),boardMap,0,.5,.004));plan2.material.transparent=true;plan2.raycast=()=>{}
 const cuts3=tab.map(([x,y],i)=>{const g=parts(easel,'star',i,x,.5+y,.02);g.userData.kind='paper';ghost(g,0,0,0,i%7?.36:.3,.32,.05);if(i%7){const [u,v]=tip2(i);ghost(g,u-x,v-y+(i>3?.05:-.0),0,.19,.17,.05)}return g})
 // A strip of paper that says what comes next.
 const next=parts(easel,'star',8,.8,.06,.03),says=['UNFOLD','NEW SHEET'].map((s,i)=>{const g=own(group(next,0,0,0));box(g,i?0x2c7276:0xb23a2c,0,0,0,.62,.17,.02);art(g,0,0,.012,.6,.15,c=>{k.fill(c,i?'#2c7276':'#b23a2c');k.label(c,s,50,54,58,'#fff6dd')});return g});ghost(next,0,0,0,.66,.22,.06)
 // The star itself, on the table and later in the window. The same sheet serves for both.
 const drawnStar=canvas(512,512,()=>{}),starMap=new T.CanvasTexture(drawnStar[0]);starMap.anisotropy=4
 const drawStar=(a,n,t=1,lit)=>{const c=drawnStar[1];c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,512,512);c.translate(256,256);if(!lit){c.shadowColor='#2a184066';c.shadowBlur=10;c.shadowOffsetY=5}unfolded(c,236,a,n,'#fffaf0',t);c.shadowColor='#0000';c.lineWidth=2;c.strokeStyle=lit?'#e8a85c':'#d9c9ae';for(let i=0;i<n;i++){const q=i*NOTCH;c.beginPath();c.moveTo(0,0);c.lineTo(232*sin(q)*.6,-232*cos(q)*.6);c.globalAlpha=.4;c.stroke();c.globalAlpha=1}starMap.needsUpdate=true}
 const opened=own(group(easel,0,.62,.09)),leaf=mesh(opened,new T.PlaneGeometry(.98,.98),starMap,0,0,0);leaf.material.transparent=true;opened.userData.as=()=>'part/star/tile8'
 const hangs=own(group(sash,0,0,.13)),paper2=mesh(hangs,new T.PlaneGeometry(.88,.88),starMap,0,0,0);paper2.material=new T.MeshBasicMaterial({map:starMap,transparent:true,color:0xffe9b8,side:T.DoubleSide});rod(hangs,0xe9d9c0,[0,.4,0],[0,.68,0],.004)
 const halo=mesh(hangs,new T.PlaneGeometry(1.9,1.9),0xffffff,0,0,-.03);halo.material=new T.MeshBasicMaterial({map:k.paint(c=>{const g=c.createRadialGradient(50,50,0,50,50,50);g.addColorStop(0,'#ffcf7a');g.addColorStop(.35,'#a8662c');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,100,100)}),transparent:true,blending:T.AdditiveBlending,depthWrite:false});halo.raycast=()=>{};const glow3=new T.PointLight(0xffc878,0,4.6);hangs.add(glow3);glow3.position.set(0,0,.5)
 const lamp3=group(desk,1.22,.745,-.2);{const g=lamp3;cyl(g,C.gold,0,.03,0,.09,.06,.12,18);cyl(g,C.gold,0,.1,0,.035,.12,.05,12);ball(g,0xffd98a,0,.22,0,.055,.08,.055);cyl(g,0xe2ecec,0,.31,0,.03,.12,.06,14)}poke(lamp3,'glass',.03,'It has been trimmed every day, in case.','The lamp');lamp3.userData.own=true
 const cutter=poke(group(desk,-1.24,.745,.22,.6),'metal',.1,'“They’re my good ones,” says Bruno. “They’ve never cut anything but wool.”','Scissors');both(s=>{const o=hoop(cutter,0x7a5a96,s*.045,.012,.09,.035,.011,tau,14);o.rotation.x=pi/2;rod(cutter,C.steel,[s*.03,.012,.06],[-s*.03,.012,-.14],.011)})

 // ── Bruno indoors ──
 const inn=own(group(perch3,0,0,.18,0,'host'));inn.userData.who='Bruno';cyl(inn,C.wood,0,.62,0,.36,1.24);ball(inn,C.wood,0,1.5,0,.27);const him2=k.embody(inn,'bruno',stander),knitting2=habits.bruno(k,him2);k.people.push(inn)
 // What rolled under the stove when he had finished.
 const lostWool=own(group(room,-2.35,.02,1.02));ball(lostWool,yarn[0],0,.1,0,.1);hoop(lostWool,shade(yarn[0],.8),0,.1,0,.1,.008,tau,14);k.tube(lostWool,yarn[0],[[.05,.02,.05],[.25,.015,.2],[.4,.015,.05],[.62,.015,.22]],.008)

 // ── The boot, and the snow that flies ──
 const boot=own(group(glade,0,0,0));{const [x,z]=where[4],b=group(boot,0,0,0,.5);boot.userData.home=[x,1.07,z];cyl(b,0x6b4a38,0,.27,0,.13,.42,.115,14);ball(b,0x6b4a38,0,.1,.12,.115,.1,.2);box(b,0x3c2a24,0,.02,.09,.2,.05,.44);cyl(b,0xe6ddd0,0,.48,0,.145,.09,.14,14);for(let i=0;i<3;i++)rod(b,0xf3e6cf,[-.05,.2+i*.09,.125],[.05,.24+i*.09,.125],.01)}
 const key=own(group(boot,0,.52,0,.6));rod(key,C.gold,[0,-.1,0],[0,.16,0],.018);hoop(key,C.gold,0,.23,0,.07,.018,tau,18);box(key,C.gold,.045,-.05,0,.08,.03,.02);box(key,C.gold,.04,0,0,.06,.03,.02)
 const clods=count(9,i=>own(ball(out,WHITE,0,-50,0,.09+.03*(i%3)))),fly=(i,x,y,z)=>clods[i].position.set(x-out.position.x,y-out.position.y,z-out.position.z)
 const powder=count(4,()=>{const w=own(wisp(glade,0xffffff,0,0,0,1,.5));w.visible=false;return w})

 // ── The star from outside ──
 // It shines for whoever looks up from the valley, and it lies on the snow in front of the window.
 const beam=k.paint(c=>{const g=c.createRadialGradient(50,50,0,50,50,50);g.addColorStop(0,'#fff2c8');g.addColorStop(.12,'#ffc766');g.addColorStop(.4,'#7a4a1c');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,100,100)}),shine=map=>new T.MeshBasicMaterial({map,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 const flare=own(group(pane,.0,0,.3));{const m=mesh(flare,new T.PlaneGeometry(1,1),beam,0,0,0);m.material=shine(beam);const r=mesh(flare,new T.PlaneGeometry(1,1),beam,0,0,.01);r.material=shine(k.paint(c=>{c.fillStyle='#000';c.fillRect(0,0,100,100);c.translate(50,50);for(let i=0;i<8;i++){c.rotate(pi/4);const g=c.createLinearGradient(0,0,0,-50);g.addColorStop(0,'#ffd98a');g.addColorStop(1,'#000');c.fillStyle=g;c.beginPath();c.moveTo(-2.4,0);c.lineTo(0,i%2?-32:-50);c.lineTo(2.4,0);c.fill()}}));for(const o of [m,r]){o.raycast=()=>{};o.layers.enable(1)}}
 const spill=own(mesh(out,sheet(36,36,(u,v)=>{const x=S.hut[0]+.1+(u-.5)*(3.4+6*v),z=S.hut[1]+2.5+v*8.5;return [x-out.position.x,ground(x,z)-out.position.y+.16,z-out.position.z]}),beam,0,0,0));spill.material=new T.MeshBasicMaterial({map:k.paint(c=>{c.clearRect(0,0,100,100);c.translate(50,50);c.shadowColor='#ffb45a';c.shadowBlur=20;unfolded(c,42,frost,16,'#ffdc9c')}),transparent:true,opacity:.42,depthWrite:false});spill.raycast=()=>{};spill.layers.enable(1)
 const lantern=new T.PointLight(0xffc06a,0,9);pane.add(lantern);lantern.position.set(0,.1,1.2)

 // ── Down the hill ──
 const TABLE=[S.table[0]-1.9,S.table[1]-1.5,-.5],rider=own(group(seat5,0,.47,.02));rider.visible=false;const pip2=group(rider,-.3,0,.1),mica2=group(rider,.62,.42,-.3);let ride=-1
 {box(pip2,C.cream,0,.3,0,.2,.6,.2);const f=k.embody(pip2,'pip',stander);f.sits=.25;f.lap=1.35;f.group.position.y=-.52;k.mica(mica2);mica2.scale.setScalar(.8)}
 const glide=u=>{const p=track.getPointAt(clamp(u)),q=track.getTangentAt(clamp(u)),y=ground(p.x,p.z),l=hypot(q.x,q.z),d=ground(p.x+q.x/l*.6,p.z+q.z/l*.6)-ground(p.x-q.x/l*.6,p.z-q.z/l*.6);return [p.x,y,p.z,atan2(q.x,q.z),-Math.atan(d/1.2)]}
 const seatAt=(x,y,z,turn,tip=0,roll=0)=>{seat5.position.set(x-out.position.x,y-out.position.y,z-out.position.z);seat5.rotation.order='YXZ';seat5.rotation.set(tip,turn,roll)}
 // How far it has come at `t`: away with a shove, over the line where the snow ends in a leap, and slower and slower over the grass.
 const pace=t=>{const s=span(t,.1,.94);return s<.72?.80*(s/.72)**1.55:.80+.2*(1-(1-(s-.72)/.28)**2.2)},leap=u=>{const h=span(u,.55,.64);return 1.1*4*h*(1-h)}
 const sparks=count(10,i=>{const m=own(mesh(out,new T.SphereGeometry(.026,6,4),0xffffff,0,-50,0));m.material=new T.MeshBasicMaterial({color:i%2?0xffd05c:0xff8a3c});m.castShadow=false;return m})

 // ── Films ──
 // A camera that goes from place to place: when it is there, where it is, what it looks at and how far it opens.
 const seen=(c,o,lens)=>{const [x,y,z]=c.map((v,n)=>v-o[n]),d=hypot(x,y,z);return [...o,atan2(x,z),Math.asin(y/d),2*d*Math.tan(lens*pi/360)/max(1,1.08*innerHeight/innerWidth),lens]}
 const flight=(...keys)=>t=>{let i=1;while(i<keys.length-1&&t>keys[i][0])i++;const [a,p,q,l=40]=keys[i-1],[b,P,Q,L=40]=keys[i],e=soft(span(t,a,b));return seen(p.map((v,n)=>mix(v,P[n],e)),q.map((v,n)=>mix(v,Q[n],e)),mix(l,L,e))}
 const spotOf=(o,...at)=>o.localToWorld(new V(...at)).toArray(),score=list=>{let n=0;return t=>{while(n<list.length&&t>=list[n][0])list[n++][1]()}}
 // How far a film has got, for `paint`.
 let shown={}
 const film=(id,{tone:beep})=>{
  shown={};const end=o=>({...o,draw(t){shown[id]=t;o.draw(t);if(t>=1)shown={}}})
  if(id==='tracks'){
   const at=spotOf(glade,...boot.userData.home),far=spotOf(glade,1.2,2.6,5.6),near=spotOf(glade,where[4][0]-.4,2.05,where[4][1]+2.5)
   return end({time:4200,fly:flight([0,far,[at[0],at[1]-.3,at[2]],44],[.5,far,[at[0],at[1]-.2,at[2]],40],[1,near,[at[0],at[1]+.25,at[2]],34]),draw:score([...count(5,i=>[.06+i*.09,()=>beep(110+i*14,.12,0,.05)]),[.55,()=>{beep(196,.2,0,.06);beep(294,.3,.05,.05)}],[.74,()=>beep(147,.12,0,.08)],[.82,()=>{beep(1568,.7,0,.04);beep(2093,.6,.09,.03)}]])})
  }
  if(id==='guest'){
   const [x,z]=onLawn(company()),o=spotOf(yard,x,1.05,z)
   return end({time:4000,fly:flight([0,[o[0]-3.4,o[1]+1.8,o[2]+3.4],[o[0],o[1]-.2,o[2]],40],[1,[o[0]+1,o[1]+.35,o[2]+3.1],[o[0]+.1,o[1]+.05,o[2]],38]),draw:score([[.12,()=>beep(262,.1,0,.04)],[.3,()=>beep(330,.1,0,.04)],[.5,()=>{beep(392,.3,0,.05);beep(523,.4,.08,.04)}],[.72,()=>beep(988,.25,0,.04)]])})
  }
  if(id==='star'){
   const o=spotOf(sash,0,0,0),e=spotOf(easel,0,.6,.1)
   return end({time:4400,fly:flight([0,[o[0]+.1,1.62,.7],[e[0],1.3,e[2]],44],[.55,[o[0],1.75,.9],[o[0],1.85,o[2]],42],[1,[o[0]-.25,1.9,1.25],[o[0],2,o[2]],40]),draw:score([[.1,()=>beep(523,.1,0,.03)],[.5,()=>beep(247,.1,0,.05)],[.66,()=>[523,659,784,1047,1319].forEach((f,i)=>beep(f,.9,i*.07,.04))]])})
  }
  if(id==='arm'){
   // From the window backwards over the whole valley, as far as the garden.
   const o=spotOf(pane,0,0,.1),{tilda}=k.who,t=tilda?.host?tilda.host.getWorldPosition(new V).toArray():[S.tilda[0],S.tilda[2],S.tilda[1]]
   return end({time:6200,fly:flight([0,[o[0]+1.5,o[1]+.2,o[2]+4.5],o,40],[.2,[o[0]+2.6,o[1]+1.6,o[2]+11],[o[0],o[1]-.4,o[2]],42],[.78,[t[0]+1.6,t[1]+3.4,t[2]+7.4],[o[0]+1.2,o[1]-3.5,o[2]],46],[1,[t[0]+1.5,t[1]+2.7,t[2]+6.2],[t[0]-.2,t[1]+2.1,t[2]],46]),draw:score([[.02,()=>beep(784,.8,0,.03)],[.2,()=>beep(659,.9,0,.03)],[.42,()=>beep(523,1,0,.03)],[.72,()=>tilda?.lift?.()],[.78,()=>{beep(392,.5,0,.05);beep(587,.7,.1,.04)}]])})
  }
  if(id==='bench'){
   const hear=score([[.02,()=>beep(180,.5,0,.05)],[.09,()=>beep(120,.3,0,.07)],...count(9,i=>[.16+i*.045,()=>beep(480+i*46,.06,0,.025)]),[.53,()=>{beep(440,.3,0,.05);beep(660,.4,.04,.04)}],[.6,()=>beep(98,.25,0,.1)],...count(10,i=>[.61+i*.028,()=>beep(900+(i*37)%5*160,.05,0,.022)]),[.94,()=>[392,523,659].forEach((f,i)=>beep(f,.4,i*.09,.05))]])
   return end({time:6200,draw(t){ride=t;hear(t);if(t>=1)ride=-1},fly(t){
    const [x,y,z,a]=glide(pace(t)),e=soft(span(t,0,.16)),q=soft(span(t,.86,1)),turn=a+pi+mix(2.2,.34,e)-q*1.1+.16*sin(t*9)*e,d=mix(5.4,3.6,e)+q*2.6,h=mix(1.7,1.15,e)+q*.7
    return seen([x+sin(turn)*d,y+h+leap(pace(t))*.5,z+cos(turn)*d],[x,y+.75+leap(pace(t))*.7,z],mix(40,66,e)-q*22)
   }})
  }
 }

 // ── How things stand ──
 // Which square the guest was built on. A save from before that has him in the corner.
 const company=()=>{const i=pushed(k.pieces.guest||[]).findIndex(v=>v%10000===321);return i<0?20:i}
 // Where each of the three balls is by now, how large it is and what it lies on, and which patches of snow are left.
 const rolled=a=>{const list=balls.map(({home})=>({p:home,on:[],n:1})),snow=new Set([13,15,22]);for(const m of a){const f=m/25|0,t=m%25,b=list.filter(q=>q.p===f).sort((u,v)=>v.on.length-u.on.length)[0];if(!b)continue;b.on=list.filter(q=>q.p===t).sort((u,v)=>u.on.length-v.on.length);b.p=t;if(!b.on.length&&snow.delete(t))b.n=min(3,b.n+1)}return {list,snow}}
 // What some weather has done to something, for as long as it lasts: from 0 up to 1 and back again.
 const felt={},touchy={trough:spots8[6],well:spots8[2],cup,friend,seat,stove,samovar:urn,goat,hare,post:spots8[0]}
 let clock=0,open='',nights3=[0,0,1],stop4=[0],seenStar='',seenBoard='',tossed=-9e3,trodden5=[0,1,false,-9e3]
 const felled=(n,jar,long=7000)=>{const f=felt[n];if(!f||f[0]!==jar)return 0;const t=(clock-f[1])/long;return t>1?0:min(1,t*9)*min(1,(1-t)*4)}
 const well=spots8[2],hostAt=[bruno,0,1.15,0,.9,.08,2],told5=[told,0,1.15,0,.9,.08,2]
 const BENCH='part/bench/tile0'
 const outside=(ease,now,s)=>{
  const {D,still,pieces,pick,view,focus,az,far}=s,dt=min(.1,(now-clock)/1000)||0,live=!still&&far<30,sway=(v,a)=>still?0:a*sin(now*.001*v);clock=now;open=view;hostAt[0]=bruno
  // ── The clearing ──
  const a=pieces.tracks||tracks.start(),at=k.pip.at,near=hypot(at.x-S.clearing[0],at.z-S.clearing[1])<8.5,here=view==='tracks'||focus==='tracks'
  if(a[3]!==nights3[1])nights3=[nights3[1],a[3],still||!here?1:0]
  if(nights3[2]<1){nights3[2]=min(1,nights3[2]+dt/.95);s.again()}
  world.common.nights=[...nights3,0]
  // What flies up where the wind has just got to.
  powder.forEach((w,i)=>{const t=nights3[2],q=(i-1.5)*2.3;w.visible=t<1&&t>.02;if(w.visible){w.position.set((t*1.5-.75)*WIDE+q*.35,.5+.5*t+.15*i,q+MID);w.scale.setScalar(.8+.9*t+.15*i);w.material.opacity=.5*(1-t)}})
  const digs=shown.tracks,tossing=(now-tossed)/1500
  sled.position.y=ease(sled.position.y,max(0,3-max(0,a[3]))*INCH);flags3.forEach((g,i)=>{
   const p=a[i],[x,z]=p<0?g.userData.home:[where[p][0]+(where[p][0]>2?-.95:.95),where[p][1]+.42],up=pick===9+i?.45:0;g.visible=!!D.fine
   g.position.x=ease(g.position.x,x);g.position.z=ease(g.position.z,z);g.position.y=ease(g.position.y,(p<0?0:max(0,3-max(0,a[3]))*INCH)+up);g.rotation.z=ease(g.rotation.z,pick===9+i?.12:p<0?.06*(i-1):0)
  })
  // ── Bruno comes along when somebody looks at the clearing ──
  const asked=!D.tracks&&(here||near)||digs!==undefined||tossing<1,by=shown.guest!==undefined
  gone=still?asked?path:0:clamp(gone+(asked?1:-1)*dt*3.4,0,path);if(gone>0&&gone<path)s.again()
  let turn=walkTo(gone);if(D.star&&gone<=0)knitting(false)
  if(digs!==undefined){const [x,z]=where[4],p=glade.localToWorld(new V(x+1.05,0,z+.75));bruno.position.set(p.x-out.position.x,p.y-out.position.y+.1,p.z-out.position.z);turn=LEAN-2.2;const q=digs<.55?1:0;he.rest=q?{chest:[.6+.12*sin(digs*60),0,0],armR:[-1.1+.5*sin(digs*60),0,.1],armL:[-1.1-.5*sin(digs*60),0,-.1],foreR:[-.5,0,0],foreL:[-.5,0,0]}:{armR:[-2.2,0,-.3],armL:[-2.2,0,.3]}}
  else if(by){const [x,z]=onLawn(company()),t=shown.guest;bruno.position.set(yard.position.x+x-.55,yard.position.y+.05,yard.position.z+z-.75);turn=.55;knitting(false);he.rest=t<.55?{chest:[.18,0,0],armR:[-1.45,.3+.2*sin(t*30),0],foreR:[-.4,0,.3],armL:[-1.45,-.3-.2*sin(t*30),0],foreL:[-.4,0,-.3]}:{}}
  else if(he.rest.armR&&gone>0)he.rest={}
  if(tossing<1)he.rest={chest:[.5*sin(tossing*pi),0,0],armR:[-1.5*sin(tossing*pi),0,.1],armL:[-1.5*sin(tossing*pi),0,-.1]}
  he.waves=!still&&gone<=0&&D.star&&hypot(at.x-S.hut[0]-3.5,at.z-S.hut[1])<9&&now%9000<2600
  bruno.rotation.y+=atan2(sin(turn-bruno.rotation.y),cos(turn-bruno.rotation.y))*(still||digs!==undefined||by?1:min(1,dt*7))
  told.name=D.tracks?'':'inch'
  // The boot. A wrong peg brings one up as well, only without a key.
  boot.visible=!!D.tracks&&(digs===undefined||digs>.42)||tossing<1;key.visible=digs!==undefined
  {const [x,y,z]=boot.userData.home,t=digs===undefined?1:soft(span(digs,.42,.74)),p=tossing<1?where[stop4[0]]:null;if(p){const u=clamp(tossing);boot.position.set(mix(p[0]+.5,3.2,u),1.6*sin(u*pi)+.35,mix(p[1]+.5,4.9,u));boot.rotation.set(u*9,0,u*4)}else{boot.position.set(mix(x+.7,x,t),mix(.1,y,t)+1.5*sin(t*pi),mix(z+.8,z,t));boot.rotation.set(t<1?t*tau:0,.4+(t<1?t*tau:0),0)}}
  if(tossing<1)s.again()
  const p3=digs!==undefined?spotOf(glade,where[4][0]+.7,.2,where[4][1]+.8):tossing<1?spotOf(glade,where[stop4[0]][0]+.5,.3,where[stop4[0]][1]+.5):null,u3=digs!==undefined?digs*7%1:tossing
  clods.forEach((_,i)=>{const t=(u3+i*.13)%1,q=i*2.4;p3&&(digs===undefined||digs<.6)?fly(i,p3[0]+sin(q)*t*1.5,p3[1]+2.6*t*(1-t)*(1+i%3*.4),p3[2]+cos(q)*t*1.5):fly(i,0,-60,0)})

  // ── The lawn ──
  const g=pieces.guest||[],{list,snow}=rolled(g),standing=!!D.guest&&(shown.guest===undefined||shown.guest>.22),now5=pushed(g);[13,15,22].forEach((p,i)=>{const o=drift[i],v=ease(o.scale.y,snow.has(p)&&!D.guest?1:.01);o.scale.y=v;o.visible=v>.02})
  balls.forEach((b,i)=>{
   const {p,on,n}=list[i],[x,z]=onLawn(p),low=on.reduce((h,q)=>h+SIZE[q.n]*1.72,0),r=SIZE[n],o=b.g.position,first=!b.s,X=first?x:ease(o.x,x),Z=first?z:ease(o.z,z),dx=X-o.x,dz=Z-o.z,d=hypot(dx,dz)
   b.s=first?r:ease(b.s,r);b.b.scale.setScalar(b.s);b.g.visible=!standing;b.g.userData.at=p
   if(!first&&d>1e-4){const h=d/b.s/2,q=[dz/d*sin(h),0,-dx/d*sin(h),cos(h)],{x:u,y:v,z:w,w:c}=b.b.quaternion;b.b.quaternion.set(q[3]*u+q[0]*c+q[1]*w-q[2]*v,q[3]*v-q[0]*w+q[1]*c+q[2]*u,q[3]*w+q[0]*v-q[1]*u+q[2]*c,q[3]*c-q[0]*u-q[1]*v-q[2]*w)}
   o.set(X,first?low+r*.96:ease(o.y,low+r*.96),Z)
  })
  const held=view==='guest'&&!D.guest&&pick>=0&&pick<25&&now5[pick]%10000?pick:-1
  ways4.forEach(({x,z,o})=>{const i=held+x+z*5,ok=held>=0&&abs(i%5-held%5)<2&&i>=0&&i<25&&!!roll(now5,held,i),[X,Z]=onLawn(max(0,held));o.visible=ok;o.position.set(X+x*SQUARE,now5[i]%10000?1:.14,Z+z*SQUARE)})
  {const [a,b,no,t]=trodden5,u=(now-t)/1700,[x,z]=onLawn(a),d=[b%5-a%5,floor(b/5)-floor(a/5)];feet2.visible=view==='guest'&&u<1;if(u<1&&!still)s.again();feet2.position.set(x-d[0]*(no?SQUARE:.2),.14,z-d[1]*(no?SQUARE:.2));feet2.rotation.y=atan2(-d[0],-d[1]);feet2.material.color.set(no?0xff5a3c:0x3f5a9a);feet2.material.opacity=still?1:1-u**3}
  friend.visible=standing;if(standing){const [x,z]=onLawn(company()),t=shown.guest??1;friend.position.set(x,.04,z);friend.children.forEach(o=>{if(o.userData.late)o.visible=t>o.userData.late});nose4.rotation.x=pi/2+.9*felled('friend',SUN,14000);friend.rotation.z=sway(9,.04)*felled('friend',WIND)}
  tea.forEach((w,i)=>{const t=still?.5:(now/2600+i*.5)%1;w.visible=standing&&far<30&&w.parent.visible&&(shown.guest??1)>.7;w.position.y=.66+t*.4;w.scale.setScalar(.05+.07*t);w.material.opacity=.4})
  undo.visible=view==='guest'&&!D.guest

  // ── Animals ──
  const ox=out.position,away=(p)=>{const u=p.x+ox.x-at.x,v=p.z+ox.z-at.z;return (u*sin(az)+v*cos(az))/hypot(u,v)>.35&&hypot(u,v)>5}
  if(now-moved>9000&&!view&&away(goat.position)){const i=(stands+1)%perches.length;if(away(perches[i][0]())){moved=now;climb(i)}}
  billy.shakes=felled('goat',SNOW,2600)>.1;goat.rotation.z=sway(2.1,.12)*felled('goat',WIND);springy.startled=now-(felt.hare?.[1]??-9e3)<1800;thief.flies=here&&nights3[2]<1

  // ── What stands about ──
  const windy=felled('cup',WIND);cup.rotation.x=sway(1.3,.05)+sway(6,.7)*windy
  bucket.position.y=still?0:.03*sin(now*.0011);bucket.rotation.z=sway(1.1,.05)+sway(7,.5)*felled('well',WIND);pail.scale.y=.05+.95*max(felled('well',RAIN,16000),felled('well',SNOW,16000));pail.visible=pail.scale.y>.06
  smoke.forEach((w,i)=>{w.visible=!!D.tracks&&far<70;const t=still?.2+i*.18:(now/6000+i/5)%1;w.position.set(.1+.5*t*t+.12*sin(t*7+i),2.45+t*2.6,.1*sin(t*5));w.scale.setScalar(.14+.42*t);w.material.opacity=.42*(1-t)})

  // ── Under the snow ──
  const m=pieces.bench||bench.start(),things=[seat5,woken,small,barrow,lost]
  // The part goes by the heap as long as there is one, then by the bench that was under it.
  heapsAt[0].name=m[0]||D.bench?'':BENCH;seat5.name=m[0]&&!D.bench?BENCH:'seat'
  mounds.forEach((o,i)=>{const melted=m[i]||!i&&D.bench,v=ease(o.scale.y,melted?i===4?.32:.01:1);o.scale.set(.8+.2*v,v,.8+.2*v);o.visible=v>.03&&!(D.bench&&!i);const h=1-v,[x,y,z,tip]=cover[i],g=things[i];if(i){g.position.set(x*(1-h),y*(1-h)+(i===4?.12:0),z*(1-h));g.rotation.x=tip*(1-h)}else if(ride<0&&!D.bench){const [X,Z]=heaps[0],q=.95;seatAt(X+z*(1-h)*sin(q),ground(X,Z)+y*(1-h),Z+z*(1-h)*cos(q),q,tip*(1-h))}})
  if(ride>=0){
   const u=pace(ride),[x,y,z,turn,tip]=glide(u),up=leap(u),fast=span(ride,.12,.4)*(1-span(ride,.84,.95)),end=soft(span(u,.93,1));seatAt(mix(x,TABLE[0],end),y+up+.02*sin(ride*150)*fast,mix(z,TABLE[1],end),mix(turn,TABLE[2]+pi*0,end),tip*(1-end)-.25*(up>0?cos(span(u,.55,.64)*pi):0),.08*sin(ride*26)*fast)
   rider.visible=true
   const snowy=u<.56;clods.forEach((_,i)=>{const t=(ride*9+i*.111)%1,q=i%2?1:-1;snowy&&fast>.1?fly(i,x+q*(.8+t*.9)*cos(turn)-sin(turn)*t*2.6,y+1.5*t*(1-t)*(1+i%3*.5),z-q*(.8+t*.9)*sin(turn)-cos(turn)*t*2.6):fly(i,0,-60,0)})
   sparks.forEach((o,i)=>{const t=(ride*11+i*.1)%1,q=i%2?.72:-.72,on=!snowy&&u<.97&&up<=0;o.position.set(on?x+q*cos(turn)-sin(turn)*(t*1.7-.4)-ox.x:0,on?y+.06+.9*t*(1-t)*(1+i%3*.4)-ox.y:-60,on?z-q*sin(turn)-cos(turn)*(t*1.7-.4)-ox.z:0)})
  }else{rider.visible=false;for(const o of sparks)o.position.y=-60;if(D.bench)seatAt(TABLE[0],ground(...TABLE),TABLE[1],TABLE[2])}

  // ── The light in the window ──
  if(hung!==!!D.star){hung=!!D.star;outlook.draw(256)}
  flare.visible=spill.visible=hung;lantern.intensity=hung?14:0
  if(hung){const p=flare.getWorldPosition(new V),d=hypot(at.x-p.x,at.z-p.z),front=soft((at.z-p.z+3)/6),size=mix(1.7,7.5,span(d,6,80))*(1+sway(1.7,.03));flare.rotation.y=clamp(atan2(at.x-p.x,at.z-p.z),-1.2,1.2);flare.scale.set(size,size,1);for(const o of flare.children)o.material.opacity=front*mix(.35,1,span(d,5,26));flare.children[1].rotation.z=.12*sin(now*.0003)}
  if(live)s.stir()
 }
 let spread=0,wool5=true
 const within=(ease,now,s)=>{
  const {D,still,pieces}=s,dt=min(.1,(now-clock)/1000)||0,sway=(v,a)=>still?0:a*sin(now*.001*v),a=pieces.star||star.start(),t=shown.star,done=!!D.star;clock=now;open=s.view
  // The paper opens in eight quick steps, two layers at a time.
  const want=a[8]||done?16:0;if(spread!==want){spread=want<spread||still||done?want:min(want,spread+dt*22);s.again()}
  if(!done&&a.join('')!==seenBoard){seenBoard=a.join('');drawBoard(a)}
  const n=max(2,floor(spread/2)*2),look=(done?frost:a.slice(0,8)).join('')+n+done;if(spread&&look!==seenStar){if(seenStar&&!done&&n>2)s.beep([0,.1]);seenStar=look;drawStar(done?frost:a,n,1,done)}
  plan2.visible=!a[8]&&!done;for(const g of [...cuts3,next])g.visible=!done;says[0].visible=!a[8];says[1].visible=!!a[8]
  const fly2=t===undefined?0:soft(span(t,.06,.5));opened.visible=spread>0&&(!done||t<.5);opened.position.set(0,.5,.12)
  if(fly2){const p=easel.worldToLocal(sash.localToWorld(new V(0,0,.14)));opened.position.lerp(p,fly2)}opened.rotation.x=.62*fly2
  hangs.visible=done&&(t===undefined||t>=.5);const lights=done?t===undefined?1:span(t,.62,.92):0;halo.material.opacity=.7*lights;panes.material.color.setRGB(mix(1,.5,lights),mix(1,.46,lights),mix(1,.62,lights));paper2.material.color.setRGB(mix(.72,1,lights),mix(.72,.84,lights),mix(.8,.5,lights));hangs.rotation.y=sway(.7,.06);glow3.intensity=hangs.visible?7*lights:0
  for(const o of above)o.visible=s.view!=='star'
  lamp3.visible=!done||t<.6;form.visible=done
  // He sits until he has something to do.
  if(wool5===done){wool5=!done;knitting2(wool5)}
  const helps=t!==undefined&&t<.7;hostAt[0]=inn;inn.position.set(...helps?[0,0,0]:[0,0,.18]);
  if(helps){const p=perch3.worldToLocal(new V(-1.02,0,1.5));inn.position.copy(p);inn.rotation.y=pi-1.9;him2.rest={armR:[-1.3-1.2*fly2,0,-.15],armL:[-1.3-1.2*fly2,0,.15]}}else{inn.rotation.y=0;if(done)him2.rest={}}
  lostWool.visible=done;if(k.who.tilda?.away)k.who.tilda.lift(false)
  const wet=felled('stove',RAIN,9000);glow.intensity=(9+(still?0:1.1*sin(now*.007)+.7*sin(now*.0173)))*(1-wet)*(1+.5*felled('stove',WIND));embers.visible=wet<.5
  steam.forEach((w,i)=>{const u=still?.3+i*.2:(now/2600+i/3)%1;w.position.set(.02+.05*sin(u*6+i),2+u*.55,.1);w.scale.setScalar(.05+.1*u);w.material.opacity=.42*(1-u)})
  s.stir()
 }

 // ── All together ──
 for(const p of [...spots8,...squares,...heapsAt])p.userData.kind??='snow'
 {const dip=ghost(well,0,1.2,0,1.7,1.7,1.5);dip.name='well';dip.userData.as=well.userData.as=()=>open==='tracks'?'part/tracks/tile2':'well'}
 for(const [i,g] of heapsAt.entries())g.userData.poke={sound:'snow',turn:0,words:D=>D.bench?under[i]||'This is where it was.':'A heap of snow. It has something in it. Everything up here has something in it.'}
 k.batch(T,[out,room,north,south,east],[])
 for(const f of knits)f();words.done(written)
 k.who.bruno=bruno;k.who.mast=mast;k.who.bench=seat5;k.who.snowman=friend
 const v5=new V,beside5=(p,q)=>p>=0&&(abs(p-q)===5||abs(p-q)===1&&floor(p/5)===floor(q/5)),NIGHT=['Fresh snow. Nobody has been here yet.','Last night.','Two nights ago.','Three nights ago.','Grass.']
 return {
  spots:[[glade,'tracks',0,1.2,0],[bruno,'inch',0,2,0],[bruno,'host',0,2,0],[yard,'guest',0,1.2,0],[seat,'bench',0,1.5,0],[easel,'star',0,1.2,.1],[glass,'frost',0,.3,.1],[picture,'view',0,.5,0],[book,'brunoDiary',0,.4,0],[form,'bruno',0,.3,0],[inn,'host',0,2,0]],
  targets:{tracks:[glade,0,.4,0,LEAN,.8,11],guest:[yard,0,.4,0,0,.75,8.6],star:[desk,0,1.5,.1,pi,.12,2.8],inch:told5,host:hostAt,frost:[glass,0,0,0,pi,0,1.7],view:[picture,0,0,0,0,0,1.8],brunoDiary:[book,0,.1,0,.35,.85,1],bruno:[form,0,0,0,pi,0,.9]},
  machines:{tracks:[glade,0,.4,.1,LEAN,.92,10.4,11],guest:[yard,-.35,.3,.3,0,.98,7.2,7.5],star:[desk,0,1.66,.1,pi,.2,2.15,2.45]},
  looks:{lit:[sash,.1,-.12,0,pi+.12,.02,2.3],yard:[hut,1.2,1.6,.6,1.02,.1,8.4],boot:[boot,0,.3,0,LEAN+.2,.35,2.4],company:[friend,.1,1.1,0,.35,.08,3.2],get arm(){return [k.who.tilda.host,0,1.75,0,1.05,.1,4]},stove:[room,-2.5,1.05,1.75,2.1,.04,2.5],arrived:[out,TABLE[0]-out.position.x,ground(...TABLE)+.7-out.position.y,TABLE[1]-out.position.z,.5,.16,5]},
  drags:{tracks:{carry:i=>i>8&&flags3[i-9]},guest:{trace:(a,p)=>p,starts:(i,a)=>pushed(a)[i]%10000>0,only:(i,a,p)=>p<0||p>24?pushed(a)[i]%10000>0:beside5(p,i)},star:{trace:()=>-1,only:(i,a)=>i<8&&!a[i]}},
  gates:[],film,rain(id,jar,at){let n=touchy[id]?id:'',least=1.7;if(!n)for(const key in touchy){const d=touchy[key].getWorldPosition(v5).distanceTo(at);if(d<least){least=d;n=key}}if(n)felt[n]=[jar,performance.now()]},
  busy:(view,D,still)=>!still,
  operate(id,i,a,api){
   const {jar,drag,pick,tone:beep}=api,from=pick()
   if(id==='tracks'){
    if(jar>=0){const r=tracks.tap(a,i,api);if(jar===WIND)beep(300,.4,0,.03);return r||NIGHT[a[3]+1]}
    if(i>8){const n=i-9;if(!drag&&a[n]>=0){a[n]=-1;pick(-1)}else pick(from===i?-1:i);return}
    if(i===8){pick(-1);return drag?undefined:'Snow. There is more of it underneath.'}
    const r=tracks.tap(a,i,{peg:from>8?from-9:-1});pick(-1);if(typeof r==='string'){stop4=[i];tossed=performance.now();return {no:r}}
    const n=a.slice(0,3).indexOf(i);return r||(n<0?'':'Peg '+(n+1)+' stands by the '+places[i]+'.')
   }
   if(id==='guest'){const r=guest.tap(a,i,api);if(jar<0&&i<25&&from!==i&&beside5(from,i)&&(typeof r!=='string'||/^Somebody/.test(r)))trodden5=[from,i,typeof r==='string',performance.now()];if(typeof r==='string'){if(drag)pick(from);return {no:r}}if(jar<0&&i<25&&from>=0&&pick()===i)beep(150+20*(i%4),.09,0,.05);return r}
   if(id==='star'&&i<8)beep(720,.05,0,.04)
   return rules[id].tap(a,i,api)
  },
  paint(ease,now,s){s.room===HUT?within(ease,now,s):outside(ease,now,s)}
 }
}
