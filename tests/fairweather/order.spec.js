import {test,expect,seed,before,order} from './helpers.js'
import {reader} from './reader.js'

// Whatever is open can be solved next. The order is shuffled from a fixed seed, so a failure replays exactly. ORDER_SEED tries another one.
test('the four corners of the valley can be played in any order',async({page},info)=>{
  test.skip(info.project.name!=='laptop','the order does not depend on the screen');test.setTimeout(2700000)
  let r=Number(process.env.ORDER_SEED||20261225);const below=n=>{r=Math.imul(r^r>>>15,1|r)+0x6d2b79f5>>>0;return r%n}
  await seed(page,{room:0,done:before('choir')});await page.goto('');const {g,solve}=reader(page,info),played=[]
  await g.idle()
  for(;;){
    const {done}=await g.save(),open=order.filter(id=>!done[id]&&Object.keys(before(id)).every(k=>done[k]));if(!open.length)break
    expect((await g.game('open')).sort(),'what is open after '+played.join(', ')).toEqual([...open].sort())
    // Now and then the browser is closed in between.
    if(!below(5)){await page.reload();await g.idle()}
    const id=open[below(open.length)];await solve(id).catch(e=>{e.message+='\n(at '+id+', after '+played.join(', ')+')';throw e});played.push(id)
  }
  expect(played).toHaveLength(order.length-3)
})
