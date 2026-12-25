import {test,expect,seed,driver,before,SNOW,WIND,SUN} from './helpers.js'
import {J} from '../../games/fairweather/places.js'

// each.spec.js solves the four puzzles of the hill. This is the rest: wrong tries, moves by hand, a reload in the middle, what there is to read, and what the weather does to things nobody has to touch.
const hill=async(page,info,room,done)=>{await seed(page,{room,done});await page.goto('');const g=driver(page,info);await g.idle();return g}
// All three steps of a hint, from a close look. The paper with them is put away again.
const hints=async(g,page,id)=>{
  await g.press('Hint');for(let n=0;n<3&&await page.locator('ol.help li').count()<2;n++)await g.press(await g.button('Another hint').isVisible()?'Another hint':'Hint')
  await g.press('Show the answer');const steps=page.locator('ol.help li');await expect(steps).toHaveCount(3)
  for(const [i,t] of J.tips[id].entries())await expect(steps.nth(i)).toContainText(t)
  await page.locator('#note').getByRole('button',{name:'Close'}).click({timeout:3000}).catch(()=>{});await g.idle()
}
// Whatever a puzzle needs is laid out as a paper, and the rest is said. Which one it is depends on the areas that are there.
const finds=async(g,page,name,text)=>{const said=await g.told(()=>g.look(name));expect(said+await page.locator('#note').textContent(),name).toContain(text)}

test('the clearing: two flags by hand, a reload, and a boot',async({page},info)=>{
  const g=await hill(page,info,4,before('tracks')),flags=async()=>(await g.save()).pieces.tracks
  await finds(g,page,'inch','It snows an inch every night')
  await g.look(J.names.tracks);expect((await g.where()).view).toBe('tracks');await hints(g,page,'tracks')
  await g.drag('tile9','tile0');await g.drag('tile10','tile5');expect(await flags()).toEqual([0,5,-1,0])
  await page.reload();await g.idle();expect(await flags(),'after a reload').toEqual([0,5,-1,0])
  await g.look(J.names.tracks);expect(await g.told(()=>g.tiles(2))).toContain('It is a boot');expect(await flags()).toEqual([-1,-1,-1,0])
  // Three nights down is grass, and snow puts a night back.
  for(let n=0;n<3;n++)await g.pour(WIND,'tile8');expect(await g.told(()=>g.pour(WIND,'tile8'))).toContain('That is grass')
  await g.pour(SNOW,'tile8');expect((await flags())[3]).toBe(2)
})

test('the lawn: no room to push, a ball by hand, and one push back',async({page},info)=>{
  const g=await hill(page,info,4,before('guest')),pushes=async()=>(await g.save()).pieces.guest||[]
  await g.look(J.names.guest);await hints(g,page,'guest')
  await g.tiles(5);expect(await g.told(()=>g.tiles(6))).toContain('there is no room there');expect(await pushes()).toEqual([])
  await g.drag('tile12','tile13');expect(await pushes()).toEqual([313]);await g.tiles(25);expect(await pushes(),'taken back').toEqual([])
  await g.drag('tile12','tile13');await g.pour(SNOW,'tile2');expect(await pushes(),'snow on the lawn').toEqual([])
})

test('the hut: four things to read, and a star that is not that star',async({page},info)=>{
  const g=await hill(page,info,5,before('star')),cuts=async()=>(await g.save()).pieces.star
  await g.read(J.names.view,'right on the chimney of the Weather House');await g.read(J.names.frost,'has kept its shape')
  await finds(g,page,J.names.brunoDiary,'Swept the step.')
  expect(await g.told(()=>g.pour(SNOW,'host'))).toContain('I have some')
  await g.look(J.names.star);await hints(g,page,'star')
  await g.drag('tile4','tile6');expect((await cuts()).slice(4,7)).toEqual([1,1,1])
  expect(await g.told(()=>g.tiles(8))).toContain('It is not that star');await g.tiles(8);expect((await cuts()).some(Boolean),'a new sheet').toBe(false)
})

test('the other heaps, two small clouds, and the hill afterwards',async({page},info)=>{
  const g=await hill(page,info,4,before('bench'))
  expect(await g.told(()=>g.pour(SUN,'bench/tile1'))).toContain('It was asleep')
  // The two that hide here can be given what they want. When they are home is up to the engine.
  // The well only goes by its own name for the jars it minds.
  await g.jar(SUN);await g.pour(SUN,'well');expect((await g.save()).strays.well).toBe(true);await g.pour(SNOW,'goat')
  // Nothing that was merged into the scenery has moved, vanished or changed its colour since, outside or in.
  expect(await g.game('stale')).toEqual([])
  await g.go(5);await finds(g,page,J.names.bruno,'It is the sledge race');expect(await g.game('stale')).toEqual([])
})
