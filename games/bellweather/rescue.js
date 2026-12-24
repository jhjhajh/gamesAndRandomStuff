// What to say when this browser cannot draw the game at all. No save is to blame for that.
export function sorry(){document.body.innerHTML='<p role="alert">This game is drawn with WebGL 2, and this browser cannot do that just now. Try another one, or switch on hardware acceleration in the settings.</p>'}
// When the game cannot draw what a save describes, it puts away the half-done puzzles and opens again.
// What has been solved, found and collected is kept, and the save as it was stays under a second name. It tries this once.
// If that was no help either, it says so.
const words=v=>Array.isArray(v)?v.filter(x=>typeof x==='string'):[]
function stuck(){
 document.body.innerHTML='<div role="alert"><p>The game cannot go on from here.</p><button>Try again</button> <button>Start from the beginning</button></div>'
 // Trying again changes nothing. A second rescue would write over the save as it was.
 document.querySelectorAll('button').forEach((b,fresh)=>b.onclick=()=>{if(fresh)try{sessionStorage.removeItem('rescued');localStorage.removeItem('bellweather-1')}catch{}location.reload()})
}
export function rescue(){
 try{
  const text=localStorage.getItem('bellweather-1'),s=JSON.parse(text)
  if(!s||sessionStorage.getItem('rescued'))return stuck()
  sessionStorage.setItem('rescued','1')
  const {room,done,started,turned,dusk,seen,sides,delivered,hints,marks,physical,v8,linked,bolt,post}=s
  try{localStorage.setItem('bellweather-1-before',text)}catch{}
  localStorage.setItem('bellweather-1',JSON.stringify({room,done,started,turned,dusk,seen,sides,delivered,hints,marks,physical,v8,linked,bolt,post,items:words(s.items),pieces:{},notes:Object.fromEntries(Object.keys(s.notes||{}).map(id=>[id,['','']]))}))
  location.reload()
 }catch{stuck()}
}
