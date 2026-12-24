// The town map. The coast, the water, the lanes, the railway and the houses are the ones Pip walks past, drawn from above.
import {inland,water,paths,line} from './land.js'
import {homes} from './town.js'
const {sin,cos,PI:pi}=Math
// [room, left, top, width, height] of the button over each landmark, in the drawing's own units (330 by 424).
export const places=[
 [16,88,8,104,80],[15,172,92,96,72],[14,48,112,98,86],[12,178,182,94,50],
 [17,180,228,104,30],[8,58,228,107,30],[13,186,252,88,60],[0,31,257,98,68],[9,42,352,98,66],[18,130,296,90,50]
]
// From the world to the drawing.
const X=x=>165+x*2.5,Y=z=>273.4+z*3.1,n=v=>+v.toFixed(1),pairs=a=>Array.from({length:a.length/2},(_,i)=>[X(a[i*2]),Y(a[i*2+1])])
// A soft line that goes through every point.
function soft(p,round){
 const at=i=>round?p[(i+p.length)%p.length]:p[Math.max(0,Math.min(p.length-1,i))],q=i=>[0,1].map(k=>(at(i+1)[k]-at(i-1)[k])/6)
 let d='M'+p[0].map(n)
 for(let i=0;i<p.length-(round?0:1);i++){const [a,b]=at(i),[c,e]=at(i+1),[u,v]=q(i),[s,t]=q(i+1);d+='C'+[a+u,b+v,c-s,e-t,c,e].map(n)}
 return d+(round?'Z':'')
}
const roof='#c4573c',wall='#f7ead0',navy='#1d3d49',gold='#d6983f',teal='#2f7a76',wood='#8a5a40'
const tree=(x,y,s=1)=>`<path d="M${x} ${y}v-${5*s}" stroke="${wood}" stroke-width="2"/><circle cx="${x}" cy="${y-9*s}" r="${6*s}" fill="#7fa05c"/>`
const pine=(x,y,s=1)=>`<path d="M${x-5*s} ${y}h${10*s}L${x} ${y-16*s}Z" fill="#5f8a5e"/>`
const house=(x,y,w,h,r=roof,door=teal)=>`<path d="M${x} ${y}h${w}v-${h}h-${w}Z" fill="${wall}"/><path d="M${x-4} ${y-h}h${w+8}L${x+w/2+5} ${y-h-13}h-10Z" fill="${r}"/><path d="M${x+w/2-4} ${y}v-9a4 4 0 0 1 8 0v9Z" fill="${door}"/>`
const wave=(x,y)=>`<path d="M${x} ${y}q4-4 8 0t8 0" fill="none" stroke="#7fb4b8" stroke-width="1.6" stroke-linecap="round"/>`
const art={
 // Edda’s dome on the Hill, with its beam.
 16:`<g transform="translate(69 -4)"><path d="M78 40 132 22v20Z" fill="#f3d98c"/><path d="M50 62h42v-18h-42Z" fill="${wall}"/><path d="M48 45a23 21 0 0 1 46 0Z" fill="${navy}"/><path d="M69 24a23 21 0 0 1 12 4l-4 17h-9Z" fill="#f6cf6c"/><path d="M67 62v-9a4 4 0 0 1 8 0v9Z" fill="${teal}"/></g>`,
 // A boat at the quay.
 15:`<g transform="translate(-40 12)"><path d="M222 112h34v14h-34Z" fill="#a99a8c"/><path d="M226 126v8M250 126v8" stroke="#8b7d72" stroke-width="3"/><path d="M262 116h38q-3 12-10 12h-19q-7 0-9-12Z" fill="${teal}"/><path d="M280 116V78" stroke="${wood}" stroke-width="2.4"/><path d="M283 82q18 12 15 29h-15Z" fill="#fff6e2"/><path d="M277 88v23h-12q2-15 12-23Z" fill="#e9b7a0"/></g>`,
 // The windmill.
 14:`<g transform="translate(17 -12)"><path d="M66 192l6-40h16l6 40Z" fill="${wall}"/><path d="M70 152a10 11 0 0 1 20 0Z" fill="${roof}"/><path d="M76 192v-9a4 4 0 0 1 8 0v9Z" fill="${teal}"/><g transform="translate(80 153) rotate(24)" fill="#fff6e2" stroke="${wood}" stroke-width="1.6">${[0,90,180,270].map(a=>`<path transform="rotate(${a})" d="M0 0v-30h9v22H0"/>`).join('')}</g><circle cx="80" cy="153" r="3" fill="${navy}"/></g>`,
 // The mended bridge.
 12:`<g transform="translate(-35 -3)"><path d="M212 208h96" stroke="${wood}" stroke-width="5"/><path d="M218 211v14M242 211v14M278 211v14M302 211v14" stroke="${wood}" stroke-width="4"/><path d="M218 206q12-22 24-22t18 22q6-22 18-22t24 22" fill="none" stroke="${roof}" stroke-width="3"/></g>`,
 // The tower: its dial, and the door at its foot.
 17:`<g transform="translate(-7 -2)"><path d="M158 292v-66h28v66Z" fill="${wall}"/><path d="M152 227h40l-9-9h-22ZM161 218h22L172 196Z" fill="${navy}"/><circle cx="172" cy="240" r="10.5" fill="#fff6e2" stroke="${gold}" stroke-width="2.6"/><path d="M172 233v7l5 3" fill="none" stroke="${navy}" stroke-width="1.8" stroke-linecap="round"/></g>`,
 8:`<g transform="translate(3 -10)"><path d="M156 300v-11a6 6 0 0 1 12 0v11Z" fill="${teal}"/><path d="M155 272h14" stroke="${gold}" stroke-width="2"/></g>`,
 9:`<g transform="translate(-183 76)"><path d="M240 312h66v-6h-66Z" fill="#a99a8c"/><path d="M246 306v-20M300 306v-20" stroke="${navy}" stroke-width="3"/><path d="M236 288h74l-8-10h-58Z" fill="${roof}"/><circle cx="273" cy="297" r="5.5" fill="#fff6e2" stroke="${gold}" stroke-width="2"/></g>`,
 0:`<g transform="translate(34 6)">${tree(30,294,1.1)}${house(42,292,34,20)}<path d="M66 262v-9h6v12Z" fill="${wood}"/><path d="M88 292v-7" stroke="${wood}" stroke-width="2"/><path d="M84 285v-5a4 4 0 0 1 8 0v5Z" fill="${roof}"/></g>`,
 13:`<g transform="translate(156 -84)">${house(48,372,48,18,teal,roof)}<path d="M62 343h20v13h-20Z" fill="#fff6e2" stroke="${gold}" stroke-width="1.6"/><path d="M62 343l10 7 10-7" fill="none" stroke="${gold}" stroke-width="1.6"/></g>`,
 18:`<g transform="translate(5 26) scale(.8)"><path d="M162 342q19 15 38 0 19 15 38 0" fill="none" stroke="${navy}" stroke-width="1.4"/><path d="M162 340v34M200 340v34M238 340v34" stroke="${wood}" stroke-width="2.6"/><g fill="#f2bf55" stroke="${gold}">${[[171,350],[181,352],[191,350],[209,350],[219,352],[229,350]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g><path d="M170 364h60v4h-60Z" fill="#fff6e2"/><path d="M176 368v7M224 368v7" stroke="${wood}" stroke-width="2.4"/><path d="M182 364a4 4 0 0 1 8 0ZM196 364a5 4 0 0 1 10 0ZM213 364a4 5 0 0 1 8 0Z" fill="${roof}"/></g>`
}
const coast=Array.from({length:60},(_,i)=>{const a=i*pi/30;let r=30;while(inland(r*cos(a),r*sin(a)-20)>2.4)r+=.5;return [X(r*cos(a)),Y(r*sin(a)-20)]})
const bay=soft(pairs(water),true),sea='#b9d8d6',sand='#f3e6bd',hill=(x,z,r,q)=>`<ellipse cx="${n(X(x))}" cy="${n(Y(z))}" rx="${r}" ry="${q}" fill="#cdd896"/>`
const land=`<clipPath id="coast"><path d="${soft(coast,true)}"/></clipPath><rect width="330" height="424" fill="${sea}"/>
${[[262,26],[286,60],[300,410],[6,60],[2,392],[252,150],[108,226]].map(p=>wave(...p)).join('')}
<path d="${soft(coast,true)}" fill="#dfe2b2" stroke="${sand}" stroke-width="7" paint-order="stroke"/>
<g clip-path="url(#coast)">${hill(-10,-70,50,34)}${hill(-60,-48,46,40)}${hill(-61,-2,26,34)}${hill(-58,30,42,28)}${hill(60,3,34,44)}${hill(56,30,44,30)}${hill(-34,-86,54,40)}${hill(2,42,60,22)}
<path d="${bay}" fill="none" stroke="${sand}" stroke-width="7"/></g><path d="${bay}" fill="${sea}"/>
${paths.map(([w,...p])=>`<path d="${soft(pairs(p))}" fill="none" stroke="#fbf1d3" stroke-width="${w*2}" stroke-linecap="round"/>`).join('')}`
// The line is a loop: out of the station, round by the Well and the Hill, back over the bridge and home. The dots are its stops.
const loop=soft(line.map(([x,z])=>[X(x),Y(z)]),true)
const rail=`<path d="${loop}" fill="none" stroke="#fff6e2" stroke-width="7"/><path d="${loop}" fill="none" stroke="#7a5a48" stroke-width="5" stroke-dasharray="1.6 4"/><path d="${loop}" fill="none" stroke="#7a5a48" stroke-width="1.6"/>`
 +[0,5,8,10,13,16,18,20,30].map(i=>`<circle cx="${n(X(line[i][0]))}" cy="${n(Y(line[i][1]))}" r="3.6" fill="#fff6e2" stroke="#7a5a48" stroke-width="2"/>`).join('')
// The houses, the well, the signal box and some of the trees.
const small=homes.map(([x,z,,{tiles}])=>`<g transform="translate(${n(X(x))} ${n(Y(z))})"><path d="M-6 4h12v-7h-12Z" fill="${wall}"/><path d="M-8-3h16l-4-7h-8Z" fill="${{red:roof,blue:'#4d7389',brown:wood,straw:'#d8b15c'}[tiles]}"/></g>`).join('')
 +pine(64,84)+pine(76,78,.8)+pine(54,92,.7)+pine(40,128,.9)+pine(30,138,.7)+pine(284,176,.8)+pine(296,184)+tree(34,206,.9)+tree(118,238,.7)+tree(262,330,.9)+tree(274,336,.7)+tree(136,352,.8)+tree(296,266,.8)+tree(246,382,.8)
 +`<g transform="translate(22 23)"><path d="M22 226h13v-7h-13Z" fill="#a99a8c"/><path d="M24 219v-8M33 219v-8" stroke="${wood}" stroke-width="1.8"/><path d="M19 212l9.5-7 9.5 7Z" fill="${roof}"/></g>`
 +`<g transform="translate(-31 -4)"><path d="M180 194h16v-9l-8-7-8 7Z" fill="${roof}"/><path d="M185 194v-7h6v7Z" fill="${wall}"/></g>`+tree(139,146,1.3)
const train=`<g transform="translate(26 -55.6)"><path d="M184 402h22v9h-22ZM209 402h22v9h-22Z" fill="${teal}"/><path d="M187 404.5h16M212 404.5h16" stroke="#ffe29c" stroke-width="3" stroke-dasharray="3 2"/><path d="M234 403h12v-4h7v12h-19Z" fill="${navy}"/><path d="M237 403v-5" stroke="${gold}" stroke-width="2.6"/><path d="M188 412.5h62" stroke="${navy}" stroke-width="2.4" stroke-dasharray="3 4" stroke-linecap="round"/></g>`

// Mica sits on wherever you are, and Pip stands in the very spot.
const mica=`<svg viewBox="0 0 26 24" aria-hidden="true"><path d="M3 9l6 5-1 4Z" fill="#23595a"/><ellipse cx="14" cy="13.5" rx="7.6" ry="7.2" fill="${teal}"/><path d="M10 14q5 6 10 1-1 6-6 5.6T10 14Z" fill="#f3d9a4"/><path d="M20.6 10.6l4.6 1.8-4.8 1.7Z" fill="${gold}"/><circle cx="17.4" cy="10.8" r="1.2" fill="#fff6e2"/><path d="M9.4 7.6q4.6-5.6 9.8-1l-.4 1.6q-5-1.4-9.2.8Z" fill="${navy}"/><path d="M12.5 20.4v3M15.5 20.4v3" stroke="${gold}" stroke-width="1.3"/></svg>`
const pip='<svg class="me" viewBox="0 0 20 26" aria-hidden="true"><g stroke="#fff6e2" stroke-width="3" stroke-linejoin="round" paint-order="stroke"><path d="M10 11l7 12q-7 3-14 0Z" fill="#e0742c"/><circle cx="10" cy="8" r="5.4" fill="#f3c9a0"/></g><path d="M6 12.6h8v2.6H6Z" fill="#b94024"/><path d="M4.6 8.6a5.4 5.4 0 0 1 10.8 0q-5.4-3.4-10.8 0Z" fill="#3a2a26"/></svg>'

// What Pip looks at, as light that spreads from there.
const look='<svg class="look" viewBox="-40 -40 80 80" aria-hidden="true"><radialGradient id="look" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="38"><stop stop-color="#e0742c" stop-opacity=".85"/><stop offset="1" stop-color="#e0742c" stop-opacity="0"/></radialGradient><path d="M0 0-21-32A38 38 0 0 1 21-32Z" fill="url(#look)"/></svg>'
// `name(room)` is the label, `shut(room)` leaves a place as a faint drawing with no button. `spot` is where Pip stands out of doors
// and the side Pip is seen from, and `goal` the place to go next.
// The tower is one building with two rooms, so it is in colour as soon as the lower one is open.
export function drawMap(here,name,shut,spot,goal){
 const pct=(v,of)=>(v/of*100).toFixed(1)+'%',open=places.filter(([i])=>!shut(i)),[px,py]=spot?[X(spot[0]),Y(spot[1])]:[]
 // The room each name takes up. One that Pip stands on moves the shortest way to where there is nothing else.
 const boxes=new Map(open.map(([i,x,y,w,h])=>{const l=name(i).length*3.6+6,u=i===8?x+l:i===17?x+w-l:x+w/2,v=y+h-(i===17||i===8?5:0);return [i,[u-l,v-20,u+l,v]]})),hits=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3]
 const aside=i=>{
  const [a,b,c,d]=boxes.get(i);if(!spot||!hits([a,b,c,d],[px-10,py-23,px+10,py-1]))return ''
  const ways=[[0,py+21-d],[0,py-25-d],[px+11-a,0],[px-11-c,0]].map(([u,v])=>[Math.abs(u)+Math.abs(v),u,v]).sort((a,b)=>a[0]-b[0])
  for(const [,u,v] of ways){const to=[a+u,b+v,c+u,d+v];if(to[0]>0&&to[1]>0&&to[2]<330&&to[3]<424&&![...boxes].some(([j,o])=>j!==i&&hits(to,o))){boxes.set(i,to);return ` style="translate:${n(u/3.3)}cqw ${n(v/3.3)}cqw"`}}
  return ''
 }
 return `<div class="map"><svg viewBox="0 0 330 424" aria-hidden="true">${land}${rail}${small}${train}${places.map(([i])=>`<g${shut(i===17?8:i)?' class="far"':''}>${art[i]}</g>`).join('')}</svg>${
  open.map(([i,x,y,w,h])=>`<button data-room="${i}"${i===here?' aria-current="location"':''}${i===goal?' class="goal"':''} style="left:${pct(x,330)};top:${pct(y,424)};width:${pct(w,330)};height:${pct(h,424)}"><span${aside(i)}>${name(i)}${i===here&&!spot?mica:''}</span></button>`).join('')}${
  spot?look.replace('aria',`style="left:${pct(px,330)};top:${pct(py,424)};rotate:${Math.round(Math.atan2(-2.5*sin(spot[2]),3.1*cos(spot[2]))*180/pi)}deg" aria`)+pip.replace('aria',`style="left:${pct(px,330)};top:${pct(py,424)}" aria`):''}</div>`
}
