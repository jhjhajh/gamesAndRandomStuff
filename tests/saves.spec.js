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
  await expect(page.locator('#tracker')).toHaveAttribute('aria-label',/3 of 9/)
  const s=await g.save()
  expect(s.physical).toBe(true)
  expect(s.fitted.Winder).toBe(true)
})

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
  await expect(page.locator('#tracker')).toHaveAttribute('aria-label',/0 of 9/)
})
