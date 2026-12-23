// When the game cannot draw what a save describes, it puts away the half-done puzzles and opens again.
// What has been solved, found and collected is kept. It tries this once.
const words=v=>Array.isArray(v)?v.filter(x=>typeof x==='string'):[]
export function rescue(){
 try{
  const s=JSON.parse(localStorage.getItem('bellweather-1'))
  if(!s||sessionStorage.getItem('rescued'))return
  sessionStorage.setItem('rescued','1')
  const {room,done,started,turned,dusk,seen,sides,delivered,hints,marks,physical,v8,linked,bolt,post}=s
  localStorage.setItem('bellweather-1',JSON.stringify({room,done,started,turned,dusk,seen,sides,delivered,hints,marks,physical,v8,linked,bolt,post,items:words(s.items),pieces:{},notes:Object.fromEntries(Object.keys(s.notes||{}).map(id=>[id,['','']]))}))
  location.reload()
 }catch{}
}
