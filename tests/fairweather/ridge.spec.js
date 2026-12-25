import {test,expect,seed,driver,before,eyes,RAIN,WIND,SUN} from './helpers.js'

// What `each.spec.js` cannot see: it sets Pip down beside every part, and it never drags or reads anything.
const open=async(page,info,done,more={})=>{await seed(page,{room:6,done,...more});await page.goto('');const g=driver(page,info);await g.idle();return g}
const place=page=>page.evaluate(()=>{const {pip}=window.fairweather,{x,y,z}=pip.at;return {x,y,z,air:!!pip.wing}})
// Where a part is in the picture just now. Nobody walks round it here: from this spot it has to be in sight.
const sight=async(g,key)=>{const p=await g.game('find',key);expect(p,key+' is in sight').toBeTruthy();return [p.x,p.y]}

test('from the end of the gangway two warm slates lead to the Needle, and one does not',async({page},info)=>{
  test.skip(eyes,'the way down is a look over the edge there')
  const g=await open(page,info,before('needle')),kite='needle/tile5',solved=async()=>!!(await g.save()).done.needle
  // Along the planks and no further. Whoever arrives there has everything in front of them.
  const out=async()=>{await page.evaluate(()=>{const {pip,world,stand}=window.fairweather;stand(33,-54.6,Math.PI/2,13.4);pip.walk(42.8,-54,null,.3,world.pull,true,2,13)});await g.idle()}
  await out();expect(await g.told(async()=>g.at(...await sight(g,kite)))).toMatch(/no way|no bridge/i);expect((await place(page)).y).toBeGreaterThan(9)
  // Only the far one is too far to jump.
  await out();await g.pour(SUN,await sight(g,'needle/tile1'));await out();await g.at(...await sight(g,kite));await g.idle();expect(await solved()).toBe(false)
  // The near one as well, and a tap into the warm air carries Pip up. From up there it is one more tap.
  await out();await g.pour(SUN,await sight(g,'needle/tile0'));expect((await g.save()).pieces.needle).toEqual([1,0])
  await g.at(...await page.evaluate(()=>window.fairweather.spot(47.5,11,-51)));await g.idle()
  const up=await place(page);expect(up.air).toBe(true);expect(up.y).toBeGreaterThan(13);expect(Math.hypot(up.x-47.5,up.z+51)).toBeLessThan(1.5)
  await g.at(...await sight(g,kite));await expect.poll(solved).toBe(true)
  // It flies over the hut from then on, and nothing up here looks different from what it is.
  await pages(page,g)
  expect(await g.game('stale')).toEqual([])
})

const pages=async(page,g)=>{for(let n=0;n<8;n++){await g.idle();const next=page.locator('dialog[open] button').first();if(!await next.isVisible())return;await g.click(next)}}

test('flags can be dragged up and back, and a message that means nothing says so',async({page},info)=>{
  const g=await open(page,info,before('signal'));await g.look('Signal mast')
  await g.drag('tile8','tile0');await g.drag('tile9','tile3');const line=async()=>(await g.save()).pieces.signal.map(v=>v>0?1:0).join('')
  expect(await line()).toBe('100100');await g.drag('tile3','tile1');expect(await line()).toBe('110000');await g.drag('tile1','tile9');expect(await line()).toBe('100000')
  expect((await g.told(()=>g.hit('tile14'))).length).toBeGreaterThan(5);expect((await g.save()).done.signal).toBeFalsy()
})

test('the lid, the log and the telescope can be read before the answer goes up',async({page},info)=>{
  const g=await open(page,info,before('reply'))
  await g.read('Lid of the locker','The rope is on the left');await g.read('The log');await g.read('Telescope');expect(await g.game('stale')).toEqual([])
})

test('a windbreak can be dragged, a reload keeps it, and then the third floor stays up',async({page},info)=>{
  const g=await open(page,info,before('lee'));await g.read('Wall of the first hut','calm from all four sides');await g.look('House of cards')
  await g.drag('tile49','tile10');expect((await g.save()).pieces.lee[10]).toBe(1);await g.drag('tile10','tile4');expect((await g.save()).pieces.lee[4]).toBe(1)
  await page.reload();await g.idle();await g.look('House of cards');expect((await g.save()).pieces.lee[4]).toBe(1)
  await g.tiles(9,22,25,28,30);await expect.poll(async()=>!!(await g.save()).done.lee).toBe(true);await pages(page,g)
  // From now on she can be understood.
  expect(await g.told(()=>g.look('Signe'))).toMatch(/whispers/);expect(await g.game('stale')).toEqual([])
})

test('two small clouds are found up here, and the flags hang over the table',async({page},info)=>{
  const g=await open(page,info,{...before('bunting'),bunting:true})
  // One is stuck in a wind sock and wants wind, the other only wants to be found.
  await g.pour(WIND,'sock');await g.look('top');expect((await g.save()).strays).toMatchObject({sock:true,top:true})
  await g.pour(RAIN,'Signe');await g.pour(WIND,'Signal mast');expect(await g.game('stale')).toEqual([])
})
