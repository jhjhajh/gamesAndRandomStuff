import {test,expect,driver,seed,chapterOne} from './helpers.js'
import {story} from './answers.js'

// Pixel snapshots of key screens. The tolerance is small (400px) so a changed
// label or marker fails; without a graphics card the same build draws the same frame every time. Update them on purpose with
//   npx playwright test --project=visual --update-snapshots
const shot={maxDiffPixels:400,animations:'disabled',caret:'hide'}
// Wait out the arrival toast so it never lands in a snapshot.
const settle=async(page,g)=>{await g.idle();await expect(page.locator('#message')).toBeHidden({timeout:8000})}

test('garden, journal and hint',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:0,done:{},notes:{address:['17 Wren Lane','x']}})
  await page.goto(baseURL);await settle(page,g)
  await expect(page).toHaveScreenshot('garden.png',shot)
  await g.press('Clue book');await expect(page.locator('dialog')).toHaveScreenshot('journal.png',shot)
  await g.press('Close');await g.press('Hint');await expect(page.locator('#note')).toHaveScreenshot('hint.png',shot)
})

test('puzzle with tools and a reward',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:1,done:{mail:true,enter:true},notes:{chair:['','']},items:['Reel']})
  await page.goto(baseURL);await settle(page,g)
  await expect(page).toHaveScreenshot('hall.png',shot)
  await g.open('Family album')
  await page.evaluate(()=>{document.querySelector('#message').hidden=true})
  await expect(page).toHaveScreenshot('album.png',shot)
})

test('clock tower at dusk',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:8,done:Object.fromEntries(chapterOne.map(k=>[k,true])),dusk:true})
  await page.goto(baseURL);await settle(page,g)
  await expect(page).toHaveScreenshot('tower.png',shot)
})

test('the station and the bridge',async({page,baseURL},info)=>{
  const g=driver(page,info),done=k=>Object.fromEntries([...chapterOne,...k].map(k=>[k,true]))
  await seed(page,{room:9,done:done(['register','dial']),dusk:true})
  await page.goto(baseURL);await settle(page,g)
  await expect(page).toHaveScreenshot('station.png',shot)
  await page.evaluate(d=>{const s=JSON.parse(localStorage.getItem('bellweather-1'));localStorage.setItem('bellweather-1',JSON.stringify({...s,room:12,done:d,at:undefined}))},done(['register','dial','ticket','seats','lamp','levers']))
  await page.reload();await settle(page,g);expect((await g.where()).room).toBe(12)
  await expect(page).toHaveScreenshot('bridge.png',shot)
})

test('the harbour and the square',async({page,baseURL},info)=>{
  const g=driver(page,info),save=(room,id)=>({room,done:Object.fromEntries(story.slice(0,story.indexOf(id)).map(k=>[k,true])),dusk:true,seen:{[room]:true}})
  await seed(page,save(15,'stars'));await page.goto(baseURL);await settle(page,g)
  await expect(page).toHaveScreenshot('harbour.png',shot)
  await page.evaluate(s=>localStorage.setItem('bellweather-1',JSON.stringify({...JSON.parse(localStorage.getItem('bellweather-1')),...s,at:undefined})),save(18,'calendar'))
  await page.reload();await settle(page,g);expect((await g.where()).room).toBe(18)
  await expect(page).toHaveScreenshot('square.png',shot)
  // The whole town, from the bench on the hill.
  await page.evaluate(()=>window.bellweather.stand(50.1,27.5,-1.87,9));await g.idle()
  await expect(page).toHaveScreenshot('town.png',shot)
})

test('the same places through Pip’s own eyes',async({page,baseURL},info)=>{
  const g=driver(page,info),done=n=>Object.fromEntries(story.slice(0,n).map(k=>[k,true])),end=story.indexOf('calendar')
  await page.addInitScript(()=>localStorage.setItem('eyes','yes'))
  await seed(page,{room:0,done:{}});await page.goto(baseURL)
  for(const [name,room,n] of [['garden',0,0],['hall',1,2],['square',18,end]]){
    await page.evaluate(s=>localStorage.setItem('bellweather-1',JSON.stringify({...JSON.parse(localStorage.getItem('bellweather-1')),...s,at:undefined})),{room,done:done(n),dusk:n===end,seen:{[room]:true}})
    await page.reload();await settle(page,g);expect((await g.where()).room).toBe(room)
    await expect(page).toHaveScreenshot(name+'-inside.png',shot)
  }
})
