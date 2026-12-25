import {test,expect,seed,driver,before,WIND} from './helpers.js'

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
