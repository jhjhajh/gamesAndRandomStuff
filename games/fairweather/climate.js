// What the weather does to the land. It is kept in one small picture that lies over the whole valley, one channel for each weather:
// how far inside it a point lies, so that .5 is the line where it ends. Everything that is lit looks up there what it is standing in.
import {regions,X0,Z0,SIZE} from './valley.js'
import {clamp,smooth,bump} from '../common/land.js'
const {abs,floor,hypot,min,max}=Math
// What each place gets when the house stands at `h`, in half quarters: one weather, or both of its neighbours. In between they change over.
export const share=(h,place,jar)=>1-smooth(.5,.85,abs(((place+h/2-jar)%4+6)%4-2))
// How far it stands between two quarters: 1 is right in the middle.
export const odd=h=>smooth(0,1,1-abs((h%2+2)%2-1))
// How long the weather takes to change all over the valley, in seconds.
const TURNING=5

export function climate(k,p){
 const {T,renderer}=k,N=p.N,cell=SIZE/N,masks=regions.map(r=>p.inside(r,3)),base=new Uint8Array(N*N*4),data=new Uint8Array(N*N*4),sheet=renderer.sheets.weather=new T.DataTexture(data,N,N)
 // It does not change everywhere at once. Some spots are always a little ahead.
 const lag=Float32Array.from({length:N*N},(_,i)=>{const x=X0+(i%N+.5)*cell,z=Z0+(floor(i/N)+.5)*cell;return clamp(.5+.3*bump(x*.5,z*.5)+.15*bump(z*1.3,x*1.3))})
 const marks=new Set;let from=0,to=0,t=1,stale=true
 function lay(){
  for(let n=0;n<N*N;n++)for(let w=0;w<4;w++){
   const h=t<1?from+(to-from)*smooth(lag[n]*.6,lag[n]*.6+.4,t):to,both=odd(h);let v=0,most=0;for(let i=0;i<4;i++){const m=masks[i][n];if(m>.004){most=max(most,m);v=max(v,m*share(h,i,w))}}
   // When the house stands in between, there is no gap any more: rain comes over the meadow from the left, and sun from the right.
   if(both>0&&w%3===0){const x=X0+(n%N+.5)*cell+14*(lag[n]-.5);v=max(v,min(1,2-2*most)*both*(w?smooth(-25,1,x):smooth(15,-9,x)))}
   base[n*4+w]=v*255
  }
 }
 // Rain and sun, snow and wind: whatever comes on top takes something away from what was there.
 const less=[[0,.3,0,.4],[.3,0,0,1],[.6,.35,0,0],[1,1,0,0]]
 function paint(){
  data.set(base)
  for(const {jar,x,z,r,k} of marks){
   const R=r*k,o=R+1.2
   p.each(x-o,x+o,z-o,z+o,(a,b)=>{
    const i=floor((a-X0)/cell),j=floor((b-Z0)/cell);if(i<0||j<0||i>=N||j>=N)return
    const n=(j*N+i)*4,v=clamp(.5+(R-hypot(a-x,b-z))/1.6)*min(1,k*4);for(let w=0;w<4;w++)data[n+w]=w===jar?max(data[n+w],v*255):data[n+w]*(1-v*less[jar][w])
   })
  }
  sheet.needsUpdate=true;stale=false
 }
 const read=(x,z,w)=>{const u=clamp((x-X0)/cell-.5,0,N-1.001),v=clamp((z-Z0)/cell-.5,0,N-1.001),i=floor(u),j=floor(v),n=(j*N+i)*4+w,a=u-i,b=v-j;return ((data[n]*(1-a)+data[n+4]*a)*(1-b)+(data[n+N*4]*(1-a)+data[n+N*4+4]*a)*b)/255}
 lay();paint()
 return {
  // Rain, snow, wind and sun at a point, each from 0 to 1.
  at:(x,z)=>[0,1,2,3].map(w=>smooth(.4,.6,read(x,z,w))),
  mark(jar,x,z,r,hold){
   const m={jar,x,z,r,k:hold?1:.01,hold,age:0};marks.add(m);stale=true
   return ()=>{m.hold=false;m.age=max(m.age,3)}
  },
  // Always the shorter way round.
  turn(h,at_once){const now=from+(to-from)*smooth(0,1,t);from=now;to=now+((h-now)%8+12)%8-4;t=at_once?1:0;if(at_once)from=to;lay();stale=true},
  get h(){return from+(to-from)*smooth(0,1,t)},get turning(){return t<1},
  tick(dt){
   if(t<1){t=min(1,t+dt/TURNING);lay();stale=true}
   // A mark spreads quickly, stays for a while and shrinks away.
   for(const m of marks)if(!m.hold||m.k<1){m.age+=dt;const k=m.age<.5?m.age/.5:m.hold||m.age<5?1:1-(m.age-5)/4;if(k<=0)marks.delete(m);if(k!==m.k){m.k=max(0,k);stale=true}}
   const was=stale;if(stale)paint();return was
  }
 }
}
