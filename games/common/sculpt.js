// What the people of Bellweather are modelled with. Every part is a smooth surface, a function that turns two numbers from
// 0 to 1 into a point. Clothes, belts and seams are cut out of the surface they lie on and lifted a little, so they always fit.
// These numbers and small helpers go from here to everybody who models with it.
export const {sin,cos,sqrt,max,min,abs,hypot,ceil,acos,atan2,PI:pi}=Math,tau=pi*2,bell=x=>Math.exp(-x*x),sides=[-1,1],each=(n,f)=>Array.from({length:n},(_,i)=>f(i))
export const mix=(a,b,t)=>a+(b-a)*t
export const ramp=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
// A soft line through rows of numbers, all of them the same distance apart.
export function through(rows,t){
 const n=rows.length-1,i=min(n-1,max(0,t*n|0)),f=t*n-i,b=rows[i],c=rows[i+1],a=rows[i-1]||b,d=rows[i+2]||c,out=[]
 for(let k=0;k<b.length;k++)out.push(b[k]+.5*f*(c[k]-a[k]+f*(2*a[k]-5*b[k]+4*c[k]-d[k]+f*(3*(b[k]-c[k])+d[k]-a[k]))))
 return out
}
// A line that is asked about thousands of times is worked out once at `n` places, and looked up from then on.
const table=(n,w,f)=>{
 const a=new Float64Array((n+2)*w);for(let i=0;i<=n;i++)a.set(f(i/n),i*w);a.copyWithin((n+1)*w,n*w,(n+1)*w)
 const q=new Float64Array(w);return t=>{const x=max(0,min(1,t))*n,i=x|0,k=x-i;for(let j=0,p=i*w;j<w;j++,p++)q[j]=a[p]+(a[p+w]-a[p])*k;return q}
}
const unit=(x,y,z)=>{const l=hypot(x,y,z)||1;return [x/l,y/l,z/l]}
const cross=(a,b)=>unit(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
const less=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
// From `a` go `s` along `b`.
export const plus=(a,b,s)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s]
// Something turned: rows of [height, half width, half depth, forward, sideways] from the top down. It starts at the front.
// `fold(a,t)` pushes the surface out or in.
export function turned(rows,fold){
 const at=table(64,5,t=>{const [y,w,d,z=0,x=0]=through(rows.map(r=>[r[0],r[1],r[2],r[3]||0,r[4]||0]),t);return [y,w,d,z,x]})
 return (u,t)=>{const a=u*tau,k=fold?1+fold(a,t):1,q=at(t);return [q[4]+q[1]*sin(a)*k,q[0],q[3]+q[2]*cos(a)*k]}
}
// Something drawn out along a line: rows of [x, y, z, half width, half thickness]. `front` is the side its middle looks to.
export function drawn(rows,front=[0,0,1],fold){
 const N=max(12,rows.length*4),full=rows.map(r=>[r[0],r[1],r[2],r[3],r[4]??r[3]]);let f=front
 const at=table(N,11,t=>{
  const q=through(full,t),way=unit(...less(through(full,min(1,t+.01)),through(full,max(0,t-.01)))),d=way[0]*f[0]+way[1]*f[1]+way[2]*f[2]
  f=unit(...plus(f,way,-d));const s=cross(f,way);return [...q,...f,...s]
 })
 return (u,t)=>{
  const q=at(t),a=u*tau,r=fold?1+fold(a,t):1,s=sin(a)*q[3]*r,c=cos(a)*q[4]*r
  return [q[0]+s*q[8]+c*q[5],q[1]+s*q[9]+c*q[6],q[2]+s*q[10]+c*q[7]]
 }
}
// A ball that `shape` can push about, from the top down. `box` between 0 and 1 gives it flat sides and round edges.
export const round=(x,y,z,a,b=a,c=a,box=1,shape)=>{
 const p=box===1?v=>v:v=>Math.sign(v)*abs(v)**box
 return (u,t)=>{const f=t*pi,s=u*tau,o=p(sin(f));let i=o*p(sin(s)),j=p(cos(f)),k=o*p(cos(s));if(shape)[i,j,k]=shape(i,j,k);return [x+a*i,y+b*j,z+c*k]}
}
// Which way a surface looks at a point.
const E=.004
export const facing=(S,u,t)=>{const T=max(E,min(1-E,t));return cross(less(S(u,T+E),S(u,T-E)),less(S(u+E,T),S(u-E,T)))}
// The same surface a little further out, or in. `back` turns it inside out: a lining.
export const off=(S,by,back)=>(u,t)=>{const v=back?1-u:u;return plus(S(v,t),facing(S,v,t),by)}
// A piece of another surface, lifted off it with a soft edge. `cut(u,t)` can bend its outline, and `rim` is how much of its length the edge takes.
export const piece=(S,u0,u1,t0,t1,lift=.006,cut,rim=.06)=>(u,t)=>{
 const [a,b]=cut?cut(u,t):[mix(u0,u1,u),mix(t0,t1,t)],e=min(min(u,1-u)/rim,min(t,1-t)/.06)
 return plus(S(a,b),facing(S,a,b),lift*min(1,e)-.0015)
}
// The lines a piece is divided at: close together at its edge.
export const edged=n=>[0,.02,.06,...Array.from({length:n-1},(_,i)=>.06+.88*(i+1)/n),.94,.98,1]
const light=v=>v<.04045?v/12.92:((v+.055)/1.055)**2.4
export const ink=h=>[h>>16&255,h>>8&255,h&255].map(v=>light(v/255))
// Several colours, one after the other along `t`.
export const blend=(...list)=>{const at=table(16,3,(l=>t=>through(l,t))(list.map(ink)));return (u,t)=>at(t)}
// Collects everything that belongs to one figure into a single skin. `rough` is the share of the lines it makes do with, each way: .42 leaves about a fifth of the corners.
export function skin(rough){
 const p=[],n=[],c=[],uv=[],j=[],index=[]
 const add=(q,m,col,k,u,t,hold,kind)=>{
  const h=typeof hold==='function'?hold(q[0],q[1],q[2],u,t):hold
  p.push(q[0],q[1],q[2]);n.push(m[0],m[1],m[2]);c.push(col[0]*k,col[1]*k,col[2]*k);uv.push(u,t);h.length?j.push(h[0],h[1],h[2]*255+.5|0,kind):j.push(h,h,0,kind)
 }
 // `tint` is one colour or a function. `kind` says what it is made of, and `hold(x,y,z,u,t)` which two bones it hangs on and how much on the second.
 const inked=tint=>{if(typeof tint==='function')return tint;const one=ink(tint);return ()=>one}
 const lines=(n,least)=>{const k=rough?max(least,ceil(n*rough)):n;return Array.from({length:k+1},(_,i)=>i/k)},thin=l=>rough&&l.length>6?l.filter((_,i)=>!(i%2)||i===l.length-1):l
 // `lift` moves the second number the light goes by: hair with 2 more has no bright ring.
 function put(S,nu,nt,tint,hold,kind=0,{us,ts,shade,lift=0}={}){
  const base=p.length/3,U=us?thin(us):lines(nu,min(nu,4)),T=ts?thin(ts):lines(nt,min(nt,3)),w=U.length,h=T.length,paint=inked(tint),at=[]
  for(const t of T)for(const u of U)at.push(S(u,t))
  const near=(a,b)=>abs(a[0]-b[0])+abs(a[1]-b[1])+abs(a[2]-b[2])<2e-5,m=(h>>1)*w,ring=near(at[m],at[m+w-1])
  for(let i=0;i<h;i++){
   const r=i*w,tip=near(at[r],at[r+(w>>1)])&&near(at[r],at[r+(w>>2)]);let out
   // At the tip of something there is only one way out.
   if(tip){const s=(i?i-1:1)*w,q=[0,0,0];for(let k=0;k<w;k++)for(let a=0;a<3;a++)q[a]+=at[s+k][a]/w;out=unit(...less(at[r],q))}
   const a=max(0,i-1)*w,b=min(h-1,i+1)*w
   for(let k=0;k<w;k++){
    const q=at[r+k],N=out||cross(less(at[b+k],at[a+k]),less(at[r+(k<w-1?k+1:ring?1:k)],at[r+(k?k-1:ring?w-2:0)]))
    add(q,N,paint(U[k],T[i],q),shade?shade(U[k],T[i],q,N):1,U[k],T[i]+lift,hold,kind)
   }
  }
  for(let i=0;i<h-1;i++)for(let k=0;k<w-1;k++){const a=base+i*w+k,b=a+w;index.push(a,b,a+1,b,b+1,a+1)}
 }
 // A strip that follows a line of [u, t] points over a surface.
 const profile=rough?[-.85,.85]:[-1,-.8,.8,1],W=profile.length
 function strip(S,path,wide,lift,tint,hold,kind=0,steps=path.length*4){
  if(rough)steps=max(2,ceil(steps*rough*.86))
  const base=p.length/3,paint=inked(tint),row=[];for(let i=0;i<=steps;i++){const [u,t]=through(path,i/steps);row.push([S(u,t),facing(S,u,t)])}
  row.forEach(([q,f],i)=>{
   const side=cross(f,less(row[min(steps,i+1)][0],row[max(0,i-1)][0]))
   for(const x of profile)add(plus(plus(q,side,x*wide/2),f,abs(x)>.9?-.001:lift),unit(...plus(f,side,x*.6)),paint((x+1)/2,i/steps,q),1,(x+1)/2,i/steps,hold,kind)
  })
  for(let i=0;i<steps;i++)for(let k=0;k<W-1;k++){const a=base+i*W+k,b=a+W;index.push(a,b,a+1,b,b+1,a+1)}
 }
 // A flat sign on a surface: `r(a)` is how far it reaches to each side of [u, t].
 function badge(S,u,t,r,n,lift,tint,hold,kind=0){
  if(rough&&n<10)n=6
  const base=p.length/3,paint=inked(tint),q=S(u,t),f=facing(S,u,t),side=unit(...less(S(u+E,t),S(u-E,t))),up=cross(f,side)
  add(plus(q,f,lift*1.6),f,paint(0,0,q),1,0,0,hold,kind)
  for(let i=0;i<=n;i++){const a=i/n*tau,k=r(a),s=sin(a),o=cos(a),e=plus(plus(plus(q,side,k*s),up,k*o),f,lift);add(e,unit(...plus(plus(f,side,s*.5),up,o*.5)),paint(1,i/n,e),1,1,i/n,hold,kind);if(i)index.push(base,base+i+1,base+i)}
 }
 return {rough,put,strip,badge,done:()=>({p,n,c,uv,j,index})}
}
