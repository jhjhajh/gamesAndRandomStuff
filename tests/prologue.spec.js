import {test,expect,driver,seed,chapterOne} from './helpers.js'
import {solutions as S} from '../games/bellweather/puzzles.js'

const finished=Object.fromEntries(chapterOne.map(k=>[k,true]))

test('Chapter II prologue in the clock tower',async({page,baseURL},info)=>{
  const g=driver(page,info)
  await seed(page,{room:7,done:finished,dusk:true})
  await page.goto(baseURL);await g.idle()
  await expect(page.locator('#tracker')).toContainText('Open the keeper’s register')
  // Asking for help names the next step and marks it.
  await g.press('Hint');await g.press('Mark it in the room')
  await expect(page.locator('#tracker')).toContainText('Climb the clock tower')
  await expect(page.getByRole('button',{name:'Wall clock'})).toHaveAttribute('data-important','true')
  await g.press('Wall clock');await g.click(page.locator('#action'));await g.idle()
  await expect(page.locator('h1')).toHaveText('Clock tower')
  await expect(page.locator('#brand')).toContainText('Prologue')
  // Prologue progress replaces Chapter I's, and the clock waits for the bells.
  await expect(page.locator('#tracker')).toHaveAttribute('aria-label',/0 of 2/)
  await expect(page.getByRole('button',{name:'Tower clock'})).toHaveCount(0)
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
  await expect(page.locator('dialog h2')).toHaveText('The Register')
  await g.press('Look around')
  await expect(page.locator('#tracker')).toContainText('Set the tower going')

  // Second half: restart the tower clock at the minute the day was lost.
  await g.press('Timetable');await g.click(page.locator('#action'))
  await expect(page.locator('dialog')).toContainText('6:20')
  await g.press('Close');await g.press('Room')
  await g.press('Tower clock');await g.click(page.locator('#action'));await g.idle()
  await g.tiles(2)
  await expect(g.status()).toContainText('swings once and stops')
  await g.tiles(...S.dial)
  await expect(page.locator('dialog h2')).toHaveText('The evening local')
  await g.press('Go to the station')
  await expect(page.locator('h1')).toHaveText('Station')
  await expect(page.locator('#tracker')).toContainText('Board the evening local')
  const s=await g.save()
  expect(s.done.register&&s.done.dial).toBe(true)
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
