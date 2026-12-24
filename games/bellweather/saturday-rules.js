// Rules for Chapter V, Low Water. Pure data and functions, shared with the unit tests.

// The channel is 5 by 5. Square = row * 5 + column, and row 0 is the open sea.
// A sounding stake stands in clear water and counts the rocks in the squares around it.
export const stakes={1:1,10:2,12:3,14:1,17:3,19:1,20:2,21:3,23:2}
export const rocks=[3,4,7,15,16,18,22]
export const around=i=>[...Array(25).keys()].filter(j=>j!==i&&Math.abs(j%5-i%5)<2&&Math.abs((j/5|0)-(i/5|0))<2)
export const count=(i,list)=>around(i).filter(j=>list.includes(j)).length
// Each square is 0 not marked, 1 a buoy, 2 clear water. Nils owns as many buoys as there are rocks.
export const buoys=a=>a.flatMap((v,i)=>v===1?[i]:[])
export function mark(a,i){
 if(i in stakes)return false
 a[i]=a[i]===1?2:a[i]?0:buoys(a).length<rocks.length?1:2
 return true
}
export const channelOk=a=>buoys(a).join()===rocks.join()

// The moorings. at[ring] is the knot tied there. Rings 0 to 6 go once round the slipway on an oval,
// [x, z] from its middle. No two sides run square to each other, so nothing looks like a corner.
export const rings=[...Array(7).keys()].map(i=>[1.42*Math.sin(.2+i*Math.PI*2/7),-.14-1.2*Math.cos(.2+i*Math.PI*2/7)])
export const ropes=[[2,5],[5,0],[0,6],[6,3],[3,1],[1,4],[4,2],[2,3],[5,6],[5,3]]
export const ropeStart=[0,3,4,5,6,1,2]
// Pairs of rings to swap that clear it from there, as the last hint gives them. A boat solved without any knots saved is tied this way.
export const untangle=[1,4,2,4,3,5,5,6]
export const swap=(a,i,j)=>{[a[i],a[j]]=[a[j],a[i]]}
// Pairs of ropes that cross. Rings on an oval: two ropes cross when their ends take turns round it.
export function crossings(at){
 const ends=ropes.map(r=>r.map(k=>at.indexOf(k)).sort((x,y)=>x-y)),out=[]
 ends.forEach(([a,b],i)=>ends.forEach(([c,d],j)=>{if(a<c&&c<b&&b<d)out.push([i,j])}))
 return out
}

// Where a rope lies between two rings p and q, as [x, z] for u from 0 to 1. A tangled one is pulled tight with a kink
// in it. As `calm` goes to 1 it goes slack and sags away from the middle of the rings, so no two clear ropes ever meet.
export function slack(p,q,calm){
 const [x,z]=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(x,z)||1,[a,b]=[-z/l,x/l],out=6*(a*(p[0]+q[0])/2+b*((p[1]+q[1])/2+.14)),way=Math.max(-1,Math.min(1,out))
 return u=>{const w=calm*way*.1*Math.sin(Math.PI*u)+(1-calm)*.035*Math.sin(2*Math.PI*u);return [p[0]+x*u+a*w,p[1]+z*u+b*w]}
}

// Edda's chart, 100 by 100 with y down. The Finch faces right.
export const stars=[[99,37],[81,18],[79,47],[60,27],[73,69],[50,85],[29,70],[30,44],[3,30],[8,55],[51,56]]
export const lines=[[0,1],[0,2],[1,3],[2,3],[2,4],[2,10],[3,7],[3,10],[4,5],[4,10],[5,6],[6,7],[6,10],[7,8],[7,9],[8,9]]
export const firstStar=6                       // the brightest, under the tail
export const arrows=[0,8]                      // these lines go one way only: 0 to 1 and 4 to 5
export const finchLine=[6,7,8,9,7,3,2,0,1,3,10,2,4,5,6,10,4] // one of the twenty ways, for the last hint
// Which line a step would draw, or -1 when there is none, it is drawn already or it goes against an arrow.
export function lineFor(path,to){
 const from=path.at(-1),used=drawn(path)
 return lines.findIndex(([a,b],n)=>!used.includes(n)&&(a===from&&b===to||!arrows.includes(n)&&b===from&&a===to))
}
export const drawn=path=>path.slice(1).map((to,k)=>lines.findIndex(l=>l.includes(to)&&l.includes(path[k])))
// Go to the next star to draw a line to it. Tap the last star, or go back to the one before, to take the line back.
export function trace(path,i){
 if(path.slice(-2).includes(i))path.pop()
 else if(path.length?lineFor(path,i)>=0:i===firstStar)path.push(i)
 else return false
 return true
}
// Why a star is refused: it is the wrong one to begin with, there is no line to it, the line is drawn, or it has an arrow the other way.
export function refusal(path,to){
 const n=lines.findIndex(l=>l.includes(to)&&l.includes(path.at(-1)))
 return !path.length?'first':n<0?'none':drawn(path).includes(n)?'drawn':'arrow'
}
export const chartOk=path=>path.length===lines.length+1

// The light. The pieces are the head, the tail and the legs. Points are relative to each pivot, 100 by 100 with y down.
// With all three at 0 the shadow is a wren.
export const brass=[
 {pivot:[68,44],shape:[[-12,-8],[-6,-17],[4,-20],[13,-15],[17,-8],[31,-3],[17,1],[13,9],[6,20],[-6,24],[-16,14]]},
 {pivot:[34,52],shape:[[-10,8],[-26,-34],[-17,-40],[-2,-14],[12,-10],[28,-12],[34,-2],[20,14],[2,20]]},
 {pivot:[52,68],shape:[[-26,-10],[0,-14],[24,-14],[22,2],[12,13],[6,16],[8,29],[13,31],[3,31],[1,17],[-4,17],[-3,29],[2,31],[-8,31],[-8,16],[-18,10]]}
]
export const brassStart=[3,6,5]
// A tap turns a piece an eighth of a turn clockwise as you face the wall. One shaft runs from the lamp through the legs,
// the head and the tail, so whatever hangs further along it goes round as well.
export const shaft=[2,0,1]
export const carried=i=>shaft.slice(shaft.indexOf(i))
export const turnBrass=(a,i)=>{for(const k of carried(i))a[k]=(a[k]+1)%8}
// Taps for each piece in turn, from the lamp outwards, as the last hint gives them.
export const brassTurns=/* @__PURE__ */(()=>{const a=brassStart.slice();return shaft.map(i=>{let n=0;while(a[i]){turnBrass(a,i);n++}return n})})()
// The outline a piece throws after so many turns, in the picture's own units.
export const shadow=(k,turns)=>{
 const {pivot:[x,y],shape}=brass[k],c=Math.cos(turns*Math.PI/4),s=Math.sin(turns*Math.PI/4)
 return shape.map(([a,b])=>[x+a*c-b*s,y+a*s+b*c])
}
export const shadowOk=a=>a.every(v=>v%8===0)

export const fresh={buoys:()=>Array(25).fill(0),ropes:()=>ropeStart.slice(),stars:()=>[],shadow:()=>brassStart.slice()}
// One known answer to each puzzle, as the parts to tap in order. Only the tests read it.
export const solutions=/* @__PURE__ */(()=>({
 buoys:rocks,ropes:untangle,stars:finchLine,
 shadow:shaft.flatMap((i,k)=>Array(brassTurns[k]).fill(i))
}))()
