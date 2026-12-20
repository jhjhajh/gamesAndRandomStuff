import {test,expect,driver,seed,chapterOne} from './helpers.js'
import {solutions as S} from '../games/bellweather/puzzles.js'

const finished=Object.fromEntries(chapterOne.map(k=>[k,true]))

test('Chapter II prologue in the clock tower',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:7,done:finished,dusk:true})
  await page.goto(baseURL);await g.idle()
  await expect(page.locator('#tracker')).toContainText('Climb the clock tower')
  await g.press('Wall clock');await g.click(page.locator('#action'));await g.idle()
  await expect(page.locator('h1')).toHaveText('Clock tower')
  await expect(page.locator('#brand')).toContainText('Chapter II')
  for(const name of ['Register','Bell chart']){
    await g.press(name);await g.click(page.locator('#action'))
    await expect(page.locator('dialog')).toBeVisible()
    await g.press('Close');await g.press('Room')
  }
  await g.press('Tower bells');await g.click(page.locator('#action'));await g.idle()
  await g.tiles(0,0,0,0)
  await expect(g.status()).toContainText('out of tune')
  await expect(g.status()).toHaveClass(/wrong/)
  for(let i=0;i<4;i++)await g.press('Undo')
  await expect(g.button('Undo')).toBeDisabled()
  await g.tiles(...S.register)
  await expect(page.locator('dialog h2')).toHaveText('Chapter II · The Register')
  await g.press('To be continued')
  await expect(page.locator('#tracker')).toContainText('Prologue complete')
  expect((await g.save()).done.register).toBe(true)
})

test('the tower stays sealed before the finale',async({page,baseURL},info)=>{
  const g=driver(page,info)
  const almost={...finished};delete almost.final
  await seed(page,{room:7,done:almost})
  await page.goto(baseURL);await g.idle()
  await g.press('Wall clock')
  await expect(page.locator('#action')).not.toContainText('Climb')
  expect((await g.where()).room).toBe(7)
})
