// Chapter VI: the answers, the starting positions and what each tap does to them.
// Nothing here knows about the scene, so tests/unit/spareday.test.js can try every possibility.
import {melody} from './puzzles.js'

// The four friends in the order the rest of the game keeps them, and the sign each one has.
export const friends=['Wilf','Rosa','Edda','Nils'],signs=['loaf','acorn','moon','anchor']

// ── The chime drum ─────────────────────────────────────────────────
// pins[column] is a row, 0 to 4, lowest note at the bottom. They are the five notes of the music box.
// The journal keeps the tune as the box plays it. He hummed it the other way round.
export const drumNotes=[262,294,330,392,440]
export const drumStart=[4,3,0,2,1,0]
export const drumAnswer=melody.slice().reverse()
export const LEVER=30                         // holes are column * 5 + row, and the lever comes after them
export function drumTap(a,i){
 if(i<LEVER)a[Math.floor(i/5)]=i%5
 return i===LEVER&&a.join()===drumAnswer.join()
}

// ── Four keys ──────────────────────────────────────────────────────
// The array is the keys that have been turned, in order. Turning a key again takes it back out.
export const keyOrder=[2,3,0,1]               // Edda, Nils, Wilf, Rosa
export const keySides=[0,2,1,3]               // whose keyhole is on each side, going round to the right
export const TURN_LEFT=4,TURN_RIGHT=5
export function keysTap(a,i){
 const at=a.indexOf(i)
 if(at>=0)a.splice(at,1);else if(i<4&&a.length<4)a.push(i)
 return a.join()===keyOrder.join()
}
export const keysWrong=a=>a.length===4&&a.join()!==keyOrder.join()

// ── The lanterns ───────────────────────────────────────────────────
// [column, row, how many strings the post holds]. The table stands under the middle row.
export const posts=[[0,0,2],[2,0,3],[4,0,2],[0,2,3],[4,2,4],[2,3,2],[0,4,2],[2,4,4],[4,4,2]]
// Pairs of posts in line with nothing between them. The array holds how many strings hang on each, 0 to 2.
export const spans=posts.flatMap(([x,y],i)=>[[1,0],[0,1]].flatMap(([u,v])=>{
 const next=posts.map(([a,b],j)=>[u?a-x:b-y,j,u?b===y:a===x]).filter(([d,,line])=>line&&d>0).sort((p,q)=>p[0]-q[0])[0]
 return next?[[i,next[1]]]:[]
}))
export const spanOf=(p,q)=>spans.findIndex(([i,j])=>i===p&&j===q||i===q&&j===p)
export const held=(a,p)=>spans.reduce((n,[i,j],k)=>n+(i===p||j===p?a[k]:0),0)
const level=k=>posts[spans[k][0]][1]===posts[spans[k][1]][1]
export function crosses(k,l){
 if(level(k)===level(l))return false
 const [[a,b],[c,d]]=(level(k)?[k,l]:[l,k]).map(n=>spans[n].map(i=>posts[i]))
 return a[0]<c[0]&&c[0]<b[0]&&c[1]<a[1]&&a[1]<d[1]
}
// The string that is in the way of a new one, or -1.
export const inTheWay=(a,k)=>spans.findIndex((_,l)=>a[l]>0&&crosses(k,l))
// The posts that get any power. The plug is at the foot of the first one.
export function powered(a){
 const on=new Set([0]),pairs=spans.filter((_,k)=>a[k])
 // A string can only bring in one new post at a time, so this many rounds is always enough.
 posts.forEach(()=>pairs.forEach(([i,j])=>{if(on.has(i)||on.has(j))on.add(i).add(j)}))
 return on
}
export const joined=a=>powered(a).size===posts.length
export const full=a=>posts.every((p,i)=>held(a,i)===p[2])
export const lanternStart=spans.map(()=>0)
export const lanternsDone=a=>full(a)&&spans.every((_,k)=>!a[k]||inTheWay(a,k)<0)&&joined(a)
export const lanternAnswer=(()=>{
 const a=lanternStart.slice()
 for(const [p,q,n] of [[0,1,2],[1,2,1],[2,4,1],[3,4,2],[3,6,1],[4,8,1],[5,7,2],[6,7,1],[7,8,1]])a[spanOf(p,q)]=n
 return a
})()
// A second tap in line with the first hangs a string, then another, then takes both down.
// Returns the span, or a negative number when nothing can hang there: -1 not in line, -2 another string is in the way.
export function hang(a,p,q){
 const k=spanOf(p,q)
 if(k<0)return -1
 if(!a[k]&&inTheWay(a,k)>=0)return -2
 a[k]=(a[k]+1)%3
 return k
}

// ── The town calendar ──────────────────────────────────────────────
// Three windows. Each has one blank. It stopped at Thursday 28 March.
export const windows=[
 ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday',''],
 [...Array.from({length:31},(_,i)=>String(i+1)),''],
 ['January','February','March','April','May','June','July','August','September','October','November','December','']
]
export const calendarStart=[3,27,2]
export const calendarAnswer=windows.map(w=>w.indexOf(''))
export const HANDLE=6                         // parts 0 to 5 are the upper and lower half of each window
export function calendarTap(a,i){
 if(i<HANDLE){const w=Math.floor(i/2),n=windows[w].length;a[w]=(a[w]+(i%2?1:n-1))%n}
 return i===HANDLE&&calendarAnswer.every((v,w)=>a[w]===v)
}
// The days the town has had already. It says something about those when the handle comes down on them.
export const dayOn=a=>{const [day,number,month]=windows.map((w,i)=>w[a[i]]);return day==='Friday'&&number+month!=='29March'?'':day}

// ── One known way through each, as taps ────────────────────────────
const round=(from,to)=>Array((to-from+4)%4).fill(TURN_RIGHT)
// Only the tests use these. The mark lets the build leave them out of the page.
export const solutions=/* @__PURE__ */(()=>({
 drum:[...drumAnswer.map((row,column)=>column*5+row),LEVER],
 // Walk the cabinet round to each keyhole before turning its key.
 keys:keyOrder.flatMap((who,n)=>[...round(n?keySides.indexOf(keyOrder[n-1]):0,keySides.indexOf(who)),who]),
 lanterns:spans.flatMap((pair,k)=>Array(lanternAnswer[k]).fill(pair).flat()),
 // Forward for the day and the number, back for the month, whichever is the shorter way to the blank.
 calendar:[...calendarStart.flatMap((from,w)=>{const n=windows[w].length,on=(calendarAnswer[w]-from+n)%n;return Array(Math.min(on,n-on)).fill(w*2+(on<=n-on?1:0))}),HANDLE]
}))()
