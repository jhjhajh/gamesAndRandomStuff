// What the walls wear. Each room of the house has a paper of its own, printed as one square that goes on over its edges,
// in tones of the wall's colour. The working rooms have boards.
const {sin,cos,min,round,PI:pi}=Math
// A shade of a colour: below 1 darker, above it lighter.
const ink=(h,k,a=1)=>'rgba('+[16,8,0].map(s=>round(k<1?(h>>s&255)*k:(h>>s&255)+(255-(h>>s&255))*min(1,k-1)))+','+a+')'
const gold=0xe5a145
const LEAF='M0 0C5-3 6-10 0-16C-6-10-5-3 0 0Z',WREN='M-8 2C-8-4-3-8 3-7C5-10 10-10 11-6L14.5-5L11-3.6C10 3 5 6 0 6C-4 6-7 5-8 2Z',TAIL='M-6 1L-12.5-9.5L-8.5-10.5L-3-2Z',WING='M-4 0C-2-4 3-4 6-1C3 3-2 4-4 0Z'
const ACORN='M-4.6-1Q-5 7 0 10.5Q5 7 4.6-1Z',CUP='M-5.6-1Q0-8.5 5.6-1Q0 1.6-5.6-1Z',OAK='M0 0C3-2 2-5 5-6C8-7 8-11 5-12C8-14 6-18 3-18C3-22-3-22-3-18C-6-18-8-14-5-12C-8-11-8-7-5-6C-2-5-3-2 0 0Z'
const MOON='M4-8A8.6 8.6 0 1 0 4 8A6.8 6.8 0 1 1 4-8Z',STAR='M0-6L1.4-1.4L6 0L1.4 1.4L0 6L-1.4 1.4L-6 0L-1.4-1.4Z',PETAL='M0 0C6-4 7-12 0-15C-7-12-6-4 0 0Z'
export function papers({fill,dot,line,rand}){
 const form=(c,color,d)=>{c.fillStyle=color;c.fill(new Path2D(d))},put=(c,x,y,a,s,f)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);f();c.restore()}
 const all=(c,f)=>{for(const x of [-100,0,100])for(const y of [-100,0,100]){c.save();c.translate(x,y);f();c.restore()}}
 const each=(n,f)=>{for(let i=0;i<n;i++)f(i)}
 // A curve that comes back to where it began after a hundred.
 const vine=(c,color,w,f)=>line(c,color,w,...Array.from({length:51},(_,i)=>[f(i*2),i*2]).flat())
 const leaf=(c,x,y,a,s,color,rib)=>put(c,x,y,a,s,()=>{form(c,color,LEAF);line(c,rib,.8,0,-1,0,-12)})
 return {
  // The hall: wrens in a trellis.
  wren(c,h){
   fill(c,ink(h,1));const f=y=>25+23.6*sin(y*pi/50)
   all(c,()=>{
    for(const g of [f,y=>100-f(y)]){vine(c,ink(h,.72),1.5,g);each(10,i=>{const y=i*10+5,d=cos(y*pi/50),s=i%2?1:-1;leaf(c,g(y),y,(g===f?-1:1)*-.75*d+s*.85,.42,ink(h,s>0?1.22:1.14),ink(h,.8))})}
    for(const [x,y,s] of [[50,75,1],[0,25,-1]]){
     put(c,x,y+6,0,1,()=>{line(c,ink(h,.72),1.1,-17,9,-6,7.4,8,8.4,18,6);for(const [a,b,t] of [[-14,8.6,-1.9],[13,7,1.9],[17,6,1.2],[-9,7.6,-2.6],[8,8,2.7]])leaf(c,a,b,t,.4,ink(h,1.18),ink(h,.8))})
     put(c,x,y,0,1,()=>{c.scale(s,1);line(c,ink(h,.66),.9,-1,5,-2,13);line(c,ink(h,.66),.9,2.6,5,2.6,13);form(c,ink(h,1.24),TAIL);form(c,ink(h,1.3),WREN);form(c,ink(h,1.12),WING);dot(c,8,-5.6,.8,ink(h,.45))})
     put(c,x,y-26,0,.5,()=>form(c,ink(gold,1,.5),STAR))
    }
   })
  },
  // The living room: willow boughs with berries.
  bough(c,h){
   fill(c,ink(h,.86));const at=[y=>24+11*sin(y*pi/50),y=>74+11*sin(y*pi/50+2.4)],lean=[y=>.69*cos(y*pi/50),y=>.69*cos(y*pi/50+2.4)]
   all(c,()=>at.forEach((f,n)=>{
    vine(c,ink(h,.6),1.7,f)
    each(14,i=>{const y=i*100/14+n*3,s=i%2?1:-1,a=-lean[n](y)+s*(.9+.12*sin(i*2.6));leaf(c,f(y),y,a,1.05+.16*sin(i*1.7+n),ink(h,[1.2,1.06,1.13][i%3]),ink(h,.72))})
    each(5,i=>{const y=i*20+7+n*9,s=i%2?1:-1,x=f(y)+s*19;line(c,ink(h,.6),.8,f(y),y+3,x-s*5,y+3,x,y);for(const [u,v] of [[0,0],[2.8,-2.2],[-.4,-3.4]])dot(c,x+u,y+v,1.55,ink(0xe58a4c,1,.75))})
   }))
  },
  // The kitchen: glazed tiles, each with four petals.
  tile(c,h){
   fill(c,ink(h,1.42));each(16,i=>{const x=i%4*25,y=(i>>2)*25,k=.97+.09*rand()
    c.fillStyle=ink(h,k);c.fillRect(x+.55,y+.55,23.9,23.9);c.fillStyle=ink(h,k+.1);c.fillRect(x+.55,y+.55,23.9,1.1);c.fillRect(x+.55,y+.55,1.1,23.9)
    if((i+(i>>2))%2)put(c,x+12.5,y+12.5,0,.52,()=>{each(4,j=>{c.rotate(pi/2);form(c,ink(h,1.42),PETAL);put(c,0,0,pi/4,.72,()=>form(c,ink(0x315677,1,.4),LEAF))});dot(c,0,0,2.5,ink(gold,1,.85))})
    else for(const [u,v,a] of [[0,0,3],[24.9,0,-3],[24.9,24.9,-1],[0,24.9,1]])put(c,x+u,y+v,a*pi/4,.42,()=>{c.scale(1,-1);form(c,ink(h,1.24),PETAL);c.scale(1,-1);form(c,ink(h,1.24),PETAL)})
   })
  },
  // The study: stripes, and oak with acorns between them.
  oak(c,h){
   fill(c,ink(h,.94));c.fillStyle=ink(h,1.07);c.fillRect(0,0,50,100);for(const x of [0,50])for(const [u,k] of [[0,.62],[2.4,1.3],[-2.4,1.3]])line(c,ink(h,k),k<1?1.5:.6,x+u,0,x+u,100)
   all(c,()=>{for(const [x,y] of [[25,25],[25,75],[75,0],[75,50]]){
    vine(c,ink(h,.7,.22),.6,()=>x)
    for(const s of [-1,1]){put(c,x+s*2,y+8,s*1.05,.82,()=>{form(c,ink(h,1.28),OAK);line(c,ink(h,.8),.9,0,-1,0,-16)});put(c,x+s,y-6,s*.5,.62,()=>{form(c,ink(h,1.2),OAK);line(c,ink(h,.8),.9,0,-1,0,-16)})}
    put(c,x,y+9,0,.8,()=>{form(c,ink(gold,.92,.6),ACORN);form(c,ink(h,1.42),CUP)})
   }})
  },
  // The bedroom: moons, stars and lavender.
  night(c,h){
   fill(c,ink(h,.95))
   all(c,()=>{
    for(const [x,y] of [[25,25],[75,75]]){for(const a of [-.34,0,.34])put(c,x+a*7,y+15,a,1,()=>{line(c,ink(h,.68),.9,0,0,0,-25);each(6,i=>{for(const s of [-1,1])put(c,0,-11-i*2.9,s*.75,.3-i*.018,()=>form(c,ink(h,i%2?1.34:1.22),PETAL))});put(c,0,-4,a<0?-.9:.9,.5,()=>form(c,ink(h,1.12),LEAF))})}
    put(c,75,24,-.3,1.05,()=>form(c,ink(0xffe3a1,1,.42),MOON));put(c,25,76,.25,.95,()=>form(c,ink(0xffe3a1,1,.4),STAR))
    for(const [x,y,s] of [[50,50,.45],[0,0,.45],[50,6,.3],[4,48,.3],[84,34,.3],[62,16,.25],[36,66,.3],[14,86,.25]])put(c,x,y,0,s,()=>form(c,ink(0xffe3a1,1,.34),STAR))
   })
  },
  // The post office: letters on the wing.
  post(c,h){
   fill(c,ink(h,1));each(10,i=>{c.fillStyle=ink(h,i%2?1.07:.965);c.fillRect(i*10,0,10,100)})
   all(c,()=>{for(const [x,y,a] of [[25,25,-.2],[75,75,.2]])put(c,x,y,a,1,()=>{for(const s of [-1,1])for(const k of [0,1,2])put(c,s*7,-1+k*2.4,s*(1.05+k*.32),.92-k*.16,()=>form(c,ink(h,1.42-k*.07),LEAF));c.fillStyle=ink(h,1.6);c.fillRect(-8.5,-5.6,17,11.6);line(c,ink(h,.78),.9,-8.5,-5.6,0,1,8.5,-5.6);dot(c,0,1.2,1.7,ink(0xb94024,1,.8))});for(const [x,y] of [[75,25],[25,75]])put(c,x,y,0,.62,()=>form(c,ink(h,.8),STAR))})
  },
  // The clock tower: blocks of stone, some of them chipped.
  stone(c,h){
   fill(c,ink(h,.6));const rows=6,H=100/rows
   for(let r=0;r<rows;r++){let x=-8-9*rand();while(x<100){const w=min(108-x>30?18+13*rand():108-x,40),k=.86+.26*rand(),y=r*H,q=.9+1.1*rand();for(const a of [0,100]){
     c.fillStyle=ink(h,k*.8);c.beginPath();c.roundRect(x+a+.5,y+.5,w-1,H-1,1.8);c.fill();c.fillStyle=ink(h,k*1.12);c.beginPath();c.roundRect(x+a+.6,y+.6,w-1.9,H-2.1,1.7);c.fill();c.fillStyle=ink(h,k);c.beginPath();c.roundRect(x+a+1.3,y+1.4,w-2.9,H-3.3,1.4);c.fill()
     line(c,ink(h,k*.86),.4,x+a+w*.3,y+H*.3,x+a+w*.3+4*q,y+H*.36);line(c,ink(h,k*1.12),.4,x+a+w*.55,y+H*.66,x+a+w*.55+3*q,y+H*.62);dot(c,x+a+w*.7,y+H*.4,.5*q,ink(h,k*.84));dot(c,x+a+w*.25,y+H*.72,.4*q,ink(h,k*.84))}
    x+=w}}
  },
  // Boards, for the rooms where somebody works.
  board(c,h){
   each(6,i=>{const w=100/6,x=i*w,k=.93+.13*rand();c.fillStyle=ink(h,k);c.fillRect(x,0,w+.3,100)
    each(7,j=>{const u=x+1.6+j*2.1,a=.3+rand(),b=rand()*6;c.save();c.beginPath();c.rect(x+.7,0,w-1.4,100);c.clip();vine(c,ink(h,j%2?.8:1.13,.34),.35+.4*rand(),y=>u+a*sin(y*pi/50+b)+.4*sin(y*pi/25+j));c.restore()})
    if(i%2)put(c,x+w*.5,18+i*13,0,1,()=>{for(const [r,k] of [[3.1,.8],[2.2,1.06],[1.3,.62]]){c.fillStyle=ink(h,k,.7);c.beginPath();c.ellipse(0,0,r*.7,r,0,0,pi*2);c.fill()}})
    line(c,ink(h,.5),1,x,0,x,100);line(c,ink(h,1.2),.4,x+.9,0,x+.9,100);const y=i*37%100;line(c,ink(h,.55),.7,x,y,x+w,y);for(const u of [3,w-3])for(const v of [-2.4,2.4])dot(c,x+u,y+v,.55,ink(h,.4))
   })
  }
 }
}
// A wall from the floor up: panels as high as a chair, then the paper, and in the better rooms a painted band under the ceiling.
export function walls({T,box,mesh,paint,line,dot,c:C,...k}){
 const paper=papers({line,dot,...k}),hung={},bands=[]
 const band=paint(c=>{
  c.fillStyle='#1b3249';c.fillRect(0,0,100,100);c.scale(.5,1)
  for(const [y,w,s] of [[5,3,'#e5a145'],[95,3,'#e5a145'],[11.5,1,'#8f7a4c'],[88.5,1,'#8f7a4c']])line(c,s,w,0,y,200,y)
  // One wave, with a leaf in every bend.
  const f=x=>50+17*sin(x*pi/50);line(c,'#c98f45',3.2,...Array.from({length:101},(_,i)=>[i*2,f(i*2)]).flat())
  for(let i=0;i<4;i++){const x=25+i*50,s=i%2?1:-1;for(const [u,v,a,z] of [[-14,s*6,s*.7,1.5],[13,s*6,-s*.7,1.5],[0,s*13,0,1.9]]){c.save();c.translate(x+u,50+v*-1);c.scale(1,-s);c.rotate(a*-s);c.scale(z,z);c.fillStyle=u?'#e5a145':'#f6d38b';c.fill(new Path2D(LEAF));c.restore()}dot(c,x,50+s*31,3.4,'#b9503a')}
 },2);band.wrapS=T.RepeatWrapping;band.repeat.set(12,1)
 const gilded=new T.MeshLambertMaterial({map:band})
 function build(wall){
  box(wall,C.blue,0,2.19,-.084,8.38,4.4,.2)
  box(wall,C.navy,0,.59,.05,8.25,1.17,.1)
  for(let x=-4;x<=4;x+=.8){box(wall,0x2a4965,x,.66,.14,.07,.96,.07);if(x<3.9)for(const [w,h,d,s] of [[.6,.76,.03,0x223e59],[.47,.63,.065,0x294967]])box(wall,s,x+.4,.66,.1+d/2,w,h,d)}
  for(const [y,h,c] of [[.13,.17,C.dark],[1.16,.1,C.wood],[1.23,.036,C.gold],[4.22,.14,C.navy],[4.31,.038,C.gold],[4.43,.2,0x182c43]])box(wall,c,0,y,.015,8.46,h,.38)
  for(let x=-3.9;x<4;x+=.2)box(wall,0x31516f,x,4.1,.07,.1,.1,.13)
  for(const x of [-4.06,4.06]){box(wall,C.navy,x,2.2,0,.32,4.5,.4);box(wall,C.gold,x,2.2,.209,.025,4.25,.02)}
  const m=mesh(wall,new T.PlaneGeometry(8.1,.34),C.navy,0,3.87,.024);m.material=gilded;m.castShadow=false;wall.gilt=m;bands.push(m)
 }
 // The wall behind a close-up is longer, and the paper on it runs on.
 function lining(g){
  const long=new T.BoxGeometry,{array:a}=long.attributes.uv;for(let i=0;i<a.length;i+=2)a[i]=(a[i]-.5)*14/8.38+.5
  mesh(g,long,C.blue,0,2.19,-.084).scale.set(14,4.4,.2);box(g,C.navy,0,.59,-.04,14,1.17,.1);box(g,C.gold,0,1.21,-.04,14,.06,.13)
 }
 return {build,lining,wear(kind,color){
  const id=kind+color;if(!hung[id]){const map=paint(c=>paper[kind](c,color));map.wrapS=T.RepeatWrapping;map.repeat.set(6,3);hung[id]=new T.MeshLambertMaterial({map})}
  for(const m of bands)m.visible=!/board|stone/.test(kind);return hung[id]
 }}
}
