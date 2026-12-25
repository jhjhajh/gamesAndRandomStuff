import {test,expect,seed,before,order} from './helpers.js'
import {reader,J} from './reader.js'

// Every puzzle by itself, from the moment it opens: the way a player gets to it, every move by tap or by jar, and the pages that follow.
for(const id of order)test(id+' can be solved',async({page},info)=>{
  test.skip(!J.tips[id],'still being built')
  const room=J.locations[id]
  await seed(page,{room:J.after[id]?room:1,done:before(id)});await page.goto('');const {g,solve,titles}=reader(page,info)
  await g.idle();expect(await g.game('open')).toContain(id);await solve(id)
  // Its pages came in their order, and nothing else was solved on the way.
  const told=(J.scenes[id]||[]).map(p=>p[0]).filter(Boolean);expect(titles.filter(t=>told.includes(t))).toEqual(told)
  expect(Object.keys((await g.save()).done).sort()).toEqual([...Object.keys(before(id)),id].sort())
  // It stays solved, and looks it.
  await page.reload();await g.idle();expect((await g.save()).done[id]).toBe(true)
})
