// The rain garden. How a puzzle is written down stands in station-rules.js.
import {RAIN,SNOW,WIND,SUN} from './valley.js'

// ── The frog choir ─────────────────────────────────────────────────
// On which beats each of the eight frogs croaks, counted from its nose. And how many voices each beat is meant to have.
export const frogs=[[5,6],[3,5,8],[1,4,6,8],[2,3,7],[3,8],[1,5,6,8],[2,3,6,7],[5,7]]
export const music=[1,1,2,1,2,3,2,2]
// How many are heard on each beat, when those with a leaf over them are silent.
export const heard=a=>music.map((_,b)=>frogs.filter((f,i)=>!a[i]&&f.includes(b+1)).length)
// Parts 0 to 7 are the frogs, 8 the music stand.
export const choir={
 start:()=>Array(8).fill(0),
 tap(a,i){
  if(i<8){a[i]=1-a[i];return false}
  const now=heard(a),off=music.filter((n,b)=>n!==now[b]).length
  return !off||(off===1?'One beat is wrong. They stop there and look at one another.':off+' beats are wrong. They sing it all the same, to the end of what they know.')
 },
 steps:[1,3,5,8]
}

// ── Half a word ────────────────────────────────────────────────────
// Every letter on the lock looks the same above and below, so half of it and its reflection make it whole.
export const letters='BCDEHIKOX',word='BEECH'
export const spelled=a=>a.slice(0,5).map(n=>letters[n]).join('')
// Parts 0 to 4 are the wheels. Behind them stands the pond, 5, which is no part of the lock but is remembered: 1 while it is frozen.
export const boards={
 start:()=>[...[...'OXIDE'].map(c=>letters.indexOf(c)),0],
 tap(a,i,{jar=-1}={}){
  if(i===5){
   if(jar===SNOW&&!a[5]){a[5]=1;return 'It freezes, smooth and black. The rain runs off it.'}
   if(jar===SUN&&a[5]){a[5]=0;return 'It groans and lets go. There are rings again.'}
   return false
  }
  if(jar>=0)return false
  a[i]=(a[i]+1)%letters.length;return spelled(a)===word
 },
 steps:[[SNOW,5]]
}
boards.start().slice(0,5).forEach((n,i)=>{for(let k=(letters.indexOf(word[i])-n+letters.length)%letters.length;k--;)boards.steps.push(i)})

// ── Heads in the sun ───────────────────────────────────────────────
// Sixteen sunflowers, row by row from the back, places from the left.
export const flowers=[2,3,1,4, 4,1,3,2, 3,4,2,1, 1,2,4,3]
// From where the sun can be held to a row: which flowers it meets, the nearest first.
const down=c=>[c,c+4,c+8,c+12],across=r=>[r*4,r*4+1,r*4+2,r*4+3]
export const stakes=[down(0),down(1),across(2).reverse(),down(3).reverse(),across(0)]
// Whoever stands behind somebody taller gets nothing.
export const lit=(k,f=flowers)=>{let top=0;return stakes[k].filter(i=>f[i]>top&&(top=f[i]))}
const rows=[0,1,2,3].map(across),whole=a=>rows.filter(r=>r.every(i=>a[i]===flowers[i])).length,count=['No row looks','One row looks','Two rows look','Three rows look']
// Parts 0 to 15 are the tags, 16 to 20 the stakes. Behind the tags the array keeps which stakes have been tried: the slate there remembers.
export const bells={
 // To begin again leaves the slates as they are.
 start:(was=[])=>Array.from({length:21},(_,i)=>i>15&&was[i]||0),
 tap(a,i,{jar=-1}){
  if(i>15){
   if(jar<0)return a[i]?false:'A stake with a slate on it. The slate is empty. It could do with some light behind it.'
   if(jar===SUN)a[i]=1
   return false
  }
  if(jar>=0)return false
  a[i]=(a[i]+1)%5
  const n=whole(a);return n===4||(a.slice(0,16).every(Boolean)?count[n]+' up and down again.':false)
 },
 steps:[0,1,2,3,4].map(k=>[SUN,16+k]).concat(flowers.flatMap((n,i)=>Array(n).fill(i)))
}

// ── It was for the picnic ──────────────────────────────────────────
// The board that turns the ditch: 0 to the pond, 1 to the meadow. The ditch in the garden: 0 water, 1 ice. Its dry end: 0 dry, 1 water, 2 ice.
const BOARD=0,DITCH=1,END=2
// Parts: 0 the board, 1 the dry end, 2 the ditch, 3 the pumpkin.
export const pumpkin={
 start:()=>[0,0,0],
 tap(a,i,{jar=-1}){
  if(jar<0){
   if(i===0){if(a[DITCH])return 'It is frozen in.';a[BOARD]=1-a[BOARD];return false}
   return i===3?'You push. It has pushed back for seven years, and it is good at it.':false
  }
  if(i===3){
   if(jar!==WIND)return false
   if(!a[DITCH])return 'It rocks. It has rocked before.'
   if(!a[BOARD]){a[DITCH]=0;return 'It slides off, takes the bend and goes into the pond. Tilda fetches it back. “It likes it in there,” she says.'}
   return a[END]===2||(a[END]?'It slides as far as the ice goes, thinks about getting wet, and rolls back.':'It slides as far as the ice goes. Then there is only a dry ditch, and it rolls back.')
  }
  if(i===0)return false
  if(jar===RAIN){
   if(!a[BOARD])return i===1?'It runs up the ditch a little and back out again. The board is in the way.':'The rain goes left, like everything else in here. The pond says thank you.'
   if(a[END]===2)return 'It runs along on top of the ice.'
   a[END]=1
  }
  if(jar===SNOW){a[DITCH]=1;if(a[END])a[END]=2}
  if(jar===SUN){a[DITCH]=0;a[END]=a[END]===2?1:0}
  return false
 },
 steps:[0,[RAIN,1],[SNOW,2],[WIND,3]]
}
