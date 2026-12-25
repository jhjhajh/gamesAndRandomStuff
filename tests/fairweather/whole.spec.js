import {test,expect,seed,before,order} from './helpers.js'
import {reader,J} from './reader.js'

// Until every area is in, there is no way through.
const missing=order.filter(id=>!J.tips[id]);test.skip(missing.length>0,'still being built: '+missing.join(', '))

test('the whole game, from the train to the picnic',async({page},info)=>{
  test.setTimeout(1200000)
  await page.addInitScript(()=>{if(!sessionStorage.once){localStorage.setItem('quiet','yes');sessionStorage.once=1}})
  await page.goto('');const {g,pages,solve,titles}=reader(page,info)
  await g.skip();await pages()
  for(const id of order)await solve(id)
  // Every page of the story was there, and in its order.
  const told=order.flatMap(id=>(J.scenes[id]||[]).map(p=>p[0])).filter(Boolean);let at=0
  for(const t of told){const i=titles.indexOf(t,at);expect(i,'“'+t+'” comes after “'+(titles[at-1]||'the beginning')+'”. All pages: '+titles.join(', ')).toBeGreaterThan(-1);at=i+1}
  expect(titles).not.toContain('')
  // The valley stays, and everybody can still be visited after a reload.
  await page.reload();await g.idle();expect(Object.keys((await g.save()).done).sort()).toEqual([...order].sort())
  for(const room of [2,4,6,8,9]){await g.go(room);await pages();expect((await g.who()).length,'somebody is in room '+room).toBeGreaterThan(0)}
})

// Whatever is open can be solved next. The order is shuffled from a fixed seed, so a failure replays exactly. ORDER_SEED tries another one.
test('the four corners of the valley can be played in any order',async({page},info)=>{
  test.skip(info.project.name!=='laptop','the order does not depend on the screen');test.setTimeout(1200000)
  let r=Number(process.env.ORDER_SEED||20261225);const below=n=>{r=Math.imul(r^r>>>15,1|r)+0x6d2b79f5>>>0;return r%n}
  await seed(page,{room:0,done:before('choir')});await page.goto('');const {g,solve}=reader(page,info),played=[]
  await g.idle()
  for(;;){
    const {done}=await g.save(),open=order.filter(id=>!done[id]&&Object.keys(before(id)).every(k=>done[k]));if(!open.length)break
    expect((await g.game('open')).sort(),'what is open after '+played.join(', ')).toEqual([...open].sort())
    // Now and then the browser is closed in between.
    if(!below(5)){await page.reload();await g.idle()}
    const id=open[below(open.length)];await solve(id);played.push(id)
  }
  expect(played).toHaveLength(order.length-3)
})
