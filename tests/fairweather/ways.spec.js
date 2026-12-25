import {test,expect,seed,driver,before,order} from './helpers.js'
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
  const g=driver(page,info),shut=rooms.filter(r=>r.needs)
  await page.addInitScript(states=>{const n=+(sessionStorage.n||0);sessionStorage.n=n+1;localStorage.setItem('fairweather-1',states[n]);localStorage.setItem('quiet','yes')},shut.map(r=>JSON.stringify({room:r.exits.find(e=>!J.rooms[e].needs||before(r.needs)[J.rooms[e].needs]),done:before(r.needs),pieces:{},notes:{},started:true,poured:9,seen:Object.fromEntries(J.rooms.map((_,i)=>[i,true]))})))
  for(const r of shut){
    await page.goto('');await g.idle();const {room}=await g.where()
    expect((await g.told(()=>g.look('to'+r.i))).length,r.name+' says why it is shut').toBeGreaterThan(9);expect((await g.where()).room).toBe(room)
  }
})
