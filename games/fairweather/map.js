// The map of the valley. The coast, the river, the paths and the ledges are the ones Pip walks past, drawn from above, and on them stand the ten places.
import {X0,Z0,coast,river,paths,regions,pools,heaps,rocks,crags,mesas} from './valley.js'
const {PI:pi}=Math,K=2.8,W=358,H=376
// [room, left, top, width, height] of the button over each place, in the drawing's own units. Its name stands along the foot.
const sites=[[4,26,14,92,64],[5,52,80,72,48],[6,206,16,102,72],[7,270,62,86,86],[10,122,120,104,86],[3,2,196,92,54],[9,108,206,98,46],[2,34,252,92,52],[8,226,212,100,88],[0,112,290,124,84]]
// The waiting room is part of the station, and the Weather House has two rooms.
export const plot=i=>({1:0,11:10})[i]??i
const n=v=>+v.toFixed(1),X=x=>n((x-X0)*K),Y=z=>n((z-Z0)*K),pairs=a=>Array.from({length:a.length/2},(_,i)=>[X(a[i*2]),Y(a[i*2+1])])
// A soft line that goes through every point.
function soft(p,round){
 const at=i=>round?p[(i+p.length)%p.length]:p[Math.max(0,Math.min(p.length-1,i))],q=i=>[0,1].map(k=>(at(i+1)[k]-at(i-1)[k])/6)
 let d='M'+p[0].map(n)
 for(let i=0;i<p.length-(round?0:1);i++){const [a,b]=at(i),[c,e]=at(i+1),[u,v]=q(i),[s,t]=q(i+1);d+='C'+[a+u,b+v,c-s,e-t,c,e].map(n)}
 return d+(round?'Z':'')
}
const ink='#1e3350',wall='#f7ecd2',wood='#7d4c33',slate='#4a5d73',gold='#d9a03c',red='#c4573c',teal='#2f7a76',sea='#a9ccd6'
const fill=(c,d,more='')=>`<path d="${d}" fill="${c}"${more}/>`,line=(c,w,d,more='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${more}/>`,dot=(c,x,y,r,q=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${q}" fill="${c}"/>`
const put=(f,list)=>list.map(a=>f(...a)).join('')
const tree=(x,y,s=1)=>line(wood,2,`M${x} ${y}v${-5*s}`)+dot('#8fae74',x,n(y-9*s),6*s)
const pine=(x,y,s=1,c='#64877a')=>fill(c,`M${n(x-5*s)} ${y}h${10*s}L${x} ${n(y-16*s)}Z`)+fill('#fff',`M${n(x-2.2*s)} ${n(y-9*s)}L${x} ${n(y-16*s)}l${n(2.2*s)} ${7*s}-${n(2.2*s)}-${n(1.8*s)}Z`)
const stone=(x,y,s=1)=>line(wood,2,`M${x} ${y}q1.500-6 0-${12*s}`)+fill('#7f9d5a',`M${n(x-10*s)} ${n(y-10*s)}q0-8 ${10*s}-8t${10*s} 8Z`)
const peak=(x,y,s=1)=>fill('#93a7b0',`M${n(x-17*s)} ${y}L${x} ${n(y-27*s)}l${17*s} ${27*s}Z`)+fill('#7f949f',`M${x} ${n(y-27*s)}l${17*s} ${27*s}h-${11*s}l-${3*s}-${11*s}Z`)+fill('#fbfdfe',`M${n(x-6*s)} ${n(y-17.500*s)}L${x} ${n(y-27*s)}l${6*s} ${n(9.500*s)}-${3*s} ${n(2.200*s)}-${3*s}-${n(2.600*s)}-${3*s} ${n(2.800*s)}Z`)
const wave=(x,y)=>line('#7fb0be',1.6,`M${x} ${y}q4-4 8 0t8 0`)
const table=fill('#fff6e2','M140 219h34v4h-34Z')+line(wood,2,'M144 224v5M170 224v5')+put((x,c)=>dot(c,x,217.4,2),[[147,red],[154,'#f2bf55'],[161,teal],[167,'#e9b7a0']])+line(wood,1.8,'M136 229v-18M178 229v-18')
const art={
 4:put((x,z)=>fill('#c6d5e0',`M${n(X(x)-7.500)} ${n(Y(z)+3)}a7.500 7 0 0 1 15 0Z`)+fill('#fff',`M${n(X(x)-7.500)} ${n(Y(z)+2)}a7.500 7 0 0 1 12.500-5q-5 5-12.500 5Z`),heaps)+pine(58,82,1.1)+pine(94,52,.9)+pine(40,34,.8)+pine(106,44,.7)+pine(26,62,.8),
 5:fill(wood,'M76 109h22v-10h-22Z')+fill(gold,'M80 107h5v-5h-5Z')+fill(ink,'M89 109v-7h5v7Z')+fill('#fdfefe','M71 100q0-3 4-4l6-6h12l6 6q4 1 4 4Z')+line('#b9c7d2',2,'M92 87q-4-4 0-7t0-7'),
 6:put((x,z,h,w,_,o)=>fill('#8b9599',`M${n(X(x)-w*2.6)} ${n(Y(z)+4)}L${n(X(x)-o*14)} ${n(Y(z)-h*2.5)}L${n(X(x)+w*2.6)} ${n(Y(z)+4)}Z`),crags.slice(0,6))+line(ink,2,'M277 68V34')+fill('#fff6e2','M277 35l-22 3v4l22 3Z')+fill(red,'M270 36l-6 .8v6.400l6 .8ZM259 37.500l-4 .5v4l4 .6Z')+line(ink,1.8,'M241 69l4-7 4 7M240 59l11-5')+line('#fff',1.8,'M206 36q9-6 17 0t13-3M214 62q6-5 12 0t9-3'),
 7:put((x,z,_,r)=>dot('#5d6873',X(x),Y(z),r*2.6,r*1.7),rocks.slice(1))+fill('#9a9ea3','M322 115q1-7 6-9l1-22 5-16 6 15 2 23q6 2 7 9Z')+fill('#7f858c','M334 68l6 15 2 23q6 2 7 9h-9Z')+dot(sea,335,87,2,3.4),
 10:dot('#b9c79c',174,184,27,8)+fill(wood,'M159 184h30v-29h-30Z')+line('#5b382a',1.4,'M159 171h30M174 184v-13')+fill('#2c62a6','M162.500 184v-8a4 4 0 0 1 8 0v8Z')+fill('#f0b32c','M177.500 184v-8a4 4 0 0 1 8 0v8Z')+fill('#ffe9a8','M170 167v-6h8v6Z')+fill('#a99a8c','M171 134v-11h6v11Z')+fill(slate,'M152 157l16-26h12l16 26Z')+line(wall,1.6,'M152 157.500h44'),
 3:fill('#d5eaf0','M26 231v-15l18-13 18 13v15Z')+put((x,r)=>dot('#74a06a',x,231-r,r),[[33,4],[42,6],[52,5]])+line('#4f7f6c',1.6,'M26 231v-15l18-13 18 13v15ZM35 231v-21.500M44 231v-28M53 231v-21.500M26 216h36'),
 9:table+line(wood,2.2,'M163 209v-6a6 6 0 0 1 12 0v6'),
 2:put((x,y)=>dot('#7fa487',x,y,4,2.2),[[64,250],[75,260],[69,263]])+line(wood,1.6,'M93 266v-14')+fill('#2c62a6','M83 253a10 9 0 0 1 20 0q-2.500-2-5 0-2.500-2-5 0-2.500-2-5 0-2.500-2-5 0Z')+line(wood,2.4,'M112 249v-8a5 5 0 0 1 10 0v8')
  +dot('#d97b2f',52,190,10,7.5)+line('#b35f1e',1.4,'M52 183v15M46.500 184q-3 6 0 12.500M57.500 184q3 6 0 12.500')+line('#5f8a5e',2,'M52 183q0-4 4-4'),
 8:stone(258,232,1.1)+stone(318,248,.9)+stone(243,246,.8)+fill('#fff6e2','M270 238h23v-13h-19l-4 6Z')+fill('#e7a5a0','M279 225h4v13h-4ZM287 225h4v13h-4Z')+dot(ink,275,239,2.4)+dot(ink,288,239,2.4)+fill('#d9a45c','M278 219l4 7 4-7Z')+dot('#fff6e2',282,217,4.4)
  +line(wood,1.6,'M303 272v-14')+fill(red,'M292 260a11 9 0 0 1 22 0Z')+fill('#fff6e2','M299.500 260q0-6 3.500-9 3.500 3 3.500 9Z')+put((x,y)=>fill('#dcb25e',`M${x-4.500} ${y}q0-9 4.500-9t4.500 9Z`)+dot(ink,x,y-2,1),[[234,272],[244,275]]),
 0:fill(wall,'M153 328h42v-17h-42Z')+fill('#3f6a94','M147 312h54l-10-13h-34Z')+`<circle cx="174" cy="305.500" r="5" fill="#fff6e2" stroke="${gold}" stroke-width="1.8"/>`+line(ink,1.2,'M174 303v2.800l2 1.400')+fill(teal,'M170 328v-8a4 4 0 0 1 8 0v8Z')+fill('#ffe9a8','M158 322v-6h6v6ZM184 322v-6h6v6Z')
  +line('#fff6e2',7,'M88 343H212')+line('#7a5a48',5,'M88 343H212',' stroke-dasharray="1.6 4"')+line(red,3.4,'M214 337v11')+fill(ink,'M126 336h24v10h-24ZM153 336h24v10h-24ZM180 336h17l6 5v5h-23Z')+line('#ffe29c',3,'M130 340h17M157 340h17M185 340h9',' stroke-dasharray="3 3.500"')
}
const tints=['#a7bcbb','#f3f6f8','#d0daac','#f1dc9e'],shore=soft(coast.map(([x,z])=>[X(x),Y(z)])),ledge=([,,...p])=>{const d=soft(pairs(p),true);return fill('#a3ab8d',d,' transform="translate(0 4)"')+fill('#e4e5cb',d)}
const land=`<rect width="${W}" height="${H}" fill="#d9dfc6"/><clipPath id="wet"><path d="${soft(pairs(regions[0]),true)}"/></clipPath>
${regions.map((r,i)=>`<path d="${soft(pairs(r),true)}" fill="${tints[i]}" stroke="${tints[i]}" stroke-opacity=".45" stroke-width="9"/>`).join('')}
<g clip-path="url(#wet)">${line('#7f9ba6',1.3,Array.from({length:46},(_,i)=>`M${(i*37)%126+2} ${168+(i*53)%140}l-3 7`).join(''),' opacity=".7"')}</g>
${put((x,y)=>dot('#c9d8e3',x,y,1.5),Array.from({length:26},(_,i)=>[(i*47)%150+4,(i*29)%128+6]))}
${mesas.map(ledge).join('')}
${line('#c3b28c',10,soft(river.map(([x,z])=>[X(x),Y(z)])))}${line('#dccfac',6,soft(river.map(([x,z])=>[X(x),Y(z)])))}
${pools.map(([x,z,w,d],i)=>dot(i?i>1?'#86aab6':'#d3e6f0':'#7fa6b3',X(x),Y(z),n(w*K),n(d*K))).join('')}${line('#fff',1.4,'M140 46l9 5 4-6 10 7M146 56l5-5')}
${put((w,...p)=>line('#fbf5df',w*2.2,soft(pairs(p))),paths)}
<path d="${shore}L${W} 0V${H}Z" fill="${sea}" stroke="#f6ecc8" stroke-width="6" paint-order="stroke"/>
${put(wave,[[332,28],[300,30],[338,160],[318,186],[340,268],[330,226],[346,300],[318,140]])}
${put(peak,[[52,26,.9],[86,22,1],[118,26,.7],[150,24,.9],[176,20,.9],[198,28,.6],[10,172,.9],[26,178,.6],[16,350,1.1],[44,362,1.2],[70,352,1.1],[248,356,1],[280,364,1.1],[312,360,.9]])}
${put(tree,[[126,276,.8],[136,286,.9],[214,214,.8],[204,248,.9],[196,268,.7],[228,190,.8],[120,186,.8],[140,160,.7],[212,172,.7],[106,318,.8]])}${pine(190,92,.9)}${pine(178,102,.8)}${pine(128,132,.8)}
${line(wood,2,'M211 124l1.500 20M219 123.500l1.500 20')}${line('#c99a63',2,'M212 127h7M212.500 131h7M213 135h7M213.300 139h7')}${fill(red,'M238 146h15q-2 6-5 6h-6q-3 0-4-6Z')}
<circle cx="337" cy="206" r="8" fill="#f4c542"/>${line('#f4c542',2,Array.from({length:8},(_,i)=>`M${n(337+11.5*Math.cos(i*pi/4))} ${n(206+11.5*Math.sin(i*pi/4))}l${n(3*Math.cos(i*pi/4))} ${n(3*Math.sin(i*pi/4))}`).join(''))}`

const pip='<svg class="me" viewBox="0 0 20 26" aria-hidden="true"><g stroke="#fff6e2" stroke-width="3" stroke-linejoin="round" paint-order="stroke"><path d="M10 11l7 12q-7 3-14 0Z" fill="#e0742c"/><circle cx="10" cy="8" r="5.4" fill="#f3c9a0"/></g><path d="M4.600 8.600a5.400 5.400 0 0 1 10.800 0q-5.400-3.400-10.800 0Z" fill="#3a2a26"/></svg>'
// What Pip looks at, as light that spreads from there.
const look='<svg class="look" viewBox="-40 -40 80 80" aria-hidden="true"><radialGradient id="look" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="38"><stop stop-color="#e0742c" stop-opacity=".85"/><stop offset="1" stop-color="#e0742c" stop-opacity="0"/></radialGradient><path d="M0 0-21-32A38 38 0 0 1 21-32Z" fill="url(#look)"/></svg>'
// The lamp of the signpost. It burns at a place where something is left to do.
export const flame='<svg class="lamp" viewBox="0 0 12 18" aria-hidden="true"><path d="M2.500 7.500h7l1.300 8.300H1.200Z" fill="#ffd873"/><path d="M1.600 7.800 6 4.600l4.400 3.200ZM.8 15.400h10.400v1.900H.8Z" fill="#1e3350"/><path d="M4.300 4.900V3.300a1.700 1.700 0 0 1 3.400 0v1.600" fill="none" stroke="#1e3350" stroke-width="1.100"/></svg>'
// `known(room)` says whether Pip has been there: the rest is a faint drawing without a name. `busy(room)` lights its lamp, and `goal` is where a hint sends one.
// `spot` is where Pip stands out of doors and the side Pip is seen from. Under a roof Pip stands at the house.
export function drawMap({here,name,known,busy,spot,goal}){
 const pct=(v,of)=>(v/of*100).toFixed(1)+'%',open=sites.filter(([i])=>known(i)),home=sites.find(([i])=>i===here),[px,py]=spot?[X(spot[0]),Y(spot[1])]:[home[1]+home[3]/2+16,home[2]+home[4]-20]
 // On the map a place goes by its name alone, without the article.
 const title=i=>i===10?'Weather House':name(i).replace(/^The ([a-z])/,(_,c)=>c.toUpperCase())
 // The room each name takes up. One that Pip stands on moves the shortest way to where there is nothing else.
 const boxes=new Map(open.map(([i,x,y,w,h])=>{const l=title(i).length*4.2+(busy(i)?12:4),u=x+w/2;return [i,[u-l,y+h-19,u+l,y+h]]})),hits=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3]
 const move=(u,v)=>u||v?` style="translate:${n(u/W*100)}cqw ${n(v/W*100)}cqw"`:''
 const aside=i=>{
  // Whatever hangs over the edge of the map moves in first.
  const [l,b,r,d]=boxes.get(i),inward=Math.max(0,5-l)-Math.max(0,r-W+5),a=l+inward,c=r+inward;boxes.set(i,[a,b,c,d]);if(!hits([a,b,c,d],[px-10,py-23,px+10,py-1]))return move(inward,0)
  const ways=[[0,py+20-d],[0,py-25-d],[px+11-a,0],[px-11-c,0]].map(([u,v])=>[Math.abs(u)+Math.abs(v),u,v]).sort((a,b)=>a[0]-b[0])
  for(const [,u,v] of ways){const to=[a+u,b+v,c+u,d+v];if(to[0]>0&&to[1]>0&&to[2]<W&&to[3]<H&&![...boxes].some(([j,o])=>j!==i&&hits(to,o))){boxes.set(i,to);return move(u+inward,v)}}
  return move(inward,0)
 }
 return `<div class="map"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${land}${sites.map(([i])=>`<g${known(i)?'':' class="far"'}>${art[i]}</g>`).join('')}</svg>${
  open.map(([i,x,y,w,h])=>`<button data-room="${i}"${i===here?' aria-current="location"':''}${i===goal?' class="goal"':''} aria-label="${title(i)}${busy(i)?', something to do':''}${i===goal?', the hint leads there':''}" style="left:${pct(x,W)};top:${pct(y,H)};width:${pct(w,W)};height:${pct(h,H)}"><span${aside(i)}>${busy(i)?flame:''}${title(i)}</span></button>`).join('')}${
  spot?look.replace('aria',`style="left:${pct(px,W)};top:${pct(py,H)};rotate:${Math.round(-spot[2]*180/pi)}deg" aria`):''}${pip.replace('aria',`style="left:${pct(px,W)};top:${pct(py,H)}" aria`)}</div>`
}
