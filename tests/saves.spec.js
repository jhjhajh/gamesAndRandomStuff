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

for(const [name,raw] of [['damaged','{"room":'],['not a save','"hello"'],['impossible room',JSON.stringify({room:42,done:{},started:true})],['tower too early',JSON.stringify({room:8,done:{mail:true},started:true})]]){
  test('a '+name+' save starts cleanly',async({page,baseURL},info)=>{
    const g=driver(page,info)
    await load(page,baseURL,raw)
    await expect(page.locator('h1')).toHaveText(/A Letter for Nobody|Front garden/)
    await g.idle()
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
