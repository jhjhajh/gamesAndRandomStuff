// The map of the valley. The coast, the river, the paths and the places are the ones Pip walks past, drawn from above.
import {X0,Z0,SIZE,places,coast,river,paths,regions,pools} from './valley.js'
const K=2.8,W=SIZE*K,n=v=>+v.toFixed(1),X=x=>n((x-X0)*K),Y=z=>n((z-Z0)*K),pairs=a=>Array.from({length:a.length/2},(_,i)=>[X(a[i*2]),Y(a[i*2+1])])
// A soft line that goes through every point.
function soft(p,round){
 const at=i=>round?p[(i+p.length)%p.length]:p[Math.max(0,Math.min(p.length-1,i))],q=i=>[0,1].map(k=>(at(i+1)[k]-at(i-1)[k])/6)
 let d='M'+p[0].map(n)
 for(let i=0;i<p.length-(round?0:1);i++){const [a,b]=at(i),[c,e]=at(i+1),[u,v]=q(i),[s,t]=q(i+1);d+='C'+[a+u,b+v,c-s,e-t,c,e].map(n)}
 return d+(round?'Z':'')
}
const tints=['#a9bdbb','#f1f4f6','#d3dcae','#f0dca0'],shore=coast.map(([x,z])=>[X(x),Y(z)])
const land=`<rect width="${W}" height="${W}" fill="#d7dcc0"/>${regions.map((r,i)=>`<path d="${soft(pairs(r),true)}" fill="${tints[i]}"/>`).join('')}
<path d="${soft(river.map(([x,z])=>[X(x),Y(z)]))}" fill="none" stroke="#cdbd98" stroke-width="9" stroke-linecap="round"/>
${pools.map(([x,z,w,d],i)=>`<ellipse cx="${X(x)}" cy="${Y(z)}" rx="${n(w*K)}" ry="${n(d*K)}" fill="${i?'#dbe9f0':'#8fb0b8'}"/>`).join('')}
${paths.map(([w,...p])=>`<path d="${soft(pairs(p))}" fill="none" stroke="#fbf5df" stroke-width="${w*2}" stroke-linecap="round"/>`).join('')}
<path d="${soft(shore)}L${W} 0V${W}Z" fill="#a9ccd6" stroke="#f6ecc8" stroke-width="5" paint-order="stroke"/>`
const me='<svg class="me" viewBox="0 0 20 26" aria-hidden="true"><g stroke="#fff6e2" stroke-width="3" stroke-linejoin="round" paint-order="stroke"><path d="M10 11l7 12q-7 3-14 0Z" fill="#e0742c"/><circle cx="10" cy="8" r="5.4" fill="#f3c9a0"/></g><path d="M4.600 8.600a5.400 5.400 0 0 1 10.800 0q-5.400-3.400-10.800 0Z" fill="#3a2a26"/></svg>'
// `known(room)` says whether Pip has been there, `at` is where Pip is and which way the camera stands, `wants` a place to go to.
export function drawMap({here,rooms,at,known,wants}){
 const pct=v=>(v/W*100).toFixed(1)+'%'
 return `<div class="map"><svg viewBox="0 0 ${W} ${W}" aria-hidden="true">${land}</svg>${
  Object.keys(places).map(Number).filter(known).map(i=>{const [x,,z]=places[i];return `<button data-room="${i}"${i===here?' aria-current="location"':''}${i===wants?' class="goal"':''} style="left:${pct(X(x))};top:${pct(Y(z))}"><span>${rooms[i]}</span></button>`}).join('')}${
  at?me.replace('aria',`style="left:${pct(X(at[0]))};top:${pct(Y(at[1]))}" aria`):''}</div>`
}
