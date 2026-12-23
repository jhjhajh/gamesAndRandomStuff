import test from 'node:test'
import assert from 'node:assert/strict'
import * as P from '../../games/bellweather/puzzles.js'
import {readSave} from '../../games/bellweather/saves.js'

const read=s=>readSave(JSON.stringify(s)),kept=(id,a)=>read({done:{},pieces:{[id]:a}}).pieces[id]
const S=P.solutions,boards={
 photos:4,pipes:15,light:9,final:9,dial:2,ticket:9,seats:5,lamp:4,levers:5,weights:5,rings:3,name:4
},lists={mail:S.mail,music:S.music,train:[0,...S.train],drawers:S.drawers,film:S.film,register:S.register}

test('a new player and a damaged save both start fresh',()=>{
 const fresh={room:0,done:{},notes:{},pieces:{},fitted:{},items:[]}
 for(const raw of [null,'','{"room":','"hello"','7','null','[]','{}','{"done":[]}','{"done":"x"}'])assert.deepEqual(readSave(raw),fresh,raw)
})

test('a good save comes back as it was',()=>{
 const s={room:3,started:true,done:{mail:true,enter:true},notes:{letters:['a','b']},pieces:{photos:[1,0,2,3],music:[1,2]},items:['Reel'],fitted:{Winder:true},valves:[2,4],delivery:[1,3],wound:1,hints:2}
 assert.deepEqual(read(s),s)
})

// The limits must never be tighter than the game, or players would lose their place.
test('every step on the way to an answer is kept',()=>{
 for(const [id,a] of Object.entries(lists))for(let n=id==='train'?1:0;n<=a.length;n++)assert.deepEqual(kept(id,a.slice(0,n)),a.slice(0,n),id)
 for(const dusk of [false,true])assert.deepEqual(kept('final',P.freshPieces('final',dusk)),P.freshPieces('final',dusk))
 for(const [id,size] of Object.entries(boards)){assert.equal(P.freshPieces(id).length,size,id);assert.deepEqual(kept(id,P.freshPieces(id)),P.freshPieces(id),id)}
 for(const [id,top] of Object.entries({dial:11,lamp:7,name:7,rings:5,weights:2,levers:1,ticket:1,final:1,pipes:400,light:400}))for(let n=0;n<=top;n++){
  const a=Array(boards[id]).fill(n);assert.deepEqual(kept(id,a),a,id+' at '+n)
 }
 for(const [id,top] of Object.entries({mail:3,music:4,train:8,drawers:5,film:5,register:5}))assert.deepEqual(kept(id,[top]),[top],id)
})

test('parts the rooms could not draw are let go',()=>{
 for(const id of [...Object.keys(boards),...Object.keys(lists)])for(const a of ['x',7,true,null,{0:1},[-1],[99],[.5],['1'],[[1]],[null]])assert.equal(kept(id,a),undefined,id+' '+JSON.stringify(a))
 for(const [id,size] of Object.entries(boards))for(const n of [0,size-1,size+1])assert.equal(kept(id,Array(n).fill(0)),undefined,id+' of '+n)
 for(const id of ['photos','seats'])assert.equal(kept(id,Array(boards[id]).fill(0)),undefined,id+' all the same')
 assert.equal(kept('train',[]),undefined)
})

test('one damaged part does not cost the rest',()=>{
 const s=read({room:2,done:{mail:true},notes:'x',items:'Reel',fitted:[],valves:[9,9],delivery:[4],wound:'x',pieces:{train:[99],music:[2,3],tomorrow:['kept for a later version']}})
 assert.deepEqual(s,{room:2,done:{mail:true},notes:{},items:[],fitted:{},wound:1,pieces:{music:[2,3],tomorrow:['kept for a later version']}})
})
