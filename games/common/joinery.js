// The finer work on the furniture: turned legs, fielded panels, handles, and the backs of the machines,
// which show since Pip's own eyes can walk round them.
const {sin,cos,min,PI:pi}=Math,each=(n,f)=>{for(let i=0;i<n;i++)f(i)},both=f=>{f(-1);f(1)}
// A colour that is a little darker or lighter.
export const tone=(h,k)=>[16,8,0].reduce((o,s)=>o|min(255,(h>>s&255)*k)<<s,0)
// From the floor up: a foot, a slim ankle, a belly, rings, a shaft. Each is how high, how long and how wide, above and below.
const turned=[[.025,.05,.8],[.075,.05,.62,.5],[.2,.2,1,.45],[.33,.06,.6,1],[.38,.04,.95],[.53,.26,.95,.6],[.69,.06,.6,.95],[.74,.04,1]]
export function joinery({group,box,cyl,disk,ball,rod,c:C}){
 const leg=(p,c,x,z,h,r=.1,y=0)=>{for(const [at,tall,a,b=a] of turned)cyl(p,c,x,y+at*h,z,r*a,tall*h,r*b,12);box(p,c,x,y+h*.88,z,r*1.9,h*.24,r*1.9)}
 // A raised field in a groove, on a surface that faces along z.
 const panel=(p,c,x,y,z,w,h)=>{box(p,tone(c,.72),x,y,z+.008,w,h,.016);box(p,tone(c,.95),x,y,z+.015,w-.06,h-.06,.03);box(p,tone(c,1.18),x,y,z+.025,w-.2,h-.2,.05)}
 // A knob on a plate.
 const pull=(p,x,y,z,r=.05)=>{disk(p,tone(C.gold,.8),x,y,z,r*1.3,.02);disk(p,C.gold,x,y,z+r*.6,r*.45,r);ball(p,C.gold,x,y,z+r*1.6,r)}
 // The edge of a top that has been rounded off all the way round.
 const nose=(p,c,x,y,z,w,d,r)=>{both(s=>{rod(p,c,[x-w/2,y,z+s*d/2],[x+w/2,y,z+s*d/2],r);rod(p,c,[x+s*w/2,y,z-d/2],[x+s*w/2,y,z+d/2],r);both(q=>ball(p,c,x+s*w/2,y,z+q*d/2,r))})}
 // A table on four turned legs, with a rail under the top.
 const board=(g,w,d,h,top=C.oak,c=C.wood,r=.1)=>{
  both(a=>both(b=>leg(g,c,a*(w/2-r*1.9),b*(d/2-r*1.9),h-.05,r)))
  both(s=>{box(g,c,0,h-.13,s*(d/2-r*1.9),w-r*5,.16,.05);box(g,c,s*(w/2-r*1.9),h-.13,0,.05,.16,d-r*5)})
  box(g,tone(top,.82),0,h-.025,0,w-.08,.05,d-.08);box(g,top,0,h+.045,0,w,.09,d)
 }
 return {leg,panel,pull,nose,board}
}
// What the big pieces of Chapter I get on top of their plain shapes.
export function finish(k,{sink,stove,bed,projector,mirror,stairs}){
 const {T,group,mesh,box,cyl,disk,ball,rod,c:C}=k,{panel,nose}=joinery(k),turn=(g,a)=>group(g,0,0,0,a),{gold,cream,wood,oak,navy,dark,teal,steel}=C
 // The sink stands in the middle of the kitchen, so it has a back and two sides.
 {const back=turn(sink,pi);each(3,i=>panel(back,teal,(i-1)*1.18,.8,.88,1.08,1.14));both(s=>{const g=turn(sink,s*pi/2);each(2,i=>panel(g,teal,(i-.5)*.86,.8,1.81,.78,1.14))})
 box(sink,0x1c4a4d,0,.07,0,3.68,.14,1.82);box(sink,tone(cream,.86),0,1.455,0,3.72,.05,1.87);nose(sink,cream,0,1.54,0,3.8,1.95,.08)
 both(s=>{box(sink,cream,0,1.65,s*.64,2.14,.11,.08);box(sink,cream,s*1.03,1.65,0,.08,.11,1.2);cyl(sink,gold,s*.36,1.72,-.8,.05,.2,.07,12);each(2,i=>rod(sink,gold,i?[s*.36-.12,1.83,-.8]:[s*.36,1.83,-.92],i?[s*.36+.12,1.83,-.8]:[s*.36,1.83,-.68],.028));ball(sink,s<0?C.red:0x4a8fc0,s*.36,1.86,-.8,.045)})
 cyl(sink,steel,0,1.679,0,.1,.008,.1,16);cyl(sink,gold,0,1.65,-.76,.13,.07,.17,16);ball(sink,gold,0,2.48,-.76,.12);cyl(sink,gold,0,2.45,.06,.1,.16,.12,16)}
 // An oven door with a window, a rail for the cloth and a row of dials.
 {box(stove,dark,0,.05,0,2.4,.1,1.3);box(stove,gold,0,.72,.755,1.7,.74,.02);box(stove,0x14283c,0,.72,.765,1.62,.66,.02);box(stove,gold,0,.72,.775,.98,.4,.02);box(stove,0xf2a24a,0,.72,.78,.9,.32,.02);each(4,i=>box(stove,0x14283c,0,.6+i*.08,.795,.9,.012,.01))
 rod(stove,gold,[-.76,1.17,.88],[.76,1.17,.88],.034);both(s=>rod(stove,gold,[s*.66,1.17,.74],[s*.66,1.17,.88],.026));each(3,i=>box(stove,[cream,C.red,cream][i],.3+i*.09,.98,.915,.09,.4,.015))
 each(5,i=>{disk(stove,gold,(i-2)*.44,1.43,.71,.085,.03);disk(stove,navy,(i-2)*.44,1.43,.74,.055,.05);box(stove,cream,(i-2)*.44,1.455,.768,.014,.05,.01)})
 nose(stove,tone(cream,.92),0,1.6,0,2.48,1.38,.045);each(2,i=>{const x=i?.62:-.62;cyl(stove,tone(i?teal:oak,.8),x,1.78,0,.41,.05,.41);cyl(stove,tone(i?teal:oak,1.15),x,2.2,0,.415,.04,.415);cyl(stove,tone(gold,.85),x,2.35,0,.3,.05,.42)})}
 // Posts and panels for the bed, and a quilt sewn from patches.
 {const back=[turn(bed,pi/2),turn(bed,-pi/2)];for(const g of back)each(4,i=>panel(g,wood,(i-1.5)*1.08,.56,1.38,1,.74));each(2,i=>panel(bed,wood,(i-.5)*1.3,.56,2.255,1.2,.74));box(bed,dark,0,.05,0,2.7,.1,4.4);box(bed,oak,0,1.03,2.27,2.86,.08,.12)
 each(3,i=>panel(bed,wood,(i-1)*.8,1.72,-2.21,.74,.72));box(bed,oak,0,2.17,-2.29,2.6,.09,.24);cyl(bed,oak,0,2.2,-2.29,.3,.1,.42,20)
 both(s=>{for(const [y,r] of [[2.24,.115],[2.05,.13],[1.3,.125],[1.1,.115]])cyl(bed,gold,s*1.28,y,-2.26,r,.05,r,12)})}
 // The projector from behind: a plate, a grille, brass corners and rubber feet.
 {const g=turn(projector,pi);panel(g,navy,0,.52,.42,1.36,.78);each(6,i=>box(g,0x0e1c2b,-.24,.36+i*.065,.475,.6,.026,.02));disk(g,gold,.36,.56,.475,.15,.02);disk(g,0x0e1c2b,.36,.56,.49,.115,.02);each(3,i=>{rod(g,gold,[.36,.56,.505],[.36+.1*sin(i*2.1),.56+.1*cos(i*2.1),.505],.012)});disk(g,gold,.36,.56,.51,.03,.03)
 both(a=>both(b=>{for(const y of [.05,.99])box(projector,gold,a*.79,y,b*.39,.1,.1,.1);cyl(projector,dark,a*.7,-.01,b*.32,.06,.06,.07,10)}));both(s=>box(projector,gold,s*.825,.52,0,.012,.06,.7))
 for(const x of [-.63,.63]){rod(projector,navy,[x*.7,1,-.06],[x,1.53,-.06],.055);rod(projector,navy,[x*1.25,1,-.06],[x,1.53,-.06],.055)}}
 // The dial in the study: a ring of beads, spokes behind it, and a turned foot.
 {const g=group(mirror,0,2,0,pi),ring=(p,r,t,z)=>mesh(p,new T.TorusGeometry(r,t,8,56),gold,0,0,z)
 ring(mirror,.9,.045,2);mirror.children.at(-1).position.set(0,2,.09);ring(g,.9,.045,.09);ring(g,.6,.03,.1);disk(g,tone(gold,.72),0,0,.096,.84,.02);disk(g,navy,0,0,.105,.58,.02);each(12,i=>{const a=i*pi/6;rod(g,gold,[.2*sin(a),.2*cos(a),.115],[.86*sin(a),.86*cos(a),.115],i%3?.012:.026);ball(g,C.light,.73*sin(a+pi/12),.73*cos(a+pi/12),.11,.032)});disk(g,gold,0,0,.13,.2,.05);ball(g,gold,0,0,.15,.12,.12,.07)
 for(const [y,h,r,b=r] of [[.05,.1,.72],[.13,.06,.66,.71],[.44,.06,.5,.6],[.5,.06,.22,.34],[.58,.1,.12,.2],[.95,.05,.15],[1.02,.05,.12]])cyl(mirror,y<.45?tone(wood,y>.1?1.1:.9):gold,0,y,0,r,h,b,28);ball(mirror,gold,0,.78,0,.17,.14,.17)}
 // The side of the stairs.
 {const g=turn(stairs,pi/2);each(6,i=>panel(g,wood,-1.98+i*.61,.17+i*.185,-2.06,.52,.26+i*.37))}
}
