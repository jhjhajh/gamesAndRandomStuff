// What a saved game may hold. Players keep saves for years and some come back
// damaged, so what the rooms could not draw is let go here and the rest is kept.
import {freshPieces} from './puzzles.js'

const record=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
const upTo=(n,top)=>Number.isInteger(n)&&n>=0&&n<=top
const numbers=(a,top)=>Array.isArray(a)&&a.every(n=>upTo(n,top))

// The highest number each puzzle uses. Pipes and mirrors count every turn, so they have no top.
const tops={mail:3,photos:3,pipes:Infinity,music:4,train:8,light:Infinity,drawers:5,film:5,final:1,register:5,dial:11,
 ticket:1,seats:4,lamp:7,levers:1,weights:2,rings:5,name:7}

// Pictures and passengers only trade places, so each is there once.
const trades=['photos','seats']

// A board keeps its size and a sequence only grows. What a puzzle starts with always fits.
function fits(id,a){
 const start=freshPieces(id)
 return Array.isArray(a)&&(start.length>1?a.length===start.length:a.length>=start.length)
  &&a.every((n,i)=>n===start[i]||upTo(n,tops[id]))&&(!trades.includes(id)||new Set(a).size===a.length)
}

export function readSave(raw){
 let s=null
 try{s=JSON.parse(raw)}catch{}
 // A damaged or foreign save starts a fresh chapter rather than a blank page.
 if(!record(s?.done))s={room:0,done:{}}
 for(const k of ['notes','pieces','fitted'])if(!record(s[k]))s[k]={}
 if(!Array.isArray(s.items))s.items=[]
 // Puzzles this version has never heard of are left for the version that has.
 for(const id of Object.keys(s.pieces))if(Object.hasOwn(tops,id)&&!fits(id,s.pieces[id]))delete s.pieces[id]
 if(!numbers(s.valves,4)||s.valves.length!==2)delete s.valves
 if(!numbers(s.delivery,3))delete s.delivery
 if(s.wound)s.wound=1
 return s
}
