import {test,expect,driver,seed,chapterOne} from './helpers.js'

// Pixel snapshots of key screens. The tolerance is small (600px) so a changed
// label or marker fails; the software renderer is deterministic. Update them on purpose with
//   npx playwright test --project=visual --update-snapshots
const shot={maxDiffPixels:600,animations:'disabled',caret:'hide'}
// Wait out the arrival toast so it never lands in a snapshot.
const settle=async(page,g)=>{await g.idle();await expect(page.locator('#message')).toBeHidden({timeout:8000})}

test('garden, journal and hint',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:0,done:{},notes:{address:['17 Wren Lane','x']}})
  await page.goto(baseURL);await settle(page,g)
  await expect(page).toHaveScreenshot('garden.png',shot)
  await g.press('Journal');await expect(page).toHaveScreenshot('journal.png',shot)
  await g.press('Close');await g.press('Hint');await expect(page).toHaveScreenshot('hint.png',shot)
})

test('puzzle with tools and a reward',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:1,done:{mail:true,enter:true},notes:{chair:['','']},items:['Reel']})
  await page.goto(baseURL);await settle(page,g)
  await expect(page).toHaveScreenshot('hall.png',shot)
  await g.press('Family album');await g.click(page.locator('#action'));await g.idle()
  await page.evaluate(()=>{document.querySelector('#message').hidden=true})
  await expect(page).toHaveScreenshot('album.png',shot)
})

test('clock tower at dusk',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:8,done:Object.fromEntries(chapterOne.map(k=>[k,true])),dusk:true})
  await page.goto(baseURL);await settle(page,g)
  await expect(page).toHaveScreenshot('tower.png',shot)
})
