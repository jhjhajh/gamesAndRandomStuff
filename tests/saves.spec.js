import {test,expect,driver} from './helpers.js'

// Players keep saves for a long time. Old, damaged or missing storage must
// still open the game.
const load=async(page,baseURL,raw)=>{
  await page.addInitScript(r=>{if(!sessionStorage.seeded){localStorage.setItem('bellweather-1',r);sessionStorage.seeded=1}},raw)
  await page.goto(baseURL)
}

test('a save from before the physical puzzles still loads',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await load(page,baseURL,JSON.stringify({room:2,started:true,done:{mail:true,enter:true,photos:true,music:true},notes:{},pieces:{music:[1,2]},items:['Reel','Prism']}))
  await g.idle()
  await expect(page.locator('h1')).toHaveText('Living room')
  await expect(page.locator('#tracker')).toContainText('3/9')
  const s=await g.save()
  expect(s.physical).toBe(true)
  expect(s.fitted.Winder).toBe(true)
})

// Notes are drawn as HTML. The words have to be the game's own, whatever the save says.
test('a save cannot put its own words on the page',async({page,baseURL},info)=>{
  const g=driver(page,info),planted=['<b class=planted>x</b>','<img class=planted src=x onerror="window.planted=true">']
  await load(page,baseURL,JSON.stringify({room:1,started:true,physical:true,v8:true,linked:true,done:{mail:true,enter:true,photos:true},pieces:{},items:[],fitted:{},
    notes:Object.fromEntries(['recipe','letters','photos','light','film','anything','constructor'].map(id=>[id,planted]))}))
  await g.idle()
  expect(Object.keys((await g.save()).notes).sort()).toEqual(['letters','photos','recipe'])
  await g.click(page.locator('#notes'))
  await expect(page.locator('dialog')).toBeVisible()
  await expect(page.locator('.planted')).toHaveCount(0)
  expect(JSON.stringify(await g.save())).not.toContain('planted')
  expect(await page.evaluate(()=>window.planted)).toBeUndefined()
})

// What the rooms could not draw is let go. The progress around it is kept.
const steps=['mail','enter','photos','pipes','music','train','light','drawers','film','final','register','dial','ticket','seats','lamp','levers']
for(const [heading,room,finished,pieces] of [
  ['Entrance hall',1,2,{photos:[0,1,9,3]}],
  ['Living room',2,2,{train:[99]}],
  ['Kitchen',3,2,{pipes:'all of them'}],
  ['Attic',6,2,{film:{0:3}}],
  ['Carriage',10,13,{seats:[0,0,0,0,0],lamp:[1]}],
  ['The bridge',12,16,{weights:[0,0,0,0,7],rings:null}]
]){
  test('starts from a save with damaged parts: '+heading,async({page,baseURL},info)=>{
    const g=driver(page,info),done=Object.fromEntries(steps.slice(0,finished).map(k=>[k,true]))
    await load(page,baseURL,JSON.stringify({room,started:true,physical:true,v8:true,linked:true,done,notes:{},items:['Prism','Brass nose','Reel'],fitted:{},valves:'wide open',delivery:[9],pieces:{...pieces,music:[2,3]}}))
    await g.idle()
    await expect(page.locator('h1')).toHaveText(heading)
    const s=await g.save()
    expect(s.pieces).toMatchObject({music:[2,3]})
    for(const id in pieces)expect(s.pieces,id+' starts again').not.toHaveProperty(id)
    expect(s.items).toEqual(['Prism','Reel'])
    expect(s.done).toEqual(done)
  })
}

for(const [name,raw] of [['damaged','{"room":'],['not a save','"hello"'],['impossible room',JSON.stringify({room:42,done:{},started:true})],['tower too early',JSON.stringify({room:8,done:{mail:true},started:true})],['indoors before the door',JSON.stringify({room:3,done:{mail:true},started:true})],['workshop before the film',JSON.stringify({room:7,done:{mail:true,enter:true},started:true})],['bridge too early',JSON.stringify({room:12,done:{mail:true,enter:true,final:true,dial:true},started:true})],['fractional room',JSON.stringify({room:1.5,done:{mail:true,enter:true},started:true})]]){
  test('starts cleanly from a save: '+name,async({page,baseURL},info)=>{
    const g=driver(page,info)
    await load(page,baseURL,raw)
    await expect(page.locator('h1')).toHaveText(/A Letter for Nobody|Front garden/)
    await g.idle()
    expect((await g.where()).room).toBe(0)
  })
}

test('the game runs when storage is blocked',async({page,baseURL},info)=>{
  await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('blocked','SecurityError')}}))
  const g=driver(page,info)
  await page.goto(baseURL)
  await g.button('Explore the garden').click({timeout:30000})
  await g.idle()
  await expect(page.locator('#tracker')).toContainText('0/9')
})
