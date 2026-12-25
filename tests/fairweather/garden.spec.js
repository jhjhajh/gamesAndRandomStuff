import {test,expect,seed,driver,before,SNOW,WIND,SUN} from './helpers.js'
import {letters} from '../../games/fairweather/garden-rules.js'
import {spots,pools} from '../../games/fairweather/valley.js'

// What each.spec.js cannot see: that a wrong order is answered and nothing is lost by it, and that the garden is a different one afterwards.
const place=page=>page.evaluate(()=>{let o=window.fairweather.pip.figure,at;while(o.parent)o=o.parent;o.traverse(m=>{if(m.name==='part/pumpkin/tile3')at=[12,14].map(i=>Math.round(m.matrixWorld.elements[i]))});return at})
const start=async(page,info,pumpkin)=>{await seed(page,{room:2,done:before('pumpkin'),pieces:{pumpkin}});await page.goto('');const g=driver(page,info);await g.idle();return g}

test('a pumpkin in the wrong order comes back',async({page},info)=>{
  // There is ice, but the board still points to the pond.
  const g=await start(page,info,[0,1,0]),top=await place(page)
  expect(await g.told(()=>g.pour(WIND,'pumpkin/tile3'))).toContain('It likes it in there')
  let {done,pieces}=await g.save();expect(done.pumpkin).toBeFalsy();expect(pieces.pumpkin).toEqual([0,0,0]);expect(await place(page)).toEqual(top)
  // And now there is no ice.
  expect(await g.told(()=>g.pour(WIND,'pumpkin/tile3'))).toContain('It rocks')
  ;({done}=await g.save());expect(done.pumpkin).toBeFalsy()
})

test('the pumpkin stays at the table',async({page},info)=>{
  const g=await start(page,info,[1,1,2]),top=await place(page)
  await g.pour(WIND,'pumpkin/tile3');await expect.poll(async()=>!!(await g.save()).done.pumpkin).toBe(true);await g.idle()
  const table=await place(page);expect(table[0]-top[0],'far down the ditch').toBeGreaterThan(25)
  await page.reload();await g.idle();expect(await place(page)).toEqual(table)
})

test('a wheel turns towards the finger, and the pond freezes from wherever the snow falls on it',async({page},info)=>{
  await seed(page,{room:2,done:before('boards')});await page.goto('');const g=driver(page,info);await g.idle()
  const wheel=async(i,y)=>{await g.at(...(await g.game('point','part/boards/tile'+i,0,y,.1)).slice(0,2));await g.idle()},shown=async()=>(await g.save()).pieces.boards.slice(0,5).map(n=>letters[n]).join('')
  // From outside, on the water. Then in the close look, on the second of the boards that stand in it.
  const [x,z]=spots.glass,S=Math.SQRT1_2,frozen=async()=>(await g.save()).pieces.boards?.[5];await g.jar(SNOW)
  // From the step in front of the door the pond lies behind Pip. It is looked for from wherever it can be seen.
  const pond=await g.seek('boards/tile5');await g.at(pond.x,pond.y);await g.idle();expect(await frozen(),'snow from outside').toBe(1);await g.jar(-1)
  await g.look('Greenhouse door');await g.pour(SUN,(await g.game('spot',x+5.63*S-.52*S,pools[0][4]+.35,z+5.63*S+.52*S)).slice(0,2));expect(await frozen(),'sun on the boards').toBe(0)
  // What stands above the middle comes down, and what stands below comes up.
  expect(await shown()).toBe('OXIDE');await wheel(0,.27);expect(await shown()).toBe('KXIDE');await wheel(0,0);expect(await shown()).toBe('OXIDE');await wheel(0,-.27);expect(await shown()).toBe('XXIDE')
})

test('every tag answers for itself, and beginning again leaves the slates alone',async({page},info)=>{
  await seed(page,{room:3,done:before('bells')});await page.goto('');const g=driver(page,info);await g.idle();await g.look('Sunflowers')
  // The middle of each tag, and of the glass above it. In rows as close as these the one in front must not take it.
  const wrong=await page.evaluate(touch=>Array.from({length:16},(_,i)=>i).filter(i=>[[0,.105,.36],[0,.3,0]].some(at=>{const [x,y]=window.fairweather.point('part/bells/tile'+i,...at);return window.fairweather.means(x,y,touch)!=='tile'+i})),g.mobile);expect(wrong,'tags that something else answers for').toEqual([])
  await g.pour(SUN,16);await g.tiles(0,5);await g.press('Reset');const {pieces}=await g.save();expect(pieces.bells).toEqual([...Array(16).fill(0),1,0,0,0,0])
})
