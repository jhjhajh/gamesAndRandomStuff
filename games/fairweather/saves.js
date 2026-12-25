// Where the game is saved, and what to do with a save that it cannot draw.
export const KEY='fairweather-1'
// Whether somebody has played the first game to its end in this browser. Its save is only ever read.
export const known=storage=>{try{return !!JSON.parse(storage.getItem('bellweather-1')).done.calendar}catch{return false}}
function stuck(){
 document.body.innerHTML='<div role="alert"><p>The game cannot go on from here.</p><button>Try again</button> <button>Start from the beginning</button></div>'
 // Trying again changes nothing. A second rescue would write over the save as it was.
 document.querySelectorAll('button').forEach((b,fresh)=>b.onclick=()=>{if(fresh)try{sessionStorage.removeItem('rescued-'+KEY);localStorage.removeItem(KEY)}catch{}location.reload()})
}
// It puts away the half-done puzzles and opens again. What has been solved and found is kept, and the save as it was stays under a
// second name. It tries this once. If that was no help either, it says so.
export function rescue(){
 try{
  const text=localStorage.getItem(KEY),s=JSON.parse(text)
  if(!s||sessionStorage.getItem('rescued-'+KEY))return stuck()
  sessionStorage.setItem('rescued-'+KEY,'1')
  const {room,done,started,seen,strays,hints}=s
  // A game that has only just begun does not push out an older one.
  try{if(Object.keys(done||{}).length||!localStorage.getItem(KEY+'-before'))localStorage.setItem(KEY+'-before',text)}catch{}
  localStorage.setItem(KEY,JSON.stringify({room,done,started,seen,strays,hints,pieces:{},notes:Object.fromEntries(Object.keys(s.notes||{}).map(id=>[id,['','']]))}))
  location.reload()
 }catch{stuck()}
}
