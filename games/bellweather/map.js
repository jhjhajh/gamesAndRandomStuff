// The town map: one drawing, with a button over each landmark.
// [room, left, top, width, height] in the drawing's own units (330 by 424).
export const places=[
 [16,22,8,104,82],[15,210,52,112,90],[14,34,126,104,88],[12,204,168,108,68],
 [17,147,238,157,30],[8,118,268,92,56],[13,214,258,100,74],[0,6,253,108,66],[9,10,334,112,71],[18,146,328,108,70]
]
const roof='#c4573c',wall='#f7ead0',navy='#1d3d49',gold='#d6983f',teal='#2f7a76',wood='#8a5a40'
const tree=(x,y,s=1)=>`<path d="M${x} ${y}v-${5*s}" stroke="${wood}" stroke-width="2"/><circle cx="${x}" cy="${y-9*s}" r="${6*s}" fill="#7fa05c"/>`
const pine=(x,y,s=1)=>`<path d="M${x-5*s} ${y}h${10*s}L${x} ${y-16*s}Z" fill="#5f8a5e"/>`
const house=(x,y,w,h,r=roof,door=teal)=>`<path d="M${x} ${y}h${w}v-${h}h-${w}Z" fill="${wall}"/><path d="M${x-4} ${y-h}h${w+8}L${x+w/2+5} ${y-h-13}h-10Z" fill="${r}"/><path d="M${x+w/2-4} ${y}v-9a4 4 0 0 1 8 0v9Z" fill="${door}"/>`
const wave=(x,y)=>`<path d="M${x} ${y}q4-4 8 0t8 0" fill="none" stroke="#7fb4b8" stroke-width="1.6" stroke-linecap="round"/>`
const art={
 // Edda's dome on the Hill, with its beam.
 16:`<path d="M78 40 132 22v20Z" fill="#f3d98c"/><path d="M50 62h42v-18h-42Z" fill="${wall}"/><path d="M48 45a23 21 0 0 1 46 0Z" fill="${navy}"/><path d="M69 24a23 21 0 0 1 12 4l-4 17h-9Z" fill="#f6cf6c"/><path d="M67 62v-9a4 4 0 0 1 8 0v9Z" fill="${teal}"/>`,
 // A boat at the quay.
 15:`<path d="M222 112h34v14h-34Z" fill="#a99a8c"/><path d="M226 126v8M250 126v8" stroke="#8b7d72" stroke-width="3"/><path d="M262 116h38q-3 12-10 12h-19q-7 0-9-12Z" fill="${teal}"/><path d="M280 116V78" stroke="${wood}" stroke-width="2.4"/><path d="M283 82q18 12 15 29h-15Z" fill="#fff6e2"/><path d="M277 88v23h-12q2-15 12-23Z" fill="#e9b7a0"/>`,
 // The windmill.
 14:`<path d="M66 192l6-40h16l6 40Z" fill="${wall}"/><path d="M70 152a10 11 0 0 1 20 0Z" fill="${roof}"/><path d="M76 192v-9a4 4 0 0 1 8 0v9Z" fill="${teal}"/><g transform="translate(80 153) rotate(24)" fill="#fff6e2" stroke="${wood}" stroke-width="1.6">${[0,90,180,270].map(a=>`<path transform="rotate(${a})" d="M0 0v-30h9v22H0"/>`).join('')}</g><circle cx="80" cy="153" r="3" fill="${navy}"/>`,
 // The mended bridge.
 12:`<path d="M212 208h96" stroke="${wood}" stroke-width="5"/><path d="M218 211v14M242 211v14M278 211v14M302 211v14" stroke="${wood}" stroke-width="4"/><path d="M218 206q12-22 24-22t18 22q6-22 18-22t24 22" fill="none" stroke="${roof}" stroke-width="3"/>`,
 // The tower: its dial, and the door at its foot.
 17:`<g transform="translate(-10 8)"><path d="M158 292v-66h28v66Z" fill="${wall}"/><path d="M152 227h40l-9-9h-22ZM161 218h22L172 196Z" fill="${navy}"/><circle cx="172" cy="240" r="10.5" fill="#fff6e2" stroke="${gold}" stroke-width="2.6"/><path d="M172 233v7l5 3" fill="none" stroke="${navy}" stroke-width="1.8" stroke-linecap="round"/></g>`,
 8:`<path d="M156 300v-11a6 6 0 0 1 12 0v11Z" fill="${teal}"/><path d="M155 272h14" stroke="${gold}" stroke-width="2"/>`,
 9:`<g transform="translate(-207 71)"><path d="M240 312h66v-6h-66Z" fill="#a99a8c"/><path d="M246 306v-20M300 306v-20" stroke="${navy}" stroke-width="3"/><path d="M236 288h74l-8-10h-58Z" fill="${roof}"/><circle cx="273" cy="297" r="5.5" fill="#fff6e2" stroke="${gold}" stroke-width="2"/></g>`,
 0:`${tree(30,294,1.1)}${house(42,292,34,20)}<path d="M66 262v-9h6v12Z" fill="${wood}"/><path d="M88 292v-7" stroke="${wood}" stroke-width="2"/><path d="M84 285v-5a4 4 0 0 1 8 0v5Z" fill="${roof}"/>`,
 13:`<g transform="translate(192 -60)">${house(48,372,48,18,teal,roof)}<path d="M62 343h20v13h-20Z" fill="#fff6e2" stroke="${gold}" stroke-width="1.6"/><path d="M62 343l10 7 10-7" fill="none" stroke="${gold}" stroke-width="1.6"/></g>`,
 18:`<path d="M162 342q19 15 38 0 19 15 38 0" fill="none" stroke="${navy}" stroke-width="1.4"/><path d="M162 340v34M200 340v34M238 340v34" stroke="${wood}" stroke-width="2.6"/><g fill="#f2bf55" stroke="${gold}">${[[171,350],[181,352],[191,350],[209,350],[219,352],[229,350]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g><path d="M170 364h60v4h-60Z" fill="#fff6e2"/><path d="M176 368v7M224 368v7" stroke="${wood}" stroke-width="2.4"/><path d="M182 364a4 4 0 0 1 8 0ZM196 364a5 4 0 0 1 10 0ZM213 364a4 5 0 0 1 8 0Z" fill="${roof}"/>`
}
const land=`<rect width="330" height="424" fill="#dfe2b2"/>
<path d="M206 0C200 20 224 28 220 48S226 70 214 82 206 112 196 126 196 150 204 164 214 196 204 214C180 222 150 208 120 214S70 214 44 224C74 236 108 228 150 234S250 232 290 238C302 232 306 214 308 196S322 172 330 168V0Z" fill="#b9d8d6"/>
<path d="M22 70Q70 34 128 70q-54 14-106 0Z" fill="#cbd593"/><path d="M0 336q90-26 190 2t140-10v96H0Z" fill="#d3db9f"/>
${wave(240,24)}${wave(286,44)}${wave(298,146)}${wave(96,222)}${wave(222,150)}${wave(250,228)}
${pine(150,72)}${pine(162,78,.8)}${pine(141,78,.7)}${tree(34,160,.9)}${tree(116,122,.9)}${tree(140,146,.7)}${tree(116,330,.8)}${tree(282,372,.9)}${tree(270,378,.7)}
<path d="M22 226h13v-7h-13Z" fill="#a99a8c"/><path d="M24 219v-8M33 219v-8" stroke="${wood}" stroke-width="1.8"/><path d="M19 212l9.5-7 9.5 7Z" fill="${roof}"/>
${tree(191,172,1.5)}<path d="M180 194h16v-9l-8-7-8 7Z" fill="${roof}"/><path d="M185 194v-7h6v7Z" fill="${wall}"/>`
// The line is a loop: out of the station, round by the Well and the Hill, back over the bridge and home. The dots are its stops.
const line='M66 412H26Q10 412 10 396V150C10 112 40 96 76 95S186 96 187 124 156 164 132 184 150 202 176 203L262 206H302Q318 206 318 222V396Q318 412 302 412Z'
const rail=`<path d="${line}" fill="none" stroke="#fff6e2" stroke-width="7"/><path d="${line}" fill="none" stroke="#7a5a48" stroke-width="5" stroke-dasharray="1.6 4"/><path d="${line}" fill="none" stroke="#7a5a48" stroke-width="1.6"/>`
const stops=[[66,412],[10,222],[76,95],[142,99],[187,124],[164,158],[131,186],[186,203.5],[318,296]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="#fff6e2" stroke="#7a5a48" stroke-width="2"/>`).join('')
const train=`<path d="M184 402h22v9h-22ZM209 402h22v9h-22Z" fill="${teal}"/><path d="M187 404.5h16M212 404.5h16" stroke="#ffe29c" stroke-width="3" stroke-dasharray="3 2"/><path d="M234 403h12v-4h7v12h-19Z" fill="${navy}"/><path d="M237 403v-5" stroke="${gold}" stroke-width="2.6"/><path d="M188 412.5h62" stroke="${navy}" stroke-width="2.4" stroke-dasharray="3 4" stroke-linecap="round"/>`

// Mica sits on wherever you are.
const mica=`<svg viewBox="0 0 26 24" aria-hidden="true"><path d="M3 9l6 5-1 4Z" fill="#23595a"/><ellipse cx="14" cy="13.5" rx="7.6" ry="7.2" fill="${teal}"/><path d="M10 14q5 6 10 1-1 6-6 5.6T10 14Z" fill="#f3d9a4"/><path d="M20.6 10.6l4.6 1.8-4.8 1.7Z" fill="${gold}"/><circle cx="17.4" cy="10.8" r="1.2" fill="#fff6e2"/><path d="M9.4 7.6q4.6-5.6 9.8-1l-.4 1.6q-5-1.4-9.2.8Z" fill="${navy}"/><path d="M12.5 20.4v3M15.5 20.4v3" stroke="${gold}" stroke-width="1.3"/></svg>`

// `name(room)` is the label, `shut(room)` leaves a place as a faint drawing with no button.
// The tower is one building with two rooms, so it is in colour as soon as the lower one is open.
export function drawMap(here,name,shut){
 const pct=(v,of)=>(v/of*100).toFixed(1)+'%'
 return `<div class="map"><svg viewBox="0 0 330 424" aria-hidden="true">${land}${rail}${stops}${train}${places.map(([i])=>`<g${shut(i===17?8:i)?' class="far"':''}>${art[i]}</g>`).join('')}</svg>${
  places.filter(([i])=>!shut(i)).map(([i,x,y,w,h])=>`<button data-room="${i}"${i===here?' aria-current="location"':''} style="left:${pct(x,330)};top:${pct(y,424)};width:${pct(w,330)};height:${pct(h,424)}"><span>${name(i)}${i===here?mica:''}</span></button>`).join('')}</div>`
}
