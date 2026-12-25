import {test,expect,seed,driver,before,RAIN,WIND,SUN} from './helpers.js'

// What the short tests of every puzzle do not see: fingers that drag, wrong tries, papers to read, and what else there is in the cove.
const start=async(page,info,id,more={})=>{await seed(page,{room:8,done:before(id),...more});await page.goto('');const g=driver(page,info);await g.idle();return {...g,a:async()=>(await g.save()).pieces[id]}}

test('on the beach a finger lays shells, and parasols can be taken back',async({page},info)=>{
  const g=await start(page,info,'shade')
  await g.open('Eleven towels')
  await g.drag('tile1','tile2','tile9','tile8');const a=await g.a();expect([1,2,9,8].map(i=>a[i])).toEqual([2,2,2,2]);expect(a.filter(Boolean)).toHaveLength(4)
  // Two that touch, and one on a towel, which stays free.
  await g.tiles(16,24,3);expect(await g.a()).toMatchObject({16:1,24:1,3:0});expect((await g.save()).done.shade).toBeFalsy()
  await page.reload();await g.idle();expect((await g.a())[16]).toBe(1)
  if((await g.where()).view!=='shade')await g.open('Eleven towels')
  await g.press('Clear');expect((await g.a()).every(v=>v===0)).toBe(true)
  await g.read('Barrel','They fight')
})

test('the stand is pushed round, with and without its light',async({page},info)=>{
  const g=await start(page,info,'evening')
  await g.open('Five poles')
  await g.drag('tile2','tile3','tile4','tile5');expect(await g.a()).toEqual([5,0,0])
  await g.pour(SUN,17);expect(await g.a()).toEqual([5,1,1])
  // Seen through Pip's eyes the light on the hook hangs before the next stop.
  await g.drag('tile5','tile3','tile2','tile1');expect(await g.a()).toEqual([1,1,1])
  // Nobody shuts before the shadows lie where they belong.
  expect((await g.save()).done.evening).toBeFalsy()
})

test('beside the hives everything can be read, and a pin goes where it is dragged',async({page},info)=>{
  const g=await start(page,info,'wax')
  await g.open('Map of the cove')
  await g.drag('tile37','tile5');expect((await g.a())[0]).toBe(5)
  await g.tiles(38,9);expect((await g.a())[1]).toBe(9)
  await g.press('Back')
  for(const [name,words] of [['Lid of the hive','One shake is one field'],['Plate I','six in the morning'],['Plate II','Two shakes'],['Plate III','two'],['Plate IV','six in the evening']])await g.read(name,words)
})

test('dry sand holds the van, and somebody sits in the vanilla',async({page},info)=>{
  const g=await start(page,info,'van')
  expect(await g.told(()=>g.pour(WIND,'van/tile2'))).toContain('It has had practice')
  await g.pour(RAIN,'van/tile0');expect(await g.told(()=>g.pour(WIND,'van/tile2'))).toContain('The menu turns over')
  expect(await g.a()).toEqual([1,0,0]);expect(await g.told(()=>g.look('Otis'))).toContain('says Otis')
  await g.look('The tub marked vanilla');expect((await g.save()).strays.tub).toBe(true)
})
