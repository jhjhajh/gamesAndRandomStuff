import {test,expect,seed,series,driver,before,order} from './helpers.js'
import {J} from '../../games/fairweather/places.js'
import {places} from '../../games/fairweather/valley.js'

// The rooms with walls round them, and every place that a door of theirs leads to.
const rooms=J.rooms.map((r,i)=>({...r,i})).filter(({i})=>!places[i]),doors=rooms.flatMap(r=>r.exits.flatMap(to=>[[to,r.i],[r.i,to]])).filter(([a,b],n,all)=>all.findIndex(([c,d])=>a===c&&b===d)===n)

test('every door leads through with one tap, from both sides',async({page},info)=>{
  await seed(page,{room:0,done:before(order.at(-1))});await page.goto('');const g=driver(page,info);await g.idle()
  expect(doors.length).toBeGreaterThan(9)
  for(const [from,to] of doors){
    if((await g.where()).room!==from)await g.go(from)
    await g.look('to'+to);expect((await g.where()).room,J.rooms[from].name+' → '+J.rooms[to].name).toBe(to)
  }
})

test('a door that is still shut says why',async({page},info)=>{
  const g=driver(page,info),shut=rooms.filter(r=>r.needs),open=await series(page,shut.map(r=>({room:r.exits.find(e=>!J.rooms[e].needs||before(r.needs)[J.rooms[e].needs]),done:before(r.needs)})))
  for(const [n,r] of shut.entries()){
    await open(n);await g.idle();const {room}=await g.where()
    expect((await g.told(()=>g.look('to'+r.i))).length,r.name+' says why it is shut').toBeGreaterThan(9);expect((await g.where()).room).toBe(room)
  }
})

// Some clues are in the close look of their puzzle, some are handed over by somebody, and some show only later. All others lie or hang about,
// and are read here as soon as they are of use.
const later={pane:'only with steam on it',sheet:'on the music stand',word:'beside the lock',stood:'on the gate',signeDiary:'from Signe',signe:'from Signe',otisDiary:'from Otis',otis:'from Otis',blue:'after the bell',yellow:'after the bell',gardener:'Tilda is somewhere else by then'}
test('every clue that lies about can be read there',async({page},info)=>{
  const g=driver(page,info),clues=Object.keys(J.foundAt).filter(k=>k in J.clues&&!later[k]),lost=[],waits=(id,use)=>id===use||(J.after[id]||[]).some(k=>waits(k,use))
  const open=await series(page,clues.map(k=>{const use=J.solves?.[k]||J.ids.find(id=>J.links[id]?.includes(k));return {room:J.foundAt[k],done:Object.fromEntries(J.ids.filter(id=>!use||!waits(id,use)).map(id=>[id,true]))}}))
  expect(clues.length).toBeGreaterThan(20)
  for(const [n,k] of clues.entries()){
    await open(n);await g.idle();if((await g.where()).room!==J.foundAt[k])await g.go(J.foundAt[k])
    const missed=await g.look(k).then(()=>'',e=>e.message),{notes}=await g.save();if(!notes[k])lost.push(k+' in '+J.rooms[J.foundAt[k]].name+': '+(missed||'the tap found something else'))
  }
  expect(lost).toEqual([])
})
