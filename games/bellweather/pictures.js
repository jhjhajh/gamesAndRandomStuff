// Paintings: the family album, what hangs on the walls of the house, what can be seen out of its windows, and the film.
// Every one is drawn on a sheet of 100 by 100. One that is not square is told so by `c.shape`, its width over its height.
const {sin,cos,abs,min,PI:pi}=Math
const FEATHER='M0 0C5-5 6.4-16 3.4-27C2-31.500-1.600-32-3-28C-6-18-5-6 0 0Z',KITE='M0-15L10-2L0 17L-10-2Z',LEAF='M0 0C5-3 6-10 0-16C-6-10-5-3 0 0Z',PINE='M0-24L5-15H2.600L7-8H3.600L9 0H-9L-3.600-8H-7L-2.600-15H-5Z'
const BIRD='M-15 3C-15-5-7-13 3-13.500C6-19 14-19.500 16-13L21-10.500L15.500-8.500C14.500 2 7 9 -2 9C-8 9-13 7.500-15 3Z'
export function pictures({fill,dot,line,label,rand}){
 const each=(n,f)=>{for(let i=0;i<n;i++)f(i)}
 const form=(c,color,d)=>{c.fillStyle=color;c.fill(new Path2D(d))},put=(c,x,y,a,s,f)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,abs(s));f();c.restore()}
 const down=(c,y,to,...stops)=>{const g=c.createLinearGradient(0,y,0,to);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g}
 const shine=(c,x,y,r,color,a='bb')=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+a);g.addColorStop(.35,color+'55');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
 // A stretch of land under the curve `f`, lit along its edge.
 const land=(c,f,to,...stops)=>{let top=99;c.beginPath();c.moveTo(-9,to);for(let x=-9;x<=109;x+=2){const y=f(x);top=min(top,y);c.lineTo(x,y)}c.lineTo(109,to);down(c,top,to,...stops);c.fill()}
 const cloud=(c,x,y,s,light,shade)=>{for(const [k,color] of [[.8,shade],[-.4,light]])for(const [a,b,r] of [[-9,1,3.2],[-4.500,-1.400,4.600],[1,-2.600,5.200],[6,-.6,4],[10,1.200,2.600]])dot(c,x+a*s,y+(b+k)*s,r*s,color);c.fillStyle=shade;c.fillRect(x-9*s,y+2.500*s,19*s,2.200*s)}
 const tree=(c,x,y,s,dark,light)=>{line(c,'#5a3a26',1.500*s,x,y,x,y-7*s);for(const [a,b,r] of [[-3.400,-8,3.800],[3.400,-8.500,3.900],[0,-12,4.600]])dot(c,x+a*s,y+b*s,r*s,dark);for(const [a,b,r] of [[-4.200,-9.400,2],[2.600,-10,2.100],[-1.200,-14,2.600]])dot(c,x+a*s,y+b*s,r*s,light)}
 const house=(c,x,y,w,h,wall,roof,pane)=>{c.fillStyle=wall;c.fillRect(x-w/2,y-h,w,h);c.fillStyle='#0002';c.fillRect(x+w*.22,y-h,w*.28,h);form(c,roof,'M'+(x-w*.62)+' '+(y-h+.4)+'L'+(x-w*.36)+' '+(y-h*1.700)+'H'+(x+w*.36)+'L'+(x+w*.62)+' '+(y-h+.4)+'Z');c.fillStyle=roof;c.fillRect(x+w*.12,y-h*1.950,w*.12,h*.5);for(const a of [-.27,.08])c.fillStyle=pane,c.fillRect(x+w*a,y-h*.66,w*.17,h*.32)}
 // Pip, seven years ago, and Grandpa. Their feet are at 0.
 const child=(c,up)=>{line(c,'#4a3020',2,-1.500,0,-1.500,-4);line(c,'#4a3020',2,1.500,0,1.500,-4);form(c,'#d9722c','M-3-11.500Q0-13.500 3-11.500L4.600-3.500H-4.600Z');line(c,'#d9722c',1.900,-2.400,-10.500,...up?[-5.500,-15.500]:[-5,-6]);line(c,'#d9722c',1.900,2.400,-10.500,5,up?-16:-6);dot(c,0,-15.400,3.500,'#f3c79f');form(c,'#6e4226','M-3.800-14.500C-5-20 4.500-21.500 3.900-14.500C3-17 1-17.200-.5-16.800C-2-16.600-3.200-16-3.800-14.500Z');line(c,'#fff1d6',1.600,-2.600,-12.200,2.600,-12.200)}
 const keeper=(c,reach)=>{line(c,'#33343c',2.600,-2,0,-2,-6);line(c,'#33343c',2.600,2,0,2,-6);form(c,'#77716a','M-4-19Q0-21.500 4-19L6-3.500H1L0-8L-1-3.500H-6Z');line(c,'#77716a',2.700,-3.300,-17.500,-6.400,-9);line(c,'#77716a',2.700,3.300,-17.500,...reach||[6.400,-9]);dot(c,0,-23,3.900,'#eebd96');form(c,'#f4efe6','M-3.800-23.500C-4-17.500 4-17.500 3.800-23.500C2-22 -2-22-3.800-23.500Z');form(c,'#1f3650','M-4.800-25C-4.600-30 4.600-30 4.800-25L5.800-24.200H-4.800Z')}
 // The print sits in a mat with its name under it. In there the measure is as wide as it is high.
 const plate=(c,name,f)=>{const w=100*c.shape-14;fill(c,'#fbf1da');c.save();c.beginPath();c.rect(7/c.shape,6,100-14/c.shape,71);c.clip();c.translate(7/c.shape,6);c.scale(1/c.shape,1);f(w);c.restore();c.strokeStyle='#b98a4a';c.lineWidth=.7;c.strokeRect(7/c.shape,6,100-14/c.shape,71);label(c,name,50,88.500,16,'#1c3650')}
 const album=[
  // The kite, over the ridge, with somebody small at the end of the string.
  ['KITE',(c,w)=>{
   down(c,0,60,'#e8825a','#f6b57a','#ffe6b0');c.fillRect(0,0,w,71);shine(c,16,44,34,'#fff3c8');dot(c,16,44,5.500,'#fff8dc');cloud(c,46,16,.7,'#ffe9cf','#f1b48e');cloud(c,8,24,.5,'#ffe2c0','#eda47c')
   land(c,x=>54+5*sin(x*.07+2),71,'#a88a86','#8d8a86');land(c,x=>66-13*Math.exp(-(((x-26)/22)**2)),71,'#8fae62','#4f8050')
   c.strokeStyle='#fff4dc';c.lineWidth=.5;c.beginPath();c.moveTo(27.900,41);c.quadraticCurveTo(44,42,48.500,23);c.stroke()
   put(c,49.500,18,.34,.74,()=>{form(c,'#c23b2a',KITE);form(c,'#e5593c','M0-15L10-2H0Z');form(c,'#f0b04a','M0-2H10L0 17Z');form(c,'#a32d22','M-10-2H0V17Z')
    c.strokeStyle='#8a5a31';c.lineWidth=.9;c.beginPath();c.moveTo(0,17);c.bezierCurveTo(8,24,-9,30,2,38);c.stroke();for(const [x,y,a] of [[2.600,21,.4],[-1.500,28,-.5],[-.6,34,.5]])put(c,x,y,a,1,()=>form(c,'#1f7f7a','M0 0L-4-2.500V2.500ZM0 0L4-2.500V2.500Z'))})
   put(c,24,53.500,0,.78,()=>child(c,true));put(c,15,56,0,.82,()=>keeper(c,[7,-13]))
  }],
  // Somebody has found an egg in the long grass.
  ['EGG',(c,w)=>{
   down(c,0,40,'#7fc3cf','#e6f2cf');c.fillRect(0,0,w,71);cloud(c,18,12,.8,'#ffffff','#cfe6e2');cloud(c,55,20,.5,'#ffffff','#cfe6e2');land(c,x=>31+4*sin(x*.08),71,'#7fb08a','#5c9a6c');for(const [x,s] of [[8,.6],[14,.45],[57,.7]])tree(c,x,36,s,'#3f7d5c','#6faf74');land(c,x=>38+2*sin(x*.11+2),71,'#9cc865','#4c8a4a')
   c.fillStyle='#2f5f3c66';c.beginPath();c.ellipse(w/2+2,61,18,4,0,0,2*pi);c.fill()
   put(c,w/2,44,-.16,1,()=>{const g=c.createRadialGradient(-5,-8,2,0,0,24);g.addColorStop(0,'#e4fbf2');g.addColorStop(.5,'#9fd8cf');g.addColorStop(1,'#4f9d9c');c.fillStyle=g;c.fill(new Path2D('M0-20C9-20 14.500-6 14.500 3.500C14.500 12 8 17 0 17C-8 17-14.500 12-14.500 3.500C-14.500-6-9-20 0-20Z'));each(26,i=>{const a=i*2.400,r=2+i*.44;if(r<13)dot(c,r*cos(a),r*sin(a)*1.150-1,.5+.55*rand(),i%3?'#8a5a3a99':'#5f3c2a99')});c.fillStyle='#fff9';c.beginPath();c.ellipse(-5.500,-9,2.200,4,.5,0,2*pi);c.fill()})
   each(46,i=>{const x=i*w/45,h=9+9*rand()-5*Math.exp(-(((x-w/2)/9)**2)),b=4*(rand()-.5);c.strokeStyle=['#3f7d46','#5f9f52','#86bb5c'][i%3];c.lineWidth=.9;c.beginPath();c.moveTo(x,72);c.quadraticCurveTo(x,72-h*.6,x+b,72-h);c.stroke()})
   for(const [x,y] of [[8,58],[53,60],[60,52],[15,63]]){each(5,i=>dot(c,x+1.600*cos(i*1.257),y+1.600*sin(i*1.257),1.100,'#fff7e6'));dot(c,x,y,1,'#e5a145')}
  }],
  // A nest in the oak, and three who are hungry.
  ['NEST',(c,w)=>{
   down(c,0,71,'#5fa9cf','#a8d8e4','#e8f4e4');c.fillRect(0,0,w,71);cloud(c,50,14,.8,'#ffffff','#cfe4ee');cloud(c,12,30,.55,'#ffffff','#cfe4ee');land(c,x=>62+3*sin(x*.09),71,'#8fc0a4','#7fb08a')
   for(const [a,wide] of [['#5a3826',6.500],['#7a4e32',4]]){c.strokeStyle=a;c.lineCap='round';c.lineWidth=wide;c.beginPath();c.moveTo(-4,62);c.quadraticCurveTo(26,52,w+4,57);c.stroke();c.lineWidth=wide*.55;c.beginPath();c.moveTo(42,55.500);c.quadraticCurveTo(54,46,60,31);c.stroke()}
   for(const [x,y,a,s] of [[61,32,.3,.62],[57,38,-1.200,.6],[60,40,1.300,.6],[52,46,-.7,.5],[4,58,.4,.6],[9,56,-.5,.55],[2,54,-.2,.5],[62,58,.8,.6],[56,56,.3,.5],[62,27,-.4,.5]])put(c,x,y,a,s,()=>{form(c,s>.55?'#3f7d5c':'#5c9a6c',LEAF);line(c,'#2c5f45',.8,0,-1,0,-12)})
   for(const x of [22,31,40])put(c,x,42-(x===31)*2,0,1,()=>{dot(c,0,0,4.600,'#2a4869');dot(c,0,1.800,3.500,'#fff1d6');form(c,'#e8963a','M-3.400-1.500L0-7.500L3.400-1.500Q0 1.500-3.400-1.500Z');form(c,'#b8432e','M-1.900-2L0-5.300L1.900-2Z');for(const s of [-1,1])dot(c,s*3,-.8,.75,'#0f1c2c')})
   form(c,'#7a5230','M12 44Q31 49.500 50 44Q47 58.500 31 58.500Q15 58.500 12 44Z');c.lineCap='round';each(60,i=>{const x=13+36*rand(),k=1-((x-31)/19)**2,y=45.500+12*rand()*k;line(c,['#a8763f','#5e3d22','#c99a5c'][i%3],.8,x-5,y+1.200*(rand()-.5),x+5,y+1.600*(rand()-.5))})
  }],
  // Mica’s first wing. It took all afternoon to hold still.
  ['WING',(c,w)=>{
   down(c,0,71,'#6a5a9c','#c89ac0','#ffd9b8');c.fillRect(0,0,w,71);each(18,i=>dot(c,rand()*w,rand()*30,.3+.4*rand(),'#fff3d0'));shine(c,52,16,20,'#fff0c0');dot(c,52,16,6,'#fff6da');cloud(c,14,16,.6,'#d9b8d8','#a886b8');land(c,x=>62+3*sin(x*.1+1),71,'#8a78a8','#6a5a8c')
   put(c,17,63,-.42,1,()=>{
    each(9,i=>put(c,2+i*1.900,-6+i*.6,1.300-i*.185,1.560-i*.03,()=>{form(c,i%2?'#23405f':'#1c3650',FEATHER);form(c,'#f6e2bd','M-2.600-26Q0-31 3.200-25Q0-28-2.600-26Z');line(c,'#5f86a0',.5,0,-1,.4,-25)}))
    each(9,i=>put(c,1+i*1.700,-6+i*.5,1.250-i*.16,.98-i*.02,()=>{form(c,i%2?'#1f8a84':'#177a78',FEATHER);line(c,'#7fd0c4',.6,0,-1,.4,-24)}))
    each(8,i=>put(c,0+i*1.600,-5+i*.4,1.150-i*.13,.52,()=>form(c,i%2?'#8fd6cc':'#5fb8b0',FEATHER)))
   })
   put(c,15,62,0,.92,()=>{form(c,'#1c3650',BIRD);form(c,'#fff1d6','M-9 6C-10-2 2-3 11-8C12 1 6 8.500-2 8.500C-6 8.500-8 7.500-9 6Z');dot(c,10,-13.500,2.300,'#fff1d6');dot(c,10.500,-13.500,1.300,'#0f1c2c');dot(c,11,-14,.45,'#ffffff')})
  }]
 ]
 return {
  album:i=>c=>plate(c,album[i][0],w=>album[i][1](c,w)),
  // The one that slipped out of the album: everybody on the ridge, brown with age.
  photo(c){
   fill(c,'#fff8e8');c.save();c.beginPath();c.rect(7,8,86,84);c.clip();down(c,8,60,'#d9b27c','#f7dfae');c.fillRect(0,0,100,92);dot(c,74,28,7,'#fff0cc')
   land(c,x=>62+6*sin(x*.06+1),92,'#b98d5a','#a67a4c');land(c,x=>74-9*Math.exp(-(((x-44)/30)**2)),92,'#96683f','#74492c')
   put(c,36,70,0,1.550,()=>keeper(c,[7,-14]));put(c,54,68,0,1.500,()=>child(c,true));put(c,70,72,0,.55,()=>{form(c,'#1c3650',BIRD);form(c,'#fff1d6','M-9 6C-10-2 2-3 11-8C12 1 6 8.500-2 8.500C-6 8.500-8 7.500-9 6Z')});put(c,83,22,.4,.55,()=>form(c,'#c23b2a',KITE));line(c,'#5a3a26',.6,62,45,80,30)
   c.globalCompositeOperation='color';fill(c,'#a5794a');c.restore()
  },
  // The ridge: two mountains and one shadow.
  ridge(c){
   down(c,0,74,'#e79a72','#f4c890','#fdeec4');c.fillRect(0,0,100,100);shine(c,75,25,30,'#fffbe0');c.fillStyle='#fffbe6';c.beginPath();c.ellipse(75,25,5.500,5.500*c.shape,0,0,2*pi);c.fill()
   put(c,0,0,0,1,()=>{c.scale(1/c.shape,1);cloud(c,24,17,.8,'#fff0d6','#eeb58c');cloud(c,150,40,.6,'#fff0d6','#f0c090')})
   for(const [x,y,s,a,b,snow] of [[34,22,32,'#4f7c98','#2f5876','#f6f1e6'],[60,36,26,'#7ba3b8','#50809a','#fbf3e2']]){
    form(c,a,'M'+(x-s)+' 74L'+(x-s*.42)+' '+(y+22)+'L'+x+' '+y+'L'+(x+s*.36)+' '+(y+20)+'L'+(x+s)+' 74Z');form(c,b,'M'+x+' '+y+'L'+(x+s*.36)+' '+(y+20)+'L'+(x+s)+' 74H'+(x+s*.1)+'L'+(x+s*.16)+' '+(y+30)+'L'+(x-s*.04)+' '+(y+18)+'Z')
    form(c,snow,'M'+x+' '+y+'L'+(x+s*.2)+' '+(y+11)+'L'+(x+s*.08)+' '+(y+9)+'L'+x+' '+(y+14)+'L'+(x-s*.08)+' '+(y+9)+'L'+(x-s*.2)+' '+(y+12)+'Z')}
   down(c,73,100,'#8fb872','#4f8656');c.fillRect(0,73,100,27);form(c,'#33604a','M3 73H86L22 97Z');each(9,i=>put(c,4+i*3.400+(i>4?52:0),76+i%3*2,0,1,()=>{c.scale(1/c.shape,1);c.scale(.42,.42);form(c,i%2?'#2c5f45':'#3f7d5c',PINE)}))
  },
  // The harbour light, on a calm day.
  beacon(c){
   down(c,0,66,'#6fb2cc','#d5ecdf');c.fillRect(0,0,100,66);cloud(c,22,20,1,'#ffffff','#d3e6e6');cloud(c,80,34,.7,'#ffffff','#d3e6e6');down(c,64,100,'#3f7f9c','#1f4f6e');c.fillRect(0,64,100,36);each(16,i=>line(c,'#bfe4e0aa',.7,rand()*92,68+i*2,rand()*6+94*rand(),68+i*2))
   form(c,'#5b4a45','M20 74L30 64L44 56H58L70 62L82 74Q50 80 20 74Z');form(c,'#7a675e','M30 64L44 56H50L40 74H22Z');form(c,'#6a9b63','M38 60L46 55.500H58L64 59L50 60.500Z')
   form(c,'#fdf3df','M42.500 57L46 26H54L57.500 57Z');form(c,'#d8c9ae','M51 57L51.500 26H54L57.500 57Z');for(const [y,h] of [[47,6],[34,6]])form(c,'#b94024','M'+(46-(y-26)*.113)+' '+y+'H'+(54+(y-26)*.113)+'L'+(54+(y+h-26)*.113)+' '+(y+h)+'H'+(46-(y+h-26)*.113)+'Z');c.fillStyle='#1c3650';c.fillRect(44.500,24.500,11,1.800);c.fillStyle='#ffe9a8';c.fillRect(47,18,6,6.500);form(c,'#b94024','M46 18L50 12.500L54 18Z')
   form(c,'#fff8e8','M76 62L76 46L86 62Z');form(c,'#8c482b','M72 64H90L87 68H75Z')
  },
  // What lies outside a window of the house, by day or late in the evening.
  view:(room,late)=>c=>{
   const [hill,near,shade]=late?['#5a5f8a','#3d4a70','#26345a']:['#9cc58a','#7fb35c','#4f8a4c'],pane=late?'#ffd884':'#3a5870',leaf=late?['#22304f','#33456a']:['#3f7d46','#76ad58'],roofs=late?['#4a3f5c','#5c4660','#3b3f60']:['#b8523a','#c9683f','#3c5f80'],plaster=late?['#7a6c84','#8a7488','#6a6888']:['#f3e2c0','#e8a98c','#9cc0b0']
   if(late){down(c,0,72,'#3a4570','#8d6f94','#e39a80','#ffcf96');c.fillRect(0,0,100,100);each(26,i=>dot(c,rand()*100,rand()*34,.25+.45*rand(),'#fff3d0'));shine(c,30,56,30,'#ffe2a8');dot(c,30,56,5,'#fff0cc');cloud(c,62,30,1,'#c08a9a','#7f6a94');cloud(c,20,20,.7,'#a87c98','#6a5c8a')}
   else{down(c,0,66,'#5aa8da','#a9d8ea','#fdf0cf');c.fillRect(0,0,100,100);shine(c,68,30,26,'#fffbe0');dot(c,68,30,5,'#fffdf0');cloud(c,30,24,1.200,'#ffffff','#cfe2ea');cloud(c,82,46,.8,'#ffffff','#d8e8ea');cloud(c,8,44,.7,'#ffffff','#d8e8ea')}
   // The sea lies behind everything.
   down(c,58,76,late?'#a87f94':'#6fb4cc',late?'#5a5f8a':'#a8d6d8');c.fillRect(0,60,100,20);each(9,i=>line(c,late?'#ffd9a888':'#ffffff99',.5,rand()*90,62+i*1.300,rand()*90+8,62+i*1.300))
   if(room===5){
    // The hill with the light on it, and boats.
    for(const [x,y,s] of [[16,66,.9],[40,63,.55]])put(c,x,y,0,s,()=>{form(c,late?'#d8b0b0':'#fff8e8','M.6-1V-14L8-1ZM-.6-3V-12L-5-3Z');form(c,'#8c482b','M-7 0H9L6 3.400H-4Z')})
    land(c,x=>74-26*Math.exp(-(((x-78)/20)**2)),100,hill,near);c.fillStyle=plaster[0];c.fillRect(71,42,15,7);form(c,late?'#4a7a80':'#5fa39a','M70 42A8.500 8.500 0 0 1 87 42Z');c.fillStyle=pane;c.fillRect(77,43.500,3,3.500);line(c,late?'#8a7488':'#d8c49a',1.200,60,68,68,62,64,57,73,52,72,49)
   }else if(room===4){
    // The town, and the clock over it.
    land(c,x=>66+3*sin(x*.06),100,hill,near);each(9,i=>house(c,6+i*11,72+i%3*2.500,11,8+i%2*2,plaster[i%3],roofs[(i+1)%3],pane));c.fillStyle=late?'#5c6080':'#8a9aa0';c.fillRect(44,34,12,36);form(c,roofs[2],'M42.500 34L50 22L57.500 34Z');dot(c,50,42,5,late?'#ffe9b0':'#fbf1da');line(c,'#1c3650',.9,50,38.500,50,42,52.500,43.500)
   }else if(room===7){
    // The mill beyond the river.
    land(c,x=>70-9*Math.exp(-(((x-40)/22)**2)),100,hill,near);form(c,plaster[0],'M33 64L36 40H46L49 64Z');form(c,roofs[0],'M35 40Q41 30 47 40Z');each(4,i=>put(c,41,41,.5+i*pi/2,1,()=>{line(c,'#6a452c',1.200,0,0,0,-19);c.fillStyle=late?'#a890a0':'#fff4dc';c.fillRect(.6,-18,4.600,13)}));for(const [x,y] of [[18,72],[76,70],[90,73]])house(c,x,y,13,8,plaster[x%3],roofs[x%2],pane)
   }else if(room===3||room===11){
    // The meadow with its sheep, or the line as it runs out of town.
    land(c,x=>64-12*Math.exp(-(((x-20)/16)**2))-7*Math.exp(-(((x-86)/18)**2)),100,hill,near);each(9,i=>put(c,8+i*3.600+(i>5?46:0),62-4*sin(i),0,.5+.12*(i%3),()=>form(c,leaf[i%2],PINE)))
   }else{
    // The lane, the station and its lamps.
    land(c,x=>66+2*sin(x*.07+1),100,hill,near);house(c,30,72,24,9,plaster[1],roofs[2],pane);house(c,74,70,15,9,plaster[0],roofs[0],pane);for(const x of [50,58,92])line(c,late?'#26304a':'#33465a',.9,x,74,x,60),dot(c,x,59,1.700,late?'#ffe2a0':'#fdf0cf');tree(c,12,74,1.300,...leaf)
   }
   // The garden, close by.
   land(c,x=>82+3*sin(x*.09+room),100,near,shade)
   if(room===3)for(const [x,y,s] of [[34,80,1],[52,77,.7],[66,82,.9]])put(c,x,y,0,s,()=>{line(c,'#2a2630',.9,-2.400,0,-2.400,-3);line(c,'#2a2630',.9,2.400,0,2.400,-3);for(const [a,b,r] of [[-2.600,-4,2.400],[0,-5,2.800],[2.800,-4,2.300]])dot(c,a,b,r,late?'#c8b0b8':'#fff6e4');dot(c,5.200,-5.200,1.600,'#2a2630')})
   if(room===11){for(const y of [86,91])line(c,late?'#a8a0b4':'#6f7f88',1,-2,y+4,102,y-6);each(26,i=>line(c,'#5a3a26aa',1.300,i*4,84+(25-i)*.4+1,i*4+2,93+(25-i)*.4))}
   tree(c,94,90,1.700,...leaf);each(40,i=>{const x=i*2.600;c.strokeStyle=leaf[i%2];c.lineWidth=.9;c.beginPath();c.moveTo(x,101);c.quadraticCurveTo(x,95,x+3*(rand()-.5),92-4*rand());c.stroke()});if(!late)each(9,i=>dot(c,6+i*10.500,93+4*rand(),.9,['#fff7e6','#f3b0a0','#ffe08a'][i%3]))
  },
  // Four lines of the bedtime song, for the piano.
  sheet:page=>c=>{fill(c,'#fbf3de');if(page<0)label(c,'Bedtime song',50,9,7,'#4a3a30');each(4,r=>{const y=22+r*20;each(5,i=>line(c,'#8a7a66',.45,8,y+i*2.400,92,y+i*2.400));line(c,'#4a3a30',.9,8,y,8,y+9.600);line(c,'#4a3a30',.9,92,y,92,y+9.600);each(9,i=>{const x=16+i*8.500,n=[4,2,3,1,0,2,4,3,1][(i+r*2+page+1)%9]*1.600+1;c.fillStyle='#2a2320';c.beginPath();c.ellipse(x,y+n,1.500,1.400*c.shape*.8,-.3,0,2*pi);c.fill();line(c,'#2a2320',.5,x+1.300,y+n,x+1.300,y+n-8);if(i%3===1)line(c,'#2a2320',1.100,x+1.300,y+n-8,x+9.800,y+[4,2,3,1,0,2,4,3,1][(i+2+r*2+page)%9]*1.600-7)})})},
  // The film: Grandpa pulls the lever under the hall clock, and the two lists stand on either side of him.
  film(c){
   fill(c,'#0f2a3c');const g=c.createRadialGradient(50,50,8,50,50,64);g.addColorStop(0,'#2f6076');g.addColorStop(1,'#0f2a3c00');fill(c,g)
   c.save();c.beginPath();c.rect(38.500,8,23,84);c.clip();down(c,8,92,'#7fb0b4','#bfe0d2');c.fillRect(38,8,24,84);each(6,i=>{c.fillStyle='#5f9aa055';c.fillRect(38+i*4,8,2,60)});down(c,66,92,'#3d6f80','#2c5566');c.fillRect(38,66,24,26);c.fillStyle='#8a6a48';c.fillRect(38,64.500,24,2.200)
   put(c,50,90,0,1.420,()=>{c.scale(1/c.shape,1);c.save();c.translate(0,-46);c.scale(1.060,1.060);dot(c,0,0,9.500,'#5a3826');dot(c,0,0,8,'#e5a145');dot(c,0,0,7,'#fff3d6');each(12,i=>dot(c,5.700*sin(i*pi/6),5.700*cos(i*pi/6),.45,'#1c3650'));line(c,'#1c3650',.9,0,0,2.800,-2.600);line(c,'#1c3650',.7,0,0,0,-5);c.restore();line(c,'#3a2418',1.400,7.500,-27,11.500,-33);dot(c,11.500,-33,1.500,'#b94024');put(c,-2,0,0,.98,()=>keeper(c,[9.500,-27]))});c.restore()
   c.strokeStyle='#ffdc8a';c.lineWidth=.6;c.strokeRect(38.500,8,23,84);each(13,i=>{c.fillStyle='#ffdc8a55';for(const y of [2,95.500])c.fillRect(3+i*7.600,y,3.200,2.600)})
  },
  child,keeper,cloud,down,land,shine,put,form
 }
}
