import {test,expect,order} from './helpers.js'
import {reader,J} from './reader.js'

// Until every area is in, there is no way through.
const missing=order.filter(id=>!J.tips[id]);test.skip(missing.length>0,'still being built: '+missing.join(', '))

test('the whole game, from the train to the picnic',async({page},info)=>{
  test.setTimeout(2700000)
  await page.addInitScript(()=>{if(!sessionStorage.once){localStorage.setItem('quiet','yes');sessionStorage.once=1}})
  await page.goto('');const {g,pages,solve,titles}=reader(page,info)
  await g.skip();await pages()
  for(const id of order)await solve(id).catch(e=>{e.message+='\n(at '+id+', after '+order.indexOf(id)+' others)';throw e})
  // Every page of the story was there, and in its order.
  const told=order.flatMap(id=>(J.scenes[id]||[]).map(p=>p[0])).filter(Boolean);let at=0
  for(const t of told){const i=titles.indexOf(t,at);expect(i,'“'+t+'” comes after “'+(titles[at-1]||'the beginning')+'”. All pages: '+titles.join(', ')).toBeGreaterThan(-1);at=i+1}
  expect(titles).not.toContain('')
  // The valley stays, and everybody can still be visited after a reload.
  await page.reload();await g.idle();expect(Object.keys((await g.save()).done).sort()).toEqual([...order].sort())
  for(const room of [2,4,6,8,9]){await g.go(room);await pages();expect((await g.who()).length,'somebody is in room '+room).toBeGreaterThan(0)}
})
