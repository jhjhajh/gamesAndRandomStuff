// What grows: crowns made of leaves, firs, bushes and flowers.
// A crown is a few round lumps, dark inside. Leaves hang over them like shingles, and all of them take the light as one round thing.
const {sin,cos,sqrt,min,max,hypot,PI:pi}=Math
const clamp=v=>min(1,max(0,v)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),plus=(a,b,s)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s],unit=v=>{const l=hypot(...v)||1;return v.map(n=>n/l)},over=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]

export function greens(k){
 const {T,mesh,ball,rod}=k;let seed=41;const rnd=()=>(seed=seed*16807%2147483647)/2147483647
 const ink=c=>{const q=new T.Color(c);return [q.r,q.g,q.b]},leaves=[0x1d5a4a,0x3f8f4c,0x9dca44].map(ink),fir=[0x174a42,0x2a6f52,0x5f9f5e].map(ink)
 const tone=(list,t)=>{t=clamp(t)*(list.length-1);const i=min(list.length-2,t|0);return mix(list[i],list[i+1],t-i)}
 // Corners, colours and the way each of them looks, collected into one shape. `core` counts what is always drawn, even far away and as a shadow.
 const sheaf=()=>{
  const p=[],c=[],n=[],index=[],late=[]
  return {p,index,late,dot:(q,l,i)=>{p.push(...q);n.push(...l);c.push(...i);return p.length/3-1},
   done(){const g=new T.BufferGeometry(p,null,[...index,...late]);g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.green=true;g.late=late.length;return g}}
 }
 // One leaf from its stalk `a` towards `way`, folded a little along its middle.
 const leaf=(s,list,a,way,out,long,wide,light,col)=>{
  const side=unit(over(way,out)),up=unit(over(side,way)),mid=plus(a,way,long*.42),i=s.dot(a,light,col.map(v=>v*.5)),j=s.dot(plus(plus(mid,side,wide),up,wide*.35),light,col),l=s.dot(plus(a,way,long),light,col.map(v=>v*1.22+.012)),m=s.dot(plus(plus(mid,side,-wide),up,wide*.35),light,col)
  list.push(i,j,l,i,l,m)
 }
 // `lumps` holds the middle, the width and the height of each.
 function crown(lumps,{long=.34,gap=.27,inks=leaves,hang=.7,low=-1,round:[N,M]=[7,5]}={}){
  const s=sheaf(),mid=lumps.reduce((a,l)=>plus(a,l,1/lumps.length),[0,0,0]),foot=min(...lumps.map(([,y,,,h])=>y-h)),top=max(...lumps.map(([,y,,,h])=>y+h))
  const inside=(q,own)=>lumps.some(([x,y,z,r,h],i)=>i!==own&&hypot((q[0]-x)/r,(q[1]-y)/h,(q[2]-z)/r)<.9)
  lumps.forEach(([x,y,z,r,h],k)=>{
   const from=s.p.length/3,shade=mix(tone(inks,0),tone(inks,.4),.35)
   for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const a=i/N*2*pi,b=j/M*pi,d=[sin(b)*sin(a),cos(b),sin(b)*cos(a)];s.dot([x+d[0]*r*.94,y+d[1]*h*.94,z+d[2]*r*.94],d,shade.map(v=>v*(.75+.25*d[1])))}
   for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=from+j*(N+1)+i,b=a+N+1;s.index.push(a,b,a+1,a+1,b,b+1)}
   const n=Math.round(4*pi*r*h/gap/gap)
   for(let i=0;i<n;i++){
    const v=1-2*(i+.5)/n,a=i*2.39996+k,w=sqrt(1-v*v),d=[w*sin(a),v,w*cos(a)],q=[x+d[0]*r*.96,y+v*h*.96,z+d[2]*r*.96];if(v<low||inside(q,k))continue
    const down=unit(plus([rnd()-.5,-hang,rnd()-.5],d,.35)),way=unit(plus(plus(down,d,-(down[0]*d[0]+down[1]*d[1]+down[2]*d[2])),d,.3+.35*rnd())),size=long*(.8+.45*rnd())
    leaf(s,i%4?s.late:s.index,plus(q,way,-size*.4),way,d,size,size*.3,unit(plus(plus(d,plus(q,mid,-1),.45),way,.25)),tone(inks,max(.12+.2*rnd(),.08+.62*(q[1]-foot)/(top-foot)+.22*v+.3*(rnd()-.4))))
   }
  })
  return s.done()
 }
 // Boughs in rings, each ring a skirt over the next.
 function boughs(rows,many,inks=fir,N=8){
  const s=sheaf()
  rows.forEach(([y,r,drop],k)=>{
   const up=y+drop*1.5,ring=[];for(let i=0;i<=N;i++){const a=i/N*2*pi,d=[sin(a),.5,cos(a)];ring.push(s.dot([sin(a)*r*.62,y-drop*.1,cos(a)*r*.62],d,tone(inks,.02)))}
   const tip=s.dot([0,up,0],[0,1,0],tone(inks,.3));for(let i=0;i<N;i++)s.index.push(ring[i],ring[i+1],tip)
   for(let i=0;i<many;i++){const a=(i+k*.5+.3*(rnd()-.5))/many*2*pi,d=[sin(a),0,cos(a)],l=r*(.88+.24*rnd()),from=[d[0]*r*.12,up-drop*.3,d[2]*r*.12],to=[d[0]*l,y-drop*.55*rnd(),d[2]*l],way=unit(plus(to,from,-1)),long=hypot(...plus(to,from,-1)),out=unit([d[0],.8,d[2]])
    leaf(s,i%3?s.late:s.index,from,way,out,long,r*pi/many*1.05,unit([d[0],.55,d[2]]),tone(inks,.2+.45*k/rows.length+.35*rnd()))}
  })
  return s.done()
 }
 const add=(g,shape)=>mesh(g,shape,0xffffff,0,0,0),trunk=(g,c,list,n=9)=>mesh(g,new T.LatheGeometry(list.map(([r,y])=>new T.Vector2(r,y)),n),c,0,0,0)
 // Five petals round a yellow middle. They look the way +y does before they are turned.
 const petals=(()=>{const s=sheaf();for(let i=0;i<5;i++){const a=i*1.2566,b=[cos(a),0,sin(a)],t=[-sin(a),0,cos(a)],o=s.dot([0,0,0],[0,1,0],[.5,.5,.5]);const w=[[.55,.42],[.95,.3],[.95,-.3],[.55,-.42]].map(([u,v])=>s.dot(plus(plus([0,.1+.22*u,0],b,u),t,v),unit(plus([0,1,0],b,-.3)),[1,1,1]));for(let j=0;j<3;j++)s.index.push(o,w[j+1],w[j],o,w[j],w[j+1])}return s.done()})()
 const bloom=(p,c,x,y,z,r,lean=.5,turn=rnd()*6.3)=>{const m=mesh(p,petals,c,x,y,z);m.scale.setScalar(r);m.rotation.set(lean*cos(turn),turn,lean*sin(turn));ball(p,c===0xffdc61?0xe88a3a:0xffd05c,x+.1*r*sin(turn),y+.16*r,z,r*.3);return m}
 return {crown,boughs,bloom,
  // The crown begins well over Pip's head, so there is room to walk under it.
  oak:g=>{trunk(g,k.c.wood,[[.42,-.1],[.26,.22],[.19,.8],[.16,2],[.2,2.9]]);for(let i=0;i<4;i++){const a=i*1.6+.4;rod(g,k.c.wood,[0,1.9+i*.1,0],[.68*sin(a),3.25,.68*cos(a)],.06)}
   add(g,crown(Array.from({length:7},(_,i)=>[.62*sin(i*2.4),3.05+i*.2,.66*cos(i*2.4),i>5?.7:.92,.86])))},
  pine:g=>{trunk(g,k.c.dark,[[.27,-.1],[.17,.25],[.12,1.2]],8);add(g,boughs([[1.05,1.3,.5],[1.65,1.1,.5],[2.25,.9,.48],[2.8,.68,.46],[3.32,.46,.44],[3.8,.26,.5]],11))},
  poplar:g=>{trunk(g,k.c.wood,[[.24,-.1],[.14,.25],[.1,1.2]],8);add(g,crown(Array.from({length:4},(_,i)=>[.1*sin(i*3),1.6+i*1.02,.1*cos(i*3),.66-i*.09,1.05]),{hang:-.5,low:-.9,gap:.25,long:.32}))},
  // Long leaves that rise from one place and arch over, each of two pieces.
  fern:(p,x,y,z,r,many=26)=>{
   const s=sheaf()
   for(let i=0;i<many;i++){
    const t=i/many,a=i*2.4+rnd()*.5,d=[sin(a),0,cos(a)],side=[d[2],0,-d[0]],high=1.35-.75*t+.2*rnd(),far=.28+.62*t+.12*rnd(),wide=.105+.03*rnd(),col=tone(leaves,.18+.5*(1-t)+.35*rnd())
    let last=null;const N=5
    for(let j=0;j<=N;j++){
     const u=j/N,q=[d[0]*far*u**1.25,high*(u-.62*(.35+t)*u**3),d[2]*far*u**1.25],w=wide*sin(pi*min(1,.12+u*.92))**.8,light=unit(plus([d[0]*.75,1-.6*u,d[2]*.75],side,0)),c=col.map(v=>v*(.55+.65*u))
     const ring=[s.dot(plus(q,side,w),unit(plus(light,side,.45)),c),s.dot([q[0],q[1]-w*.32,q[2]],light,c.map(v=>v*.72)),s.dot(plus(q,side,-w),unit(plus(light,side,-.45)),c)]
     if(last)for(const k of [0,1])s.index.push(last[k],ring[k],last[k+1],last[k+1],ring[k],ring[k+1])
     last=ring
    }
   }
   const m=mesh(p,s.done(),0xffffff,x,y,z);m.scale.setScalar(r);return m
  },
  // A small tuft of leaves, for boxes and beds.
  tuft:(p,x,y,z,r)=>{const s=sheaf();for(let i=0;i<7;i++){const a=i*.9+rnd(),d=[sin(a),0,cos(a)],way=unit([d[0],.7+rnd(),d[2]]);leaf(s,s.index,[0,0,0],way,unit(plus([0,1,0],d,-.6)),.9+.4*rnd(),.2,unit([d[0],1,d[2]]),tone(leaves,.35+.4*rnd()))}const m=mesh(p,s.done(),0xffffff,x,y,z);m.scale.setScalar(r);return m},
  bush:g=>{add(g,crown(Array.from({length:4},(_,i)=>[.34*sin(i*1.9),.3+.05*i,.32*cos(i*1.9),.46,.42]),{long:.24,gap:.19,low:-.4}))}}
}
